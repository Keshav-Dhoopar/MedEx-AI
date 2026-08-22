import os
import json
import shutil
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Report, Parameter
from extraction import extract_parameters
from ai_explain import explain_parameters
from datetime import datetime

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/api/upload")
def upload_report(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Upload a medical report (PDF or image), extract parameters, get AI explanations."""
    
    # Validate file type
    allowed_extensions = {".pdf", ".jpg", ".jpeg", ".png", ".bmp", ".tiff"}
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type: {ext}. Supported: {', '.join(allowed_extensions)}"
        )

    # Save uploaded file
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    safe_filename = f"{timestamp}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, safe_filename)
    
    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    try:
        # Extract parameters from the file
        params, raw_text = extract_parameters(file_path)
        
        if not params:
            # If regex parsing found nothing, send raw text to Claude for extraction
            params = _extract_via_ai(raw_text)
        
        # Get AI explanations
        explanations = explain_parameters(params, raw_text)

        # Create report in database (using demo user id=1)
        report = Report(
            user_id=1,
            upload_date=datetime.utcnow(),
            filename=file.filename
        )
        db.add(report)
        db.flush()

        # Save parameters
        saved_params = []
        for explanation in explanations:
            # Merge extracted values with AI explanations
            original = next((p for p in params if p["term"].lower() == explanation["term"].lower()), None)
            
            param = Parameter(
                report_id=report.id,
                term=explanation["term"],
                value=original["value"] if original else None,
                unit=original.get("unit", "") if original else "",
                ref_range=original.get("ref_range", "") if original else "",
                status=explanation.get("status", "normal"),
                simple_meaning=explanation.get("simple_meaning", ""),
                why_it_matters=explanation.get("why_it_matters", ""),
                questions=json.dumps(explanation.get("questions", []))
            )
            db.add(param)
            db.flush()

            saved_params.append({
                "id": param.id,
                "term": param.term,
                "value": param.value,
                "unit": param.unit,
                "ref_range": param.ref_range,
                "status": param.status,
                "simple_meaning": param.simple_meaning,
                "why_it_matters": param.why_it_matters,
                "questions": json.loads(param.questions) if param.questions else []
            })

        db.commit()

        return {
            "report_id": report.id,
            "filename": file.filename,
            "upload_date": report.upload_date.isoformat(),
            "parameters": saved_params,
            "parameter_count": len(saved_params)
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error processing report: {str(e)}")


def _extract_via_ai(raw_text: str) -> list[dict]:
    """Fallback: use Gemini to extract parameters when regex parsing fails."""
    import os
    import json
    import google.generativeai as genai
    from dotenv import load_dotenv

    load_dotenv()
    
    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("ANTHROPIC_API_KEY")
    if not api_key:
        return []
        
    genai.configure(api_key=api_key)
    
    try:
        import requests
        
        system_instruction = "Extract medical test parameters from the following lab report text. Return ONLY a JSON array of objects with these fields: term, value (number), unit, ref_range. Example: [{\"term\": \"Hemoglobin\", \"value\": 14.5, \"unit\": \"g/dL\", \"ref_range\": \"13.5-17.5\"}]"
        
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={api_key}"
        data = {
            "contents": [{
                "parts": [{"text": f"{raw_text[:3000]}\n\nCRITICAL CONTEXT / SYSTEM INSTRUCTION:\n{system_instruction}"}]
            }],
            "generationConfig": {
                "responseMimeType": "application/json"
            }
        }
        
        response = requests.post(url, headers={'Content-Type': 'application/json'}, json=data, timeout=30)
        res_json = response.json()
        
        text = res_json['candidates'][0]['content']['parts'][0]['text'].strip()
        if text.startswith("```"):
            text = text.replace("```json", "").replace("```", "").strip()
        
        return json.loads(text)
    except Exception as e:
        print(f"Error in Gemini fallback extraction: {e}")
        return []
