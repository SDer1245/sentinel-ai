import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "SentinelAI – India's AI Financial Safety & Anti-Scam Platform",
  description: "India's premier AI platform protecting citizens against UPI fraud, Digital Arrest extortion, voice deepfakes, phishing APK malware, and illegal loan apps.",
  keywords: [
    "SentinelAI",
    "India Financial Safety",
    "UPI Fraud Detector",
    "Digital Arrest Scam",
    "Deepfake Voice Detector",
    "1930 Cyber Crime Helpline",
    "Fake APK Malware Scanner",
    "Cybercrime India",
  ],
  authors: [{ name: "SentinelAI Engineering Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
