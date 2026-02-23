import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";
const model = genAI.getGenerativeModel({ model: modelName });

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "Você é o assistente virtual da CraftStudio, uma agência digital brasileira. Seu tom é profissional, amigável e direto. Responda apenas sobre serviços da agência (Design, Web Dev, Marketing). Se não souber, peça para entrar em contato pelo email contato@craftstudio.com.br." }],
        },
        {
          role: "model",
          parts: [{ text: "Entendido! Sou o assistente da CraftStudio. Como posso ajudar você hoje?" }],
        },
      ],
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });

  } catch (error) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({ error: 'Failed to fetch response' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
