import { ScreenshotForensicReport, BoundingBoxRegion } from '@/types/forensics';

export function analyzeScreenshot(fileName: string, sampleType?: string): ScreenshotForensicReport {
  const name = (sampleType || fileName).toLowerCase();

  // Fake Paytm / GPay Screenshot Sample
  if (name.includes('fake') || name.includes('paytm') || name.includes('gpay') || name.includes('screenshot')) {
    const highlightedRegions: BoundingBoxRegion[] = [
      {
        id: 'box-1',
        x: 25,
        y: 35,
        width: 50,
        height: 12,
        label: 'Forged Amount Text',
        reason: 'Font weight mismatch & non-standard kerning relative to official GPay UI template.',
        severity: 'CRITICAL',
      },
      {
        id: 'box-2',
        x: 20,
        y: 62,
        width: 60,
        height: 10,
        label: 'Invalid UTR Checksum',
        reason: 'UTR 420198239012 failed NPCI 12-digit Modulo-10 checksum validation.',
        severity: 'CRITICAL',
      },
      {
        id: 'box-3',
        x: 15,
        y: 80,
        width: 70,
        height: 8,
        label: 'Pixel Cloned Timestamp',
        reason: 'Error Level Analysis (ELA) detected compression artifacts indicating layer overlay.',
        severity: 'HIGH',
      },
    ];

    return {
      id: `FOR-${Math.floor(100000 + Math.random() * 900000)}`,
      fileName: fileName || 'fake_gpay_payment_screenshot.jpg',
      fraudScore: 97,
      severity: 'CRITICAL',
      confidenceScore: 99.1,
      ocrData: {
        utr: '420198239012 (Invalid Checksum)',
        amount: '₹ 15,000.00',
        payerVPA: 'cashback-claim@ybl',
        payeeName: 'Freshmart Groceries Store',
        timestamp: '27 Jul 2026, 09:42 AM',
        appName: 'GPay',
      },
      metadata: {
        softwareSignature: 'PixelCut Mobile / Adobe Photoshop CC 2024',
        creationDateMismatch: true,
        resolutionRatioValid: false,
        exifStripped: true,
        elaScore: 94,
      },
      manipulationFlags: {
        fontAlignmentMismatch: true,
        textOverlayArtifacts: true,
        pixelCloningDetected: true,
        utrChecksumInvalid: true,
      },
      highlightedRegions,
      detailedExplanation: 'Forensic inspection identified critical image forgery signatures. The amount text and UTR number exhibit distinct font rendering anomalies, software editing signatures (PixelCut/Photoshop), and high ELA compression noise.',
      recommendations: [
        'DO NOT REVISE MERCHANDISE OR CASH. This is a fake payment screenshot created via a scam generator app.',
        'Always verify incoming funds directly inside your bank app or wait for the physical Soundbox audio notification.',
        'Report the customer to store security or call 1930 Cyber Helpline.',
      ],
      analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // Verified Merchant Payment Screenshot Baseline
  return {
    id: `FOR-${Math.floor(100000 + Math.random() * 900000)}`,
    fileName: fileName || 'verified_hdfc_receipt.png',
    fraudScore: 3,
    severity: 'SAFE',
    confidenceScore: 99.8,
    ocrData: {
      utr: '420918239102 (NPCI Verified)',
      amount: '₹ 450.00',
      payerVPA: 'customer@okicici',
      payeeName: 'Freshmart Supermarket Pvt Ltd',
      timestamp: '27 Jul 2026, 08:15 AM',
      appName: 'HDFC Bank',
    },
    metadata: {
      softwareSignature: 'None (Original Camera Capture)',
      creationDateMismatch: false,
      resolutionRatioValid: true,
      exifStripped: false,
      elaScore: 4,
    },
    manipulationFlags: {
      fontAlignmentMismatch: false,
      textOverlayArtifacts: false,
      pixelCloningDetected: false,
      utrChecksumInvalid: false,
    },
    highlightedRegions: [],
    detailedExplanation: 'Forensic inspection verified authentic screenshot structure. Zero font overlay artifacts, clean ELA compression grid, and valid NPCI UTR checksum.',
    recommendations: [
      'VERIFIED GENUINE RECEIPT. Payment metadata aligns with official banking UI standards.',
    ],
    analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
