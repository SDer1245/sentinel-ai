export interface BoundingBoxRegion {
  id: string;
  x: number; // Percentage relative to image width
  y: number; // Percentage relative to image height
  width: number;
  height: number;
  label: string;
  reason: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export interface OCRData {
  utr: string;
  amount: string;
  payerVPA: string;
  payeeName: string;
  timestamp: string;
  appName: 'GPay' | 'PhonePe' | 'Paytm' | 'BHIM' | 'HDFC Bank';
}

export interface MetadataInspection {
  softwareSignature?: string; // e.g. "Photoshop CS6 / PixelCut Mobile"
  creationDateMismatch: boolean;
  resolutionRatioValid: boolean;
  exifStripped: boolean;
  elaScore: number; // Error Level Analysis 0 to 100
}

export interface ScreenshotForensicReport {
  id: string;
  fileName: string;
  fraudScore: number; // 0 to 100
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  confidenceScore: number;
  ocrData: OCRData;
  metadata: MetadataInspection;
  manipulationFlags: {
    fontAlignmentMismatch: boolean;
    textOverlayArtifacts: boolean;
    pixelCloningDetected: boolean;
    utrChecksumInvalid: boolean;
  };
  highlightedRegions: BoundingBoxRegion[];
  detailedExplanation: string;
  recommendations: string[];
  analyzedAt: string;
}
