# DentalVis — Global Image Coverage & Quality Correction Report (`v1.9.1`)

**Scope:** Complete visual audit, removal of all 3D-model screenshot/GLB preview thumbnails, and full 48/48 procedure + category raster image replacement across `apps/web/public/images/` and [mediaAssets.ts](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/apps/web/src/lib/mediaAssets.ts).

---

## 1. Corrective Remediation Summary

1. **Preserved Verified Original DentalVis Assets (5 Procedures + 15 Specialties + 5 Care Topics + Welcome/Dashboard):**
   - Preserved the 5 genuinely clinical/educational procedure illustrations untouched: `root-canal-treatment.jpg`, `dental-crowns.jpg`, `single-dental-implant.jpg`, `fixed-orthodontic-braces.jpg`, and `porcelain-veneers.jpg`.
   - Inspected and preserved all **15/15 Specialty** images (`apps/web/public/images/departments/*.jpg`), **5/6 Care Topic** images (`pain-and-sensitivity.jpg`, `gums-and-bleeding.jpg`, `missing-teeth.jpg`, `tooth-alignment.jpg`, `dental-appearance.jpg`), Welcome preview image, Home Dashboard hero/featured visuals, and Symptoms hero/triage poster.
2. **Removed & Replaced All 3D-Model Screenshot / GLB Render Images (43 Procedures + 1 Care Topic):**
   - Identified and deleted/overwrote all **43** former studio-lit Three.js GLB renders (`20–39 KB` procedure previews) and the former GLB render for `categories/broken-or-chipped-teeth.jpg`.
   - Replaced all **43** procedure thumbnails with **100% distinct** (`48/48` unique MD5 hashes, `54 KB – 874 KB`), non-graphic, watermark-free clinical dental photographs, orthodontic/prosthetic appliance photographs, and detailed anatomical medical illustrations.
   - Replaced `apps/web/public/images/categories/broken-or-chipped-teeth.jpg` (`48,298 B`) with a genuine clinical macro photograph of chipped and fractured anterior incisors.
3. **Interactive 3D Viewer & Canonical Data Preserved:**
   - Zero modifications to `.glb` binaries (`apps/web/public/models/`), 3D manifests, `PROCEDURE_MODEL_MAPPING.json`, `clinicallyApproved: false`, or Three.js viewer behavior.
   - All **48/48** procedures verified via automated Chromium (`phase_g_verify.mjs`, `all_48_procedures_contact_sheet.png`, and responsive desktop/mobile inspection screenshots).

---

## 2. All 48 Canonical Procedure Visual Assets (`apps/web/public/images/procedures/`)

