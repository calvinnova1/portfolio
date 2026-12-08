import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import SiteEffects from "@/components/SiteEffects";
import { site, contact } from "@/data/site";

export default function SiteLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    image: `${site.url}${site.portrait}`,
    address: { "@type": "PostalAddress", addressLocality: "Enugu", addressCountry: "NG" },
    alumniOf: "University of Nigeria, Nsukka",
    sameAs: [contact.github, contact.linkedin],
  };
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Loader />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <SiteEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
