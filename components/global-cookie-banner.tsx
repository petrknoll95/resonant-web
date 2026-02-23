"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useThemeAtPosition } from "@/hooks/use-theme-at-position";

const STORAGE_KEY = "cookie-consent";

export function GlobalCookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [visible, setVisible] = useState(false);
  const { ref, theme } = useThemeAtPosition("daylight");

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      setShowBanner(true);
      // Trigger fade-in after mount
      requestAnimationFrame(() => setVisible(true));
    }
  }, []);

  const handleConsent = (choice: "accepted" | "rejected") => {
    localStorage.setItem(STORAGE_KEY, choice);
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div
      ref={ref}
      className={`theme-${theme} fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-[352px] z-50 bg-background text-foreground rounded-lg p-5 border border-foreground/10 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
    >
      <p className="text-sm font-semibold mb-2">Cookie Settings</p>
      <p className="text-sm opacity-70 mb-4">
        We use cookies to enhance your experience, analyze site traffic and deliver personalized content.
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => handleConsent("rejected")} className="flex-1">
          Reject
        </Button>
        <Button variant="fill" size="sm" onClick={() => handleConsent("accepted")} className="flex-1">
          Accept
        </Button>
      </div>
    </div>
  );
}