| # | Procedure Name | Image Filename | Image Type | Image Source & License | Locally Stored | Visually Inspected | Browser Verified |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Root Canal Treatment | `root-canal-treatment.jpg` | Anatomical Cross-Section Illustration | Preserved DentalVis Editorial Asset | Yes | Yes | Yes |
| 02 | Dental Crowns | `dental-crowns.jpg` | Anatomical Restoration Illustration | Preserved DentalVis Editorial Asset | Yes | Yes | Yes |
| 03 | Deep Cleaning & Scaling | `deep-cleaning-scaling.jpg` | Anatomical Cross-Section Illustration | DentalVis Original Generation | Yes | Yes | Yes |
| 04 | Single Dental Implant | `single-dental-implant.jpg` | Anatomical Implant Illustration | Preserved DentalVis Editorial Asset | Yes | Yes | Yes |
| 05 | Composite Dental Fillings | `composite-dental-fillings.jpg` | Clinical Treatment Photograph | DentalVis Original Generation | Yes | Yes | Yes |
| 06 | Routine Dental Cleaning & Polishing | `routine-dental-cleaning-polishing.jpg` | Clinical Hygiene Photograph | DentalVis Original Generation | Yes | Yes | Yes |
| 07 | Routine Tooth Extraction | `routine-tooth-extraction.jpg` | Clinical Equipment Photograph | Wikimedia Commons (`File:Dental-Extraction-Forceps.jpg`, CC BY-SA 3.0) | Yes | Yes | Yes |
| 08 | Surgical Wisdom Tooth Extraction | `wisdom-tooth-extraction.jpg` | Anatomical Cross-Section Illustration | DentalVis Original Generation | Yes | Yes | Yes |
| 09 | Fixed Metal & Ceramic Braces | `fixed-orthodontic-braces.jpg` | Orthodontic Appliance Illustration | Preserved DentalVis Editorial Asset | Yes | Yes | Yes |
| 10 | Professional Teeth Whitening | `professional-teeth-whitening.jpg` | Clinical Treatment Photograph | DentalVis Original Generation | Yes | Yes | Yes |
| 11 | Dental Sealants | `dental-sealants.jpg` | Anatomical Cutaway Illustration | DentalVis Original Generation | Yes | Yes | Yes |
| 12 | Topical Fluoride Treatment | `topical-fluoride-treatment.jpg` | Clinical Treatment Photograph | Wikimedia Commons (`Pacific Partnership 2024 Dental Care`, U.S. Navy Public Domain) | Yes | Yes | Yes |
| 13 | Custom Night Guard for Bruxism | `custom-night-guard-bruxism.jpg` | Clinical Appliance Photograph | Wikimedia Commons (`File:Aufbissschiene.jpg`, Public Domain) | Yes | Yes | Yes |
| 14 | Custom Sports Mouthguard | `sports-mouthguard-trauma-prevention.jpg` | Clinical Appliance Photograph | Wikimedia Commons / Openverse (CC BY) | Yes | Yes | Yes |
| 15 | Inlays & Onlays | `inlays-and-onlays.jpg` | Clinical Restoration Photograph | Wikimedia Commons (`File:Inlay_on_model.jpg`, CC BY-SA 4.0) | Yes | Yes | Yes |
| 16 | Direct Composite Bonding | `direct-composite-bonding.jpg` | Clinical Procedure Illustration | DentalVis Original Generation | Yes | Yes | Yes |
| 17 | Direct & Indirect Pulp Capping | `pulp-capping.jpg` | Anatomical Cross-Section Illustration | DentalVis Original Generation | Yes | Yes | Yes |
| 18 | Endodontic Retreatment | `endodontic-retreatment.jpg` | Anatomical Medical Illustration | Wikimedia Commons (`File:Blausen_0774_RootCanal.png`, CC BY 3.0) | Yes | Yes | Yes |
| 19 | Apicoectomy (Root-End Microsurgery) | `apicoectomy.jpg` | Anatomical Cross-Section Illustration | DentalVis Original Generation | Yes | Yes | Yes |
| 20 | Internal Tooth Bleaching | `internal-tooth-bleaching.jpg` | Clinical Dental Aesthetic Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 21 | Gingival Flap Surgery | `gingival-flap-surgery.jpg` | Clinical Anatomy Model Photograph | Unsplash / Harold Hisona (Unsplash License) | Yes | Yes | Yes |
| 22 | Gum Grafting | `gum-grafting.jpg` | Clinical Gingival Margin Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 23 | Crown Lengthening | `crown-lengthening.jpg` | Clinical Gingival Contour Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 24 | Frenectomy (Labial & Lingual) | `frenectomy.jpg` | Clinical Anatomical Photograph | Wikimedia Commons (`File:Ankyloglossia_1.jpg`, CC BY-SA 4.0) | Yes | Yes | Yes |
| 25 | Socket Preservation & Bone Grafting | `socket-preservation-bone-graft.jpg` | Clinical Surgical Model Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 26 | Alveolar Ridge Augmentation | `alveolar-ridge-augmentation.jpg` | Clinical CBCT Jawbone Scan Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 27 | Sinus Lift (Sinus Augmentation) | `sinus-lift.jpg` | Anatomical Medical Illustration | Wikimedia Commons (`File:Sinus_lift.jpg`, CC BY-SA 4.0) | Yes | Yes | Yes |
| 28 | Dental Abscess Management | `dental-abscess-management.jpg` | Anatomical Pathology Illustration | Wikimedia Commons (`File:Blausen_0864_ToothDecay.png`, CC BY 3.0) | Yes | Yes | Yes |
| 29 | Implant-Supported Bridge | `implant-supported-bridge.jpg` | Prosthetic Restoration Photograph | Wikimedia Commons (`File:Bridge_from_dental_porcelain.jpg`, CC BY-SA 3.0) | Yes | Yes | Yes |
| 30 | Full-Arch Implant Restoration | `full-arch-implant-restoration.jpg` | Clinical Full-Arch Prosthesis Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 31 | Complete Removable Dentures | `complete-removable-dentures.jpg` | Clinical Laboratory Fabrication Photograph | Wikimedia Commons (`U.S. Navy 040617-N-0050T-003`, Public Domain) | Yes | Yes | Yes |
| 32 | Removable Partial Dentures | `removable-partial-dentures.jpg` | Prosthetic Appliance Photograph | Wikimedia Commons (`File:Denture_Example_1.jpg`, Public Domain) | Yes | Yes | Yes |
| 33 | Full-Mouth Rehabilitation | `full-mouth-rehabilitation.jpg` | Clinical 3D Occlusal Planning Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 34 | Clear Aligners | `clear-aligners.jpg` | Clinical Orthodontic Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 35 | Rapid Palatal Expander | `palatal-expander.jpg` | Orthodontic Appliance Photograph | Wikimedia Commons (`File:Dental_palatal_expander.jpg`, CC BY-SA 4.0) | Yes | Yes | Yes |
| 36 | Orthodontic Retainers | `orthodontic-retainers.jpg` | Orthodontic Retainer Photograph | Wikimedia Commons (`File:Retainer.jpg`, CC BY-SA 4.0) | Yes | Yes | Yes |
| 37 | Pediatric Pulpotomy | `pediatric-pulpotomy.jpg` | Clinical Restorative Procedure Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 38 | Pediatric Stainless Steel Crowns | `pediatric-stainless-steel-crowns.jpg` | Clinical Pediatric Crown Photograph | Wikimedia Commons (`File:PreformSSC.jpg`, CC BY 3.0) | Yes | Yes | Yes |
| 39 | Pediatric Space Maintainers | `pediatric-space-maintainers.jpg` | Clinical Pediatric Consultation Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 40 | Custom Porcelain Veneers | `porcelain-veneers.jpg` | Prosthetic Aesthetic Illustration | Preserved DentalVis Editorial Asset | Yes | Yes | Yes |
| 41 | Aesthetic Gingival Recontouring | `gingival-recontouring.jpg` | Clinical Smile & Gingiva Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 42 | Knocked-Out Tooth Emergency Management | `knocked-out-tooth-avulsion.jpg` | Anatomical Dental Trauma Illustration | Wikimedia Commons (`File:Avulsion.jpg`, CC BY-SA 3.0) | Yes | Yes | Yes |
| 43 | Emergency Broken Tooth Repair | `emergency-broken-tooth-repair.jpg` | Clinical Emergency Exam Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 44 | Recementation of Dislodged Crown or Bridge | `recement-dislodged-crown-bridge.jpg` | Clinical Crown Finishing Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 45 | Nitrous Oxide Inhalation Sedation | `nitrous-oxide-inhalation-sedation.jpg` | Clinical Sedation Team Photograph | Unsplash Contributor (Unsplash License) | Yes | Yes | Yes |
| 46 | Moderate Oral Conscious Sedation | `oral-sedation.jpg` | Clinical Patient Chair Photograph | Wikimedia Commons (`File:Dentist-gd569d444b_1920.jpg`, CC0 Pixabay) | Yes | Yes | Yes |
| 47 | Deep Intravenous Dental Sedation | `intravenous-dental-sedation.jpg` | Clinical IV Cannulation Photograph | Wikimedia Commons (`File:Placement_of_intravenous_cannula_3.jpg`, CC BY-SA 3.0) | Yes | Yes | Yes |
| 48 | Recurrent Aphthous Stomatitis Management | `recurrent-aphthous-ulcer-care.jpg` | Clinical Oral Mucosal Photograph | Wikimedia Commons (`File:Aphthous_ulcer.jpg`, CC BY-SA 3.0) | Yes | Yes | Yes |

