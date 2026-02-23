"use client";

import { useRef, useEffect } from "react";

interface GlobalPatternProps {
  className?: string;
  particleCount?: number;
  m?: number;
  n?: number;
  color?: string;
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

export function GlobalPattern({
  className = "",
  particleCount = 8000,
  m = 4,
  n = 5,
  color,
}: GlobalPatternProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const targetMRef = useRef(m);
  const targetNRef = useRef(n);

  // Update targets when props change
  useEffect(() => {
    targetMRef.current = m;
    targetNRef.current = n;
  }, [m, n]);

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

      const isAnimating =
        Math.abs(currentM - targetM) > 0.01 ||
        Math.abs(currentN - targetN) > 0.01;

      if (isAnimating) {
        currentM += (targetM - currentM) * lerpSpeed;
        currentN += (targetN - currentN) * lerpSpeed;
        vibrationIntensity += (1 - vibrationIntensity) * vibrationRampUp;
      } else {
        vibrationIntensity *= (1 - vibrationRampDown);
        if (vibrationIntensity < 0.001) vibrationIntensity = 0;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      const fillColor = color || getComputedStyle(canvas).getPropertyValue("--accent").trim() || "#00FFFF";
      ctx.fillStyle = fillColor;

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
