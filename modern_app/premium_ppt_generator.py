import os
import re
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE
from bs4 import BeautifulSoup

# Design System
COLORS = {
    'bg': RGBColor(6, 8, 15),
    'card': RGBColor(15, 20, 32),
    'surface': RGBColor(22, 28, 46),
    'cyan': RGBColor(6, 182, 212),
    'teal': RGBColor(20, 184, 166),
    'purple': RGBColor(167, 139, 250),
    'pink': RGBColor(244, 114, 182),
    'amber': RGBColor(251, 191, 36),
    'orange': RGBColor(251, 146, 60),
    'green': RGBColor(52, 211, 153),
    'red': RGBColor(248, 113, 113),
    'blue': RGBColor(96, 165, 250),
    'text': RGBColor(241, 245, 249),
    'muted': RGBColor(148, 163, 184),
    'dim': RGBColor(100, 116, 139),
    'border': RGBColor(40, 45, 60)
}

HTML_FILE = r"d:\app_m\hospitalrecords\modern_app\sdlc_general_presentation.html"
OUTPUT_FILE = r"d:\app_m\hospitalrecords\modern_app\AI_SDLC_Presentation_Premium.pptx"

class PremiumPPTGenerator:
    def __init__(self):
        self.prs = Presentation()
        # Set widescreen 16:9
        self.prs.slide_width = Inches(13.333)
        self.prs.slide_height = Inches(7.5)
        
    def set_slide_bg(self, slide, color=COLORS['bg']):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = color

    def add_text(self, slide, text, left, top, width, height, font_size=Pt(24), color=COLORS['text'], bold=False, align=PP_ALIGN.LEFT, font_name='Segoe UI'):
        txBox = slide.shapes.add_textbox(left, top, width, height)
        tf = txBox.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = text
        p.alignment = align
        p.font.size = font_size
        p.font.color.rgb = color
        p.font.bold = bold
        p.font.name = font_name
        return txBox

    def add_card(self, slide, left, top, width, height, title="", text="", icon="", color=COLORS['cyan']):
        # Card Background
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        shape.fill.solid()
        shape.fill.fore_color.rgb = COLORS['card']
        shape.line.color.rgb = COLORS['border']
        shape.line.width = Pt(1)
        
        # Color Accent Line (top)
        accent = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, Pt(3))
        accent.fill.solid()
        accent.fill.fore_color.rgb = color
        accent.line.fill.background()
        
        y_offset = top + Pt(15)
        
        # Icon
        if icon:
            self.add_text(slide, icon, left + Pt(10), y_offset, width - Pt(20), Pt(40), font_size=Pt(28), align=PP_ALIGN.CENTER)
            y_offset += Pt(40)
            
        # Title
        if title:
            self.add_text(slide, title, left + Pt(10), y_offset, width - Pt(20), Pt(30), font_size=Pt(16), color=color, bold=True, align=PP_ALIGN.CENTER if icon else PP_ALIGN.LEFT)
            y_offset += Pt(25)
            
        # Content
        if text:
            self.add_text(slide, text, left + Pt(15), y_offset, width - Pt(30), height - (y_offset - top), font_size=Pt(11), color=COLORS['muted'], align=PP_ALIGN.LEFT)

    def generate(self):
        with open(HTML_FILE, 'r', encoding='utf-8') as f:
            soup = BeautifulSoup(f.read(), 'html.parser')
            
        slides_html = soup.find_all('div', class_='slide')
        
        for i, slide_html in enumerate(slides_html):
            slide = self.prs.slides.add_slide(self.prs.slide_layouts[6]) # Blank layout
            self.set_slide_bg(slide)
            
            # Extract Tag
            tag_node = slide_html.find('span', class_='tag')
            if tag_node:
                tag_text = tag_node.get_text(strip=True)
                tag_color = COLORS['purple'] if 't-pu' in tag_node['class'] else COLORS['cyan']
                if 't-pk' in tag_node['class']: tag_color = COLORS['pink']
                if 't-gr' in tag_node['class']: tag_color = COLORS['green']
                if 't-am' in tag_node['class']: tag_color = COLORS['amber']
                if 't-bl' in tag_node['class']: tag_color = COLORS['blue']
                
                self.add_text(slide, tag_text, Inches(0.5), Inches(0.4), Inches(12.3), Pt(20), font_size=Pt(10), color=tag_color, bold=True, align=PP_ALIGN.CENTER if i == 0 or i == 12 else PP_ALIGN.LEFT)

            # Extract Title (h1 or h2)
            title_node = slide_html.find(['h1', 'h2'])
            if title_node:
                title_text = title_node.get_text(strip=True)
                fs = Pt(48) if title_node.name == 'h1' else Pt(36)
                top_pos = Inches(1.5) if i == 0 else Inches(0.8)
                self.add_text(slide, title_text, Inches(0.5), top_pos, Inches(12.3), Inches(1.5), font_size=fs, bold=True, align=PP_ALIGN.CENTER if i == 0 or i == 12 else PP_ALIGN.LEFT)

            # Extract Subtitle
            sub_node = slide_html.find('p', class_='sub')
            if sub_node:
                sub_text = sub_node.get_text(strip=True)
                y = Inches(3.5) if i == 0 else Inches(1.8)
                self.add_text(slide, sub_text, Inches(1), y, Inches(11.3), Inches(1), font_size=Pt(14), color=COLORS['muted'], align=PP_ALIGN.CENTER if i in [0, 12, 2, 9, 10] else PP_ALIGN.LEFT)

            # Special Layouts
            if i == 1: # Traditional vs AI
                self.add_card(slide, Inches(1), Inches(3), Inches(5.5), Inches(3.5), "Traditional Approach", icon="❌", color=COLORS['red'], text="• Manually write docs (weeks)\n• Manual test cases (days)\n• Guesswork analysis\n• Template-based perf\n• Line-by-line coding")
                self.add_card(slide, Inches(6.8), Inches(3), Inches(5.5), Inches(3.5), "AI-Powered Approach", icon="✅", color=COLORS['green'], text="• Auto-analyzes codebase (mins)\n• 100+ test cases auto-gen\n• Deep impact analysis\n• Custom perf scripts\n• Context-aware suggestions")
            
            elif i == 2: # Flow
                flow_items = slide_html.find_all('div', class_='flow-i')
                for idx, item in enumerate(flow_items):
                    self.add_card(slide, Inches(0.5 + idx*2.1), Inches(3.2), Inches(2), Inches(1.5), "", item.get_text(strip=True), color=COLORS['blue'] if idx==0 else COLORS['purple'])

            elif i in [3, 4, 5, 6, 7, 8]: # Step slides
                cards = slide_html.find_all('div', class_='c')
                num_cards = len(cards)
                for idx, card in enumerate(cards):
                    w = Inches(3.8) if num_cards == 3 else Inches(5.5)
                    h = Inches(3)
                    l = Inches(0.5 + (idx % 3) * 4.2) if num_cards == 3 else Inches(0.5 + (idx % 2) * 6)
                    t = Inches(3 + (idx // 3) * 3.5) if num_cards > 3 else Inches(3)
                    
                    title = card.find(['h3', 'h4'])
                    title_txt = title.get_text(strip=True) if title else ""
                    # List processing
                    ul = card.find('ul')
                    content_txt = ""
                    if ul:
                        content_txt = "\n".join(["• " + li.get_text(strip=True) for li in ul.find_all('li')])
                    else:
                        p = card.find('p')
                        content_txt = p.get_text(strip=True) if p else ""
                        
                    self.add_card(slide, l, t, w, h, title_txt, content_txt, color=COLORS['purple'])

            elif i == 10: # ROI Table
                table_node = slide_html.find('table')
                if table_node:
                    rows = table_node.find_all('tr')
                    ppt_table = slide.shapes.add_table(len(rows), 4, Inches(1), Inches(3), Inches(11.3), Inches(3.5)).table
                    for r_idx, row in enumerate(rows):
                        cols = row.find_all(['td', 'th'])
                        for c_idx, col in enumerate(cols):
                            cell = ppt_table.cell(r_idx, c_idx)
                            cell.text = col.get_text(strip=True)
                            cell.text_frame.paragraphs[0].font.size = Pt(12)
                            cell.text_frame.paragraphs[0].font.color.rgb = COLORS['text']
                            cell.fill.solid()
                            cell.fill.fore_color.rgb = COLORS['surface'] if r_idx % 2 == 0 else COLORS['card']

            elif i == 12: # Ending
                self.add_text(slide, "AI + Human = Better Software, Faster", Inches(1), Inches(3), Inches(11.3), Inches(2), font_size=Pt(42), bold=True, align=PP_ALIGN.CENTER)

        self.prs.save(OUTPUT_FILE)
        print(f"Success! Created {OUTPUT_FILE}")

if __name__ == "__main__":
    PremiumPPTGenerator().generate()
