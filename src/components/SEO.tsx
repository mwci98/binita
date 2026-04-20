import { Helmet } from 'react-helmet-async';
import { BUSINESS_INFO } from '../constants';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  path?: string;
}

export const SEO = ({ 
  title, 
  description, 
  keywords = "Notary Public Guwahati, Affidavit Notary, Narengi Notary, Document Attestation Guwahati, Assam Notary Services",
  path = ""
}: SEOProps) => {
  const fullTitle = title ? `${title} | ${BUSINESS_INFO.name}` : `${BUSINESS_INFO.name} - ${BUSINESS_INFO.title} in Guwahati`;
  const fullDescription = description || `Professional Notary Public services by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.location}. Affidavits, declarations, and document attestation.`;
  const url = `${window.location.origin}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />

      {/* Local Business Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Notary",
          "name": BUSINESS_INFO.name,
          "description": fullDescription,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": BUSINESS_INFO.fullAddress,
            "addressLocality": "Guwahati",
            "addressRegion": "Assam",
            "postalCode": "781026",
            "addressCountry": "IN"
          },
          "telephone": BUSINESS_INFO.phone,
          "url": url,
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "10:00",
              "closes": "18:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Saturday",
              "opens": "10:00",
              "closes": "14:00"
            }
          ]
        })}
      </script>
    </Helmet>
  );
};
