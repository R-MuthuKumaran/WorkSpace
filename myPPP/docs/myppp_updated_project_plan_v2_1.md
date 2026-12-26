# Project Plan: **myPPP** *(Project Pilot Proposer)*

**Version:** 2.1 (Locked & Repo-Ready for Antigravity)  
**Last Updated:** December 26, 2026  
**Target Event:** 48-Hour Solo Hackathon  
**Submission Deadline:** Monday, 28 Dec 2026, 10:00 AM IST (05:30 AM CET)  
**Deployment Pipeline:** Antigravity → GitHub → Vercel  

---

## 1. Executive Summary
**myPPP** is a minimalist, high-polish, 3-screen web application that acts as the senior business partner a solo freelance web designer doesn't have in the room. It converts raw client discovery notes into a clean, scope-proof, print-ready landing page proposal through a **human-in-the-loop** workflow.

---

## 2. Locked Design System
* **Theme:** Slate Dark (`#1D252D` canvas, `#25303B` elevated cards, `#344250` hairline borders)
* **Typography:** `Inter` (Google Fonts; italic-bold ***`my`*** in the **`myPPP`** wordmark)
* **Primary Brand Accent:** Orange-Red `#FF4500` (hover: `#FF5E22`)
* **Semantic Badges:**
  * Ambiguity / Speak Up / Ask Client: Amber `#FBBF24`
  * Indirect / Intangible: Indigo `#818CF8`
  * Approved / Add Assumption / Value-Add: Emerald `#34D399`
  * Out of Scope: Crisp Light Slate / White `#E2E8F0` / `#FFFFFF`
* **Proposal Exception (Screen 3):** Crisp `#FFFFFF` white-paper sheet floating on `#1D252D` slate with `#E2E8F0` hairline section dividers and `#FF4500` top accent bar and section numbers (`01`–`07`).

---

## 3. What Changed Since v1 (Consolidated Decisions)

### Screen 1 — Brief In (`screen1_mockup.html`)
* Prominent centered **`myPPP Project Pilot Proposer`** header.
* Project Type locked to **`Landing Page`** for MVP (`Web App · Soon`, `E-Commerce · Soon`, `Personal Branding · Soon` disabled).
* Multi-currency rate selector (`USD($)`, `EUR(€)`, `GBP(£)`, `INR(₹)`) displayed everywhere in the exact format **`85 USD($) / hr`**.
* One-click zero-API sample loaders (**Maison Dorée Bakery** and **PulseLoop AI Ring**).

### Screen 2 — Analysis Review (`screen2_mockup.html`)
* **Clean Navigation:** Replaced the `1 ─ 2 ─ 3` stepper with **`← Back to the Brief`** on the left, centered wordmark, and empty right side (removed duplicate top-bar `Proposal →` link so the sticky bottom **`Build Proposal →`** button is the single forward CTA).
* **Unified Accordion Layout:** Single centered collapsible accordion (`max-w-3xl mx-auto`) for **both desktop and mobile** (zero horizontal scroll).
* **Mutually Exclusive + Click-to-Collapse-All:** `Requirements` opens by default; opening another section auto-collapses the previous one; **clicking the currently open section collapses it so all 3 can stay closed simultaneously**.
* **Symmetrical Manual Additions:** Added dashed **`+ Add Requirement`**, **`+ Add Ambiguity`**, and **`+ Add Value-Add`** buttons across all 3 sections.
* **Interactive Semantic Tagging:** Clickable **`Direct` ↔ `Indirect`** and **`Tangible` ↔ `Intangible`** pill toggles on every requirement (including manually added ones, defaulting to `Direct` + `Tangible`).
* **High-Visibility Ambiguity Actions + Reset:** Unselected **`Ask Client`** (amber), **`Add Assumption`** (emerald), and **`Out of Scope`** (light-slate/white) buttons now have distinct semantic borders and soft tints even before selection. Once resolved, a one-tap **`Reset`** link appears beside the `Resolved` badge (and clicking the active button again also returns it to `Pending`).

