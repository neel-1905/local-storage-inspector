export interface RawStorageEntry {
  key: string;
  value: string;
}

export interface StorageEntry extends RawStorageEntry {
  size: number;
  isJson: boolean;
  prettySize: string;
}

export interface RawScanResult {
  url: string;
  scannedAt: Date;
  entries: RawStorageEntry[];
}

export interface ScanWarning {
  id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
}

export interface SecurityFinding {
  type:
    | "jwt"
    | "refresh-token"
    | "access-token"
    | "password"
    | "api-key"
    | "secret"
    | "unknown";

  key: string;
  message: string;
  severity: "low" | "medium" | "high";
}

export interface FrameworkDetection {
  name: string;
  key: string;
  description: string;
}

export interface ScanAnalysis {
  totalSize: number;
  entries: StorageEntry[];

  warnings: ScanWarning[];
  security: SecurityFinding[];
  frameworks: FrameworkDetection[];
  performance: PerformanceAnalysis;
}

export interface ScanReport {
  raw: RawScanResult;
  analysis: ScanAnalysis;
}

export interface PerformanceAnalysis {
  totalSize: number;
  prettyTotalSize: string;

  largestEntry: StorageEntry | null;

  averageEntrySize: number;
  prettyAverageEntrySize: string;

  oversizedEntries: StorageEntry[];

  topEntries: StorageEntry[];
}
