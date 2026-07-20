import type { FrameworkDetection, StorageEntry } from "../types";

interface FrameworkMatcher {
  name: string;
  description: string;
  matches: (entry: StorageEntry) => boolean;
}

const FRAMEWORKS: FrameworkMatcher[] = [
  {
    name: "Redux Persist",
    description: "Redux Persist state detected.",
    matches: ({ key }) => key === "persist:root",
  },
  {
    name: "TanStack Query",
    description: "Persisted TanStack Query cache detected.",
    matches: ({ key }) =>
      key.toLowerCase().includes("react-query") ||
      key.toLowerCase().includes("tanstack"),
  },
  {
    name: "Zustand",
    description: "Persisted Zustand store detected.",
    matches: ({ key }) => key.toLowerCase().includes("zustand"),
  },
  {
    name: "Firebase Auth",
    description: "Firebase authentication data detected.",
    matches: ({ key }) => key.startsWith("firebase:"),
  },
  {
    name: "Supabase",
    description: "Supabase session detected.",
    matches: ({ key }) => key.startsWith("sb-"),
  },
  {
    name: "NextAuth",
    description: "NextAuth session detected.",
    matches: ({ key }) => key.toLowerCase().includes("nextauth"),
  },
  {
    name: "Clerk",
    description: "Clerk authentication detected.",
    matches: ({ key }) => key.toLowerCase().includes("__clerk"),
  },
  {
    name: "Auth0",
    description: "Auth0 authentication detected.",
    matches: ({ key }) => key.toLowerCase().includes("auth0"),
  },
];

export function analyzeFrameworks(
  entries: StorageEntry[],
): FrameworkDetection[] {
  const detections: FrameworkDetection[] = [];

  for (const entry of entries) {
    for (const framework of FRAMEWORKS) {
      if (!framework.matches(entry)) continue;

      detections.push({
        name: framework.name,
        key: entry.key,
        description: framework.description,
      });

      break;
    }
  }

  return detections;
}
