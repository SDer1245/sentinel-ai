import { SupportedLanguage, ChatMessageItem } from '@/types/assistant';

export const SYSTEM_PROMPTS = {
  en: "I am SentinelAI, India's AI Financial Safety Assistant. I help citizens understand scams in simple terms and protect their bank accounts.",
  hi: "मैं सेंटिनल-एआई हूँ, भारत का एआई वित्तीय सुरक्षा सहायक। मैं आपको सरल हिंदी में साइबर घोटालों से बचने के तरीके बताता हूँ।",
  gu: "હું સેન્ટિનલ-એઆઈ છું, ભારતનો એઆઈ નાણાકીય સુરક્ષા સહાયક. હું તમને સરળ ગુજરાતીમાં સાયબર સ્કેમથી બચવાના રસ્તા બતાવું છું.",
};

export function generateAssistantResponse(prompt: string, lang: SupportedLanguage): { text: string; simpleExplanation: string } {
  const p = prompt.toLowerCase();

  // Digital Arrest / Police Extortion
  if (p.includes('digital arrest') || p.includes('police') || p.includes('cbi') || p.includes('डिजिटल अरेस्ट') || p.includes('ડિજિટલ અરેસ્ટ')) {
    if (lang === 'hi') {
      return {
        text: `### 🚨 डिजिटल अरेस्ट (Digital Arrest) घोटाले से सावधान रहें!

**सच्चाई:** भारत में कोई भी पुलिस अधिकारी, सीबीआई (CBI), या नारकोटिक्स (NCB) विभाग आपको **स्काइप (Skype) या वीडियो कॉल पर डिजिटल अरेस्ट नहीं कर सकता।**

#### 🛑 ठग क्या करते हैं?
1. नकली पुलिस वर्दी पहनकर वीडियो कॉल करते हैं।
2. दावा करते हैं कि आपके आधार कार्ड पर एक पार्सल पकड़ा गया है जिसमें ड्रग्स हैं।
3. डर दिखाकर कहते हैं कि रिहाई के लिए "आरबीआई वेरिफिकेशन अकाउंट" में पैसे ट्रांसफर करें।

#### 🛡️ तुरंत क्या करें?
- **कॉल तुरंत काट दें!** 
- किसी को भी पैसे न भेजें।
- राष्ट्रीय साइबर हेल्पलाइन नंबर **1930** पर कॉल करें या [cybercrime.gov.in](https://cybercrime.gov.in) पर शिकायत दर्ज करें।`,
        simpleExplanation: "सरल शब्दों में: पुलिस कभी भी वीडियो कॉल पर पैसे नहीं मांगती या किसी को घर में ऑनलाइन गिरफ्तार (Digital Arrest) नहीं करती। यह 100% धोखाधड़ी है।",
      };
    }

    if (lang === 'gu') {
      return {
        text: `### 🚨 ડિજિટલ અરેસ્ટ (Digital Arrest) સ્કેમથી સાવધાન!

**સત્ય:** ભારતમાં કોઈપણ પોલીસ અધિકારી, સીબીઆઈ (CBI) કે નાર્કોટિક્સ વિભાગ તમને **વીડિયો કૉલ કે સ્કાયપે (Skype) પર ડિજિટલ અરેસ્ટ કરી શકતો નથી.**

#### 🛑 સ્કેમર્સ શું કરે છે?
1. નકલી પોલીસ યુનિફોર્મ પહેરીને વીડિયો કૉલ કરે છે.
2. દાવો કરે છે કે તમારા આધાર કાર્ડ પર ડ્રગ્સ સાથેનું પાર્સલ પકડાયું છે.
3. ડર બતાવીને "RBI વેરિફિકેશન એકાઉન્ટ"માં પૈસા ટ્રાન્સફર કરવાનું કહે છે.

#### 🛡️ તુરંત શું કરવું?
- **કૉલ તુરંત ડિસ્કનેક્ટ કરો!**
- કોઈને પણ પૈસા મોકલશો નહીં.
- રાષ્ટ્રીય સાયબર હેલ્પલાઇન નંબર **1930** પર કૉલ કરો.`,
        simpleExplanation: "સરળ શબ્દોમાં: પોલીસ ક્યારેય વીડિયો કૉલ પર પૈસા માગતી નથી કે ઓનલાઇન ધરપકડ કરતી નથી. આ 100% ફ્રોડ છે.",
      };
    }

    return {
      text: `### 🚨 Understanding Digital Arrest Extortion Scams

**The Truth:** No police officer, CBI official, or Narcotics Control Bureau (NCB) agent in India has legal authority to place you under **"Digital Arrest" via Skype, WhatsApp, or video call.**

#### 🛑 Common Fraudster Tactics:
1. They wear fake police uniforms in front of fake police station backdrops.
2. Claim a parcel seized in Customs has drugs or fake passports linked to your AADHAAR.
3. Coerce you to remain on continuous video call and demand funds to be transferred to "RBI Verification Accounts".

#### 🛡️ Immediate Defense Action:
- **Disconnect the video call immediately.**
- **NEVER transfer money.** Real police do not collect fines over personal bank accounts.
- Call National Cyber Crime Helpline **1930** immediately.`,
      simpleExplanation: "In simple words: Indian police NEVER arrest people over Skype or ask for money on video calls. It is 100% fake extortion.",
    };
  }

  // UPI Collect & PIN Trap
  if (p.includes('upi') || p.includes('pin') || p.includes('collect') || p.includes('soundbox') || p.includes('यूपीआई') || p.includes('યુપીઆઈ')) {
    if (lang === 'hi') {
      return {
        text: `### 💳 यूपीआई और क्यूआर कोड (UPI PIN Trap) धोखाधड़ी

**सुनहरा नियम:** यूपीआई पिन (UPI PIN) दर्ज करने से **हमेशा आपके खाते से पैसे कटते हैं**। पैसे प्राप्त (Receive) करने के लिए कभी भी PIN की आवश्यकता नहीं होती!

#### 🛑 फर्जी क्यूआर और कलेक्ट रिक्वेस्ट से बचें:
- यदि कोई कहे कि "पैसे प्राप्त करने के लिए क्यूआर स्कैन करें", तो वह झूठ बोल रहा है।
- 'rbi-refund@ybl' या 'cashback-claim@okaxis' जैसे फर्जी VPA नाम पर कभी भरोसा न करें।`,
        simpleExplanation: "सरल शब्दों में: पैसे लेते समय कभी भी अपना UPI PIN मत डालिए। UPI PIN सिर्फ पैसे भेजने के लिए होता है।",
      };
    }

    if (lang === 'gu') {
      return {
        text: `### 💳 યુપીઆઈ પિન (UPI PIN Trap) ફ્રોડથી બચો

**સુવર્ણ નિયમ:** યુપીઆઈ પિન (UPI PIN) દાખલ કરવાથી **હંમેશા તમારા ખાતામાંથી પૈસા કપાય છે**. પૈસા મેળવવા (Receive કરવા) માટે ક્યારેય પિનની જરૂર પડતી નથી!

#### 🛑 નકલી QR અને રિફંડ ટ્રેપથી બચો:
- જો કોઈ કહે કે "પૈસા મેળવવા માટે QR સ્કેન કરો", તો તે જૂઠું બોલે છે.
- નકલી VPA હેન્ડલ્સ પર ક્યારેય વિશ્વાસ ન કરો.`,
        simpleExplanation: "સરળ શબ્દોમાં: પૈસા લેતી વખતે ક્યારેય તમારો UPI PIN નાખશો નહીં. પિન માત્ર પૈસા મોકલવા માટે જ હોય છે.",
      };
    }

    return {
      text: `### 💳 UPI PIN Traps & QR Code Cashback Fraud

**Golden Rule:** Entering your UPI PIN **ALWAYS DEBITS money** from your account. Receiving money NEVER requires entering your UPI PIN!

#### 🛑 Warning Flags:
- Fraudsters send "UPI Collect" requests labeled "Refund" or "Cashback".
- Scanning a QR code authorizes a debit, not a credit.`,
      simpleExplanation: "In simple words: You NEVER need your UPI PIN to receive money. Entering PIN means money is leaving your bank account.",
    };
  }

  // Baseline General Safety Response
  if (lang === 'hi') {
    return {
      text: `### 🛡️ सेंटिनल-एआई वित्तीय सुरक्षा गाइड

आपकी सुरक्षा हमारी पहली प्राथमिकता है। वित्तीय साइबर अपराध की स्थिति में:

1. **गोल्डन आवर (Golden Hour):** घटना के 1-2 घंटे के भीतर साइबर हेल्पलाइन **1930** पर कॉल करें।
2. **बैंक लॉकआउट:** अपने बैंक कस्टमर केयर को कॉल करके तुरंत यूपीआई और नेटबैंकिंग ब्लॉक करें।
3. **सबूत सुरक्षित रखें:** एसएमएस, व्हाट्सएप चैट और यूपीआई यूटीआर (UTR) नंबर का स्क्रीनशॉट लें।`,
      simpleExplanation: "सरल शब्दों में: किसी भी फ्रॉड की स्थिति में तुरंत 1930 नंबर पर कॉल करें और अपना बैंक अकाउंट ब्लॉक करवाएं।",
    };
  }

  if (lang === 'gu') {
    return {
      text: `### 🛡️ સેન્ટિનલ-એઆઈ નાણાકીય સુરક્ષા માર્ગદર્શિકા

તમારી સુરક્ષા અમારી પ્રથમ પ્રાથમિકતા છે. નાણાકીય સાયબર ક્રાઇમની સ્થિતિમાં:

1. **ગોલ્ડન અવર (Golden Hour):** બનાવના 1-2 કલાકની અંદર સાયબર હેલ્પલાઇન **1930** પર કૉલ કરો.
2. **બેંક લૉકઆઉટ:** તમારા બેંક કસ્ટમર કેરને કૉલ કરીને તુરંત યુપીઆઈ અને નેટબેંકિંગ બ્લૉક કરો.
3. **પુરાવા સાચવો:** એસએમએસ અને યુપીઆઈ UTR નંબરના સ્ક્રીનશૉટ લો.`,
      simpleExplanation: "સરળ શબ્દોમાં: કોઈપણ ફ્રોડની સ્થિતિમાં તુરંત 1930 નંબર પર કૉલ કરો અને તમારું એકાઉન્ટ બ્લૉક કરાવો.",
    };
  }

  return {
    text: `### 🛡️ SentinelAI Cyber Safety Directive

Your financial security is protected by 24/7 autonomous threat surveillance.

#### Key Steps for Any Fraud Event:
1. **Golden Hour Rule:** Call **1930** within 1-2 hours to freeze transferee bank accounts.
2. **Emergency Lock:** Inform your bank to disable UPI and NetBanking access immediately.
3. **Preserve Telemetry:** Save transaction UTR numbers and screenshots for the formal police complaint at [cybercrime.gov.in](https://cybercrime.gov.in).`,
    simpleExplanation: "In simple words: In case of any financial fraud, call 1930 immediately and block your UPI app.",
  };
}
