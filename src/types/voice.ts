export interface TranscriptSegment {
  timestamp: string; // e.g. "00:12"
  speaker: 'Caller (Suspected Fraudster)' | 'Victim';
  text: string;
  detectedRisk?: 'OTP_REQUEST' | 'BANK_IMPERSONATION' | 'LEGAL_THREAT' | 'PRESSURE_TACTIC';
}

export interface VoiceAnalysisResult {
  id: string;
  audioFileName: string;
  duration: string;
  confidenceScore: number; // 0 to 100
  riskScore: number; // 0 to 100
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  isAcousticDeepfake: boolean;
  deepfakeSpectralScore: number; // 0 to 100
  detectedFlags: {
    otpRequest: boolean;
    threats: boolean;
    bankImpersonation: boolean;
    pressureTactics: boolean;
  };
  keywords: string[];
  transcriptSegments: TranscriptSegment[];
  summary: string;
  recommendations: string[];
  analyzedAt: string;
}
