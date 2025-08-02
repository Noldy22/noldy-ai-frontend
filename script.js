const chatInput = document.getElementById('chat-input');
const sendButton = document.getElementById('send-button');
const chatBox = document.getElementById('chat-box');

// --- IMPORTANT: PASTE YOUR CLOUDFLARE WORKER URL HERE ---
const API_URL = 'https://noldy-ai-backend.minjaanold2222.workers.dev'; 
// Example: const API_URL = 'https://noldy-ai-backend.minjaanold2222.workers.dev';

// Function to add a new message to the chat box
function addMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);
    messageDiv.innerText = message;
    chatBox.appendChild(messageDiv);
    // Scroll to the bottom of the chat box
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to send a message to the AI and get a response
async function sendMessage() {
    const userMessage = chatInput.value.trim();
    if (userMessage === '') return;

    // Add user's message to the chat box
    addMessage(userMessage, 'user');
    chatInput.value = '';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: userMessage }),
        });

        const data = await response.json();
        const botResponse = data.response;

        // Add bot's response to the chat box
        addMessage(botResponse, 'bot');
    } catch (error) {
        console.error('Error:', error);
        addMessage('An error occurred. Please try again.', 'bot');
    }
}

// Event listeners for sending messages
sendButton.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage();
    }
});