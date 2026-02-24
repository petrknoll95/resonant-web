"use client";

import { useState, useRef, useEffect } from "react";

interface NavLink {
  label: string;
  description?: string;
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
}

export const navData: NavMenuItem[] = [
  {
    label: "Services",
    sections: [
      {
        title: "What We Do",
        items: [
          { label: "Agent Deployment", description: "Deploy AI agents at scale", href: "#" },
          { label: "AI Strategy", description: "Strategic AI consulting", href: "#" },
          { label: "Measurement & Optimization", description: "Track and improve performance", href: "#" },
        ],
      },
    ],
  },
  {
    label: "Customers",
    sections: [
      {
        title: "Customers",
        items: [
          { label: "Financial technology", description: "Payments, fintech, lending, investing", href: "#" },
          { label: "Banking", description: "Corporate, asset, insurance, wealth", href: "#" },
          { label: "Platforms", description: "Marketplaces, platforms, suppliers", href: "#" },
          { label: "Compliance", description: "Risk and operations", href: "#" },
          { label: "Revenue", description: "Sales and growth", href: "#" },
          { label: "Technology", description: "Engineering and product", href: "#" },
        ],
      },
    ],
  },
  { label: "Company", href: "#" },
  { label: "Resources", href: "#" },
];

interface NavDropdownProps {
  items?: NavMenuItem[];
}

const ANIMATION_DURATION = 200;

export function NavDropdown({ items = navData }: NavDropdownProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  // visibleIndex keeps the content rendered during exit animation
  const [visibleIndex, setVisibleIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const exitTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    if (items[index].sections) {
      setActiveIndex(index);
      setVisibleIndex(index);
    } else {
      setActiveIndex(null);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveIndex(null);
      // Delay removing content until after exit animation
      exitTimeoutRef.current = setTimeout(() => {
        setVisibleIndex(null);
      }, ANIMATION_DURATION);
    }, 150);
  };

  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    };
  }, []);

  // Close dropdown on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (activeIndex !== null) {
        setActiveIndex(null);
        setVisibleIndex(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  return (
    <div ref={navRef} className="nav-links relative flex items-center">
      {items.map((item, index) => (
        <div
          key={item.label}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          className="relative"
        >
          {item.href ? (
            <a
              href={item.href}
              className="nav-link-item block text-sm px-4 py-2 rounded-full"
            >
              {item.label}
            </a>
          ) : (
            <button
              className={`nav-link-item text-sm px-4 py-2 rounded-full ${activeIndex === index ? 'dropdown-open' : ''}`}
              onFocus={() => handleMouseEnter(index)}
              onBlur={handleMouseLeave}
            >
              {item.label}
            </button>
          )}
        </div>
      ))}

      {/* Dropdown wrapper - fixed and centered horizontally in viewport */}
      <div
        data-state={activeIndex !== null && items[activeIndex]?.sections ? "open" : "closed"}
        onMouseEnter={handleDropdownMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="dropdown-wrapper fixed top-[72px] left-1/2 -translate-x-1/2 z-50"
      >
        {/* Invisible bridge to catch cursor */}
        <div className="absolute -top-4 left-0 right-0 h-4" />

        {/* Dropdown card - uses ::before pseudo-element for backdrop blur
            visibleIndex keeps content rendered during exit animation */}
        {visibleIndex !== null && items[visibleIndex]?.sections && (
          <div className="dropdown-card rounded-3xl p-5 w-[500px] text-foreground">
            <div className={`grid gap-8 ${items[visibleIndex].sections!.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {items[visibleIndex].sections!.map((section) => (
                <div key={section.title}>
                  <div className="dropdown-menu-items -my-3">
                    {section.items.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="dropdown-menu-item block p-3 -mx-3 rounded-xl"
                        onFocus={handleDropdownMouseEnter}
                        onBlur={handleMouseLeave}
                      >
                        <span className="text-sm font-medium">
                          {link.label}
                        </span>
                        {link.description && (
                          <p className="text-sm text-foreground/60 mt-0.5">
                            {link.description}
                          </p>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
