# DentalVis — Phase F Production Polish & Deployment Verification Report

**Repository:** `hariiii8/DentalVis`  
**Branch:** `master`  
**Baseline Commit Tested:** `a425b96` (`feat(3d): integrate all 48 interactive dental procedure models`)  
**Verification Date:** `2026-12-06`  

---

## 1. Verification Level Distinction

To maintain strict reporting accuracy, each layer is evaluated independently:

| Verification Layer | Status | Scope & Method |
| --- | --- | --- |
| **File & Manifest Integrity** | **Verified (48/48)** | Disk existence of all 48 normalized `.glb` binaries, 48 manifests, 174 bilingual structures, and `clinicallyApproved: false` / `PENDING_CLINICAL_REVIEW`. |
| **Browser Rendering (WebGL)** | **Verified (48/48)** | Production Next.js server (`next start -p 3100`) in headless Chrome with active GPU WebGL canvas rendering (`102 KB–270 KB` non-blank canvas screenshots across all 48 routes). |
| **Interactive & Bilingual Behaviour** | **Verified (48/48)** | Automated Chromium checks on all 48 procedures for 1:1 GLB HTTP `200`, zero preload, structure chip selection, floating info card, camera preset (`Close-Up`), `Reset`, `Pins` ON/OFF, `Layers` toggle, and Tamil (`தமிழ்`) UI + annotation switching. |
| **Vercel Live Production Deployment** | **Unverified / Not Accessible** | No Vercel CLI / `.vercel` link exists locally; GitHub Deployments API returned `[]`; candidate URLs (`https://dentalvis.vercel.app/home`, `https://dental-vis.vercel.app/home`, `https://dentalvis-web.vercel.app/home`) returned HTTP `404 DEPLOYMENT_NOT_FOUND`. |

---

## 2. Git & Deployment Baseline

- **Local Branch / HEAD:** `master` at `a425b96` matching `origin/master` (`a425b96f118bc6f716677573d292c06500bad7b8`).
- **Pre-existing Unrelated Workspace Work Preserved:** Untouched pre-existing modified/untracked files outside Phase E/F (`.env.example`, `apps/web/src/server/`, `apps/web/src/app/explore/[category]/page.tsx`, `apps/web/src/app/procedures/[slug]/page.tsx`, `packages/database/prisma/seed.ts`, `docs/`, etc.) were strictly preserved and excluded from commits.
- **Vercel Build Configuration Audited ([vercel.json](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/vercel.json)):**
  - `buildCommand`: `pnpm --filter @dentalvis/database build && pnpm --filter @dentalvis/common build && pnpm --filter @dentalvis/ui build && pnpm --filter web build`
  - `outputDirectory`: `.next`
- **Production URL Probed:** `https://dentalvis.vercel.app/home` (referenced in `docs/architecture/DENTALVIS_STATIC_DEPLOYMENT_GUIDE.md`) returned `404` (`x-vercel-error: DEPLOYMENT_NOT_FOUND`). Live Vercel deployment verification requires access to the active Vercel project dashboard/alias.

---

## 3. Issues Found & Targeted Fixes Applied (Task 7)

1. **Per-Session WebGL Capability Caching (`apps/web/src/components/3d/hooks/useWebGLSupport.ts`)**
   - *Finding:* Creating and immediately calling `WEBGL_lose_context.loseContext()` on every viewer mount caused transient WebGL context allocation races during rapid tab navigation.
   - *Fix:* Cached positive WebGL2/WebGL1 support results at module scope (`cachedSupport`) so subsequent procedure navigations reuse session capability detection without tearing down temporary GPU contexts.
2. **Mobile Dynamic Shadow Optimization (`apps/web/src/components/3d/ProcedureAnatomyCanvas.tsx` & `SceneEnvironment.tsx`)**
   - *Finding:* On `HIGH_LOAD_MOBILE` dual-arch scenes (71k–77k triangles, up to 84 draw calls), rendering real-time directional shadow maps every frame alongside baked `ContactShadows` dropped headless mobile (`390×844`) orbit FPS to `13–16 FPS` on the heaviest scenes.
   - *Fix:* Passed `shadows={!isCompactViewport}` (`< 768px`) and `enableDynamicShadows={!isCompactViewport}`, keeping the crisp studio `<Lightformer>` HDRI lighting and single-frame baked `<ContactShadows frames={1} resolution={256} />`. Mobile orbit FPS improved to **36–56 FPS** across all 9 `HIGH_LOAD_MOBILE` models without reducing GLB mesh detail.
