import { useEffect } from "react";
import {
  buildHreflangLinks,
  resolvePublicRoute,
} from "../../../shared/seo";

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    document.head.appendChild(el);
  }
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
}

export function useSeoHead(pathname: string) {
  useEffect(() => {
    const page = resolvePublicRoute(pathname);
    const origin = window.location.origin;
    const canonicalUrl = new URL(page.canonicalPath, origin).href;

    document.title = page.title;
    document.documentElement.lang = page.htmlLang;

    upsertMeta('meta[name="description"]', {
      name: "description",
      content: page.description,
    });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: page.robots,
    });
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: page.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: page.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: page.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: page.description,
    });

    const existingCanonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (page.robots === "index, follow") {
      upsertLink('link[rel="canonical"]', {
        rel: "canonical",
        href: canonicalUrl,
      });
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());

    if (page.includeHreflang) {
      for (const alternate of buildHreflangLinks(origin)) {
        const link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = alternate.hreflang;
        link.href = alternate.href;
        document.head.appendChild(link);
      }
    }
  }, [pathname]);
}
