import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  type?: 'website' | 'article';
  canonical?: string;
}

export default function SEO({
  title = 'Margagui - Solutions IA et Transformation Digitale à Djibouti',
  description = "Expert en intelligence artificielle à Djibouti. Margagui développe des solutions IA sur mesure : machine learning, data analytics, automatisation de processus et conseil stratégique pour transformer votre entreprise.",
  type = 'website',
  canonical = 'https://margagui.dj'
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute('content', type);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', description);

    const organizationSchema = document.createElement('script');
    organizationSchema.type = 'application/ld+json';
    organizationSchema.innerHTML = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://margagui.dj/#organization',
      name: 'Margagui',
      url: 'https://margagui.dj',
      logo: {
        '@type': 'ImageObject',
        url: 'https://margagui.dj/logo_complet_light.png',
        width: 600,
        height: 200
      },
      description: "Expert en intelligence artificielle à Djibouti. Margagui développe des solutions IA sur mesure : machine learning, deep learning, NLP, computer vision, data analytics, automatisation de processus métier et conseil stratégique en transformation digitale.",
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Djibouti',
        addressRegion: 'Djibouti',
        addressCountry: 'DJ',
        streetAddress: '5e étage, Salaam Tower',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+253-77-109-001',
        contactType: 'Service Client',
        email: 'hello@margagui.dj',
        availableLanguage: ['fr', 'en'],
        areaServed: 'DJ'
      },
      sameAs: [
        'https://www.linkedin.com/company/margagui',
        'https://twitter.com/margagui',
        'https://github.com/margagui',
      ],
      areaServed: {
        '@type': 'Country',
        name: 'Djibouti'
      },
      knowsAbout: [
        'Intelligence Artificielle',
        'Machine Learning',
        'Deep Learning',
        'Natural Language Processing',
        'Computer Vision',
        'Data Science',
        'Data Analytics',
        'Business Intelligence',
        'Automatisation des processus',
        'RPA',
        'Transformation Numérique',
        'Cloud Computing',
        'MLOps',
        'AI Strategy'
      ],
      founder: {
        '@type': 'Organization',
        name: 'Margagui'
      },
      foundingDate: '2024',
      slogan: "Exploitez la puissance de l'IA pour transformer votre entreprise"
    });
    document.head.appendChild(organizationSchema);

    const localBusinessSchema = document.createElement('script');
    localBusinessSchema.type = 'application/ld+json';
    localBusinessSchema.innerHTML = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://margagui.dj/#localbusiness',
      name: 'Margagui',
      image: 'https://margagui.dj/logo_complet_light.png',
      telephone: '+253-77-109-001',
      email: 'hello@margagui.dj',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5e étage, Salaam Tower',
        addressLocality: 'Djibouti',
        addressCountry: 'DJ'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 11.5721,
        longitude: 43.1456
      },
      url: 'https://margagui.dj',
      priceRange: '$$',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00'
      }
    });
    document.head.appendChild(localBusinessSchema);

    const servicesSchema = document.createElement('script');
    servicesSchema.type = 'application/ld+json';
    servicesSchema.innerHTML = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'Service',
          name: 'Solutions basées sur l\'IA',
          description: 'Développement de modèles d\'intelligence artificielle personnalisés incluant machine learning, deep learning, computer vision et traitement du langage naturel pour répondre à vos défis métier spécifiques.',
          provider: {
            '@id': 'https://margagui.dj/#organization'
          },
          areaServed: 'DJ',
          serviceType: 'Artificial Intelligence Development'
        },
        {
          '@type': 'Service',
          name: 'Data Analytics et Business Intelligence',
          description: 'Transformation de vos données brutes en insights actionnables grâce à des analyses avancées, tableaux de bord intuitifs et rapports personnalisés pour une prise de décision éclairée.',
          provider: {
            '@id': 'https://margagui.dj/#organization'
          },
          areaServed: 'DJ',
          serviceType: 'Data Analytics'
        },
        {
          '@type': 'Service',
          name: 'Automatisation des flux de travail',
          description: 'Optimisation des processus métier par l\'automatisation intelligente des tâches répétitives utilisant RPA, process mining et intégration de systèmes pour gagner en efficacité.',
          provider: {
            '@id': 'https://margagui.dj/#organization'
          },
          areaServed: 'DJ',
          serviceType: 'Business Process Automation'
        },
        {
          '@type': 'Service',
          name: 'Développement d\'IA personnalisé',
          description: 'Conception et développement de solutions d\'intelligence artificielle sur mesure de la preuve de concept au déploiement en production, adaptées à votre secteur et vos objectifs.',
          provider: {
            '@id': 'https://margagui.dj/#organization'
          },
          areaServed: 'DJ',
          serviceType: 'Custom AI Development'
        },
        {
          '@type': 'Service',
          name: 'Infrastructure Cloud sécurisée',
          description: 'Mise en place d\'infrastructures robustes, sécurisées et scalables pour héberger vos solutions d\'IA. Architecture cloud, on-premise ou hybride adaptée à vos besoins.',
          provider: {
            '@id': 'https://margagui.dj/#organization'
          },
          areaServed: 'DJ',
          serviceType: 'Cloud Infrastructure'
        },
        {
          '@type': 'Service',
          name: 'Conseil et stratégie IA',
          description: 'Accompagnement stratégique pour identifier les opportunités d\'IA, définir une roadmap claire, former vos équipes et gérer le changement organisationnel.',
          provider: {
            '@id': 'https://margagui.dj/#organization'
          },
          areaServed: 'DJ',
          serviceType: 'AI Strategy Consulting'
        }
      ]
    });
    document.head.appendChild(servicesSchema);

    const websiteSchema = document.createElement('script');
    websiteSchema.type = 'application/ld+json';
    websiteSchema.innerHTML = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://margagui.dj/#website',
      url: 'https://margagui.dj',
      name: 'Margagui',
      description: "Expert en intelligence artificielle et transformation digitale à Djibouti",
      publisher: {
        '@id': 'https://margagui.dj/#organization'
      },
      inLanguage: 'fr-DJ'
    });
    document.head.appendChild(websiteSchema);

    return () => {
      [organizationSchema, localBusinessSchema, servicesSchema, websiteSchema].forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, [title, description, type, canonical]);

  return null;
}
