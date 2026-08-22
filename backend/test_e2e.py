import requests
import os

# Create dummy text file disguised as a medical report PDF
file_path = "dummy_heart_report.pdf"
# We pretend it's a PDF but it's just raw bytes that fitz can technically fail or pass on, wait, fitz expects real PDF.
# Let's generate a real PDF using fpdf if available, or just send a JPEG!
# Let's send a fake JPEG

from PIL import Image, ImageDraw, ImageFont
import io

img = Image.new('RGB', (800, 400), color=(255, 255, 255))
d = ImageDraw.Draw(img)
d.text((10,10), "CARDIOLOGY REPORT\n\nCholesterol: 205 mg/dL (Ref: 125-200)\nTriglycerides: 150 mg/dL (Ref: <150)", fill=(0,0,0))
img.save("dummy_report.jpg")

print("Uploading to localhost:8000/api/upload...")
with open("dummy_report.jpg", "rb") as f:
    files = {"file": ("dummy_report.jpg", f, "image/jpeg")}
    try:
        response = requests.post("http://127.0.0.1:8000/api/upload", files=files)
        print("STATUS CODE:", response.status_code)
        try:
            print("RESPONSE JSON:", response.json())
        except Exception:
            print("RESPONSE TEXT:", response.text)
    except Exception as e:
        print("REQUEST FAILED:", e)
