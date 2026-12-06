# DentalVis — Final Architecture (`v1.9.1`)

## 1. System Overview

DentalVis is a bilingual (English and Tamil / தமிழ்) interactive dental patient education and clinical visualization platform built on a TypeScript Turborepo monorepo (`pnpm@11.15.1`, Next.js `15.2.0` App Router, React `19.0.0`, Tailwind CSS `4.x`, React Three Fiber `^9.8.2`, Drei `^10.7.9`, Three.js `^0.187.0`, and Prisma `^6.4.1`).

The platform pairs approachable, plain-language oral health education with category-first procedure browsing, symptom guidance, curated YouTube educational embeds, and 48 per-procedure interactive 3D anatomical models with localized annotations.

---

## 2. Monorepo Workspace Layout

| Workspace Package | Directory | Responsibility |
| --- | --- | --- |
| `web` | `apps/web` | Next.js App Router frontend, Liquid Glass UI, bilingual routes, 3D WebGL viewer, local media assets, and governance route handlers |
| `@dentalvis/common` | `packages/common` | Canonical procedure catalogue data (48 procedures across 15 specialties and 6 care topics), TypeScript contracts, shared bilingual structures, and constants |
| `@dentalvis/ui` | `packages/ui` | Shared UI primitives (`Container`, `Button`, etc.) consumed across the web application |
| `@dentalvis/database` | `packages/database` | Prisma schema (`prisma/schema.prisma`), PostgreSQL repositories, clinical governance services, and Vitest test suites (`packages/database/test/`) |

---

## 3. Application Routing Architecture

The web application preserves a clean 3-tab primary navigation (`Home`, `Procedures`, `Symptoms`) inside a fixed sticky Apple Liquid Glass navigation bar (`apps/web/src/components/Navbar.tsx`):

| Route | Type | Purpose |
| --- | --- | --- |
| `/` | Static | Bilingual Welcome landing screen with animated tooth-structure preview card and direct entry to `/home` |
| `/home` | Static | Image-driven patient visual education dashboard with live procedure search, quick-entry cards, popular specialties, featured YouTube learning cards, and continue-exploring CTA |
| `/explore` | Dynamic | Category-first procedure directory switching between **Specialties (15)** and **Care Topics (6)** without rendering an overwhelming flat 48-card wall |
| `/explore/[category]` | Dynamic | Dedicated specialty or care-topic page with hero illustration, category search/filtering, and scoped procedure cards |
| `/procedures/[slug]` | SSG (48 paths) | Complete bilingual procedure guide featuring interactive 3D anatomy viewer (`ProcedureAnatomy3D`), step-by-step timelines, preparation/recovery notes, and click-to-load YouTube educational video |
| `/symptoms` | Static | Common oral discomforts explorer with visual cards linked to underlying procedures plus an emergency vs. routine triage video section |
| `/api/governance/*` | Dynamic | Server-side governance API route handlers (`/api/governance/assignments`, `transitions`, `/coi`, `/reviews`) |

---

## 4. Bilingual State & Sliding Language Switch

- **Provider & Persistence (`apps/web/src/context/LanguageContext.tsx`):** Stores active locale (`'en' | 'ta'`) in React context and persists user preference cleanly in `localStorage` under `dentalvis_user_lang`.
- **Two-Position Sliding Control (`apps/web/src/components/LanguageSwitch.tsx`):**
  - Implements an accessible `role="radiogroup"` pill permanently rendering both `EN` and `தமிழ்`.
  - Uses a physically sliding indicator thumb (`data-testid="language-switch-thumb"`, `translate-x-0` for English, `translate-x-full` for Tamil) over a frosted Liquid Glass lens with a teal-to-deep-teal gradient (`#20B2AA` to `#164B50`), keyboard `ArrowLeft`/`ArrowRight` navigation, and `motion-reduce:transition-none` support.
  - Mounted in the Welcome header (`/`), desktop `Navbar` (`size="md"`), and mobile `Navbar` (`size="sm"`), syncing across viewports and preserving the current route without reloading.

---

## 5. Interactive 3D Anatomy Architecture (48 Models)

