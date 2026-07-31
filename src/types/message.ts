export type MessageChannel = 'SMS' | 'WHATSAPP' | 'EMAIL';

export interface SuspiciousSpan {
  text: string;
  reason: string;
  severity: 'high' | 'medium' | 'low';
}

export interface MessageAnalysisReport {
  id: string;
  channel: MessageChannel;
  originalText: string;
  riskPercentage: number; // 0 to 100
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  confidenceScore: number;
  urgencyScore: number; // 0 to 100
  socialEngineeringType: string;
  suspiciousLinks: string[];
  suspiciousPhoneNumbers: string[];
  highlightedSpans: SuspiciousSpan[];
  threatVectorDetails: {
    title: string;
    description: string;
    risk: 'high' | 'medium' | 'low';
  }[];
  recommendedAction: string;
  summary: string;
  timestamp: string;
}
