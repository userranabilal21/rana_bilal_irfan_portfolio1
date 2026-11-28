import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { personal } from "@/data/personal";
import { LazyAssistant } from "@/components/ui/LazyAssistant";

export const metadata: Metadata = {
  metadataBase: new URL(personal.seo.url),
  title: {
    default: personal.seo.title,
    template: `%s — ${personal.name}`,
  },
  description: personal.seo.description,
  applicationName: `${personal.name} — Portfolio`,
  keywords: [
    "Rana Muhammad Bilal Irfan",
    "Rana Bilal Irfan",
    "junior full stack developer",
    "web developer Karachi",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "Three.js",
    "WebGL portfolio",
    "live web projects",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  publisher: personal.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: personal.seo.title,
    description: personal.seo.description,
    url: personal.seo.url,
    siteName: personal.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: personal.seo.title,
    description: personal.seo.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#10110F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Junior Full Stack Developer",
  description: personal.seo.description,
  url: personal.seo.url,
  email: personal.email ? `mailto:${personal.email}` : undefined,
  telephone: personal.phone ?? undefined,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/userranabilal21",
    "https://www.linkedin.com/in/rana-bilal-irfan-75887a446/",
    "https://x.com/brm_developers",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Three.js",
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");var theme=(t==="light"||t==="dark")?t:"dark";document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* The two variable faces carry the whole first screen. Preloading the
            Latin subsets lets the hero paint in its final typeface immediately
            instead of repainting when the CSS-discovered font arrives — that
            swap was what kept LCP several seconds behind FCP on mobile. */}
        <link
          rel="preload"
          href="/fonts/inter-var-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/space-grotesk-var-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        {/* Official Instagram gradient, referenced by the social icon. */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute size-0 overflow-hidden"
        >
          <defs>
            <linearGradient id="instagram-brand" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="28%" stopColor="#FA7E1E" />
              <stop offset="52%" stopColor="#D62976" />
              <stop offset="74%" stopColor="#962FBF" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
        </svg>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>

        <ThemeProvider>
          <SmoothScrollProvider>
            <MotionProvider>
              <div className="grain" aria-hidden="true" />
              <Navbar />
              <CommandPalette />
              <PageTransition>{children}</PageTransition>
              <Footer />
              <Toaster
                theme="dark"
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: "var(--color-ink-soft)",
                    border: "1px solid var(--color-line)",
                    color: "var(--color-bone)",
                  },
                }}
              />
              <LazyAssistant />
            </MotionProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}