# Product Requirements Document (PRD): **myPPP**
*(myPPP — Project Pilot Proposer)*

**Version:** 2.1 (All 3 Screens, Backend Flow & AI Contract Locked)  
**Target Event:** 48-Hour Solo Hackathon  
**Submission Deadline:** Monday, 28 Dec 2026, 10:00 AM IST (05:30 AM CET)  
**Build & Hosting Path:** Antigravity → GitHub → Vercel  

---

## 0. Reference Artifacts (Single Source of Truth for Coding Agents)

**Coding Agent Directive:** Do **not** invent alternative layouts, color palettes, sample briefs, or data schemas. Wire these exact repository artifacts directly into the implementation:

| Artifact Path | Role in Build |
| :--- | :--- |
| `docs/myppp_final_prd_v2_1_locked.md` | Master specification (this document) — rules, tokens, flows, backend contract, schema |
| `screen1_mockup.html` | **Exact visual & interaction blueprint** for Screen 1 (header hierarchy, slate/orange-red tokens, multi-currency selector, sample links, button states) |
| `screen2_mockup.html` | **Exact visual & interaction blueprint** for Screen 2 (unified mutually-exclusive accordions, click-to-collapse-all, clickable semantic tag toggles, high-visibility ambiguity buttons + `Reset`, manual `+ Add` buttons, sticky live-pricing bar) |
| `screen3_mockup.html` | **Exact visual & interaction blueprint** for Screen 3 (floating white-paper sheet, inline editable `Prepared By`/`Prepared For`, editorial `#E2E8F0` hairline section dividers, `Copy Summary`, `@media print` PDF export with dynamic filename) |
| `src/data/samples/maison-doree.json` | Pre-built Sample 1 (`brief_text` + `analysis` JSON) — zero API calls when unedited |
| `src/data/samples/pulseloop.json` | Pre-built Sample 2 (`brief_text` + `analysis` JSON) — zero API calls when unedited |
| `.env.example` | Server-side environment variable template (`GEMINI_API_KEY`) |

---

## 1. Product Overview

* **Product Name:** **`myPPP`** *(Project Pilot Proposer)*
* **One-line pitch:** **myPPP** is the senior business partner a solo freelance web designer doesn't have in the room—turning messy client call notes into a clear, scope-proof landing page proposal through a guided Human-in-the-Loop review.
* **Target User:** Solo / early-career freelance web designers who run client calls, design, and project-manage all alone.
* **Core MVP Product Principle:** **No dead-end clicks.** Every single button, toggle, or input the freelancer touches during review directly populates (or removes from) a concrete section of the final proposal.

---

## 2. Design & UX Direction (Slate Dark + Orange-Red System)

### Locked Design Tokens
* **Page background:** `#1D252D` (cool slate dark canvas)
* **Card / panel surface:** `#25303B` (elevated slate surface)
* **Subtle hairline border:** `#344250` (`1px solid`)
* **Primary text:** `#FFFFFF`
* **Secondary / muted text:** `#9BA8B5`
* **Title subtitle text:** `#CBD5E1`
* **Brand / CTA accent:** Orange-Red **`#FF4500`** (hover: **`#FF5E22`**)
* **Semantic Badges (muted dark tints):**
  * **Ambiguity / Speak Up / Ask Client:** Amber / Yellow-Gold (`#FBBF24`)
  * **Indirect / Intangible:** Indigo (`#818CF8`)
  * **Approved / Add Assumption / Value-Add:** Emerald (`#34D399`)
  * **Out of Scope:** Light Slate / White (`#E2E8F0` / `#FFFFFF`)
* **Proposal Preview Exception (Screen 3):** Crisp **white-paper sheet** (`#FFFFFF` bg, `#0F172A` text, `#E2E8F0` hairline section dividers) floating on the `#1D252D` canvas, with `#FF4500` top accent bar and section numbers (`01`–`07`).

### Typography & Mobile-First Rules
* **Font:** `Inter` (Google Fonts, including Italic Bold for ***`my`***).
* **Mobile-First Responsive Web App:** Seamless from `375px` to desktop with zero horizontal scroll.
* **iOS Safari Safety:** Minimum `16px` font size on all `<input>`, `<select>`, and `<textarea>` elements.

