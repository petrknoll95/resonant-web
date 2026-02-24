"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlobalPattern } from "@/components/global-pattern";
import { ArrowRightIcon } from "@phosphor-icons/react";
import Link from "next/link";

const DURATION = 5000; // 5 seconds per item

const features = [
  {
    title: "Visibility",
    description:
      "See every agent interaction as it happens. Know when something is drifting before it becomes a problem.",
    pattern: { m: 4, n: 5, color: "#7B8FA3", backgroundColor: "#1a1a2e" },
  },
  {
    title: "Training",
    description:
      "Feed new data, new policies, new edge cases back into your agents without a re-deployment cycle.",
    pattern: { m: 3, n: 7, color: "#C4B87B", backgroundColor: "#2a2818" },
  },
  {
    title: "Behavior",
    description:
      "Set guardrails. Define escalation paths. Control what your agents can and cannot do, in plain language.",
    pattern: { m: 5, n: 6, color: "#8FA3B0", backgroundColor: "#1a2530" },
  },
  {
    title: "Governance",
    description:
      "Audit logs, role-based access, and compliance reporting. Everything you need to show your board you are running this responsibly.",
    pattern: { m: 2, n: 5, color: "#C4847B", backgroundColor: "#2e1a1a" },
  },
];

function FeatureItem({
  feature,
  isActive,
  onClick,
}: {
  feature: (typeof features)[0];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-left w-full group"
    >
      {/* Progress line */}
      <div className="h-px w-full bg-foreground/10 overflow-hidden">
        {isActive && (
          <motion.div
            className="h-full bg-foreground"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: DURATION / 1000, ease: "linear" }}
          />
        )}
      </div>

      {/* Content */}
      <div className="py-4">
        {/* Title */}
        <span
          className={`text-base font-medium transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-100 group-hover:opacity-70"
            }`}
        >
          {feature.title}
        </span>

        {/* Description - only visible when active */}
        <motion.div
          initial={false}
          animate={{
            height: isActive ? "auto" : 0,
            opacity: isActive ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <p className="text-sm opacity-60 text-pretty pt-1">
            {feature.description}
          </p>
        </motion.div>
      </div>
    </button>
  );
}

export function HomeThePlatform() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [key, setKey] = useState(0); // Used to reset animation

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % features.length);
    setKey((prev) => prev + 1);
  }, []);

  const goToIndex = useCallback((index: number) => {
    setActiveIndex(index);
    setKey((prev) => prev + 1);
  }, []);

  // Auto-advance timer
  useEffect(() => {
    const timer = setTimeout(goToNext, DURATION);
    return () => clearTimeout(timer);
  }, [activeIndex, key, goToNext]);

  return (
    <section className="theme-daylight relative">
      <div className="section-wrapper">
        <div className="container py-20 lg:py-32">
          {/* Section header */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="col-span-2">
<h2 className="text-4xl text-balance leading-none">
  Frequency
</h2>
            </div>
          <div className="col-start-3 col-span-2 flex flex-col gap-4 mb-16">
            <div className="w-full max-w-3xl">
              <p className="text-sm text-pretty">
                <span className="font-medium">The operational layer between your AI agents and your team.</span> See what every agent is doing, adjust behavior without engineering, and show your board an audit trail.
              </p>
            </div>
            <div className="flex items-start justify-start">
              <Link href="/contact">
                <span className="text-sm text-foreground/40 flex gap-2 items-center">Explore Frequency <ArrowRightIcon className="size-[1em]" weight="fill" /></span>
              </Link>
            </div>
          </div>
          </div>

          {/* Main content card */}
          <div className="card-light rounded-3xl p-2">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-2">
              {/* Left side */}
              <div className="flex flex-col p-8 lg:col-span-2 gap-20">
                {/* Header */}
                <div className="mb-12">
                  <p className="text-xs uppercase tracking-widest font-medium mb-4">
                    Frequency
                  </p>
                  <h3 className="text-3xl text-balance mb-4">
                    The reason our agents work when others do not.
                  </h3>
                  <p className="text-sm opacity-60 text-pretty">
                    Every agent deployment firm can ship an agent. Very few can tell you what that agent is doing six months later. Frequency changes that.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Feature list */}
                  <div className="flex flex-col">
                    {features.map((feature, i) => (
                      <FeatureItem
                        key={i}
                        feature={feature}
                        isActive={i === activeIndex}
                        onClick={() => goToIndex(i)}
                      />
                    ))}
                  </div>

                  <p className="text-xs opacity-40 text-pretty">
                    Frequency is available as a standalone platform for teams that want to manage their own agents. Most clients find that working with us is simpler.
                  </p>
                </div>
              </div>

              {/* Right side - Pattern */}
              <div className="relative aspect-4/3 lg:aspect-auto lg:col-span-3 lg:min-h-[400px] rounded-2xl overflow-hidden">
                {/* Particle pattern - interpolates between settings */}
                <GlobalPattern
                  className="absolute inset-0"
                  m={features[activeIndex].pattern.m}
                  n={features[activeIndex].pattern.n}
                  color={features[activeIndex].pattern.color}
                  backgroundColor={features[activeIndex].pattern.backgroundColor}
                  particleCount={8000}
                />

                {/* Inner card - crossfades */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col w-[40%] bg-background/20 backdrop-blur-3xl rounded-4xl overflow-hidden aspect-2/3"
                    >
                      <div className="flex items-start justify-end w-full h-full p-8">
                        <span className="text-xs text-white">
                          0{activeIndex + 1}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 md:gap-6 mt-16">
            <div className="flex flex-col border-l border-foreground/10 pl-6">
              <p className="text-xs uppercase tracking-[0.15em] font-semibold mb-12">Agent Uptime</p>
              <span className="text-3xl lg:text-4xl leading-none">99.7%</span>
            </div>
            <div className="flex flex-col border-l border-foreground/10 pl-6">
              <p className="text-xs uppercase tracking-[0.15em] font-semibold mb-12">Tasks Completed</p>
              <span className="text-3xl lg:text-4xl leading-none">2.4M</span>
            </div>
            <div className="flex flex-col border-l border-foreground/10 pl-6">
              <p className="text-xs uppercase tracking-[0.15em] font-semibold mb-12">Response Time</p>
              <span className="text-3xl lg:text-4xl leading-none">&lt;50ms</span>
            </div>
            <div className="flex flex-col border-l border-foreground/10 pl-6">
              <p className="text-xs uppercase tracking-[0.15em] font-semibold mb-12">Deployments</p>
              <span className="text-3xl lg:text-4xl leading-none">47</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
