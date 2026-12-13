# Architecture Diagram

**Visual representation of how everything connects**

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                           │
│                    (Next.js Frontend - Port 3000)                │
│                                                                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐ │
│  │  Welcome   │  │ A/B Test   │  │Experiment  │  │  RAG     │ │
│  │   Page     │  │   Page     │  │  Tracking  │  │  Page    │ │
│  └────────────┘  └────────────┘  └────────────┘  └──────────┘ │
│        │               │               │               │         │
│        └───────────────┴───────────────┴───────────────┘         │
│                            │                                      │
│                    ┌───────▼───────┐                            │
│                    │  DataContext  │                            │
│                    │  (React)     │                            │
│                    └───────┬───────┘                            │
│                            │                                      │
│        ┌───────────────────┼───────────────────┐                │
│        │                   │                   │                │
│  ┌─────▼─────┐    ┌────────▼────────┐  ┌──────▼──────┐        │
│  │ ab-testing│    │ experiment-     │  │ demo-data-  │        │
│  │   .ts     │    │ tracking.ts     │  │ generator.ts│        │
│  └─────┬─────┘    └────────┬────────┘  └──────┬──────┘        │
│        │                   │                   │                │
│        └───────────────────┼───────────────────┘                │
│                            │                                      │
│                    ┌───────▼───────┐                            │
│                    │ persistence.ts│                            │
│                    │ (localStorage)│                            │
│                    └───────────────┘                            │
└─────────────────────────────────────────────────────────────────┘
                              
                    (Logic Ported From)
                              
┌─────────────────────────────────────────────────────────────────┐
│                      PYTHON BACKEND MODULES                      │
│                    (Original Streamlit App)                     │
│                                                                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐ │
│  │ ab_testing │  │ experiment │  │ demo_data  │  │ agents   │ │
│  │    .py     │  │_tracking.py│  │_generator  │  │   .py    │ │
│  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘  └────┬─────┘ │
│        │               │               │               │         │
│        └───────────────┼───────────────┴───────────────┘         │
│                        │                                          │
│                ┌───────▼───────┐                                 │
│                │  config.py    │                                 │
│                │ (Central Config)│                                │
│                └───────┬───────┘                                 │
│                        │                                          │
│        ┌───────────────┼───────────────┐                        │
│        │               │               │                        │
│  ┌─────▼─────┐  ┌──────▼──────┐  ┌────▼──────┐                │
│  │ database/ │  │ advanced_rag│  │ model_    │                │
│  │ models.py │  │    .py      │  │registry.py│                │
│  └───────────┘  └─────────────┘  └───────────┘                │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow: A/B Testing Example

```
User Creates Experiment
        │
        ▼
┌───────────────────┐
│ ABTestingPage.tsx │  (UI Component)
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ lib/ab-testing.ts │  (Business Logic)
│                   │
│ - createExperiment│
│ - startExperiment │
│ - recordEvent     │
│ - analyzeResults  │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ persistence.ts    │  (Storage Layer)
│                   │
│ - save()          │
│ - load()          │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ localStorage      │  (Browser Storage)
└───────────────────┘
          │
          ▼
┌───────────────────┐
│ DataContext       │  (Global State)
│ - experiments[]   │
│ - refresh()       │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ All Components    │  (Reactive Updates)
│ (Auto-refresh)    │
└───────────────────┘
```

---

## Module Dependencies

```
┌─────────────────────────────────────────────────────────────┐
│                    config.py                              │
│              (Central Configuration)                        │
└────────────┬───────────────────────────────────────────────┘
             │
    ┌────────┼────────┬──────────┬──────────┬──────────┐
    │        │        │          │          │          │
    ▼        ▼        ▼          ▼          ▼          ▼
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│agents│ │  rag │ │  ab  │ │ exp  │ │model │ │monitor│
│  .py │ │  .py │ │test  │ │track │ │reg   │ │  .py │
└──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘ └──┬───┘
   │        │        │        │        │        │
   │        │        └────────┼────────┘        │
   │        │                 │                 │
   │        │        ┌────────▼────────┐        │
   │        │        │ database/       │        │
   │        │        │ models.py      │        │
   │        │        └─────────────────┘        │
   │        │                                   │
   └────────┼───────────────────────────────────┘
            │
     ┌──────▼──────┐
     │ demo_data   │
     │_generator.py│
     └─────────────┘
```

---

## Frontend Component Hierarchy

```
app/page.tsx (Main Router)
    │
    ├── Sidebar.tsx
    │   └── Navigation Items
    │
    └── ActiveComponent (Dynamic)
        │
        ├── WelcomePage.tsx
        │   ├── HeroSection.tsx
        │   ├── StatsGrid.tsx
        │   ├── FeatureCards.tsx
        │   └── EnterpriseDemo.tsx
        │
        ├── ABTestingPage.tsx
        │   ├── ExperimentForm
        │   ├── SampleSizeCalculator
        │   └── ExperimentList
        │
        ├── ExperimentsPage.tsx
        │   ├── RunForm
        │   ├── RunList
        │   └── MetricsChart
        │
        └── ... (15 more pages)
            │
            └── Shared Components
                ├── DataTable.tsx
                ├── MetricCard.tsx
                └── Tour.tsx
```

