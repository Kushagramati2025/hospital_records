from pptx import Presentation
from bs4 import BeautifulSoup

# File paths (use raw string r"")
html_file = r"D:\hospital_records\modern_app\sdlc_general_presentation.html"
ppt_file = r"D:\hospital_records\modern_app\output.pptx"

# Read HTML
with open(html_file, "r", encoding="utf-8") as file:
    html_content = file.read()

soup = BeautifulSoup(html_content, "html.parser")

# Create PPT
prs = Presentation()

def add_slide(title_text, content_text):
    slide_layout = prs.slide_layouts[1]  # Title + Content
    slide = prs.slides.add_slide(slide_layout)

    slide.shapes.title.text = title_text
    slide.placeholders[1].text = content_text

# Extract content
for header in soup.find_all(["h1", "h2", "h3"]):
    title = header.get_text(strip=True)

    content = ""
    next_node = header.find_next_sibling()

    if next_node:
        if next_node.name == "p":
            content = next_node.get_text(strip=True)

        elif next_node.name == "ul":
            items = [li.get_text(strip=True) for li in next_node.find_all("li")]
            content = "\n".join(items)

    add_slide(title, content)

# Save PPT
prs.save(ppt_file)

print(f"PPT created at: {ppt_file}")