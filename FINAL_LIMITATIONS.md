# DentalVis — Final Limitations & Known Boundaries (`v1.9.1`)

## 1. Clinical Review & Regulatory Status

- **Clinical Review Pending:** All 48 integrated 3D procedure models pass technical geometry/asset validation (`technicalValidationPassed: true`) but intentionally carry `clinicallyApproved: false` and `clinicalReviewStatus: "PENDING_CLINICAL_REVIEW"` inside `apps/web/src/components/3d/data/PROCEDURE_MODEL_MAPPING.json` and individual manifest JSON files. Formal licensed clinician review and approval are required prior to claiming clinical validation.
- **Strictly Educational Content:** DentalVis provides visual patient education and symptom awareness only; it does not diagnose oral disease, replace in-person dental examinations, or serve as an Electronic Health Record (EHR) or clinical booking portal.

---

## 2. Live Vercel Production Deployment Verification

- **No External Vercel Dashboard/CLI Access in Current Environment:** Neither a local `.vercel` project link nor Vercel CLI credentials are present in the workspace environment, and the GitHub Deployments API returned `[]`.
- **Candidate Production Domains Unreachable:** Probing previously documented candidate aliases (`https://dentalvis.vercel.app/home`, `https://dental-vis.vercel.app/home`, `https://dentalvis-web.vercel.app/home`) returned HTTP `404 DEPLOYMENT_NOT_FOUND`.
- **What Is Verified vs. Pending:** Root `vercel.json` configuration (`outputDirectory: ".next"`) and full local production builds (`pnpm --filter web build`, `60/60` static pages) and `next start -p 3100` browser execution are verified locally; live remote Vercel preview/production smoke testing must be performed once deployed from the Vercel project dashboard.

---

## 3. Offline Database Integration Tests (`packages/database`)

- **Local PostgreSQL Not Running:** In the verification environment (`localhost:5432`), no PostgreSQL server instance is running.
- **Affected Test Suites:** Out of `28` Vitest test files (`342` individual tests) in `@dentalvis/database`, `24` files (`318` tests) pass without a database, while **4 live-PostgreSQL integration suites fail / skip** solely due to `Can't reach database server at localhost:5432`:
  - `test/auditLogImmutability.test.ts` (6 tests skipped)
  - `test/governanceApiPipeline.test.ts` (6 tests skipped)
  - `test/governancePersistenceIntegration.test.ts` (7 tests skipped)
  - `test/sessionRevocationIntegration.test.ts` (5 tests skipped)
- **Impact on Public Web Routes:** Public educational routes (`/`, `/home`, `/explore`, `/explore/[category]`, `/procedures/[slug]`, `/symptoms`) read statically/canonical workspace data and do not fail when PostgreSQL is offline. Live governance API writes under `/api/governance/*` require a running PostgreSQL instance matching `.env` / `prisma/schema.prisma`.

---

## 4. Media & External Video Dependencies

- **YouTube Educational Embeds Require Internet Access at Playback Time:** Because `YouTubeClickToLoadPlayer` embeds YouTube videos only after user interaction (`youtube.com` / `youtube-nocookie.com`), offline or firewalled environments display local raster posters cleanly but cannot stream video playback or refresh live player metadata.
- **Legacy SVG Coexistence on Disk:** Legacy SVG illustrations in `apps/web/public/images/{departments,categories,procedures}/*.svg` remain preserved on disk alongside the new `.jpg` assets for rollback safety; none of the 15 specialties, 6 care topics, or 48 procedures resolve card thumbnails to SVGs via `mediaAssets.ts`, while `/home` intentionally uses 3 lightweight Liquid Glass vector badge icons (`quick-procedures.svg`, `quick-symptoms.svg`, `continue-compass.svg`).

---

## 5. Browser & 3D WebGL Requirements

- **WebGL Required for Interactive 3D Stage:** The `ProcedureAnatomy3D` viewer requires a WebGL1/WebGL2-capable browser GPU context. In browsers or environments where WebGL is disabled or exhausted, the stage renders the documented fallback card instead of interactive 3D geometry.
- **Compact Viewport Shadow Simplification:** On viewports narrower than `768px`, dynamic per-frame directional shadow maps are omitted in favor of baked `<ContactShadows>` and studio HDRI `<Lightformer>` reflections to maintain smooth touch orbit frame rates on mobile devices.
- **Playwright Browser Runs Without Pre-existing User Data:** Automated Playwright verification runs in clean headless Chromium contexts with fresh `localStorage`; persistence across reloads is verified in-session.
