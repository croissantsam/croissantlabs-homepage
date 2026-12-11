import { HeadContent, Link, Scripts, createRootRoute, useParams } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { getMessages } from "@/utils/i18n";
import { getSiteUrl } from "@/utils/routes";

import appCss from "@/ui/styles/globals.css?url";

const siteUrl = getSiteUrl();
const socialImage = `${siteUrl}/og-image.png`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "CroissantLabs",
      },
      {
        name: "theme-color",
        content: "#c4673f",
      },
      {
        property: "og:site_name",
        content: "CroissantLabs",
      },
      {
        property: "og:image",
        content: socialImage,
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  }),
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
});

function NotFoundPage() {
  const { locale } = useParams({ strict: false });
  const lang = locale === "en" ? "en" : "fr";
  const { notFound } = getMessages(lang);

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="glass max-w-lg rounded-3xl p-8 text-center md:p-10">
        <div
          className="font-display text-5xl md:text-6xl"
          style={{
            background: "linear-gradient(90deg, var(--terracotta), var(--sunset), var(--ochre))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          404
        </div>
        <h1 className="font-display mt-3 text-2xl md:text-3xl">{notFound.title}</h1>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{notFound.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/{-$locale}"
            params={{ locale: lang }}
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-white shadow-lg transition hover:scale-[1.02]"
            style={{ background: "linear-gradient(135deg, var(--terracotta), var(--sunset))" }}
          >
            {notFound.homeCta}
          </Link>
          <Link
            to="/{-$locale}/apps"
            params={{ locale: lang }}
            className="glass-tint rounded-xl px-5 py-2.5 text-sm font-medium transition hover:scale-[1.02]"
          >
            {notFound.appsCta}
          </Link>
        </div>
      </div>
    </main>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const { locale } = useParams({ strict: false });
  const lang = locale === "en" ? "en" : "fr";

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>{children}</ThemeProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
