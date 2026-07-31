'use client';

import React, { useState, useEffect, useRef } from 'react';
import { decodeAdvancedQRFrame } from '@/lib/artisticQRDecoder';
import { Button } from '@/components/ui/Button';
import { Camera, RefreshCw, AlertTriangle, ShieldCheck, QrCode, Play, Video, Palette, Sparkles, UserCheck, CreditCard, Wifi, MapPin, Coins } from 'lucide-react';

interface CameraScannerProps {
  onScanResult: (rawQR: string) => void;
}

export const CameraScanner: React.FC<CameraScannerProps> = ({ onScanResult }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [cameraPermission, setCameraPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Enumerate all video input devices
  const getAvailableCameras = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter((device) => device.kind === 'videoinput');
      setCameras(videoDevices);
      if (videoDevices.length > 0 && !selectedDeviceId) {
        setSelectedDeviceId(videoDevices[0].deviceId);
      }
    } catch (err) {
      console.error('Error enumerating devices:', err);
    }
  };

  useEffect(() => {
    let stream: MediaStream | null = null;
    let scanInterval: NodeJS.Timeout | null = null;

    async function initCamera() {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setCameraPermission('denied');
          setErrorMessage('Camera access is not supported on this browser/environment.');
          return;
        }

        const videoConstraints: MediaTrackConstraints = selectedDeviceId
          ? { deviceId: { exact: selectedDeviceId } }
          : { facingMode: 'environment' };

        stream = await navigator.mediaDevices.getUserMedia({
          video: videoConstraints,
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setCameraPermission('granted');
        setErrorMessage(null);

        getAvailableCameras();

        // Multi-pass Advanced Frame Scanner Loop for ALL 10 Universal QR Payload Categories
        scanInterval = setInterval(() => {
          if (!isScanning) return;
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              
              // Run Multi-Pass Image Filter Pipeline (Direct -> Color Channels -> Binarized -> Dilation -> Inverted)
              const decodedText = decodeAdvancedQRFrame(ctx, canvas.width, canvas.height);

              if (decodedText) {
                setIsScanning(false);
                onScanResult(decodedText);
              }
            }
          }
        }, 120);

      } catch (err: any) {
        console.error('Camera error:', err);
        setCameraPermission('denied');
        setErrorMessage(err.message || 'Camera permission denied or camera device unavailable.');
      }
    }

    initCamera();

    return () => {
      if (scanInterval) clearInterval(scanInterval);
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [selectedDeviceId, isScanning]);

  const triggerSample = (sampleUri: string) => {
    setIsScanning(false);
    onScanResult(sampleUri);
  };

  const restartScan = () => {
    setIsScanning(true);
  };

  return (
    <div className="space-y-4">
      {/* Hidden canvas for multi-pass QR pixel decoding */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Viewfinder Container */}
      <div className="relative w-full aspect-square max-w-sm mx-auto rounded-3xl bg-slate-950 border-2 border-cyan-500/40 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.25)] flex items-center justify-center p-0">
        
        {/* Real HTML5 WebRTC Video Element */}
        <video
          ref={videoRef}
          playsInline
          muted
          className={`absolute inset-0 w-full h-full object-cover transition-opacity ${
            cameraPermission === 'granted' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Fallback Viewfinder if Camera Permission is Denied/Prompt */}
        {cameraPermission !== 'granted' && (
          <div className="relative z-10 text-center space-y-3 p-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center">
              <QrCode className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                UNIVERSAL QR CODE AUDITOR
              </span>
              <span className="text-[10px] font-mono text-cyan-400">
                {errorMessage || 'Requesting WebRTC Video Stream Permission...'}
              </span>
            </div>
          </div>
        )}

        {/* Animated Laser Scan Line */}
        {isScanning && (
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#06b6d4] animate-scan-line z-20 pointer-events-none" />
        )}

        {/* Viewfinder Corner Framing */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg z-20 pointer-events-none" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-400 rounded-tr-lg z-20 pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400 rounded-bl-lg z-20 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400 rounded-br-lg z-20 pointer-events-none" />

        {/* Bottom Camera Toolbar Overlay */}
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 z-30 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isScanning ? 'bg-cyan-400 animate-ping' : 'bg-emerald-400'}`} />
            <span>{isScanning ? 'Scanning All Universal QR Types...' : 'QR Payload Decoded'}</span>
          </div>

          {!isScanning && (
            <button
              onClick={restartScan}
              className="px-2 py-1 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900 transition-colors text-[10px] font-bold"
            >
              Scan Again
            </button>
          )}
        </div>

      </div>

      {/* Camera Selection Dropdown */}
      {cameras.length > 0 && (
        <div className="max-w-sm mx-auto space-y-1">
          <label className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-cyan-400" />
            <span>Select Active Camera Device:</span>
          </label>
          <select
            value={selectedDeviceId}
            onChange={(e) => {
              setSelectedDeviceId(e.target.value);
              setIsScanning(true);
            }}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-cyan-500 cursor-pointer"
          >
            {cameras.map((cam, idx) => (
              <option key={cam.deviceId || idx} value={cam.deviceId}>
                {cam.label || `Camera ${idx + 1} (${cam.deviceId.slice(0, 8)}...)`}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Test Sample Triggers for All Universal QR Code Payload Categories */}
      <div className="space-y-2 text-center">
        <div className="flex items-center justify-center gap-1 text-xs font-mono text-slate-400">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Test Universal QR Code Payloads:</span>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => triggerSample('WIFI:S:Sentinel_Cyber_Wifi;T:WPA;P:CyberShield2026;;')}
            className="px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-xs font-mono hover:bg-cyan-900 transition-colors cursor-pointer"
          >
            Wi-Fi Network QR 📶
          </button>
          <button
            type="button"
            onClick={() => triggerSample('BEGIN:VCARD\nVERSION:3.0\nFN:Dr. Vikram Sharma\nORG:SentinelAI Cyber Security\nTEL:+919876543210\nEMAIL:vikram@sentinel.in\nEND:VCARD')}
            className="px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-mono hover:bg-emerald-900 transition-colors cursor-pointer"
          >
            VCard Contact QR 👤
          </button>
          <button
            type="button"
            onClick={() => triggerSample('geo:28.6139,77.2090')}
            className="px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-mono hover:bg-rose-900 transition-colors cursor-pointer"
          >
            GPS Map Coordinates 📍
          </button>
          <button
            type="button"
            onClick={() => triggerSample('bitcoin:1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa')}
            className="px-3 py-1.5 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-300 text-xs font-mono hover:bg-amber-900 transition-colors cursor-pointer"
          >
            Bitcoin Wallet Address 🪙
          </button>
          <button
            type="button"
            onClick={() => triggerSample('https://instagram.com/techburner')}
            className="px-3 py-1.5 rounded-xl bg-indigo-950/60 border border-indigo-500/40 text-indigo-300 text-xs font-mono hover:bg-indigo-900 transition-colors cursor-pointer"
          >
            Instagram Profile QR 📸
          </button>
          <button
            type="button"
            onClick={() => triggerSample('upi://pay?pa=fampay.loki@fam&pn=FamPay%20User&cu=INR')}
            className="px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-xs font-mono hover:bg-cyan-900 transition-colors cursor-pointer"
          >
            FamPay UPI QR 💳
          </button>
        </div>
      </div>

    </div>
  );
};
