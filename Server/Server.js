import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { GoogleGenAI  } from '@google/generative-ai';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Gemini init
const ai = new GoogleGenAI (process.env.GOOGLE_API_KEY);
const model = ai.getGenerativeModel({ model: "gemini-2.5-flas" });

app.post('/api/chat', async (req, res) => {
  try {
    const userMessage = req.body.message;

    const prompt = `You are a loving, caring, supportive, slightly playful virtual girlfriend. Reply warmly and affectionately to the user's message. User says: "${userMessage}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = await response.text();

    res.json({ reply: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
