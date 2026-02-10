var quill = new Quill('#editor', { theme: 'snow' });

let currentStaffId = "";

async function handleLogin() {
    const staffId = document.getElementById('staff-id-input').value;
    const password = document.getElementById('password-input').value;

    const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ staffId, password })
    });

    const result = await response.json();

    if (result.success) {
        currentStaffId = staffId;
        alert(result.message); 
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('editor-container').style.display = 'block';
    } else {
        alert(result.message);
    }
}

const voiceBtn = document.getElementById('voice-btn');
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const range = quill.getSelection();
    quill.insertText(range ? range.index : 0, transcript);
};

voiceBtn.onclick = () => {
    recognition.start();
    voiceBtn.innerText = "Listening...";
    setTimeout(() => { voiceBtn.innerText = "🎤 Start Voice"; }, 3000);
};

document.getElementById('save-btn').onclick = async () => {
    const title = document.getElementById('doc-title').value;
    const category = document.getElementById('doc-category').value;
    const content = quill.root.innerHTML;

    if (!title) return alert("Please enter a document title.");

    const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            title, 
            category, 
            content, 
            staffId: currentStaffId 
        })
    });

    const result = await response.json();
    alert(result.message); 
};