// detect.js - translations and initialization for detect.html
const detectTranslations = {
    en: {
        headerTitle: "Kisan Doctor",
        uploadTitle: "Upload Crop Image",
        uploadSubtitle: "Take a clear photo of the affected leaf or plant to detect disease.",
        tipText: "Ideal focus: close and clear",
        takePhotoBtn: "Take Photo",
        galleryBtn: "Gallery",
        tipTitle: "Tips for better results",
        tipDescription: "Clear, well-lit photos improve disease detection accuracy.",
        learnMoreBtn: "Learn More",
        footerText: "Farmer Friendly Design"
    },
    hi: {
        headerTitle: "किसान डॉक्टर",
        uploadTitle: "फसल की तस्वीर अपलोड करें",
        uploadSubtitle: "रोग पहचान के लिए प्रभावित पत्ती या पौधे की स्पष्ट तस्वीर लें।",
        tipText: "आदर्श फोकस: पास और स्पष्ट",
        takePhotoBtn: "फोटो लें",
        galleryBtn: "गैलरी",
        tipTitle: "बेहतर परिणामों के लिए सुझाव",
        tipDescription: "अच्छी रोशनी में स्पष्ट तस्वीरें रोग की पहचान के लिए बेहतर परिणाम देती हैं।",
        learnMoreBtn: "और जानें",
        footerText: "किसान-अनुकूल डिज़ाइन"
    },
    mr: {
        headerTitle: "शेतकरी डॉक्टर",
        uploadTitle: "पिकाची प्रतिमा अपलोड करा",
        uploadSubtitle: "रोग शोधण्यासाठी प्रभावित पान किंवा वनस्पतीचा स्पष्ट फोटो घ्या.",
        tipText: "आदर्श फोकस: जवळून आणि स्पष्ट",
        takePhotoBtn: "फोटो घ्या",
        galleryBtn: "गॅलरी",
        tipTitle: "चांगल्या निकालांसाठी टीप",
        tipDescription: "चांगल्या प्रकाशात घेतलेले स्पष्ट फोटो रोग शोधण्यास मदत करतात.",
        learnMoreBtn: "अधिक जाणून घ्या",
        footerText: "शेतकरी-अनुकूल डिझाइन"
    }
};

function applyTranslations(lang) {
    const t = detectTranslations[lang] || detectTranslations.en;
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    set('headerTitle', t.headerTitle);
    set('uploadTitle', t.uploadTitle);
    set('uploadSubtitle', t.uploadSubtitle);
    set('tipText', t.tipText);
    set('takePhotoBtn', t.takePhotoBtn);
    set('galleryBtn', t.galleryBtn);
    set('tipTitle', t.tipTitle);
    set('tipDescription', t.tipDescription);
    set('learnMoreBtn', t.learnMoreBtn);
    set('footerText', t.footerText);
}

function onLanguageSelect(lang) {
    localStorage.setItem('language', lang);
    applyTranslations(lang);
}

function initializePage() {
    const lang = localStorage.getItem('language') || 'en';
    const select = document.getElementById('langSelect');
    if (select) select.value = lang;
    applyTranslations(lang);
    // set up gallery and camera handlers
    const galleryBtn = document.getElementById('galleryBtn');
    const takePhotoBtn = document.getElementById('takePhotoBtn');
    const nextBtn = document.getElementById('nextBtn');
    const fileInput = document.getElementById('fileInput');
    if (galleryBtn && fileInput) {
        galleryBtn.addEventListener('click', () => fileInput.click());
    }
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
    }
    if (takePhotoBtn) {
        takePhotoBtn.addEventListener('click', openCamera);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNext);
    }
}

window.addEventListener('load', initializePage);

// Gallery handler: set image preview
function handleFileSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        const url = ev.target.result;
        const previewArea = document.getElementById('imagePreviewArea');
        if (previewArea) previewArea.style.backgroundImage = `url("${url}")`;
        // store last image for later if needed
        localStorage.setItem('lastImage', url);
    };
    reader.readAsDataURL(file);
}

// Camera handlers
let cameraStream = null;
function openCamera() {
    const modal = document.getElementById('cameraModal');
    const video = document.getElementById('cameraVideo');
    if (!modal || !video) return;
    modal.style.display = 'flex';
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        .then(stream => {
            cameraStream = stream;
            video.srcObject = stream;
            video.play();
        })
        .catch(err => {
            console.error('Camera error', err);
            alert('Unable to access camera.');
            modal.style.display = 'none';
        });

    document.getElementById('captureBtn').onclick = captureFromCamera;
    document.getElementById('closeCamBtn').onclick = closeCamera;
}

function goToNext() {
    const lastImage = localStorage.getItem('lastImage');
    if (!lastImage) {
        alert('Please upload or capture an image first.');
        return;
    }
    window.location.href = 'result.html';
}

function captureFromCamera() {
    const video = document.getElementById('cameraVideo');
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg');
    const previewArea = document.getElementById('imagePreviewArea');
    if (previewArea) previewArea.style.backgroundImage = `url("${dataUrl}")`;
    localStorage.setItem('lastImage', dataUrl);
    closeCamera();
}

function closeCamera() {
    const modal = document.getElementById('cameraModal');
    const video = document.getElementById('cameraVideo');
    if (modal) modal.style.display = 'none';
    if (video) {
        video.pause();
        video.srcObject = null;
    }
    if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
    }
}
