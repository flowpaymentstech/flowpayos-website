"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  MessageSquare, 
  Shield, 
  GitBranch, 
  Zap, 
  Database,
  ArrowDown,
  ChevronRight
} from "lucide-react";

const flowSteps = [
  {
    id: "intent",
    icon: MessageSquare,
    title: "Intent Layer",
    subtitle: "Natural Language Processing",
    description: "LLM parses user/agent instruction into a structured payment JSON object. Say it how you mean it.",
    color: "from-violet-500 to-purple-600",
    details: [
      "Natural language understanding",
      "Multi-language support",
      "Context-aware parsing",
      "Agent-to-agent communication"
    ]
  },
  {
    id: "validation",
    icon: Shield,
    title: "Intent Engine",
    subtitle: "Validation & Compliance",
    description: "Validates amount, identity, compliance, and risk rules before any money moves.",
    color: "from-blue-500 to-cyan-500",
    details: [
      "KYC verification",
      "Balance validation",
      "Risk scoring",
      "Compliance checks"
    ]
  },
  {
    id: "orchestration",
    icon: GitBranch,
    title: "Orchestration Core",
    subtitle: "Smart Routing",
    description: "Creates execution plan and selects the optimal rail adapter for your transaction.",
    color: "from-emerald-500 to-green-500",
    details: [
      "Multi-rail routing",
      "Cost optimization",
      "Failover handling",
      "Real-time decisions"
    ]
  },
  {
    id: "automation",
    icon: Zap,
    title: "Automation Layer",
    subtitle: "Conditional Execution",
    description: "Chainlink triggers execute conditional intents based on predefined on-chain or off-chain conditions.",
    color: "from-amber-500 to-orange-500",
    details: [
      "Event-driven triggers",
      "Schedule-based execution",
      "Cross-chain conditions",
      "Automated workflows"
    ]
  },
  {
    id: "ledger",
    icon: Database,
    title: "Internal Ledger",
    subtitle: "Single Source of Truth",
    description: "Double-entry accounting where all rails reconcile. Web3 is an adapter, not the foundation.",
    color: "from-rose-500 to-pink-500",
    details: [
      "Double-entry accounting",
      "Real-time reconciliation",
      "Audit trail",
      "Multi-currency support"
    ]
  }
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState("intent");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const activeStepData = flowSteps.find(s => s.id === activeStep);
  const activeIndex = flowSteps.findIndex(s => s.id === activeStep);

  return (
    <section ref={ref} id="how-it-works" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            How a Flow<span className="text-primary">.</span> Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every complete payment run is called a Flow. Watch how intent becomes execution.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Left: Flow visualization */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Progress line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            <motion.div
              className="absolute left-6 top-0 w-0.5 bg-primary"
              initial={{ height: 0 }}
              animate={{ height: `${(activeIndex / (flowSteps.length - 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
            />

            {/* Steps */}
            <div className="space-y-4">
              {flowSteps.map((step, i) => {
                const Icon = step.icon;
                const isActive = step.id === activeStep;
                const isPast = i <= activeIndex;

                return (
                  <motion.button
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    onClick={() => setActiveStep(step.id)}
                    className={cn(
                      "relative w-full text-left pl-16 pr-6 py-4 rounded-2xl transition-all duration-300",
                      isActive 
                        ? "bg-primary/5 border border-primary/20" 
                        : "hover:bg-muted/50"
                    )}
                  >
                    {/* Icon node */}
                    <div
                      className={cn(
                        "absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                        isPast 
                          ? `bg-gradient-to-br ${step.color} text-white shadow-lg` 
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className={cn(
                          "font-semibold transition-colors",
                          isActive ? "text-foreground" : "text-muted-foreground"
                        )}>
                          {step.title}
                        </h3>
                        {isActive && (
                          <ChevronRight className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{step.subtitle}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Active step details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:sticky lg:top-8"
          >
            <AnimatePresence mode="wait">
              {activeStepData && (
                <motion.div
                  key={activeStepData.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "p-8 rounded-3xl border bg-gradient-to-br from-background to-muted/30"
                  )}
                >
                  {/* Header */}
                  <div className={cn(
                    "inline-flex items-center gap-3 px-4 py-2 rounded-full mb-6",
                    `bg-gradient-to-r ${activeStepData.color} text-white`
                  )}>
                    {React.createElement(activeStepData.icon, { className: "w-5 h-5" })}
                    <span className="font-semibold">{activeStepData.title}</span>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-muted-foreground mb-8">
                    {activeStepData.description}
                  </p>

                  {/* Features list */}
                  <div className="grid grid-cols-2 gap-4">
                    {activeStepData.details.map((detail, i) => (
                      <motion.div
                        key={detail}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          `bg-gradient-to-r ${activeStepData.color}`
                        )} />
                        <span className="text-sm text-foreground">{detail}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Step indicator */}
                  <div className="mt-8 pt-6 border-t border-border/50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Step {activeIndex + 1} of {flowSteps.length}</span>
                      <div className="flex gap-1">
                        {flowSteps.map((_, i) => (
                          <div
                            key={i}
                            className={cn(
                              "w-2 h-2 rounded-full transition-colors",
                              i <= activeIndex ? "bg-primary" : "bg-muted"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center text-muted-foreground mt-12 text-sm"
        >
          <span className="font-semibold text-foreground">Web3 is an adapter, not the foundation.</span>
          {" "}Your core ledger remains sovereign.
        </motion.p>
      </div>
    </section>
  );
}
