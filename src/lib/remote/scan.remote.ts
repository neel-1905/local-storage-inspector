import { query } from "$app/server";
import { z } from "zod";

import { scanWebsite } from "../server/crawler/scanner";
import { enrichEntries } from "../server/crawler/analyzers/enrich";
import { analyze } from "../server/crawler/analyzers";
import type { ScanReport } from "../server/crawler/types";

export const scan = query(
  z.url({
    error: "URL is invalid!",
  }),
  async (url): Promise<ScanReport> => {
    const raw = await scanWebsite(url);

    const entries = enrichEntries(raw.entries);

    const analysis = analyze(entries);

    return {
      raw,
      analysis,
    };
  },
);
