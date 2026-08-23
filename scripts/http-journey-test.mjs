import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE = (process.env.BASE_URL || "http://127.0.0.1:3001").replace(/\/$/, "");
const CONCURRENCY = Number(process.env.HTTP_CONCURRENCY || 24);
const pathsFile = join(process.cwd(), "reports", "journey-http-paths.json");

const IMAGE_RE = /<img[\s>]|\.webp|\.jpg|\.jpeg|\.png/i;
const MAILTO_NAV_RE = /(?:http-equiv=["']refresh["'][^>]*url=mailto:|window\.location\s*=\s*["']mailto:)/i;
const TITLE_ERROR_RE = /sayfa bulunamadı|page not found|\b404\b/i;
const H1_ERROR_RE = /<h1[^>]*>\s*(Application error|This page could not be found|Sayfa bulunamadı)/i;

function pageTitle(html) {
  const match = html.match(/<title>([^<]+)<\/title>/i);
  return match ? match[1].trim() : "";
}

function classify(status, locationHeader, html, finalUrl) {
  if (String(finalUrl).startsWith("mailto:") || String(locationHeader || "").startsWith("mailto:")) {
    return "mailto";
  }
  if (status === 404) return "404";
  if (status >= 500) return "500";
  if (status !== 200) return `status-${status}`;
  if (MAILTO_NAV_RE.test(html)) return "mailto";
  const title = pageTitle(html);
  if (!title) return "empty-title";
  if (TITLE_ERROR_RE.test(title) || H1_ERROR_RE.test(html)) return "error-page";
  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const h1Text = h1Match ? h1Match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "";
  if (!h1Text) return "empty-h1";
  if (!/rel=["']canonical["']/i.test(html)) return "missing-canonical";
  if (/nextaplojistik|nextap\.co|localhost:\d+/i.test(html)) return "legacy-brand";
  if (!IMAGE_RE.test(html)) return "no-image";
  if (html.length < 4000) return "too-small";
  return null;
}

async function fetchOne(path) {
  const url = `${BASE}${path}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(url, {
      redirect: "manual",
      signal: controller.signal,
      headers: { accept: "text/html" },
    });
    const location = res.headers.get("location") || "";
    if (res.status >= 300 && res.status < 400) {
      if (location.startsWith("mailto:")) {
        return { path, status: res.status, error: "mailto", location };
      }
      const next = location.startsWith("http") ? location : `${BASE}${location}`;
      const follow = await fetch(next, { redirect: "follow", signal: controller.signal, headers: { accept: "text/html" } });
      const html = await follow.text();
      return {
        path,
        status: follow.status,
        error: classify(follow.status, follow.headers.get("location"), html, follow.url),
        bytes: html.length,
      };
    }
    const html = await res.text();
    return {
      path,
      status: res.status,
      error: classify(res.status, location, html, res.url),
      bytes: html.length,
    };
  } catch (err) {
    return { path, status: 0, error: err?.name === "AbortError" ? "timeout" : String(err?.message || err) };
  } finally {
    clearTimeout(timer);
  }
}

async function runPool(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function workerLoop() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => workerLoop()));
  return results;
}

async function main() {
  const payload = JSON.parse(readFileSync(pathsFile, "utf8"));
  const paths = payload.paths;
  if (!Array.isArray(paths) || paths.length < 1000) {
    throw new Error(`journey-http-paths.json eksik veya kısa (${paths?.length ?? 0})`);
  }

  console.log(`HTTP test ${BASE} · ${paths.length} URL · concurrency ${CONCURRENCY}`);
  const started = Date.now();
  let done = 0;
  const results = await runPool(paths, CONCURRENCY, async (path) => {
    const result = await fetchOne(path);
    done += 1;
    if (done % 250 === 0 || done === paths.length) {
      const elapsed = ((Date.now() - started) / 1000).toFixed(1);
      console.log(`  ${done}/${paths.length} (${elapsed}s)`);
    }
    return result;
  });

  const failed = results.filter((item) => item.error);
  const byError = {};
  for (const item of failed) {
    byError[item.error] = (byError[item.error] || 0) + 1;
  }

  const report = {
    generatedAt: new Date().toISOString(),
    base: BASE,
    total: paths.length,
    ok: results.length - failed.length,
    failed: failed.length,
    byError,
    samples: failed.slice(0, 80),
    allFailed: failed.map((item) => ({ path: item.path, status: item.status, error: item.error })),
  };

  mkdirSync(join(process.cwd(), "reports"), { recursive: true });
  writeFileSync(join(process.cwd(), "reports", "journeys-http.json"), JSON.stringify(report, null, 2), "utf8");
  console.log(`\nOK ${report.ok}/${report.total}`);
  if (failed.length) {
    console.error("FAIL groups:", byError);
    for (const item of failed.slice(0, 20)) {
      console.error(`  ${item.status} ${item.error} ${item.path}`);
    }
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
