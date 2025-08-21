import React from 'react';
import { Helmet } from 'react-helmet';

const SEO = ({ 
  title, 
  description, 
  keywords = [], 
  author = "Ankit Jangid",
  ogImage = "https://ankitjangid.dev/og-image.jpg",
  ogUrl,
  type = "website",
  twitterHandle = "@ankitjangid",
  structuredData
}) => {
  const fullTitle = title ? `${title} - Ankit Jangid` : "Ankit Jangid - Full Stack Developer";
  const fullDescription = description || "Experienced Full Stack Developer specializing in React, Node.js, and cloud solutions. Building scalable web applications with modern technologies and best practices.";
  const fullKeywords = [
    "Full Stack Developer",
    "React Developer", 
    "Node.js",
    "JavaScript",
    "TypeScript",
    "Web Development",
    "Cloud Solutions",
    "AWS",
    "MongoDB",
    "PostgreSQL",
    ...keywords
  ].join(", ");

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={ogUrl || window.location.href} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={ogUrl || window.location.href} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Ankit Jangid Portfolio" />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterHandle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#6366f1" />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}

      {/* Default Structured Data if none provided */}
      {!structuredData && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Ankit Jangid",
            "jobTitle": "Full Stack Developer",
            "description": fullDescription,
            "url": "https://ankitjangid.dev",
            "sameAs": [
              "https://linkedin.com/in/ankitjangid",
              "https://github.com/ankitjangid",
              "https://twitter.com/ankitjangid"
            ],
            "knowsAbout": [
              "React",
              "Node.js",
              "JavaScript",
              "TypeScript",
              "AWS",
              "MongoDB",
              "PostgreSQL",
              "Full Stack Development"
            ]
          })}
        </script>
      )}
    </Helmet>
  );
};

export default SEO; 