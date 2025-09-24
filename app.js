document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
    checkConnection();
    loadRecords();
    loadAppointments();
    const savedLang = localStorage.getItem('language') || 'en';
    changeLanguage(savedLang);
});

// --- TRANSLATION AND LANGUAGE ---
const translations = {
    en: { "app-title": "Nabha Telemedicine", "nav-home": "Home", "nav-consultation": "Video Consultation", "nav-records": "Health Records", "nav-medicines": "Medicine Finder", "nav-symptoms": "Symptom Checker", "nav-appointments": "My Appointments", "nav-ai-bot": "AI Assistant", "welcome": "Welcome to Nabha Rural Telemedicine", "welcome-desc": "Connecting rural communities with quality healthcare", "feature-video": "Video Consultation", "feature-video-desc": "Connect with doctors instantly", "feature-records": "Health Records", "feature-records-desc": "Access your medical history offline", "feature-medicines": "Medicine Availability", "feature-medicines-desc": "Check medicine stock nearby", "feature-symptoms": "Symptom Checker", "feature-symptoms-desc": "AI-powered health assessment", "stats-title": "Service Statistics", "stat1": "Serving 173 villages around Nabha", "stat2": "11 doctors available for consultation", "stat3": "24/7 emergency support", "stat4": "Works offline - no internet required for records", "consultation-title": "Video Consultation", "records-title": "Health Records", "medicine-title": "Medicine Availability", "search-medicine": "Search Medicine:", "symptom-title": "Symptom Checker", "symptom-desc": "Select your symptoms below:", "check-symptoms": "Check Symptoms", "appointments-title": "My Appointments", "ai-title": "AI Health Assistant", "ai-status-start": "Press 'Start Voice' or type a message to begin.", "ai-start-btn": "Start Voice", "ai-print-btn": "Print Prescription", "status-online": "Online", "status-offline": "Offline" },
    hi: { "app-title": "नाभा टेलीमेडिसिन", "nav-home": "होम", "nav-consultation": "वीडियो परामर्श", "nav-records": "स्वास्थ्य रिकॉर्ड", "nav-medicines": "दवा खोजक", "nav-symptoms": "लक्षण परीक्षक", "nav-appointments": "मेरे अपॉइंटमेंट्स", "nav-ai-bot": "एआई सहायक", "welcome": "नाभा ग्रामीण टेलीमेडिसिन में आपका स्वागत है", "welcome-desc": "ग्रामीण समुदायों को गुणवत्तापूर्ण स्वास्थ्य सेवा से जोड़ना", "feature-video": "वीडियो परामर्श", "feature-video-desc": "तुरंत डॉक्टरों से जुड़ें", "feature-records": "स्वास्थ्य रिकॉर्ड", "feature-records-desc": "ऑफ़लाइन अपने मेडिकल इतिहास तक पहुँचें", "feature-medicines": "दवा की उपलब्धता", "feature-medicines-desc": "आस-पास दवा का स्टॉक जांचें", "feature-symptoms": "लक्षण परीक्षक", "feature-symptoms-desc": "एआई-संचालित स्वास्थ्य मूल्यांकन", "stats-title": "सेवा सांख्यिकी", "stat1": "नाभा के आसपास 173 गांवों की सेवा", "stat2": "परामर्श के लिए 11 डॉक्टर उपलब्ध हैं", "stat3": "24/7 आपातकालीन सहायता", "stat4": "ऑफ़लाइन काम करता है - रिकॉर्ड के लिए इंटरनेट की आवश्यकता नहीं है", "consultation-title": "वीडियो परामर्श", "records-title": "स्वास्थ्य रिकॉर्ड", "medicine-title": "दवा की उपलब्धता", "search-medicine": "दवा खोजें:", "symptom-title": "लक्षण परीक्षक", "symptom-desc": "नीचे अपने लक्षण चुनें:", "check-symptoms": "लक्षणों की जाँच करें", "appointments-title": "मेरे अपॉइंटमेंट्स", "ai-title": "एआई स्वास्थ्य सहायक", "ai-status-start": "शुरू करने के लिए 'आवाज शुरू करें' दबाएं या संदेश टाइप करें।", "ai-start-btn": "आवाज शुरू करें", "ai-print-btn": "पर्ची प्रिंट करें", "status-online": "ऑनलाइन", "status-offline": "ऑफ़लाइन" },
    pa: { "app-title": "ਨਾਭਾ ਟੈਲੀਮੈਡੀਸਨ", "nav-home": "ਮੁੱਖ ਪੰਨਾ", "nav-consultation": "ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰਾ", "nav-records": "ਸਿਹਤ ਰਿਕਾਰਡ", "nav-medicines": "ਦਵਾਈ ਖੋਜਕ", "nav-symptoms": "ਲੱਛਣ ਜਾਂਚਕਰਤਾ", "nav-appointments": "ਮੇਰੀਆਂ ਮੁਲਾਕਾਤਾਂ", "nav-ai-bot": "ਏਆਈ ਸਹਾਇਕ", "welcome": "ਨਾਭਾ ਦਿਹਾਤੀ ਟੈਲੀਮੈਡੀਸਨ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ", "welcome-desc": "ਪੇਂਡੂ ਭਾਈਚਾਰਿਆਂ ਨੂੰ ਮਿਆਰੀ ਸਿਹਤ ਸੰਭਾਲ ਨਾਲ ਜੋੜਨਾ", "feature-video": "ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰਾ", "feature-video-desc": "ਤੁਰੰਤ ਡਾਕਟਰਾਂ ਨਾਲ ਜੁੜੋ", "feature-records": "ਸਿਹਤ ਰਿਕਾਰਡ", "feature-records-desc": "ਆਪਣੇ ਮੈਡੀਕਲ ਇਤਿਹਾਸ ਨੂੰ ਔਫਲਾਈਨ ਐਕਸੈਸ ਕਰੋ", "feature-medicines": "ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ", "feature-medicines-desc": "ਨੇੜੇ ਦੀ ਦਵਾਈ ਦਾ ਸਟਾਕ ਚੈੱਕ ਕਰੋ", "feature-symptoms": "ਲੱਛਣ ਜਾਂਚਕਰਤਾ", "feature-symptoms-desc": "ਏਆਈ-ਸੰਚਾਲਿਤ ਸਿਹਤ ਮੁਲਾਂਕਣ", "stats-title": "ਸੇਵਾ ਦੇ ਅੰਕੜੇ", "stat1": "ਨਾਭਾ ਦੇ ਆਲੇ-ਦੁਆਲੇ 173 ਪਿੰਡਾਂ ਦੀ ਸੇਵਾ ਕਰ ਰਿਹਾ ਹੈ", "stat2": "ਸਲਾਹ ਲਈ 11 ਡਾਕਟਰ ਉਪਲਬਧ ਹਨ", "stat3": "24/7 ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ", "stat4": "ਔਫਲਾਈਨ ਕੰਮ ਕਰਦਾ ਹੈ - ਰਿਕਾਰਡ ਲਈ ਕੋਈ ਇੰਟਰਨੈਟ ਦੀ ਲੋੜ ਨਹੀਂ", "consultation-title": "ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰਾ", "records-title": "ਸਿਹਤ ਰਿਕਾਰਡ", "medicine-title": "ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ", "search-medicine": "ਦਵਾਈ ਖੋਜੋ:", "symptom-title": "ਲੱਛਣ ਜਾਂਚਕਰਤਾ", "symptom-desc": "ਹੇਠਾਂ ਆਪਣੇ ਲੱਛਣਾਂ ਦੀ ਚੋਣ ਕਰੋ:", "check-symptoms": "ਲੱਛਣਾਂ ਦੀ ਜਾਂਚ ਕਰੋ", "appointments-title": "ਮੇਰੀਆਂ ਮੁਲਾਕਾਤਾਂ", "ai-title": "ਏਆਈ ਸਿਹਤ ਸਹਾਇਕ", "ai-status-start": "ਸ਼ੁਰੂ ਕਰਨ ਲਈ 'ਆਵਾਜ਼ ਸ਼ੁਰੂ ਕਰੋ' ਦਬਾਓ ਜਾਂ ਸੁਨੇਹਾ ਟਾਈਪ ਕਰੋ।", "ai-start-btn": "ਆਵਾਜ਼ ਸ਼ੁਰੂ ਕਰੋ", "ai-print-btn": "ਨੁਸਖ਼ਾ ਪ੍ਰਿੰਟ ਕਰੋ", "status-online": "ਔਨਲਾਈਨ", "status-offline": "ਔਫਲਾਈਨ" }
};

