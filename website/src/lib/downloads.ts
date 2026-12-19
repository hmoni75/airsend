export type PlatformId = "macos" | "windows" | "linux" | "android" | "ios";

export interface DownloadArtifact {
  id: string;
  platform: PlatformId;
  platformLabel: string;
  label: string;
  shortLabel: string;
  archBadge: string;
  fileName: string;
  size: string;
  requirements: string;
  /**
   * Drop the matching installer file into `website/public/downloads/<fileName>`
   * (or paste an external CDN / App Store / Play Store URL) and set `isLiveBinary: true`
   * to activate direct 1-click downloading.
   */
  url: string;
  isLiveBinary: boolean;
  isStoreLink?: boolean;
  sha256: string;
  signingNote: string;
  primary?: boolean;
}

export const RELEASE_METADATA = {
  version: "2.4.0",
  releasedOn: "December 2026",
  channel: "Stable Production Channel",
} as const;

export const DOWNLOAD_ARTIFACTS: DownloadArtifact[] = [
  // macOS
  {
    id: "mac-arm64",
    platform: "macos",
    platformLabel: "macOS",
    label: "For Mac (Apple Silicon)",
    shortLabel: "Apple Silicon (.dmg)",
    archBadge: "M1 · M2 · M3 · M4",
    fileName: "AirSend-2.4.0-arm64.dmg",
    size: "74.2 MB",
    requirements: "macOS 12 Monterey or later (Apple Silicon)",
    url: "/downloads/AirSend-2.4.0-arm64.dmg",
    isLiveBinary: false,
    sha256:
      "8f4c2e91b07a64d3e5129c8a47f103d6b9e2c4815a7d0f3e6b2914c8a5d70e31",
    signingNote: "Apple Developer ID Signed & Notarized",
    primary: true,
  },
  {
    id: "mac-intel",
    platform: "macos",
    platformLabel: "macOS",
    label: "For Mac (Intel)",
    shortLabel: "Intel Mac (.dmg)",
    archBadge: "Intel x86_64",
    fileName: "AirSend-2.4.0-x64.dmg",
    size: "78.6 MB",
    requirements: "macOS 12 Monterey or later (Intel Core / Xeon)",
    url: "/downloads/AirSend-2.4.0-x64.dmg",
    isLiveBinary: false,
    sha256:
      "3a91d74e6c2058f1b4e902a7d5c381f6e04b92d7c185a3f06e4d29b8c7150a42",
    signingNote: "Apple Developer ID Signed & Notarized",
  },

  // Windows
  {
    id: "win-x64",
    platform: "windows",
    platformLabel: "Windows",
    label: "For Windows (64-bit .exe)",
    shortLabel: "Windows x64 (.exe)",
    archBadge: "x64 Standard",
    fileName: "AirSend-Setup-2.4.0-x64.exe",
    size: "68.4 MB",
    requirements: "Windows 10 (1903+) or Windows 11 (64-bit)",
    url: "/downloads/AirSend-Setup-2.4.0-x64.exe",
    isLiveBinary: false,
    sha256:
      "c51e08a49d27b36f8104e9c2a75d1b38f06e49c2d81a73b5e904c6f21a8d37b9",
    signingNote: "EV Authenticode Signed Binary",
    primary: true,
  },
  {
    id: "win-arm64",
    platform: "windows",
    platformLabel: "Windows",
    label: "For Windows (ARM64 .exe)",
    shortLabel: "Windows ARM64 (.exe)",
    archBadge: "Snapdragon / ARM64",
    fileName: "AirSend-Setup-2.4.0-arm64.exe",
    size: "65.9 MB",
    requirements: "Windows 11 on ARM (Surface / Snapdragon)",
    url: "/downloads/AirSend-Setup-2.4.0-arm64.exe",
    isLiveBinary: false,
    sha256:
      "7d20b94f1e83c65a0942d7b1f58e3c60a91d47e2b83f05c6d19a4e72b08c53f4",
    signingNote: "EV Authenticode Signed Binary",
  },
  {
    id: "win-msi",
    platform: "windows",
    platformLabel: "Windows",
    label: "For Windows IT Fleet (.msi)",
    shortLabel: "Enterprise MDM (.msi)",
    archBadge: "Intune · GPO",
    fileName: "AirSend-2.4.0-enterprise-x64.msi",
    size: "71.0 MB",
    requirements: "Silent deployment for Intune, SCCM & Active Directory GPO",
    url: "/downloads/AirSend-2.4.0-enterprise-x64.msi",
    isLiveBinary: false,
    sha256:
      "1b64e92d8a05c73f4910b8e2d67a3c59f04e81b2c79d35a6e108f4c29b7a51d8",
    signingNote: "EV Authenticode Signed MSI Package",
  },

  // Linux
  {
    id: "linux-deb",
    platform: "linux",
    platformLabel: "Linux",
    label: "For Linux (Ubuntu / Debian .deb)",
    shortLabel: "Debian / Ubuntu (.deb)",
    archBadge: "amd64 / x86_64",
    fileName: "airsend_2.4.0_amd64.deb",
    size: "64.8 MB",
    requirements: "Ubuntu 22.04+, Debian 12+, Linux Mint, Pop!_OS",
    url: "/downloads/airsend_2.4.0_amd64.deb",
    isLiveBinary: false,
    sha256:
      "9e37c10a5f82d46b1903e8a4c72f5d19b08e64c2a91f73d5e049b8c61a2d75e0",
    signingNote: "GPG-Signed Debian Package",
    primary: true,
  },
  {
    id: "linux-rpm",
    platform: "linux",
    platformLabel: "Linux",
    label: "For Linux (Fedora / RHEL .rpm)",
    shortLabel: "Fedora / RHEL (.rpm)",
    archBadge: "x86_64 RPM",
    fileName: "airsend-2.4.0-1.x86_64.rpm",
    size: "66.1 MB",
    requirements: "Fedora 39+, RHEL 9+, Rocky Linux, AlmaLinux, openSUSE",
    url: "/downloads/airsend-2.4.0-1.x86_64.rpm",
    isLiveBinary: false,
    sha256:
      "4f82a19c6d03e75b2814f9c0a63d8e27b51c94f0d82e63a7c195b0f48e2a63c7",
    signingNote: "GPG-Signed RPM Package",
  },
  {
    id: "linux-appimage",
    platform: "linux",
    platformLabel: "Linux",
    label: "For Linux (Universal .AppImage)",
    shortLabel: "Universal (.AppImage)",
    archBadge: "Portable x86_64",
    fileName: "AirSend-2.4.0-x86_64.AppImage",
    size: "72.5 MB",
    requirements: "Any modern 64-bit Linux distribution (glibc 2.31+)",
    url: "/downloads/AirSend-2.4.0-x86_64.AppImage",
    isLiveBinary: false,
    sha256:
      "6a15d83f0c92e47b3108a6d9e54c2f71b09d83e4a72c65f1e084b9d37c2a16f5",
    signingNote: "GPG-Detached Signature Verified",
  },

  // Android
  {
    id: "android-play",
    platform: "android",
    platformLabel: "Android",
    label: "For Android (Google Play)",
    shortLabel: "Google Play Store",
    archBadge: "Android 10+",
    fileName: "com.airsend.mail (Google Play)",
    size: "31.4 MB",
    requirements: "Android 10 or newer with Play Services",
    url: "https://play.google.com/store/apps",
    isLiveBinary: false,
    isStoreLink: true,
    sha256:
      "Play App Signing Managed · Verified Release Certificate",
    signingNote: "Google Play App Signing",
    primary: true,
  },
  {
    id: "android-apk",
    platform: "android",
    platformLabel: "Android",
    label: "For Android (Direct Signed .apk)",
    shortLabel: "Direct Signed (.apk)",
    archBadge: "arm64-v8a Universal",
    fileName: "AirSend-2.4.0-universal.apk",
    size: "34.8 MB",
    requirements: "Android 10+ (Direct MDM or offline fleet installation)",
    url: "/downloads/AirSend-2.4.0-universal.apk",
    isLiveBinary: false,
    sha256:
      "2c79f04e8b16d53a9027c8f1e64b3d58a07f92c4e81d63b5a904e7c21f8b36a9",
    signingNote: "AirSend Release Keystore v2/v3 Signed",
  },

  // iOS & iPadOS
  {
    id: "ios-appstore",
    platform: "ios",
    platformLabel: "iOS & iPadOS",
    label: "For iOS & iPadOS (App Store)",
    shortLabel: "Apple App Store",
    archBadge: "iPhone & iPad",
    fileName: "AirSend Business Mail (App Store)",
    size: "36.2 MB",
    requirements: "iOS 16.0+ or iPadOS 16.0+ (Face ID / Touch ID supported)",
    url: "https://apps.apple.com",
    isLiveBinary: false,
    isStoreLink: true,
    sha256:
      "Apple App Store FairPlay Encrypted & Notarized Distribution",
    signingNote: "Apple App Store Distribution",
    primary: true,
  },
];

export function getArtifactsByPlatform(
  platform: PlatformId
): DownloadArtifact[] {
  return DOWNLOAD_ARTIFACTS.filter((a) => a.platform === platform);
}
