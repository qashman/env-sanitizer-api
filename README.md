# Env-Sanitizer API

A lightweight Node.js/Express API that detects and masks sensitive credentials in `.env` files to prevent accidental exposure in logs, pull requests, or public repositories.

## 🚨 The Problem
Developers frequently accidentally commit or log `.env` files containing sensitive credentials (AWS keys, JWTs, database URIs). Manually scanning these files is error-prone and slows down development workflows.

## 💡 The Solution
Env-Sanitizer provides a simple API endpoint. You send it raw `.env` text, and it returns a sanitized version with secrets replaced by `***REDACTED***`, along with a detailed warning report of what was found and where.

## ✨ Features
- **Two-Layer Detection**: Checks both sensitive key names (e.g., `API_KEY`, `PASSWORD`) and value patterns (e.g., AWS keys, JWTs, MongoDB URIs).
- **Lightweight**: Built with vanilla Express.js, no heavy frameworks or databases required.
- **Developer Friendly**: Returns clear, line-numbered warnings so developers know exactly what to fix.

## 🛠️ Tech Stack
- Node.js
- Express.js
- Regular Expressions (Regex)

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/qashman/env-sanitizer-api.git
   cd env-sanitizer-api