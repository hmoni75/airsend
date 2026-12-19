# AirSend Fresh Website Master Plan (`airsend.org`)

## 1. Design Direction & Inspiration
- **Primary Inspiration**: Zoho Mail (`zoho.com/mail`) — sticky mega-nav, 85% crisp light rhythm (`#FFFFFF` + `#F2F7FF` ice-blue washes), asymmetric royal/electric-blue bento showcases (`#0061FF`), 3-headache problem framing, connected onboarding stepper, and "With AirSend vs. Typical Hosts" pill comparison.
- **Secondary Inspirations**: Proton Mail (`proton.me/mail`) tangible security micro-cards over sunlit editorial photography, Infomaniak (`infomaniak.com/en`) transparent data governance & human support clarity, plus modern SaaS bento hierarchy (accent-word headlines `#101010` + `#0061FF`, floating angled hero stat cards, center-elevated `#0061FF` Most Popular pricing card, and bold `#0061FF` closing CTA banner).

## 2. 1-by-1 Page Roadmap
- **Page 0 (Global Shell)**: Official `#0061FF` / `#101010` / `#F1F1F1` design tokens, `Logo_Dark.svg` sticky mega-header, and full enterprise footer (`info@airsend.org`, `support@airsend.org`, LinkedIn & Facebook) — **Completed**
- **Page 1 (`/`)**: 11-section flagship Homepage — **Completed**
- **Page 2 (`/features`)**: Visual Features Suite — **Completed**
- **Page 3 (`/workspace`)**: Workspace & Admin Console tour — **Completed**
- **Page 4 (`/pricing`)**: Pricing & Mixed-Seat Budget Builder — **Completed**
- **Page 5 (`/security`)**: Security, Privacy & 4-Hour Audited Governance — **Completed**
- **Page 6 (`/migration`)**: 4-Step Easy Migration & 5-Check Team Pilot — *Pending instruction*
- **Page 7 (`/apps`)**: Webmail, Offline AirSend Desktop & IMAP/SMTP Apps — *Pending instruction*
- **Page 8 (`/partners`)**: IT Partners, MSPs & Partner Console — *Pending instruction*
- **Page 9 (`/contact`)**: Interactive Sales, Migration & Support Enquiry Page — *Pending instruction*
- **Page 10 (`/faq`, `/privacy`, `/terms`)**: Searchable Buyer FAQ & Legal Pages — *Pending instruction*
- **Page 11 (`/download`)**: Download AirSend App Hub (to be completed after all core pages are done) — *Planned*

## 3. Download Page Blueprint (`Page 11` — `/download`)
1. **Smart OS-Detecting Hero + Official App Icons (`App Icon_01/02/03.png`)**:
   - Auto-detects visitor OS to surface the primary 1-click download CTA while linking to all platform installers below, alongside current release version & build date.
2. **Desktop Direct-Download Cards (Hosted Installers)**:
   - **macOS (Apple Silicon — M1/M2/M3/M4)**: `.dmg` installer & `.zip`
   - **macOS (Intel — x86_64)**: `.dmg` installer & `.zip`
   - **Windows**: `64-bit (x64)` `.exe`, enterprise `.msi` (for IT deployment), and `ARM64`
   - **Linux**: `.deb` (Ubuntu/Debian), `.rpm` (Fedora/RHEL), and `.AppImage` / `.tar.gz`
3. **Mobile Download Cards**:
   - **Android**: Google Play Store badge + Direct signed `.apk` download file
   - **iOS & iPadOS**: Apple App Store badge + QR code quick-install
4. **Verification, Offline Security & IT Deployment**:
   - Copyable **SHA-256 checksums** & code-signing details for every uploaded installer file.
   - Highlights **AirSend Desktop's Encrypted Native Offline Database** (offline search, drafts, queued replies) and enrolled-device remote wipe.
   - Minimum OS requirements, release changelog, and quick links to **Webmail (`mail.airsend.org`)** & **IMAP/SMTP App Password setup**.

## 4. Figma Master File Convention (Mandatory Rule)
- **Single Master Figma File**: Always work inside `https://www.figma.com/design/vbWLsc6luS8AspfLlaKEag` (`fileKey: "vbWLsc6luS8AspfLlaKEag"`, Team: `UI Firm` / `team::1218156681805736169`). **Never** create separate new Figma files for subsequent website pages.
- **Two-Page File Structure**:
  1. **`Airsend Desktop`** — Contains all desktop website page frames arranged side-by-side (`Homepage — AirSend (Desktop)`, `Page 02 · Features Suite (Desktop)`, `Page 03 · Workspace & Admin Console (Desktop)`, etc.). Always place every new page design as a new top-level sibling frame beside the existing frames on `Airsend Desktop`.
  2. **`Brand System & Components`** — Single source of truth for AirSend color/radius/spacing variables and reusable master components (`Logo / AirSend Dark`, `Logo / AirSend White`, `Button`, etc.) to reuse across all frames on `Airsend Desktop`.
