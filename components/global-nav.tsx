"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { GlobalLogo } from "./global-logo";
import { NavDropdown, navData } from "./nav-dropdown";
import { Button } from "./ui/button";
import { useActiveTheme } from "@/hooks/use-active-theme";
import { useLockScroll } from "@/hooks/use-lock-scroll";

interface GlobalNavProps {
  banner?: {
    text: string;
    linkText: string;
    href: string;
  };
}

export function GlobalNav({ banner }: GlobalNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [initialAnimationDone, setInitialAnimationDone] = useState(false);
  const lastScrollY = useRef(0);
  const activeTheme = useActiveTheme();
  const { scrollY } = useScroll();

  // Expand banner after header slides in
  useEffect(() => {
    if (banner && !initialAnimationDone) {
      const timeout = setTimeout(() => {
        setBannerVisible(true);
        setInitialAnimationDone(true);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [banner, initialAnimationDone]);

  // Track scroll direction to show/hide banner (only after initial animation)
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!initialAnimationDone) return;

    const direction = latest > lastScrollY.current ? "down" : "up";

    if (direction === "down" && latest > 50) {
      setBannerVisible(false);
    } else if (direction === "up") {
      setBannerVisible(true);
    }

    lastScrollY.current = latest;
  });

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useLockScroll(mobileMenuOpen);

  // Reset accordion when mobile menu closes
  useEffect(() => {
    if (!mobileMenuOpen) {
      const timeout = setTimeout(() => setExpandedAccordion(null), 0);
      return () => clearTimeout(timeout);
    }
  }, [mobileMenuOpen]);

  const themeClass = `theme-${activeTheme}`;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 bg-background transition-colors duration-500 ${themeClass}`}>
      {/* Collapsible banner */}
      {banner && (
        <motion.div
          initial={false}
          animate={{ height: bannerVisible ? "auto" : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="bg-[#ADCDDC] text-[#0B0A0A]">
            <div className="container py-2 px-4">
              <div className="flex items-center justify-center gap-3 text-sm">
                <span>{banner.text}</span>
                <a
                  href={banner.href}
                  className="opacity-50 hover:opacity-100 transition-opacity"
                >
                  {banner.linkText}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className={`relative px-4 ${mobileMenuOpen ? "" : "border-b border-foreground/10"}`}>
        <div className="container py-4 flex items-center justify-between lg:grid lg:grid-cols-12">
          {/* Logo - left */}
          <GlobalLogo className="h-10 w-auto lg:col-span-3" />

          {/* Nav items - center (desktop only) */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-start lg:col-span-6">
            <NavDropdown />
          </div>

          {/* Right side - login + CTA (desktop only) */}
          <div className="hidden lg:flex items-center gap-4 lg:col-span-3 justify-end">
            <a href="/login" className="text-sm hover:opacity-70 transition-opacity">
              Log in
            </a>
            <Button href="/contact" size="sm">
              Book a call
            </Button>
          </div>

          {/* Mobile: CTA + menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <Button href="/contact" size="sm">
              Book a call
            </Button>
            <button
              className="p-1.5 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path d="M6.34 6.34a1 1 0 011.32-.08l.1.08L12 10.59l4.24-4.25a1 1 0 011.5 1.32l-.08.1L13.41 12l4.25 4.24a1 1 0 01-1.32 1.5l-.1-.08L12 13.41l-4.24 4.25a1 1 0 01-1.5-1.32l.08-.1L10.59 12 6.34 7.76a1 1 0 010-1.42z" />
                ) : (
                  <>
                    <circle cx="6" cy="6" r="1.5" />
                    <circle cx="12" cy="6" r="1.5" />
                    <circle cx="18" cy="6" r="1.5" />
                    <circle cx="6" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="18" cy="12" r="1.5" />
                    <circle cx="6" cy="18" r="1.5" />
                    <circle cx="12" cy="18" r="1.5" />
                    <circle cx="18" cy="18" r="1.5" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu blur overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 h-screen bg-black/5 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden relative overflow-hidden bg-background"
          >
            <div className="container px-4 pb-6 flex flex-col">
              {/* Nav links */}
              <nav className="flex flex-col">
                {navData.map((item) => (
                  <div key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block py-1.5 text-lg hover:opacity-70 transition-opacity"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <div>
                        <button
                          className="flex items-center justify-between w-full py-1.5 text-lg hover:opacity-70 transition-opacity"
                          onClick={() => setExpandedAccordion(expandedAccordion === item.label ? null : item.label)}
                          aria-expanded={expandedAccordion === item.label}
                        >
                          {item.label}
                          <svg
                            className={`w-4 h-4 transition-transform ${expandedAccordion === item.label ? "rotate-90" : ""}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                        <AnimatePresence>
                          {expandedAccordion === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              {item.sections?.map((section) => (
                                <div key={section.title} className="pb-2 flex flex-col gap-2">
                                  {section.items.map((link) => (
                                    <a
                                      key={link.label}
                                      href={link.href}
                                      className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                                      onClick={() => setMobileMenuOpen(false)}
                                    >
                                      {link.label}
                                    </a>
                                  ))}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Login */}
              <a
                href="/login"
                className="py-1.5 text-lg hover:opacity-70 transition-opacity"
                onClick={() => setMobileMenuOpen(false)}
              >
                Log in
              </a>

              {/* CTA */}
              <Button href="/contact" size="sm" className="mt-4 w-full">
                Book a call
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
