# LangChain Enterprise AI Workbench

## In plain language

This is a browser workbench for experiment tracking, a model registry, and A/B statistics. Those calculations run in the page. The agent, RAG, and fine-tuning screens are simulated: they do not call a model. The map of what is real is in [docs/WHAT_IS_REAL.md](docs/WHAT_IS_REAL.md).

Who it is for: reviewers looking at Drake Talley's front-end work on evaluation screens.

How it works:

1. Next.js stores experiment state in the browser.
2. The A/B helper records events and computes a mean and a p-value.
3. Simulated agent and RAG screens show layout only.

Quickstart from a clean clone:

```bash
npm ci
npm test
npm run dev
```

Open `http://localhost:3000`. Limits: no live LLM, and figures on the simulated screens are not measurements.


Front-end workbench for GenAI and MLOps workflows (Next.js 14, TypeScript). The experimentation core is real: A/B testing statistics, experiment tracking, a model registry and persistence all run client-side. The agent, RAG and fine-tuning screens are interface prototypes over simulated responses. [docs/WHAT_IS_REAL.md](docs/WHAT_IS_REAL.md) maps every module to real or simulated.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**Live:** [GitHub Pages](https://cdtalley.github.io/LangChain_Enterprise_Dashboard/)

---

## What is implemented

### Experimentation core (real, in `lib/`)
- A/B testing engine: t-test, chi-square and Mann-Whitney U with p-values computed from the data, plus a power and sample-size calculator (`ab-testing.ts`)
- Experiment tracking with parameter and metric history, start and end times (`experiment-tracking.ts`)
- Model registry with versioning and lifecycle states
- Seeded synthetic data generator (Box-Muller, log-normal, Poisson, correlated features): same seed, same output (`demo-data-generator.ts`)
- localStorage persistence with cross-tab sync

### Interface prototypes (simulated responses)
- **Multi-agent console:** routing and delegation views for Researcher, Coder and Analyst agents
- **RAG console:** hybrid search (semantic plus BM25) and metadata-filter views
- **Local LLM and fine-tuning screens:** LoRA, QLoRA and PEFT workflow views

Wiring these to a live backend (LLM calls, embeddings plus a vector store, GPU training) is the next layer; the list of what that requires is in `docs/WHAT_IS_REAL.md`.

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
npm install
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
└── public/
```

---

## License

MIT — see LICENSE.

---

## Author

**Drake Talley**
