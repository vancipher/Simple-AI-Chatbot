# Simple AI Chatbot

**A minimal local chat web app powered by [Ollama](https://ollama.com) and the Phi model — private, free, runs entirely on your machine.**

Built by [Van De Cipher](https://github.com/vancipher)

---

## What is this?

A lightweight chatbot with a clean white UI. No API keys, no cloud — your messages go to a **local Ollama instance** running the **Phi** model (or any model you configure).

```
Browser  →  Express server  →  Ollama (localhost:11434)  →  Phi model
```

Perfect for learning how LLM chat apps work without the complexity of frameworks.

---

## Features

- Simple, responsive chat interface
- Conversation history sent with each request
- Configurable Ollama model and endpoint via environment variables
- Single dependency: Express
- Works offline (once Ollama is running)

---

## Prerequisites

1. **[Node.js](https://nodejs.org)** 18+
2. **[Ollama](https://ollama.com)** installed and running
3. Phi model pulled:

```bash
ollama pull phi
```

---

## Quick start

```bash
git clone https://github.com/vancipher/Simple-AI-Chatbot.git
cd Simple-AI-Chatbot
npm install
npm start
```

Open **http://localhost:3000**

---

## Configuration

Copy `.env.example` to `.env` (optional — defaults work for local Ollama):

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Web server port |
| `OLLAMA_URL` | `http://127.0.0.1:11434/api/chat` | Ollama chat API endpoint |
| `OLLAMA_MODEL` | `phi` | Model name (e.g. `llama3`, `mistral`, `phi3`) |

### Use a different model

```bash
ollama pull llama3
OLLAMA_MODEL=llama3 npm start
```

---

## Project structure

```
Simple-AI-Chatbot/
├── server.js          # Express API — proxies chat to Ollama
├── public/
│   ├── index.html     # Chat UI
│   ├── app.js         # Frontend logic
│   └── styles.css     # Minimal styling
├── package.json
├── .env.example
└── README.md
```

---

## API

### `POST /api/chat`

```json
{
  "messages": [
    { "role": "user", "content": "Hello" }
  ]
}
```

**Response:**

```json
{
  "content": "Hi! How can I help you?"
}
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `Ollama error` / connection refused | Start Ollama: `ollama serve` (or launch the Ollama app) |
| Model not found | Run `ollama pull phi` (or your chosen model) |
| Port in use | Set `PORT=3001 npm start` |

---

## License

MIT — use freely for learning and personal projects.
