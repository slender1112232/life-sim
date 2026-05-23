# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server on port 3000, exposed to network (0.0.0.0)
npm run build      # Production build with Vite
npm run preview    # Preview production build
npm run lint       # Type-check only (tsc --noEmit) — no ESLint configured
```

No test suite is configured. The only validation step is `npm run lint` (TypeScript type-checking).

## Tech Stack

- **Frontend**: React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4 (`@tailwindcss/vite` plugin)
- **Animation**: `motion` (framer-motion fork), `lucide-react` for icons
- **Backend**: Express 4 (used for API routes), `@google/genai` for Gemini AI calls, `dotenv` for env vars
- **Path alias**: `@/*` maps to project root (configured in both `tsconfig.json` and `vite.config.ts`)

## Architecture: Single-Context State Machine

All game state lives in a single `GameContext` (`src/contexts/GameContext.tsx`, ~2200 lines) that holds the full `LifeState` object and exposes 100+ actions. There is no React Router, Redux, Zustand, or other state management — everything flows through this one context.

**Key architectural rules:**
- Components are **view-only** — they read from the context and call action functions, never mutate state directly
- State mutations happen exclusively inside `GameContext` via `setLife(prev => ({...}))` patterns
- The game loop is a `setInterval` inside a `useEffect` in `GameContext` — it advances `time` by 1 each tick and processes all game mechanics (income, expenses, education progress, health/stress, asset depreciation, stock prices, random events, rental income)

### State shape (`LifeState` in `src/types/index.ts`)

The `LifeState` interface contains: player identity (`playerName`, `time`, `money`), education (`activeEducation`, `education`), career (`currentJob`, `pendingJobApplication`, `currentPartTime`), assets (`assets: LifeAsset[]` — houses, vehicles, books, apparel), real estate (`availableRealEstateListings`, rental/mortgage contracts), skills (`skills: string[]`), stock market (`stocksOwned`, `stockPrices`, `stockNewsImpact`), banking (`savingsBalance`), lifestyle levels (`foodLevel`, `rentLevel`, `transportLevel`), stats (`iq`, `eq`, `health`, `stress`, `energy`), and transient UI state (`examState`, `interviewState`, `activeEvent`, `eventResult`, `notification`).

### Tab & Modal routing

`App.tsx` controls top-level visibility via `activeTab` and `gamePhase`:
- `gamePhase === 'menu'` → `StartMenu` (quiz-based onboarding flow)
- `gamePhase === 'playing'` → tabbed game shell with `BottomNav` + scrollable content area
- Tabs: `OverviewTab`, `CareerTab`, `EducationTab`, `AssetsTab`, `RealEstateTab`
- Modals (always rendered, self-hide when inactive): `EventModal`, `InterviewModal`, `ExamModal`, `RetirementModal`, `GameOverModal`, `Notification`, `ConfirmDialog`, `WikiTab`

### Bottom sheet pattern

On mobile (< `sm` breakpoint), tab sub-sections open as full-screen bottom sheet overlays. Controlled by `expanded*Section` state variables in `GameContext`. On desktop, everything is inline.

### Game time & economy

- 1 tick = 1 day in-game, 1 second real-time at 1x speed (500ms at 2x)
- Economy uses VND (Vietnamese đồng), all amounts in raw đồng units
- Start age ~15 (high school), retirement at 60 (time >= days)
- `KICK_OUT_TIME = 360 * 4` (4 years) — player must become self-sufficient
- Negative balance > 5M = game over

### Constants layer

`src/constants/` holds all game data: job definitions (`jobs.ts`), skills (`skills.ts`), education types (`education.ts`), lifestyle levels (`lifestyle.ts`), random events (`events.ts`), asset pools (`assets.ts`), initial state and economy config (`game.ts`). All re-exported through `index.ts`.

## Tailwind CSS v4 Notes

- Uses `@tailwindcss/vite` plugin (no `tailwind.config.js`)
- Custom theme configured in `src/index.css` via `@theme` block (custom `primary` and `gray` color scales, custom breakpoints, custom font sizes)
- CSS classes like `text-shadow-premium`, `game-shell`, `game-content`, `game-bottom-nav` are defined via `@layer` in `index.css`

## Vietnamese Language

The entire UI is in Vietnamese. All game text, notifications, job names, event descriptions, and history entries are in Vietnamese. The Gemini AI integration also expects to produce Vietnamese-language responses.
