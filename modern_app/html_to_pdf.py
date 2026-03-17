import asyncio
from playwright.async_api import async_playwright
import os

HTML_FILE = r"d:\app_m\hospitalrecords\modern_app\sdlc_general_presentation.html"
PDF_FILE = r"d:\app_m\hospitalrecords\modern_app\AI_SDLC_Presentation_Premium.pdf"

async def generate_pdf():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        # Create a page with 16:9 aspect ratio resolution
        page = await browser.new_page(viewport={'width': 1920, 'height': 1080})
        
        # Open the local HTML file
        await page.goto(f'file:///{os.path.abspath(HTML_FILE)}')
        
        # Give time for any animations or fonts to load
        await asyncio.sleep(2)
        
        # We need to hide the navigation bar for the PDF
        await page.add_style_tag(content=".nav { display: none !important; }")
        
        # For a presentation PDF, ideally we want one page per slide.
        # However, simple PDF export of an animated HTML deck usually captures just the current view.
        # We can iterate through slides and print each, but standard PDF export is usually single-page print.
        # I will inject a print style to make all slides visible sequentially for the PDF.
        
        await page.add_style_tag(content="""
            @media print {
                body, .deck { height: auto !important; overflow: visible !important; }
                .slide { 
                    position: relative !important; 
                    display: flex !important; 
                    opacity: 1 !important; 
                    transform: none !important; 
                    page-break-after: always !important;
                    height: 1080px !important;
                }
                .nav { display: none !important; }
            }
        """)
        
        # Save to PDF
        await page.pdf(
            path=PDF_FILE,
            format='Tabloid', # Larger format to fit the layout
            landscape=True,
            print_background=True,
            margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'}
        )
        
        await browser.close()
        print(f"Success! PDF created at: {PDF_FILE}")

if __name__ == "__main__":
    asyncio.run(generate_pdf())
