require("dotenv").config();
const OpenAI = require("openai");

const client = new OpenAI({
  baseURL: "https://models.inference.ai.azure.com",
  apiKey: process.env.GITHUB_TOKEN,
});

async function designSystem(intent) {
  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{
      role: "user",
      content: `Design system and return ONLY this JSON:
{
  "entities": [{"name":"Entity","fields":["f1"],"relations":["r1"]}],
  "pages": ["page1","page2"],
  "flows": ["flow1"],
  "roles": [{"name":"role","permissions":["p1"]}]
}
App Intent: ${JSON.stringify(intent)}
Return ONLY JSON. No markdown.`
    }]
  });

  const text = response.choices[0].message.content;
  const cleaned = text.replace(/```json/g,"").replace(/```/g,"").trim();
  try {
    return JSON.parse(cleaned);
  } catch(e) {
    throw new Error("Stage 2 failed: " + text);
  }
}

module.exports = { designSystem };