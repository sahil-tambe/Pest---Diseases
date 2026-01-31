function selectLanguage(lang) {
    localStorage.setItem("language", lang);
    window.location.href = "detect.html";
}

function goToResult() {
    window.location.href = "result.html";
}

function goBack() {
    window.location.href = "detect.html";
}

const lang = localStorage.getItem("language");

const text = {
    en: {
        title: "Crop Disease Detection",
        crop: "Select Crop",
        upload: "Upload Crop Image",
        symptom: "Select Symptom",
        detect: "Detect Disease",
        result: "Detection Result",
        disease: "Disease:",
        solution: "Solution:",
        back: "Go Back"
    },
    hi: {
        title: "फसल रोग पहचान",
        crop: "फसल चुनें",
        upload: "फसल की तस्वीर अपलोड करें",
        symptom: "लक्षण चुनें",
        detect: "रोग पहचानें",
        result: "परिणाम",
        disease: "रोग:",
        solution: "उपाय:",
        back: "वापस जाएं"
    },
    mr: {
        title: "पिक रोग ओळख",
        crop: "पिक निवडा",
        upload: "पिकाची प्रतिमा अपलोड करा",
        symptom: "लक्षण निवडा",
        detect: "रोग ओळखा",
        result: "निकाल",
        disease: "रोग:",
        solution: "उपाय:",
        back: "मागे जा"
    }
};

if (lang && text[lang]) {
    document.getElementById("title") && (document.getElementById("title").innerText = text[lang].title);
    document.getElementById("cropLabel") && (document.getElementById("cropLabel").innerText = text[lang].crop);
    document.getElementById("uploadLabel") && (document.getElementById("uploadLabel").innerText = text[lang].upload);
    document.getElementById("symptomLabel") && (document.getElementById("symptomLabel").innerText = text[lang].symptom);
    document.getElementById("detectBtn") && (document.getElementById("detectBtn").innerText = text[lang].detect);

    document.getElementById("resultTitle") && (document.getElementById("resultTitle").innerText = text[lang].result);
    document.getElementById("diseaseText") && (document.getElementById("diseaseText").innerText = text[lang].disease);
    document.getElementById("solutionText") && (document.getElementById("solutionText").innerText = text[lang].solution);
    document.getElementById("backBtn") && (document.getElementById("backBtn").innerText = text[lang].back);
}
