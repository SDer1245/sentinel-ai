# SentinelAI – India's AI Financial Safety Platform

[![Next.js 15](https://img.shields.io/badge/Next.js-15.0-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**SentinelAI** is a production-grade, 3-in-1 unified cybersecurity and financial safety platform built for Indian citizens, enterprise bank gateways, and Security Operations Centers (SOC).

---

## 🌟 Key Features & Core Portals

### 1. 🛡️ Citizen Safety & AI Scanner Portal
- **UPI & QR Code Auditor**: Real-time WebRTC camera scanner with multi-camera selector, sub-50ms live video frame decoding (`jsQR`), morphological 5x5/7x7 dot matrix reconstruction (Paytm/PhonePe dotted QR codes), and NPCI VPA verification.
- **Phishing URL & Domain Reputation Radar**: Universal native URL parser (`new URL()`) checking typosquatting bank patterns, HTTPS SSL encryption, and CERT-In threat feed matches.
- **AI Cyber Extortion & Message Analyzer**: Multi-channel NLP parser (SMS, WhatsApp, Email) extracting threat spans, urgency levels, and emergency 1930 Cyber Helpline dispatches.
- **AI Voice Scam & Deepfake Detector**: Acoustic Fourier spectral waveform animation, transcribed conversation timeline, and deepfake pitch anomaly charts.
- **Payment Screenshot Forgery Inspector**: OCR text extraction, EXIF software signature inspection (*Photoshop / PixelCut*), ELA compression noise score, and interactive red bounding box overlay visualizer.

### 2. 📊 SOC Command AI Security Dashboard
- Overall Security Score (98.4/100), AI Defense Directives, Intercepted Fraud Analytics bar charts, Risk Distribution, Recent Threat Diagnostics, Transaction Analysis Ledger.

### 3. 🏢 Enterprise Cyber Fraud Analytics Suite
- Monthly Fraud Volume & Prevented Losses trends (Jan – Jul 2026, cumulative ₹ 863+ Cr saved), Threat Category Share, 28 Indian States Regional Risk Breakdown, Predictive AI Risk Forecast (Q3/Q4 2026), Bank Telemetry SDK Code Snippets (TS, Py, cURL), RBI CSITE & DPDP Act 2023 Compliance Directives.

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- Node.js 18.0+ or Node.js 22 LTS
- npm or yarn

### Installation Commands

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/sentinel-ai.git

# Navigate into the project folder
cd sentinel-ai

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **UI & Logic**: React 19, TypeScript
- **Styling**: Tailwind CSS (Dark Obsidian Cyber Theme)
- **Animations**: Framer Motion, GSAP
- **QR Code Decoding**: jsQR + Custom Morphological Dilation Filter Pipeline
- **Icons**: Lucide React

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
