"""
Keyword-based retrieval from the domain knowledge base (Phase 2).
Simulates NLP query understanding + retrieval from expert-style helpline responses.
Used for report: "simplified NLP" and "domain knowledge base built from expert responses".
"""

# Knowledge base: crop/disease keywords -> expert response, context, relevance score
def get_mock_response(query: str) -> dict:
    """
    Returns dict with keys: response, context, score.
    Optionally: advisory_context for real-time context (weather, soil) placeholder.
    """
    lower = query.lower().strip()

    # Cotton
    if "cotton" in lower or "leaf curl" in lower:
        return {
            "response": "Leaf curl disease in cotton crops can be managed by controlling whitefly populations and using resistant crop varieties. It is recommended to spray Imidacloprid 17.8 SL @ 3ml/10 lit of water.",
            "context": "Cotton",
            "score": 95,
        }
    # Wheat
    if "wheat" in lower or "rust" in lower:
        return {
            "response": "Yellow rust in wheat is a fungal disease. Apply Propiconazole 25 EC @ 0.1% (1ml/lit) immediately after appearance of disease symptoms.",
            "context": "Wheat",
            "score": 92,
        }
    # Rice
    if "rice" in lower or "blast" in lower:
        return {
            "response": "Rice blast can be controlled by seed treatment with Tricyclazole 75 WP @ 3g/kg seed. In standing crop, spray Tricyclazole 75 WP @ 0.6g/lit of water.",
            "context": "Rice",
            "score": 88,
        }
    # Potato
    if "potato" in lower or "blight" in lower:
        return {
            "response": "Late blight of potato is a serious disease. Prophylactic spray of Mancozeb @ 2g/lit is effective. If disease appears, spray Cymoxanil + Mancozeb @ 2g/lit.",
            "context": "Potato",
            "score": 90,
        }
    # Chilli (Phase 2) – check before tomato so "chilli fruit rot" matches here
    if ("chilli" in lower or "chili" in lower or "chilly" in lower) and ("anthracnose" in lower or "fruit rot" in lower):
        return {
            "response": "Chilli anthracnose and fruit rot: spray Mancozeb @ 2g/lit or Carbendazim 50 WP @ 1g/lit. Remove and destroy infected fruits. Avoid waterlogging and maintain proper spacing.",
            "context": "Chilli",
            "score": 89,
        }
    if "chilli" in lower or "chili" in lower or "chilly" in lower:
        return {
            "response": "For general chilli cultivation: use well-drained soil, adequate spacing (45x30 cm), and balanced NPK. For pest control, use neem-based sprays or recommended insecticides as per local extension advice.",
            "context": "Chilli",
            "score": 85,
        }
    # Tomato (Phase 2)
    if "tomato" in lower or "fruit rot" in lower or "early blight" in lower or "late blight" in lower:
        return {
            "response": "For tomato early/late blight, remove infected plants and spray Chlorothalonil 75 WP @ 2g/lit or Mancozeb @ 2.5g/lit at 10–15 day intervals. Ensure good drainage and avoid overhead irrigation.",
            "context": "Tomato",
            "score": 91,
        }
    # Maize (Phase 2)
    if "maize" in lower or "corn" in lower or "stem borer" in lower:
        return {
            "response": "Maize stem borer: apply Carbofuran 3G @ 8 kg/ha in leaf whorl at 20–25 days after sowing, or spray Chlorantraniliprole 20 SC @ 0.4 ml/lit. Remove and destroy crop residues after harvest.",
            "context": "Maize",
            "score": 90,
        }
    if "maize" in lower or "corn" in lower:
        return {
            "response": "Maize cultivation: optimum spacing 60x20 cm, recommended NPK as per soil test. For nutrient deficiency (yellowing), apply foliar spray of urea 2% or micronutrients as advised by your state agricultural department.",
            "context": "Maize",
            "score": 84,
        }
    # Sugarcane (Phase 2)
    if "sugarcane" in lower or "sugar cane" in lower or "red rot" in lower:
        return {
            "response": "Sugarcane red rot: use disease-free setts from certified sources; treat setts with Carbendazim 50 WP @ 2g/lit before planting. Avoid ratooning in affected fields. Rotate with non-host crops.",
            "context": "Sugarcane",
            "score": 88,
        }
    # Groundnut (Phase 2)
    if "groundnut" in lower or "peanut" in lower or "leaf spot" in lower or "tikka" in lower:
        return {
            "response": "Groundnut leaf spot (tikka): spray Carbendazim 50 WP @ 1g/lit or Chlorothalonil @ 2g/lit at 15-day intervals from 40 days after sowing. Remove crop debris and practice crop rotation.",
            "context": "Groundnut",
            "score": 87,
        }

    # Fallback: general advice
    return {
        "response": "Based on the analysis of your query, it is recommended to consult a local agricultural extension officer for specific advice. General best practices include maintaining soil health and proper irrigation.",
        "context": "General Agriculture",
        "score": 75,
    }


def get_advisory_context() -> dict:
    """
    Placeholder for real-time advisory context (Phase 2).
    In production this would integrate weather, soil moisture, market data.
    """
    return {
        "weather": "Normal",
        "soilMoisture": "Adequate",
        "note": "Context from integrated advisory (mock for demo)",
    }