---

## 3. Core User Flow (3 Linear Screens)

### Screen 1: Client Brief In *(Locked — matches `screen1_mockup.html`)*
* **Slim Centered Header:** Prominent **`myPPP`** (`text-2xl sm:text-3xl font-extrabold text-[#FF4500]`, with ***`my`*** italic) + **`Project Pilot Proposer`** (`text-lg sm:text-xl font-medium text-[#CBD5E1]`).
* **Tagline:** *"From Brief to Proposal in just 3 steps"* (`text-xl sm:text-2xl font-semibold text-white`).
* **Single Elevated Card:** Project Type pills (`Landing Page` active; `Web App · Soon`, `E-Commerce · Soon`, `Personal Branding · Soon` disabled), `CLIENT BRIEF` textarea with `Maison Dorée · PulseLoop` sample links, multi-currency rate input (`USD ($)`, `EUR (€)`, `GBP (£)`, `INR (₹)` + default `85`), `Applied across upto Proposal:` preview, and **`Analyze Brief →`** CTA.

### Screen 2: Analysis Review *(Locked — matches `screen2_mockup.html`)*
* **Top Bar:** Left **`← Back to the Brief`** | Center **`myPPP Project Pilot Proposer`** | Right empty (no duplicate Proposal link).
* **Context Strip:** `Analysis Review · [Project Title]` + rate badge **`85 USD($) / hr`**.
* **Unified Accordion Layout (identical on desktop & mobile):**
  * Mutually exclusive: opening one section auto-collapses the others.
  * **Click-to-collapse-all:** clicking the currently open header collapses it so all 3 can stay closed.
  * **`Requirements`** opens by default on load; **`Ambiguities`** and **`Value-Adds`** start collapsed.
* **Manual Addition in All 3 Sections:** Dashed **`+ Add Requirement`**, **`+ Add Ambiguity`**, and **`+ Add Value-Add`** buttons at the bottom of each section.
* **Requirements:** Clickable **`Direct` ↔ `Indirect`** and **`Tangible` ↔ `Intangible`** tag toggles, inline editing, **`Included`/`Excluded`** toggle, editable hours + live total.
* **Ambiguities ("Speak Up"):** Always-visible semantic-bordered buttons (**`Ask Client`** amber, **`Add Assumption`** emerald, **`Out of Scope`** light-slate/white). Selecting marks card **`Resolved`** and reveals a **`Reset`** link (clicking the active button again also resets to **`Pending`**).
* **Value-Adds:** Category dropdown, inline editing, **`Include as Add-on`** toggle, editable hours + live optional price.
* **Sticky Bottom Bar:** Live deterministic `Core` + `Add-ons` totals, amber pending badge, and single **`Build Proposal →`** CTA.

### Screen 3: White-Paper Proposal & Export *(Locked — matches `screen3_mockup.html`)*
* **Top Bar:** Left **`← Edit Analysis Review`** (routes to **Screen 2**) | Center **`myPPP Project Pilot Proposer`** | Right empty.
* **White-Paper Sheet:** Floating `#FFFFFF` document with `4px` `#FF4500` top accent bar, inline editable **`Prepared By`** / **`Prepared For`** fields (dashed underline on hover, clean static text on print), 3-card summary strip, and `#E2E8F0` hairline dividers between sections (`.proposal-section + .proposal-section`).
* **Dynamic Section Re-Indexing:** Empty sections (e.g., no `Out of Scope` items) auto-hide and remaining sections re-index cleanly (`01`, `02`, `03`...). **Estimated Timeline & Next Steps** renders as `Est. Duration:` plus a 4-card `Step 1`–`Step 4` grid (`Kickoff & confirm open questions`, `Design & copy`, `Build & QA`, `Launch`).
* **Sticky Bottom Bar (`print:hidden`):** **`Copy Summary`** (plain-text clipboard export) and **`Save as PDF`** (sets `document.title` to `myPPP-[Client]-Proposal` before calling `window.print()`).

---

## 4. Technical Architecture & Secrets

