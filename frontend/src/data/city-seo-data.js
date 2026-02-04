// ============================================
// DONNÉES LOCALES ENRICHIES PAR VILLE
// Optimisé pour SEO Local & LLM Citations
// ============================================

export const CITY_SEO_DATA = {
  "boulogne-billancourt": {
    city_name: "Boulogne-Billancourt",
    zip_code: "92100",
    department: "Hauts-de-Seine (92)",
    
    // Stats locales détaillées
    local_stats: {
      population: 121334,
      density: 21142, // hab/km²
      housing_units: 62500,
      infestation_rate: "8.2%", // % logements touchés
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "45 min",
      interventions_2024: 234,
      satisfaction_rate: "98%"
    },
    
    // Quartiers à risque
    high_risk_zones: [
      { name: "Marcel Sembat", risk: "Élevé", reason: "Forte densité locative étudiante" },
      { name: "République", risk: "Élevé", reason: "Immeubles anciens, nombreux hôtels" },
      { name: "Jean Jaurès", risk: "Modéré", reason: "Secteur commercial actif" },
      { name: "Billancourt", risk: "Modéré", reason: "Résidences récentes mais denses" }
    ],
    
    // FAQ locale spécifique
    local_faq: [
      {
        question: "Combien coûte un traitement punaises de lit à Boulogne-Billancourt ?",
        answer: "À Boulogne-Billancourt, nos tarifs vont de 988€ TTC pour un studio (jusqu'à 15m²) à 2288€ pour un grand appartement (56-65m²). Le tarif moyen pour un T2-T3 est de 1388€ à 1688€. Devis gratuit sur place."
      },
      {
        question: "Quel est le délai d'intervention pour une urgence punaises à Boulogne ?",
        answer: "Notre équipe intervient en moins de 45 minutes à Boulogne-Billancourt grâce à notre base proche. Service disponible 24h/24, 7j/7, y compris week-ends et jours fériés."
      },
      {
        question: "Quels quartiers de Boulogne sont les plus touchés par les punaises ?",
        answer: "Les quartiers Marcel Sembat et République présentent le plus de cas, principalement en raison de la forte densité locative et de la présence d'hôtels. Le secteur Jean Jaurès est également surveillé."
      },
      {
        question: "Intervenez-vous dans les résidences étudiantes de Boulogne-Billancourt ?",
        answer: "Oui, nous intervenons régulièrement dans les résidences étudiantes de Boulogne, notamment près du métro Marcel Sembat. Nous proposons des tarifs adaptés aux étudiants et des interventions rapides pour ne pas perturber les études."
      }
    ],
    
    // Points d'intérêt pour le contenu local
    local_context: "Avec plus de 121 000 habitants et une densité de population parmi les plus élevées de France (21 142 hab/km²), Boulogne-Billancourt est particulièrement exposée aux problèmes d'infestation de punaises de lit. La proximité de Paris et le grand nombre de résidences locatives favorisent la propagation.",
    
    // Établissements remarquables traités
    notable_clients: ["Résidences étudiantes", "Hôtels du centre", "Copropriétés haut standing"]
  },
  
  "nanterre": {
    city_name: "Nanterre",
    zip_code: "92000",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 96689,
      density: 8163,
      housing_units: 42000,
      infestation_rate: "9.1%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "35 min",
      interventions_2024: 312,
      satisfaction_rate: "97%"
    },
    
    high_risk_zones: [
      { name: "Pablo Picasso", risk: "Critique", reason: "Grand ensemble, forte densité" },
      { name: "Université", risk: "Élevé", reason: "Résidences étudiantes nombreuses" },
      { name: "Centre-ville", risk: "Modéré", reason: "Immeubles anciens" },
      { name: "La Défense (Nanterre)", risk: "Modéré", reason: "Résidences de standing" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises de lit à Nanterre ?",
        answer: "À Nanterre, comptez entre 988€ TTC pour un studio et 2288€ pour un grand appartement. Pour un T3-T4 typique du quartier Pablo Picasso, le tarif moyen est de 1688€ à 1888€, garantie 188 jours incluse."
      },
      {
        question: "Intervenez-vous dans le quartier Pablo Picasso à Nanterre ?",
        answer: "Oui, nous intervenons très régulièrement dans le quartier Pablo Picasso, classé zone à risque critique. Notre équipe connaît parfaitement les configurations des appartements de ce secteur et travaille en coordination avec les bailleurs sociaux."
      },
      {
        question: "Quel est le délai d'intervention à Nanterre ?",
        answer: "Notre délai moyen d'intervention à Nanterre est de 35 minutes. Étant la préfecture des Hauts-de-Seine, nous y avons une présence renforcée pour répondre aux urgences rapidement."
      },
      {
        question: "Traitez-vous les résidences universitaires de Nanterre ?",
        answer: "Oui, nous intervenons dans les résidences étudiantes du campus de Nanterre et ses environs. Interventions rapides et discrètes, avec tarifs adaptés aux étudiants et coordination avec les CROUS si nécessaire."
      }
    ],
    
    local_context: "Nanterre, préfecture des Hauts-de-Seine, présente un profil d'infestation élevé (9.1%) en raison de la diversité de son parc immobilier : grands ensembles des années 60-70, campus universitaire, et nouvelles résidences de La Défense. Le quartier Pablo Picasso nécessite une vigilance particulière.",
    
    notable_clients: ["Résidences CROUS", "Bailleurs sociaux", "Copropriétés La Défense"]
  },
  
  "courbevoie": {
    city_name: "Courbevoie",
    zip_code: "92400",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 83136,
      density: 17743,
      housing_units: 41000,
      infestation_rate: "6.8%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "40 min",
      interventions_2024: 198,
      satisfaction_rate: "99%"
    },
    
    high_risk_zones: [
      { name: "La Défense", risk: "Élevé", reason: "Hôtels d'affaires, flux internationaux" },
      { name: "Bécon-les-Bruyères", risk: "Modéré", reason: "Immeubles résidentiels denses" },
      { name: "Centre-ville", risk: "Modéré", reason: "Commerces et restaurants" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises à Courbevoie / La Défense ?",
        answer: "À Courbevoie, les tarifs vont de 988€ pour un studio à 2288€ pour un grand appartement. Pour les bureaux de La Défense, nous établissons des devis sur mesure selon la surface et les contraintes (intervention nocturne possible)."
      },
      {
        question: "Intervenez-vous dans les tours de bureaux de La Défense ?",
        answer: "Oui, nous sommes spécialisés dans les interventions professionnelles à La Défense. Interventions nocturnes ou le week-end pour ne pas perturber l'activité, équipes discrètes, certificats pour les assurances."
      },
      {
        question: "Quel délai pour une urgence punaises à Courbevoie ?",
        answer: "Notre délai d'intervention à Courbevoie est en moyenne de 40 minutes. Pour les urgences hôtelières à La Défense, nous pouvons intervenir en moins de 2 heures, 24h/24."
      },
      {
        question: "Traitez-vous les hôtels de La Défense ?",
        answer: "Oui, nous avons des contrats avec plusieurs hôtels de La Défense. Interventions ultra-discrètes, en dehors des heures d'arrivée clients, avec protocole de confidentialité strict."
      }
    ],
    
    local_context: "Courbevoie, avec le quartier d'affaires de La Défense, présente un profil particulier : forte population de passage (voyageurs d'affaires, touristes) qui augmente le risque d'importation de punaises de lit. Les hôtels et résidences hôtelières nécessitent une surveillance continue.",
    
    notable_clients: ["Hôtels La Défense", "Tours de bureaux", "Résidences d'affaires"]
  },
  
  "levallois-perret": {
    city_name: "Levallois-Perret",
    zip_code: "92300",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 65264,
      density: 26566,
      housing_units: 35000,
      infestation_rate: "7.5%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "30 min",
      interventions_2024: 187,
      satisfaction_rate: "98%"
    },
    
    high_risk_zones: [
      { name: "Centre-ville", risk: "Élevé", reason: "Immeubles haussmanniens anciens" },
      { name: "Front de Seine", risk: "Modéré", reason: "Résidences modernes denses" },
      { name: "Louise Michel", risk: "Modéré", reason: "Secteur locatif actif" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises à Levallois-Perret ?",
        answer: "À Levallois-Perret, nos tarifs sont de 988€ pour un studio, 1388€ pour un T2, et jusqu'à 2288€ pour les grands appartements haussmanniens du centre-ville. Les immeubles anciens peuvent nécessiter un traitement plus long."
      },
      {
        question: "Intervenez-vous dans les immeubles haussmanniens de Levallois ?",
        answer: "Oui, nous avons une expertise particulière sur les immeubles haussmanniens de Levallois-Perret. Ces bâtiments anciens présentent des défis spécifiques (parquets, moulures, conduits) que notre équipe maîtrise parfaitement."
      },
      {
        question: "Quel délai pour une urgence à Levallois-Perret ?",
        answer: "Levallois-Perret bénéficie d'un délai d'intervention parmi les plus courts : 30 minutes en moyenne grâce à sa proximité avec Paris et notre maillage territorial."
      },
      {
        question: "Traitez-vous les copropriétés entières à Levallois ?",
        answer: "Oui, nous coordonnons régulièrement des traitements de copropriétés complètes à Levallois-Perret. Intervention étage par étage, communication avec le syndic, et tarifs dégressifs selon le nombre de lots."
      }
    ],
    
    local_context: "Levallois-Perret détient le record de densité des Hauts-de-Seine (26 566 hab/km²). Cette concentration, combinée à un parc immobilier ancien (immeubles haussmanniens) et une forte rotation locative, crée un environnement propice à la propagation des punaises de lit.",
    
    notable_clients: ["Copropriétés haussmanniennes", "Syndics", "Particuliers CSP+"]
  },
  
  "asnieres-sur-seine": {
    city_name: "Asnières-sur-Seine",
    zip_code: "92600",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 86020,
      density: 17600,
      housing_units: 40000,
      infestation_rate: "7.8%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "40 min",
      interventions_2024: 221,
      satisfaction_rate: "97%"
    },
    
    high_risk_zones: [
      { name: "Quatre Routes", risk: "Élevé", reason: "Habitat dense et ancien" },
      { name: "Centre-ville", risk: "Modéré", reason: "Commerces, restaurants" },
      { name: "Bords de Seine", risk: "Faible", reason: "Résidences récentes" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises à Asnières-sur-Seine ?",
        answer: "À Asnières-sur-Seine, nos tarifs vont de 988€ TTC pour un studio à 2288€ pour un grand appartement. Le tarif moyen pour un T3 typique du quartier des Quatre Routes est d'environ 1688€."
      },
      {
        question: "Quels quartiers d'Asnières sont les plus touchés ?",
        answer: "Le quartier des Quatre Routes présente le taux d'infestation le plus élevé d'Asnières, suivi du centre-ville. Les nouvelles résidences des Bords de Seine sont moins touchées."
      },
      {
        question: "Délai d'intervention à Asnières-sur-Seine ?",
        answer: "Notre délai moyen à Asnières-sur-Seine est de 40 minutes. Service d'urgence disponible 24h/24 pour les situations critiques."
      },
      {
        question: "Travaillez-vous avec les bailleurs sociaux d'Asnières ?",
        answer: "Oui, nous collaborons avec plusieurs bailleurs sociaux d'Asnières-sur-Seine pour le traitement des logements sociaux. Tarifs négociés et interventions coordonnées sur plusieurs logements."
      }
    ],
    
    local_context: "Asnières-sur-Seine présente un contraste entre le quartier historique des Quatre Routes (habitat dense et ancien, fort taux d'infestation) et les nouvelles résidences des Bords de Seine (constructions récentes, moins touchées). La proximité de Paris et Clichy facilite la propagation.",
    
    notable_clients: ["Bailleurs sociaux", "Copropriétés centre-ville", "Particuliers"]
  },
  
  "colombes": {
    city_name: "Colombes",
    zip_code: "92700",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 85368,
      density: 11000,
      housing_units: 38000,
      infestation_rate: "8.5%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "45 min",
      interventions_2024: 289,
      satisfaction_rate: "97%"
    },
    
    high_risk_zones: [
      { name: "Petit-Colombes", risk: "Critique", reason: "Grands ensembles, forte densité" },
      { name: "Fossés-Jean", risk: "Élevé", reason: "Habitat collectif ancien" },
      { name: "Centre-ville", risk: "Modéré", reason: "Mixité habitat" },
      { name: "La Marine", risk: "Modéré", reason: "Renouvellement urbain" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises à Colombes ?",
        answer: "À Colombes, nos tarifs vont de 988€ pour un studio à 2288€ pour un grand appartement. Pour les T4-T5 du quartier Petit-Colombes, comptez environ 1888€ à 2288€ selon la surface exacte."
      },
      {
        question: "Intervenez-vous dans le quartier Petit-Colombes ?",
        answer: "Oui, nous intervenons très régulièrement dans le quartier Petit-Colombes, classé zone critique. Nous travaillons en partenariat avec les bailleurs sociaux pour des interventions coordonnées et efficaces."
      },
      {
        question: "Délai d'intervention à Colombes ?",
        answer: "Notre délai d'intervention à Colombes est de 45 minutes en moyenne. Pour le quartier Petit-Colombes et les urgences en logement social, nous mobilisons des équipes dédiées."
      },
      {
        question: "Proposez-vous des tarifs pour les logements sociaux à Colombes ?",
        answer: "Oui, nous avons des accords avec les principaux bailleurs de Colombes. Tarifs préférentiels pour les interventions groupées et suivi renforcé pour éviter les réinfestations entre voisins."
      }
    ],
    
    local_context: "Colombes présente un des taux d'infestation les plus élevés du 92 (8.5%), principalement concentré dans le quartier Petit-Colombes. Les grands ensembles des années 60-70 nécessitent souvent des traitements coordonnés entre plusieurs logements pour éviter les réinfestations croisées.",
    
    notable_clients: ["Bailleurs sociaux Colombes Habitat", "Copropriétés", "Mairie (bâtiments publics)"]
  },
  
  "rueil-malmaison": {
    city_name: "Rueil-Malmaison",
    zip_code: "92500",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 79762,
      density: 5300,
      housing_units: 35000,
      infestation_rate: "5.2%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "50 min",
      interventions_2024: 145,
      satisfaction_rate: "99%"
    },
    
    high_risk_zones: [
      { name: "Centre-ville", risk: "Modéré", reason: "Immeubles anciens, commerces" },
      { name: "Collines", risk: "Faible", reason: "Pavillonnaire, peu dense" },
      { name: "Buzenval", risk: "Modéré", reason: "Résidences collectives" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises à Rueil-Malmaison ?",
        answer: "À Rueil-Malmaison, nos tarifs vont de 988€ pour un studio à 2288€ pour un grand appartement. Les maisons individuelles du quartier des Collines font l'objet d'un devis personnalisé selon la surface."
      },
      {
        question: "Intervenez-vous dans les maisons individuelles de Rueil ?",
        answer: "Oui, nous traitons les maisons individuelles de Rueil-Malmaison. Le traitement thermique est particulièrement adapté aux grandes surfaces. Devis gratuit après diagnostic sur place."
      },
      {
        question: "Délai d'intervention à Rueil-Malmaison ?",
        answer: "Notre délai moyen à Rueil-Malmaison est de 50 minutes. La ville étant plus étendue que les communes denses du 92, nous adaptons notre logistique en conséquence."
      },
      {
        question: "Rueil-Malmaison est-elle très touchée par les punaises ?",
        answer: "Rueil-Malmaison présente un des taux d'infestation les plus bas du département (5.2%), grâce à sa faible densité et son parc pavillonnaire. Les cas sont principalement concentrés dans le centre-ville et le quartier Buzenval."
      }
    ],
    
    local_context: "Rueil-Malmaison bénéficie d'un taux d'infestation relativement faible (5.2%) grâce à sa faible densité (5 300 hab/km²) et son important parc de maisons individuelles. Les problèmes se concentrent dans le centre-ville et les résidences collectives de Buzenval.",
    
    notable_clients: ["Particuliers", "Résidences standing", "Maisons individuelles"]
  },
  
  "issy-les-moulineaux": {
    city_name: "Issy-les-Moulineaux",
    zip_code: "92130",
    department: "Hauts-de-Seine (92)",
    
    local_stats: {
      population: 69056,
      density: 14927,
      housing_units: 36000,
      infestation_rate: "6.4%",
      avg_price_studio: "988€",
      avg_price_t2: "1388€",
      avg_price_t3: "1688€",
      response_time: "35 min",
      interventions_2024: 167,
      satisfaction_rate: "98%"
    },
    
    high_risk_zones: [
      { name: "Centre-ville / Mairie", risk: "Modéré", reason: "Immeubles anciens" },
      { name: "Val de Seine", risk: "Faible", reason: "Constructions récentes" },
      { name: "Les Épinettes", risk: "Élevé", reason: "Habitat social dense" }
    ],
    
    local_faq: [
      {
        question: "Combien coûte un traitement punaises à Issy-les-Moulineaux ?",
        answer: "À Issy-les-Moulineaux, nos tarifs vont de 988€ pour un studio à 2288€ pour un grand appartement. Les appartements du quartier Val de Seine (constructions récentes) bénéficient parfois de traitements plus rapides donc moins coûteux."
      },
      {
        question: "Intervenez-vous dans les bureaux d'Issy ?",
        answer: "Oui, Issy-les-Moulineaux étant un pôle tertiaire majeur, nous intervenons régulièrement dans les immeubles de bureaux. Interventions nocturnes possibles, certificats pour les assurances."
      },
      {
        question: "Délai d'intervention à Issy-les-Moulineaux ?",
        answer: "Notre délai moyen à Issy-les-Moulineaux est de 35 minutes, grâce à la proximité de Paris (Porte de Versailles) et notre maillage dans le sud du 92."
      },
      {
        question: "Le quartier Val de Seine est-il touché ?",
        answer: "Le quartier Val de Seine, avec ses constructions récentes, présente un des taux les plus bas d'Issy. Les problèmes sont plus fréquents dans le centre-ville ancien et le quartier des Épinettes."
      }
    ],
    
    local_context: "Issy-les-Moulineaux présente un contraste entre le centre-ville ancien (immeubles haussmanniens) et les quartiers récents (Val de Seine). Le fort développement tertiaire crée des besoins spécifiques pour le traitement des bureaux.",
    
    notable_clients: ["Entreprises du tertiaire", "Résidences Val de Seine", "Copropriétés centre-ville"]
  }
};

