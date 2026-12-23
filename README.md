# LangChain Enterprise AI Workbench

A browser workbench for GenAI and MLOps evaluation: experiment tracking and A/B testing statistics run in the page so you can compare model and prompt variants without a backend. Next.js stores experiment state in the browser; the A/B helper records events and computes means and p-values. The agent, RAG, and fine-tuning screens are simulated: they do not call a model. [docs/WHAT_IS_REAL.md](docs/WHAT_IS_REAL.md) maps every module to real or simulated.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**Live:** [GitHub Pages](https://cdtalley.github.io/LangChain_Enterprise_Dashboard/)

---

## What is implemented

### Experimentation core (real, in `lib/`)
- A/B testing engine: t-test, chi-square and Mann-Whitney U with p-values computed from the data, plus a power and sample-size calculator (`ab-testing.ts`)
- Experiment tracking with parameter and metric history, start and end times (`experiment-tracking.ts`)
- Seeded synthetic data generator (Box-Muller, log-normal, Poisson, correlated features): same seed, same output (`demo-data-generator.ts`)
- localStorage persistence with cross-tab sync

### Python model registry (real)
- `model_registry.py` with SQLite store `model_registry.db`: register, load, list, and promote models across development, staging, production, and archived stages. Used by the Streamlit app and training scripts.

### Interface prototypes (simulated responses)
- **Multi-agent console:** routing and delegation views for Researcher, Coder and Analyst agents
- **RAG console:** hybrid search (semantic plus BM25) and metadata-filter views
- **Local LLM and fine-tuning screens:** LoRA, QLoRA and PEFT workflow views
- **Next.js Registry page (`/registry`):** seeded model rows for layout; not wired to `model_registry.py`

Wiring the Next.js prototypes to a live backend (LLM calls, embeddings plus a vector store, GPU training, or the Python registry API) is the next layer; the list of what that requires is in `docs/WHAT_IS_REAL.md`.

### Analytics
- Recharts dashboards, data profiling and time series views

---

## Stack

- **Frontend**: Next.js 14 (App Router), TypeScript 5.3, React 18.3, Tailwind, Framer Motion, Recharts
- **Data**: Client-side generation, localStorage persistence, cross-tab sync
- **No backend required** for core demo features

---

## Quick Start

**Prerequisites:** Node.js 18+, npm or yarn

```bash
git clone https://github.com/cdtalley/LangChain_Enterprise_Dashboard.git
cd LangChain_Enterprise_Dashboard
npm ci
npm test
npm run dev
```

App: `http://localhost:3000`

**Build:** `npm run build` then `npm start`

---

## Docs

- **Features**: Multi-agent (`/multi-agent`), RAG (`/rag`), A/B testing (`/ab-testing`), Experiments (`/experiments`), Registry (`/registry`)
- **What’s real vs simulated**: [docs/WHAT_IS_REAL.md](docs/WHAT_IS_REAL.md)
- **Full index**: [docs/README.md](docs/README.md)

---

## Where it fits

A reference front end for the operator layer of a GenAI platform, and a working client-side experimentation engine for A/B tests on model and prompt variants.

---

## Project Structure

```
├── app/                 # Next.js app
├── components/          # React + page components
├── lib/                 # ab-testing, experiment-tracking, demo-data-generator, persistence
└── public/              # Static assets (optional)
```

---

## License

MIT — see LICENSE.

---

## Author

**Drake Talley**