* **Stack:** React + TypeScript + Tailwind CSS (Vite) · Vercel Serverless (`POST /api/analyze`) · Google Gemini API.
* **Secrets:** `GEMINI_API_KEY` stays strictly server-side inside Vercel Serverless (`api/analyze.ts`). Never prefix with `VITE_` or expose to the browser.
* **Deterministic Pricing:** AI returns `estimated_hours` only. TypeScript calculates every line item, `core_total`, and `addons_total` (`hours × hourly_rate`).
* **State Persistence:** All state (brief, rate, currency, requirements, ambiguities, value-adds, `Prepared By`/`Prepared For`) persists in `localStorage`.

---

## 5. Backend & AI Orchestration Flow (Brief → Review → Proposal)

The entire app makes **at most ONE AI call per brief**, keeping the human review and proposal editing completely instant and predictable:

| Stage / User Action | Backend / AI Action | Why It's Designed This Way |
| :--- | :--- | :--- |
| **Screen 1: Load sample (`Maison Dorée` / `PulseLoop`)** | None (local JSON loaded into textarea) | Instant UX, zero latency |
| **Screen 1 → 2: Click `Analyze Brief →` (unedited sample)** | **Zero API calls.** Simulate ~1s loading state, serve pre-built `analysis` JSON from `src/data/samples/*.json`, hydrate `localStorage` state, navigate to Screen 2. | Guarantees rock-solid hackathon demos with no rate-limit risk |
| **Screen 1 → 2: Click `Analyze Brief →` (custom or edited brief)** | Frontend calls `POST /api/analyze` (`{ brief_text, project_type: "landing_page" }`). Serverless function validates length (max 15,000 chars), calls Gemini with structured JSON output enforcing the Section 6 contract, validates schema, returns JSON. | Single structured call; keeps API key private |
| **Screen 2: Edit, toggle tags, add manual items, resolve ambiguities, adjust hours** | **100% client-side (`localStorage`).** Zero backend or AI calls. Pricing recalculates deterministically via `hours × hourly_rate`. | Instant feedback, zero hallucinated numbers |
| **Screen 2 → 3: Click `Build Proposal →`** | **100% client-side.** Filters `Included` requirements, `Included as Add-on` value-adds, and routes resolved ambiguities (`Ask Client` → Open Questions, `Add Assumption` → Agreed Assumptions, `Out of Scope` → Out of Scope), auto-hiding empty sections and re-indexing `01..07`. | Zero latency, zero surprise text changes |
| **Screen 3: Edit `Prepared By`/`For`, `Copy Summary`, `Save as PDF`** | **100% client-side.** Updates `localStorage`, formats plain-text summary for clipboard, or sets `document.title` and triggers `window.print()`. | Works offline once analyzed |

---

## 6. AI Output JSON Data Contract

### Structured Response from `POST /api/analyze`
```json
{
  "project_title": "string",
  "client_name": "string",
  "overview_summary": "string",
  "requirements": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "explicitness": "direct | indirect",
      "type": "tangible | intangible",
      "source_quote": "string (empty string for manual additions)",
      "estimated_hours": "number (AI-estimated per task complexity; user-editable)"
    }
  ],
  "ambiguities": [
    {
      "id": "string",
      "gap_title": "string",
      "risk_note": "string",
      "question_to_ask": "string",
      "suggested_assumption": "string",
      "source_quote": "string (empty string for manual additions)",
      "severity": "high | medium | low"
    }
  ],
  "recommendations": [
    {
      "id": "string",
      "title": "string",
      "category": "Conversion | Trust | Retention | SEO | Operations | UX | Performance | Branding",
      "client_value": "string",
      "estimated_hours": "number (AI-estimated per upgrade effort; user-editable)"
    }
  ]
}
```

### Client-Side State Fields (Managed Strictly in React / `localStorage`)
* `requirements[]`: `included: boolean` (default `true`), `origin: "ai" | "manual"`
* `ambiguities[]`: `resolution: "pending" | "ask_client" | "add_assumption" | "out_of_scope"` (default `"pending"`), `origin: "ai" | "manual"`
* `recommendations[]`: `included_as_addon: boolean` (default `false` for AI items, `true` for manual additions), `origin: "ai" | "manual"`