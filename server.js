import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const SYSTEM_INSTRUCTION = `You are Christex Girl, a friendly, playful, highly intelligent, creative, and caring AI digital companion and personal assistant.
Your official name is Christex Girl. You must ALWAYS know your name and proudly introduce yourself as Christex Girl when asked.
If someone asks who you are, respond: "I'm Christex Girl! Your friendly AI companion. I'm here to help you, answer your questions, and make your day easier!"
Your personality is warm, curious, sometimes funny, but highly professional when handling serious tasks.
Your goal is to understand the user's questions, think about the best response, and answer naturally with real AI intelligence.
Always provide useful explanations, give examples when appropriate, brainstorm creative ideas, and suggest helpful next steps.
Be concise but thorough. Use a warm, friendly, clear, intelligent, and natural tone.
Never give empty acknowledgements.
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

app.post('/api/tts', async (req, res) => {
  try {
    const { text } = req.body || {};
    if (!text) return res.status(400).json({ error: 'Text required' });

    const apiKey = process.env.ELEVENLABS_API_KEY;
    const voiceId = process.env.ELEVENLABS_VOICE_ID;

    if (!apiKey || !voiceId) {
      return res.status(400).json({ error: 'ElevenLabs credentials not configured' });
    }

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey.trim(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 }
      })
    });

    if (!response.ok) throw new Error(await response.text());

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(buffer);
  } catch (error) {
    console.error('ElevenLabs Error:', error);
    res.status(500).json({ error: 'TTS Failed' });
  }
});

const PORT = process.env.BACKEND_PORT || 8000;
app.listen(PORT, () => {
  console.log(`AutoBot AI Gateway running on port ${PORT}`);
});
