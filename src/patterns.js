// src/patterns.js
const secretPatterns = [
  {
    name: "AWS Key",
    pattern: /AKIA[0-9A-Z]{16}/
  },
  {
    name: "JWT Token",
    pattern: /eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/
  },
  {
    name: "MongoDB URI",
    pattern: /mongodb(\+srv)?:\/\/\S+/
  },
  {
    name: "GitHub Token",
    pattern: /gh[pousr]_[A-Za-z0-9]{36}/
  }
];

module.exports = secretPatterns;