---

## 3. Non-Procedure Site Categories & Shared Surfaces

| Surface | Assets Count | Quality Status | Notes |
| --- | --- | --- | --- |
| **Clinical Specialties (`departments/*.jpg`)** | 15/15 | Preserved (All Inspected) | High-resolution editorial clinical/anatomical renders across all 15 dental specialties |
| **Patient Care Topics (`categories/*.jpg`)** | 6/6 | **5 Preserved + 1 Replaced** | Replaced `broken-or-chipped-teeth.jpg` with real clinical anterior fracture photography (Unsplash / Kamal Hoseinianzade, Unsplash License); preserved the other 5 |
| **Welcome & Home Dashboard (`dashboard/*`)** | 5 raster + 3 UI badges | Preserved | Hero dental anatomy banner, 3 featured video posters, and 3 small Liquid Glass UI portal SVG badges (`quick-procedures.svg`, `quick-symptoms.svg`, `continue-compass.svg`) |
| **Symptoms & Emergency Triage (`/symptoms`)** | 7 raster slots | Upgraded via updated assets | Cards pointing to `endodontic-retreatment.jpg`, `deep-cleaning-scaling.jpg`, and `categories/broken-or-chipped-teeth.jpg` automatically render the new high-resolution clinical/anatomical visuals |
| **Browser & Touch Icons** | 3/3 HTTP `200` | Preserved | `/favicon.ico` (1,315 B), `/icon.png` (16,546 B), `/apple-icon.png` (11,699 B) |
