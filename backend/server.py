from fastapi import FastAPI, APIRouter, HTTPException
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


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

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
    timestamp: str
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
    Sauvegarde en base + envoi vers webhook n8n.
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
        {"$set": {"webhook_sent": webhook_sent, "webhook_response": webhook_response}}
    )
    
    return {
        "success": True,
        "message": "Quote request received",
        "id": quote_db.id,
        "webhook_sent": webhook_sent
    }


@api_router.get("/quote-requests")
async def get_quote_requests():
    """
    Récupère toutes les demandes de devis (pour admin).
    """
    requests = await db.quote_requests.find({}, {"_id": 0}).to_list(1000)
    return requests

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