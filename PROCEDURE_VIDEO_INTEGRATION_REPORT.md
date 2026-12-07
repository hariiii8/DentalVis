# DentalVis — Complete 48 Procedure YouTube Video Integration Report

**Repository:** `https://github.com/hariiii8/DentalVis` (`master`)  
**Scope:** Full replacement and runtime synchronization of YouTube video assignments across all 48 canonical procedures in [packages/common/src/index.ts](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/packages/common/src/index.ts) and [YouTubeClickToLoadPlayer.tsx](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/apps/web/src/components/YouTubeClickToLoadPlayer.tsx).

---

## 1. Implementation Summary

1. **Canonical 48/48 Video Mapping Updated ([packages/common/src/index.ts](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/packages/common/src/index.ts)):**
   - Replaced all 13 previously assigned legacy video IDs (`Df69WKJgJ28`, `YhKRo-VnZAs`, `g5F_LOWJBhk`, `2aHK40HEC1E`, `hXNkI930O_4`, `U-oif0uh36E`, `wAienNPJT8k`, `cfc-E8rPtIg`, `sMjMRjE5LLM`, `ElNNNlclv4A`, `7msXJdDOluY`, `azqHq51iRCA`, `0n4cQC3v48o`) and assigned videos to all remaining 35 procedures (**48 / 48 covered**).
   - Extracted `tG4EMO6yGKA` cleanly from the YouTube Live URL `https://www.youtube.com/live/tG4EMO6yGKA?pp=QAFIAQ%3D%3D` for **Routine Tooth Extraction**.
   - Updated every procedure's `videoDurationText` using verified YouTube durations probed directly per video ID (replacing stale prior durations such as `00:32` and `00:38`), paired with live YouTube IFrame API duration synchronization during playback.
   - Zero legacy video IDs remain anywhere in source directories.

2. **YouTube Click-to-Load Player ([YouTubeClickToLoadPlayer.tsx](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/apps/web/src/components/YouTubeClickToLoadPlayer.tsx)):**
   - Uses privacy-enhanced `https://www.youtube-nocookie.com` for both the click-activated `<iframe>` and `window.YT.Player({ host })`.
   - Enforces strict click-to-load consent (zero YouTube scripts or embeds loaded prior to Play click, zero pre-click autoplay).
   - Synchronizes live duration from `event.target.getDuration()` on `onReady` and `onStateChange`, handles live streams separately via `getVideoData()?.isLive` (`LIVE` / `நேரலை` badge), handles missing duration safely (`Duration unavailable` / `நேரம் அறியப்படவில்லை`), and resets state on route navigation.
   - Handles unavailable, private, deleted, or embed-restricted videos gracefully via `onError` codes (`100`, `101`, `150`, `2`, `5`), displaying a structured fallback UI with direct YouTube watch link and preview reset button instead of an infinite loader.
   - Maintains responsive 16:9 presentation across Desktop, Tablet, and Mobile and strict EN / Tamil label separation.

---

## 2. All 48 Canonical Procedures — Previous vs. Updated Mappings & Availability Audit

