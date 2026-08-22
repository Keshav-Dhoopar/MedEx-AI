def _extract_via_ai_debug(raw_text: str):
    import os, json, google.generativeai as genai
    from dotenv import load_dotenv
    load_dotenv()
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
    model = genai.GenerativeModel('gemini-2.5-flash', generation_config={"response_mime_type": "application/json"})
    system_instruction = "Extract medical test parameters from the following lab report text. Return ONLY a JSON array of objects with these fields: term, value (number), unit, ref_range. Example: [{\"term\": \"Hemoglobin\", \"value\": 14.5, \"unit\": \"g/dL\", \"ref_range\": \"13.5-17.5\"}]"
    response = model.generate_content(f"{raw_text[:3000]}\n\nCRITICAL CONTEXT / SYSTEM INSTRUCTION:\n{system_instruction}")
    return response.text.strip()
print("DEBUG Output:", _extract_via_ai_debug('Here is my medical lab report test. My Lipids are showing Cholesterol at 190.5 units of mg/dL, and my reference is lower than 200.'))
