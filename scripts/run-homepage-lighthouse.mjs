import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { createRequire } from 'node:module';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

const require = createRequire(import.meta.url);
const lighthouseConfig = require('../lighthouse.config.cjs');

const label = process.argv.at(-1);
if (!label || !/^[a-z0-9][a-z0-9-]*$/.test(label)) {
  console.error('Usage: pnpm lighthouse:homepage -- <label>');
  process.exit(2);
}

const root = process.cwd();
const outputDir = path.join(root, 'artifacts', 'lighthouse', label);
const url = 'http://127.0.0.1:4173/';
const required = ['largest-contentful-paint', 'total-blocking-time', 'total-byte-weight'];
const resolveChromePath = () => {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    path.join(
      os.homedir(),
      'Library/Caches/ms-playwright/chromium-1194/chrome-mac/Chromium.app/Contents/MacOS/Chromium',
    ),
  ].filter(Boolean);
  return candidates.find((candidate) => existsSync(candidate));
};

const chromePath = resolveChromePath();
let chrome;

const waitForChrome = async (port) => {
  const deadline = Date.now() + 15_000;
  const endpoint = `http://127.0.0.1:${port}/json/version`;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(endpoint, { signal: AbortSignal.timeout(1_000) });
      if (response.ok) return;
    } catch {
      // Chrome is still starting or its debugging endpoint is not ready.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Chrome DevTools endpoint did not become ready within 15 seconds: ${endpoint}`);
};

const startChromeWithRetries = async () => {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      chrome = await launch({
        chromePath,
        chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
      });
      await waitForChrome(chrome.port);
      return;
    } catch (error) {
      lastError = error;
      if (chrome) {
        try {
          await chrome.kill();
        } catch {
          // Ignore cleanup errors while retrying Chrome startup.
        }
        chrome = undefined;
      }
      console.error(`Chrome startup attempt ${attempt}/3 failed: ${error.message}`);
    }
  }
  throw new Error(`Chrome failed to start after 3 attempts: ${lastError?.message ?? 'unknown error'}`);
};

try {
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Preview check failed: ${response.status} ${response.statusText}`);
  const html = await response.text();
  const requiredMarkup = [
    ['prerender marker', /<div[^>]*id=["']root["'][^>]*data-prerender-path=["']\/["']/i],
    ['server-rendered header', /id=["']header["']/i],
    ['server-rendered hero', /id=["']main-visual["']/i],
    ['hero source', /(?:src|srcset)=["'][^"']*\/hero\/gallery-86-\d+\.(?:webp|avif|jpg|png)/i],
  ];
  for (const [name, pattern] of requiredMarkup) {
    if (!pattern.test(html)) throw new Error(`Preview preflight failed: missing ${name}`);
  }

  await startChromeWithRetries();

  const runs = [];
  for (let index = 1; index <= 5; index += 1) {
    const result = await lighthouse(
      url,
      {
        port: chrome.port,
        output: 'json',
        logLevel: 'error',
      },
      lighthouseConfig,
    );
    if (!result?.lhr) throw new Error(`Lighthouse returned no result for run ${index}`);

    const { audits, finalDisplayedUrl, lighthouseVersion } = result.lhr;
    if (required.some((id) => !Number.isFinite(audits[id]?.numericValue))) {
      throw new Error(`Missing required audit in run ${index}`);
    }

    await fs.writeFile(
      path.join(outputDir, `run-${String(index).padStart(2, '0')}.json`),
      JSON.stringify(result.lhr, null, 2),
    );
    runs.push({
      run: index,
      lcpMs: audits['largest-contentful-paint'].numericValue,
      tbtMs: audits['total-blocking-time'].numericValue,
      bytes: audits['total-byte-weight'].numericValue,
      lcpElement: audits['largest-contentful-paint-element']?.details?.items?.[0]?.node?.snippet ?? 'not reported',
      finalUrl: finalDisplayedUrl,
      lighthouseVersion,
    });
    console.log(JSON.stringify(runs.at(-1)));
  }

  const median = (key) => [...runs].map((run) => run[key]).sort((a, b) => a - b)[2];
  const summary = { label, url, runs, median: { lcpMs: median('lcpMs'), tbtMs: median('tbtMs'), bytes: median('bytes') } };
  await fs.writeFile(path.join(outputDir, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log(JSON.stringify(summary, null, 2));
} catch (error) {
  await fs.rm(outputDir, { recursive: true, force: true }).catch(() => {});
  throw error;
} finally {
  if (chrome) {
    try {
      await chrome.kill();
    } catch {
      // Lighthouse results are already persisted; cleanup must not fail the run.
    }
  }
}
