# PRD - Expert Punaise de Lit 92

## Problématique Originale
Site vitrine "Mobile First" & "SEO Driven" pour un service de traitement des punaises de lit dans les Hauts-de-Seine (92). Plateforme Data-Driven capable de gérer trois types de templates via un fichier `content_data.json`, connectée au réseau national "Le Congélo Thermique".

## Architecture SEO "Hub & Spoke"

### Structure des Templates

| Template | Route | Objectif SEO |
|----------|-------|--------------|
| **City** | `/traitement-punaises-de-lit/:slug` | Page principale ville (conversion) |
| **Pillar** | `/interventions-punaises/:slug` | Hub Local - liste interventions & guides |
| **Intervention** | `/intervention/:slug` | Preuve sociale géolocalisée (conversion) |
| **Info** | `/guide/:slug` | Longue traîne SEO (acquisition Google) |

### Maillage Interne
- Pages **Info** → Hub National Le Congélo Thermique
- Pages **Intervention** → Hub Local ville parente
- Hub **Pillar** → Pages villes + Hub National
- Tout le "jus SEO" remonte vers les pages villes et Hub National

## Design System "2026 High-Tech"

### Templates Sombres (Pillar, Intervention, Info)
- Fond **Slate-900** (#0f172a)
- **Glassmorphism radical** : backdrop-blur-md, borders white/10
- Gradients animés rouge **#E31E24**
- Badges technologiques **HugeTri400™**
- Bouton appel **Pulse Glow** persistant

### Templates Clairs (City, Home)
- Fond blanc/gris clair
- Trust Bar avec logos certifications
- Formulaire "Urgence 2026" multi-étapes

### Palette Couleurs
- Rouge marque: **#E31E24**
- Bleu secondaire: **#0066B3**
- Vert accent: **#10B981**
- Fond sombre: **#0f172a** (Slate-900)

## Exigences Produit Réalisées

### ✅ Phase 1 - Architecture Dynamique
- Moteur de rendu dynamique avec `content_data.json`
- 8 villes du 92 configurées
- Route SEO `/traitement-punaises-de-lit/:slug`

### ✅ Phase 2 - Formulaire Conversion (27/01/2026)
- `QuickQuoteForm.jsx` multi-étapes intégré
- Backend endpoint `POST /api/quote-request`

### ✅ Phase 3 - Éléments de Confiance (27/01/2026)
- Logos certifications : Certibiocide, Google, Certiphyto
- `TrustBar.jsx` sous hero et dans footer

### ✅ Phase 4 - Templates SEO Avancés (27/01/2026)
- **PillarTemplate** : Hub Local avec interventions + articles
- **InterventionTemplate** : Preuve sociale avec témoignage
- **ArticleTemplate** : Longue traîne avec sections numérotées
- Design High-Tech Glassmorphism
- Liens Hub National Le Congélo Thermique

### ✅ Phase 6 - Page Pilier "État des Lieux 92" (04/02/2026)
- **Page `/etat-des-lieux-92`** créée avec contenu unique hyper-local
  - Statistiques globales : 2 847 interventions, +15.9% évolution
  - Classement 8 villes (Boulogne #1, Nanterre #2, etc.)
  - Données par ville : interventions, prix moyen, niveau risque, quartiers
  - Graphique évolution annuelle 2022-2025 (+51.8%)
  - Graphique saisonnalité (pic septembre, creux février)
  - Types logements (72% appartements, 15% studios...)
  - Comparaison 92 vs Paris
  - Section prévention et conseils
  - Méthodologie et sources
- **Photo François mise à jour** avec image haute qualité
- **Sitemap et Footer** mis à jour avec nouvelle page

### ✅ Phase 5 - Templates de Contenu Enrichi (04/02/2026)
- **InterventionTemplate enrichi** : Support du contenu long-form (300-500 mots)
  - Nouvelles sections : Contexte, Diagnostic, Déroulement, Résultat détaillé
  - FAQ locale spécifique à chaque intervention
  - Conseils post-traitement
  - Prix indicatif affiché
- **ArticleTemplate enrichi** : Guide complet SEO/LLM-friendly
  - Grille tarifaire visuelle (4 catégories)
  - FAQ article avec accordion
  - Support Schema.org pour articles
  - 6+ sections de contenu détaillé
- **Toutes les données enrichies** :
  - 5 interventions complètes (~500 mots chacune) :
    - Studio Étudiant Boulogne-Billancourt (988€)
    - Bureaux Tour La Défense Courbevoie (4 850€)
    - Résidence Pablo Picasso Nanterre (1 180€)
    - Immeuble Haussmannien Levallois-Perret (8 900€)
    - Hôtel 3 Étoiles Nanterre (7 200€)
  - 3 articles guides complets (~1000-1200 mots chacun) :
    - Prix Traitement Punaises Nanterre 2026 (6 sections + FAQ + grille)
    - Signes Infestation Punaises Levallois (6 sections + FAQ)
    - Loi ELAN Obligations Bailleurs 92 (6 sections + FAQ)

## Structure des Données JSON

### Interventions Enrichies (Nouveau format)
```json
{
  "intervention_slug": "studio-etudiant-boulogne-billancourt",
  "titre": "Traitement Punaises Studio Étudiant Boulogne-Billancourt",
  // ... champs existants ...
  "contexte": "Description détaillée du contexte (~100 mots)",
  "diagnostic": "Description du diagnostic sur place (~100 mots)",
  "deroulement_intervention": "Étapes détaillées du traitement (~150 mots)",
  "resultat_detail": "Suivi et confirmation du succès (~80 mots)",
  "conseils_post_traitement": ["Conseil 1", "Conseil 2", "Conseil 3"],
  "faq_locale": [
    { "question": "Question locale?", "answer": "Réponse détaillée" }
  ],
  "prix_indicatif": "988€ TTC"
}
```

### Articles Info Enrichis (Nouveau format)
```json
{
  "intervention_slug": "residence-pablo-picasso-nanterre",
  "titre": "Résidence Pablo Picasso",
  "quartier": "Pablo Picasso",
  "city_slug": "nanterre",
  "type_logement": "Appartement T4 - Logement social",
  "niveau_infestation": "Critique",
  "technique_utilisee": "HugeTri400 Multi AIR-AIR°",
  "temoignage": { "texte": "...", "auteur": "...", "note": 5 }
}
```

### Articles Info Enrichis (Nouveau format)
```json
{
  "article_slug": "prix-traitement-punaises-de-lit-à-nanterre-en-2026-:-tarifs-et-devis",
  "city_slug": "nanterre",
  "titre_seo": "Prix Traitement Punaises de Lit à Nanterre en 2026 : Tarifs Détaillés",
  "categorie": "tarifs",
  "temps_lecture": 12,
  "auteur": "Jérôme Lecomte - Expert Punaise 92",
  "corps_texte": { 
    "introduction": "Introduction complète (~100 mots)", 
    "sections": [
      { "titre": "Section 1", "contenu": "Contenu détaillé (~200 mots)" },
      // 6 sections au total
    ], 
    "conclusion": "Conclusion avec CTA (~80 mots)" 
  },
  "grille_tarifaire": [
    { "type": "Studio", "surface": "< 25m²", "prix_min": 450, "prix_max": 600 },
    { "type": "T2", "surface": "25-45m²", "prix_min": 600, "prix_max": 850 },
    { "type": "T3", "surface": "45-70m²", "prix_min": 850, "prix_max": 1100 },
    { "type": "T4+", "surface": "> 70m²", "prix_min": 1100, "prix_max": 1500 }
  ],
  "faq_article": [
    { "question": "Question fréquente?", "answer": "Réponse détaillée" }
  ],
  "lien_hub_national": "https://lecongelothermique.fr/processus-traitement-thermique-punaises-de-lit/",
  "ancre_lien_hub": "Découvrir le procédé thermique Multi AIR-AIR°"
}
```

## Intégrations

### Hub National
- **URL**: https://lecongelothermique.fr
- **Processus**: /processus-traitement-thermique-punaises-de-lit/
- **Interventions**: /nos-interventions/
- **Devis**: /devis-rapide/

### Backend
- **MongoDB** - Stockage demandes devis
- **N8N Webhook** - MOCKED (variable vide, prêt pour connexion)

## Architecture Technique

```
/app
├── backend/
│   ├── server.py           # FastAPI + /api/quote-request
│   └── .env                 # MONGO_URL, N8N_WEBHOOK_URL (vide)
├── frontend/
│   ├── public/assets/logos/ # Certibiocide, Google, Certiphyto
│   ├── src/
│   │   ├── data/content_data.json  # Données centralisées
│   │   ├── templates/
│   │   │   ├── CityTemplate.jsx
│   │   │   ├── PillarTemplate.jsx
│   │   │   ├── InterventionTemplate.jsx
│   │   │   └── ArticleTemplate.jsx
│   │   ├── components/
│   │   │   ├── forms/QuickQuoteForm.jsx
│   │   │   └── shared/TrustBar.jsx
│   │   └── App.js            # Routes dynamiques
```

## Villes Couvertes

| Ville | Code | Slug | Risque |
|-------|------|------|--------|
| Boulogne-Billancourt | 92100 | boulogne-billancourt | Très élevé |
| Nanterre | 92000 | nanterre | Élevé |
| Colombes | 92700 | colombes | Élevé |
| Courbevoie | 92400 | courbevoie | Très élevé |
| Asnières-sur-Seine | 92600 | asnieres-sur-seine | Très élevé |
| Rueil-Malmaison | 92500 | rueil-malmaison | Modéré |
| Levallois-Perret | 92300 | levallois-perret | Critique |
| Issy-les-Moulineaux | 92130 | issy-les-moulineaux | Très élevé |

## Navigation et Liens

### Depuis Page Ville (CityTemplate)
- Section "Interventions & Guides" → liens vers interventions et articles
- Bouton "Voir tout le hub {ville}" → PillarTemplate

### Depuis Hub Pillar (PillarTemplate)
- Bouton "Voir la page ville" → CityTemplate
- Cartes interventions → InterventionTemplate
- Cartes articles → ArticleTemplate
- Liens Hub National → https://lecongelothermique.fr

### Depuis Intervention/Article
- Breadcrumb retour vers Hub Pillar
- Lien sidebar "Hub National" vers Le Congélo Thermique

## Bug Fixes (03/06/2026)

### ✅ Images villes dynamiques corrigées
- **Problème**: Toutes les pages villes affichaient la même image
- **Cause**: Le fichier `content_data.json` contenait la même URL pour toutes les villes
- **Solution**: Attribution d'images uniques à chaque ville:
  - Boulogne-Billancourt: Vue Tour Eiffel depuis pont Billancourt
  - Nanterre: Rue parisienne avec bâtiments colorés
  - Courbevoie: Skyline La Défense
  - Levallois-Perret: Immeuble Haussmannien

### ✅ Intégration photos professionnelles (03/06/2026)
5 photos client intégrées de manière harmonieuse :
- **Homepage Hero**: Portrait expert Le Congélo Thermique
- **Homepage "Notre équipe"**: Équipe avec véhicule banalisé
- **Homepage "Nos valeurs"**: Équipe avec clients satisfaits
- **Page Technologie**: Équipement HugeTri400 en action
- **Page Professionnels**: Poignée de main partenariat hôtelier

## Backlog

### P1 - Priorité Haute
- [ ] Connecter webhook n8n pour `/api/quote-request` et `/api/callback-request` (URL à fournir)
- [ ] Créer fiche Google Business Profile (action utilisateur)
- [ ] Obtenir premiers avis Google (action utilisateur)

### P2 - Améliorations
- [ ] Photos réelles interventions (remplacer placeholders IA)
- [ ] Nettoyage backend: supprimer endpoints API orphelins dans server.py
- [ ] Supprimer fichier obsolète `/app/frontend/src/pages/Villes/VilleDetailPage.jsx`

### P3 - Nice to Have
- [ ] Intégration avis Google Business Profile dans GoogleReviews.jsx
- [ ] Page mentions légales
- [ ] Analytics / conversion tracking
- [ ] Intégration WhatsApp

### ✅ Tâches Complétées (Phase 6)
- [x] Page "État des lieux punaises dans le 92"
- [x] Photo François mise à jour (haute qualité)

### ✅ Tâches Complétées (Phase 5)
- [x] Enrichir intervention "Studio Étudiant Boulogne" (500 mots)
- [x] Enrichir intervention "Bureaux La Défense" (500 mots)
- [x] Enrichir intervention "Résidence Pablo Picasso" (500 mots)
- [x] Enrichir intervention "Immeuble Haussmannien Levallois" (500 mots)
- [x] Enrichir intervention "Hôtel Nanterre" (500 mots)
- [x] Enrichir article "Prix Nanterre 2026" (1200 mots + grille + FAQ)
- [x] Enrichir article "Signes Infestation Levallois" (1000 mots + FAQ)
- [x] Enrichir article "Loi ELAN Bailleurs 92" (1200 mots + FAQ)

## Contact
- **Téléphone**: 07 85 71 62 07
- **Email**: contact@expertpunaise92.fr
- **Réseau**: Le Congélo Thermique

---

## CHANGELOG

### 04/02/2026 - Pages Villes Enrichies SEO/GEO Local

#### ✅ Contenu local optimisé pour chaque ville
8 villes enrichies avec données locales spécifiques :

**Fichier créé : `/data/city-seo-data.js`**
Données locales pour : Boulogne-Billancourt, Nanterre, Courbevoie, Levallois-Perret, Asnières, Colombes, Rueil-Malmaison, Issy-les-Moulineaux

**Pour chaque ville :**
- Stats locales : population, densité, taux infestation, nb interventions
- Tarifs locaux : prix studio, T2, T3 adaptés à la ville
- Quartiers à risque avec niveau (Critique/Élevé/Modéré/Faible)
- FAQ locale spécifique (4 questions par ville)
- Contexte local SEO

**Sections ajoutées au CityTemplate :**
1. **Tarifs locaux** - Grille 3 colonnes avec "Le plus demandé"
2. **Stats locales** - Interventions, satisfaction, délai, taux infestation
3. **Quartiers à risque** - Cartes colorées selon niveau
4. **FAQ locale** - Questions spécifiques à la ville
5. **CTA Rappel** - Formulaire callback en fin de page

**Impact SEO/LLM :**
- Questions hyper-ciblées : "Combien coûte un traitement à [ville] ?"
- Schema.org LocalBusiness enrichi par ville
- Contenu unique par page = meilleur indexation

### 04/02/2026 - SEO/GEO LLM-Friendly - Contenu optimisé

#### ✅ Nouvelles pages créées pour le SEO/GEO
Contenu structuré pour être cité par les LLMs et optimisé pour les Featured Snippets :

**Page Tarifs (`/tarifs`):**
- Grille tarifaire complète particuliers (988€ à 2288€ selon surface)
- Tarifs professionnels (contrats 48€ à 88€/mois)
- 8 FAQ spécifiques aux tarifs
- Schema.org PriceSpecification

**Page FAQ (`/faq`):**
- 27+ questions réparties en 8 catégories
- Filtrage par catégorie + recherche
- Schema.org FAQPage pour Featured Snippets
- Questions optimisées long-tail SEO

**Page Glossaire (`/glossaire`):**
- 10 définitions techniques (punaise de lit, traitement thermique, HugeTri400...)
- Synonymes pour chaque terme
- Schema.org DefinedTermSet
- Liens permanents pour citations

**Fichier de données SEO (`/data/seo-content.js`):**
- FAQ_COMPLETE avec keywords pour chaque question
- FAQ_BY_CATEGORY pour filtrage
- GLOSSAIRE avec définitions et synonymes

**Navigation mise à jour:**
- Header : Tarifs et FAQ ajoutés
- Footer : Tarifs, FAQ, Glossaire ajoutés

### 04/02/2026 - Phase 4 Conversion "Appel First" Complète

#### ✅ Éléments orientés appel implémentés
Stratégie axée sur la génération d'appels téléphoniques :

**Composants créés :**
- `AvailabilityBadge.jsx` - Badge "Disponible maintenant" avec animation pulsante
- `CallbackForm.jsx` - Formulaire "Rappel en 5 min" ultra simple (nom + téléphone)
- `LastIntervention.jsx` - Affiche la dernière intervention pour créer l'urgence sociale

**Backend :**
- Endpoint `POST /api/callback-request` - Sauvegarde les demandes de rappel
- Intégration webhook n8n ready pour les rappels

**Intégration :**
- Badge disponibilité dans le Hero (sous les boutons d'appel)
- "Dernière intervention" dans la section Stats
- Section complète de rappel avant la FAQ avec formulaire + badge

### 04/02/2026 - Phase 3 Design "2026" Complète

#### ✅ Animations au scroll implémentées
Système d'animations complètement intégré sur les pages principales :

**Fichiers créés/modifiés :**
- `/app/frontend/src/styles/animations.css` - Animations CSS (fade-in, slide-up, slide-in-left/right, scale-up, stagger delays, pulse-glow, float, glassmorphism, hover effects)
- `/app/frontend/src/hooks/useAnimations.js` - Hook personnalisé avec Intersection Observer API
- Composants `AnimateOnScroll`, `AnimatedNumber` exportés

**Pages avec animations :**
- `HomePage.jsx` - Toutes les sections animées
- `TechnologiePage.jsx` - Hero, phases, avantages, comparaison
- `GarantiePage.jsx` - Hero, garanties, timeline, process
- `UrgencePage.jsx` - Process urgence, infos critiques, zones
- `VillesPage.jsx` - Hero, carte interactive, sections risque

**Types d'animations disponibles :**
| Animation | Description |
|-----------|-------------|
| `fade-in` | Fondu simple |
| `slide-up` | Glissement vers le haut |
| `slide-in-left` | Glissement depuis la gauche |
| `slide-in-right` | Glissement depuis la droite |
| `scale-up` | Effet de zoom |
| `stagger-1 à 6` | Délais échelonnés |

**Classes CSS utilitaires :**
- `card-hover` - Effet hover sur cartes
- `btn-hover-lift` - Effet hover boutons
- `icon-hover-rotate` - Rotation icônes au hover
- `img-hover-zoom` - Zoom images au hover
- `link-underline` - Soulignement animé liens
- `float` - Animation flottante
- `pulse-glow` - Pulsation avec glow

### Sessions précédentes

#### 03/02/2026 - SEO Foundation (Phase 1) & E-E-A-T (Phase 2)
- Meta tags dynamiques avec `react-helmet-async`
- Schema.org : LocalBusiness, FAQPage, Service, BreadcrumbList
- Endpoints `/api/sitemap.xml` et `/api/robots.txt`
- Pages `/equipe` et `/a-propos` créées (contenu placeholder)
- Composant `SEO.jsx` centralisé

#### 03/06/2026 - Intégration médias
- Photos professionnelles intégrées
- Vidéo témoignage Vimeo sur homepage
- Refonte TrustBar, Footer, FloatingCTA