| # | Procedure (Slug) | Previous Assignment | Updated ID | YouTube Runtime | Thumbnail | Playback & Embed Probe | Live Route |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 01 | Root Canal Treatment (`root-canal-treatment`) | `Df69WKJgJ28` (00:32) | `HzD_5vXf7dQ` | 02:54 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 02 | Dental Crowns (`dental-crowns`) | `YhKRo-VnZAs` (00:38) | `N7Yt2SEhGy0` | 04:53 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 03 | Deep Cleaning & Scaling (`deep-cleaning-scaling`) | `g5F_LOWJBhk` (00:37) | `S7j4L7R4xWQ` | 03:50 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 04 | Single Dental Implant (`single-dental-implant`) | `2aHK40HEC1E` (00:13) | `FohHQ_uVpXQ` | 03:18 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 05 | Composite Dental Fillings (`composite-dental-fillings`) | `hXNkI930O_4` (01:51) | `7sj24pLgMJY` | 01:45 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 06 | Routine Dental Cleaning & Polishing (`routine-dental-cleaning-polishing`) | `U-oif0uh36E` (01:03) | `wrdEE8Br7Zk` | 04:18 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 07 | Routine Tooth Extraction (`routine-tooth-extraction`) | `wAienNPJT8k` (00:10) | `tG4EMO6yGKA` | 35:55 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 08 | Surgical Wisdom Tooth Extraction (`wisdom-tooth-extraction`) | `cfc-E8rPtIg` (03:18) | `9KtA83_tUFQ` | 01:44 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 09 | Fixed Metal & Ceramic Braces (`fixed-orthodontic-braces`) | `sMjMRjE5LLM` (00:59) | `7K5cHkHJ9Xg` | 02:10 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 10 | Professional Teeth Whitening (`professional-teeth-whitening`) | None (`undefined`) | `Cl5FEoiPWbM` | 01:53 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 11 | Dental Sealants (`dental-sealants`) | None (`undefined`) | `VARG0tEULvY` | 00:58 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 12 | Topical Fluoride Treatment (`topical-fluoride-treatment`) | None (`undefined`) | `bBs1C3u4lzI` | 12:43 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 13 | Custom Night Guard for Bruxism (`custom-night-guard-bruxism`) | None (`undefined`) | `UxW63zu0FEY` | 28:22 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 14 | Custom Sports Mouthguard (`sports-mouthguard-trauma-prevention`) | None (`undefined`) | `ndtBPvgartU` | 05:44 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 15 | Inlays & Onlays (`inlays-and-onlays`) | None (`undefined`) | `EYo_bHgNDt8` | 1:04:29 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 16 | Direct Composite Bonding (`direct-composite-bonding`) | None (`undefined`) | `Wifvpndm2u8` | 05:19 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 17 | Direct & Indirect Pulp Capping (`pulp-capping`) | None (`undefined`) | `IZRu_TZzx4o` | 05:33 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 18 | Endodontic Retreatment (`endodontic-retreatment`) | None (`undefined`) | `KAiWRIRA7Wo` | 04:24 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 19 | Apicoectomy (Root-End Microsurgery) (`apicoectomy`) | None (`undefined`) | `OXtAju-bC-g` | 03:21 | Yes (200) | oEmbed 200 · Watch `LOGIN_REQUIRED` (sign-in/age gated) | Verified HTTP 200 |
| 20 | Internal Tooth Bleaching (`internal-tooth-bleaching`) | None (`undefined`) | `jij3shbqrIo` | 04:06 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 21 | Gingival Flap Surgery (`gingival-flap-surgery`) | None (`undefined`) | `1PtD1rNp-10` | 00:40 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 22 | Gum Grafting (Soft Tissue Augmentation) (`gum-grafting`) | None (`undefined`) | `kWdcR-_YHZk` | 00:34 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 23 | Crown Lengthening (`crown-lengthening`) | None (`undefined`) | `fLtDCYUc2TI` | 02:42 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 24 | Frenectomy (Labial & Lingual) (`frenectomy`) | None (`undefined`) | `W_f0etZ510M` | 01:55 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 25 | Socket Preservation & Bone Grafting (`socket-preservation-bone-graft`) | None (`undefined`) | `sX61EED_D6g` | 01:08 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 26 | Alveolar Ridge Augmentation (`alveolar-ridge-augmentation`) | None (`undefined`) | `8SPe6PPG4_Y` | 01:35 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 27 | Sinus Lift (Sinus Augmentation) (`sinus-lift`) | None (`undefined`) | `i-D7EjfTME4` | 02:15 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 28 | Dental Abscess Management (`dental-abscess-management`) | `ElNNNlclv4A` (03:38) | `Bv2S5sRPlZ0` | 01:31 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 29 | Implant-Supported Bridge (`implant-supported-bridge`) | None (`undefined`) | `AlhKvh2_3Wk` | 01:44 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 30 | Full-Arch Implant Restoration (Fixed All-on-X) (`full-arch-implant-restoration`) | None (`undefined`) | `uDmwvJwY4nA` | 23:59 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 31 | Complete Removable Dentures (`complete-removable-dentures`) | None (`undefined`) | `mt3z0MXjSMY` | 02:52 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 32 | Removable Partial Dentures (`removable-partial-dentures`) | None (`undefined`) | `S5CCX9ntf70` | 01:49 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 33 | Full-Mouth Rehabilitation (`full-mouth-rehabilitation`) | None (`undefined`) | `cEx8tq1epoQ` | 07:57 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 34 | Clear Aligners (`clear-aligners`) | `7msXJdDOluY` (02:51) | `BjgKXRWbQN8` | 01:35 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 35 | Rapid Palatal Expander (`palatal-expander`) | None (`undefined`) | `vgNKo7ZY4cs` | 00:42 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 36 | Orthodontic Retainers (`orthodontic-retainers`) | None (`undefined`) | `sz2Y_f3pxok` | 02:27 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 37 | Pediatric Pulpotomy (`pediatric-pulpotomy`) | None (`undefined`) | `PqsBOVoEdZY` | 04:56 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 38 | Pediatric Stainless Steel Crowns (`pediatric-stainless-steel-crowns`) | None (`undefined`) | `kBUurhL65f0` | 06:30 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 39 | Pediatric Space Maintainers (`pediatric-space-maintainers`) | None (`undefined`) | `uP9WlOYZ44s` | 06:40 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 40 | Custom Porcelain Veneers (`porcelain-veneers`) | None (`undefined`) | `2fwS1HPTI7E` | 06:28 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 41 | Aesthetic Gingival Recontouring (`gingival-recontouring`) | None (`undefined`) | `pypKSixRPjk` | 01:29 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 42 | Knocked-Out Tooth Emergency Management (`knocked-out-tooth-avulsion`) | `azqHq51iRCA` (01:12) | `1d-Wj9p9fIw` | 06:59 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 43 | Emergency Broken Tooth Repair (`emergency-broken-tooth-repair`) | `0n4cQC3v48o` (n/a) | `Pz89JoSOFOk` | 07:33 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 44 | Recementation of Dislodged Crown or Bridge (`recement-dislodged-crown-bridge`) | None (`undefined`) | `50DCSU_kfQo` | 05:23 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 45 | Nitrous Oxide Inhalation Sedation (`nitrous-oxide-inhalation-sedation`) | None (`undefined`) | `NkOUD2UBmJA` | 06:59 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 46 | Moderate Oral Conscious Sedation (`oral-sedation`) | None (`undefined`) | `Cs6p1_kNsxA` | 01:08 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 47 | Deep Intravenous Dental Sedation (`intravenous-dental-sedation`) | None (`undefined`) | `VbWSqBIOp3U` | 02:49 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |
| 48 | Recurrent Aphthous Stomatitis Management (`recurrent-aphthous-ulcer-care`) | None (`undefined`) | `ZPZuI83zCXU` | 08:48 | Yes (200) | oEmbed 200 · Watch OK · Embeddable | Verified HTTP 200 |

