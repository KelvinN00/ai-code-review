# AI Code Review Dashboard

An AI-powered code review tool that analyzes code quality, detects bugs, flags security vulnerabilities, and suggests improvements in real time — powered by Anthropic's Claude API.

## Features

- 🔍 **Bug Detection** — Catches logic errors and off-by-one issues
- 🔒 **Security Analysis** — Flags SQL injection, exposed credentials, and vulnerabilities
- 💡 **Improvement Suggestions** — Actionable recommendations to clean up code
- ✅ **Quality Scoring** — 1–10 score with visual indicator
- 🌐 **10+ Languages** — JavaScript, Python, Java, Go, Rust, SQL, and more
- ⚡ **Real-time** — Results in seconds via Claude Sonnet

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** Vanilla HTML/CSS/JS
- **AI:** Anthropic Claude API (`claude-sonnet-4-6`)
- **Deployment:** PM2, Linux

## Setup

**1. Clone the repo**
```bash
git clone https://github.com/KelvinN00/ai-code-review.git
cd ai-code-review
```

**2. Install dependencies**
```bash
cd server
npm install
```

**3. Add your API key**
```bash
cp .env.example .env
# Edit .env and add your Anthropic API key
```

**4. Start the server**
```bash
npm start
# or with PM2: pm2 start index.js --name ai-code-review
```

**5. Open in browser**
```
http://localhost:3500
```

## Usage

1. Paste your code into the editor
2. Select the language
3. Click **Review Code** (or press `Ctrl+Enter`)
4. Get instant feedback with score, bugs, security issues, and suggestions
