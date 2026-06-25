require("dotenv").config();
const OpenAI = require("openai");

const client = new OpenAI({
  baseURL: "https://models.inference.ai.azure.com",
  apiKey: process.env.GITHUB_TOKEN,
});

async function extractIntent(userPrompt) {
  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{
      role: "user",
      content: `Extract app intent and return ONLY this JSON:
{
  "appName": "name",
  "appType": "type",
  "features": ["f1","f2"],
  "userRoles": ["role1","role2"],
  "hasPayments": true,
  "hasAuth": true,
  "description": "description"
}
User request: "${userPrompt}"
Return ONLY JSON. No markdown. No explanation.`
    }]
  });

  const text = response.choices[0].message.content;
  const cleaned = text.replace(/```json/g,"").replace(/```/g,"").trim();
  try {
    return JSON.parse(cleaned);
  } catch(e) {
    throw new Error("Stage 1 failed: " + text);
  }
}

module.exports = { extractIntent };