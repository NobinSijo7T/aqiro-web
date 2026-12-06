export interface InstallerAsset {
  label: string;
  filename: string;
  url: string;
}

export interface LinksConfig {
  version: string;
  downloads: {
    windows: InstallerAsset;
    linux: {
      deb: InstallerAsset;
      rpm: InstallerAsset;
    };
  };
  links: {
    github: string;
    releases: string;
    donation: string;
  };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidHttpUrl(value: unknown): value is string {
  if (!isNonEmptyString(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidInstallerAsset(value: unknown): value is InstallerAsset {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    isNonEmptyString(candidate.label) &&
    isNonEmptyString(candidate.filename) &&
    isValidHttpUrl(candidate.url)
  );
}

export function validateLinksConfig(payload: unknown): LinksConfig {
  if (!payload || typeof payload !== "object") {
    throw new Error("Download configuration must be a JSON object.");
  }

  const root = payload as Record<string, unknown>;
  if (!isNonEmptyString(root.version)) {
    throw new Error("Download configuration is missing a valid version.");
  }

  const downloads = root.downloads as Record<string, unknown> | undefined;
  if (!downloads || typeof downloads !== "object") {
    throw new Error("Download configuration is missing downloads.");
  }

  if (!isValidInstallerAsset(downloads.windows)) {
    throw new Error("Download configuration is missing a valid Windows installer.");
  }

  const linux = downloads.linux as Record<string, unknown> | undefined;
  if (!linux || typeof linux !== "object") {
    throw new Error("Download configuration is missing Linux packages.");
  }

  if (!isValidInstallerAsset(linux.deb) || !isValidInstallerAsset(linux.rpm)) {
    throw new Error("Download configuration is missing valid Linux DEB or RPM packages.");
  }

  const links = root.links as Record<string, unknown> | undefined;
  if (
    !links ||
    typeof links !== "object" ||
    !isValidHttpUrl(links.github) ||
    !isValidHttpUrl(links.releases) ||
    !isValidHttpUrl(links.donation)
  ) {
    throw new Error("Download configuration is missing valid project links.");
  }

  return {
    version: root.version.trim(),
    downloads: {
      windows: downloads.windows,
      linux: {
        deb: linux.deb,
        rpm: linux.rpm,
      },
    },
    links: {
      github: links.github,
      releases: links.releases,
      donation: links.donation,
    },
  };
}

export async function fetchLinksConfig(signal?: AbortSignal): Promise<LinksConfig> {
  const response = await fetch("/links.json", {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Unable to load download configuration (HTTP ${response.status}).`);
  }

  const json: unknown = await response.json();
  return validateLinksConfig(json);
}
