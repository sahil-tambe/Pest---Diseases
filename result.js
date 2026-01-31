// result.js - translations and initialization for result.html
const resultTranslations = {
    en: {
        headerTitle: "Kisan Doctor",
        navHome: "Home",
        navMyCrops: "My Crops",
        navExpertAdvice: "Expert Advice",
        uploadedImage: "Your Uploaded Tomato Leaf",
        analysisComplete: "Analysis Complete",
        diseaseTitle: "Late Blight detected in Tomato",
        urgentTreatment: "Urgent Treatment Needed",
        confidence: "Confidence: 94%",
        treatmentHeader: "What to do?",
        treatmentSubtitle: "Follow these steps to save your crop",
        treatment1: "Remove and destroy infected leaves immediately",
        treatment2: "Isolate the affected plants from healthy ones",
        treatment3: "Apply recommended copper-based fungicide spray",
        treatment4: "Reduce irrigation to lower moisture levels",
        needHelp: "Need more help?",
        expertDescription: "Talk to a plant expert for a detailed recovery plan",
        callExpert: "Call an Expert",
        chatWhatsApp: "Chat on WhatsApp",
        footerText: "© 2024 Krishi Sahayak - Empowering Indian Farmers",
        privacyPolicy: "Privacy Policy",
        termsOfService: "Terms of Service",
        contactSupport: "Contact Support"
    },
    hi: {
        headerTitle: "किसान डॉक्टर",
        navHome: "होम",
        navMyCrops: "मेरी फसलें",
        navExpertAdvice: "विशेषज्ञ सलाह",
        uploadedImage: "आपकी अपलोड की गई टमाटर की पत्ती",
        analysisComplete: "विश्लेषण पूर्ण",
        diseaseTitle: "टमाटर में देर से होने वाली झुलसा रोग पाया गया",
        urgentTreatment: "तत्काल उपचार आवश्यक",
        confidence: "विश्वास: 94%",
        treatmentHeader: "क्या करें?",
        treatmentSubtitle: "अपनी फसल बचाने के लिए ये कदम उठाएं",
        treatment1: "संक्रमित पत्तियों को तुरंत हटाकर नष्ट करें",
        treatment2: "प्रभावित पौधों को स्वस्थ पौधों से अलग करें",
        treatment3: "अनुशंसित तांबा-आधारित कवकनाशी स्प्रे लागू करें",
        treatment4: "नमी के स्तर को कम करने के लिए सिंचाई कम करें",
        needHelp: "क्या आपको अधिक सहायता की आवश्यकता है?",
        expertDescription: "विस्तृत पुनरुद्धार योजना के लिए एक पौधा विशेषज्ञ से बात करें",
        callExpert: "विशेषज्ञ को कॉल करें",
        chatWhatsApp: "व्हाट्सएप पर चैट करें",
        footerText: "© 2024 किसान सहायक - भारतीय किसानों को सशक्त बनाना",
        privacyPolicy: "गोपनीयता नीति",
        termsOfService: "सेवा की शर्तें",
        contactSupport: "सहायता से संपर्क करें"
    },
    mr: {
        headerTitle: "शेतकरी डॉक्टर",
        navHome: "होम",
        navMyCrops: "माझी पिके",
        navExpertAdvice: "तज्ञांचा सल्ला",
        uploadedImage: "आपली अपलोड केलेली टमाटर पान",
        analysisComplete: "विश्लेषण पूर्ण",
        diseaseTitle: "टमाटरातून उशीरा अंगमारी रोग आढळला",
        urgentTreatment: "तातकाळ उपचार आवश्यक",
        confidence: "आत्मविश्वास: 94%",
        treatmentHeader: "काय करावे?",
        treatmentSubtitle: "आपल्या पिकाला वाचवण्यासाठी या पायऱ्या अनुसरण करा",
        treatment1: "संक्रमित पानांना तातकाळ काढून नष्ट करा",
        treatment2: "प्रभावित वनस्पतींना निरोगी वनस्पतींपासून वेगळे करा",
        treatment3: "शिफारस केलेल्या तांबे-आधारित बुरशीनाशक फवारा लागू करा",
        treatment4: "आर्द्रता कमी करण्यासाठी सिंचन कमी करा",
        needHelp: "आपल्याला अधिक मदत आवश्यक आहे?",
        expertDescription: "तपशीलवार पुनरुद्धार योजनेसाठी एका वनस्पती तज्ञाशी बोला",
        callExpert: "तज्ञाला कॉल करा",
        chatWhatsApp: "व्हाट्सअँपवर चॅट करा",
        footerText: "© 2024 शेतकरी सहायक - भारतीय शेतकऱ्यांना सशक्त करणे",
        privacyPolicy: "गोपनीयता धोरण",
        termsOfService: "सेवेच्या अटी",
        contactSupport: "समर्थन संपर्क करा"
    }
};

function applyResultTranslations(lang) {
    const t = resultTranslations[lang] || resultTranslations.en;
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    
    set('headerTitle', t.headerTitle);
    set('navHome', t.navHome);
    set('navMyCrops', t.navMyCrops);
    set('navExpertAdvice', t.navExpertAdvice);
    set('uploadedImage', t.uploadedImage);
    set('analysisComplete', t.analysisComplete);
    set('diseaseTitle', t.diseaseTitle);
    set('urgentTreatment', t.urgentTreatment);
    set('confidence', t.confidence);
    set('treatmentHeader', t.treatmentHeader);
    set('treatmentSubtitle', t.treatmentSubtitle);
    set('treatment1', t.treatment1);
    set('treatment2', t.treatment2);
    set('treatment3', t.treatment3);
    set('treatment4', t.treatment4);
    set('needHelp', t.needHelp);
    set('expertDescription', t.expertDescription);
    set('callExpert', t.callExpert);
    set('chatWhatsApp', t.chatWhatsApp);
    set('footerText', t.footerText);
    set('privacyPolicy', t.privacyPolicy);
    set('termsOfService', t.termsOfService);
    set('contactSupport', t.contactSupport);
}

function initializeResultPage() {
    const lang = localStorage.getItem('language') || 'en';
    applyResultTranslations(lang);
}

window.addEventListener('load', initializeResultPage);
