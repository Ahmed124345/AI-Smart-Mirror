const openai = require('../config/openai');

// Track request times for rate limiting
const requestTimes = [];
const MAX_REQUESTS_PER_MINUTE = 3;

// Send message to OpenAI
exports.sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Check rate limit
    const now = Date.now();
    const oneMinuteAgo = now - 60000;
    requestTimes.push(now);
    
    // Remove old requests outside the 1-minute window
    while (requestTimes.length > 0 && requestTimes[0] < oneMinuteAgo) {
      requestTimes.shift();
    }

    if (requestTimes.length > MAX_REQUESTS_PER_MINUTE) {
      return res.status(429).json({ 
        error: 'Too many requests. Please wait a moment before sending another message.',
        retryAfter: 60
      });
    }

    // Check if API key is valid (not a demo key)
    const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || '';
    if (!apiKey || apiKey.includes('demo') || apiKey.includes('placeholder') || apiKey.includes('your-') || apiKey === '') {
      // Return a demo response when API key is not available
      const demoResponses = {
        'write': 'Demo: Here\'s a professional email draft:\n\nDear [Recipient],\n\nI hope this email finds you well. [Your message here].\n\nBest regards,\n[Your Name]',
        'professional': 'Demo: Your message has been made more formal and professional.',
        'shorten': 'Demo: Your message has been condensed while maintaining the key points.',
        'expand': 'Demo: Your message has been expanded with more details and context.',
        'default': 'Demo Mode: To use the full AI features, please add a valid OpenAI API key to your .env file (OPENAI_API_KEY=sk-...)'
      };

      let responseType = 'default';
      const messageLower = message.toLowerCase();
      if (messageLower.includes('write') || messageLower.includes('email')) responseType = 'write';
      else if (messageLower.includes('professional') || messageLower.includes('formal')) responseType = 'professional';
      else if (messageLower.includes('shorten') || messageLower.includes('short')) responseType = 'shorten';
      else if (messageLower.includes('expand') || messageLower.includes('detail')) responseType = 'expand';

      return res.json({
        reply: demoResponses[responseType],
        type: 'demo',
        content: demoResponses[responseType],
      });
    }

    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful personal assistant. Help the user with email writing, content improvement, and other tasks. Keep responses concise and professional.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = response.data.choices[0].message.content;

    res.json({
      reply,
      type: 'response',
      content: reply,
    });
  } catch (error) {
    console.error('OpenAI error:', error.response?.status, error.message);
    
    // Handle 429 Too Many Requests
    if (error.response?.status === 429) {
      return res.status(429).json({
        error: 'Rate limit exceeded. You\'re sending requests too quickly or have exceeded your quota. Please:\n\n1. Wait a moment before trying again\n2. Check your OpenAI account billing/quota at platform.openai.com\n3. Make sure your account has available credits',
        type: 'rate_limit',
      });
    }
    
    // Handle 401 Unauthorized (invalid API key)
    if (error.response?.status === 401 || error.message.includes('401') || error.message.includes('Unauthorized')) {
      return res.status(401).json({
        error: 'Invalid API key. Please check your OpenAI API key in the .env file. Make sure it starts with "sk-" and is correct.',
        type: 'auth_error',
      });
    }

    // Handle other API errors
    if (error.response?.status) {
      return res.status(error.response.status).json({
        error: `OpenAI API Error: ${error.response.data?.error?.message || error.message}`,
        type: 'api_error',
      });
    }
    
    res.status(500).json({ error: error.message });
  }
};
