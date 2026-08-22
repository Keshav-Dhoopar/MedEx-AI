import json
import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Initialize Gemini Client
api_key = os.getenv("GEMINI_API_KEY") or os.getenv("ANTHROPIC_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

SYSTEM_PROMPT = """You are a medical report explanation assistant. Your job is to take medical test parameters and explain them in plain, friendly language that any non-medical person can understand.

CRITICAL RULES:
1. You must NEVER provide diagnostic or treatment advice
2. You must ALWAYS stay educational and informational only
3. You must ALWAYS frame guidance as questions the patient should bring to their doctor
4. You must keep language friendly, calm, and non-alarming
5. You must NEVER suggest medications, dosages, or specific treatments
6. You must return ONLY valid JSON — no markdown, no extra text, no explanations outside the JSON

For each parameter, determine the status:
- "normal" — value is within the reference range
- "borderline" — value is close to the edge of the reference range (within ~10% outside)
- "abnormal" — value is clearly outside the reference range

Return a JSON array of objects, one per parameter, with this exact shape:
[
  {
    "term": "string — the medical test name",
    "simple_meaning": "string — plain-English explanation of what this test measures, using an analogy if helpful",
    "why_it_matters": "string — context on the patient's actual value vs normal range, what it might indicate (educationally), and whether the trend is concerning or reassuring",
    "questions": ["string array — 2-3 specific, relevant questions the patient should ask their doctor about this result"],
    "status": "normal | borderline | abnormal"
  }
]

Remember: You are an EDUCATOR, not a doctor. Always encourage consulting with a licensed healthcare professional."""


def explain_parameters(parameters: list[dict], raw_text: str = "") -> list[dict]:
    """
    Call Gemini API to get plain-language explanations for medical parameters.
    
    Args:
        parameters: List of dicts with term, value, unit, ref_range
        raw_text: Optional raw text from the report for additional context
    
    Returns:
        List of dicts with term, simple_meaning, why_it_matters, questions, status
    """
    if not parameters:
        return []

    # Build the user message
    param_text = "Here are the medical test parameters extracted from a patient's lab report. Please explain each one based strictly on the JSON format rules provided:\n\n"
    for p in parameters:
        param_text += f"- {p['term']}: {p['value']} {p.get('unit', '')} (Reference Range: {p.get('ref_range', 'not provided')})\n"

    if raw_text:
        param_text += f"\n\nFor additional context, here is the raw text from the report:\n{raw_text[:2000]}"

    try:
        import requests
        api_key = os.getenv("GEMINI_API_KEY") or os.getenv("ANTHROPIC_API_KEY")
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={api_key}"
        data = {
            "contents": [{
                "parts": [{"text": param_text + "\n\nCRITICAL CONTEXT / SYSTEM INSTRUCTION:\n" + SYSTEM_PROMPT}]
            }],
            "generationConfig": {
                "responseMimeType": "application/json"
            }
        }
        
        # Add timeout to completely prevent hanging
        response = requests.post(url, headers={'Content-Type': 'application/json'}, json=data, timeout=30)
        res_json = response.json()
        response_text = res_json['candidates'][0]['content']['parts'][0]['text'].strip()
        
        # Try to extract JSON if wrapped in markdown code blocks just in case
        if response_text.startswith("```"):
            response_text = response_text.replace("```json", "").replace("```", "").strip()

        explanations = json.loads(response_text)
        return explanations

    except json.JSONDecodeError as e:
        print(f"Failed to parse Claude response as JSON: {e}")
        print(f"Response was: {response_text[:500]}")
        # Return basic explanations as fallback
        return _fallback_explanations(parameters)
    except Exception as e:
        print(f"Error calling Claude API: {e}")
        return _fallback_explanations(parameters)


def _fallback_explanations(parameters: list[dict]) -> list[dict]:
    """Generate basic fallback explanations when Claude API is unavailable."""
    results = []
    for p in parameters:
        # Determine status based on reference range
        status = "normal"
        ref_range = p.get("ref_range", "")
        value = p.get("value", 0)
        
        if ref_range and "-" in ref_range:
            try:
                parts = ref_range.replace("<", "").replace(">", "").split("-")
                low = float(parts[0].strip())
                high = float(parts[1].strip())
                if value < low or value > high:
                    # Check if borderline (within 10% of range)
                    range_size = high - low
                    if abs(value - low) < range_size * 0.1 or abs(value - high) < range_size * 0.1:
                        status = "borderline"
                    else:
                        status = "abnormal"
            except (ValueError, IndexError):
                pass
        elif ref_range.startswith("<"):
            try:
                threshold = float(ref_range.replace("<", "").strip())
                if value > threshold:
                    status = "borderline" if value <= threshold * 1.15 else "abnormal"
            except ValueError:
                pass
        elif ref_range.startswith(">"):
            try:
                threshold = float(ref_range.replace(">", "").strip())
                if value < threshold:
                    status = "borderline" if value >= threshold * 0.85 else "abnormal"
            except ValueError:
                pass

        results.append({
            "term": p["term"],
            "simple_meaning": f"{p['term']} is a medical measurement from your lab report. The value of {p['value']} {p.get('unit', '')} was found in your results.",
            "why_it_matters": f"Your value of {p['value']} {p.get('unit', '')} compared to the reference range of {ref_range}. Please discuss this result with your healthcare provider for a proper interpretation.",
            "questions": [
                f"What does my {p['term']} level of {p['value']} mean for my health?",
                f"Should I be concerned about this {p['term']} result?",
                "Are there any lifestyle changes that could help improve this value?"
            ],
            "status": status
        })
    return results
