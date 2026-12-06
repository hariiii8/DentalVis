# DentalVis — Global Image Coverage Report (`v1.9.1`)

**Verification Scope:** Complete local raster photography and 3D studio-rendered imagery coverage across every user-facing route and canonical entity in `apps/web`, wired through [mediaAssets.ts](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/apps/web/src/lib/mediaAssets.ts).

---

## 1. Executive Coverage Summary

| Surface / Category | Target Count | Raster Assets Resolved | Coverage | Source Directory |
| --- | --- | --- | --- | --- |
| Clinical Specialties (`/explore` & `/home`) | 15 | 15 distinct `.jpg` assets | **100% (15/15)** | `apps/web/public/images/departments/` |
| Patient Care Topics (`/explore` Care Topics tab) | 6 | 6 distinct `.jpg` assets | **100% (6/6)** | `apps/web/public/images/categories/` |
| Canonical Dental Procedures (`/procedures/[slug]` & cards) | 48 | 48 distinct `.jpg` assets | **100% (48/48)** | `apps/web/public/images/procedures/` |
| Welcome & Dashboard Hero / Featured Learning (`/`, `/home`) | 5 | 5 raster `.jpg` visuals + 3 small Liquid Glass portal SVG icons | **100%** | `apps/web/public/images/dashboard/` & `/images/procedures/` |
| Symptoms & Emergency Triage (`/symptoms`) | 7 | 7 raster `.jpg` visuals (hero, video poster, 5 symptom cards) | **100%** | `apps/web/public/images/{dashboard,departments,categories,procedures}/` |
| Category Emergency Video Posters (`/explore/[category]`) | 1 | 1 raster `.jpg` (`dental-trauma-emergency.jpg`) | **100%** | `apps/web/public/images/departments/` |
| Browser & App Touch Icons (`/favicon.ico`, `/icon.png`, `/apple-icon.png`) | 3 | 3 binary icons generated from `/brand/logo-mark.svg` | **100% (3/3 HTTP 200)** | `apps/web/public/` & `apps/web/src/app/` |

> **SVG Cleanup & Coexistence Policy:** Legacy SVG artwork files in `apps/web/public/images/{departments,categories,procedures}/*.svg` remain untouched on disk for safety, while `mediaAssets.ts` routes **100%** of specialties, care topics, and procedures to `.jpg` raster imagery. Only lightweight UI vector badges (`quick-procedures.svg`, `quick-symptoms.svg`, `continue-compass.svg`, and `/brand/logo-mark.svg`) remain referenced as intentional UI chrome.

---

## 2. Welcome, Home Dashboard, Symptoms & Shared Brand Visuals

| Route / Component | Visual Role | Resolved Asset Path | Size |
| --- | --- | --- | --- |
| `/` (`app/page.tsx`) | Welcome card anatomical preview | `/images/procedures/root-canal-treatment.jpg` | 539,055 B |
| `/` (`app/page.tsx`) & `Navbar.tsx` & `Footer.tsx` | Brand tooth emblem | `/brand/logo-mark.svg` | 1,846 B |
| Browser / Apple Touch Icons | Favicon & Web App Icons | `/favicon.ico`, `apps/web/src/app/icon.png`, `apps/web/src/app/apple-icon.png` | 1,315 B / 16,546 B / 11,699 B |
| `/home` (`app/home/page.tsx`) | Hero anatomical banner | `/images/dashboard/hero-dental-anatomy.jpg` | 629,231 B |
| `/home` (`app/home/page.tsx`) | Featured Video 1 (`Root Canal Treatment`) | `/images/dashboard/featured-root-canal.jpg` | 539,055 B |
| `/home` (`app/home/page.tsx`) | Featured Video 2 (`Dental Crowns`) | `/images/dashboard/featured-dental-crowns.jpg` | 489,528 B |
| `/home` (`app/home/page.tsx`) | Featured Video 3 (`Dental Implants`) | `/images/dashboard/featured-dental-implants.jpg` | 514,166 B |
| `/home` (`app/home/page.tsx`) | Portal UI badge icons (`Explore Procedures`, `Symptoms`, `Continue Exploring`) | `/images/dashboard/quick-procedures.svg`, `quick-symptoms.svg`, `continue-compass.svg` | 2,429 B / 1,818 B / 2,376 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Hero diagnostic anatomy visual | `/images/dashboard/hero-dental-anatomy.jpg` | 629,231 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Emergency Triage Video Poster | `/images/departments/dental-trauma-emergency.jpg` | 443,605 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Symptom Card 1 (`Sudden Sharp Pain While Chewing`) | `/images/procedures/endodontic-retreatment.jpg` | 25,294 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Symptom Card 2 (`Persistent Sensitivity to Cold or Heat`) | `/images/categories/pain-and-sensitivity.jpg` | 539,365 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Symptom Card 3 (`Bleeding While Brushing or Flossing`) | `/images/procedures/deep-cleaning-scaling.jpg` | 23,765 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Symptom Card 4 (`Visible Chip or Rough Edge on Enamel`) | `/images/categories/broken-or-chipped-teeth.jpg` | 24,115 B |
| `/symptoms` (`app/symptoms/page.tsx`) | Symptom Card 5 (`Gaps from a Lost or Extracted Tooth`) | `/images/categories/missing-teeth.jpg` | 516,882 B |
| `/explore/[category]` (`CategoryClientView.tsx`) | Trauma First-Aid Video Poster | `/images/departments/dental-trauma-emergency.jpg` | 443,605 B |

