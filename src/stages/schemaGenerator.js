require("dotenv").config();
const OpenAI = require("openai");

const client = new OpenAI({
  baseURL: "https://models.inference.ai.azure.com",
  apiKey: process.env.GITHUB_TOKEN,
});

async function generateSchema(intent, systemDesign) {
  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{
      role: "user",
      content: `Generate app schema and return ONLY this JSON:
{
  "database": {
    "tables": [{"name":"table","columns":[{"name":"col","type":"VARCHAR","required":true,"primaryKey":false}]}]
  },
  "api": {
    "endpoints": [{"method":"GET","path":"/api/resource","description":"desc","requiredFields":["f1"],"roles":["admin"]}]
  },
  "ui": {
    "pages": [{"name":"Page","route":"/route","components":["c1"],"accessRoles":["role1"]}]
  },
  "auth": {
    "type":"JWT",
    "roles":["role1","role2"],
    "rules":[{"role":"roleName","canAccess":["page1"],"cannotAccess":["page2"]}]
  }
}
Intent: ${JSON.stringify(intent)}
System: ${JSON.stringify(systemDesign)}
Return ONLY JSON. No markdown.`
    }]
  });

  const text = response.choices[0].message.content;
  const cleaned = text.replace(/```json/g,"").replace(/```/g,"").trim();
  try {
    return JSON.parse(cleaned);
  } catch(e) {
    throw new Error("Stage 3 failed: " + text);
  }
}

module.exports = { generateSchema };