import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CATEGORIES } from "@/lib/directory";
import MoreDropdown from "@/components/MoreDropdown";
import { CLUSTER, OPERATOR, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VibeReference: choose your AI coding workflow and tools",
    template: "%s | VibeReference",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "VibeReference: choose your AI coding workflow and tools",
    description: SITE_DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VibeReference",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VibeReference: choose your AI coding workflow and tools",
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${OPERATOR.url}/#organization`,
      name: OPERATOR.shortName,
      legalName: OPERATOR.name,
      url: OPERATOR.url,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${OPERATOR.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <header className="border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur-xs z-20 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between h-14">
              <Link
                href="/"
                className="font-bold text-lg text-gray-900 hover:text-blue-600 transition-colors tracking-tight"
              >
                VibeReference
              </Link>
              <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 overflow-hidden">
                <ul className="flex items-center gap-1 list-none m-0 p-0">
                  {CATEGORIES.map((c, i) => (
                    <li key={c.slug} className={i >= 6 ? "hidden xl:block" : undefined}>
                      <Link
                        href={`/${c.slug}`}
                        className="text-sm text-gray-500 hover:text-gray-900 px-2.5 py-1.5 rounded-md hover:bg-gray-100 transition-colors whitespace-nowrap"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                  <li className="xl:hidden">
                    <MoreDropdown categories={CATEGORIES.slice(6)} />
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-gray-200 bg-white mt-20 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto py-12">
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-10 list-none m-0 p-0">
                {CATEGORIES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/${c.slug}`}
                      className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-gray-100 pt-6 mb-6">
              <p className="text-sm font-semibold text-gray-900 mb-3">
                The Data Advantage builder path
              </p>
              <ol className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-2 list-none m-0 p-0">
                {CLUSTER.map((site, i) => (
                  <li key={site.name} className="text-sm text-gray-600">
                    <span className="text-gray-500">{i + 1}. </span>
                    {site.current ? (
                      <span className="font-medium text-gray-900">{site.name}</span>
                    ) : (
                      <a
                        href={site.url}
                        className="font-medium text-blue-700 hover:text-blue-800 transition-colors"
                      >
                        {site.name}
                      </a>
                    )}
                    <span>: {site.job}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                Run by{" "}
                <a
                  href={OPERATOR.url}
                  className="hover:text-gray-700 underline transition-colors"
                >
                  {OPERATOR.name}
                </a>
              </p>
              <nav aria-label="Legal">
                <ul className="flex items-center gap-4 list-none m-0 p-0 text-sm">
                  <li>
                    <Link href="/policy" className="text-gray-500 hover:text-gray-700 transition-colors">
                      Privacy policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="text-gray-500 hover:text-gray-700 transition-colors">
                      Terms of use
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
