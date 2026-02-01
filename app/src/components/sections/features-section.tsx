"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Sparkles,
  Lock,
  Gauge,
  Layers,
  RefreshCw,
  Code
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Natural Language Payments",
    description: "Express payment intent in plain English. Our LLM layer understands context and converts to structured execution.",
    className: "md:col-span-2 md:row-span-2",
    highlight: true,
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent"
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Multi-layer validation, KYC verification, and risk scoring on every transaction.",
    className: "md:col-span-1",
    gradient: "from-blue-500/10 to-transparent"
  },
  {
    icon: Gauge,
    title: "Real-time Settlement",
    description: "Sub-second finality on supported rails with instant reconciliation.",
    className: "md:col-span-1",
    gradient: "from-emerald-500/10 to-transparent"
  },
  {
    icon: Layers,
    title: "Multi-Rail Architecture",
    description: "Seamlessly route between fiat, crypto, and hybrid paths based on cost and speed.",
    className: "md:col-span-1",
    gradient: "from-amber-500/10 to-transparent"
  },
  {
    icon: RefreshCw,
    title: "Conditional Triggers",
    description: "Execute payments when conditions are met — price movements, time-based, or custom events.",
    className: "md:col-span-1",
    gradient: "from-rose-500/10 to-transparent"
  },
  {
    icon: Code,
    title: "Developer First",
    description: "Clean APIs, comprehensive SDKs, and embeddable components for any platform.",
    className: "md:col-span-2",
    gradient: "from-cyan-500/10 to-transparent"
  }
];

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="features" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Built for the Future<span className="text-primary">.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build agentic payment experiences — from intent parsing to verified settlement.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border bg-background p-6",
                  "hover:shadow-xl hover:border-primary/20 transition-all duration-500",
                  feature.className
                )}
              >
                {/* Background gradient */}
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  feature.gradient
                )} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center mb-4",
                    "bg-primary/10 text-primary",
                    "group-hover:scale-110 transition-transform duration-300"
                  )}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Content */}
                  <h3 className={cn(
                    "font-bold mb-2",
                    feature.highlight ? "text-2xl" : "text-lg"
                  )}>
                    {feature.title}
                  </h3>
                  <p className={cn(
                    "text-muted-foreground",
                    feature.highlight ? "text-base" : "text-sm"
                  )}>
                    {feature.description}
                  </p>

                  {/* Highlight feature extras */}
                  {feature.highlight && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {["English", "Spanish", "French", "More..."].map((lang, j) => (
                        <span
                          key={j}
                          className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Shine effect on hover */}
                <div className={cn(
                  "absolute top-0 left-[-150%] h-full w-[50%]",
                  "bg-gradient-to-r from-transparent via-white/10 to-transparent",
                  "skew-x-[-25deg]",
                  "transition-all duration-700 ease-in-out",
                  "group-hover:left-[125%]"
                )} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
