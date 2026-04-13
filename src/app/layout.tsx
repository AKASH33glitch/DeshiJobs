import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Largest Job Site in Bangladesh, Search Jobs | DeshiJobs",
  description:
    "DeshiJobs is the largest job site in Bangladesh. Search thousands of jobs, apply online, and find your dream career. New jobs posted daily from top employers.",
  keywords: [
    "jobs in Bangladesh",
    "DeshiJobs",
    "Bangladesh jobs",
    "career",
    "employment",
    "চাকরি",
    "বিডিজবস",
    "বাংলাদেশ চাকরি",
  ],
  openGraph: {
    title: "DeshiJobs - Bangladesh's Largest Job Site",
    description:
      "Find your dream job among 4,637+ live jobs. Bangladesh's most trusted job portal.",
    type: "website",
    locale: "en_BD",
    url: "https://www.deshijobs.com",
    siteName: "DeshiJobs",
  },
  twitter: {
    card: "summary_large_image",
    title: "DeshiJobs - Bangladesh's Largest Job Site",
    description:
      "Find your dream job among 4,637+ live jobs. Bangladesh's most trusted job portal.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#1a3764" />
        {/* JSON-LD for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "DeshiJobs",
              url: "https://www.deshijobs.com",
              description: "Bangladesh's Largest Job Site",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://www.deshijobs.com/jobs?keyword={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-white antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
