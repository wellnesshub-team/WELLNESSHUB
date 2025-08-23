document.addEventListener('DOMContentLoaded', () => {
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
            userInput.value = '';
        }
    });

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
});