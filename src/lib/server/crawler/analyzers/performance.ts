import type { PerformanceAnalysis, StorageEntry } from "../types";
import { formatBytes } from "../utils/bytes";

const OVERSIZED_THRESHOLD = 500 * 1024; // 500 KB
const TOP_ENTRIES_LIMIT = 5;

export function analyzePerformance(
  entries: StorageEntry[],
): PerformanceAnalysis {
  const sortedEntries = [...entries].sort((a, b) => b.size - a.size);

  const totalSize = entries.reduce((sum, entry) => sum + entry.size, 0);

  const averageEntrySize = entries.length > 0 ? totalSize / entries.length : 0;

  return {
    totalSize,
    prettyTotalSize: formatBytes(totalSize),

    largestEntry: sortedEntries[0] ?? null,

    averageEntrySize,
    prettyAverageEntrySize: formatBytes(averageEntrySize),

    oversizedEntries: sortedEntries.filter(
      (entry) => entry.size >= OVERSIZED_THRESHOLD,
    ),

    topEntries: sortedEntries.slice(0, TOP_ENTRIES_LIMIT),
  };
}
