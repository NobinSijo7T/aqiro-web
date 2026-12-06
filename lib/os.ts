export type DetectedOS = "windows" | "linux" | "unknown";

interface NavigatorWithUAData extends Navigator {
  userAgentData?: {
    platform?: string;
  };
}

export function detectOperatingSystem(): DetectedOS {
  if (typeof window === "undefined") {
    return "unknown";
  }

  const nav = window.navigator as NavigatorWithUAData;
  const uaPlatform = (nav.userAgentData?.platform ?? "").toLowerCase();
  const legacyPlatform = (nav.platform ?? "").toLowerCase();
  const userAgent = (nav.userAgent ?? "").toLowerCase();

  // Check mobile/tablet or Apple desktop platforms first so they never fall
  // through to an incompatible Windows/Linux installer.
  if (
    /iphone|ipad|ipod|android/.test(userAgent) ||
    /mac|darwin/.test(uaPlatform) ||
    /mac/.test(legacyPlatform) ||
    /macintosh|mac os x/.test(userAgent)
  ) {
    return "unknown";
  }

  if (
    uaPlatform.includes("win") ||
    legacyPlatform.includes("win") ||
    userAgent.includes("windows")
  ) {
    return "windows";
  }

  if (
    uaPlatform.includes("linux") ||
    legacyPlatform.includes("linux") ||
    legacyPlatform.includes("x11") ||
    (userAgent.includes("linux") && !userAgent.includes("android"))
  ) {
    return "linux";
  }

  return "unknown";
}