---

## 3. Availability & Restriction Findings

- **47 / 48** videos reported `playabilityStatus: "OK"`, `playableInEmbed: true`, oEmbed HTTP `200`, and valid `i.ytimg.com` HTTP `200` thumbnails.
- **1 / 48 — Apicoectomy (Root-End Microsurgery) (`OXtAju-bC-g`):** oEmbed (`200`), thumbnail (`200`), and runtime metadata (`03:21`) are present, while YouTube watch-page status returned `LOGIN_REQUIRED` (sign-in / age-restricted playback gate). Per project rules, the exact requested ID `OXtAju-bC-g` is preserved (not silently swapped), and `YouTubeClickToLoadPlayer` handles restriction errors gracefully with a direct YouTube watch action.
- **Routine Tooth Extraction (`tG4EMO6yGKA`):** Resolved from `/live/tG4EMO6yGKA`; currently a completed archived live broadcast (`35:55`, `playableInEmbed: true`). Active ongoing live streams are also supported dynamically via `getVideoData()?.isLive`.

---

## 4. Verification Summary

- **Typecheck & Production Build:** `pnpm --filter @dentalvis/common build`, `pnpm --filter @dentalvis/ui build`, `pnpm --filter web typecheck`, and `pnpm --filter web build` exited `0` (60/60 routes built).
- **Vitest Suites (`packages/database`):** `catalogueIntegrity.test.ts` (9), `procedureDetailIntegration.test.ts` (8), `procedureVisualizationInventory.test.ts` (4), `searchAndDiscovery.test.ts` (12), `systemIntegration.test.ts` (15), `visualizationCoverage.test.ts` (3) — **6/6 files passed (51/51 tests)**.
- **Playwright Live Route Verification (`http://127.0.0.1:3100`):**
  - All **48 / 48** `/procedures/[slug]` routes returned HTTP `200`, verified exact `data-video-id`, `0` old video ID leaks, `0` pre-click embeds, matched YouTube runtimes, and zero broken poster images.
  - Interactive playback verified on `root-canal-treatment` (`HzD_5vXf7dQ`), `routine-tooth-extraction` (`tG4EMO6yGKA`), and `apicoectomy` (`OXtAju-bC-g`) over `youtube-nocookie.com`.
  - Player reset verified cleanly across route navigation, strict Tamil/EN UI labels verified, and zero overflow confirmed across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`).
