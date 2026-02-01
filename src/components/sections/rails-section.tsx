"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Building2, 
  Coins,
  Zap,
  ArrowRight,
  Globe,
  Shield,
  Clock
} from "lucide-react";

const rails = [
  {
    id: "fiat",
    icon: Building2,
    title: "Fiat Rail",
    badge: "Primary",
    description: "Traditional banking and payment processor integrations used for off-chain settlement. This is the default rail for MVP.",
    features: ["Bank transfers", "Card payments", "Local payment methods", "Enterprise APIs"],
    color: "from-blue-500 to-indigo-600",
    status: "Live"
  },
  {
    id: "near",
    icon: Coins,
    title: "NEAR On-Chain Rail",
    badge: "Web3",
    description: "Execution via NEAR Protocol Intents for programmable, on-chain settlement with sub-second finality.",
    features: ["Intent-based execution", "Low gas fees", "Account abstraction", "Cross-shard scaling"],
    color: "from-emerald-500 to-teal-500",
    status: "Live"
  },
  {
    id: "chainlink",
    icon: Zap,
    title: "Automation & Trigger Layer",
    badge: "Conditions",
    description: "Conditional execution powered by Chainlink Runtime Environment. Trigger payments based on any on-chain or off-chain condition.",
    features: ["Event-driven triggers", "Price feed oracles", "Cross-chain data", "Verifiable randomness"],
    color: "from-amber-500 to-orange-500",
    status: "Live"
  }
];

const trustSignals = [
  { icon: Globe, label: "Multi-region", value: "Global reach" },
  { icon: Shield, label: "Security", value: "Enterprise-grade" },
  { icon: Clock, label: "Settlement", value: "Real-time" }
];

export function RailsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="rails" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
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
            Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Supported Rails<span className="text-primary">.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your execution path. Fiat, crypto, or hybrid — all through a unified intent interface.
          </p>
        </motion.div>

        {/* Rails cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {rails.map((rail, i) => {
            const Icon = rail.icon;
            return (
              <motion.div
                key={rail.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border bg-background p-8",
                  "hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500",
                  "hover:-translate-y-1"
                )}
              >
                {/* Gradient accent */}
                <div className={cn(
                  "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r",
                  rail.color
                )} />

                {/* Status badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={cn(
                    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold",
                    "bg-primary/10 text-primary"
                  )}>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    {rail.status}
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                    {rail.badge}
                  </span>
                </div>

                {/* Icon */}
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-6",
                  "bg-gradient-to-br",
                  rail.color
                )}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{rail.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {rail.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {rail.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <ArrowRight className="w-3 h-3 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Hover effect */}
                <div className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  "bg-gradient-to-br from-primary/[0.02] to-transparent pointer-events-none"
                )} />
              </motion.div>
            );
          })}
        </div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {trustSignals.map((signal, i) => {
            const Icon = signal.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{signal.label}</p>
                  <p className="font-semibold text-sm">{signal.value}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-sm text-muted-foreground">
            More rails coming soon.{" "}
            <a href="#" className="text-primary font-medium hover:underline">
              Request an integration →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
