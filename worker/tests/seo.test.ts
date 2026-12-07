import { describe, expect, it } from "vitest";
import {
  env,
  createExecutionContext,
  waitOnExecutionContext,
} from "cloudflare:test";
import worker from "../src/index";
import type { Env } from "../src/index";

const bindings = env as Env;

async function fetchWorker(
  url: string,
  init?: RequestInit,
  overrides: Partial<Env> = {},
) {
  const ctx = createExecutionContext();
  const res = await worker.fetch(
    new Request(url, init),
    { ...bindings, ...overrides },
    ctx,
  );
  await waitOnExecutionContext(ctx);
  return res;
}

describe("Worker edge SEO endpoints and status codes", () => {
  it("serves robots.txt as plain text without HTML fallback", async () => {
    const res = await fetchWorker("http://localhost:8787/robots.txt");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/plain");
    const body = await res.text();
    expect(body).toContain("Sitemap: http://localhost:8787/sitemap.xml");
    expect(body).not.toContain("<html");
  });

  it("serves sitemap.xml as XML with localized and feature URLs", async () => {
    const res = await fetchWorker("http://localhost:8787/sitemap.xml");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("application/xml");
    const body = await res.text();
    expect(body).toContain("<urlset");
    expect(body).toContain("/ja");
    expect(body).toContain("/pt");
    expect(body).toContain("/es");
    expect(body).toContain("/temporary-email-with-password");
    expect(body).toContain("/cloudflare-temp-email");
    expect(body).toContain("/custom-domain-temp-email");
  });

  it("returns 301 canonical redirects for http and www when BETTER_AUTH_URL is https", async () => {
    const httpRes = await fetchWorker(
      "http://vmail.dev/api-docs",
      { redirect: "manual" },
      { BETTER_AUTH_URL: "https://vmail.dev" },
    );
    expect(httpRes.status).toBe(301);
    expect(httpRes.headers.get("Location")).toBe("https://vmail.dev/api-docs");

    const wwwRes = await fetchWorker(
      "https://www.vmail.dev/",
      { redirect: "manual" },
      { BETTER_AUTH_URL: "https://vmail.dev" },
    );
    expect(wwwRes.status).toBe(301);
    expect(wwwRes.headers.get("Location")).toBe("https://vmail.dev/");
  });

  it("returns 200 with localized HTML for /ja and real 404 for unknown routes", async () => {
    const jaRes = await fetchWorker("http://localhost:8787/ja");
    expect(jaRes.status).toBe(200);
    expect(jaRes.headers.get("X-Robots-Tag")).toBe("index, follow");
    const jaHtml = await jaRes.text();
    expect(jaHtml).toContain('<html lang="ja">');
    expect(jaHtml).toContain("window.__VMAIL_CONFIG__");

    const missingRes = await fetchWorker("http://localhost:8787/nonexistent-page");
    expect(missingRes.status).toBe(404);
    expect(missingRes.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
  });
});
