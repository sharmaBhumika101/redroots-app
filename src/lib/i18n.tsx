import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "hi" | "ta" | "te" | "pa";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  hi: "हिंदी",
  ta: "தமிழ்",
  te: "తెలుగు",
  pa: "ਪੰਜਾਬੀ",
};

const translations: Record<string, Record<Language, string>> = {
  // Navbar
  "nav.dashboard": { en: "Dashboard", hi: "डैशबोर्ड", ta: "டாஷ்போர்ட்", te: "డాష్‌బోర్డ్", pa: "ਡੈਸ਼ਬੋਰਡ" },
  "nav.tracker": { en: "Tracker", hi: "ट्रैकर", ta: "டிராக்கர்", te: "ట్రాకర్", pa: "ਟਰੈਕਰ" },
  "nav.chat": { en: "Saheli AI", hi: "सहेली AI", ta: "சகேலி AI", te: "సహేలి AI", pa: "ਸਹੇਲੀ AI" },
  "nav.community": { en: "Community", hi: "समुदाय", ta: "சமூகம்", te: "సమాజం", pa: "ਭਾਈਚਾਰਾ" },
  "nav.reminders": { en: "Reminders", hi: "रिमाइंडर", ta: "நினைவூட்டல்", te: "రిమైండర్లు", pa: "ਰੀਮਾਈਂਡਰ" },
  "nav.privacy": { en: "Privacy", hi: "गोपनीयता", ta: "தனியுரிமை", te: "గోప్యత", pa: "ਗੋਪਨੀਯਤਾ" },
  "nav.tips": { en: "Wellness Tips", hi: "वेलनेस टिप्स", ta: "ஆரோக்கிய குறிப்புகள்", te: "ఆరోగ్య చిట్కాలు", pa: "ਤੰਦਰੁਸਤੀ ਸੁਝਾਅ" },
  "nav.report": { en: "Doctor Report", hi: "डॉक्टर रिपोर्ट", ta: "மருத்துவர் அறிக்கை", te: "డాక్టర్ రిపోర్ట్", pa: "ਡਾਕਟਰ ਰਿਪੋਰਟ" },
  "nav.settings": { en: "Settings", hi: "सेटिंग्स", ta: "அமைப்புகள்", te: "సెట్టింగ్‌లు", pa: "ਸੈਟਿੰਗਾਂ" },

  // Dashboard
  "dash.greeting": { en: "Good morning, Priya 🌸", hi: "सुप्रभात, प्रिया 🌸", ta: "காலை வணக்கம், பிரியா 🌸", te: "శుభోదయం, ప్రియా 🌸", pa: "ਸ਼ੁਭ ਸਵੇਰ, ਪ੍ਰਿਆ 🌸" },
  "dash.overview": { en: "Here's your health overview", hi: "आपका स्वास्थ्य अवलोकन", ta: "உங்கள் ஆரோக்கிய கண்ணோட்டம்", te: "మీ ఆరోగ్య అవలోకనం", pa: "ਤੁਹਾਡਾ ਸਿਹਤ ਸਾਰ" },
  "dash.daysUntil": { en: "days until next period", hi: "दिन अगले पीरियड तक", ta: "நாட்கள் அடுத்த மாதவிடாய் வரை", te: "రోజులు తదుపరి పీరియడ్ వరకు", pa: "ਦਿਨ ਅਗਲੇ ਪੀਰੀਅਡ ਤੱਕ" },
  "dash.phase": { en: "Phase", hi: "चरण", ta: "கட்டம்", te: "దశ", pa: "ਪੜਾਅ" },
  "dash.cycleTrend": { en: "Cycle Length Trend", hi: "चक्र लंबाई रुझान", ta: "சுழற்சி நீள போக்கு", te: "చక్రం పొడవు ధోరణి", pa: "ਚੱਕਰ ਲੰਬਾਈ ਰੁਝਾਨ" },
  "dash.moodTrends": { en: "Mood Trends", hi: "मूड रुझान", ta: "மனநிலை போக்குகள்", te: "మూడ్ ధోరణులు", pa: "ਮੂਡ ਰੁਝਾਨ" },
  "dash.flowPattern": { en: "Last Flow Pattern", hi: "पिछला फ्लो पैटर्न", ta: "கடைசி ஓட்ட முறை", te: "చివరి ఫ్లో నమూనా", pa: "ਪਿਛਲਾ ਫਲੋ ਪੈਟਰਨ" },
  "dash.recentSymptoms": { en: "Recent Symptoms", hi: "हालिया लक्षण", ta: "சமீபத்திய அறிகுறிகள்", te: "ఇటీవలి లక్షణాలు", pa: "ਹਾਲੀਆ ਲੱਛਣ" },
  "dash.aiConfidence": { en: "AI Confidence", hi: "AI विश्वसनीयता", ta: "AI நம்பிக்கை", te: "AI విశ్వాసం", pa: "AI ਭਰੋਸਾ" },
  "dash.detected": { en: "Detected patterns from last 3 cycles", hi: "पिछले 3 चक्रों से पहचाने गए पैटर्न", ta: "கடந்த 3 சுழற்சிகளில் கண்டறியப்பட்ட முறைகள்", te: "గత 3 చక్రాల నుండి గుర్తించిన నమూనాలు", pa: "ਪਿਛਲੇ 3 ਚੱਕਰਾਂ ਤੋਂ ਪਛਾਣੇ ਪੈਟਰਨ" },

  // Tips
  "tips.title": { en: "Cycle-Synced Wellness", hi: "चक्र-अनुकूल वेलनेस", ta: "சுழற்சி-ஒத்திசைவு ஆரோக்கியம்", te: "చక్రం-సింక్ ఆరోగ్యం", pa: "ਚੱਕਰ-ਸਿੰਕ ਤੰਦਰੁਸਤੀ" },
  "tips.subtitle": { en: "Personalized recommendations for your current phase", hi: "आपके वर्तमान चरण के लिए व्यक्तिगत सुझाव", ta: "உங்கள் தற்போதைய கட்டத்திற்கான தனிப்பயன் பரிந்துரைகள்", te: "మీ ప్రస్తుత దశ కోసం వ్యక్తిగత సిఫార్సులు", pa: "ਤੁਹਾਡੇ ਮੌਜੂਦਾ ਪੜਾਅ ਲਈ ਨਿੱਜੀ ਸੁਝਾਅ" },
  "tips.diet": { en: "Diet", hi: "आहार", ta: "உணவு", te: "ఆహారం", pa: "ਖੁਰਾਕ" },
  "tips.exercise": { en: "Exercise", hi: "व्यायाम", ta: "உடற்பயிற்சி", te: "వ్యాయామం", pa: "ਕਸਰਤ" },
  "tips.selfCare": { en: "Self Care", hi: "स्वयं की देखभाल", ta: "சுய பராமரிப்பு", te: "స్వీయ సంరక్షణ", pa: "ਸਵੈ ਦੇਖਭਾਲ" },
  "tips.avoid": { en: "Avoid", hi: "परहेज़", ta: "தவிர்க்க", te: "నివారించండి", pa: "ਪਰਹੇਜ਼" },

  // Report
  "report.title": { en: "Doctor Report", hi: "डॉक्टर रिपोर्ट", ta: "மருத்துவர் அறிக்கை", te: "డాక్టర్ రిపోర్ట్", pa: "ਡਾਕਟਰ ਰਿਪੋਰਟ" },
  "report.subtitle": { en: "Auto-generated health summary for your doctor", hi: "आपके डॉक्टर के लिए स्वतः निर्मित स्वास्थ्य सारांश", ta: "உங்கள் மருத்துவருக்கான தானியங்கி சுகாதார சுருக்கம்", te: "మీ డాక్టర్ కోసం ఆటో-జెనరేట్ ఆరోగ్య సారాంశం", pa: "ਤੁਹਾਡੇ ਡਾਕਟਰ ਲਈ ਆਟੋ-ਜਨਰੇਟ ਸਿਹਤ ਸਾਰ" },
  "report.download": { en: "Download PDF Report", hi: "PDF रिपोर्ट डाउनलोड करें", ta: "PDF அறிக்கை பதிவிறக்கம்", te: "PDF రిపోర్ట్ డౌన్‌లోడ్", pa: "PDF ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ" },
  "report.preview": { en: "Report Preview", hi: "रिपोर्ट पूर्वावलोकन", ta: "அறிக்கை முன்னோட்டம்", te: "రిపోర్ట్ ప్రివ్యూ", pa: "ਰਿਪੋਰਟ ਪ੍ਰੀਵਿਊ" },
  "report.patient": { en: "Patient", hi: "रोगी", ta: "நோயாளி", te: "రోగి", pa: "ਮਰੀਜ਼" },
  "report.generated": { en: "Generated", hi: "निर्मित", ta: "உருவாக்கப்பட்டது", te: "రూపొందించబడింది", pa: "ਤਿਆਰ ਕੀਤਾ" },
  "report.cycleInfo": { en: "Cycle Information", hi: "चक्र जानकारी", ta: "சுழற்சி தகவல்", te: "చక్రం సమాచారం", pa: "ਚੱਕਰ ਜਾਣਕਾਰੀ" },
  "report.symptoms": { en: "Symptom Log", hi: "लक्षण लॉग", ta: "அறிகுறி பதிவு", te: "లక్షణ లాగ్", pa: "ਲੱਛਣ ਲਾਗ" },
  "report.moodPattern": { en: "Mood Pattern", hi: "मूड पैटर्न", ta: "மனநிலை முறை", te: "మూడ్ నమూనా", pa: "ਮੂਡ ਪੈਟਰਨ" },
  "report.aiInsights": { en: "AI Insights", hi: "AI अंतर्दृष्टि", ta: "AI நுண்ணறிவுகள்", te: "AI అంతర్దృష్టులు", pa: "AI ਸੂਝ" },

  // Settings
  "settings.title": { en: "Settings", hi: "सेटिंग्स", ta: "அமைப்புகள்", te: "సెట్టింగ్‌లు", pa: "ਸੈਟਿੰਗਾਂ" },
  "settings.subtitle": { en: "Manage your profile and preferences", hi: "अपनी प्रोफ़ाइल और प्राथमिकताएँ प्रबंधित करें", ta: "உங்கள் சுயவிவரம் மற்றும் விருப்பங்களை நிர்வகிக்கவும்", te: "మీ ప్రొఫైల్ మరియు ప్రాధాన్యతలను నిర్వహించండి", pa: "ਆਪਣੀ ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਤਰਜੀਹਾਂ ਪ੍ਰਬੰਧਿਤ ਕਰੋ" },
  "settings.profile": { en: "Profile", hi: "प्रोफ़ाइल", ta: "சுயவிவரம்", te: "ప్రొఫైల్", pa: "ਪ੍ਰੋਫਾਈਲ" },
  "settings.name": { en: "Display Name", hi: "प्रदर्शन नाम", ta: "காட்சி பெயர்", te: "ప్రదర్శన పేరు", pa: "ਡਿਸਪਲੇ ਨਾਮ" },
  "settings.cycleSettings": { en: "Cycle Settings", hi: "चक्र सेटिंग्स", ta: "சுழற்சி அமைப்புகள்", te: "చక్రం సెట్టింగ్‌లు", pa: "ਚੱਕਰ ਸੈਟਿੰਗਾਂ" },
  "settings.cycleLength": { en: "Cycle Length", hi: "चक्र की लंबाई", ta: "சுழற்சி நீளம்", te: "చక్రం పొడవు", pa: "ਚੱਕਰ ਲੰਬਾਈ" },
  "settings.periodLength": { en: "Period Length", hi: "पीरियड की लंबाई", ta: "மாதவிடாய் நீளம்", te: "పీరియడ్ పొడవు", pa: "ਪੀਰੀਅਡ ਲੰਬਾਈ" },
  "settings.days": { en: "days", hi: "दिन", ta: "நாட்கள்", te: "రోజులు", pa: "ਦਿਨ" },
  "settings.notifications": { en: "Notifications", hi: "सूचनाएं", ta: "அறிவிப்புகள்", te: "నోటిఫికేషన్లు", pa: "ਸੂਚਨਾਵਾਂ" },
  "settings.periodReminder": { en: "Period Reminder", hi: "पीरियड रिमाइंडर", ta: "மாதவிடாய் நினைவூட்டல்", te: "పీరియడ్ రిమైండర్", pa: "ਪੀਰੀਅਡ ਰੀਮਾਈਂਡਰ" },
  "settings.medicationReminder": { en: "Medication Reminder", hi: "दवा रिमाइंडर", ta: "மருந்து நினைவூட்டல்", te: "మందు రిమైండర్", pa: "ਦਵਾਈ ਰੀਮਾਈਂਡਰ" },
  "settings.wellnessTips": { en: "Wellness Tips", hi: "वेलनेस टिप्स", ta: "ஆரோக்கிய குறிப்புகள்", te: "ఆరోగ్య చిట్కాలు", pa: "ਤੰਦਰੁਸਤੀ ਸੁਝਾਅ" },
  "settings.communityUpdates": { en: "Community Updates", hi: "समुदाय अपडेट", ta: "சமூக புதுப்பிப்புகள்", te: "సమాజ అప్‌డేట్లు", pa: "ਭਾਈਚਾਰਾ ਅੱਪਡੇਟ" },
  "settings.save": { en: "Save Changes", hi: "बदलाव सहेजें", ta: "மாற்றங்களை சேமி", te: "మార్పులు సేవ్ చేయండి", pa: "ਬਦਲਾਅ ਸੇਵ ਕਰੋ" },
  "settings.saved": { en: "Saved!", hi: "सहेजा गया!", ta: "சேமிக்கப்பட்டது!", te: "సేవ్ చేయబడింది!", pa: "ਸੇਵ ਹੋ ਗਿਆ!" },

  // Community
  "community.title": { en: "Community", hi: "समुदाय", ta: "சமூகம்", te: "సమాజం", pa: "ਭਾਈਚਾਰਾ" },
  "community.subtitle": { en: "A safe space to share and support", hi: "साझा करने और समर्थन का सुरक्षित स्थान", ta: "பகிர்ந்து ஆதரிக்க ஒரு பாதுகாப்பான இடம்", te: "పంచుకోవడానికి మరియు మద్దతు ఇవ్వడానికి సురక్షిత స్థలం", pa: "ਸਾਂਝਾ ਕਰਨ ਅਤੇ ਸਹਾਇਤਾ ਲਈ ਸੁਰੱਖਿਅਤ ਥਾਂ" },
  "community.placeholder": { en: "Share your thoughts anonymously...", hi: "अपने विचार गुमनाम रूप से साझा करें...", ta: "உங்கள் எண்ணங்களை அநாமதேயமாக பகிரவும்...", te: "మీ ఆలోచనలను అనామకంగా పంచుకోండి...", pa: "ਆਪਣੇ ਵਿਚਾਰ ਗੁਮਨਾਮ ਤੌਰ 'ਤੇ ਸਾਂਝੇ ਕਰੋ..." },
  "community.post": { en: "Post", hi: "पोस्ट", ta: "பதிவிடு", te: "పోస్ట్", pa: "ਪੋਸਟ" },
  "community.topic": { en: "Select topic", hi: "विषय चुनें", ta: "தலைப்பைத் தேர்ந்தெடுக்கவும்", te: "అంశాన్ని ఎంచుకోండి", pa: "ਵਿਸ਼ਾ ਚੁਣੋ" },

  // General
  "lang.switch": { en: "🌐 Language", hi: "🌐 भाषा", ta: "🌐 மொழி", te: "🌐 భాష", pa: "🌐 ਭਾਸ਼ਾ" },
};

interface I18nContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>("en");
  const t = (key: string) => translations[key]?.[lang] ?? key;

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
