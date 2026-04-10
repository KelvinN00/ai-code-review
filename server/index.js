const express = require('express');
const cors = require('cors');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3500;

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

app.use(cors());
app.use(express.json());

// Serve the frontend
app.use(express.static(path.join(__dirname, '../client')));

app.post('/api/review', async (req, res) => {
  const { code, language } = req.body;

  if (!code || !code.trim()) {
    return res.status(400).json({ error: 'No code provided' });
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1500,
      messages: [
        {
          role: 'user',
          content: `You are an expert code reviewer. Analyze the following ${language || 'code'} and provide a structured review.

Return your response as valid JSON in exactly this format:
{
  "score": <number 1-10>,
  "summary": "<one sentence summary>",
  "bugs": ["<bug 1>", "<bug 2>"],
  "security": ["<issue 1>", "<issue 2>"],
  "improvements": ["<suggestion 1>", "<suggestion 2>", "<suggestion 3>"],
  "positive": ["<good thing 1>", "<good thing 2>"]
}

If there are no bugs, security issues, etc., return empty arrays.
Return ONLY the JSON, no other text.

Code to review:
\`\`\`${language || ''}
${code}
\`\`\``,
        },
      ],
    });

    const raw = message.content[0].text.trim();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid response format');

    const review = JSON.parse(jsonMatch[0]);
    res.json(review);
  } catch (err) {
    console.error('Review error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Code Review Dashboard running at http://localhost:${PORT}`);
});
