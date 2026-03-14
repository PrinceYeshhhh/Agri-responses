"""
Gemini API integration for agricultural query responses.
Uses free Gemini API; answers only agriculture-related questions.
"""
import os

# Optional: only import if key is present to avoid errors when not using Gemini
def _get_gemini_response(query: str) -> dict | None:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None

    try:
        import google.generativeai as genai
    except ImportError:
        return None

    genai.configure(api_key=api_key)

    system_instruction = """You are an agricultural advisory assistant for farmers. Your role is to give concise, practical advice about crops, pests, diseases, soil, irrigation, and cultivation.

RULES:
- Only answer questions that are clearly related to agriculture, farming, crops, livestock, or rural practices.
- If the question is NOT related to agriculture (e.g. general knowledge, sports, politics, coding), reply with exactly this: "This system answers only agricultural queries. Please ask about crops, pests, diseases, or farming practices."
- Keep agricultural answers brief (2–5 short paragraphs), expert-style, and actionable. Mention specific recommendations (e.g. chemicals, doses, practices) when relevant.
- Write in clear, simple language suitable for farmers."""

    try:
        model = genai.GenerativeModel(
            "gemini-1.5-flash",
            system_instruction=system_instruction,
        )
        response = model.generate_content(
            query,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=512,
                temperature=0.3,
            ),
        )
        text = (response.text or "").strip()
        if not text:
            return None

        # Off-topic: detect refusal message and return same shape with low score
        if "only agricultural" in text.lower() or "only for agricultural" in text.lower():
            return {
                "response": text,
                "context": "General",
                "score": 0,
            }

        # Infer crop context from query for display (optional)
        context = _infer_crop_context(query)
        return {
            "response": text,
            "context": context,
            "score": 90,
        }
    except Exception:
        return None


def _infer_crop_context(query: str) -> str:
    """Infer a short crop/context label from the query for display."""
    lower = query.lower()
    if "cotton" in lower:
        return "Cotton"
    if "wheat" in lower:
        return "Wheat"
    if "rice" in lower:
        return "Rice"
    if "potato" in lower:
        return "Potato"
    if "tomato" in lower:
        return "Tomato"
    if "chilli" in lower or "chili" in lower:
        return "Chilli"
    if "maize" in lower or "corn" in lower:
        return "Maize"
    if "sugarcane" in lower:
        return "Sugarcane"
    if "groundnut" in lower or "peanut" in lower:
        return "Groundnut"
    return "General Agriculture"


def get_agricultural_response(query: str, fallback_get_mock_response) -> dict:
    """
    Get response from Gemini if API key is set and call succeeds;
    otherwise use the fallback (e.g. mock_retrieval.get_mock_response).
    Returns dict with keys: response, context, score.
    """
    result = _get_gemini_response(query)
    if result is not None:
        return result
    return fallback_get_mock_response(query)
