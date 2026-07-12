/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';
const apiKey = process.env.GEMINI_API_KEY;

// Initialize Gemini client securely
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn('GEMINI_API_KEY is not set in the environment variables. AI features will run in offline demo mode.');
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // AI Recommendation Endpoint
  app.post('/api/ai/recommend', async (req, res) => {
    const { category, currentBooks, goals } = req.body;

    if (!ai) {
      // Return beautiful fallback mock recommendation if Gemini isn't configured
      return res.json({
        recommendations: [
          { title: 'Advanced Study Techniques for ' + (category || 'Competitive Exams'), author: 'Dr. John Smith', reason: 'Based on your goal: ' + (goals || 'General improvement') },
          { title: 'Time Management & Focus Mastery', author: 'Cal Newport', reason: 'Highly rated productivity book for long study sessions.' },
          { title: 'Atomic Habits', author: 'James Clear', reason: 'Helps in building daily study consistency in our silent cabins.' }
        ],
        tips: [
          'Use the 50/10 Pomodoro rule in the study cabin.',
          'Review notes within 24 hours of studying to improve retention.'
        ]
      });
    }

    try {
      const prompt = `You are an expert academic librarian at Lumina Library.
A student is asking for book recommendations and study tips.
Details:
- Focus/Category: ${category}
- Currently reading: ${currentBooks || 'None'}
- Goals/Exams: ${goals || 'General study'}

Please provide 3 book recommendations (title, author, and reason tailored to their goals) and 2 specific study tips.
Respond STRICTLY in JSON format with this schema:
{
  "recommendations": [
    { "title": "string", "author": "string", "reason": "string" }
  ],
  "tips": ["string"]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const responseText = response.text;
      if (responseText) {
        res.json(JSON.parse(responseText.trim()));
      } else {
        throw new Error('Empty response from Gemini');
      }
    } catch (error) {
      console.error('Gemini Recommendation Error:', error);
      res.status(500).json({ error: 'Failed to generate recommendations' });
    }
  });

  // AI Librarian Chat Endpoint
  app.post('/api/ai/chat', async (req, res) => {
    const { message, history } = req.body;

    if (!ai) {
      return res.json({
        reply: "Hi! I am the Lumina AI Librarian. (Demo mode: API key not detected). Lumina is a premium 24x7 library featuring AC cabins, high-speed Wi-Fi, and a biometric entry layout. How can I assist you with memberships today?"
      });
    }

    try {
      const systemInstruction = `You are Lumina AI, the friendly and extremely helpful resident AI librarian at Lumina Library.
Lumina Library is a state-of-the-art study center with premium facilities:
- Open 24x7.
- High-speed dual-band WiFi.
- Ergonomic adjustable chairs & individual cabins.
- Separate girls and boys sections, plus ultra-private Premium Cabins on the 2nd Floor.
- Continuous power backup, air-conditioned halls, and filtered mineral water.
- Free tea/coffee, printing/scanning, biometric gate entry, and CCTV security.
- Pricing plans: Monthly (800 INR), Quarterly (2200 INR), Half-Year (4200 INR), and Yearly (8000 INR).

Answer questions politely and helpfully. Keep answers concise, direct, and under 3 paragraphs. Use bullet points for features.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: [
          { text: systemInstruction },
          ...(history || []).map((h: any) => ({ text: `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.text}` })),
          { text: `User: ${message}` }
        ],
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error('Gemini Chat Error:', error);
      res.status(500).json({ error: 'Failed to chat' });
    }
  });

  // Serve static build or configure Vite middleware
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
