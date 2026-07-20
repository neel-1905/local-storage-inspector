import type { SecurityFinding, StorageEntry } from "../types";

interface SecurityRule {
  type: SecurityFinding["type"];
  severity: SecurityFinding["severity"];
  message: string;
  matches: (entry: StorageEntry) => boolean;
}

const JWT_REGEX = /^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

const SECURITY_RULES: SecurityRule[] = [
  {
    type: "jwt",
    severity: "high",
    message: "JWT detected in localStorage.",
    matches: ({ value }) => JWT_REGEX.test(value),
  },
  {
    type: "access-token",
    severity: "high",
    message: "Access token detected.",
    matches: ({ key }) =>
      key.toLowerCase().includes("access_token") ||
      key.toLowerCase().includes("access-token"),
  },
  {
    type: "refresh-token",
    severity: "high",
    message: "Refresh token detected.",
    matches: ({ key }) =>
      key.toLowerCase().includes("refresh_token") ||
      key.toLowerCase().includes("refresh-token"),
  },
  {
    type: "api-key",
    severity: "high",
    message: "API key detected.",
    matches: ({ key }) =>
      key.toLowerCase().includes("api_key") ||
      key.toLowerCase().includes("apikey") ||
      key.toLowerCase().includes("api-key"),
  },
  {
    type: "password",
    severity: "high",
    message: "Password detected.",
    matches: ({ key }) => key.toLowerCase().includes("password"),
  },
  {
    type: "secret",
    severity: "high",
    message: "Secret detected.",
    matches: ({ key }) => key.toLowerCase().includes("secret"),
  },
];

export function analyzeSecurity(entries: StorageEntry[]): SecurityFinding[] {
  const findings: SecurityFinding[] = [];

  for (const entry of entries) {
    for (const rule of SECURITY_RULES) {
      if (!rule.matches(entry)) continue;

      findings.push({
        type: rule.type,
        key: entry.key,
        message: rule.message,
        severity: rule.severity,
      });

      break;
    }
  }

  return findings;
}
