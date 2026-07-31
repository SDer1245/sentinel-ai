export interface MonthlyTrendData {
  month: string; // e.g. "Jan", "Feb", ... "Jul"
  attempts: number;
  preventedCapitalINR: string; // e.g. "₹ 98 Cr"
  preventedCapitalNumeric: number;
}

export interface ThreatCategoryShare {
  category: string;
  sharePercentage: number;
  color: string;
  interceptCount: number;
}

export interface GeographicRiskState {
  state: string;
  activeNodes: number;
  riskScore: number;
  primaryThreat: string;
}

export interface AIPredictionModel {
  vectorName: string;
  projectedGrowth: string; // e.g. "+34%"
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  summary: string;
}
