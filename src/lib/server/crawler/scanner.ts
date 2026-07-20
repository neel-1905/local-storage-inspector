import { type Page } from "playwright";

import { closeBrowser, createBrowser } from "./browser";
import type { RawScanResult, RawStorageEntry } from "./types";

export async function scanWebsite(url: string): Promise<RawScanResult> {
  const browser = await createBrowser();

  try {
    const page = await browser.newPage();

    await visitPage(page, url);

    const entries = await extractLocalStorage(page);

    return {
      url,
      scannedAt: new Date(),
      entries,
    };
  } finally {
    await closeBrowser(browser);
  }
}

async function visitPage(page: Page, url: string): Promise<void> {
  await page.goto(url, {
    waitUntil: "networkidle",
    timeout: 30_000,
  });
}

async function extractLocalStorage(page: Page): Promise<RawStorageEntry[]> {
  return page.evaluate(() => {
    const entries: RawStorageEntry[] = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (!key) continue;

      entries.push({
        key,
        value: localStorage.getItem(key) ?? "",
      });
    }

    return entries;
  });
}