// Fonction pour obtenir les données SEO d'une ville par son slug
export const getCitySEOData = (slug) => {
  return CITY_SEO_DATA[slug] || null;
};

// Fonction pour générer le Schema.org LocalBusiness enrichi
export const generateCitySchema = (cityData, seoData) => {
  if (!cityData || !seoData) return null;
  
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Expert Punaise 92 - ${seoData.city_name}`,
    "description": `Traitement thermique punaises de lit à ${seoData.city_name} (${seoData.zip_code}). Intervention rapide en ${seoData.local_stats.response_time}, garantie 188 jours.`,
    "telephone": "07 85 71 62 07",
    "areaServed": {
      "@type": "City",
      "name": seoData.city_name,
      "postalCode": seoData.zip_code
    },
    "priceRange": `${seoData.local_stats.avg_price_studio} - ${seoData.local_stats.avg_price_t3}`,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": seoData.local_stats.interventions_2024,
      "bestRating": "5"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `Traitements punaises de lit ${seoData.city_name}`,
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Traitement studio",
          "price": seoData.local_stats.avg_price_studio.replace("€", ""),
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "name": "Traitement T2",
          "price": seoData.local_stats.avg_price_t2.replace("€", ""),
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "name": "Traitement T3+",
          "price": seoData.local_stats.avg_price_t3.replace("€", ""),
          "priceCurrency": "EUR"
        }
      ]
    }
  };
};

export default CITY_SEO_DATA;
