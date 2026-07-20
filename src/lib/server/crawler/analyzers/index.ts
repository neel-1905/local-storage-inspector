import type { ScanAnalysis, StorageEntry } from "../types";
import { analyzeFrameworks } from "./frameworks";
import { analyzePerformance } from "./performance";

export function analyze(entries: StorageEntry[]): ScanAnalysis {
  return {
    totalSize: entries.reduce((sum, entry) => sum + entry.size, 0),
    entries,

    performance: analyzePerformance(entries),
    warnings: [],
    security: [],
    frameworks: analyzeFrameworks(entries),
  };
}
