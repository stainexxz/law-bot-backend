// law-bot-backend/server.js

import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config'; 

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// --- FINAL MODEL NAME UPDATE ---
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

app.post('/api/ask', async (req, res) => {
  try {
    const { question } = req.body;
    console.log(`Received question for Gemini: ${question}`);

    const prompt = `You are a helpful legal assistant focused on Indian law. Answer the following question clearly and concisely: "${question}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ answer: text });

  } catch (error) {
    console.error("Error with Gemini API:", error);
    res.status(500).json({ error: "Failed to generate response from AI." });
  }
});

app.listen(port, () => {
  console.log(`Backend server with Gemini API listening on http://localhost:${port}`);
});