### Screen 3 — White-Paper Proposal & PDF Export (`screen3_mockup.html`)
* **Clear Back Navigation:** Top-left link updated to **`← Edit Analysis Review`** (routes directly to Screen 2).
* **Inline Editable Metadata:** Clickable `Prepared By` and `Prepared For` fields with dashed hover underlines that print as clean static text.
* **Editorial Hairline Dividers:** Subtle `1px solid #E2E8F0` horizontal rules between sections (`.proposal-section + .proposal-section`) for a calm, consulting-firm finish without heavy card borders or orphan dividers.
* **Dynamic Section Re-Indexing:** Empty sections auto-hide and remaining sections re-index cleanly (`01`, `02`, `03`...). **Estimated Timeline & Next Steps** renders as `Est. Duration:` plus a 4-card `Step 1`–`Step 4` grid.
* **Print-Ready PDF & Clipboard Export:**
  * **`Copy Summary`** outputs clean plain text for email/Telegram/WhatsApp.
  * **`Save as PDF`** hides UI chrome, preserves colors (`print-color-adjust: exact`), avoids splitting sections (`break-inside: avoid`), and dynamically sets `document.title` to `myPPP-[Client]-Proposal` before calling `window.print()`.

### AI Data Contract & Backend Orchestration (`myPPP_PRD.md` v2.1)
* **Single AI Call Architecture:** At most **one** Gemini API call per brief (`POST /api/analyze` on Screen 1 → Screen 2). Unedited sample briefs load local JSON with zero API calls. Screens 2 and 3 are **100% client-side** (`localStorage`) with deterministic pricing (`hours × hourly_rate`).
* **Updated JSON Schema:**
  * `estimated_hours` explicitly documented as **AI-estimated positive numbers** (never hardcoded).
  * Ambiguity `severity` locked to **`"high" | "medium" | "low"`**.
  * Expanded Value-Add categories (`Conversion | Trust | Retention | SEO | Operations | UX | Performance | Branding`).
  * Client-side fields (`included`, `resolution`, `included_as_addon`, `origin: "ai" | "manual"`) cleanly separated from the AI payload.

---

## 4. Repository Artifact Inventory

| File | Purpose | Status |
| :--- | :--- | :--- |
| `docs/myppp_final_prd_v2_1_locked.md` | Master PRD (v2.1) with tokens, flows, backend contract & JSON schema | Locked |
| `docs/myppp_updated_project_plan_v2_1.md` | This updated project plan & changelog | Locked |
| `screen1_mockup.html` | Interactive HTML blueprint for Screen 1 | Locked |
| `screen2_mockup.html` | Interactive HTML blueprint for Screen 2 | Locked |
| `screen3_mockup.html` | Interactive HTML blueprint for Screen 3 | Locked |
| `src/data/samples/maison-doree.json` | Zero-API sample brief & analysis | Locked |
| `src/data/samples/pulseloop.json` | Zero-API sample brief & analysis | Locked |
| `.env.example` | Server-side `GEMINI_API_KEY` template | Locked |
| `README.md` | Antigravity handoff & quick-start prompt | Locked |

---

## 5. Build & Execution Roadmap (48-Hour Sprint)

### Phase 1 — Repo Scaffold & Styling (Hrs 0–4)
* Initialize Vite + React + TypeScript + Tailwind CSS project.
* Configure `Inter` font and locked slate/orange-red tokens.
* Drop in all locked artifacts and sample JSON files.

### Phase 2 — Screen 1 & Backend Endpoint (Hrs 4–12)
* Implement Screen 1 matching `screen1_mockup.html`.
* Build Vercel Serverless function `api/analyze.ts` (`POST /api/analyze`) enforcing `myPPP_PRD.md` Section 6 JSON output.
* Wire zero-API bypass for unedited `Maison Dorée` and `PulseLoop` samples.

### Phase 3 — Screen 2 Interactive Scope Review (Hrs 12–24)
* Implement unified mutually-exclusive accordion with click-to-collapse-all.
* Wire inline editing, semantic tag toggles, manual `+ Add` across all 3 sections, high-visibility ambiguity actions with `Reset`, and deterministic live totals.
* Persist full state in `localStorage`.

### Phase 4 — Screen 3 White-Paper Proposal & Print (Hrs 24–32)
* Implement floating white-paper sheet matching `screen3_mockup.html` with `#E2E8F0` hairline dividers and dynamic re-indexing.
* Wire inline editable `Prepared By` / `Prepared For`, `Copy Summary`, and `Save as PDF` with dynamic `document.title`.

### Phase 5 — QA, Mobile Pass & Vercel Deploy (Hrs 32–40)
* Verify `375px` mobile layout, iOS input font safety (`≥ 16px`), zero horizontal scroll, and real browser PDF output.
* Set `GEMINI_API_KEY` in Vercel environment variables and deploy production URL.
* Record hackathon demo walkthrough using `PulseLoop` and a live custom brief.