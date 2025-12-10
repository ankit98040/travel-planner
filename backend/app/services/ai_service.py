import json
from typing import Dict, Any
from datetime import datetime
import redis
from app.core.config import settings

redis_client = redis.from_url(settings.REDIS_URL, decode_responses=True)

class AIService:
    @staticmethod
    async def generate_itinerary(
        from_city: str,
        destination: str,
        start_date: datetime,
        end_date: datetime,
        budget: float = None,
        preferences: Dict[str, Any] = None
    ) -> Dict[str, Any]:
        cache_key = f"itinerary:{from_city}:{destination}:{start_date.date()}:{end_date.date()}"
        
        cached = redis_client.get(cache_key)
        if cached:
            return json.loads(cached)
        
        days = (end_date - start_date).days + 1
        budget_per_day = (budget / days) if budget else 3000
        
        itinerary = {
            "from_city": from_city,
            "destination": destination,
            "duration_days": days,
            "daily_plan": [
                {
                    "day": i + 1,
                    "date": (start_date.date() + __import__('datetime').timedelta(days=i)).isoformat(),
                    "activities": [
                        {"time": "06:00", "activity": f"सुबह की चाय और नाश्ता | Morning tea & breakfast", "duration": "1h"},
                        {"time": "08:00", "activity": f"{destination} के प्रमुख स्थलों का भ्रमण | Explore main attractions", "duration": "3h"},
                        {"time": "12:00", "activity": "स्थानीय भोजन | Local lunch", "duration": "1h"},
                        {"time": "14:00", "activity": f"{destination} के बाजार और संस्कृति | Markets & culture", "duration": "3h"},
                        {"time": "19:00", "activity": "रात का खाना और आराम | Dinner & relaxation", "duration": "2h"}
                    ]
                }
                for i in range(days)
            ],
            "estimated_budget": budget or days * 3000,
            "budget_breakdown": {
                "accommodation": f"₹{int(budget_per_day * 0.4)}/day",
                "food": f"₹{int(budget_per_day * 0.3)}/day",
                "transport": f"₹{int(budget_per_day * 0.2)}/day",
                "activities": f"₹{int(budget_per_day * 0.1)}/day"
            },
            "recommendations": {
                "accommodation": f"{destination} में होटल या गेस्टहाउस | Hotels or guesthouses in {destination}",
                "transportation": f"{from_city} से {destination} - ट्रेन/बस/फ्लाइट | Train/Bus/Flight from {from_city}",
                "dining": "स्थानीय व्यंजन और भारतीय खाना | Local cuisine and Indian food",
                "best_time": "मौसम के अनुसार | According to season"
            }
        }
        
        redis_client.setex(cache_key, 3600, json.dumps(itinerary))
        return itinerary
