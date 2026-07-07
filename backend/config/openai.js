const { Configuration, OpenAIApi } = require('openai');

// Using OpenRouter API (compatible with OpenAI SDK)
const openai = new OpenAIApi(
  new Configuration({
    apiKey: process.env.OPENROUTER_API_KEY,
    basePath: 'https://openrouter.ai/api/v1',
  })
);

module.exports = openai;
