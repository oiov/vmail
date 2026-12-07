import {
  FEATURE_LANDINGS,
  SEO_LOCALES,
  buildHreflangLinks,
  buildJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  getCanonicalOrigin,
  normalizePathname,
  resolvePublicRoute,
  type PublicPageMeta,
} from "../../shared/seo.ts";

export type PublicAppConfig = {
  emailDomain: string[];
  turnstileKey: string;
  turnstileEnabled: boolean;
  cookiesSecret: string;
  authEnabled: boolean;
  apiDailyLimit: number;
  mailboxDailyLimit: number;
  maxActiveMailboxes: number;
  maxApiKeys: number;
  setupRequired: boolean;
  upgradeNotice: string;
  sitePasswordEnabled: boolean;
  apiRateLimitPerMinute: number;
  openApiEnabled: boolean;
  showAff: boolean;
  enabledSenders: string[];
  sendChannel: string;
  senderEmail: string;
};

const FALLBACK_HTML_TEMPLATE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vmail</title>
    <!--SEO_HEAD-->
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function getCanonicalRedirectUrl(
  requestUrl: string,
  betterAuthUrl: string | undefined,
): string | null {
  const current = new URL(requestUrl);
  let targetProtocol = current.protocol;
  let targetHost = current.host;
  let shouldRedirect = false;

  if (betterAuthUrl) {
    try {
      const canonical = new URL(betterAuthUrl);
      const canonicalHost = canonical.hostname.toLowerCase();
      const requestHost = current.hostname.toLowerCase();
      const isLocalHost =
        requestHost === "localhost" ||
        requestHost === "127.0.0.1" ||
        requestHost.endsWith(".test") ||
        requestHost.endsWith(".local");

      if (canonical.protocol === "https:" && !isLocalHost) {
        const isSameApexHttp =
          requestHost === canonicalHost && current.protocol !== "https:";
        const isWwwAlias = requestHost === `www.${canonicalHost}`;
        if (isSameApexHttp || isWwwAlias) {
          targetProtocol = canonical.protocol;
          targetHost = canonical.host;
          shouldRedirect = true;
        }
      }
    } catch {
      // Ignore malformed BETTER_AUTH_URL and keep current origin.
    }
  }

  let targetPath = current.pathname;
  if (targetPath === "/index.html") {
    targetPath = "/";
    shouldRedirect = true;
  } else if (targetPath.length > 1 && targetPath.endsWith("/")) {
    const normalized = normalizePathname(targetPath);
    const resolved = resolvePublicRoute(normalized);
    if (resolved.kind !== "not-found" && resolved.kind !== "private") {
      targetPath = resolved.canonicalPath;
      shouldRedirect = true;
    }
  } else if (targetPath !== targetPath.toLowerCase()) {
    const resolved = resolvePublicRoute(targetPath);
    if (
      resolved.kind !== "not-found" &&
      resolved.kind !== "private" &&
      resolved.canonicalPath !== targetPath
    ) {
      targetPath = resolved.canonicalPath;
      shouldRedirect = true;
    }
  }

  if (!shouldRedirect) {
    return null;
  }

  const next = new URL(current.toString());
  next.protocol = targetProtocol;
  next.host = targetHost;
  next.pathname = targetPath;
  return next.toString();
}

