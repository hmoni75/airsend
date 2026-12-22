type PlatformId = "macos" | "windows" | "android" | "ios";

export interface DownloadArtifact {
  id: string;
  platform: PlatformId;
  label: string;
  fileName: string;
  size: string;
  requirements: string;
  /**
   * Drop the matching installer file into `website/public/downloads/<fileName>`
   * (or paste your live App Store / Google Play / CDN URL) and set `isLiveBinary: true`
   * to activate direct 1-click downloading.
   */
  url: string;
  isLiveBinary: boolean;
  isStoreLink?: boolean;
}

export const RELEASE_METADATA = {
  version: "2.4.0",
  releasedOn: "December 2026",
  channel: "Stable Production Channel",
} as const;

const DOWNLOAD_ARTIFACTS: DownloadArtifact[] = [
  // macOS
  {
    id: "mac-arm64",
    platform: "macos",
    label: "For Mac (Apple Silicon)",
    fileName: "AirSend-2.4.0-arm64.dmg",
    size: "74.2 MB",
    requirements: "macOS 12 Monterey or later (Apple Silicon)",
    url: "/downloads/AirSend-2.4.0-arm64.dmg",
    isLiveBinary: false,
  },
  {
    id: "mac-intel",
    platform: "macos",
    label: "For Mac (Intel)",
    fileName: "AirSend-2.4.0-x64.dmg",
    size: "78.6 MB",
    requirements: "macOS 12 Monterey or later (Intel Core / Xeon)",
    url: "/downloads/AirSend-2.4.0-x64.dmg",
    isLiveBinary: false,
  },

  // Windows
  {
    id: "win-x64",
    platform: "windows",
    label: "For Windows (64-bit .exe)",
    fileName: "AirSend-Setup-2.4.0-x64.exe",
    size: "68.4 MB",
    requirements: "Windows 10 (1903+) or Windows 11 (64-bit)",
    url: "/downloads/AirSend-Setup-2.4.0-x64.exe",
    isLiveBinary: false,
  },
  {
    id: "win-arm64",
    platform: "windows",
    label: "For Windows (ARM64 .exe)",
    fileName: "AirSend-Setup-2.4.0-arm64.exe",
    size: "65.9 MB",
    requirements: "Windows 11 on ARM (Surface / Snapdragon)",
    url: "/downloads/AirSend-Setup-2.4.0-arm64.exe",
    isLiveBinary: false,
  },

  // Android
  {
    id: "android-play",
    platform: "android",
    label: "For Android (Google Play)",
    fileName: "com.airsend.mail (Google Play)",
    size: "31.4 MB",
    requirements: "Android 10 or newer with Play Services",
    url: "https://play.google.com/store/apps",
    isLiveBinary: false,
    isStoreLink: true,
  },
  {
    id: "android-apk",
    platform: "android",
    label: "For Android (Direct Signed .apk)",
    fileName: "AirSend-2.4.0-universal.apk",
    size: "34.8 MB",
    requirements: "Android 10+ (Direct installation)",
    url: "/downloads/AirSend-2.4.0-universal.apk",
    isLiveBinary: false,
  },

  // iOS & iPadOS
  {
    id: "ios-appstore",
    platform: "ios",
    label: "For iOS & iPadOS (App Store)",
    fileName: "AirSend Business Mail (App Store)",
    size: "36.2 MB",
    requirements: "iOS 16.0+ or iPadOS 16.0+ (Face ID / Touch ID supported)",
    url: "https://apps.apple.com",
    isLiveBinary: false,
    isStoreLink: true,
  },
];

export function getArtifactsByPlatform(
  platform: PlatformId
): DownloadArtifact[] {
  return DOWNLOAD_ARTIFACTS.filter((a) => a.platform === platform);
}
