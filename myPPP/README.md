# myPPP — Project Pilot Proposer

**myPPP** turns messy client discovery notes into a clear, scope-proof landing page proposal through a guided 3-screen Human-in-the-Loop workflow.

## Tech Stack
* **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
* **Backend:** Vercel Serverless Function (`api/analyze.ts` → `POST /api/analyze`)
* **AI:** Google Gemini API (`gemini-2.5-flash` with structured JSON output)
* **Testing:** Vitest (`npm test`)

## 3-Screen Flow
1. **Screen 1 (`src/components/Screen1Brief.tsx`):** Paste a client brief or load a zero-API sample (`Maison Dorée` / `PulseLoop`), set hourly rate + currency (`USD($)`, `EUR(€)`, `GBP(£)`, `INR(₹)`), and click **Analyze Brief →**.
2. **Screen 2 (`src/components/Screen2Review.tsx`):** Mutually-exclusive accordion review (`Requirements`, `Ambiguities`, `Value-Adds`) with inline editing, `Direct ↔ Indirect` and `Tangible ↔ Intangible` tag toggles, manual `+ Add` items, ambiguity resolution (`Ask Client`, `Add Assumption`, `Out of Scope`, `Reset`), Value-Add category dropdown, and live deterministic pricing (`hours × hourly_rate`).
3. **Screen 3 (`src/components/Screen3Proposal.tsx`):** White-paper proposal preview with inline editable `Prepared By` / `Prepared For`, auto-hiding empty sections with dynamic `01`–`07` re-indexing, 4-card timeline step grid, **Copy Summary**, and **Save as PDF** (`@media print` + `myPPP-[Client]-Proposal` filename).

## Local Development & Scripts
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your server-side `GEMINI_API_KEY`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Available scripts:
   * `npm run dev` — Start Vite dev server (frontend + zero-API sample flows)
   * `npm test` — Run Vitest unit tests (`src/utils/pricing.test.ts`, `src/utils/proposalExport.test.ts`, `api/analyze.test.ts`)
   * `npm run typecheck` — Run `tsc --noEmit`
   * `npm run build` — Build production bundle (`dist/`)

## Deployment (GitHub → Vercel)
1. Push this repository to GitHub (`.env.local` is ignored by `.gitignore`).
2. Import the repository in Vercel (framework preset: **Vite**).
3. Add `GEMINI_API_KEY` in **Project Settings → Environment Variables** and deploy.
