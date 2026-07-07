// Chat Page Logic
document.addEventListener('DOMContentLoaded', function () {
  setupChatInterface();
  loadChatHistory();
});

let chatHistory = [];

function setupChatInterface() {
  const sendBtn = document.querySelector('.send-btn');
  const messageInput = document.querySelector('.message-input');
  const clearBtn = document.querySelector('.clear-chat-btn');

  if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
  }

  if (messageInput) {
    messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', clearChat);
  }

  // Setup command chips
  document.querySelectorAll('.command-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const command = chip.textContent;
      if (messageInput) {
        messageInput.value = command;
        messageInput.focus();
      }
    });
  });

  // Setup editor buttons
  const makeProfessionalBtn = document.querySelector('.make-professional-btn');
  const shortenBtn = document.querySelector('.shorten-btn');
  const expandBtn = document.querySelector('.expand-btn');

  if (makeProfessionalBtn) {
    makeProfessionalBtn.addEventListener('click', () => {
      const text = document.querySelector('.email-draft-content').value;
      if (text) {
        sendAIRequest(`Make this more professional and formal: ${text}`);
      }
    });
  }

  if (shortenBtn) {
    shortenBtn.addEventListener('click', () => {
      const text = document.querySelector('.email-draft-content').value;
      if (text) {
        sendAIRequest(`Shorten this message while keeping the main point: ${text}`);
      }
    });
  }

  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      const text = document.querySelector('.email-draft-content').value;
      if (text) {
        sendAIRequest(`Expand this message with more details: ${text}`);
      }
    });
  }

  const sendEmailBtn = document.querySelector('.send-email-btn');
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', openEmailModal);
  }
}

async function sendMessage() {
  const input = document.querySelector('.message-input');
  const message = input.value.trim();

  if (!message) return;

  addMessageToChat(message, 'user');
  input.value = '';
  input.focus();

  await sendAIRequest(message);
}

async function sendAIRequest(message) {
  const chatBox = document.querySelector('.chat-messages');
  const loader = document.createElement('div');
  loader.className = 'message ai-message animate-in';
  loader.innerHTML = '<span class="loading"></span> Thinking...';
  chatBox.appendChild(loader);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const response = await chatAPI.sendMessage(message);
    loader.remove();
    addMessageToChat(response.reply, 'ai');

    // Update email draft if it's an editing request
    const draftContent = document.querySelector('.email-draft-content');
    if (draftContent) {
      // Check if the message is related to email editing
      if (
        message.toLowerCase().includes('make') ||
        message.toLowerCase().includes('professional') ||
        message.toLowerCase().includes('shorten') ||
        message.toLowerCase().includes('expand')
      ) {
        draftContent.value = response.reply;
      }
    }

    saveChatHistory();
  } catch (error) {
    loader.remove();
    
    // Better error messages based on error type
    let errorMessage = 'Sorry, I encountered an error. Please try again.';
    
    if (error.status === 429) {
      errorMessage = '⏱️ Rate Limit Exceeded\n\nYou\'re sending requests too quickly or have exceeded your API quota.\n\nPlease:\n1. Wait a moment before trying again\n2. Visit platform.openai.com to check your account\n3. Verify you have available credits/quota';
    } else if (error.status === 401) {
      errorMessage = '🔑 Invalid API Key\n\nYour OpenAI API key is invalid or expired.\n\nPlease:\n1. Check your .env file\n2. Verify your API key starts with "sk-"\n3. Make sure you copied it correctly from platform.openai.com';
    } else if (error.message && error.message.includes('429')) {
      errorMessage = '⏱️ Rate Limit Exceeded\n\nPlease wait a moment and try again.';
    } else if (error.message && error.message.includes('401')) {
      errorMessage = '🔑 Invalid API Key: Please check your OpenAI API key in the .env file.';
    } else if (error.message) {
      errorMessage = `Error: ${error.message}`;
    }
    
    addMessageToChat(errorMessage, 'ai');
  }
}

function addMessageToChat(message, sender) {
  const chatBox = document.querySelector('.chat-messages');
  const messageElement = document.createElement('div');
  messageElement.className = `message ${sender}-message animate-in`;
  
  // Escape HTML and preserve line breaks
  const escapedMessage = message
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>');
  
  messageElement.innerHTML = escapedMessage;
  chatBox.appendChild(messageElement);

  const timestamp = new Date();
  chatHistory.push({
    sender,
    message,
    timestamp,
  });

  chatBox.scrollTop = chatBox.scrollHeight;
}

function loadChatHistory() {
  const saved = localStorage.getItem('chatHistory');
  if (saved) {
    try {
      chatHistory = JSON.parse(saved);
      const chatBox = document.querySelector('.chat-messages');
      chatBox.innerHTML = '';
      chatHistory.forEach((msg) => {
        addMessageToChat(msg.message, msg.sender);
      });
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  }
}

function saveChatHistory() {
  localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
}

function clearChat() {
  if (confirm('Are you sure you want to clear the chat history?')) {
    chatHistory = [];
    const chatBox = document.querySelector('.chat-messages');
    chatBox.innerHTML = '';
    localStorage.removeItem('chatHistory');
    showSuccessMessage('Chat cleared');
  }
}

function openEmailModal() {
  const modal = document.querySelector('#emailModal');
  if (modal) {
    modal.classList.add('show');
    setupEmailModal();
  }
}

function closeEmailModal() {
  const modal = document.querySelector('#emailModal');
  if (modal) {
    modal.classList.remove('show');
  }
}

function setupEmailModal() {
  const closeBtn = document.querySelector('.modal-close');
  const sendBtn = document.querySelector('.modal-send-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeEmailModal);
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', sendEmail);
  }

  // Get draft content
  const draftContent = document.querySelector('.email-draft-content');
  if (draftContent) {
    const toField = document.querySelector('#emailTo');
    const subjectField = document.querySelector('#emailSubject');
    const bodyField = document.querySelector('#emailBody');

    if (bodyField) {
      bodyField.value = draftContent.value;
    }
  }
}

async function sendEmail() {
  const toField = document.querySelector('#emailTo');
  const subjectField = document.querySelector('#emailSubject');
  const bodyField = document.querySelector('#emailBody');
  const sendBtn = document.querySelector('.modal-send-btn');

  if (!toField.value || !subjectField.value || !bodyField.value) {
    showAlert('Please fill in all email fields', 'warning');
    return;
  }

  try {
    showLoadingState(sendBtn, true);
    await emailAPI.send({
      to: toField.value,
      subject: subjectField.value,
      body: bodyField.value,
    });
    showSuccessMessage('Email sent successfully!');
    closeEmailModal();
    toField.value = '';
    subjectField.value = '';
    bodyField.value = '';
    showLoadingState(sendBtn, false);
  } catch (error) {
    showError(error);
    showLoadingState(sendBtn, false);
  }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.querySelector('#emailModal');
  if (modal && e.target === modal) {
    closeEmailModal();
  }
});
