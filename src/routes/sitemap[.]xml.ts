import { createFileRoute } from "@tanstack/react-router";
import { getSortedAppIds } from "@/utils/apps";
import { getSiteUrl } from "@/utils/routes";

interface SitemapPage {
  path: string;
  /** Date of the last content change (YYYY-MM-DD). Bump it when the page text changes. */
  updated: string;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
}

/** Date of the last content change for each app page. */
const APP_UPDATED: Record<string, string> = {
  "croissant-electron": "2026-10-21",
  "kim-these": "2026-10-21",
  "llama-ts": "2026-11-25",
  logimons: "2026-10-21",
  openworldcar: "2026-10-21",
  pastryvital: "2026-10-21",
  puerto: "2026-11-25",
  "tokyo-ts": "2026-11-25",
};

const PAGES: SitemapPage[] = [
  { path: "", updated: "2026-12-11", changefreq: "weekly", priority: 1.0 },
  { path: "/apps", updated: "2026-12-11", changefreq: "weekly", priority: 0.9 },
  ...getSortedAppIds().map((id): SitemapPage => ({
    path: `/apps/${id}`,
    updated: APP_UPDATED[id] ?? "2026-10-21",
    changefreq: "monthly",
    priority: 0.7,
  })),
  { path: "/stack", updated: "2026-08-25", changefreq: "monthly", priority: 0.9 },
  { path: "/explore", updated: "2026-08-05", changefreq: "monthly", priority: 0.8 },
  { path: "/contact", updated: "2026-08-25", changefreq: "monthly", priority: 0.8 },
];

const LOCALES = ["fr", "en"] as const;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const baseUrl = getSiteUrl();

        const entries: string[] = [];

        // The root path only redirects to a locale, so it is not listed.
        for (const page of PAGES) {
          for (const locale of LOCALES) {
            const loc = `${baseUrl}/${locale}${page.path}`;
            const frAlt = `${baseUrl}/fr${page.path}`;
            const enAlt = `${baseUrl}/en${page.path}`;

            entries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${page.updated}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="${frAlt}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enAlt}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${frAlt}" />
  </url>`);
          }
        }

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>`;

        return new Response(sitemap.trim(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=86400, s-maxage=86400",
          },
        });
      },
    },
  },
});
