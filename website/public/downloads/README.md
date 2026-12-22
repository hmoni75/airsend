# AirSend Official Download Binaries (`public/downloads/`)

Drop your compiled AirSend desktop and mobile installer packages directly into this folder using the filenames configured in `src/lib/downloads.ts`:

- **For Mac (Apple Silicon)**: `AirSend-2.4.0-arm64.dmg`
- **For Mac (Intel)**: `AirSend-2.4.0-x64.dmg`
- **For Windows (64-bit .exe)**: `AirSend-Setup-2.4.0-x64.exe`
- **For Windows (ARM64 .exe)**: `AirSend-Setup-2.4.0-arm64.exe`
- **For Android (Direct Signed .apk)**: `AirSend-2.4.0-universal.apk`

Once a binary file (or your live Google Play / Apple App Store URL) is added, set `isLiveBinary: true` on that entry in `src/lib/downloads.ts` to activate direct 1-click downloading on `/download`.
