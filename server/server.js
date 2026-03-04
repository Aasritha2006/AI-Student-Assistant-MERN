const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/ai", async (req, res) => {
  const { text, mode } = req.body;

  let prompt = "";

  if (mode === "explain") {
    prompt = `You are a helpful academic assistant.
Explain the following concept in simple student-friendly language.
Provide:
1. Definition
2. Example
3. Simple explanation

Concept: ${text}`;
  }

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({ result: response.data.choices[0].message.content });

  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
