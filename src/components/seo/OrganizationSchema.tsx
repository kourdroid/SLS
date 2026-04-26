import React from 'react'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SLS Partner',
  url: 'https://slspartner.ma',
  description: 'Cabinet de conseil spécialisé en optimisation de la supply chain, logistique 3PL, et formation en Afrique du Nord.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+212-520-001878',
    contactType: 'customer service',
    areaServed: 'MA',
    availableLanguage: ['French', 'Arabic'],
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'BD Al bina Q.Benoussi',
    addressLocality: 'Casablanca',
    postalCode: '20250',
    addressCountry: 'MA',
  },
  sameAs: [],
}

export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  )
}
