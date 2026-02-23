"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GlobalPattern } from "@/components/global-pattern";

const frequencies = [
  { m: 4, n: 5 },
  { m: 3, n: 7 },
  { m: 5, n: 6 },
  { m: 2, n: 5 },
  { m: 6, n: 7 },
];

export function HomeHero() {
  const [frequencyIndex, setFrequencyIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrequencyIndex((i) => (i + 1) % frequencies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const { m, n } = frequencies[frequencyIndex];

  return (
    <section className="theme-daylight relative min-h-screen flex flex-col justify-center overflow-hidden">
      <GlobalPattern className="absolute inset-0" m={m} n={n} color="#00AAAA" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        className="section-wrapper relative"
      >
        <div className="container relative">
          <p className="text-sm mb-4">AI Agent Deployment</p>
          <h1 className="mb-6 max-w-3xl text-balance">We bring companies to the frontier</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-10 opacity-80">
            Resonant designs and deploys AI agents for mid-market companies
          </p>
          <Button href="/contact">Let&apos;s talk</Button>
        </div>
      </motion.div>
    </section>
  );
}
