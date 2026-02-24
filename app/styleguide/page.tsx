"use client";

import { useState, useCallback } from "react";
import { ThemeSwitcher } from "./theme-switcher";

type Theme = "terracotta" | "daylight";

export default function Styleguide() {
  const [theme, setTheme] = useState<Theme>("terracotta");

  const handleThemeChange = useCallback((newTheme: Theme) => {
    setTheme(newTheme);
  }, []);

  return (
    <main
      data-theme={theme}
      className={`theme-${theme} min-h-screen px-6 md:px-16 lg:px-24 py-24`}
    >
      <ThemeSwitcher onThemeChange={handleThemeChange} initialTheme={theme} />

      <h1 className="mb-16">Styleguide</h1>

      {/* Headlines */}
      <section className="mb-24">
        <p className="text-sm uppercase tracking-widest text-accent mb-8">
          Headlines — Aeonik
        </p>

        <div className="space-y-12">
          <div>
            <span className="text-sm opacity-50 block mb-2">H1</span>
            <h1>The quick brown fox</h1>
          </div>

          <div>
            <span className="text-sm opacity-50 block mb-2">H2</span>
            <h2>The quick brown fox jumps</h2>
          </div>

          <div>
            <span className="text-sm opacity-50 block mb-2">H3</span>
            <h3>The quick brown fox jumps over</h3>
          </div>

          <div>
            <span className="text-sm opacity-50 block mb-2">H4</span>
            <h4>The quick brown fox jumps over the lazy</h4>
          </div>

          <div>
            <span className="text-sm opacity-50 block mb-2">H5</span>
            <h5>The quick brown fox jumps over the lazy dog</h5>
          </div>

          <div>
            <span className="text-sm opacity-50 block mb-2">H6</span>
            <h6>The quick brown fox jumps over the lazy dog</h6>
          </div>
        </div>
      </section>

      {/* Headline Weights */}
      <section className="mb-24">
        <p className="text-sm uppercase tracking-widest text-accent mb-8">
          Headline Weights — Aeonik
        </p>

        <div className="space-y-6">
          <h2 className="font-thin">Thin (200)</h2>
          <h2 className="font-light">Light (300)</h2>
          <h2 className="font-normal">Regular (400)</h2>
          <h2 className="font-medium">Medium (500)</h2>
          <h2 className="font-bold">Bold (700)</h2>
          <h2 className="font-black">Black (900)</h2>
        </div>
      </section>

      {/* Body Text */}
      <section className="mb-24">
        <p className="text-sm uppercase tracking-widest text-accent mb-8">
          Body Text — Inter
        </p>

        <div className="space-y-6 max-w-2xl">
          <p className="text-xl">
            Large body text. Resonant designs and deploys AI agents for
            mid-market companies bringing them to the frontier.
          </p>
          <p className="text-base">
            Regular body text. Most companies aren't deploying agents into
            production workflows. The success differentiator is operational
            integration, not budget.
          </p>
          <p className="text-sm">
            Small body text. Production systems replacing real workflows with
            ongoing monitoring and performance improvement.
          </p>
        </div>
      </section>

      {/* Colors */}
      <section className="mb-24">
        <p className="text-sm uppercase tracking-widest text-accent mb-8">
          Colors
        </p>

        <div className="flex gap-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 bg-background border border-foreground/20" />
            <span className="text-sm opacity-50">Background</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 bg-foreground" />
            <span className="text-sm opacity-50">Foreground</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 bg-accent" />
            <span className="text-sm opacity-50">Accent</span>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section>
        <p className="text-sm uppercase tracking-widest text-accent mb-8">
          Buttons
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#"
            className="inline-block bg-accent text-background px-8 py-4 font-semibold hover:opacity-90 transition-opacity"
          >
            Primary Button
          </a>
          <a
            href="#"
            className="inline-block border border-foreground px-8 py-4 font-semibold hover:bg-foreground hover:text-background transition-colors"
          >
            Secondary Button
          </a>
        </div>
      </section>
    </main>
  );
}
