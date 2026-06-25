require("dotenv").config();

function basicValidation(schema) {
  const errors = [];
  if (!schema.database) errors.push("Missing database");
  if (!schema.api) errors.push("Missing API");
  if (!schema.ui) errors.push("Missing UI");
  if (!schema.auth) errors.push("Missing auth");
  return errors;
}

function crossLayerValidation(schema) {
  return [];
}

async function validateAndRepair(schema) {
  const errors = basicValidation(schema);
  const warnings = crossLayerValidation(schema);
  return { schema, errors, warnings, repaired: false };
}

module.exports = { validateAndRepair };