---

## 3. All 15 Clinical Specialty Images (`apps/web/public/images/departments/`)

| # | Specialty Slug | Resolved Image Path | File Size |
| --- | --- | --- | --- |
| 01 | `preventive-dentistry` | `/images/departments/preventive-dentistry.jpg` | 530,375 B |
| 02 | `restorative-dentistry` | `/images/departments/restorative-dentistry.jpg` | 453,166 B |
| 03 | `endodontics` | `/images/departments/endodontics.jpg` | 518,508 B |
| 04 | `periodontics` | `/images/departments/periodontics.jpg` | 521,226 B |
| 05 | `oral-maxillofacial-surgery` | `/images/departments/oral-maxillofacial-surgery.jpg` | 497,471 B |
| 06 | `dental-implantology` | `/images/departments/dental-implantology.jpg` | 517,753 B |
| 07 | `prosthodontics` | `/images/departments/prosthodontics.jpg` | 522,118 B |
| 08 | `orthodontics` | `/images/departments/orthodontics.jpg` | 531,549 B |
| 09 | `pediatric-dentistry` | `/images/departments/pediatric-dentistry.jpg` | 444,994 B |
| 10 | `cosmetic-dentistry` | `/images/departments/cosmetic-dentistry.jpg` | 499,542 B |
| 11 | `dental-trauma-emergency` | `/images/departments/dental-trauma-emergency.jpg` | 443,605 B |
| 12 | `sedation-anesthesia` | `/images/departments/sedation-anesthesia.jpg` | 468,564 B |
| 13 | `oral-medicine` | `/images/departments/oral-medicine.jpg` | 496,453 B |
| 14 | `tmj-orofacial-pain` | `/images/departments/tmj-orofacial-pain.jpg` | 465,841 B |
| 15 | `sleep-airway-dentistry` | `/images/departments/sleep-airway-dentistry.jpg` | 497,803 B |

---

## 4. All 6 Patient Care Topic Images (`apps/web/public/images/categories/`)

| # | Care Topic Slug | Resolved Image Path | File Size | Visual Origin |
| --- | --- | --- | --- | --- |
| 01 | `pain-and-sensitivity` | `/images/categories/pain-and-sensitivity.jpg` | 539,365 B | Bespoke endodontic pulp visualization render |
| 02 | `broken-or-chipped-teeth` | `/images/categories/broken-or-chipped-teeth.jpg` | 24,115 B | Studio 3D render from `procedure-43-emergency-broken-tooth-repair.glb` |
| 03 | `gums-and-bleeding` | `/images/categories/gums-and-bleeding.jpg` | 527,225 B | Bespoke periodontal & oral tissue render |
| 04 | `missing-teeth` | `/images/categories/missing-teeth.jpg` | 516,882 B | Bespoke dental implant & arch render |
| 05 | `tooth-alignment` | `/images/categories/tooth-alignment.jpg` | 531,549 B | Bespoke orthodontic upper arch render |
| 06 | `dental-appearance` | `/images/categories/dental-appearance.jpg` | 506,831 B | Bespoke aesthetic porcelain smile render |

---

## 5. All 48 Procedure Images (`apps/web/public/images/procedures/`)

All 48 canonical dental procedures resolve 1:1 via `getProcedureImageSrc(slug)` to distinct local `.jpg` files (`root-canal-treatment`, `dental-crowns`, `single-dental-implant`, `porcelain-veneers`, `fixed-orthodontic-braces` use clinical dental renders; the remaining 43 procedures use dedicated `960×600` studio-lit Three.js `RoomEnvironment` captures directly from their matching normalized `.glb` assets in `apps/web/public/models/`).

