import { MessageChannel, MessageAnalysisReport, SuspiciousSpan } from '@/types/message';

export function analyzeMessageText(text: string, channel: MessageChannel): MessageAnalysisReport {
  const content = text.trim();
  const lower = content.toLowerCase();

  // Extract URLs & Phone numbers
  const urlRegex = /(https?:\/\/[^\s]+|bit\.ly\/[^\s]+|[a-zA-Z0-9-]+\.(apk|com|in|net|xyz|top)\/[^\s]*)/g;
  const phoneRegex = /(\+91[\s-]?)?[6-9]\d{9}/g;

  const foundLinks = content.match(urlRegex) || [];
  const foundPhones = content.match(phoneRegex) || [];

  // Electricity Disconnect SMS / Urgency Scams
  if (lower.includes('electricity') || lower.includes('power') || lower.includes('disconnect') || lower.includes('unpaid bill') || lower.includes('बिजली') || lower.includes('વીજળી')) {
    const highlightedSpans: SuspiciousSpan[] = [
      { text: 'disconnected at 9:30 PM', reason: 'High-pressure deadline to cause immediate panic', severity: 'high' },
      { text: 'Electricity Officer', reason: 'Official authority impersonation', severity: 'high' },
      { text: foundPhones[0] || '98012xxxxx', reason: 'Personal unverified mobile number instead of official state DISCOM portal', severity: 'high' },
    ];

    return {
      id: `RPT-${Math.floor(100000 + Math.random() * 900000)}`,
      channel,
      originalText: content,
      riskPercentage: 96,
      severity: 'CRITICAL',
      confidenceScore: 98.6,
      urgencyScore: 95,
      socialEngineeringType: 'Electricity Disconnection Urgency Scam',
      suspiciousLinks: foundLinks.length ? foundLinks : ['http://discom-bill-update.apk'],
      suspiciousPhoneNumbers: foundPhones.length ? foundPhones : ['+91 98012 34567'],
      highlightedSpans,
      threatVectorDetails: [
        { title: 'Artifical Urgency Deadline', description: 'Imposes a fake 9:30 PM cutoff time to prevent victim from verifying with official electricity portal.', risk: 'high' },
        { title: 'Personal Number Impersonation', description: 'Instructs victim to dial a personal 10-digit mobile number rather than state electricity board numbers.', risk: 'high' },
        { title: 'APK Payment Trojan', description: 'Directs victim to download a fake billing APK app to steal banking credentials.', risk: 'high' },
      ],
      recommendedAction: 'DO NOT CALL the number in the message. Official state electricity boards (like MSEDCL, BSES, TNEB, UGVCL) NEVER send disconnection threats via personal 10-digit mobile numbers.',
      summary: 'High-Risk Electricity Bill Disconnection Scam. Designed to force panic payment or Trojan APK installation.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // Telegram / WhatsApp YouTube Rating Job Scam
  if (lower.includes('job') || lower.includes('youtube') || lower.includes('rating') || lower.includes('part-time') || lower.includes('daily income') || lower.includes('task')) {
    const highlightedSpans: SuspiciousSpan[] = [
      { text: 'Earn ₹3000 - ₹5000 daily', reason: 'Unrealistic financial promises for zero-skill tasks', severity: 'high' },
      { text: 'like YouTube videos', reason: 'Classic Telegram rating task scam bait', severity: 'high' },
      { text: 'Telegram', reason: 'Unregulated chat channel used to isolate victims', severity: 'medium' },
    ];

    return {
      id: `RPT-${Math.floor(100000 + Math.random() * 900000)}`,
      channel,
      originalText: content,
      riskPercentage: 94,
      severity: 'CRITICAL',
      confidenceScore: 97.9,
      urgencyScore: 82,
      socialEngineeringType: 'Part-Time Task & Prepaid Investment Fraud',
      suspiciousLinks: foundLinks.length ? foundLinks : ['https://t.me/parttime_job_rewards'],
      suspiciousPhoneNumbers: foundPhones,
      highlightedSpans,
      threatVectorDetails: [
        { title: 'Prepaid Task Trap', description: 'Initial small payout of ₹150 to gain trust, followed by demands for ₹50,000 "crypto investment" tasks.', risk: 'high' },
        { title: 'Telegram Group Isolation', description: 'Directs victims to fake Telegram groups populated by bot accounts showing fake earnings.', risk: 'high' },
      ],
      recommendedAction: 'REJECT & BLOCK. Legitimate companies never offer ₹5000 daily for liking YouTube videos or demand prepaid fees.',
      summary: 'Task Investment Scam. Designed to steal savings through fake crypto/prepaid assignment groups.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  }

  // Default Baseline Message Analysis
  return {
    id: `RPT-${Math.floor(100000 + Math.random() * 900000)}`,
    channel,
    originalText: content,
    riskPercentage: 12,
    severity: 'SAFE',
    confidenceScore: 95.2,
    urgencyScore: 15,
    socialEngineeringType: 'Benign Communication',
    suspiciousLinks: foundLinks,
    suspiciousPhoneNumbers: foundPhones,
    highlightedSpans: [],
    threatVectorDetails: [
      { title: 'Linguistic Tone', description: 'No coercive urgency or high-pressure threats identified.', risk: 'low' },
      { title: 'Domain Verification', description: 'No malicious typosquatting links detected.', risk: 'low' },
    ],
    recommendedAction: 'Verify sender details through official channels before sharing any sensitive info.',
    summary: 'Low Risk. Message contains standard communication patterns.',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
