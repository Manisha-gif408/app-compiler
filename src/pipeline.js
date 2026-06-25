require("dotenv").config();
const { extractIntent } = require("./stages/intentExtractor");
const { designSystem } = require("./stages/systemDesigner");
const { generateSchema } = require("./stages/schemaGenerator");
const { validateAndRepair } = require("./stages/validator");

async function runPipeline(userPrompt) {
  const startTime = Date.now();
  const log = [];

  try {
    console.log("Stage 1: Extracting intent...");
    const intent = await extractIntent(userPrompt);
    log.push({ stage: 1, status: "completed" });

    console.log("Stage 2: Designing system...");
    const systemDesign = await designSystem(intent);
    log.push({ stage: 2, status: "completed" });

    console.log("Stage 3: Generating schema...");
    const rawSchema = await generateSchema(intent, systemDesign);
    log.push({ stage: 3, status: "completed" });

    console.log("Stage 4: Validating...");
    const { schema, errors, warnings, repaired } = await validateAndRepair(rawSchema);
    log.push({ stage: 4, status: "completed" });

    return {
      success: true,
      userPrompt,
      latency: Date.now() - startTime,
      pipeline: { intent, systemDesign, schema },
      validation: { errors, warnings, repaired },
      stageLog: log
    };

  } catch (error) {
    return {
      success: false,
      userPrompt,
      latency: Date.now() - startTime,
      error: error.message,
      stageLog: log
    };
  }
}

module.exports = { runPipeline };