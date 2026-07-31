'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DecodedQRPayload } from '@/types/qr';
import {
  ShieldCheck,
  ShieldAlert,
  AlertOctagon,
  Check,
  Copy,
  ExternalLink,
  QrCode,
  Wifi,
  UserCheck,
  MapPin,
  Calendar,
  Coins,
  Mail,
  PhoneCall,
  FileText,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';

interface QRResultCardProps {
  payload: DecodedQRPayload;
  onReset: () => void;
}

export const QRResultCard: React.FC<QRResultCardProps> = ({ payload, onReset }) => {
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isCritical = payload.severity === 'CRITICAL' || payload.severity === 'HIGH';

  const handleCopyText = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GlassCard variant={isCritical ? 'danger' : 'success'} className="p-6 space-y-6">
      
      {/* Top Header Metrics Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <Badge severity={payload.severity} />
          <span className="text-xs font-mono text-slate-400">Category: <strong className="text-cyan-400 font-mono uppercase">{payload.category.replace(/_/g, ' ')}</strong></span>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Neural Risk Score</span>
          <p className={`text-xl font-bold font-mono ${isCritical ? 'text-rose-400' : 'text-emerald-400'}`}>
            {payload.riskScore} / 100
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 1. WI-FI NETWORK CONFIGURATION QR CARD */}
      {/* ------------------------------------------------------------------ */}
      {payload.category === 'WIFI_NETWORK' && payload.wifiData && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-4 shadow-[0_0_25px_rgba(6,182,212,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wifi className="w-5 h-5 text-cyan-400" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                WI-FI NETWORK CONFIGURATION
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold uppercase">
              {payload.wifiData.encryption}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Network Name (SSID):</span>
              <strong className="text-cyan-300 text-sm font-bold">{payload.wifiData.ssid}</strong>
            </div>

            {payload.wifiData.password && (
              <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                <span className="text-slate-400">Wi-Fi Password:</span>
                <div className="flex items-center gap-2">
                  <strong className="text-emerald-400 text-sm font-mono font-bold">
                    {showPassword ? payload.wifiData.password : '••••••••••••'}
                  </strong>
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            {payload.wifiData.password && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyText(payload.wifiData!.password!)}
                icon={copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              >
                {copied ? 'Password Copied!' : 'Copy Wi-Fi Password'}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 2. VCARD DIGITAL CONTACT QR CARD */}
      {/* ------------------------------------------------------------------ */}
      {payload.category === 'VCARD_CONTACT' && payload.vcardData && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-4 shadow-[0_0_25px_rgba(6,182,212,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-cyan-400" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                DIGITAL VCARD BUSINESS CONTACT
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
              VERIFIED VCARD
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
            <div className="text-base font-bold text-white">{payload.vcardData.fullName}</div>
            {payload.vcardData.organization && <div className="text-cyan-400 text-xs">{payload.vcardData.organization}</div>}
            {payload.vcardData.phone && (
              <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                <span className="text-slate-400">Phone Number:</span>
                <a href={`tel:${payload.vcardData.phone}`} className="text-emerald-400 font-bold hover:underline">
                  {payload.vcardData.phone}
                </a>
              </div>
            )}
            {payload.vcardData.email && (
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Email Address:</span>
                <a href={`mailto:${payload.vcardData.email}`} className="text-cyan-300 hover:underline">
                  {payload.vcardData.email}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 3. GPS MAP LOCATION QR CARD */}
      {/* ------------------------------------------------------------------ */}
      {payload.category === 'GEO_LOCATION' && payload.geoData && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-4 shadow-[0_0_25px_rgba(6,182,212,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-400" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                GPS NAVIGATION MAP COORDINATES
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Latitude:</span>
              <strong className="text-cyan-300">{payload.geoData.latitude}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Longitude:</span>
              <strong className="text-cyan-300">{payload.geoData.longitude}</strong>
            </div>
          </div>

          <div className="flex justify-end">
            <a href={payload.geoData.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="cyber" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                Open in Google Maps
              </Button>
            </a>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 4. CRYPTO WALLET ADDRESS QR CARD */}
      {/* ------------------------------------------------------------------ */}
      {payload.category === 'CRYPTO_WALLET' && payload.cryptoData && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-amber-500/40 space-y-4 shadow-[0_0_25px_rgba(245,158,11,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                {payload.cryptoData.coin} BLOCKCHAIN WALLET
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
            <span className="text-slate-400 block text-[10px]">Wallet Address:</span>
            <div className="text-amber-300 font-bold break-all">{payload.cryptoData.address}</div>
          </div>

          <div className="flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopyText(payload.cryptoData!.address)}
              icon={copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            >
              {copied ? 'Address Copied!' : 'Copy Wallet Address'}
            </Button>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 5. SOCIAL MEDIA PROFILE QR CARD */}
      {/* ------------------------------------------------------------------ */}
      {payload.category === 'SOCIAL_PROFILE' && payload.socialProfile && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-4 shadow-[0_0_25px_rgba(6,182,212,0.15)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-cyan-400" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                DECODED SOCIAL PROFILE / WEB LINK
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold uppercase">
              {payload.socialProfile.platform}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">Platform Name:</span>
              <strong className="text-cyan-300 text-sm font-bold">{payload.socialProfile.platform}</strong>
            </div>
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">Profile Username / Handle:</span>
              <strong className="text-emerald-400 text-base font-extrabold font-mono">{payload.socialProfile.username}</strong>
            </div>
            <div className="flex justify-between items-center text-xs font-mono pt-1 border-t border-slate-800">
              <span className="text-slate-400">Full Web URL:</span>
              <span className="text-slate-300 truncate max-w-[200px] sm:max-w-[280px] font-mono">{payload.socialProfile.profileUrl}</span>
            </div>
          </div>

          <div className="flex justify-end">
            <a href={payload.socialProfile.profileUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="cyber" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                Open {payload.socialProfile.platform} Profile
              </Button>
            </a>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 6. UPI PAYMENT QR CARD */}
      {/* ------------------------------------------------------------------ */}
      {payload.category === 'PAYMENT_UPI' && (
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Decoded UPI VPA Handle</span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${payload.npciVerified ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' : 'bg-rose-950 text-rose-400 border border-rose-500/30'}`}>
              {payload.npciVerified ? 'NPCI VERIFIED MERCHANT' : 'UNVERIFIED VPA'}
            </span>
          </div>

          <div className="text-base font-bold font-mono text-cyan-300 break-all">
            {payload.vpa}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-300 gap-1 pt-1 border-t border-slate-900">
            <span>Merchant Name: <strong className="text-white">{payload.merchantName}</strong></span>
            {payload.requestedAmount && <span className="text-emerald-400 font-bold">Amount: {payload.requestedAmount}</span>}
          </div>
        </div>
      )}

      {/* Visual Confidence Meter Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">AI Neural Confidence Meter</span>
          <span className="text-cyan-400 font-bold">{payload.confidenceScore}%</span>
        </div>
        <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
          <div
            className={`h-full rounded-full ${isCritical ? 'bg-rose-500' : 'bg-emerald-500'}`}
            style={{ width: `${payload.confidenceScore}%` }}
          />
        </div>
      </div>

      {/* AI Explanation & Action Directive */}
      <div className="space-y-3">
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
          <span className="font-mono font-bold text-cyan-400 block">AI Neural Verdict Explanation:</span>
          <p className="text-slate-300 leading-relaxed font-sans">{payload.aiExplanation}</p>
        </div>

        <div className={`p-3.5 rounded-xl border text-xs font-mono ${isCritical ? 'bg-rose-950/40 border-rose-500/30 text-rose-200' : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'}`}>
          <strong>Action Directive:</strong> {payload.recommendation}
        </div>
      </div>

      {/* Reset Scan Button */}
      <div className="flex justify-end pt-2">
        <Button variant="outline" size="md" onClick={onReset}>
          Scan Another QR Code
        </Button>
      </div>

    </GlassCard>
  );
};
