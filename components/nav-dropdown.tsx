"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLockScroll } from "@/hooks/use-lock-scroll";

interface NavLink {
  label: string;
  href: string;
}

interface NavSection {
  title: string;
  items: NavLink[];
}

interface NavMenuItem {
  label: string;
  href?: string;
  sections?: NavSection[];
  promo?: {
    title: string;
    description: string;
    href: string;
    image?: string;
  };
}

export const navData: NavMenuItem[] = [
  {
    label: "Services",
    sections: [
      {
        title: "What We Do",
        items: [
          { label: "Agent Deployment", href: "#" },
          { label: "AI Strategy", href: "#" },
          { label: "Measurement & Optimization", href: "#" },
        ],
      },
    ],
    promo: {
      title: "Get started",
      description: "See how we can help your team deploy AI agents.",
      href: "/contact",
    },
  },
  { label: "Case Studies", href: "#" },
  { label: "Company", href: "#" },
  { label: "Resources", href: "#" },
];

interface NavDropdownProps {
  items?: NavMenuItem[];
}

export function NavDropdown({ items = navData }: NavDropdownProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Lock scroll when dropdown is open
  const isDropdownOpen = activeIndex !== null && items[activeIndex]?.sections;
  useLockScroll(!!isDropdownOpen);

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (items[index].sections) {
      setActiveIndex(index);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveIndex(null);
    }, 150);
  };

  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div ref={navRef} className="flex items-center gap-8">
      {items.map((item, index) => (
        <div
          key={item.label}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
        >
          {item.href ? (
            <a
              href={item.href}
              className="text-sm hover:opacity-70 transition-opacity"
            >
              {item.label}
            </a>
          ) : (
            <button
              className="text-sm flex items-center gap-1 hover:opacity-70 transition-opacity"
            >
              {item.label}
              {item.sections && (
                <svg
                  className={`w-3 h-3 transition-transform ${activeIndex === index ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </button>
          )}
        </div>
      ))}

      <AnimatePresence>
        {activeIndex !== null && items[activeIndex]?.sections && (
          <>
            {/* Dark overlay with blur */}
            <motion.div
              initial={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)" }}
              animate={{ backgroundColor: "rgba(0,0,0,0.05)", backdropFilter: "blur(12px)" }}
              exit={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)", transition: { duration: 0.4, ease: "easeOut" } }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 h-screen"
              onMouseEnter={handleMouseLeave}
            />
            {/* Dropdown content */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="absolute top-full left-0 right-0 mt-0 bg-background px-4 z-50"
            >
              {/* Invisible bridge that extends above the dropdown to catch cursor */}
              <div className="absolute -top-8 left-0 right-0 h-8" />
              <div className="container pb-10 pt-2">
                <div className="grid grid-cols-12">
                  {/* Sections */}
                  <div className="col-span-8 col-start-4">
                    {items[activeIndex].sections!.map((section) => (
                      <div key={section.title}>
                        <div className="space-y-3">
                          {section.items.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              className="block text-xl hover:opacity-70 transition-opacity"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
