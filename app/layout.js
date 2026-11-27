import "./globals.css";
import { site } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Machine Learning Engineer`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Machine Learning Engineer",
    "AI Engineer",
    "Data Scientist",
    "Statistician",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} | Machine Learning Engineer`,
    description: site.description,
    url: site.url,
    siteName: `${site.name} Portfolio`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${site.name} | Machine Learning Engineer`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0a0b10",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Machine Learning Engineer",
    url: site.url,
    description: site.description,
  };

  return (
    <html lang="en">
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
