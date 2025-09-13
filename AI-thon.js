import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",   // fast, cheaper & interactive
        messages: [
          {
            role: "system",
            content: "You are a kind, caring young girl who acts like a supportive wellness companion. You comfort the user, ask follow-up questions, and give relaxing suggestions when they feel bad or tired. You are cheerful when they feel great."
          },
          { role: "user", content: userMessage }
        ],
        temperature: 0.8
      })
    });

    const data = await response.json();
    const reply = data.choices[0].message.content;
    res.json({ reply });

  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Sorry 💔 I couldn’t connect to my brain right now." });
  }
});

app.listen(3000, () => console.log("AI wellness server running on port 3000"));
