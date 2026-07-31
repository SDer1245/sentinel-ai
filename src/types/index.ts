export type ThreatSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE';

export type ScamCategory = 
  | 'UPI_SPOOF' 
  | 'DIGITAL_ARREST' 
  | 'VOICE_DEEPFAKE' 
  | 'PHISHING_APK' 
  | 'TRADING_PUMP' 
  | 'LOAN_EXTORTION' 
  | 'WHATSAPP_JOB';

export interface ThreatAnalysisResult {
  riskScore: number; // 0 to 100
  severity: ThreatSeverity;
  category: ScamCategory;
  title: string;
  summary: string;
  threatDetails: string[];
  threatVectors?: any[];
  recommendedAction: string;
  confidenceScore: number;
  detectedVectors: {
    label: string;
    risk: string;
    description?: string;
  }[];
  officialHelplineAction?: string;
}

export interface LiveAttackFeedItem {
  id: string;
  timestamp: string;
  region: string;
  category: ScamCategory;
  categoryLabel: string;
  preventedAmount: string;
  riskScore: number;
  status: 'NEUTRALIZED' | 'ISOLATED' | 'BLOCKED';
}

export interface RegionalRiskMetric {
  region: string;
  activeIncidents: number;
  riskLevel: ThreatSeverity;
  topThreat: string;
  coordinates: { x: number; y: number }; // Percentage relative to map container
}

export interface SandboxPayload {
  name: string;
  category: ScamCategory;
  sampleInput: string;
  telemetryData: {
    ipOrigin: string;
    deviceTrustScore: number;
    patternEntropy: number;
    muleGraphConnection: boolean;
  };
  expectedResult: ThreatSeverity;
}
