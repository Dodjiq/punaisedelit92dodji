# PRD - Expert Punaise de Lit 92

## Problématique Originale
Site vitrine "Mobile First" & "SEO Driven" pour un service de traitement des punaises de lit dans les Hauts-de-Seine (92). Le site sert de template frontend pour reproduction sur WordPress avec Elementor Pro.

## Exigences Produit

### Architecture
- **15 pages** avec structure en silo
- **Contenu géo-ciblé** pour 8 villes du 92
- **Moteur de contenu dynamique** basé sur `content_data.json`
- Route dynamique SEO-friendly: `/traitement-punaises-de-lit/{{city_slug}}`

### Design
- Style moderne "2026" avec Glassmorphism
- Palette: Rouge #E31E24, Bleu #0066B3, Vert #10B981
- Animations et micro-interactions
- Mobile First

### Fonctionnalités Clés
1. **Barre de Réassurance** avec logos certifications (Certibiocide, Google, Certiphyto)
2. **Formulaire "Urgence 2026"** - Multi-étapes (type logement → niveau infestation → coordonnées)
3. **Données dynamiques par ville** (population, densité, quartiers, FAQ locales)
4. **Contact:** Tél 07 85 71 62 07 | Email contact@expertpunaise92.fr

### Villes Couvertes
- Boulogne-Billancourt (92100)
- Nanterre (92000)
- Colombes (92700)
- Courbevoie (92400)
- Asnières-sur-Seine (92600)
- Rueil-Malmaison (92500)
- Levallois-Perret (92300)
- Issy-les-Moulineaux (92130)

## Ce qui a été implémenté

### ✅ Phase 1 - Architecture Dynamique (Complété)
- Moteur de rendu dynamique avec `content_data.json`
- Template ville unique `CityTemplate.jsx`
- Route SEO `/traitement-punaises-de-lit/:slug`
- Pages statiques: Home, Urgence, Professionnels, Technologie, Garantie, Certifications, Devis, Villes

### ✅ Phase 2 - Formulaire Conversion (Complété - 27/01/2026)
- Composant `QuickQuoteForm.jsx` créé et intégré dans CityTemplate
- Formulaire multi-étapes avec glassmorphism
- Backend endpoint `POST /api/quote-request` fonctionnel
- Données sauvegardées en MongoDB

### ✅ Phase 3 - Éléments de Confiance (Complété - 27/01/2026)
- Logos téléchargés: `/app/frontend/public/assets/logos/`
- Composant `TrustBar.jsx` créé
- Intégration sous le hero des pages villes
- Intégration dans le footer

### ✅ Nettoyage Code
- Ancienne route `/ville/:slug` redirigée vers `/villes`
- Import VilleDetailPage supprimé de App.js

## Intégrations 3rd Party

### Configuré
- **MongoDB** - Stockage des demandes de devis

### MOCKED (non connecté)
- **n8n Webhook** - Variable `N8N_WEBHOOK_URL` vide dans backend/.env
  - Le formulaire sauvegarde en DB mais ne transmet pas au webhook
  - Prêt pour connexion quand l'URL sera fournie

## Architecture Technique

```
/app
├── backend
│   ├── server.py           # FastAPI + endpoint /api/quote-request
│   └── .env                 # MONGO_URL, DB_NAME, N8N_WEBHOOK_URL (vide)
├── frontend
│   ├── public/assets/logos/ # Logos certifications
│   ├── src
│   │   ├── components/
│   │   │   ├── forms/QuickQuoteForm.jsx
│   │   │   ├── shared/TrustBar.jsx
│   │   │   └── layout/Footer.jsx
│   │   ├── data/content_data.json
│   │   ├── templates/CityTemplate.jsx
│   │   └── App.js
```

## Backlog / Tâches Futures

### P1 - Priorité Haute
- [ ] Connecter webhook n8n quand URL disponible
- [ ] Tests SEO (meta tags, structured data)

### P2 - Améliorations
- [ ] Page mentions légales complète
- [ ] Page CGV complète
- [ ] Optimisation images (compression, lazy loading avancé)

### P3 - Nice to Have
- [ ] Analytics (Google Analytics, conversion tracking)
- [ ] Chat en direct / WhatsApp integration
- [ ] Témoignages clients dynamiques

## Notes Techniques
- Frontend: React + TailwindCSS + Shadcn UI
- Backend: FastAPI + MongoDB
- Hot reload activé
- Logos stockés en local (pas de CDN externe)
