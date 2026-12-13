// test.js
const { sanitizeEnv } = require('./src/sanitizer');

const testInput = `DB_HOST=localhost
AWS_KEY=AKIAIOSFODNN7EXAMPLE
API_KEY=secret123
NORMAL=value`;

const result = sanitizeEnv(testInput);

console.log("Sanitized:\n", result.sanitizedText);
console.log("\nWarnings:", result.warnings);
console.log("Redacted:", result.redactedCount);