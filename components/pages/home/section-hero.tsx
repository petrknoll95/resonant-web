"use client";

import { useState, useCallback, useRef, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightIcon, ArrowUpIcon, CircleIcon, CpuIcon, LightningIcon } from "@phosphor-icons/react";
import Link from "next/link";
import TypeIt from "typeit-react";
import videojs from "video.js";
import type Player from "video.js/dist/types/player";
import "video.js/dist/video-js.css";

const TYPING_SPEED = 40; // ms per character
const DELETE_SPEED = 20; // ms per character when deleting
const NEXT_STRING_DELAY = 1500; // TypeIt splits this: [750, 750] - before and after delete
const PAUSE_AFTER_TYPING = 2000; // exact 2 second pause after typing completes

// Calculate exact typing duration based on TypeIt's actual behavior
// Empirically: TypeIt applies NEXT_STRING_DELAY worth of delays per string
function calculateTypingDuration(prompts: string[]): number {
  let duration = 0;

  // Each string gets a full NEXT_STRING_DELAY of combined delays
  duration += prompts.length * NEXT_STRING_DELAY;

  prompts.forEach((text, index) => {
    // Time to type this string
    duration += text.length * TYPING_SPEED;

    // If not the last prompt, add delete time
    if (index < prompts.length - 1) {
      duration += text.length * DELETE_SPEED;
    }
  });

  return duration;
}

const tabs = [
  {
    title: "Financial Services & PE Portfolio Ops",
    backgroundVideo: "/images/home-hero-vid-001_compressed.mp4",
    prompts: [
      "Match today's invoices to open POs",
      "Flag any expenses over $5K I haven't approved yet",
    ],
    agentName: "AP Agent",
    autonomyMode: "Auto",
  },
  {
    title: "Accounting & CPA Firms",
    backgroundVideo: "/images/home-hero-vid-002.mp4",
    prompts: [
      "Send doc requests to everyone who hasn't submitted yet",
      "Which engagements are over budget this month?",
    ],
    agentName: "Client Ops",
    autonomyMode: "Monitored",
  },
  {
    title: "Professional Services & Operations",
    prompts: [
      "Who's available to staff the Meridian project next week?",
      "Send follow-ups to all outstanding proposals over 5 days old",
    ],
    agentName: "Ops Agent",
    autonomyMode: "Supervised",
  },
];

