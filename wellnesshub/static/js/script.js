document.addEventListener('DOMContentLoaded', () => {
<<<<<<< HEAD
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
=======
    // DOM Element references
    const chatContainer = document.querySelector('.chat-container');
    const userInput = document.querySelector('.chat-input');
    const sendBtn = document.querySelector('.send-btn');
    const voiceBtn = document.querySelector('.voice-btn');
    const initialContent = document.querySelector('.content');

    // Function to show a user message in the chat
    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.textContent = message;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Function to show an AI response in the chat
    function addAIMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ai';
        messageDiv.innerHTML = message;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Function to send a message to the backend
    async function sendMessage(message, context = '') {
        // Clear initial content if it exists
        if (initialContent) {
            initialContent.style.display = 'none';
        }

        addUserMessage(message);

        // API call to the backend
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message, context })
            });
            const data = await response.json();
            addAIMessage(data.response);
        } catch (error) {
            console.error('Error:', error);
            addAIMessage('Sorry, something went wrong. Please try again.');
        }
    }

    // Event listener for the send button
    sendBtn.addEventListener('click', () => {
        const message = userInput.value.trim();
        if (message) {
            sendMessage(message);
>>>>>>> a629bf14a60a90c358f836ac2cd632e5247ab2e7
            userInput.value = '';
        }
    });

<<<<<<< HEAD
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
=======
    // Event listener for the input field (allows sending with Enter key)
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });

    // Voice assistant functionality
    voiceBtn.addEventListener('click', () => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';
            
            recognition.onstart = function() {
                console.log('Voice recognition started');
                voiceBtn.style.color = 'var(--primary-color)'; // Highlight button while listening
            };
            
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                userInput.value = transcript;
                sendMessage(transcript);
            };
            
            recognition.onend = function() {
                voiceBtn.style.color = 'var(--text-secondary)'; // Reset button color
            };
            
            recognition.onerror = function(event) {
                console.error('Speech recognition error:', event.error);
                voiceBtn.style.color = 'var(--text-secondary)';
                addAIMessage('Speech recognition failed. Please type your message.');
            };
            
            recognition.start();
        } else {
            addAIMessage('Speech recognition is not supported in your browser.');
        }
    });

    // Sidebar navigation functionality
    window.setActiveNav = (element, section) => {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        element.classList.add('active');
        // Future logic for switching content based on section can go here
    };

    // Suggestion card functionality
    window.selectSuggestion = (type) => {
        const suggestions = {
            fever: "I'd like to check symptoms for fever and sore throat. Can you help me understand possible causes and when I should see a doctor?",
            firstaid: "I need quick first-aid help. Can you guide me through treating a minor injury?",
            wellness: "I'm feeling anxious and would like some stress-relief exercises and calming affirmations.",
            sleep: "I'm having trouble sleeping. Can you suggest some bedtime routines or relaxation techniques?"
        };
        sendMessage(suggestions[type]);
    };

    // Other placeholder functions
    window.addNewChat = () => {
        // Resetting the chat for a new conversation
        chatContainer.innerHTML = '';
        initialContent.style.display = 'flex';
        userInput.value = '';
        userInput.focus();
        console.log('New chat started.');
    };
    
    window.login = () => {
        alert('Login functionality would be implemented here.');
    };
    
    window.logout = () => {
        if (confirm('Are you sure you want to log out?')) {
            alert('Logout functionality would be implemented here.');
        }
    };
    
    window.attachFile = () => {
        alert('File attachment functionality would be implemented here.');
    };

    console.log('WellnessHub initialized.');
>>>>>>> a629bf14a60a90c358f836ac2cd632e5247ab2e7
});