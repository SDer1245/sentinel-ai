export type QRCategory =
  | 'PAYMENT_UPI'
  | 'SOCIAL_PROFILE'
  | 'WIFI_NETWORK'
  | 'VCARD_CONTACT'
  | 'GEO_LOCATION'
  | 'CALENDAR_EVENT'
  | 'EMAIL_SMS_TEL'
  | 'CRYPTO_WALLET'
  | 'WEB_URL'
  | 'PLAIN_TEXT';

export interface SocialProfileInfo {
  platform: 'Instagram' | 'YouTube' | 'Twitter / X' | 'LinkedIn' | 'Facebook' | 'GitHub' | 'Telegram' | 'WhatsApp' | 'Snapchat' | 'TikTok' | 'Discord' | 'Reddit' | 'Website Domain';
  username: string;
  profileUrl: string;
  isVerifiedPlatform: boolean;
  domainAgeInfo?: string;
}

export interface WifiPayload {
  ssid: string;
  password?: string;
  encryption: 'WPA/WPA2' | 'WEP' | 'NOPASS' | 'WPA3';
  isHidden: boolean;
}

export interface VCardPayload {
  fullName: string;
  phone?: string;
  email?: string;
  organization?: string;
  title?: string;
  website?: string;
}

export interface GeoPayload {
  latitude: number;
  longitude: number;
  query?: string;
  mapsUrl: string;
}

export interface CalendarPayload {
  title: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  description?: string;
}

export interface EmailSmsPayload {
  type: 'email' | 'sms' | 'tel';
  recipient: string;
  subject?: string;
  body?: string;
}

export interface CryptoPayload {
  coin: 'Bitcoin' | 'Ethereum' | 'Solana' | 'USDT' | 'Dogecoin' | 'BNB';
  address: string;
  amount?: string;
}

export interface DecodedQRPayload {
  category: QRCategory;
  rawUri: string;
  vpa: string;
  merchantName: string;
  requestedAmount?: string;
  transactionRef?: string;
  currency: string;
  isCollectRequest: boolean;
  npciVerified: boolean;
  soundboxMatch: boolean;
  riskScore: number; // 0 to 100
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  confidenceScore: number;
  aiExplanation: string;
  recommendation: string;
  socialProfile?: SocialProfileInfo;
  wifiData?: WifiPayload;
  vcardData?: VCardPayload;
  geoData?: GeoPayload;
  calendarData?: CalendarPayload;
  emailSmsData?: EmailSmsPayload;
  cryptoData?: CryptoPayload;
  detectedVectors: {
    label: string;
    risk: 'high' | 'medium' | 'low';
    description: string;
  }[];
}

export interface QRScanHistoryItem {
  id: string;
  timestamp: string;
  vpa: string;
  merchantName: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'SAFE';
  riskScore: number;
}
