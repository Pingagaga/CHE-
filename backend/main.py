from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import firebase_admin
from firebase_admin import credentials, firestore
import os
from math import radians, cos, sin, asin, sqrt
from dotenv import load_dotenv

load_dotenv()

# Initialize Firebase
firebase_key_path = os.getenv("FIREBASE_KEY_PATH", "path/to/serviceAccountKey.json")
cred = credentials.Certificate(firebase_key_path)
firebase_admin.initialize_app(cred)
db = firestore.client()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def haversine(lat1, lon1, lat2, lon2):
    """
    Calculate the great circle distance between two points
    on the earth (specified in decimal degrees)
    """
    # convert decimal degrees to radians
    lon1, lat1, lon2, lat2 = map(radians, [lon1, lat1, lon2, lat2])

    # haversine formula
    dlon = lon2 - lon1
    dlat = lat2 - lat1
    a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
    c = 2 * asin(sqrt(a))
    r = 6371  # Radius of earth in kilometers. Use 3956 for miles
    return c * r

@app.get("/nearby-shops")
async def get_nearby_shops(lat: float, lng: float, radius: float = 5.0, cuisine_type: str = None, min_rating: float = 0.0):
    try:
        # Get all shops from Firestore
        shops_ref = db.collection('shops')
        docs = shops_ref.stream()

        nearby = []
        for doc in docs:
            shop = doc.to_dict()
            shop_lat = shop.get('lat')
            shop_lng = shop.get('lng')
            if shop_lat and shop_lng:
                distance = haversine(lat, lng, shop_lat, shop_lng)
                if distance <= radius:
                    # 篩選食物類型
                    if cuisine_type and cuisine_type != 'all':
                        if shop.get('type') != cuisine_type:
                            continue
                    
                    # 篩選評分
                    rating = shop.get('rating', 0)
                    if rating < min_rating:
                        continue
                    
                    shop['distance'] = round(distance, 2)
                    shop['id'] = doc.id
                    nearby.append(shop)

        # 按距離排序
        nearby.sort(key=lambda x: x['distance'])
        return nearby
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/add-shop")
async def add_shop(
    name: str, 
    lat: float, 
    lng: float, 
    description: str = "", 
    type: str = "其他",
    rating: float = 0.0,
    hours: str = ""
):
    try:
        doc_ref = db.collection('shops').document()
        doc_ref.set({
            'name': name,
            'lat': lat,
            'lng': lng,
            'description': description,
            'type': type,
            'rating': rating,
            'hours': hours
        })
        return {"message": "Shop added successfully", "id": doc_ref.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

from typing import Optional
from fastapi import Header


@app.get("/saved-places")
async def get_saved_places(userId: str, authorization: Optional[str] = Header(None)):
    """
    獲取用戶的 Google Maps 儲存地點
    注意：這個功能需要特殊的 Google API 權限，目前返回模擬數據
    """
    try:
        token = None
        if authorization and authorization.lower().startswith('bearer '):
            token = authorization[7:]

        # 如果有 OAuth token，代碼示例可以調用 Google Maps / Places API
        # 例如（需要特別權限）：
        # GET https://maps.googleapis.com/maps/api/place/?key=API_KEY&...
        # 或使用 Google Maps Platform User data API (需要Google審核)

        # 在正式上線前，請到 Google Cloud Console 申請 Saved Places 權限；
        # 若尚未申請成功，仍以模擬資料返回。
        mock_saved_places = [
            {
                "name": "東京拉麵館",
                "lat": 25.0330,
                "lng": 121.5654,
                "description": "我最喜歡的日式拉麵店",
                "type": "日式",
                "rating": 4.7,
                "hours": "11:00-22:00"
            },
            {
                "name": "港式茶樓",
                "lat": 25.0400,
                "lng": 121.5700,
                "description": "正宗港式點心",
                "type": "港式",
                "rating": 4.5,
                "hours": "10:00-23:00"
            }
        ]
        
        return mock_saved_places
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))