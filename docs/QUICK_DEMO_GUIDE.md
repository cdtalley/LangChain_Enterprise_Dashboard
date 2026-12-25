# Quick Demo Guide

## First impression

When you boot the app (`npm run dev` → `http://localhost:3000`):

1. **Welcome page** with:
   - Hero describing the client-side workbench
   - Snapshot counts (screens, datasets, generated rows, live LLM calls = 0)
   - Feature cards labeled real vs simulated
   - Executive summary over seeded datasets

2. **Sidebar** with:
   - Client-side / no live LLM status
   - Feature navigation across 18 screens

### Top 5 features to demo (in order)

#### 1. Welcome tab
- **Show**: Hero, snapshot stats, feature cards
- **Say**: "Browser workbench: real A/B stats and experiment tracking; agent/RAG/fine-tune screens are simulated."

#### 2. A/B Testing
- **Show**: Create an experiment, run analysis, inspect p-values
- **Say**: "A/B helper records events and computes t-test / chi-square / Mann-Whitney p-values in the page."

#### 3. Experiment Tracking
- **Show**: Create a run, log parameters and metrics, reload to show persistence
- **Say**: "Runs persist in localStorage with parameter and metric history."

#### 4. Multi-Agent System
- **Show**: Query routing UI for Researcher, Coder, Analyst
- **Say**: "Layout and routing views only: agent text is simulated; no live LLM."

#### 5. Advanced RAG
- **Show**: Query UI and hybrid-search layout
- **Say**: "RAG console is a prototype; results are simulated without embeddings or a vector store."

### Key talking points

**What is real**
- A/B statistics, experiment tracking, seeded data generator, localStorage persistence (see [WHAT_IS_REAL.md](WHAT_IS_REAL.md)).

**What is simulated**
- Multi-agent replies, RAG search results, fine-tuning / local LLM progress.

**Architecture**
- Next.js 14 front end; optional Python/Streamlit modules remain in the repo for a separate path.

### Demo flow (5 minutes)

1. **Start** (30 sec): Welcome page, real vs simulated framing
2. **A/B Testing** (1.5 min): Create experiment, show statistical analysis
3. **Experiments** (1 min): Create a run, show persistence after reload
4. **Multi-Agent or RAG** (1.5 min): Show UI and state clearly that outputs are simulated
5. **Wrap-up** (30 sec): Point to `docs/WHAT_IS_REAL.md`

### Facts to mention (no invented SLAs)

- 18 console screens in the sidebar
- 5 seeded datasets (finance, ecommerce, marketing, HR, healthcare)
- ~11K generated rows on load
- 0 live LLM calls in this front end
- MIT license

### Closing

*"Client-side experimentation engine plus operator UI prototypes: honest about what runs in the browser versus what still needs a backend."*

---

## Quick start commands

```bash
npm ci
npm test
npm run dev
# App: http://localhost:3000
```

Streamlit path (separate from the Next.js demo):

```bash
python boot_app_enhanced.py
# or: python start_app.py
# typically http://localhost:8501
```

---

## Notes

- Prefer [WHAT_IS_REAL.md](WHAT_IS_REAL.md) when a reviewer asks what is implemented
- Emphasize working statistics and persistence, not production SLAs
