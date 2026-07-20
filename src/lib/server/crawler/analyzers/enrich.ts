import type { RawStorageEntry, StorageEntry } from "../types";
import { formatBytes, getByteSize } from "../utils/bytes";
import { isJson } from "../utils/json.utils";

export function enrichEntries(entries: RawStorageEntry[]): StorageEntry[] {
  return entries.map((entry) => ({
    ...entry,
    size: getByteSize(entry.value),
    prettySize: formatBytes(getByteSize(entry.value)),
    isJson: isJson(entry.value),
  }));
}
