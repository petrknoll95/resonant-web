# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 16 marketing website for Resonant (AI agent deployment company) using the App Router, React 19, Tailwind CSS 4, and Framer Motion.

### Theming System

The site uses a CSS custom property-based theming system with two themes:
- `theme-terracotta` - Dark theme (cyan accent on dark background)
- `theme-daylight` - Light theme (dark accent on light background)

**How it works:**
- Sections apply theme classes directly (e.g., `<section className="theme-daylight">`)
- CSS variables (`--background`, `--foreground`, `--accent`) are scoped to theme classes in `app/globals.css`
- Tailwind maps these via `@theme inline` to `bg-background`, `text-foreground`, `bg-accent`, etc.
- The navigation uses `useActiveTheme` hook to detect which themed section is currently in view and adapts its colors accordingly

### Typography

- **Headings**: Aeonik font family (loaded via @font-face in globals.css)
- **Body**: Inter (loaded via next/font)
- **Monospace**: Aeonik Fono

Heading styles (h1-h6) are defined globally in `app/globals.css`.

### Component Organization

- `components/global-*.tsx` - Site-wide components (nav, logo, loader, cookie banner)
- `components/ui/` - Reusable UI primitives (button)
- `components/pages/[page]/` - Page-specific section components
- `hooks/` - Custom React hooks for theme detection

### Key Patterns

- Page sections are self-contained components that set their own theme class
- Use `section-wrapper` and `container` classes for consistent spacing/max-width
- The `Button` component automatically renders as `<Link>` when given an `href` prop
- Animations use Framer Motion (`motion.*` components, `AnimatePresence`)
- Rive animations are used for the loader (`@rive-app/react-canvas`)

### Path Aliases

`@/*` maps to project root (configured in tsconfig.json).
