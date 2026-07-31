export interface URLAnalysisReport {
  id: string;
  targetURL: string;
  domainName: string;
  isTyposquatting: boolean;
  targetBrandImpersonated?: string; // e.g. "State Bank of India (SBI)"
  httpsSecure: boolean;
  sslCertificateValid: boolean;
  blacklistedCERTIn: boolean;
  blacklistedPhishTank: boolean;
  riskPercentage: number; // 0 to 100
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  confidenceScore: number;
  threatDetails: {
    title: string;
    description: string;
    risk: 'high' | 'medium' | 'low';
  }[];
  explanation: string;
  recommendations: string[];
  analyzedAt: string;
}
