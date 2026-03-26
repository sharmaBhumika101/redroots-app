import { CyclePhase } from "./demoData";

export interface WellnessTip {
  category: "diet" | "exercise" | "selfCare" | "avoid";
  icon: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
}

export const PHASE_WELLNESS: Record<CyclePhase, WellnessTip[]> = {
  menstrual: [
    { category: "diet", icon: "🥬", title: "Iron-Rich Foods", titleHi: "आयरन युक्त भोजन", description: "Spinach, lentils (dal), jaggery, beetroot, and pomegranate to replenish iron.", descriptionHi: "पालक, दाल, गुड़, चुकंदर और अनार से आयरन की पूर्ति करें।" },
    { category: "diet", icon: "🍫", title: "Dark Chocolate", titleHi: "डार्क चॉकलेट", description: "Rich in magnesium — helps ease cramps and uplifts mood.", descriptionHi: "मैग्नीशियम से भरपूर — ऐंठन कम करता है और मूड अच्छा करता है।" },
    { category: "exercise", icon: "🧘", title: "Gentle Yoga", titleHi: "हल्का योग", description: "Child's pose, cat-cow stretches. Avoid inversions.", descriptionHi: "बालासन, मार्जरी आसन करें। उल्टे आसन से बचें।" },
    { category: "exercise", icon: "🚶‍♀️", title: "Light Walking", titleHi: "हल्की सैर", description: "15-20 min slow walks to improve circulation.", descriptionHi: "15-20 मिनट की धीमी सैर से रक्त संचार बेहतर होता है।" },
    { category: "selfCare", icon: "🛁", title: "Warm Compress", titleHi: "गर्म सिकाई", description: "Hot water bottle on lower abdomen for cramp relief.", descriptionHi: "पेट के निचले हिस्से पर गर्म पानी की बोतल रखें।" },
    { category: "avoid", icon: "☕", title: "Limit Caffeine", titleHi: "कैफीन कम करें", description: "Can worsen cramps and bloating.", descriptionHi: "ऐंठन और सूजन बढ़ सकती है।" },
  ],
  follicular: [
    { category: "diet", icon: "🥗", title: "Fresh Salads & Sprouts", titleHi: "ताज़ा सलाद और अंकुरित", description: "Light, nutrient-dense meals support rising energy.", descriptionHi: "हल्का, पोषक भोजन बढ़ती ऊर्जा का साथ देता है।" },
    { category: "diet", icon: "🍊", title: "Vitamin C Foods", titleHi: "विटामिन C वाले फल", description: "Oranges, amla, guava boost iron absorption.", descriptionHi: "संतरा, आंवला, अमरूद आयरन अवशोषण बढ़ाते हैं।" },
    { category: "exercise", icon: "🏃‍♀️", title: "Cardio & HIIT", titleHi: "कार्डियो और HIIT", description: "Energy peaks — great time for intense workouts!", descriptionHi: "ऊर्जा चरम पर — तेज़ व्यायाम का सही समय!" },
    { category: "exercise", icon: "💪", title: "Strength Training", titleHi: "स्ट्रेंथ ट्रेनिंग", description: "Muscles recover faster in this phase.", descriptionHi: "इस चरण में मांसपेशियां जल्दी ठीक होती हैं।" },
    { category: "selfCare", icon: "🌱", title: "Try New Things", titleHi: "नई चीज़ें आज़माएं", description: "Creativity and confidence are naturally higher.", descriptionHi: "रचनात्मकता और आत्मविश्वास स्वाभाविक रूप से अधिक होता है।" },
    { category: "avoid", icon: "🍟", title: "Excess Processed Food", titleHi: "अधिक प्रोसेस्ड फूड", description: "Can reduce energy gains from this phase.", descriptionHi: "इस चरण की ऊर्जा वृद्धि कम हो सकती है।" },
  ],
  ovulation: [
    { category: "diet", icon: "🥑", title: "Healthy Fats", titleHi: "स्वस्थ वसा", description: "Avocado, nuts, ghee support hormonal balance.", descriptionHi: "एवोकाडो, नट्स, घी हार्मोनल संतुलन में मदद करते हैं।" },
    { category: "diet", icon: "🍵", title: "Antioxidant-Rich Foods", titleHi: "एंटीऑक्सीडेंट युक्त भोजन", description: "Green tea, berries, turmeric milk.", descriptionHi: "ग्रीन टी, बेरी, हल्दी वाला दूध।" },
    { category: "exercise", icon: "🏋️‍♀️", title: "Peak Performance", titleHi: "चरम प्रदर्शन", description: "Best time for challenging workouts and competitions.", descriptionHi: "कठिन व्यायाम और प्रतियोगिताओं का सर्वोत्तम समय।" },
    { category: "exercise", icon: "💃", title: "Dance / Zumba", titleHi: "डांस / ज़ुम्बा", description: "High energy + social confidence = perfect combo!", descriptionHi: "उच्च ऊर्जा + सामाजिक आत्मविश्वास = बेहतरीन कॉम्बो!" },
    { category: "selfCare", icon: "👩‍❤️‍👨", title: "Social Connection", titleHi: "सामाजिक जुड़ाव", description: "Communication skills peak — great for meetings!", descriptionHi: "संवाद कौशल चरम पर — मीटिंग्स के लिए बढ़िया!" },
    { category: "avoid", icon: "🧂", title: "Excess Salt", titleHi: "अधिक नमक", description: "Can cause water retention and bloating.", descriptionHi: "शरीर में पानी का जमाव और सूजन हो सकती है।" },
  ],
  luteal: [
    { category: "diet", icon: "🍌", title: "Magnesium-Rich Foods", titleHi: "मैग्नीशियम युक्त भोजन", description: "Bananas, pumpkin seeds, dark chocolate help with PMS.", descriptionHi: "केला, कद्दू के बीज, डार्क चॉकलेट PMS में मदद करते हैं।" },
    { category: "diet", icon: "🍚", title: "Complex Carbs", titleHi: "कॉम्प्लेक्स कार्ब्स", description: "Brown rice, oats, sweet potato for steady energy.", descriptionHi: "ब्राउन राइस, ओट्स, शकरकंद स्थिर ऊर्जा देते हैं।" },
    { category: "exercise", icon: "🧘‍♀️", title: "Pilates & Stretching", titleHi: "पिलाटीज़ और स्ट्रेचिंग", description: "Moderate intensity — listen to your body.", descriptionHi: "मध्यम तीव्रता — अपने शरीर की सुनें।" },
    { category: "exercise", icon: "🏊‍♀️", title: "Swimming", titleHi: "तैराकी", description: "Low-impact and soothing for the body.", descriptionHi: "शरीर पर कम दबाव और आरामदायक।" },
    { category: "selfCare", icon: "😴", title: "Prioritize Sleep", titleHi: "नींद को प्राथमिकता दें", description: "8+ hours. Melatonin drops in this phase.", descriptionHi: "8+ घंटे। इस चरण में मेलाटोनिन कम होता है।" },
    { category: "avoid", icon: "🍺", title: "Alcohol & Sugar", titleHi: "शराब और चीनी", description: "Can amplify mood swings and anxiety.", descriptionHi: "मूड स्विंग और चिंता बढ़ सकती है।" },
  ],
};
