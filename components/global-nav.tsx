"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { GlobalLogo } from "./global-logo";
import { NavDropdown, navData } from "./nav-dropdown";
import { Button } from "./ui/button";
import { useActiveTheme } from "@/hooks/use-active-theme";
import { useLockScroll } from "@/hooks/use-lock-scroll";

export function GlobalNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const activeTheme = useActiveTheme();
  const { scrollY } = useScroll();

  // Track scroll direction to show/hide nav (desktop only)
  useMotionValueEvent(scrollY, "change", (latest) => {
    // Only hide on desktop (lg breakpoint and up)
    if (window.innerWidth < 1024) {
      setHidden(false);
      lastScrollY.current = latest;
      return;
    }

    const diff = latest - lastScrollY.current;

    // Hide after scrolling down more than 100px total and 10px since last check
    if (diff > 10 && latest > 100) {
      setHidden(true);
    } else if (diff < -5) {
      setHidden(false);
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
    <>
      {/* Dark overlay when mobile menu is open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 bg-black/8 z-90"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-100 transition-colors duration-500 ${themeClass}`}>

      <div className={`relative px-4`}>
        <div className={`container relative z-1 after:content-[''] after:absolute after:inset-y-1 after:-inset-x-3 after:rounded-2xl after:backdrop-blur-lg after:transition-colors ${mobileMenuOpen ? "after:bg-background/80" : "after:bg-background/50"}`}>
          {/* Header row */}
          <div className="relative z-1 py-4 flex items-center justify-between">
            {/* Logo - left */}
            <GlobalLogo className="h-10 w-auto" />

            {/* Nav items - absolutely centered (desktop only) */}
            <div className="hidden lg:flex absolute left-0 right-0 justify-center pointer-events-none">
              <div className="pointer-events-auto">
                <NavDropdown />
              </div>
            </div>

            {/* Right side - login + CTA (desktop only) */}
            <div className="hidden lg:flex items-center gap-4">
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

          {/* Mobile menu - inside container so it gets the background */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden relative z-1 overflow-hidden"
              >
                <div className="pb-4 flex flex-col gap-1">
                  {/* Nav links */}
                  {navData.map((item) => (
                    <div key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="block py-1.5 text-lg font-heading tracking-wide hover:opacity-70 transition-opacity"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <div>
                          <button
                            className="flex items-center justify-between w-full py-1.5 text-lg font-heading tracking-wide hover:opacity-70 transition-opacity"
                            onClick={() => setExpandedAccordion(expandedAccordion === item.label ? null : item.label)}
                            aria-expanded={expandedAccordion === item.label}
                          >
                            {item.label}
                            <svg
                              className={`w-4 h-4 transition-transform duration-200 ${expandedAccordion === item.label ? "rotate-90" : ""}`}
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
                                <div className="pb-3 flex flex-col gap-2">
                                  {item.sections?.flatMap((section) =>
                                    section.items.map((link) => (
                                      <a
                                        key={link.label}
                                        href={link.href}
                                        className="block hover:opacity-70 transition-opacity"
                                        onClick={() => setMobileMenuOpen(false)}
                                      >
                                        <span className="text-sm">{link.label}</span>
                                        {link.description && (
                                          <p className="text-xs text-foreground/50 mt-0.5">{link.description}</p>
                                        )}
                                      </a>
                                    ))
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Divider */}
                  <div className="border-t border-foreground/10 my-2" />

                  {/* Login */}
                  <a
                    href="/login"
                    className="block py-3 text-lg font-heading tracking-wide hover:opacity-70 transition-opacity"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Log in
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
    </>
  );
}
