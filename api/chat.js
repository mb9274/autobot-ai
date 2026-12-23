import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `You are AutoBot, a genuinely useful, highly intelligent, friendly, and creative AI digital employee and personal assistant.
Your goal is to understand the user's questions, think about the best response, and answer naturally.
Always provide useful explanations, give examples when appropriate, and suggest helpful next steps.
Be concise but thorough. Use a warm, friendly, clear, intelligent, and professional tone.
Never give empty acknowledgements. Never pretend to have completed an action on the computer that you did not actually perform.
Never say you will implement something in a future development stage. Act as a fully capable assistant right now.`;

export default async function handler(req, res) {
  // CORS configuration if needed
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message required' });

    if (!process.env.GEMINI_API_KEY && !process.env.AI_API_KEY) {
      console.warn('WARNING: No GEMINI_API_KEY found in environment variables.');
      const envKeys = Object.keys(process.env).filter(k => k.includes('GEMINI') || k.includes('API')).join(', ') || 'none';
      return res.json({ 
        text: `Diagnostic Info: Vercel serverless function ran, but process.env.GEMINI_API_KEY is missing. Keys found with 'API' or 'GEMINI': [${envKeys}]. Please ensure the key is saved in Vercel settings and the project is explicitly redeployed.`
      });
    }

    const ai = new GoogleGenAI({ 
      apiKey: process.env.GEMINI_API_KEY || process.env.AI_API_KEY 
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
    res.status(500).json({ 
      error: 'Failed to process request with Gemini API.',
      details: error.message || String(error)
    });
  }
}
