# Games — logic ↔ UI contract

Two owners, one clean seam. **Do not cross it.**

| Owner | Files | Responsibility |
| --- | --- | --- |
| **Logic (do not edit)** | `games/**/*.ts`, `app/games/**`, `components/Navbar.tsx` | Game engines, hooks, routing, wiring. Stable. |
| **UI (yours)** | `components/games/**/*.tsx` **only** | Presentation, layout, and **animation/juice**. |

The route pages already call the hooks and pass their state into one component per
game. Your job is to make those three components look and *feel* incredible. The
mechanics are intentionally simple — **the animation IS the product.** If a click
doesn't feel juicy, we've failed, regardless of how correct the logic is.

You render **inside** `<main>`; the page shell (Navbar, footer, animated
background, `RasenganProvider`) is already there. Don't re-add it.

## The three components + their props

Each receives the full hook state as a single prop. **Never change the prop
name or shape** — read the typed contract in each `types.ts`:

- `components/games/quiz/QuizGame.tsx` — `{ quiz }` → `games/quiz/types.ts` (`QuizState`)
- `components/games/duel/DuelGame.tsx` — `{ duel }` → `games/duel/types.ts` (`DuelState`)
- `components/games/ramen/RamenGame.tsx` — `{ ramen }` → `games/ramen/types.ts` (`RamenState`)

The current versions are **plain but fully functional placeholders** — a
reference implementation showing every state and action wired up. Replace their
markup freely; keep calling the same actions.

### Hook state cheatsheet (read types.ts for the full shape)

- **Quiz** — `status` (`idle`→`playing`→`answered`→`finished`), `question`
  (`prompt`, `clue`, `options[]`, `answer`, `mode`), `score`, `streak`,
  `timeLeft`/`timeLimit` (drive a countdown ring), `selectedId` (compare to
  `question.answer.id` to color right/wrong). Actions: `start(mode)`,
  `answer(id)`, `next()`, `restart()`. Silhouette mode: render
  `question.answer`'s sprite darkened (the current placeholder uses a
  brightness-0 filter — improve on it).
- **Duel** — `status` (`select`/`fighting`/`won`/`lost`), `player`/`enemy`
  (`{ fighter, hp, maxHp, charge, guarding }`), `log[]` + `lastEvent`
  (`{ kind: 'hit'|'crit'|'guard'|'focus'|'miss', damage, jutsu, text }` — key
  your hit/crit/shake animations off `kind`), `busy` (disable buttons while
  true), `turn`, `maxCharge`. Actions: `choose(id)`, `act('strike'|'guard'|'focus')`,
  `restart()`.
- **Ramen** — `status` (`select`/`countdown`/`eating`/`done`), `you`/`rival`
  (`{ fighter, bowls, slurps, totalSlurps }`), `countdown` (3·2·1),
  `timeLeftMs`/`durationMs`, `combo`/`comboPeak`, `lastSlurpAt`
  (`performance.now()` of the last slurp — a per-slurp animation trigger),
  `slurpsPerBowl`, `result` (`win`/`lose`/`tie`), `highScore`. Actions:
  `choose(id)`, `slurp()` (fire on `onPointerDown` for zero latency), `restart()`.

## Design system (match the rest of the site)

- **Fonts:** `font-display` (Mincho serif — headings), `font-kanji` (playful —
  accents/kanji). Body is sans by default.
- **Colors (Tailwind tokens):** `foreground` (#efe6d4), `background` (#0b0d14),
  `vermillion`/`vermillion-bright` (orange, primary accent), `gold`/`gold-dim`,
  `navy`/`navy-bright`, `chakra` (#4dc3ff). Panels use `bg-[#0d0f16]/70` with
  `border-gold-dim/25`. Each character carries its own `accent` hex
  (`fighter.accent` / `question.answer.accent`) — use it for per-character glow.
- **Motifs:** `.hanko` (red seal-stamp badge), `.rule-gold` (hairline rule),
  `<BrushStroke/>` from `@/components/icons`.
- **Existing CSS animations you can reuse:** `.hit-shake`, `.animate-glow`,
  `.animate-chakra`, `.animate-floaty`, and a global screen-shake via
  `document.body.classList.add('shake')` (see `@keyframes screen-shake`).
  `@keyframes pop-ring` is a ready-made hit-burst.

## Tools available

- **framer-motion** is installed (`import { motion, AnimatePresence } from "framer-motion"`).
  Use `AnimatePresence` for question/screen transitions, `motion` springs for
  bowls/HP/combo, and layout animations for reordering.
- **`<PixelNinja/>`** (`@/components/pixel/PixelNinja`) renders any character by
  id: `<PixelNinja id={f.id} scale={5} anim={f.anim} name={f.name} team={f.team} village={f.village} />`.
  It's the star sprite — animate its container (bounce on slurp, lunge on strike,
  flash on hit), don't reinvent it.

## Juice targets (priority order)

1. **Ramen** — the marquee. Every slurp: bowl pops in, chopsticks move, combo
   counter punches up with scale/color, screen micro-shake at high combo, noodle
   particles. The 3·2·1 countdown should slam. The win/lose reveal should be a
   moment. Make mashing feel unbearably satisfying.
2. **Duel** — hit/crit flashes, damage numbers floating up, HP bars draining with
   a spring + delayed "chip" trail, screen-shake on crit, jutsu name callout
   banners, charge orbs pulsing.
3. **Quiz** — countdown ring, correct = green burst + streak flourish, wrong =
   shake + reveal correct, smooth question-to-question transitions, a streak-fire
   escalation.

## Verify

`npm run dev` is already running on **http://localhost:3001**. Drive each game to
its end state. (A dev-only "1 Issue" hydration badge is pre-existing — a browser
extension mutating `<html>`, unrelated to games. Ignore it.) Keep `npx tsc
--noEmit` clean (ignore stale `.next/` route-type errors).