3. **YouTube Player State Reset on Soft Navigation (`apps/web/src/components/YouTubeClickToLoadPlayer.tsx`)**
   - *Finding:* `isPlaying` and `liveDuration` state initialized only on mount, creating risk of stale embed state if React reused the instance across procedure route transitions.
   - *Fix:* Added a `useEffect` resetting `isPlaying` to `false` and `liveDuration` to `durationText || null` whenever `videoId` or `durationText` changes.
4. **Explicit Viewer Testability Selectors (`ProcedureAnatomy3D.tsx` & `AnatomyControlsOverlay.tsx`)**
   - *Fix:* Added `data-testid="anatomy-3d-stage"` and `data-testid="structure-info-card"` so automated checks isolate viewer UI cleanly from page footer headings.

---

## 4. All 48 Procedure Models Verification Matrix (Desktop `1440×900`)

- **Aggregate Summary:** `48/48` manifests valid; `47/48` passed initial batch zero-console-error check and `root-canal-treatment` (`01`) passed isolated interactive/network/page-error check (`0` failed HTTP responses, `0` page errors; the single `console` 404 on first context visit was Chromium's internal `/favicon.ico` request because the repo has no `favicon.ico`).
- **On-Demand Isolation:** Every route fetched strictly **1** matching `.glb` asset (`HTTP 200`), with TTI ranging **1,857 ms – 8,190 ms** (median **2,279 ms**) and GLB transfer ranging **63 ms – 1,202 ms** (median **154 ms**).

| # | Procedure Slug | Mapped GLB Path | Structures | Desktop TTI | GLB Fetch | Canvas PNG | File Integrity | Browser Render | Interactive + EN/TA | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `root-canal-treatment` | `/models/procedure-01-root-canal-treatment.glb` | 8 | 8190 ms | 1202 ms | 227 KB | PASS | PASS | PASS | Batch had browser-level `/favicon.ico` 404 console msg; isolated re-check passed all controls (`0` failed requests/`0` page errors) |
| 02 | `dental-crowns` | `/models/procedure-02-dental-crowns.glb` | 6 | 4333 ms | 206 ms | 179 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 03 | `deep-cleaning-scaling` | `/models/procedure-03-deep-cleaning-scaling.glb` | 4 | 2915 ms | 149 ms | 184 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 04 | `single-dental-implant` | `/models/procedure-04-single-dental-implant.glb` | 7 | 2426 ms | 206 ms | 215 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 05 | `composite-dental-fillings` | `/models/procedure-05-composite-dental-fillings.glb` | 3 | 2609 ms | 160 ms | 125 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 06 | `routine-dental-cleaning-polishing` | `/models/procedure-06-routine-dental-cleaning-polishing.glb` | 3 | 4499 ms | 97 ms | 150 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 07 | `routine-tooth-extraction` | `/models/procedure-07-routine-tooth-extraction.glb` | 3 | 2657 ms | 202 ms | 186 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 08 | `wisdom-tooth-extraction` | `/models/procedure-08-wisdom-tooth-extraction.glb` | 5 | 2491 ms | 247 ms | 215 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 09 | `fixed-orthodontic-braces` | `/models/procedure-09-fixed-orthodontic-braces.glb` | 6 | 3146 ms | 269 ms | 162 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 10 | `professional-teeth-whitening` | `/models/procedure-10-professional-teeth-whitening.glb` | 2 | 2664 ms | 248 ms | 160 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 11 | `dental-sealants` | `/models/procedure-11-dental-sealants.glb` | 3 | 2694 ms | 115 ms | 119 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 12 | `topical-fluoride-treatment` | `/models/procedure-12-topical-fluoride-treatment.glb` | 2 | 2663 ms | 63 ms | 164 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 13 | `custom-night-guard-bruxism` | `/models/procedure-13-custom-night-guard-bruxism.glb` | 2 | 3702 ms | 157 ms | 148 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 14 | `sports-mouthguard-trauma-prevention` | `/models/procedure-14-sports-mouthguard-trauma-prevention.glb` | 2 | 2091 ms | 149 ms | 102 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 15 | `inlays-and-onlays` | `/models/procedure-15-inlays-and-onlays.glb` | 3 | 2426 ms | 154 ms | 166 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 16 | `direct-composite-bonding` | `/models/procedure-16-direct-composite-bonding.glb` | 3 | 1966 ms | 135 ms | 162 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 17 | `pulp-capping` | `/models/procedure-17-pulp-capping.glb` | 3 | 2509 ms | 148 ms | 195 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 18 | `endodontic-retreatment` | `/models/procedure-18-endodontic-retreatment.glb` | 5 | 2283 ms | 180 ms | 224 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 19 | `apicoectomy` | `/models/procedure-19-apicoectomy.glb` | 4 | 1966 ms | 158 ms | 177 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 20 | `internal-tooth-bleaching` | `/models/procedure-20-internal-tooth-bleaching.glb` | 4 | 2181 ms | 170 ms | 194 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 21 | `gingival-flap-surgery` | `/models/procedure-21-gingival-flap-surgery.glb` | 3 | 2669 ms | 155 ms | 197 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 22 | `gum-grafting` | `/models/procedure-22-gum-grafting.glb` | 3 | 2557 ms | 93 ms | 159 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 23 | `crown-lengthening` | `/models/procedure-23-crown-lengthening.glb` | 3 | 2162 ms | 108 ms | 144 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 24 | `frenectomy` | `/models/procedure-24-frenectomy.glb` | 4 | 1923 ms | 72 ms | 125 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 25 | `socket-preservation-bone-graft` | `/models/procedure-25-socket-preservation-bone-graft.glb` | 3 | 2446 ms | 137 ms | 192 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 26 | `alveolar-ridge-augmentation` | `/models/procedure-26-alveolar-ridge-augmentation.glb` | 3 | 2056 ms | 131 ms | 177 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 27 | `sinus-lift` | `/models/procedure-27-sinus-lift.glb` | 3 | 2524 ms | 126 ms | 172 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 28 | `dental-abscess-management` | `/models/procedure-28-dental-abscess-management.glb` | 3 | 1877 ms | 152 ms | 190 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 29 | `implant-supported-bridge` | `/models/procedure-29-implant-supported-bridge.glb` | 5 | 2176 ms | 174 ms | 221 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 30 | `full-arch-implant-restoration` | `/models/procedure-30-full-arch-implant-restoration.glb` | 4 | 2007 ms | 210 ms | 150 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 31 | `complete-removable-dentures` | `/models/procedure-31-complete-removable-dentures.glb` | 4 | 2735 ms | 162 ms | 146 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 32 | `removable-partial-dentures` | `/models/procedure-32-removable-partial-dentures.glb` | 4 | 1857 ms | 131 ms | 161 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 33 | `full-mouth-rehabilitation` | `/models/procedure-33-full-mouth-rehabilitation.glb` | 4 | 2126 ms | 244 ms | 150 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 34 | `clear-aligners` | `/models/procedure-34-clear-aligners.glb` | 5 | 2052 ms | 221 ms | 151 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 35 | `palatal-expander` | `/models/procedure-35-palatal-expander.glb` | 4 | 2509 ms | 130 ms | 270 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 36 | `orthodontic-retainers` | `/models/procedure-36-orthodontic-retainers.glb` | 3 | 2058 ms | 208 ms | 159 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 37 | `pediatric-pulpotomy` | `/models/procedure-37-pediatric-pulpotomy.glb` | 3 | 2187 ms | 125 ms | 185 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 38 | `pediatric-stainless-steel-crowns` | `/models/procedure-38-pediatric-stainless-steel-crowns.glb` | 2 | 2191 ms | 143 ms | 166 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 39 | `pediatric-space-maintainers` | `/models/procedure-39-pediatric-space-maintainers.glb` | 3 | 2212 ms | 111 ms | 162 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 40 | `porcelain-veneers` | `/models/procedure-40-porcelain-veneers.glb` | 2 | 2064 ms | 126 ms | 147 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 41 | `gingival-recontouring` | `/models/procedure-41-gingival-recontouring.glb` | 3 | 2032 ms | 90 ms | 124 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 42 | `knocked-out-tooth-avulsion` | `/models/procedure-42-knocked-out-tooth-avulsion.glb` | 3 | 1904 ms | 147 ms | 174 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 43 | `emergency-broken-tooth-repair` | `/models/procedure-43-emergency-broken-tooth-repair.glb` | 3 | 2123 ms | 126 ms | 144 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 44 | `recement-dislodged-crown-bridge` | `/models/procedure-44-recement-dislodged-crown-bridge.glb` | 3 | 2279 ms | 555 ms | 178 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 45 | `nitrous-oxide-inhalation-sedation` | `/models/procedure-45-nitrous-oxide-inhalation-sedation.glb` | 4 | 2549 ms | 217 ms | 145 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 46 | `oral-sedation` | `/models/procedure-46-oral-sedation.glb` | 4 | 2050 ms | 206 ms | 129 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 47 | `intravenous-dental-sedation` | `/models/procedure-47-intravenous-dental-sedation.glb` | 4 | 2195 ms | 251 ms | 128 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |
| 48 | `recurrent-aphthous-ulcer-care` | `/models/procedure-48-recurrent-aphthous-ulcer-care.glb` | 4 | 2100 ms | 142 ms | 120 KB | PASS | PASS | PASS | All controls, EN/TA & GLB 200 verified |

---

## 5. Real-World Performance & `HIGH_LOAD_MOBILE` Telemetry (Task 3)

### Non-Viewer Preload Check
- `/home`: `0` `.glb` requests
- `/explore`: `0` `.glb` requests
- `/symptoms`: `0` `.glb` requests

### 9 `HIGH_LOAD_MOBILE` Models (`390×844` Mobile Viewport, Post-Fix)

| Procedure Slug | Mobile TTI | Active Orbit FPS | Layout Overflow |
| --- | --- | --- | --- |
| `fixed-orthodontic-braces` | 2137 ms | 36 FPS | PASS (no overflow) |
| `professional-teeth-whitening` | 1827 ms | 45 FPS | PASS (no overflow) |
| `full-arch-implant-restoration` | 1914 ms | 56 FPS | PASS (no overflow) |
| `full-mouth-rehabilitation` | 1756 ms | 43 FPS | PASS (no overflow) |
| `clear-aligners` | 2199 ms | 46 FPS | PASS (no overflow) |
| `orthodontic-retainers` | 1877 ms | 44 FPS | PASS (no overflow) |
| `nitrous-oxide-inhalation-sedation` | 1682 ms | 44 FPS | PASS (no overflow) |
| `oral-sedation` | 1950 ms | 45 FPS | PASS (no overflow) |
| `intravenous-dental-sedation` | 1859 ms | 44 FPS | PASS (no overflow) |

*(Pre-fix baseline measured `13–41 FPS` and `4,565–5,835 ms` TTI across the same 9 models.)*

### Repeated Toggle & Sequential Navigation Memory Cleanup
- **3× Repeated `2D Illustration` <-> `3D Interactive` Toggle (`fixed-orthodontic-braces`):** JS Heap `24.9 MB` -> `24.8 MB` -> `29.7 MB`, `0` console/page errors.
- **4-Procedure Sequential Navigation (`root-canal-treatment` -> `dental-crowns` -> `clear-aligners` -> `single-dental-implant`):** JS Heap `22.5 MB` -> `27.0 MB` -> `27.6 MB` -> `30.2 MB`, `0` errors, `useGLTF.clear` + geometry/material disposal executed on unmount.

---

## 6. Video & 3D Coexistence Results (Task 4)

Tested on procedure detail pages containing both YouTube videos and interactive 3D anatomy (`root-canal-treatment`, `dental-crowns`, `clear-aligners`):

- **Click-to-Load Privacy:** `0` YouTube iframes mounted prior to user click across all tested pages.
- **Duration Synchronization:** `YouTubeClickToLoadPlayer` renders verified canonical durations (`00:32` for `root-canal-treatment`, `00:38` for `dental-crowns`, `02:51` for `clear-aligners`) and refreshes via `event.target.getDuration()` on YT player `onReady` / `onStateChange` without fabricated estimates.
- **Layout Coexistence & Interaction:** Bounding boxes showed `0` overlap between video player and 3D canvas; clicking Play mounted the YouTube container (`postPlayYtContainer >= 1`) while `Close-Up` camera controls remained responsive with `0` JS errors.

---

## 7. Responsive & Bilingual QA (Task 5)

- **Viewports Checked:** Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`), Small Mobile (`360×800`).
- **Routes Checked:** `/`, `/home`, `/explore`, `/explore/endodontics`, `/explore/pain-and-sensitivity`, `/symptoms`, `/procedures/root-canal-treatment`, `/procedures/clear-aligners`.
- **Result:** **32 / 32** viewport-route checks passed with **0** HTTP errors, **0** horizontal overflow, and **0** clipped viewer controls.
- **English / Tamil Localization:** Verified across all 48 models that toggling `தமிழ்` updates viewer HUD labels (`பார்வை:`, `அடுக்குகள்`, `மீட்டமை`, `பாகங்கள் (N)`), structure chips, and structure descriptions cleanly.

---

## 8. Clinical & Content Integrity (Task 6)

- `48 / 48` manifests carry `status.clinicallyApproved === false` and `status.clinicalApprovalStatus === "PENDING_CLINICAL_REVIEW"`.
- `174 / 174` anatomical structures contain complete English and Tamil labels and descriptions with `0` unresolved `${...}` template placeholders.
- Canonical procedure counts, categories, navigation, YouTube links, and Liquid Glass UI were preserved unchanged.

---

## 9. Build & Automated Test Suite Summary (Task 8)

- **`pnpm --filter @dentalvis/database build`:** PASS (`Prisma Client v6.19.3`).
- **`pnpm --filter @dentalvis/common build`:** PASS (`0` TypeScript errors).
- **`pnpm --filter @dentalvis/ui build`:** PASS (`0` TypeScript errors).
- **`pnpm --filter web typecheck`:** PASS (`0` TypeScript errors).
- **`pnpm --filter web build`:** PASS (compiled cleanly, `58/58` static/dynamic pages generated).
- **`pnpm --filter @dentalvis/database test` (`vitest run`):** `20 passed | 8 failed (28 files)` — `313 passed | 24 skipped | 8 failed` individual test assertions:
  - *4 Pre-Existing Environment Failures:* `auditLogImmutability.test.ts`, `governanceApiPipeline.test.ts`, `governancePersistenceIntegration.test.ts`, `sessionRevocationIntegration.test.ts` fail because PostgreSQL is not running at `localhost:5432`.
  - *4 Legacy Pre-Phase-E Placeholder Assertions:* `catalogueIntegrity.test.ts`, `procedureVisualizationInventory.test.ts`, `systemIntegration.test.ts`, `visualizationCoverage.test.ts` still assert the retired 5-model placeholder state (`molar-endodontic-anatomy.glb`, `deep-cleaning-periodontics.glb`, synchronous `readyProcedures.length === 5` and `IN_DEVELOPMENT === 43`). Kept untouched intentionally since Phase E moved all 48 procedures to lazy-loaded Phase D manifests.

---

## 10. Remaining Limitations

1. **Live Vercel Deployment Verification:** Cannot verify the live hosted build on Vercel from this environment because no active Vercel deployment URL returned HTTP `200` (candidate `*.vercel.app` domains returned `404 DEPLOYMENT_NOT_FOUND`) and Vercel CLI authentication is absent.
2. **Clinical Approval Status:** All 48 3D models remain `PENDING_CLINICAL_REVIEW` (`clinicallyApproved: false`) until formally signed off by clinical reviewers.
3. **Missing Root `/favicon.ico`:** The repository does not contain `favicon.ico` or `app/icon.*`, causing a browser-level `404` console notice on initial page load.
4. **Legacy Database Vitest 5-Model Assertions:** Four M6/M7 test suites in `packages/database` still check pre-Phase-E 5-model placeholder assumptions.
