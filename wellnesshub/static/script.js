document.addEventListener('DOMContentLoaded', () => {
    // Chatbot
    const chatContainer = document.getElementById('chat-container');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const voiceBtn = document.getElementById('voice-btn');
    const panicBtn = document.getElementById('panic-btn');

    async function sendMessage(message, context = '') {
        const userMsg = document.createElement('div');
        userMsg.textContent = `You: ${message}`;
        chatContainer.appendChild(userMsg);

        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, context })
        });
        const data = await res.json();
        const aiMsg = document.createElement('div');
        aiMsg.textContent = `AI: ${data.response}`;
        chatContainer.appendChild(aiMsg);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    sendBtn.addEventListener('click', () => {
        const msg = userInput.value.trim();
        if (msg) {
            sendMessage(msg);
            userInput.value = '';
        }
    });

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendBtn.click();
    });

    // Voice Assistant
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        userInput.value = transcript;
        sendBtn.click();
    };

    voiceBtn.addEventListener('click', () => recognition.start());

    // Text-to-Speech for AI responses (add to sendMessage if needed)
    function speak(text) {
        const utterance = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(utterance);
    }

    // Emergency Panic Button
    panicBtn.addEventListener('click', () => {
        alert('Emergency alert sent! Calling help... (Simulation)');
        // In real: Send email/SMS via backend endpoint
    });

    // Mood Tracker
    const moodSelect = document.getElementById('mood-select');
    const journalEntry = document.getElementById('journal-entry');
    const saveMood = document.getElementById('save-mood');
    const moodSuggestions = document.getElementById('mood-suggestions');

    saveMood.addEventListener('click', async () => {
        const mood = moodSelect.value;
        const journal = journalEntry.value;
        localStorage.setItem('moodJournal', JSON.stringify({ mood, journal, date: new Date() }));

        const res = await fetch('/api/mood_suggestions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: mood })
        });
        const data = await res.json();
        moodSuggestions.innerHTML = `<p>Suggestions: ${data.response}</p>`;
        // Embed music if links provided
    });

    // Sleep Tracker
    const sleepHours = document.getElementById('sleep-hours');
    const saveSleep = document.getElementById('save-sleep');
    const sleepTips = document.getElementById('sleep-tips');

    saveSleep.addEventListener('click', async () => {
        const hours = sleepHours.value;
        localStorage.setItem('sleepLog', hours);

        const res = await fetch('/api/sleep_tips', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: `Slept ${hours} hours` })
        });
        const data = await res.json();
        sleepTips.innerHTML = `<p>Tips: ${data.response}</p>`;
    });

    // Daily Wellness Checklist + Rewards
    const checklistItems = document.getElementById('checklist-items');
    const rewards = document.getElementById('rewards');
    const tasks = ['Drink water', 'Exercise 30min', 'Meditate', 'Healthy meal'];
    let points = 0;

    tasks.forEach(task => {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) points += 10;
            else points -= 10;
            rewards.textContent = `Points: ${points}`;
            localStorage.setItem('points', points);
        });
        li.appendChild(checkbox);
        li.appendChild(document.createTextNode(task));
        checklistItems.appendChild(li);
    });

    // Nearby Health Resources
    const findNearby = document.getElementById('find-nearby');
    const resourcesList = document.getElementById('resources-list');

    findNearby.addEventListener('click', () => {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            // Use OpenStreetMap API (free)
            const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&lat=${latitude}&lon=${longitude}&q=hospital&limit=5`);
            const data = await res.json();
            resourcesList.innerHTML = '';
            data.forEach(place => {
                const div = document.createElement('div');
                div.textContent = place.display_name;
                resourcesList.appendChild(div);
            });
        }, () => alert('Geolocation denied.'));
    });

    // Symptom Checker: Use chat with context
    // e.g., sendMessage(symptoms, 'Symptom check:');

    // Mental Health Exercises: Static or fetch from AI
});