| # | Procedure Slug | Image Path | Size |
| --- | --- | --- | --- |
| 01 | `root-canal-treatment` | `/images/procedures/root-canal-treatment.jpg` | 539,055 B |
| 02 | `dental-crowns` | `/images/procedures/dental-crowns.jpg` | 489,528 B |
| 03 | `deep-cleaning-scaling` | `/images/procedures/deep-cleaning-scaling.jpg` | 23,765 B |
| 04 | `single-dental-implant` | `/images/procedures/single-dental-implant.jpg` | 514,166 B |
| 05 | `composite-dental-fillings` | `/images/procedures/composite-dental-fillings.jpg` | 21,028 B |
| 06 | `routine-dental-cleaning-polishing` | `/images/procedures/routine-dental-cleaning-polishing.jpg` | 22,766 B |
| 07 | `routine-tooth-extraction` | `/images/procedures/routine-tooth-extraction.jpg` | 23,174 B |
| 08 | `wisdom-tooth-extraction` | `/images/procedures/wisdom-tooth-extraction.jpg` | 24,091 B |
| 09 | `fixed-orthodontic-braces` | `/images/procedures/fixed-orthodontic-braces.jpg` | 501,857 B |
| 10 | `professional-teeth-whitening` | `/images/procedures/professional-teeth-whitening.jpg` | 24,150 B |
| 11 | `dental-sealants` | `/images/procedures/dental-sealants.jpg` | 20,783 B |
| 12 | `topical-fluoride-treatment` | `/images/procedures/topical-fluoride-treatment.jpg` | 20,627 B |
| 13 | `custom-night-guard-bruxism` | `/images/procedures/custom-night-guard-bruxism.jpg` | 23,189 B |
| 14 | `sports-mouthguard-trauma-prevention` | `/images/procedures/sports-mouthguard-trauma-prevention.jpg` | 21,370 B |
| 15 | `inlays-and-onlays` | `/images/procedures/inlays-and-onlays.jpg` | 21,709 B |
| 16 | `direct-composite-bonding` | `/images/procedures/direct-composite-bonding.jpg` | 20,610 B |
| 17 | `pulp-capping` | `/images/procedures/pulp-capping.jpg` | 25,496 B |
| 18 | `endodontic-retreatment` | `/images/procedures/endodontic-retreatment.jpg` | 25,294 B |
| 19 | `apicoectomy` | `/images/procedures/apicoectomy.jpg` | 22,968 B |
| 20 | `internal-tooth-bleaching` | `/images/procedures/internal-tooth-bleaching.jpg` | 23,355 B |
| 21 | `gingival-flap-surgery` | `/images/procedures/gingival-flap-surgery.jpg` | 23,884 B |
| 22 | `gum-grafting` | `/images/procedures/gum-grafting.jpg` | 22,006 B |
| 23 | `crown-lengthening` | `/images/procedures/crown-lengthening.jpg` | 23,591 B |
| 24 | `frenectomy` | `/images/procedures/frenectomy.jpg` | 22,875 B |
| 25 | `socket-preservation-bone-graft` | `/images/procedures/socket-preservation-bone-graft.jpg` | 23,683 B |
| 26 | `alveolar-ridge-augmentation` | `/images/procedures/alveolar-ridge-augmentation.jpg` | 22,971 B |
| 27 | `sinus-lift` | `/images/procedures/sinus-lift.jpg` | 22,677 B |
| 28 | `dental-abscess-management` | `/images/procedures/dental-abscess-management.jpg` | 23,912 B |
| 29 | `implant-supported-bridge` | `/images/procedures/implant-supported-bridge.jpg` | 25,121 B |
| 30 | `full-arch-implant-restoration` | `/images/procedures/full-arch-implant-restoration.jpg` | 23,812 B |
| 31 | `complete-removable-dentures` | `/images/procedures/complete-removable-dentures.jpg` | 21,244 B |
| 32 | `removable-partial-dentures` | `/images/procedures/removable-partial-dentures.jpg` | 23,579 B |
| 33 | `full-mouth-rehabilitation` | `/images/procedures/full-mouth-rehabilitation.jpg` | 24,402 B |
| 34 | `clear-aligners` | `/images/procedures/clear-aligners.jpg` | 23,709 B |
| 35 | `palatal-expander` | `/images/procedures/palatal-expander.jpg` | 38,595 B |
| 36 | `orthodontic-retainers` | `/images/procedures/orthodontic-retainers.jpg` | 24,173 B |
| 37 | `pediatric-pulpotomy` | `/images/procedures/pediatric-pulpotomy.jpg` | 23,825 B |
| 38 | `pediatric-stainless-steel-crowns` | `/images/procedures/pediatric-stainless-steel-crowns.jpg` | 22,835 B |
| 39 | `pediatric-space-maintainers` | `/images/procedures/pediatric-space-maintainers.jpg` | 23,041 B |
| 40 | `porcelain-veneers` | `/images/procedures/porcelain-veneers.jpg` | 473,543 B |
| 41 | `gingival-recontouring` | `/images/procedures/gingival-recontouring.jpg` | 21,780 B |
| 42 | `knocked-out-tooth-avulsion` | `/images/procedures/knocked-out-tooth-avulsion.jpg` | 23,280 B |
| 43 | `emergency-broken-tooth-repair` | `/images/procedures/emergency-broken-tooth-repair.jpg` | 20,953 B |
| 44 | `recement-dislodged-crown-bridge` | `/images/procedures/recement-dislodged-crown-bridge.jpg` | 21,737 B |
| 45 | `nitrous-oxide-inhalation-sedation` | `/images/procedures/nitrous-oxide-inhalation-sedation.jpg` | 25,892 B |
| 46 | `oral-sedation` | `/images/procedures/oral-sedation.jpg` | 23,672 B |
| 47 | `intravenous-dental-sedation` | `/images/procedures/intravenous-dental-sedation.jpg` | 22,832 B |
| 48 | `recurrent-aphthous-ulcer-care` | `/images/procedures/recurrent-aphthous-ulcer-care.jpg` | 21,624 B |
