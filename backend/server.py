from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
import httpx
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY')
EMAIL_TO = "contact@lecongelo.fr"

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# n8n Webhook URL (configurable via .env)
N8N_WEBHOOK_URL = os.environ.get('N8N_WEBHOOK_URL', '')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# ============================================
# QUOTE REQUEST MODELS (Formulaire Devis)
# ============================================

class QuoteRequestData(BaseModel):
    propertyType: str
    infestationLevel: str
    city: str
    phone: str
    firstName: str

class QuoteRequestMetadata(BaseModel):
    page: str
    userAgent: str

class QuoteRequest(BaseModel):
    timestamp: Optional[str] = None
    source: str
    data: QuoteRequestData
    metadata: QuoteRequestMetadata

class QuoteRequestDB(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    source: str
    property_type: str
    infestation_level: str
    city: str
    phone: str
    first_name: str
    page: str
    user_agent: str
    webhook_sent: bool = False
    webhook_response: Optional[str] = None

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ============================================
# QUOTE REQUEST ENDPOINT (n8n Ready)
# ============================================

@api_router.post("/quote-request")
async def create_quote_request(request: QuoteRequest):
    """
    Endpoint pour recevoir les demandes de devis.
    Sauvegarde en base + envoi email + envoi vers webhook n8n.
    """
    logger.info(f"Received quote request from {request.data.firstName} - {request.data.city}")
    
    # Créer l'objet pour la base de données
    quote_db = QuoteRequestDB(
        source=request.source,
        property_type=request.data.propertyType,
        infestation_level=request.data.infestationLevel,
        city=request.data.city,
        phone=request.data.phone,
        first_name=request.data.firstName,
        page=request.metadata.page,
        user_agent=request.metadata.userAgent
    )
    
    # Sauvegarder en base MongoDB
    doc = quote_db.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.quote_requests.insert_one(doc)
    logger.info(f"Quote request saved to database: {quote_db.id}")
    
    # Envoyer email via Resend
    email_sent = False
    try:
        resend.emails.send({
            "from": "Expert Punaise 92 <onboarding@resend.dev>",
            "to": [EMAIL_TO],
            "subject": f"🔴 Nouvelle demande de devis - {request.data.firstName} ({request.data.city})",
            "html": f"""
            <h2>Nouvelle demande de devis</h2>
            <table style="border-collapse: collapse; width: 100%;">
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Prénom</strong></td><td style="padding: 8px; border: 1px solid #ddd;">{request.data.firstName}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Téléphone</strong></td><td style="padding: 8px; border: 1px solid #ddd;"><a href="tel:{request.data.phone}">{request.data.phone}</a></td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Ville</strong></td><td style="padding: 8px; border: 1px solid #ddd;">{request.data.city}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Type de bien</strong></td><td style="padding: 8px; border: 1px solid #ddd;">{request.data.propertyType}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Niveau d'infestation</strong></td><td style="padding: 8px; border: 1px solid #ddd;">{request.data.infestationLevel}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Page source</strong></td><td style="padding: 8px; border: 1px solid #ddd;">{request.metadata.page}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Date</strong></td><td style="padding: 8px; border: 1px solid #ddd;">{doc['timestamp']}</td></tr>
            </table>
            <br>
            <p><a href="tel:{request.data.phone}" style="background-color: #E31E24; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">📞 Appeler maintenant</a></p>
            """
        })
        email_sent = True
        logger.info(f"Email sent to {EMAIL_TO}")
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
    
    # Envoyer vers n8n webhook si configuré
    webhook_response = None
    webhook_sent = False
    
    if N8N_WEBHOOK_URL:
        try:
            async with httpx.AsyncClient() as http_client:
                webhook_payload = {
                    "id": quote_db.id,
                    "timestamp": doc['timestamp'],
                    "source": request.source,
                    "data": {
                        "propertyType": request.data.propertyType,
                        "infestationLevel": request.data.infestationLevel,
                        "city": request.data.city,
                        "phone": request.data.phone,
                        "firstName": request.data.firstName
                    },
                    "metadata": {
                        "page": request.metadata.page
                    }
                }
                
                response = await http_client.post(
                    N8N_WEBHOOK_URL,
                    json=webhook_payload,
                    timeout=10.0
                )
                
                webhook_sent = response.status_code == 200
                webhook_response = f"Status: {response.status_code}"
                logger.info(f"Webhook sent to n8n: {webhook_sent}")
                
        except Exception as e:
            logger.error(f"Failed to send webhook: {str(e)}")
            webhook_response = f"Error: {str(e)}"
    
    # Mettre à jour le statut webhook
    await db.quote_requests.update_one(
        {"id": quote_db.id},
        {"$set": {"webhook_sent": webhook_sent, "webhook_response": webhook_response, "email_sent": email_sent}}
    )
    
    return {
        "success": True,
        "message": "Quote request received",
        "id": quote_db.id,
        "webhook_sent": webhook_sent,
        "email_sent": email_sent
    }


# ============================================
# CALLBACK REQUEST ENDPOINT (Rappel immédiat)
# ============================================

class CallbackRequest(BaseModel):
    name: str
    phone: str
    source: str = "callback_form"
    timestamp: Optional[str] = None

class CallbackRequestDB(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    source: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    callback_done: bool = False

@api_router.post("/callback-request")
async def create_callback_request(request: CallbackRequest):
    """
    Endpoint pour recevoir les demandes de rappel immédiat.
    Ultra simple : nom + téléphone → notification email pour rappel.
    """
    logger.info(f"Callback request from {request.name} - {request.phone}")
    
    # Créer l'objet pour la base de données
    callback_db = CallbackRequestDB(
        name=request.name,
        phone=request.phone,
        source=request.source
    )
    
    # Sauvegarder en base MongoDB
    doc = callback_db.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.callback_requests.insert_one(doc)
    logger.info(f"Callback request saved: {callback_db.id}")
    
    # Envoyer email via Resend (URGENT)
    email_sent = False
    try:
        resend.emails.send({
            "from": "Expert Punaise 92 <onboarding@resend.dev>",
            "to": [EMAIL_TO],
            "subject": f"🚨 URGENT - Demande de rappel - {request.name}",
            "html": f"""
            <div style="background-color: #E31E24; color: white; padding: 20px; text-align: center;">
                <h1>⚡ DEMANDE DE RAPPEL URGENT</h1>
            </div>
            <div style="padding: 20px;">
                <h2>Un client demande à être rappelé immédiatement !</h2>
                <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
                    <tr><td style="padding: 12px; border: 1px solid #ddd; background: #f5f5f5;"><strong>Nom</strong></td><td style="padding: 12px; border: 1px solid #ddd; font-size: 18px;">{request.name}</td></tr>
                    <tr><td style="padding: 12px; border: 1px solid #ddd; background: #f5f5f5;"><strong>Téléphone</strong></td><td style="padding: 12px; border: 1px solid #ddd; font-size: 20px; font-weight: bold;"><a href="tel:{request.phone}" style="color: #E31E24;">{request.phone}</a></td></tr>
                    <tr><td style="padding: 12px; border: 1px solid #ddd; background: #f5f5f5;"><strong>Date/Heure</strong></td><td style="padding: 12px; border: 1px solid #ddd;">{doc['created_at']}</td></tr>
                </table>
                <p style="text-align: center;">
                    <a href="tel:{request.phone}" style="background-color: #E31E24; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-size: 18px; display: inline-block;">📞 APPELER {request.name.upper()}</a>
                </p>
            </div>
            """
        })
        email_sent = True
        logger.info(f"Urgent callback email sent to {EMAIL_TO}")
    except Exception as e:
        logger.error(f"Failed to send callback email: {str(e)}")
    
    # Envoyer vers n8n webhook si configuré (même webhook que les devis)
    if N8N_WEBHOOK_URL:
        try:
            async with httpx.AsyncClient() as http_client:
                webhook_payload = {
                    "type": "callback_request",
                    "id": callback_db.id,
                    "timestamp": doc['created_at'],
                    "name": request.name,
                    "phone": request.phone,
                    "urgency": "HIGH"  # Les rappels sont prioritaires
                }
                
                await http_client.post(
                    N8N_WEBHOOK_URL,
                    json=webhook_payload,
                    timeout=10.0
                )
                logger.info("Callback webhook sent to n8n")
                
        except Exception as e:
            logger.error(f"Failed to send callback webhook: {str(e)}")
    
    return {
        "success": True,
        "message": "Callback request received",
        "id": callback_db.id,
        "email_sent": email_sent
    }


@api_router.get("/callback-requests")
async def get_callback_requests():
    """
    Récupère toutes les demandes de rappel (pour admin).
    """
    requests = await db.callback_requests.find({}, {"_id": 0}).to_list(1000)
    return requests


@api_router.get("/quote-requests")
async def get_quote_requests():
    """
    Récupère toutes les demandes de devis (pour admin).
    """
    requests = await db.quote_requests.find({}, {"_id": 0}).to_list(1000)
    return requests


# ============================================
# CONTENT UPDATE ENDPOINT (n8n → Site)
# ============================================

class ContentUpdate(BaseModel):
    """Modèle pour la mise à jour du contenu depuis n8n"""
    site_config: Optional[Dict[str, Any]] = None
    comparison_table: Optional[Dict[str, Any]] = None
    interventions: Optional[List[Dict[str, Any]]] = None
    articles_info: Optional[List[Dict[str, Any]]] = None
    cities: Optional[List[Dict[str, Any]]] = None

@api_router.post("/update-content")
async def update_content(content: Dict[str, Any]):
    """
    Endpoint pour recevoir le JSON complet depuis n8n.
    Met à jour le fichier content_data.json du frontend.
    """
    import json
    
    content_file = Path(__file__).parent.parent / "frontend" / "src" / "data" / "content_data.json"
    
    try:
        # Validation basique : vérifier que les clés principales existent
        required_keys = ["site_config", "cities"]
        for key in required_keys:
            if key not in content:
                raise HTTPException(status_code=400, detail=f"Clé requise manquante: {key}")
        
        # Sauvegarder le nouveau contenu
        with open(content_file, "w", encoding="utf-8") as f:
            json.dump(content, f, ensure_ascii=False, indent=2)
        
        logger.info(f"Content updated successfully. Interventions: {len(content.get('interventions', []))}, Articles: {len(content.get('articles_info', []))}")
        
        # Log en base pour historique
        await db.content_updates.insert_one({
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "interventions_count": len(content.get('interventions', [])),
            "articles_count": len(content.get('articles_info', [])),
            "cities_count": len(content.get('cities', []))
        })
        
        return {
            "success": True,
            "message": "Contenu mis à jour avec succès",
            "stats": {
                "interventions": len(content.get('interventions', [])),
                "articles": len(content.get('articles_info', [])),
                "cities": len(content.get('cities', []))
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating content: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erreur lors de la mise à jour: {str(e)}")


@api_router.get("/content")
async def get_content():
    """
    Endpoint pour récupérer le contenu actuel (debug/vérification).
    """
    import json
    
    content_file = Path(__file__).parent.parent / "frontend" / "src" / "data" / "content_data.json"
    
    try:
        with open(content_file, "r", encoding="utf-8") as f:
            content = json.load(f)
        
        return {
            "success": True,
            "stats": {
                "interventions": len(content.get('interventions', [])),
                "articles": len(content.get('articles_info', [])),
                "cities": len(content.get('cities', []))
            },
            "data": content
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur lecture: {str(e)}")


# ============================================
# ENDPOINTS PARTIELS (mise à jour par section)
# ============================================

def update_json_section(section_name: str, new_data: Any):
    """Helper pour mettre à jour une section spécifique du JSON"""
    import json
    content_file = Path(__file__).parent.parent / "frontend" / "src" / "data" / "content_data.json"
    
    # Lire le contenu actuel
    with open(content_file, "r", encoding="utf-8") as f:
        content = json.load(f)
    
    # Mettre à jour la section
    content[section_name] = new_data
    
    # Sauvegarder
    with open(content_file, "w", encoding="utf-8") as f:
        json.dump(content, f, ensure_ascii=False, indent=2)
    
    return content


@api_router.patch("/content/homepage")
async def update_homepage(homepage: Dict[str, Any]):
    """
    Modifier UNIQUEMENT la section homepage.
    Exemple: {"hero": {...}, "stats": {...}, "services": [...]}
    """
    try:
        update_json_section("homepage", homepage)
        logger.info("Homepage updated successfully")
        return {"success": True, "message": "Homepage mise à jour", "section": "homepage"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.patch("/content/site-config")
async def update_site_config(site_config: Dict[str, Any]):
    """
    Modifier UNIQUEMENT site_config (téléphone, email, garantie, etc.)
    """
    try:
        update_json_section("site_config", site_config)
        logger.info("Site config updated successfully")
        return {"success": True, "message": "Site config mis à jour", "section": "site_config"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.patch("/content/interventions")
async def update_interventions(interventions: List[Dict[str, Any]]):
    """
    Modifier UNIQUEMENT la liste des interventions.
    """
    try:
        update_json_section("interventions", interventions)
        logger.info(f"Interventions updated: {len(interventions)} items")
        return {"success": True, "message": f"{len(interventions)} interventions mises à jour", "section": "interventions"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/content/interventions/add")
async def add_intervention(intervention: Dict[str, Any]):
    """
    AJOUTER une seule intervention (sans écraser les autres).
    """
    import json
    content_file = Path(__file__).parent.parent / "frontend" / "src" / "data" / "content_data.json"
    
    try:
        with open(content_file, "r", encoding="utf-8") as f:
            content = json.load(f)
        
        # Vérifier si l'intervention existe déjà (par slug)
        existing_slugs = [i.get("intervention_slug") for i in content.get("interventions", [])]
        if intervention.get("intervention_slug") in existing_slugs:
            # Remplacer l'existante
            content["interventions"] = [
                intervention if i.get("intervention_slug") == intervention.get("intervention_slug") else i 
                for i in content["interventions"]
            ]
            message = f"Intervention '{intervention.get('intervention_slug')}' mise à jour"
        else:
            # Ajouter la nouvelle
            content.setdefault("interventions", []).append(intervention)
            message = f"Intervention '{intervention.get('intervention_slug')}' ajoutée"
        
        with open(content_file, "w", encoding="utf-8") as f:
            json.dump(content, f, ensure_ascii=False, indent=2)
        
        logger.info(message)
        return {"success": True, "message": message, "total": len(content["interventions"])}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.patch("/content/articles")
async def update_articles(articles_info: List[Dict[str, Any]]):
    """
    Modifier UNIQUEMENT la liste des articles.
    """
    try:
        update_json_section("articles_info", articles_info)
        logger.info(f"Articles updated: {len(articles_info)} items")
        return {"success": True, "message": f"{len(articles_info)} articles mis à jour", "section": "articles_info"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.post("/content/articles/add")
async def add_article(article: Dict[str, Any]):
    """
    AJOUTER un seul article (sans écraser les autres).
    """
    import json
    content_file = Path(__file__).parent.parent / "frontend" / "src" / "data" / "content_data.json"
    
    try:
        with open(content_file, "r", encoding="utf-8") as f:
            content = json.load(f)
        
        existing_slugs = [a.get("article_slug") for a in content.get("articles_info", [])]
        if article.get("article_slug") in existing_slugs:
            content["articles_info"] = [
                article if a.get("article_slug") == article.get("article_slug") else a 
                for a in content["articles_info"]
            ]
            message = f"Article '{article.get('article_slug')}' mis à jour"
        else:
            content.setdefault("articles_info", []).append(article)
            message = f"Article '{article.get('article_slug')}' ajouté"
        
        with open(content_file, "w", encoding="utf-8") as f:
            json.dump(content, f, ensure_ascii=False, indent=2)
        
        logger.info(message)
        return {"success": True, "message": message, "total": len(content["articles_info"])}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_router.patch("/content/cities")
async def update_cities(cities: List[Dict[str, Any]]):
    """
    Modifier UNIQUEMENT la liste des villes.
    """
    try:
        update_json_section("cities", cities)
        logger.info(f"Cities updated: {len(cities)} items")
        return {"success": True, "message": f"{len(cities)} villes mises à jour", "section": "cities"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============================================
# SEO ENDPOINTS - Sitemap & Robots
# ============================================


SITE_URL = "https://expert-punaise-de-lit-92.fr"

@api_router.get("/sitemap.xml")
async def get_sitemap():
    """
    Génère dynamiquement le sitemap XML basé sur content_data.json
    """
    import json
    from datetime import datetime
    
    content_file = Path(__file__).parent.parent / "frontend" / "src" / "data" / "content_data.json"
    
    try:
        with open(content_file, "r", encoding="utf-8") as f:
            content = json.load(f)
        
        today = datetime.now().strftime("%Y-%m-%d")
        
        urls = []
        
        # Pages statiques principales
        static_pages = [
            {"loc": "/", "priority": "1.0", "changefreq": "weekly"},
            {"loc": "/urgence", "priority": "0.9", "changefreq": "weekly"},
            {"loc": "/technologie", "priority": "0.8", "changefreq": "monthly"},
            {"loc": "/tarifs", "priority": "0.9", "changefreq": "weekly"},
            {"loc": "/professionnels", "priority": "0.8", "changefreq": "monthly"},
            {"loc": "/garantie", "priority": "0.8", "changefreq": "monthly"},
            {"loc": "/faq", "priority": "0.8", "changefreq": "weekly"},
            {"loc": "/glossaire", "priority": "0.7", "changefreq": "monthly"},
            {"loc": "/equipe", "priority": "0.7", "changefreq": "monthly"},
            {"loc": "/a-propos", "priority": "0.7", "changefreq": "monthly"},
            {"loc": "/certifications", "priority": "0.7", "changefreq": "monthly"},
            {"loc": "/devis", "priority": "0.9", "changefreq": "weekly"},
            {"loc": "/villes", "priority": "0.8", "changefreq": "weekly"},
            {"loc": "/etat-des-lieux-92", "priority": "0.9", "changefreq": "monthly"},
        ]
        
        for page in static_pages:
            urls.append(f"""
    <url>
        <loc>{SITE_URL}{page['loc']}</loc>
        <lastmod>{today}</lastmod>
        <changefreq>{page['changefreq']}</changefreq>
        <priority>{page['priority']}</priority>
    </url>""")
        
        # Pages villes dynamiques
        for city in content.get("cities", []):
            slug = city.get("city_slug")
            if slug:
                urls.append(f"""
    <url>
        <loc>{SITE_URL}/traitement-punaises-de-lit/{slug}</loc>
        <lastmod>{today}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>""")
                # Page Pillar
                urls.append(f"""
    <url>
        <loc>{SITE_URL}/interventions-punaises/{slug}</loc>
        <lastmod>{today}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>""")
        
        # Pages interventions
        for intervention in content.get("interventions", []):
            slug = intervention.get("intervention_slug")
            if slug:
                urls.append(f"""
    <url>
        <loc>{SITE_URL}/intervention/{slug}</loc>
        <lastmod>{today}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
    </url>""")
        
        # Pages articles
        for article in content.get("articles_info", []):
            slug = article.get("article_slug")
            if slug:
                urls.append(f"""
    <url>
        <loc>{SITE_URL}/guide/{slug}</loc>
        <lastmod>{today}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
    </url>""")
        
        sitemap = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{''.join(urls)}
</urlset>"""
        
        return Response(content=sitemap, media_type="application/xml")
    
    except Exception as e:
        logger.error(f"Error generating sitemap: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@api_router.get("/robots.txt")
async def get_robots():
    """
    Génère le fichier robots.txt
    """
    robots = f"""# robots.txt for Expert Punaise 92
# https://expert-punaise-de-lit-92.fr

User-agent: *
Allow: /

# Sitemap
Sitemap: {SITE_URL}/api/sitemap.xml

# Crawl-delay (optionnel, respecté par certains bots)
Crawl-delay: 1

# Disallow admin/api paths that shouldn't be indexed
Disallow: /api/quote-requests
Disallow: /api/update-content
Disallow: /api/content/
"""
    
    return Response(content=robots, media_type="text/plain")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()