---

## State Management Flow

```
┌─────────────────────────────────────────────────────────┐
│              User Action (e.g., Create A/B Test)       │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         Component (ABTestingPage.tsx)                    │
│  - Handles user input                                   │
│  - Calls business logic                                 │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         Business Logic (lib/ab-testing.ts)              │
│  - Validates input                                      │
│  - Performs calculations                                │
│  - Updates internal state                               │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         Persistence Layer (lib/persistence.ts)          │
│  - Serializes data                                      │
│  - Saves to localStorage                                │
│  - Handles errors                                      │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         Global State (DataContext)                      │
│  - Updates context state                                │
│  - Triggers re-renders                                  │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         All Components (Reactive Updates)               │
│  - Automatically refresh                                │
│  - Show updated data                                    │
└─────────────────────────────────────────────────────────┘
```

---

## Technology Stack Visualization

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND LAYER                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │ Next.js  │  │ React    │  │TypeScript│  │ Tailwind│ │
│  │  14.2    │  │  18.3    │  │   5.3    │  │   CSS   │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ Recharts │  │  Framer  │  │  Lucide  │              │
│  │   2.12   │  │  Motion  │  │  React   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                           │
└─────────────────────────────────────────────────────────┘
                          
┌─────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ ab-      │  │experiment│  │  demo-   │              │
│  │testing.ts│  │tracking  │  │  data-   │              │
│  │          │  │  .ts     │  │generator │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                           │
└─────────────────────────────────────────────────────────┘
                          
┌─────────────────────────────────────────────────────────┐
│                    STORAGE LAYER                         │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────┐  ┌──────────┐                            │
│  │localStorage│ │persistence│                          │
│  │  (Browser) │ │   .ts     │                          │
│  └──────────┘  └──────────┘                            │
│                                                           │
└─────────────────────────────────────────────────────────┘
                          
┌─────────────────────────────────────────────────────────┐
│                    BACKEND REFERENCE                     │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ Python   │  │ LangChain│  │ SQLAlchemy│             │
│  │   3.11+  │  │          │  │           │             │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │  scipy   │  │  pandas  │  │  numpy   │              │
│  │ (stats)  │  │          │  │          │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## Key Architectural Patterns

```
┌─────────────────────────────────────────────────────────┐
│              SEPARATION OF CONCERNS                       │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  UI Layer (Components)                                    │
│  ├── No business logic                                   │
│  ├── Only handles user interaction                       │
│  └── Delegates to business logic                        │
│                                                           │
│  Business Logic Layer (lib/*.ts)                         │
│  ├── Pure functions                                      │
│  ├── No UI dependencies                                  │
│  └── Testable independently                              │
│                                                           │
│  State Layer (Context)                                    │
│  ├── Manages global state                                │
│  ├── Provides data to components                         │
│  └── No business logic                                   │
│                                                           │
│  Persistence Layer (persistence.ts)                      │
│  ├── Abstracts storage                                   │
│  ├── Handles serialization                               │
│  └── No business logic                                   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## Porting Strategy: Python  TypeScript

```
Python Module              TypeScript Port
─────────────────         ──────────────────

ab_testing.py            lib/ab-testing.ts
├── ExperimentConfig      ├── ExperimentConfig (interface)
├── ABTestingFramework    ├── ABTestingFramework (class)
├── Statistical tests     ├── Statistical tests (functions)
└── Database storage     └── localStorage (via persistence.ts)

experiment_tracking.py   lib/experiment-tracking.ts
├── ExperimentTracking    ├── ExperimentTracker (class)
├── Run management        ├── Run management (methods)
└── Database storage     └── localStorage (via persistence.ts)

demo_data_generator.py   lib/demo-data-generator.ts
├── DemoDataGenerator    ├── DemoDataGenerator (class)
├── Industry datasets    ├── Industry datasets (methods)
└── Distribution logic   └── Distribution logic (same algorithms)
```

**Key Changes**:
- Python classes  TypeScript classes
- SQLAlchemy  localStorage
- Python types  TypeScript interfaces
- Same algorithms, different syntax

---

## Data Generation Flow

```
DemoDataGenerator.generateFinanceData()
        │
        ├── Generate Transactions
        │   ├── Normal distribution (amounts)
        │   ├── Poisson distribution (counts)
        │   └── Correlated features (income  spending)
        │
        ├── Generate Customers
        │   ├── Categorical (regions, categories)
        │   └── Correlated with transactions
        │
        └── Generate Time Series
            ├── Trends
            ├── Seasonality
            └── Random noise

        │
        ▼
┌───────────────────┐
│ Finance Dataset   │
│ (Array of Objects)│
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ DataContext       │
│ - financeData     │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ Components        │
│ - Charts          │
│ - Tables          │
│ - Analytics       │
└───────────────────┘
```

---

Use these diagrams to visualize the architecture when explaining.
