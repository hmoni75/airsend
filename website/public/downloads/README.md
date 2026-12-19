# AirSend Official Download Binaries (`public/downloads/`)

Drop your compiled AirSend desktop and mobile installer packages directly into this folder using the filenames configured in `src/lib/downloads.ts`:

- **For Mac (Apple Silicon)**: `AirSend-2.4.0-arm64.dmg`
- **For Mac (Intel)**: `AirSend-2.4.0-x64.dmg`
- **For Windows (64-bit .exe)**: `AirSend-Setup-2.4.0-x64.exe`
- **For Windows (ARM64 .exe)**: `AirSend-Setup-2.4.0-arm64.exe`
- **For Windows IT Fleet (.msi)**: `AirSend-2.4.0-enterprise-x64.msi`
- **For Linux (Ubuntu / Debian .deb)**: `airsend_2.4.0_amd64.deb`
- **For Linux (Fedora / RHEL .rpm)**: `airsend-2.4.0-1.x86_64.rpm`
- **For Linux (Universal .AppImage)**: `AirSend-2.4.0-x86_64.AppImage`
- **For Android (Direct Signed .apk)**: `AirSend-2.4.0-universal.apk`

Once a file (or external CDN / App Store / Google Play URL) is uploaded, set `isLiveBinary: true` on that entry in `src/lib/downloads.ts` and update its `sha256` hash—the button on `/download` immediately switches to direct 1-click file download.
