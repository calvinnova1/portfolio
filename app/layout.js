import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const roleTitle = "Machine Learning Engineer & Statistician";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${roleTitle}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["Machine Learning Engineer", "Statistician", "Data Scientist", "AI Engineer", "Python", "Portfolio"],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | ${roleTitle}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${site.name} | ${roleTitle}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111214" },
    { media: "(prefers-color-scheme: light)", color: "#f5f5f4" },
  ],
};

// Runs before paint so the stored theme is applied without a flash.
// Dark is the default; light only if the visitor chose it.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.setAttribute("data-theme","light");}catch(e){}})();`;

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: roleTitle,
    url: site.url,
    description: site.description,
  };

  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