function VideoBackground({ src, isActive }: { src: string; isActive: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<Player | null>(null);

  // Initialize player once on mount
  useEffect(() => {
    if (!videoRef.current) return;

    const player = videojs(videoRef.current, {
      autoplay: false,
      loop: true,
      muted: true,
      controls: false,
      preload: "auto",
      fluid: false,
      sources: [{ src, type: "video/mp4" }],
    });

    playerRef.current = player;

    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, [src]);

  // Play/pause based on active state
  useEffect(() => {
    if (!playerRef.current) return;

    if (isActive) {
      playerRef.current.play();
    } else {
      playerRef.current.pause();
    }
  }, [isActive]);

  return (
    <video
      ref={videoRef}
      className="video-js absolute inset-0 w-full h-full object-cover"
      playsInline
      muted
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

function PromptCardContainer({ children, agentName, autonomyMode }: { children: React.ReactNode; agentName: string; autonomyMode: string }) {
  return (
    <div className="absolute inset-0 flex items-end md:items-center justify-center p-8 z-10">
      <div className="flex flex-col gap-2 w-full max-w-2xl">
        <div className="w-full p-1.5 bg-black/10 backdrop-blur-3xl rounded-full overflow-hidden">
          {children}
        </div>
        <div className="w-full flex items-center justify-between px-2">
          <div className="flex items-center gap-4">
          <span className="text-white text-[11px] leading-[8px] flex items-center gap-1"><LightningIcon className="size-2.5" weight="fill" />{agentName}</span>
            <span className="text-white text-[11px] leading-[8px] flex items-center gap-1">
              <CircleIcon className="size-2 animate-pulse text-green-200" weight="fill" />
              Connected
            </span>
          </div>
          <span className="text-white text-[11px] leading-[8px] flex items-center gap-1"><CpuIcon className="size-3" weight="regular" />{autonomyMode}</span>
        </div>
      </div>
    </div>
  );
}

const PromptCardContent = memo(function PromptCardContent({
  prompts,
  onTypingStart,
  resetKey
}: {
  prompts: string[];
  onTypingStart?: () => void;
  resetKey?: number;
}) {
  const typeItKey = `${resetKey}-${prompts.join("|")}`;
  const onTypingStartRef = useRef(onTypingStart);

  useEffect(() => {
    onTypingStartRef.current = onTypingStart;
  }, [onTypingStart]);

  return (
    <>
      <div className="pl-4 text-white text-sm md:text-lg leading-relaxed">
        <TypeIt
          key={typeItKey}
          as="span"
          getBeforeInit={(instance) => {
            // Signal that typing is about to start
            onTypingStartRef.current?.();
            return instance;
          }}
          options={{
            strings: prompts,
            speed: TYPING_SPEED,
            deleteSpeed: DELETE_SPEED,
            lifeLike: false,
            cursorChar: "|",
            breakLines: false,
            waitUntilVisible: false,
            nextStringDelay: NEXT_STRING_DELAY,
          }}
        />
      </div>
      <div className="bg-black/10 size-10 md:size-12 flex items-center justify-center rounded-full p-2 text-sm">
        <ArrowUpIcon className="size-5 md:size-6 text-white" weight="regular" />
      </div>
    </>
  );
});

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [key, setKey] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate duration for current slide
  const typingDuration = calculateTypingDuration(tabs[activeIndex].prompts);

  // Called by TypeIt when it's about to start typing
  const handleTypingStart = useCallback(() => {
    setProgress(0);
    startTimeRef.current = Date.now();
    setIsAnimating(true);
  }, []);

  // Smooth animation from 0 to 100% over typing duration, then pause before transition
  useEffect(() => {
    if (!isAnimating) return;

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current!;
      const newProgress = Math.min(elapsed / typingDuration, 1);
      setProgress(newProgress);

      if (elapsed >= typingDuration) {
        // Typing complete - progress stays at 100%, wait for pause then transition
        pauseTimeoutRef.current = setTimeout(() => {
          setIsAnimating(false);
          setActiveIndex((prev) => (prev + 1) % tabs.length);
          setKey((prev) => prev + 1);
        }, PAUSE_AFTER_TYPING);
        return;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, [isAnimating, typingDuration]);

  const goToIndex = useCallback((index: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    setProgress(0);
    setIsAnimating(false);
    setActiveIndex(index);
    setKey((prev) => prev + 1);
  }, []);


  return (
    <section className="theme-terracotta relative overflow-hidden section-wrapper">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        className="relative h-full"
      >
        <div className="container relative flex flex-col items-center justify-start gap-8 h-full pt-32 pb-20 text-center">
          <h1 className="text-3xl md:text-5xl mb-2 whitespace-nowrap">We bring companies to the frontier</h1>
          <p className="flex flex-col items-center justify-center gap-4">
            <span className="text-base max-w-xs opacity-80">Resonant designs and deploys AI agents for mid-market companies</span>
            <Link href="/contact">
              <span className="text-sm font-medium flex gap-2 items-center">Get Started <ArrowRightIcon className="size-[1em]" weight="fill" /></span>
            </Link>
          </p>
        </div>
      </motion.div>
      <div className="container aspect-square md:aspect-video relative rounded-3xl overflow-hidden">
        {/* All backgrounds rendered - toggle visibility via opacity */}
        {tabs.map((tab, i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === activeIndex ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {tab.backgroundVideo ? (
              <VideoBackground src={tab.backgroundVideo} isActive={i === activeIndex} />
            ) : tab.backgroundImage ? (
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url('${tab.backgroundImage}')`,
                }}
              />
            ) : (
              <div className="absolute inset-0 bg-background-dark" />
            )}
          </motion.div>
        ))}

        {/* Inner card - prompt overlay */}
        <PromptCardContainer agentName={tabs[activeIndex].agentName} autonomyMode={tabs[activeIndex].autonomyMode}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="flex items-center justify-between w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <PromptCardContent
                prompts={tabs[activeIndex].prompts}
                onTypingStart={handleTypingStart}
                resetKey={key}
              />
            </motion.div>
          </AnimatePresence>
        </PromptCardContainer>

        {/* Bottom fade for visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 from-0% to-transparent to-25% pointer-events-none" />

        {/* Tab navigation inside the wrapper - desktop only */}
        <div className="hidden md:block absolute bottom-0 left-0 right-0 p-6 z-20">
          <div className="flex items-start gap-4">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => goToIndex(i)}
                className="flex-1 text-left"
              >
                {/* Progress line */}
                <div className="h-px w-full bg-white/20 overflow-hidden mb-2">
                  {i === activeIndex && (
                    <div
                      className="h-full bg-white"
                      style={{ width: `${progress * 100}%` }}
                    />
                  )}
                </div>
                <span
                  className={`text-sm font-medium text-white text-balance block transition-opacity duration-300 ${
                    i === activeIndex ? "opacity-100" : "opacity-50 hover:opacity-70"
                  }`}
                >
                  {tab.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab navigation outside the wrapper - mobile only */}
      <div className="md:hidden container mt-4">
        <div className="flex items-start gap-4">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => goToIndex(i)}
              className="flex-1 text-left"
            >
              {/* Progress line */}
              <div className="h-px w-full bg-foreground/20 overflow-hidden mb-2">
                {i === activeIndex && (
                  <div
                    className="h-full bg-foreground"
                    style={{ width: `${progress * 100}%` }}
                  />
                )}
              </div>
              <span
                className={`text-xs font-medium leading-tight text-balance block transition-opacity duration-300 ${
                  i === activeIndex ? "opacity-100" : "opacity-50 hover:opacity-70"
                }`}
              >
                {tab.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
