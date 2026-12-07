import assert from "node:assert/strict";
import test from "node:test";
import {
  createRobotsResponse,
  createSeoHtmlResponse,
  createSitemapResponse,
  getCanonicalRedirectUrl,
} from "./seo.ts";

const SAMPLE_TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Default</title>
    <!--SEO_HEAD-->
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

test("robots.txt returns plain text with sitemap when site is public", async () => {
  const res = createRobotsResponse(
    "https://vmail.dev/robots.txt",
    "https://vmail.dev",
    false,
  );
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Content-Type"), "text/plain; charset=utf-8");
  const body = await res.text();
  assert.match(body, /Allow: \//);
  assert.match(body, /Disallow: \/dashboard/);
  assert.match(body, /Sitemap: https:\/\/vmail\.dev\/sitemap\.xml/);
  assert.doesNotMatch(body, /<html/i);
});

test("robots.txt disallows crawling when site password is enabled", async () => {
  const res = createRobotsResponse(
    "https://vmail.dev/robots.txt",
    "https://vmail.dev",
    true,
  );
  const body = await res.text();
  assert.equal(body, "User-agent: *\nDisallow: /\n");
});

test("sitemap.xml returns valid XML with locales, hreflang, and feature pages", async () => {
  const res = createSitemapResponse(
    "https://vmail.dev/sitemap.xml",
    "https://vmail.dev",
  );
  assert.equal(res.status, 200);
  assert.equal(
    res.headers.get("Content-Type"),
    "application/xml; charset=utf-8",
  );
  const xml = await res.text();
  assert.match(xml, /<loc>https:\/\/vmail\.dev\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/vmail\.dev\/ja<\/loc>/);
  assert.match(xml, /<loc>https:\/\/vmail\.dev\/pt<\/loc>/);
  assert.match(xml, /<loc>https:\/\/vmail\.dev\/es<\/loc>/);
  assert.match(
    xml,
    /<loc>https:\/\/vmail\.dev\/temporary-email-with-password<\/loc>/,
  );
  assert.match(
    xml,
    /<loc>https:\/\/vmail\.dev\/cloudflare-temp-email<\/loc>/,
  );
  assert.match(
    xml,
    /<loc>https:\/\/vmail\.dev\/custom-domain-temp-email<\/loc>/,
  );
  assert.match(xml, /<loc>https:\/\/vmail\.dev\/api-docs<\/loc>/);
  assert.match(xml, /hreflang="x-default"/);
  assert.match(xml, /hreflang="ja"/);
});

test("canonical redirect normalizes http, www, index.html, and trailing slash without breaking localhost", () => {
  assert.equal(
    getCanonicalRedirectUrl("http://vmail.dev/", "https://vmail.dev"),
    "https://vmail.dev/",
  );
  assert.equal(
    getCanonicalRedirectUrl("https://www.vmail.dev/api-docs", "https://vmail.dev"),
    "https://vmail.dev/api-docs",
  );
  assert.equal(
    getCanonicalRedirectUrl("https://vmail.dev/ja/", "https://vmail.dev"),
    "https://vmail.dev/ja",
  );
  assert.equal(
    getCanonicalRedirectUrl("https://vmail.dev/index.html", "https://vmail.dev"),
    "https://vmail.dev/",
  );
  assert.equal(
    getCanonicalRedirectUrl("http://localhost:8787/", "http://localhost:8787"),
    null,
  );
  assert.equal(
    getCanonicalRedirectUrl("http://localhost:8787/api-docs", "https://vmail.dev"),
    null,
  );
});

test("edge HTML rendering injects localized metadata, JSON-LD, and SSR fallback", async () => {
  const homeRes = createSeoHtmlResponse(
    SAMPLE_TEMPLATE,
    "https://vmail.dev/",
    "https://vmail.dev",
  );
  assert.equal(homeRes.status, 200);
  assert.equal(homeRes.headers.get("X-Robots-Tag"), "index, follow");
  const homeHtml = await homeRes.text();
  assert.match(homeHtml, /<html lang="en">/);
  assert.match(homeHtml, /<link rel="canonical" href="https:\/\/vmail\.dev\/" \/>/);
  assert.match(homeHtml, /hreflang="ja"/);
  assert.match(homeHtml, /application\/ld\+json/);
  assert.match(homeHtml, /Virtual Temporary Email/);

  const jaRes = createSeoHtmlResponse(
    SAMPLE_TEMPLATE,
    "https://vmail.dev/ja",
    "https://vmail.dev",
  );
  assert.equal(jaRes.status, 200);
  const jaHtml = await jaRes.text();
  assert.match(jaHtml, /<html lang="ja">/);
  assert.match(jaHtml, /<link rel="canonical" href="https:\/\/vmail\.dev\/ja" \/>/);
  assert.match(jaHtml, /捨てメアド/);

  const featureRes = createSeoHtmlResponse(
    SAMPLE_TEMPLATE,
    "https://vmail.dev/cloudflare-temp-email",
    "https://vmail.dev",
  );
  assert.equal(featureRes.status, 200);
  const featureHtml = await featureRes.text();
  assert.match(featureHtml, /Open-Source Cloudflare Temp Email/);
  assert.match(featureHtml, /BreadcrumbList/);

  const customDomainRes = createSeoHtmlResponse(
    SAMPLE_TEMPLATE,
    "https://vmail.dev/custom-domain-temp-email",
    "https://vmail.dev",
  );
  assert.equal(customDomainRes.status, 200);
  const customDomainHtml = await customDomainRes.text();
  assert.match(customDomainHtml, /Temp Mail with Your Own Custom Domain/);
});

test("private routes are noindex and unknown routes return real 404", async () => {
  const dashRes = createSeoHtmlResponse(
    SAMPLE_TEMPLATE,
    "https://vmail.dev/dashboard/keys",
    "https://vmail.dev",
  );
  assert.equal(dashRes.status, 200);
  assert.equal(dashRes.headers.get("X-Robots-Tag"), "noindex, nofollow");
  const dashHtml = await dashRes.text();
  assert.match(dashHtml, /<meta name="robots" content="noindex, nofollow" \/>/);
  assert.doesNotMatch(dashHtml, /<link rel="canonical"/);

  const notFoundRes = createSeoHtmlResponse(
    SAMPLE_TEMPLATE,
    "https://vmail.dev/does-not-exist",
    "https://vmail.dev",
  );
  assert.equal(notFoundRes.status, 404);
  assert.equal(notFoundRes.headers.get("X-Robots-Tag"), "noindex, nofollow");
});
