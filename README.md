<div align="center">

# ReadmeForge

**Generate or optimize a polished GitHub `README.md` in seconds, powered by Gemini.**

![Node.js](https://img.shields.io/badge/Node.js-18%2B-1f6feb?style=flat-square)
![Gemini](https://img.shields.io/badge/AI-Gemini-1f6feb?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-0-1f6feb?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-1f6feb?style=flat-square)

[Quick Start](#quick-start) · [Features](#features) · [Configuration](#configuration) · [How It Works](#how-it-works)

<!-- TODO: add a screenshot or GIF, e.g. ![ReadmeForge](docs/screenshot.png) -->

</div>

---

## Why ReadmeForge?

Writing a good README is tedious. ReadmeForge turns your project details into a clean, well-structured README, or upgrades a messy one you already have. No build step, no dependencies, and it still works without an API key.

## Features

- **Two modes:** *Generate* a new README from project details, or *Optimize* an existing one.
- **Smart keyword detection:** picks up stack hints like `React`, `Docker`, `REST API`, and `MIT` as you type. Toggle, add, or remove chips before generating.
- **Project presets:** Web App, Backend / API, CLI Tool, Library / Package.
- **Repo context box:** paste `package.json`, `requirements.txt`, or a folder tree to ground install and run commands.
- **Optimization goals:** Clarity & Structure, Developer Onboarding, or Open-Source / Portfolio Polish, with an option to preserve your custom content.
- **Before / After view:** side-by-side diff plus a "What improved" summary.
- **Live editor:** editable Markdown next to a GitHub-style preview with a Dark / Light toggle.
- **Section actions:** Regenerate, Make concise, or Expand any single section without touching the rest.
- **Badges and checklist:** auto-generated badges and a list of placeholders to fill in before publishing.
- **One-click export:** copy Markdown, download `README.md`, or copy a starter `LICENSE`.
- **Works without AI:** if no API key is set, a built-in template engine takes over.

## Quick Start

**Requirements:** [Node.js 18+](https://nodejs.org) and a free [Gemini API key](https://aistudio.google.com).

```bash
git clone <url>
cd readmeforge
cp .env.example .env
```

Open `.env` and add your key:

```env
GEMINI_API_KEY=your_key_here
```

Start the server:

```bash
npm start
```

Then open **http://localhost:3000**. The status at the top should read *Gemini ready*.

> Open the app through `localhost`, not by double-clicking `index.html`. The AI calls go through the local server.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `GEMINI_API_KEY` | none | Your Google AI Studio key. Without it the app uses the template engine. |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Any Gemini model that supports `generateContent`. |
| `PORT` | `3000` | Port for the local server. |

## How It Works

```
Browser (public/index.html)
   │  POST /api/ai  { prompt }
   ▼
Node server (server.js)  ──►  Gemini API
   │                            │
   └──────── { text } ◄─────────┘
```

- The browser builds a prompt (full generation, README optimization, or single-section refinement) and sends it to your local server.
- The server adds your API key and calls Gemini, so the key never reaches the browser.
- If the call fails, the UI falls back to the built-in template generator and keeps working.

## Project Structure

```
readmeforge/
├── public/
│   └── index.html      # UI, state, prompt builders, template engine
├── server.js           # Static server + Gemini proxy
├── package.json
└── .env.example
```

## Usage Tips

1. **Generate:** fill in the name, summary, and features, check the detected chips, then press *Generate README*.
2. **Optimize:** paste or upload a README, pick a goal, and press *Optimize README*. Use the *Before / After* tab to review changes.
3. **Refine:** use the section buttons to tweak one part at a time.
4. **Publish:** clear the items in the Missing Info checklist, then copy or download the file.

## Roadmap

- [ ] Streaming responses
- [ ] More presets (mobile app, data science)
- [ ] Multi-language README output
- [ ] Save and load projects

## Contributing

Contributions are welcome. Fork the repo, create a branch, and open a pull request.

```bash
git checkout -b feature/my-change
git commit -m "Add my change"
git push origin feature/my-change
```

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.
