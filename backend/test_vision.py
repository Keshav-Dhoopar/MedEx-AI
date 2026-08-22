from extraction import extract_text_from_image
import traceback
print("Initializing Gemini API multimodal test...")
try:
    # Need to create a dummy tiny image file to feed it
    from PIL import Image
    import io
    img = Image.new('RGB', (100, 30), color = 'white')
    img.save('test_dummy.jpg')
    print("Dummy image created. Parsing...")
    res = extract_text_from_image('test_dummy.jpg')
    print("Result:", res)
except Exception as e:
    traceback.print_exc()
