"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react";

const problems = [
  {
    title: "Payments are rail-specific and fragmented",
    description: "Different systems, different APIs, different rules. Integration complexity multiplies with each new payment method.",
  },
  {
    title: "AI agents cannot natively execute payments",
    description: "Current payment infrastructure wasn't built for autonomous agents. There's no safe way for AI to move money.",
  },
  {
    title: "Conditional payments require complex setup",
    description: "\"Pay when X happens\" logic requires custom development, webhooks, and constant maintenance.",
  },
  {
    title: "Developers can't easily gate services",
    description: "Monetizing APIs and services with automated payments is unnecessarily complicated.",
  },
];

const solution = {
  flow: ["Intent", "Validation", "Deterministic Execution", "Verifiable Settlement"],
  outcome: "\"Pay X to Y when Z happens\" — executed securely, every time.",
};

export function ProblemSolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            The Problem
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Payments Infrastructure<br />
            <span className="text-muted-foreground">Wasn&apos;t Built for Agents</span>
          </h2>
        </motion.div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "group p-6 rounded-2xl border bg-background/50 backdrop-blur-sm",
                "hover:border-destructive/30 hover:bg-destructive/5 transition-all duration-300"
              )}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm">{problem.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative"
        >
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              The Solution
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">
              FlowPayOS<span className="text-primary">.</span>
            </h2>
          </div>

          {/* Solution flow visualization */}
          <div className="max-w-4xl mx-auto">
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 p-8 rounded-3xl bg-gradient-to-br from-primary/5 via-background to-cyan-500/5 border">
              {/* Flow steps */}
              {solution.flow.map((step, i) => (
                <React.Fragment key={step}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.7 + i * 0.15 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-medium text-sm">{step}</span>
                  </motion.div>
                  {i < solution.flow.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.8 + i * 0.15 }}
                      className="hidden md:block"
                    >
                      <ArrowRight className="w-6 h-6 text-primary/40" />
                    </motion.div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Outcome statement */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-center text-xl md:text-2xl font-medium mt-8 text-muted-foreground"
            >
              {solution.outcome}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
