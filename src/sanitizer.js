// src/sanitizer.js
const secretPatterns = require('./patterns');

function sanitizeEnv(rawText) {
  if (!rawText) {
    return { sanitizedText: '', warnings: [], redactedCount: 0 };
  }

  // Sensitive key names to check
  const sensitiveKeys = ['API_KEY', 'SECRET', 'PASSWORD', 'TOKEN', 'PRIVATE_KEY'];

  const lines = rawText.split('\n');
  const warnings = [];
  let redactedCount = 0;

  const sanitizedLines = lines.map((line, index) => {
    // Skip empty lines and comments
    if (!line.trim() || line.trim().startsWith('#')) {
      return line;
    }

    // Check if line has key=value format
    const equalsIndex = line.indexOf('=');
    if (equalsIndex === -1) {
      return line;
    }

    const key = line.substring(0, equalsIndex);
    const value = line.substring(equalsIndex + 1);

    // Skip empty values
    if (!value.trim()) {
      return line;
    }

    // Check if the KEY name is sensitive
    const isSensitiveKey = sensitiveKeys.some(sensitiveKey => 
      key.toUpperCase().includes(sensitiveKey)
    );

    if (isSensitiveKey) {
      warnings.push(`Line ${index + 1}: Found sensitive key "${key}"`);
      redactedCount++;
      return `${key}=***REDACTED***`;
    }

    // Check value against secret patterns
    for (const secret of secretPatterns) {
      if (secret.pattern.test(value)) {
        warnings.push(`Line ${index + 1}: Found ${secret.name}`);
        redactedCount++;
        return `${key}=***REDACTED***`;
      }
    }

    return line;
  });

  return {
    sanitizedText: sanitizedLines.join('\n'),
    warnings,
    redactedCount
  };
}

module.exports = { sanitizeEnv };