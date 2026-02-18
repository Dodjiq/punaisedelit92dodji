import React from 'react';
import { Helmet } from 'react-helmet-async';

// ============================================
// SEO COMPONENT - Meta Tags & Schema.org
// Google 2025/2026 Ready
// ============================================

// Données entreprise pour Schema.org
const BUSINESS_DATA = {
  name: "Expert Punaise 92",
  legalName: "Expert Punaise 92 - Le Congélo Thermique",
  description: "Traitement thermique professionnel des punaises de lit dans les Hauts-de-Seine (92). Intervention très rapide après validation de votre devis, garantie 188 jours.",
  url: "https://expert-punaise-de-lit-92.fr",
  telephone: "+33785716207",
  email: "contact@expertpunaise92.fr",
  address: {
    streetAddress: "81 rue de Bezons",
    addressLocality: "Courbevoie",
    postalCode: "92400",
    addressRegion: "Île-de-France",
    addressCountry: "FR"
  },
  geo: {
    latitude: 48.8966,
    longitude: 2.2529
  },
  openingHours: ["Mo-Su 07:00-20:00"],
  priceRange: "€€",
  areaServed: [
    "Boulogne-Billancourt", "Nanterre", "Courbevoie", "Colombes",
    "Asnières-sur-Seine", "Rueil-Malmaison", "Levallois-Perret",
    "Issy-les-Moulineaux", "Antony", "Neuilly-sur-Seine",
    "Clamart", "Montrouge", "Meudon", "Suresnes", "Puteaux"
  ],
  image: "https://expert-punaise-de-lit-92.fr/assets/logos/logo.png",
  logo: "https://expert-punaise-de-lit-92.fr/assets/logos/logo.png"
};

// Schema.org LocalBusiness
const getLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BUSINESS_DATA.url}/#business`,
  "name": BUSINESS_DATA.name,
  "legalName": BUSINESS_DATA.legalName,
  "description": BUSINESS_DATA.description,
  "url": BUSINESS_DATA.url,
  "telephone": BUSINESS_DATA.telephone,
  "email": BUSINESS_DATA.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": BUSINESS_DATA.address.streetAddress,
    "addressLocality": BUSINESS_DATA.address.addressLocality,
    "postalCode": BUSINESS_DATA.address.postalCode,
    "addressRegion": BUSINESS_DATA.address.addressRegion,
    "addressCountry": BUSINESS_DATA.address.addressCountry
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": BUSINESS_DATA.geo.latitude,
    "longitude": BUSINESS_DATA.geo.longitude
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "07:00",
    "closes": "20:00"
  },
  "priceRange": BUSINESS_DATA.priceRange,
  "areaServed": BUSINESS_DATA.areaServed.map(city => ({
    "@type": "City",
    "name": city
  })),
  "image": BUSINESS_DATA.image,
  "logo": BUSINESS_DATA.logo,
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services de traitement punaises de lit",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Traitement thermique HugeTri400",
          "description": "Élimination 100% des punaises par traitement thermique professionnel"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Diagnostic gratuit",
          "description": "Diagnostic et devis gratuit sous 2h"
        }
      }
    ]
  }
});

// Schema.org Service
const getServiceSchema = (serviceName, serviceDescription, cityName = null) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": serviceName,
  "description": serviceDescription,
  "provider": {
    "@type": "LocalBusiness",
    "@id": `${BUSINESS_DATA.url}/#business`
  },
  "areaServed": cityName ? {
    "@type": "City",
    "name": cityName
  } : {
    "@type": "AdministrativeArea",
    "name": "Hauts-de-Seine (92)"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Traitement punaises de lit",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Traitement thermique professionnel"
        },
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "EUR",
          "minPrice": "450",
          "maxPrice": "1200"
        }
      }
    ]
  }
});

// Schema.org FAQPage
const getFAQSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

// Schema.org BreadcrumbList
const getBreadcrumbSchema = (breadcrumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": breadcrumbs.map((crumb, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": crumb.name,
    "item": crumb.url ? `${BUSINESS_DATA.url}${crumb.url}` : undefined
  }))
});

// Schema.org Article
const getArticleSchema = (article) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": article.title,
  "description": article.description,
  "image": article.image,
  "datePublished": article.datePublished,
  "dateModified": article.dateModified || article.datePublished,
  "author": {
    "@type": "Organization",
    "name": BUSINESS_DATA.name,
    "url": BUSINESS_DATA.url
  },
  "publisher": {
    "@type": "Organization",
    "name": BUSINESS_DATA.name,
    "logo": {
      "@type": "ImageObject",
      "url": BUSINESS_DATA.logo
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": article.url
  }
});

// Schema.org Review (pour les interventions/témoignages)
const getReviewSchema = (review) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": review.rating,
    "bestRating": "5"
  },
  "author": {
    "@type": "Person",
    "name": review.author
  },
  "reviewBody": review.text,
  "itemReviewed": {
    "@type": "LocalBusiness",
    "@id": `${BUSINESS_DATA.url}/#business`
  }
});

// Composant SEO principal
const SEO = ({
  title,
  description,
  canonical,
  type = 'website',
  image,
  noindex = false,
  // Schema.org options
  schemas = [],
  breadcrumbs = [],
  faqs = [],
  service = null,
  article = null,
  review = null,
  cityName = null,
  includeLocalBusiness = true
}) => {
  const fullTitle = title 
    ? `${title} | Expert Punaise 92` 
    : 'Expert Punaise 92 - Traitement Punaises de Lit Hauts-de-Seine (92)';
  
  const fullDescription = description || BUSINESS_DATA.description;
  const canonicalUrl = canonical ? `${BUSINESS_DATA.url}${canonical}` : BUSINESS_DATA.url;
  const ogImage = image || `${BUSINESS_DATA.url}/assets/og-image.jpg`;

  // Construire les schémas
  const allSchemas = [...schemas];
  
  if (includeLocalBusiness) {
    allSchemas.push(getLocalBusinessSchema());
  }
  
  if (breadcrumbs.length > 0) {
    allSchemas.push(getBreadcrumbSchema(breadcrumbs));
  }
  
  if (faqs.length > 0) {
    allSchemas.push(getFAQSchema(faqs));
  }
  
  if (service) {
    allSchemas.push(getServiceSchema(service.name, service.description, cityName));
  }
  
  if (article) {
    allSchemas.push(getArticleSchema(article));
  }
  
  if (review) {
    allSchemas.push(getReviewSchema(review));
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Robots */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Expert Punaise 92" />
      <meta property="og:locale" content="fr_FR" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Geo Tags */}
      <meta name="geo.region" content="FR-92" />
      <meta name="geo.placename" content="Courbevoie" />
      <meta name="geo.position" content={`${BUSINESS_DATA.geo.latitude};${BUSINESS_DATA.geo.longitude}`} />
      <meta name="ICBM" content={`${BUSINESS_DATA.geo.latitude}, ${BUSINESS_DATA.geo.longitude}`} />
      
      {/* Additional SEO */}
      <meta name="author" content={BUSINESS_DATA.name} />
      <meta name="publisher" content={BUSINESS_DATA.name} />
      <meta name="copyright" content={BUSINESS_DATA.name} />
      <meta name="language" content="fr" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Schema.org JSON-LD */}
      {allSchemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
export { 
  BUSINESS_DATA, 
  getLocalBusinessSchema, 
  getServiceSchema, 
  getFAQSchema, 
  getBreadcrumbSchema,
  getArticleSchema,
  getReviewSchema
};