function changeLanguage(lang) {
    localStorage.setItem('language', lang);
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.lang-btn[onclick="changeLanguage('${lang}')"]`).classList.add('active');
}

// --- CORE APP LOGIC ---
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.nav-btn[onclick="showPage('${pageId}')"]`).classList.add('active');
}

window.addEventListener('online', checkConnection);
window.addEventListener('offline', checkConnection);
function checkConnection() {
    const statusEl = document.getElementById('connectionStatus');
    const lang = localStorage.getItem('language') || 'en';
    const key = navigator.onLine ? 'status-online' : 'status-offline';
    statusEl.className = `offline-indicator ${navigator.onLine ? 'online' : 'offline'}`;
    statusEl.querySelector('span').textContent = translations[lang][key];
}

function getFromStorage(key, defaultValue) { return JSON.parse(localStorage.getItem(key)) || defaultValue; }
function saveToStorage(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

function loadRecords() {
    const records = getFromStorage('healthRecords', [{ id: 1, date: '2025-09-20', type: 'Prescription', desc: 'Paracetamol for fever.' }]);
    const listEl = document.getElementById('recordsList');
    listEl.innerHTML = records.length ? '' : '<p>No records found.</p>';
    records.forEach(r => {
        const el = document.createElement('div');
        el.className = 'health-record';
        el.innerHTML = `<div class="record-header"><span>${r.date}</span><span>${r.type}</span></div><p>${r.desc}</p>`;
        listEl.appendChild(el);
    });
}

function loadAppointments() {
    const appointments = getFromStorage('appointments', [{ id: 1, doctor: 'Dr. Singh', date: '2025-09-28', time: '11:00 AM', status: 'Confirmed' }]);
    const listEl = document.getElementById('appointmentsList');
    listEl.innerHTML = appointments.length ? '' : '<p>No appointments found.</p>';
    appointments.forEach(a => {
        const el = document.createElement('div');
        el.className = 'appointment-item';
        el.innerHTML = `<div><strong>${a.doctor}</strong><p>${a.date} at ${a.time}</p></div><strong>${a.status}</strong>`;
        listEl.appendChild(el);
    });
}

const allMedicines = [ { name: "Paracetamol", pharmacy: "Gupta Medical Store", stock: "Available" }, { name: "Aspirin", pharmacy: "Singh Pharmacy", stock: "Low Stock" }];
function searchMedicine() {
    const q = document.getElementById('medicineSearch').value.toLowerCase();
    const res = document.getElementById('medicineResults');
    res.innerHTML = '';
    if (!q) return;
    const f = allMedicines.filter(m => m.name.toLowerCase().includes(q));
    if (!f.length) { res.innerHTML = `<p>No results found for "${q}"</p>`; return; }
    f.forEach(m => {
        const el = document.createElement('div');
        el.className = 'medicine-item';
        el.innerHTML = `<strong>${m.name}</strong> - <span>${m.stock}</span><div class="pharmacy-info">${m.pharmacy}</div>`;
        res.appendChild(el);
    });
}

// --- SYMPTOM CHECKER --- (FIXED)
let selectedSymptoms = [];
function toggleSymptom(el) {
    el.classList.toggle('selected');
    const symptom = el.textContent;
    const index = selectedSymptoms.indexOf(symptom);
    if (index > -1) {
        selectedSymptoms.splice(index, 1); // Remove if it exists
    } else {
        selectedSymptoms.push(symptom); // Add if it doesn't
    }
}

function checkSymptoms() {
    const res = document.getElementById('symptomResults');
    res.innerHTML = 'Analyzing...';
    
    setTimeout(() => {
        if (selectedSymptoms.length === 0) {
            res.innerHTML = '<p>Please select at least one symptom to get a preview.</p>';
            return;
        }

        let advice = "Based on your selection of: <strong>" + selectedSymptoms.join(', ') + "</strong>. ";
        if (selectedSymptoms.includes('Fever') && selectedSymptoms.includes('Cough')) {
            advice += "These symptoms may indicate a respiratory infection. Please consult a doctor for a proper diagnosis.";
        } else if (selectedSymptoms.includes('Fever')) {
            advice += "A fever can be a sign of a common viral infection. Rest and hydration are recommended.";
        } else if (selectedSymptoms.includes('Headache')) {
            advice += "A headache could have many causes. Ensure you are hydrated. If it persists, see a doctor.";
        } else {
            advice += "For these symptoms, please monitor your condition and book a consultation if they worsen.";
        }
        advice += "<br><small>This is a preliminary assessment, not a medical diagnosis.</small>";
        res.innerHTML = `<p>${advice}</p>`;
    }, 1000);
}


// --- FINAL, SIMPLIFIED AI HEALTH ASSISTANT BOT ---

const chatWindow = document.getElementById('chatWindow');
const chatStatus = document.getElementById('chatStatus');
const chatInput = document.getElementById('chatInput');
const startChatBtn = document.getElementById('startChatBtn');
const printPrescriptionBtn = document.getElementById('printPrescriptionBtn');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

let conversationState = 0; // 0: Start, 1: Waiting for symptom, 2: Waiting for followup, 99: End
let collectedSymptoms = [];

function startConversation() {
    conversationState = 0;
    collectedSymptoms = [];
    chatWindow.innerHTML = '';
    startChatBtn.disabled = true;
    printPrescriptionBtn.style.display = 'none';
    startChatBtn.style.display = 'inline-block';
    const botResponse = getAIResponse('');
    addChatMessage(botResponse, 'bot');
    speak(botResponse, () => {
        listenForUser();
    });
}

function startChat() {
    if (!recognition) {
        alert("Sorry, your browser does not support voice recognition. Please use the text input.");
        return;
    }
    startConversation();
}

function handleKeypress(event) { if (event.key === "Enter") sendTextMessage(); }

function sendTextMessage() {
    const userText = chatInput.value.trim();
    if (!userText) return;
    if (conversationState === 0) {
        startConversation();
        setTimeout(() => processUserInput(userText), 2000); 
    } else {
        processUserInput(userText);
    }
    chatInput.value = '';
}

function processUserInput(userInput) {
    addChatMessage(userInput, 'user');
    const botResponse = getAIResponse(userInput);
    addChatMessage(botResponse, 'bot');
    speak(botResponse, () => {
        if (conversationState < 99) {
            listenForUser();
        } else {
            bookAppointmentAndShowPrescription();
        }
    });
}

function addChatMessage(text, sender) {
    const messageEl = document.createElement('div');
    messageEl.className = `chat-message ${sender}`;
    messageEl.textContent = text;
    chatWindow.appendChild(messageEl);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function speak(text, onEndCallback) {
    chatStatus.textContent = "Thinking...";
    const utterance = new SpeechSynthesisUtterance(text);
    const lang = localStorage.getItem('language') || 'en';
    utterance.lang = lang === 'pa' ? 'pa-IN' : (lang === 'hi' ? 'hi-IN' : 'en-IN');
    utterance.onend = onEndCallback;
    speechSynthesis.speak(utterance);
}

function listenForUser() {
    if (recognition) {
        chatStatus.textContent = "Listening...";
        recognition.lang = localStorage.getItem('language') === 'pa' ? 'pa-IN' : (localStorage.getItem('language') === 'hi' ? 'hi-IN' : 'en-IN');
        recognition.start();
    } else {
        chatStatus.textContent = "Please type your response.";
    }
}

if (recognition) {
    recognition.onresult = (event) => {
        const userInput = event.results[0][0].transcript;
        processUserInput(userInput);
    };
    recognition.onerror = (event) => {
        if(event.error !== 'no-speech') {
            chatStatus.textContent = "Voice error. Please type your response.";
        }
    };
}

function getAIResponse(userText) {
    const lang = localStorage.getItem('language') || 'en';
    const t = (key) => {
        const translations = {
            en: { "greeting": "Hello! I am your AI Health Assistant. Please state your main symptom.", "fever_followup": "Okay, a fever. Do you have any other symptoms, like a headache?", "cough_followup": "I see, a cough. Do you have a sore throat as well?", "generic_followup": "I have noted that. Are there any other symptoms?", "final_statement": "Thank you. I have recorded your symptoms. A mandatory follow-up appointment is being booked for you.", "fallback": "I'm sorry, I'm having trouble. I will book an appointment with a doctor." },
            hi: { "greeting": "नमस्ते! मैं आपका एआई स्वास्थ्य सहायक हूं। कृपया अपना मुख्य लक्षण बताएं।", "fever_followup": "ठीक है, बुखार। क्या आपको सिरदर्द जैसे अन्य लक्षण भी हैं?", "cough_followup": "समझ गया, खांसी। क्या आपके गले में भी खराश है?", "generic_followup": "मैंने यह नोट कर लिया है। क्या कोई और लक्षण है?", "final_statement": "धन्यवाद। मैंने आपके लक्षण नोट कर लिए हैं। आपके लिए एक अनिवार्य फॉलो-अप अपॉइंटमेंट बुक किया जा रहा है।", "fallback": "मुझे खेद है, मुझे कुछ परेशानी हो रही है। मैं आपके लिए डॉक्टर से अपॉइंटमेंट बुक कर दूँगा।" },
            pa: { "greeting": "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਏਆਈ ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਮੁੱਖ ਲੱਛਣ ਦੱਸੋ।", "fever_followup": "ਠੀਕ ਹੈ, ਬੁਖਾਰ। ਕੀ ਤੁਹਾਨੂੰ ਸਿਰ ਦਰਦ ਵਰਗੇ ਕੋਈ ਹੋਰ ਲੱਛਣ ਹਨ?", "cough_followup": "ਮੈਂ ਸਮਝ ਗਿਆ, ਖੰਘ। ਕੀ ਤੁਹਾਡੇ ਗਲੇ ਵਿੱਚ ਵੀ ਦਰਦ ਹੈ?", "generic_followup": "ਮੈਂ ਇਹ ਨੋਟ ਕਰ ਲਿਆ ਹੈ। ਕੀ ਕੋਈ ਹੋਰ ਲੱਛਣ ਹਨ?", "final_statement": "ਤੁਹਾਡਾ ਧੰਨਵਾਦ। ਮੈਂ ਤੁਹਾਡੇ ਲੱਛਣ ਦਰਜ ਕਰ ਲਏ ਹਨ। ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਲਾਜ਼ਮੀ ਫਾਲੋ-ਅੱਪ ਮੁਲਾਕਾਤ ਬੁੱਕ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।","fallback": "ਮੈਨੂੰ ਮਾਫ਼ ਕਰਨਾ, ਮੈਨੂੰ ਕੁਝ ਪਰੇਸ਼ਾਨੀ ਹੋ ਰਹੀ ਹੈ। ਮੈਂ ਤੁਹਾਡੇ ਲਈ ਡਾਕਟਰ ਨਾਲ ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰਾਂਗਾ।" }
        };
        return translations[lang][key];
    };
    const hasKeywords = (text, keywords) => keywords.some(k => text.includes(k));

    switch (conversationState) {
        case 0:
            conversationState = 1;
            return t('greeting');
        case 1:
            collectedSymptoms.push(userText);
            conversationState = 2;
            if (hasKeywords(userText.toLowerCase(), ['fever', 'bukhar', 'ਬੁਖਾਰ'])) return t('fever_followup');
            if (hasKeywords(userText.toLowerCase(), ['cough', 'khansi', 'ਖੰਘ'])) return t('cough_followup');
            return t('generic_followup');
        case 2:
            collectedSymptoms.push(userText);
            conversationState = 99; // End conversation
            return t('final_statement');
        default:
            conversationState = 99;
            return t('fallback');
    }
}

function bookAppointmentAndShowPrescription() {
    startChatBtn.style.display = 'none';
    printPrescriptionBtn.style.display = 'inline-block';
    startChatBtn.disabled = false;
    conversationState = 0; // Reset for next time

    // --- DYNAMIC PRESCRIPTION LOGIC ---
    let advice = "General advice: Rest and stay hydrated. ";
    const symptomsText = collectedSymptoms.join(' ').toLowerCase();
    
    if (symptomsText.includes('fever') || symptomsText.includes('bukhar') || symptomsText.includes('ਬੁਖਾਰ')) {
        advice += "For the fever, you may take Paracetamol 500mg after meals, up to three times a day. ";
    }
    if (symptomsText.includes('cough') || symptomsText.includes('khansi') || symptomsText.includes('ਖੰਘ')) {
        advice += "For the cough, consider warm salt-water gargles and a honey-based cough syrup. ";
    }
    if (symptomsText.includes('headache') || symptomsText.includes('sir dard')) {
        advice += "For the headache, ensure you are not dehydrated. Paracetamol can also help. ";
    }
    advice += "This is not a final diagnosis.";
    document.getElementById('pAdvice').textContent = advice;
    // --- END OF DYNAMIC LOGIC ---

    const appointments = getFromStorage('appointments', []);
    const newAppointment = { id: Date.now(), doctor: 'Dr. Kaur (AI Follow-up)', date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], time: '10:30 AM', status: 'Booked' };
    appointments.unshift(newAppointment);
    saveToStorage('appointments', appointments);
    loadAppointments();
    
    document.getElementById('pId').textContent = 'NH' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('pDate').textContent = new Date().toLocaleDateString('en-GB');
    document.getElementById('pSymptoms').textContent = collectedSymptoms.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('. ');
    document.getElementById('pAppointment').textContent = `${newAppointment.doctor} on ${newAppointment.date} at ${newAppointment.time}`;
}

function printPrescription() {
    const content = document.getElementById('prescriptionToPrint').innerHTML;
    const win = window.open('', '', 'height=600,width=800');
    win.document.write('<html><head><title>Prescription</title></head><body>' + content + '</body></html>');
    win.document.close();
    win.print();
    startChatBtn.style.display = 'inline-block';
    printPrescriptionBtn.style.display = 'none';
}