export function buildSeoHeadTags(
  page: PublicPageMeta,
  origin: string,
  initialConfig?: PublicAppConfig,
): string {
  const canonicalUrl = new URL(page.canonicalPath, origin).href;
  const ogImageUrl = new URL("/preview.png", origin).href;
  const tags: string[] = [
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<meta name="robots" content="${escapeHtml(page.robots)}" />`,
  ];

  if (page.robots === "index, follow") {
    tags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  }

  if (page.includeHreflang) {
    for (const alternate of buildHreflangLinks(origin)) {
      tags.push(
        `<link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" />`,
      );
    }
  }

  const ogType =
    page.kind === "feature" || page.kind === "api-docs" ? "article" : "website";
  tags.push(
    `<meta property="og:site_name" content="Vmail" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
  );

  const jsonLdItems = buildJsonLd(page, origin);
  for (const item of jsonLdItems) {
    tags.push(
      `<script type="application/ld+json">${safeJsonForScript(item)}</script>`,
    );
  }

  if (initialConfig) {
    tags.push(
      `<script>window.__VMAIL_CONFIG__=${safeJsonForScript(initialConfig)};</script>`,
    );
  }

  return tags.join("\n    ");
}

export function buildSsrFallbackHtml(page: PublicPageMeta): string {
  if (page.kind === "private") {
    return `<main><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.summary)}</p></main>`;
  }

  const sections: string[] = [
    `<header><nav aria-label="Primary"><a href="/">Vmail</a> <a href="/api-docs">API Docs</a> <a href="/temporary-email-with-password">Password Recovery</a> <a href="/cloudflare-temp-email">Cloudflare Self-Host</a> <a href="/send-temporary-email">Send Temp Email</a> <a href="/email-testing-for-qa">QA API Testing</a> <a href="/custom-domain-temp-email">Custom Domain</a></nav></header>`,
    `<main>`,
    `<h1>${escapeHtml(page.h1)}</h1>`,
    `<p>${escapeHtml(page.summary)}</p>`,
  ];

  if (page.locale) {
    const highlights = page.locale.highlights
      .map(
        (item) =>
          `<li><h2>${item.href ? `<a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a>` : escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p></li>`,
      )
      .join("");
    const steps = page.locale.steps
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join("");
    sections.push(
      `<section><ul>${highlights}</ul></section>`,
      `<section><h2>${escapeHtml(page.locale.stepsTitle)}</h2><ol>${steps}</ol></section>`,
    );
  }

  if (page.feature) {
    const highlights = page.feature.highlights
      .map(
        (item) =>
          `<li><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p></li>`,
      )
      .join("");
    const steps = page.feature.steps
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join("");
    const rows = page.feature.comparisonRows
      .map(
        (row) =>
          `<tr><th>${escapeHtml(row.capability)}</th><td>${escapeHtml(row.vmail)}</td><td>${escapeHtml(row.typical)}</td></tr>`,
      )
      .join("");
    sections.push(
      `<p><a href="${escapeHtml(page.feature.ctaHref)}">${escapeHtml(page.feature.ctaLabel)}</a></p>`,
      `<section><ul>${highlights}</ul></section>`,
      `<section><h2>${escapeHtml(page.feature.stepsTitle)}</h2><ol>${steps}</ol></section>`,
      `<section><h2>${escapeHtml(page.feature.comparisonTitle)}</h2><table><tbody>${rows}</tbody></table></section>`,
    );
    if (page.feature.codeBlock) {
      sections.push(
        `<section><h2>${escapeHtml(page.feature.codeBlock.title)}</h2><pre><code>${escapeHtml(page.feature.codeBlock.code)}</code></pre></section>`,
      );
    }
  }

  if (page.kind === "api-docs") {
    sections.push(
      `<section><h2>REST API v1 Endpoints</h2><ul><li>POST /api/v1/mailboxes — Create a disposable mailbox (60–86400s TTL)</li><li>GET /api/v1/mailboxes/:id — Get mailbox metadata</li><li>GET /api/v1/mailboxes/:id/messages — List messages with cursor pagination</li><li>GET /api/v1/mailboxes/:id/messages/:messageId — Read full message HTML/text</li><li>DELETE /api/v1/mailboxes/:id/messages/:messageId — Delete a message</li></ul></section>`,
    );
  }

  if (page.faqs && page.faqs.length > 0) {
    const faqHtml = page.faqs
      .map(
        (faq) =>
          `<details><summary>${escapeHtml(faq.question)}</summary><p>${escapeHtml(faq.answer)}</p></details>`,
      )
      .join("");
    sections.push(`<section><h2>FAQ</h2>${faqHtml}</section>`);
  }

  const localeLinks = SEO_LOCALES.map(
    (locale) =>
      `<a href="${escapeHtml(locale.path)}" hreflang="${escapeHtml(locale.hreflang)}">${escapeHtml(locale.nativeName)}</a>`,
  ).join(" ");
  const featureLinks = FEATURE_LANDINGS.map(
    (feature) =>
      `<a href="${escapeHtml(feature.path)}">${escapeHtml(feature.h1)}</a>`,
  ).join(" ");

  sections.push(
    `</main>`,
    `<footer><nav aria-label="Guides">${featureLinks} <a href="/api-docs">API Docs</a> <a href="/about">About</a> <a href="/privacy">Privacy</a> <a href="/terms">Terms</a></nav><nav aria-label="Languages">${localeLinks}</nav></footer>`,
  );

  return `<div class="vmail-ssr-shell" style="padding:2rem;color:#eef3f0;background:#1d2120;font-family:system-ui,-apple-system,sans-serif">${sections.join("")}</div>`;
}

export function renderSeoHtml(
  templateHtml: string,
  page: PublicPageMeta,
  origin: string,
  initialConfig?: PublicAppConfig,
): string {
  const base = templateHtml || FALLBACK_HTML_TEMPLATE;
  const seoHead = buildSeoHeadTags(page, origin, initialConfig);
  const ssrFallback = buildSsrFallbackHtml(page);

  let html = base.replace(
    /<html\b[^>]*>/i,
    `<html lang="${escapeHtml(page.htmlLang)}">`,
  );
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(page.title)}</title>`,
  );

  if (html.includes("<!--SEO_HEAD-->")) {
    html = html.replace("<!--SEO_HEAD-->", seoHead);
  } else {
    html = html.replace("</head>", `    ${seoHead}\n  </head>`);
  }

  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${ssrFallback}</div>`,
  );

  return html;
}

export function createRobotsResponse(
  requestUrl: string,
  betterAuthUrl: string | undefined,
  sitePasswordEnabled: boolean,
): Response {
  const origin = getCanonicalOrigin(betterAuthUrl, requestUrl);
  return new Response(buildRobotsTxt(origin, sitePasswordEnabled), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export function createSitemapResponse(
  requestUrl: string,
  betterAuthUrl: string | undefined,
): Response {
  const origin = getCanonicalOrigin(betterAuthUrl, requestUrl);
  return new Response(buildSitemapXml(origin), {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export function createSeoHtmlResponse(
  templateHtml: string,
  requestUrl: string,
  betterAuthUrl: string | undefined,
  initialConfig?: PublicAppConfig,
): Response {
  const parsedUrl = new URL(requestUrl);
  const page = resolvePublicRoute(parsedUrl.pathname);
  const origin = getCanonicalOrigin(betterAuthUrl, requestUrl);
  const status = page.kind === "not-found" ? 404 : 200;
  const html = renderSeoHtml(templateHtml, page, origin, initialConfig);

  const headers = new Headers({
    "Content-Type": "text/html; charset=utf-8",
    "X-Robots-Tag": page.robots,
  });
  if (page.kind === "private" || page.kind === "not-found") {
    headers.set("Cache-Control", "no-store");
  } else {
    headers.set("Cache-Control", "public, max-age=300");
  }

  return new Response(html, { status, headers });
}