Located under `apps/web/src/components/3d/`:

- **Registry & Lazy Manifest Loading (`procedure3DRegistry.ts` & `data/PROCEDURE_MODEL_MAPPING.json`):** Maps all 48 canonical procedure slugs 1:1 to normalized `.glb` binaries (`apps/web/public/models/procedure-01-*.glb` through `procedure-48-*.glb`) and separate JSON manifests (`apps/web/src/components/3d/data/manifests/*.manifest.json`). Dynamic `import()` thunks ensure only the active procedure's manifest and `.glb` asset load on demand.
- **Manifest Adaptation (`manifestAdapter.ts`):** Normalizes coordinates, camera presets, bounding info, and bilingual anatomical structure annotations (`en` / `ta`) into `Procedure3DConfig`.
- **WebGL Rendering & Controls (`ProcedureAnatomy3D.tsx`, `ProcedureAnatomyCanvas.tsx`, `SceneEnvironment.tsx`, `ModelHost.tsx`, `CameraManager.tsx`, `AnatomyHotspots.tsx`, `AnatomyControlsOverlay.tsx`):**
  - Cached session WebGL capability check (`hooks/useWebGLSupport.ts`) prevents GPU context thrashing across route transitions.
  - Lighting combines HDRI `<Lightformer>` studio reflections with single-frame baked `<ContactShadows>` and adaptive mobile dynamic shadow scaling (`!isCompactViewport`) to keep mobile orbit performance fluid.
  - Overlay controls expose interactive structure chips, floating structure info cards (`data-testid="structure-info-card"`), camera preset views, `Reset`, `Pins` toggle, and `Layers` cutaway toggle in English and Tamil.
- **Clinical Governance Guardrail:** Every entry in `PROCEDURE_MODEL_MAPPING.json` retains `clinicallyApproved: false` and `clinicalReviewStatus: "PENDING_CLINICAL_REVIEW"` alongside `technicalValidationPassed: true`.

---

## 6. Global Media & Icon Architecture

- **Central Resolver (`apps/web/src/lib/mediaAssets.ts`):** Resolves all **15** specialty slugs (`getDepartmentImageSrc`), **6** care-topic slugs (`getCategoryImageSrc`), and **48** procedure slugs (`getProcedureImageSrc`) strictly to verified local raster JPEGs under:
  - `apps/web/public/images/departments/<slug>.jpg` (15 assets)
  - `apps/web/public/images/categories/<slug>.jpg` (6 assets)
  - `apps/web/public/images/procedures/<slug>.jpg` (48 assets)
- **Dashboard & Symptoms Visuals:** `/home` uses `apps/web/public/images/dashboard/` raster photography (`hero-dental-anatomy.jpg`, `featured-root-canal.jpg`, `featured-dental-crowns.jpg`, `featured-dental-implants.jpg`) alongside Liquid Glass UI badge SVGs (`quick-procedures.svg`, `quick-symptoms.svg`, `continue-compass.svg`). `/symptoms` uses distinct `.jpg` imagery from `categories/` and `procedures/`, plus `/images/departments/dental-trauma-emergency.jpg` for the emergency triage video poster.
- **Privacy-Preserving Video Embeds (`YouTubeClickToLoadPlayer.tsx`):** Displays local thumbnail imagery and runtime metadata first, deferring all external YouTube script/iframe loading until explicit user click and resetting playback state across procedure route transitions.
- **Browser & Touch Icons:** `apps/web/public/favicon.ico`, `apps/web/src/app/icon.png` (192x192), and `apps/web/src/app/apple-icon.png` (180x180), generated from `apps/web/public/brand/logo-mark.svg`, served cleanly as HTTP `200` static app icons.

---

## 7. Build & Deployment Configuration

- Root `vercel.json` configures `framework: "nextjs"`, `installCommand: "pnpm install"`, sequential workspace builds (`@dentalvis/database`, `@dentalvis/common`, `@dentalvis/ui`, `web`), and `"outputDirectory": ".next"` for Vercel projects whose Root Directory is set to `apps/web`.
