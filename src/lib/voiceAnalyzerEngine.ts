import { VoiceAnalysisResult, TranscriptSegment } from '@/types/voice';

export function analyzeVoiceAudio(fileName: string, sampleType?: string): VoiceAnalysisResult {
  const name = (sampleType || fileName).toLowerCase();

  // Sample 1: Fake Bank Manager OTP Request
  if (name.includes('otp') || name.includes('bank') || name.includes('manager')) {
    const transcriptSegments: TranscriptSegment[] = [
      { timestamp: '00:04', speaker: 'Caller (Suspected Fraudster)', text: 'Good morning, I am calling from HDFC Bank Credit Card Department. Your card is blocked due to mandatory KYC update.', detectedRisk: 'BANK_IMPERSONATION' },
      { timestamp: '00:14', speaker: 'Victim', text: 'Oh, really? How do I unblock it?' },
      { timestamp: '00:22', speaker: 'Caller (Suspected Fraudster)', text: 'I have sent an OTP to your phone right now. Tell me the 6-digit OTP code immediately or your account will be permanently frozen within 5 minutes!', detectedRisk: 'OTP_REQUEST' },
      { timestamp: '00:35', speaker: 'Caller (Suspected Fraudster)', text: 'Quick, read out the OTP or you will incur a penalty fee of ₹10,000!', detectedRisk: 'PRESSURE_TACTIC' },
    ];

    return {
      id: `V-AUD-${Math.floor(100000 + Math.random() * 900000)}`,
      audioFileName: fileName || 'hdfc_kyc_otp_scam_call.wav',
      duration: '00:45',
      confidenceScore: 98.9,
      riskScore: 97,
      severity: 'CRITICAL',
      isAcousticDeepfake: false,
      deepfakeSpectralScore: 24,
      detectedFlags: {
        otpRequest: true,
        threats: true,
        bankImpersonation: true,
        pressureTactics: true,
      },
      keywords: ['OTP Request', 'HDFC Bank Manager', 'KYC Update', 'Account Frozen', 'Penalty Fee'],
      transcriptSegments,
      summary: 'High-Risk Bank Manager Impersonation & OTP Extortion Call. The caller attempts to steal banking OTPs under time pressure.',
      recommendations: [
        'NEVER share your OTP with anyone calling on phone. Bank employees NEVER ask for OTPs or PINs.',
        'Disconnect the call immediately and call your bank customer care printed on your debit card.',
        'File an instant cyber complaint on 1930 Cyber Helpline.',
      ],
      analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // Sample 2: Digital Arrest Police Call (CBI Narcotics Extortion)
  if (name.includes('arrest') || name.includes('police') || name.includes('cbi') || name.includes('skype')) {
    const transcriptSegments: TranscriptSegment[] = [
      { timestamp: '00:05', speaker: 'Caller (Suspected Fraudster)', text: 'This is DCP Vikram from Narcotics Control Bureau Delhi. A parcel linked to your AADHAAR has 15 passports and MDMA drugs.', detectedRisk: 'LEGAL_THREAT' },
      { timestamp: '00:18', speaker: 'Victim', text: 'Sir I did not send any parcel to Taiwan!' },
      { timestamp: '00:26', speaker: 'Caller (Suspected Fraudster)', text: 'You are placed under digital arrest via Skype immediately. Stay on video call. Do not inform family or lawyer.', detectedRisk: 'PRESSURE_TACTIC' },
      { timestamp: '00:40', speaker: 'Caller (Suspected Fraudster)', text: 'Transfer ₹2,00,000 to RBI verification account for clearance or police will raid your house.', detectedRisk: 'PRESSURE_TACTIC' },
    ];

    return {
      id: `V-AUD-${Math.floor(100000 + Math.random() * 900000)}`,
      audioFileName: fileName || 'cbi_digital_arrest_call.mp3',
      duration: '01:12',
      confidenceScore: 99.4,
      riskScore: 99,
      severity: 'CRITICAL',
      isAcousticDeepfake: true,
      deepfakeSpectralScore: 89,
      detectedFlags: {
        otpRequest: false,
        threats: true,
        bankImpersonation: true,
        pressureTactics: true,
      },
      keywords: ['Digital Arrest', 'DCP Narcotics', 'MDMA Parcel', 'Skype Video Call', 'RBI Clearance Account'],
      transcriptSegments,
      summary: 'Critical Digital Arrest Police Extortion Call with Synthetic Acoustic Voice Anomalies.',
      recommendations: [
        'DISCONNECT CALL IMMEDIATELY. Indian police NEVER issue "Digital Arrests" or conduct court trials over Skype.',
        'Do NOT transfer any money to "RBI clearance accounts". These are illegal mule accounts.',
        'Report immediately to 1930 Cyber Helpline and cybercrime.gov.in.',
      ],
      analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // Baseline Default Analysis (AI Voice Cloning Kidnapping Scam)
  const transcriptSegments: TranscriptSegment[] = [
    { timestamp: '00:02', speaker: 'Caller (Suspected Fraudster)', text: 'Papa please help me! I got arrested in an accident near college!', detectedRisk: 'PRESSURE_TACTIC' },
    { timestamp: '00:10', speaker: 'Victim', text: 'Rahul?! Is that you? What happened?!' },
    { timestamp: '00:18', speaker: 'Caller (Suspected Fraudster)', text: 'Send ₹50,000 to this UPI handle right now or inspector will put me in jail!', detectedRisk: 'PRESSURE_TACTIC' },
  ];

  return {
    id: `V-AUD-${Math.floor(100000 + Math.random() * 900000)}`,
    audioFileName: fileName || 'sample_voice_deepfake.mp3',
    duration: '00:32',
    confidenceScore: 97.6,
    riskScore: 96,
    severity: 'CRITICAL',
    isAcousticDeepfake: true,
    deepfakeSpectralScore: 94,
    detectedFlags: {
      otpRequest: false,
      threats: true,
      bankImpersonation: false,
      pressureTactics: true,
    },
    keywords: ['AI Voice Clone', 'Kin Emergency', 'Urgent UPI Transfer', 'Accident Bait'],
    transcriptSegments,
    summary: 'AI Voice Cloning Kin Distress Scam. Uses synthetic pitch modulation to imitate a family member.',
    recommendations: [
      'Hang up and call your family member directly on their normal phone number to verify their safety.',
      'Ask a personal question that only your family member would know.',
      'Report the caller number to 1930 Cyber Helpline.',
    ],
    analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
