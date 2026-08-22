import re
import os
import fitz  # PyMuPDF
from PIL import Image


def extract_text_from_pdf(file_path: str) -> str:
    """Extract text from a PDF file using PyMuPDF."""
    doc = fitz.open(file_path)
    text = ""
    for page in doc:
        text += page.get_text()
    doc.close()
    return text


def extract_text_from_image(file_path: str) -> str:
    """Extract text from an image file using Gemini Vision OCR natively via HTTP to bypass gRPC block."""
    import os
    import json
    import base64
    import requests
    from dotenv import load_dotenv

    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("ANTHROPIC_API_KEY")
    if not api_key:
        return ""
        
    try:
        # Determine mime type crudely
        ext = os.path.splitext(file_path)[1].lower()
        mime_type = "image/png" if ext == ".png" else "image/jpeg"
        
        with open(file_path, "rb") as image_file:
            encoded_string = base64.b64encode(image_file.read()).decode('utf-8')
        
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key={api_key}"
        data = {
          "contents": [{
            "parts": [
              {"text": "Extract and transcribe all the text from this medical report image exactly as it appears. Preserve standard formatting, tables, and rows."},
              {"inline_data": {
                "mime_type": mime_type,
                "data": encoded_string
              }}
            ]
          }]
        }
        
        # Adding a timeout prevents forever-blocking like the SDK bug
        response = requests.post(url, headers={'Content-Type': 'application/json'}, json=data, timeout=40)
        res_json = response.json()
        
        return res_json['candidates'][0]['content']['parts'][0]['text'].strip()
    except Exception as e:
        print(f"Error in Gemini Vision OCR: {e}")
        return ""


def extract_text(file_path: str) -> str:
    """Extract text from either PDF or image file."""
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext in [".jpg", ".jpeg", ".png", ".bmp", ".tiff"]:
        return extract_text_from_image(file_path)
    else:
        raise ValueError(f"Unsupported file format: {ext}")


def parse_parameters(text: str) -> list[dict]:
    """
    Parse extracted text to find medical test parameters.
    Looks for patterns like: TestName  Value  Unit  RefRange
    Supports common CBC, Lipid Profile, and Thyroid Panel formats.
    """
    parameters = []
    
    # Common medical test patterns
    # Pattern: Test Name ... Value Unit (RefRange)
    # or:      Test Name ... Value Unit  Low - High
    patterns = [
        # Pattern 1: "Test Name    12.5  g/dL   13.5 - 17.5"  or  "Test Name    12.5  g/dL   (13.5-17.5)"
        r'(?P<term>[A-Za-z][A-Za-z\s\(\)\/\-\.]{2,50}?)\s{2,}(?P<value>\d+\.?\d*)\s*(?P<unit>[a-zA-Z%\/µ³\^]+(?:\/[a-zA-Z%\/µ³]+)?)\s+[\(\[]?(?P<ref_low>\d+\.?\d*)\s*[-–]\s*(?P<ref_high>\d+\.?\d*)[\)\]]?',
        # Pattern 2: "Test Name: 12.5 g/dL (Ref: 13.5-17.5)"
        r'(?P<term>[A-Za-z][A-Za-z\s\(\)\/\-\.]{2,50}?):\s*(?P<value>\d+\.?\d*)\s*(?P<unit>[a-zA-Z%\/µ³\^]+(?:\/[a-zA-Z%\/µ³]+)?)\s*[\(\[]?(?:[Rr]ef(?:erence)?:?\s*)?(?P<ref_low>\d+\.?\d*)\s*[-–]\s*(?P<ref_high>\d+\.?\d*)[\)\]]?',
        # Pattern 3: "Test Name    12.5    13.5-17.5  g/dL"
        r'(?P<term>[A-Za-z][A-Za-z\s\(\)\/\-\.]{2,50}?)\s{2,}(?P<value>\d+\.?\d*)\s{2,}(?P<ref_low>\d+\.?\d*)\s*[-–]\s*(?P<ref_high>\d+\.?\d*)\s*(?P<unit>[a-zA-Z%\/µ³\^]+(?:\/[a-zA-Z%\/µ³]+)?)',
        # Pattern 4: Simple "Test Name  Value Unit" without ref range
        r'(?P<term>[A-Za-z][A-Za-z\s\(\)\/\-\.]{2,50}?)\s{2,}(?P<value>\d+\.?\d*)\s*(?P<unit>[a-zA-Z%\/µ³\^]+(?:\/[a-zA-Z%\/µ³]+)?)',
    ]

    # Known medical terms to help filter noise
    known_terms = {
        "hemoglobin", "hb", "hgb", "white blood cell", "wbc", "rbc", "red blood cell",
        "platelet", "plt", "hematocrit", "hct", "mcv", "mch", "mchc", "rdw",
        "total cholesterol", "cholesterol", "ldl", "hdl", "triglycerides", "vldl",
        "tsh", "t3", "t4", "free t3", "free t4",
        "fasting blood sugar", "glucose", "fasting glucose", "blood sugar",
        "hba1c", "glycated hemoglobin",
        "creatinine", "bun", "urea", "uric acid",
        "sgpt", "sgot", "alt", "ast", "alkaline phosphatase", "alp",
        "bilirubin", "total bilirubin", "direct bilirubin",
        "total protein", "albumin", "globulin",
        "sodium", "potassium", "chloride", "calcium", "phosphorus",
        "iron", "ferritin", "tibc", "vitamin d", "vitamin b12",
        "esr", "crp", "neutrophils", "lymphocytes", "monocytes", "eosinophils", "basophils"
    }

    seen_terms = set()
    lines = text.split('\n')

    for line in lines:
        line = line.strip()
        if not line or len(line) < 5:
            continue

        for i, pattern in enumerate(patterns):
            match = re.search(pattern, line, re.IGNORECASE)
            if match:
                term = match.group("term").strip().rstrip(':').strip()
                
                # Skip if already seen or too short
                if term.lower() in seen_terms or len(term) < 2:
                    continue
                
                # Check if it looks like a medical term
                term_lower = term.lower()
                is_known = any(known in term_lower or term_lower in known for known in known_terms)
                
                if not is_known and i == 3:  # For the weakest pattern, require known terms
                    continue
                
                try:
                    value = float(match.group("value"))
                except (ValueError, IndexError):
                    continue

                try:
                    unit = match.group("unit")
                except IndexError:
                    unit = ""

                try:
                    ref_low = match.group("ref_low")
                    ref_high = match.group("ref_high")
                    ref_range = f"{ref_low}-{ref_high}"
                except (IndexError, AttributeError):
                    ref_range = ""

                seen_terms.add(term.lower())
                parameters.append({
                    "term": term,
                    "value": value,
                    "unit": unit,
                    "ref_range": ref_range
                })
                break  # Move to next line once matched

    return parameters


def extract_parameters(file_path: str) -> list[dict]:
    """Full pipeline: extract text from file and parse parameters."""
    text = extract_text(file_path)
    params = parse_parameters(text)
    return params, text
