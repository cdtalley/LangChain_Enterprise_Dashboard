"use client";

import { motion } from "framer-motion";
import { Bot, Database, BarChart3, Zap, TestTube, FileText, Eye, GraduationCap, Shield, Cpu, Network, Layers } from "lucide-react";

const features = [
  {
    icon: TestTube,
    title: "A/B Testing Framework",
    description: "t-test, chi-square, and Mann-Whitney U with p-values from the data, plus sample-size and power helpers.",
    gradient: "from-pink-500 to-rose-500",
    badge: "Real",
  },
  {
    icon: FileText,
    title: "Experiment Tracking",
    description: "Create and update runs with parameter logging, metric history, and start/end times persisted in localStorage.",
    gradient: "from-teal-500 to-blue-500",
    badge: "Real",
  },
  {
    icon: BarChart3,
    title: "Model Registry UI",
    description: "Next.js page shows seeded model rows. Python model_registry.py handles real versioning and lifecycle stages; this page is not wired to it.",
    gradient: "from-indigo-500 to-purple-500",
    badge: "UI + Python",
  },
  {
    icon: Bot,
    title: "Multi-Agent Console",
    description: "Routing and delegation layouts for Researcher, Coder, and Analyst roles. Agent replies are simulated.",
    gradient: "from-purple-500 to-pink-500",
    badge: "Simulated",
  },
  {
    icon: Database,
    title: "RAG Console",
    description: "Hybrid search and metadata-filter views. Semantic results are simulated; no embeddings or vector store.",
    gradient: "from-blue-500 to-cyan-500",
    badge: "Simulated",
  },
  {
    icon: GraduationCap,
    title: "LLM Fine-Tuning Screens",
    description: "LoRA, QLoRA, and PEFT workflow views. Training progress and inference do not run a model.",
    gradient: "from-orange-500 to-red-500",
    badge: "Simulated",
  },
  {
    icon: Cpu,
    title: "Local LLM Screens",
    description: "UI for selecting local/cloud model paths. No local inference runtime is wired in this front end.",
    gradient: "from-green-500 to-emerald-500",
    badge: "Simulated",
  },
  {
    icon: Eye,
    title: "Model Monitoring Views",
    description: "Charts and rates derived from seeded demo data, plus illustrative time-series layouts for drift/latency.",
    gradient: "from-yellow-500 to-orange-500",
    badge: "Demo data",
  },
  {
    icon: Zap,
    title: "Analytics Dashboards",
    description: "Recharts views over client-generated finance, ecommerce, marketing, HR, and healthcare datasets.",
    gradient: "from-amber-500 to-yellow-500",
    badge: "Real data gen",
  },
  {
    icon: Shield,
    title: "Client-side Persistence",
    description: "localStorage save/load with keys for experiments and runs. Survives reload; no shared multi-user DB.",
    gradient: "from-slate-500 to-gray-600",
    badge: "Real",
  },
  {
    icon: Network,
    title: "Modular Front End",
    description: "Next.js App Router pages and shared components. Docker files exist for the Python Streamlit path.",
    gradient: "from-violet-500 to-purple-500",
    badge: "Architecture",
  },
  {
    icon: Layers,
    title: "MLOps Operator Layer",
    description: "Sidebar coverage from datasets through experiments and registry: evaluation UI without a live training cluster.",
    gradient: "from-cyan-500 to-blue-500",
    badge: "Workbench",
  },
];

export default function FeatureCards() {
  return (
    <div className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          What you can explore
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Real experimentation math and persistence in the browser; agent, RAG, and fine-tuning screens are simulated
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-xl`}></div>
              
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-2.5 py-1 text-xs font-semibold text-gray-700 bg-gray-100 rounded-md">
                    {feature.badge}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
