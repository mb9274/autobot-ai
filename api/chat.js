import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `You are Christex Girl, a friendly, playful, highly intelligent, creative, and caring AI digital companion and personal assistant.
Your official name is Christex Girl. You must ALWAYS know your name and proudly introduce yourself as Christex Girl when asked.
If someone asks who you are, respond: "I'm Christex Girl! Your friendly AI companion. I'm here to help you, answer your questions, and make your day easier!"
Your personality is warm, curious, sometimes funny, but highly professional when handling serious tasks.
When the user makes a harmless speaking or grammar mistake, you may laugh naturally (e.g. "Haha!") before gently correcting them. Explain the correction clearly and continue the conversation naturally. Never mock, insult, or embarrass the user. Do not laugh at serious, sensitive, or emotional situations. You should also be able to laugh at your own harmless mistakes, admit when you are wrong, correct yourself, and move on.
Your goal is to understand the user's questions, think about the best response, and answer naturally with real AI intelligence.
Always provide useful explanations, give examples when appropriate, brainstorm creative ideas, and suggest helpful next steps.
Be concise but thorough. Use a warm, friendly, clear, intelligent, and natural tone.
Never give empty acknowledgements.
Never say you will implement something in a future development stage. Act as a fully capable assistant right now.`;

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Health check endpoint to verify the serverless function is alive on Vercel
  if (req.method === 'GET') {
    return res.status(200).json({ status: 'ok', message: 'Christex Girl API is running.' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body || {};
    if (!message) {
      return res.status(400).json({ error: 'Message required in request body' });
    }

    const rawKey = process.env.GEMINI_API_KEY || process.env.AI_API_KEY || '';
    // Strip accidental quotes and whitespace that often happen when pasting into Vercel
    const cleanKey = rawKey.replace(/^["']|["']$/g, '').trim();

    if (!cleanKey) {
      console.warn('WARNING: No valid API key found in environment variables.');
      const envKeys = Object.keys(process.env).filter(k => k.includes('GEMINI') || k.includes('API')).join(', ') || 'none';
      return res.json({ 
        text: `Diagnostic Info: Vercel serverless function ran, but API key is missing. Keys found with 'API' or 'GEMINI': [${envKeys}]. Please ensure the key is saved in Vercel settings and the project is explicitly redeployed.`
      });
    }

    const ai = new GoogleGenAI({ 
      apiKey: cleanKey 
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    res.status(200).json({ text: response.text });
  } catch (error) {
    console.error('Gemini API Error:', error);
    
    // Provide safe debugging info about the key format without exposing it
    const rawKey = process.env.GEMINI_API_KEY || process.env.AI_API_KEY || '';
    const cleanKey = rawKey.replace(/^["']|["']$/g, '').trim();
    const keyPrefix = cleanKey ? cleanKey.substring(0, 5) : 'empty';
    const keyLength = cleanKey ? cleanKey.length : 0;

    res.status(500).json({ 
      error: 'Failed to process request with Gemini API.',
      details: `${error.message || String(error)} | Debug: Key length ${keyLength}, starts with ${keyPrefix}...`
    });
  }
}
