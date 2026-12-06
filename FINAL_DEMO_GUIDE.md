# DentalVis — Final Demo Guide (`v1.9.1`)

## 1. Prerequisites & Local Launch

From the repository root (`DentalViz/`):

```powershell
# 1. Install dependencies (if not already installed)
pnpm install

# 2. Build workspace packages and Next.js production bundle
pnpm --filter @dentalvis/database build
pnpm --filter @dentalvis/common build
pnpm --filter @dentalvis/ui build
pnpm --filter web build

# 3. Start the production server locally
pnpm --filter web exec next start -p 3100
```

Open `http://localhost:3100` in a modern WebGL-capable browser.

*(Note: No PostgreSQL database server or login credentials are required to run the public educational website showcase `/` -> `/home` -> `/explore` -> `/procedures/[slug]` -> `/symptoms`.)*

---

## 2. Guided Demonstration Walkthrough

### Step 1 — Bilingual Welcome Page (`/`)
1. Open `http://localhost:3100/`.
2. Locate the pill-shaped sliding **EN / தமிழ்** language switch in the top-right header.
3. Click **தமிழ்**: verify the indicator thumb glides smoothly to the right, switching all headings, badges, CTAs (`தொடங்குங்கள் ->`), and visual inspection preview copy into Tamil.
4. Click **EN** (or toggle with keyboard `ArrowLeft` / `ArrowRight`) to switch back to English, then click **Get Started ->** to enter `/home`.

### Step 2 — Visual Home Dashboard & Search (`/home`)
1. Review the Liquid Glass hero banner featuring dental anatomy artwork and the embedded procedure search input.
2. Type a query such as `Root Canal`, `Crown`, or `Implant` in the dashboard search bar to preview live matching procedures and jump directly to a procedure guide.
3. Scroll through **Popular Specialties** (each backed by bespoke raster imagery) and **Featured Learning Content** (click any play overlay to inspect the click-to-load YouTube educational video embed).

### Step 3 — Category-First Procedures Browsing (`/explore` and `/explore/[category]`)
1. Select **Procedures** in the top navigation bar to open `/explore`.
2. Verify the initial category-first view displays cards rather than a flat list of 48 treatments:
   - **Specialties (15)** tab: inspect distinct clinical visuals across all 15 dental specialties (`Preventive Dentistry`, `Restorative Dentistry`, `Endodontics`, `Periodontics`, etc.).
   - **Care Topics (6)** tab: switch tabs and inspect all 6 patient-oriented care categories (`Pain & Sensitivity`, `Broken or Chipped Teeth`, `Gums & Bleeding`, `Missing Teeth`, `Tooth Alignment`, `Dental Appearance`).
3. Click any category card (e.g., **Endodontics** -> `/explore/endodontics`) to view the category hero banner, inline category search, and filtered procedure cards.

### Step 4 — Interactive 3D Anatomy & Video Procedure Page (`/procedures/[slug]`)
1. Open `/procedures/root-canal-treatment` (or any of the 48 procedures, such as `/procedures/dental-crowns`, `/procedures/single-dental-implant`, or `/procedures/clear-aligners`).
2. Inside the **Interactive 3D Anatomy** stage:
   - Drag with the pointer/finger to orbit the tooth model; scroll or pinch to zoom.
   - Click different anatomical **Structure Chips** below or beside the canvas to focus the camera and display the bilingual structure info card.
   - Toggle **Pins** (`On`/`Off`) and **Layers** cutaway controls, select camera presets, and click **Reset** to restore the framing.
3. Switch the header **EN / தமிழ்** switch to **தமிழ்** directly on the procedure page:
   - Verify the URL remains on `/procedures/root-canal-treatment`.
   - Verify the page title, step-by-step guide, 3D overlay labels, structure chips, and structure explanation card update cleanly to Tamil.
   - Refresh the page (`F5`) and verify Tamil remains selected via `localStorage` (`dentalvis_user_lang`).
4. Scroll to the educational video section and verify the matching YouTube educational video card displays its thumbnail and accurate runtime, loading YouTube scripts only after clicking Play.

### Step 5 — Oral Symptoms & Triage (`/symptoms`)
1. Navigate to **Symptoms** in the top navigation bar (`/symptoms`).
2. Inspect the 5 visual symptom cards (`Toothache & Swelling`, `Sensitivity to Cold/Hot`, `Bleeding or Swollen Gums`, `Chipped, Cracked, or Knocked-Out Tooth`, `Loose Crown, Filling, or Missing Tooth`) and verify clicking related links opens the corresponding procedure guides.
3. Test the emergency triage video preview (`Recognizing Dental Emergencies vs. Routine Discomfort`).

### Step 6 — Responsive Viewport Check
1. Open Browser DevTools Device Toolbar and test across:
   - **Desktop (`1440×900`)**
   - **Tablet (`768×1024`)** — confirm clean navbar alignment without horizontal overlap or scrolling in both `EN` and `தமிழ்`
   - **Mobile (`390×844` and `360×800`)** — confirm compact header `EN / தமிழ்` switch, touch drawer menu, and responsive 3D viewer performance
