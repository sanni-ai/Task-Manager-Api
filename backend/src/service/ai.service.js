require("dotenv").config();

const Groq = require("groq-sdk");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generateResponse(messages) {
  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: messages, // ✅ Direct history pass karo
  });

  return completion.choices[0].message.content;
}

module.exports = generateResponse;