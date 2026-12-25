"use client";

import { motion } from "framer-motion";
import { Activity, Database, Layers, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useData } from "@/lib/DataContext";
import { navItems } from "@/components/Sidebar";

export default function StatsGrid() {
  const { financeData, ecommerceData, marketingData, hrData, healthcareData } = useData();

  const totalRows =
    financeData.length +
    ecommerceData.length +
    marketingData.length +
    hrData.length +
    healthcareData.length;

  const stats = [
    {
      label: "Console screens",
      value: String(navItems.length),
      icon: Layers,
      color: "from-emerald-500 to-teal-600",
      detail: "Sidebar routes",
    },
    {
      label: "Seeded datasets",
      value: "5",
      icon: Database,
      color: "from-cyan-500 to-blue-600",
      detail: "Finance through healthcare",
    },
    {
      label: "Generated rows",
      value: totalRows.toLocaleString(),
      icon: Activity,
      color: "from-violet-500 to-indigo-600",
      detail: "From demo generator",
    },
    {
      label: "Live LLM calls",
      value: "0",
      icon: FlaskConical,
      color: "from-amber-500 to-orange-600",
      detail: "Agent/RAG/fine-tune are simulated",
    },
  ];

  return (
    <div>
      <p className="text-xs font-medium text-[var(--muted)] uppercase tracking-wider mb-4">
        Workbench snapshot
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.35 }}
            whileHover={{ y: -3, scale: 1.01 }}
            className="group relative overflow-hidden bg-white rounded-xl shadow-[var(--shadow-md)] border border-[var(--border)] p-6 hover:shadow-[var(--shadow-lg)] hover:border-indigo-200/60 transition-all duration-250"
          >
            <div className={cn("absolute top-0 left-0 right-0 h-0.5 rounded-t-xl bg-gradient-to-r", stat.color)} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-sm", stat.color)}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-lg text-slate-500 bg-slate-100">
                  {stat.detail}
                </span>
              </div>
              <div className="text-2xl font-bold tracking-tight text-[var(--foreground)] mb-0.5">{stat.value}</div>
              <div className="text-sm font-medium text-[var(--muted)]">{stat.label}</div>
            </div>
          </motion.div>
        );
      })}
      </div>
    </div>
  );
}
