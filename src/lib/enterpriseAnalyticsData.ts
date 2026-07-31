import { MonthlyTrendData, ThreatCategoryShare, GeographicRiskState, AIPredictionModel } from '@/types/analytics';

export const MONTHLY_TRENDS_DATA: MonthlyTrendData[] = [
  { month: 'Jan 2026', attempts: 540000, preventedCapitalINR: '₹ 94 Cr', preventedCapitalNumeric: 94 },
  { month: 'Feb 2026', attempts: 610000, preventedCapitalINR: '₹ 108 Cr', preventedCapitalNumeric: 108 },
  { month: 'Mar 2026', attempts: 680000, preventedCapitalINR: '₹ 115 Cr', preventedCapitalNumeric: 115 },
  { month: 'Apr 2026', attempts: 720000, preventedCapitalINR: '₹ 128 Cr', preventedCapitalNumeric: 128 },
  { month: 'May 2026', attempts: 790000, preventedCapitalINR: '₹ 134 Cr', preventedCapitalNumeric: 134 },
  { month: 'Jun 2026', attempts: 830000, preventedCapitalINR: '₹ 142 Cr', preventedCapitalNumeric: 142 },
  { month: 'Jul 2026', attempts: 890000, preventedCapitalINR: '₹ 152 Cr', preventedCapitalNumeric: 152 },
];

export const THREAT_CATEGORIES_SHARE: ThreatCategoryShare[] = [
  { category: 'UPI Collect & Soundbox Spoof', sharePercentage: 42, color: 'bg-cyan-400', interceptCount: 2037000 },
  { category: 'Digital Arrest Police Extortion', sharePercentage: 28, color: 'bg-rose-400', interceptCount: 1358000 },
  { category: 'AI Voice Cloning Kin Deepfakes', sharePercentage: 18, color: 'bg-indigo-400', interceptCount: 873000 },
  { category: 'Phishing APK & Banking Trojans', sharePercentage: 12, color: 'bg-amber-400', interceptCount: 582000 },
];

export const GEOGRAPHIC_STATE_RISK: GeographicRiskState[] = [
  { state: 'Jharkhand (Jamtara / Deoghar)', activeNodes: 1420, riskScore: 98, primaryThreat: 'UPI Collect & Electricity Bill Scam' },
  { state: 'Delhi-NCR (Mewat / Nuh Belt)', activeNodes: 1890, riskScore: 99, primaryThreat: 'Digital Arrest & OLX QR Fraud' },
  { state: 'Maharashtra (Mumbai Metro)', activeNodes: 1250, riskScore: 91, primaryThreat: 'Acoustic Executive Voice Deepfake' },
  { state: 'Karnataka (Bengaluru Tech Corridor)', activeNodes: 940, riskScore: 88, primaryThreat: 'Telegram Task Investment Trap' },
  { state: 'Telangana (Cyberabad / Hyderabad)', activeNodes: 1100, riskScore: 90, primaryThreat: 'Illegal Loan App Extortion' },
  { state: 'West Bengal (Kolkata Metro)', activeNodes: 780, riskScore: 82, primaryThreat: 'SIM Swap & AADHAAR Biometric Trap' },
];

export const AI_PREDICTION_MODELS: AIPredictionModel[] = [
  {
    vectorName: 'Multi-Hop Graph Mule Account Splitting',
    projectedGrowth: '+38% in Q3 2026',
    riskLevel: 'CRITICAL',
    summary: 'Automated bots splitting stolen funds across 500+ micro-mule UPI accounts in under 5 seconds to bypass manual bank freeze velocity limits.',
  },
  {
    vectorName: 'Real-Time Video Deepfake Face-Swapping',
    projectedGrowth: '+45% in Q4 2026',
    riskLevel: 'CRITICAL',
    summary: 'Generative video AI rendering real-time police officer uniforms on Skype video calls with zero latency.',
  },
  {
    vectorName: 'Post-Quantum Encryption Key Harvesting',
    projectedGrowth: '+22% in 2027',
    riskLevel: 'HIGH',
    summary: 'Harvest-now-decrypt-later attacks targeting legacy banking TLS sessions.',
  },
];
