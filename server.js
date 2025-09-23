// law-bot-backend/server.js

import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config'; 

const app = express();
// --- CHANGE #1: Use the port Render provides, or 3001 for local development ---
const port = process.env.PORT || 3001; 

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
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

// --- CHANGE #2: Updated the log message to show the correct port ---
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});