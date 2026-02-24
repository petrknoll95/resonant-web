"use client";

import { useRef, useEffect } from "react";

interface GlobalPatternProps {
  className?: string;
  particleCount?: number;
  m?: number;
  n?: number;
  color?: string;
  backgroundColor?: string;
}

const PI = Math.PI;

const chladni = (x: number, y: number, m: number, n: number) =>
  Math.sin(PI * n * x) * Math.sin(PI * m * y) +
  Math.sin(PI * m * x) * Math.sin(PI * n * y);

class Particle {
  x: number;
  y: number;

  constructor() {
    this.x = Math.random();
    this.y = Math.random();
  }

  move(m: number, n: number, vibration: number, dispersion: number, intensity: number) {
    const eq = chladni(this.x, this.y, m, n);
    let baseAmplitude = vibration * Math.abs(eq);
    if (baseAmplitude < dispersion) baseAmplitude = dispersion;
    const stochasticAmplitude = baseAmplitude * intensity;

    if (stochasticAmplitude > 0) {
      this.x += (Math.random() - 0.5) * 2 * stochasticAmplitude;
      this.y += (Math.random() - 0.5) * 2 * stochasticAmplitude;
    }

    this.x = Math.max(0, Math.min(1, this.x));
    this.y = Math.max(0, Math.min(1, this.y));
  }
}

// Helper to parse hex color to RGB
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

// Helper to convert RGB to hex
function rgbToHex(r: number, g: number, b: number): string {
  return `#${Math.round(r).toString(16).padStart(2, "0")}${Math.round(g).toString(16).padStart(2, "0")}${Math.round(b).toString(16).padStart(2, "0")}`;
}

export function GlobalPattern({
  className = "",
  particleCount = 8000,
  m = 4,
  n = 5,
  color,
  backgroundColor,
}: GlobalPatternProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const targetMRef = useRef(m);
  const targetNRef = useRef(n);
  const targetColorRef = useRef(color);
  const targetBgColorRef = useRef(backgroundColor);

  // Update targets when props change
  useEffect(() => {
    targetMRef.current = m;
    targetNRef.current = n;
    targetColorRef.current = color;
    targetBgColorRef.current = backgroundColor;
  }, [m, n, color, backgroundColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const baseViewportWidth = 1600;
    const baseParticleSize = 0.75;
    const scaleDampening = 0.4;

    let particles: Particle[] = [];
    const vibration = 0.07;
    const dispersion = 0.003;
    const lerpSpeed = 0.08;
    const vibrationRampUp = 0.15;
    const vibrationRampDown = 0.08;

    let currentM = targetMRef.current;
    let currentN = targetNRef.current;
    let vibrationIntensity = 1;

    // Initialize current colors
    const defaultColor = "#00FFFF";
    const defaultBgColor = "#1a1a2e";
    let currentColor = hexToRgb(targetColorRef.current || defaultColor);
    let currentBgColor = hexToRgb(targetBgColorRef.current || defaultBgColor);

    let dpr = 1;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let particleRadius = baseParticleSize;
    let animationId = 0;

    const resize = () => {
      dpr = Math.max(2, window.devicePixelRatio || 2);
      const rect = container.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      canvasWidth = size;
      canvasHeight = size;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const viewportScale = window.innerWidth / baseViewportWidth;
      const sizeScale = 1 + (viewportScale - 1) * scaleDampening;
      particleRadius = baseParticleSize * sizeScale;

      const countScale = 1 + (viewportScale - 1) * scaleDampening;
      const scaledParticleCount = Math.round(particleCount * countScale);
      if (particles.length !== scaledParticleCount) {
        particles = Array.from({ length: scaledParticleCount }, () => new Particle());
        vibrationIntensity = 1;
      }
    };

    const draw = () => {
      const targetM = targetMRef.current;
      const targetN = targetNRef.current;
      const targetColor = hexToRgb(targetColorRef.current || defaultColor);
      const targetBgColor = hexToRgb(targetBgColorRef.current || defaultBgColor);

      const isAnimating =
        Math.abs(currentM - targetM) > 0.01 ||
        Math.abs(currentN - targetN) > 0.01;

      // Interpolate colors
      currentColor.r += (targetColor.r - currentColor.r) * lerpSpeed;
      currentColor.g += (targetColor.g - currentColor.g) * lerpSpeed;
      currentColor.b += (targetColor.b - currentColor.b) * lerpSpeed;
      currentBgColor.r += (targetBgColor.r - currentBgColor.r) * lerpSpeed;
      currentBgColor.g += (targetBgColor.g - currentBgColor.g) * lerpSpeed;
      currentBgColor.b += (targetBgColor.b - currentBgColor.b) * lerpSpeed;

      if (isAnimating) {
        currentM += (targetM - currentM) * lerpSpeed;
        currentN += (targetN - currentN) * lerpSpeed;
        vibrationIntensity += (1 - vibrationIntensity) * vibrationRampUp;
      } else {
        vibrationIntensity *= (1 - vibrationRampDown);
        if (vibrationIntensity < 0.001) vibrationIntensity = 0;
      }

      // Fill background
      ctx.fillStyle = rgbToHex(currentBgColor.r, currentBgColor.g, currentBgColor.b);
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Draw particles
      ctx.fillStyle = rgbToHex(currentColor.r, currentColor.g, currentColor.b);

      ctx.beginPath();
      for (const particle of particles) {
        particle.move(currentM, currentN, vibration, dispersion, vibrationIntensity);
        const x = particle.x * canvasWidth;
        const y = particle.y * canvasHeight;
        ctx.moveTo(x + particleRadius, y);
        ctx.arc(x, y, particleRadius, 0, Math.PI * 2);
      }
      ctx.fill();

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    animationId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [particleCount]);

  return (
    <div ref={containerRef} className={className} style={{ overflow: "hidden", minHeight: "100%" }}>
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
}
