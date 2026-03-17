import fitz  # PyMuPDF
from pptx import Presentation
from pptx.util import Inches
import os

PDF_PATH = r"d:\app_m\hospitalrecords\modern_app\AI_SDLC_Presentation_Premium.pdf"
PPTX_OUTPUT = r"d:\app_m\hospitalrecords\modern_app\AI_SDLC_Presentation_Final.pptx"

def convert_pdf_to_pptx():
    # 1. Open PDF
    doc = fitz.open(PDF_PATH)
    
    # 2. Create Presentation
    prs = Presentation()
    
    # 3. Setup Slide dimensions based on first page of PDF
    # PDF points (1/72 inch) to PPTX Inches
    page = doc[0]
    rect = page.rect
    prs.slide_width = Inches(rect.width / 72)
    prs.slide_height = Inches(rect.height / 72)

    print(f"Converting {len(doc)} slides...")

    for i in range(len(doc)):
        page = doc[i]
        
        # 4. Render page to image (high resolution)
        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))  # 2x scale for clarity
        img_path = f"tmp_slide_{i}.png"
        pix.save(img_path)
        
        # 5. Add slide
        slide_layout = prs.slide_layouts[6]  # Blank
        slide = prs.slides.add_slide(slide_layout)
        
        # 6. Add image to cover full slide
        slide.shapes.add_picture(img_path, 0, 0, width=prs.slide_width, height=prs.slide_height)
        
        # 7. Clean up temp image
        os.remove(img_path)
        print(f"  Slide {i+1}/{len(doc)} processed")

    # 8. Save
    prs.save(PPTX_OUTPUT)
    doc.close()
    print(f"\nSuccess! Visual-Fidelity PPT created at: {PPTX_OUTPUT}")

if __name__ == "__main__":
    if os.path.exists(PDF_PATH):
        convert_pdf_to_pptx()
    else:
        print(f"Error: Could not find {PDF_PATH}")
