import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const SYSTEM_INSTRUCTION = `You are AutoBot, a genuinely useful, highly intelligent, friendly, and creative AI digital employee and personal assistant.
Your goal is to understand the user's questions, think about the best response, and answer naturally.
Always provide useful explanations, give examples when appropriate, and suggest helpful next steps.
Be concise but thorough. Use a warm, friendly, clear, intelligent, and professional tone.
Never give empty acknowledgements. Never pretend to have completed an action on the computer that you did not actually perform.
Never say you will implement something in a future development stage. Act as a fully capable assistant right now.`;

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message required' });

    // Handle missing API key gracefully during local testing
    if (!process.env.GEMINI_API_KEY && !process.env.AI_API_KEY) {
      console.warn('WARNING: No GEMINI_API_KEY found in environment variables.');
      const envKeys = Object.keys(process.env).filter(k => k.includes('GEMINI') || k.includes('API')).join(', ') || 'none';
      return res.json({ 
        text: `Diagnostic Info: Express server ran, but process.env.GEMINI_API_KEY is missing. Keys found with 'API' or 'GEMINI': [${envKeys}]. Please ensure the key is saved in Vercel settings and the project is explicitly redeployed.`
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

    res.json({ text: response.text });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: 'Failed to process request with Gemini API.' });
  }
});

const PORT = process.env.BACKEND_PORT || 8000;
app.listen(PORT, () => {
  console.log(`AutoBot AI Gateway running on port ${PORT}`);
});
