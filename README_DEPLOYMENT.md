# Expert Punaise de Lit 92 - Guide de Déploiement

## Description
Application web complète pour la gestion des demandes de devis et interventions anti-punaises de lit dans les Hauts-de-Seine (92).

## Architecture
- **Backend**: FastAPI (Python) avec MongoDB
- **Frontend**: React avec Tailwind CSS
- **Services**: Resend (emails), n8n (webhooks/automation)

## Structure du Projet
```
punaisedelit92/
├── backend/               # API FastAPI
│   ├── server.py         # Point d'entrée
│   ├── requirements.txt  # Dépendances Python
│   ├── .env.example      # Variables d'environnement (template)
│   └── tests/            # Tests backend
├── frontend/             # Application React
│   ├── src/              # Code source
│   ├── public/           # Assets statiques
│   ├── package.json      # Dépendances Node
│   └── .env.example      # Variables d'environnement (template)
└── tests/                # Tests d'intégration
```

## Configuration

### Backend (.env)
```bash
# MongoDB
MONGO_URL=mongodb://localhost:27017/
DB_NAME=punaisedelit92

# Resend Email API
RESEND_API_KEY=your_resend_api_key_here

# n8n Webhook (optionnel)
N8N_WEBHOOK_URL=

# CORS
CORS_ORIGINS=http://localhost:3000,https://expert-punaise-de-lit-92.fr
```

### Frontend (.env)
```bash
REACT_APP_API_URL=http://localhost:8000/api
```

## Installation

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Éditer .env avec vos valeurs
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm install  # ou yarn install
cp .env.example .env
# Éditer .env avec l'URL de l'API
npm start
```

## Déploiement

### Backend (Render/Railway/Heroku)
1. Créer une base MongoDB (MongoDB Atlas)
2. Créer un compte Resend pour les emails
3. Déployer le backend avec les variables d'environnement
4. Vérifier l'API : `https://your-api.com/api/`

### Frontend (Netlify/Vercel)
1. Connecter le dépôt GitHub
2. Build command: `npm run build`
3. Publish directory: `build`
4. Variables d'environnement: `REACT_APP_API_URL`

## Fonctionnalités

### API Endpoints
- `POST /api/quote-request` - Demande de devis
- `POST /api/callback-request` - Demande de rappel urgente
- `GET /api/quote-requests` - Liste des devis (admin)
- `GET /api/callback-requests` - Liste des rappels (admin)
- `POST /api/update-content` - Mise à jour du contenu (n8n)
- `GET /api/sitemap.xml` - Sitemap SEO dynamique
- `GET /api/robots.txt` - Fichier robots.txt

### Pages Frontend
- `/` - Page d'accueil
- `/urgence` - Intervention urgente
- `/devis` - Formulaire de devis
- `/tarifs` - Grille tarifaire
- `/traitement-punaises-de-lit/:ville` - Pages villes
- `/guide/:article` - Articles de blog
- `/intervention/:slug` - Détails interventions

## Maintenance
- Les contenus sont gérés via n8n → endpoint `/api/update-content`
- Emails envoyés via Resend à `contact@lecongelo.fr`
- Base de données MongoDB pour logs et historique

## Support
Pour toute question ou problème, consultez la documentation ou contactez l'équipe de développement.
