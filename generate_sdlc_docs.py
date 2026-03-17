import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from fpdf import FPDF

# Slide Data
slides_data = [
    {
        "title": "AI-Powered Software Development Life Cycle (SDLC)",
        "subtitle": "Transforming Engineering with Artificial Intelligence",
        "points": [
            "AI-Assisted Requirements Gathering",
            "Auto-Generated Technical Documentation",
            "Context-Aware Code Development",
            "Intelligent Test Case Generation",
            "Automated Performance & Impact Analysis"
        ]
    },
    {
        "title": "Traditional vs AI-Powered SDLC",
        "points": [
            "Manual Documentation (Weeks) vs AI (Minutes)",
            "Guesswork in Impact Analysis vs AI Deep Tracing",
            "Generic Test Cases vs AI Exhaustive Coverage",
            "Linear Development vs AI-Accelerated Coding",
            "~80% Reduction in Total Documentation Effort"
        ]
    },
    {
        "title": "The AI-Powered Workflow",
        "points": [
            "1. AI Analyzes Codebase Context",
            "2. Generates Comprehensive Documentation (SRS/TDD)",
            "3. Pair-Programming with Core Development",
            "4. Automated QA & Edge Case Discovery",
            "5. Change Impact & Risk Assessment",
            "6. Dynamic Performance Test Planning"
        ]
    },
    {
        "title": "Step 1: Requirements Gathering (SRS)",
        "points": [
            "AI analyzes code to reverse-engineer business logic",
            "Generates 50+ Functional Requirements automatically",
            "Infers User Personas and Stakeholder needs",
            "Produces 20+ User Stories with Gherkin Acceptance Criteria",
            "Time Saved: ~98% (Weeks to Minutes)"
        ]
    },
    {
        "title": "Step 2: Technical Design (TDD)",
        "points": [
            "Architecture mapping (3-tier, microservices, etc.)",
            "Database Schema documentation & ERD generation",
            "Full API Catalog with request/response examples",
            "Security architecture & encryption review",
            "Scalability & Deployment roadmaps generated from code capabilities"
        ]
    },
    {
        "title": "Step 3: AI-Assisted Development",
        "points": [
            "Context-aware code completion and bug fixing",
            "Refactoring monolithic blocks into modular services",
            "Automated generation of Boilerplate & CRUD modules",
            "Implementation of complex business rules and transactions",
            "Development time reduced by ~80% per module"
        ]
    },
    {
        "title": "Step 4: Intelligent Testing & QA",
        "points": [
            "Generation of 100+ project-specific test cases",
            "Focus on Negative, Edge, and Boundary conditions",
            "Discovery of race conditions and transaction risks",
            "Integration testing mapping across modules",
            "Reduces QA testing design time by ~95%"
        ]
    },
    {
        "title": "Step 5: Change Impact Analysis (CIA)",
        "points": [
            "Automatic tracing of cross-file dependencies",
            "Identification of breaking changes in APIs",
            "Database schema migration risk assessment",
            "Step-by-step phased migration strategy generation",
            "Verification protocols for zero-downtime rollouts"
        ]
    },
    {
        "title": "Step 6: Performance Test Planning",
        "points": [
            "AI creates ready-to-run test scripts (Artillery/k6)",
            "Defines Load, Stress, Spike, and Endurance protocols",
            "Sets measurable p95 latency and throughput SLAs",
            "Identifies potential memory leaks via static tracking",
            "Provides remediation strategies for performance failures"
        ]
    },
    {
        "title": "The Complete AI-Generated Doc Suite",
        "points": [
            "SRS (Software Requirements Specification)",
            "TDD (Technical Design Document)",
            "Comprehensive Test Case Repository",
            "CIA (Change Impact Analysis) Report",
            "PTP (Performance Testing Plan)",
            "CCA (Code Coverage Analysis) Roadmap"
        ]
    },
    {
        "title": "ROI: The AI Impact on SDLC",
        "points": [
            "Documentation: 95% reduction in manual hours",
            "Code Quality: 40% increase in test coverage targets",
            "Risk: Early identification of security & transaction flaws",
            "Speed: 8-week traditional cycle reduced to 2 weeks",
            "Total Savings: ~80% reduction in total development cost"
        ]
    },
    {
        "title": "AI Best Practices: Co-Pilot, Not Autopilot",
        "points": [
            "DO: Provide deep codebase context for better results",
            "DO: Review and validate every AI-generated document",
            "DON'T: Blindly merge code without human verification",
            "DON'T: Skip architecture thinking for AI generation",
            "Golden Rule: Human judgment + AI acceleration"
        ]
    },
    {
        "title": "Conclusion: Building Better, Faster",
        "points": [
            "AI-powered SDLC is a multiplier for engineering talent",
            "Reduces repetitive tasks (docs, boilerplate, basic tests)",
            "Allows engineers to focus on complex architecture and logic",
            "Results in higher quality, better documentation, and faster delivery"
        ]
    }
]

def create_pptx(filename):
    prs = Presentation()
    
    # Dark Theme Colors
    bg_color = RGBColor(10, 14, 26)
    title_color = RGBColor(6, 182, 212) # Cyan
    text_color = RGBColor(241, 245, 249) # Off-white
    
    for slide_info in slides_data:
        layout = prs.slide_layouts[1] # Title and Content
        slide = prs.slides.add_slide(layout)
        
        # Background
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = bg_color
        
        # Title
        title = slide.shapes.title
        title.text = slide_info["title"]
        title.text_frame.paragraphs[0].font.color.rgb = title_color
        title.text_frame.paragraphs[0].font.size = Pt(36)
        title.text_frame.paragraphs[0].font.bold = True
        
        # Content
        content = slide.placeholders[1]
        tf = content.text_frame
        tf.word_wrap = True
        
        for point in slide_info["points"]:
            p = tf.add_paragraph()
            p.text = f"• {point}"
            p.font.color.rgb = text_color
            p.font.size = Pt(20)
            p.space_after = Pt(10)

    prs.save(filename)
    print(f"PowerPoint created: {filename}")

def create_pdf(filename):
    pdf = FPDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    
    for slide_info in slides_data:
        pdf.add_page()
        
        # Background (Dark)
        pdf.set_fill_color(10, 14, 26)
        pdf.rect(0, 0, 210, 297, 'F')
        
        # Title
        pdf.set_font("helvetica", "B", 24)
        pdf.set_text_color(6, 182, 212) # Cyan
        pdf.cell(0, 20, slide_info["title"], ln=True, align='C')
        pdf.ln(10)
        
        # Content
        pdf.set_font("helvetica", "", 14)
        pdf.set_text_color(241, 245, 249) # Off-white
        for point in slide_info["points"]:
            pdf.multi_cell(0, 10, f"- {point}")
            pdf.ln(2)
            
    pdf.output(filename)
    print(f"PDF created: {filename}")

if __name__ == "__main__":
    output_dir = "d:/hospital_records/modern_app"
    os.makedirs(output_dir, exist_ok=True)
    
    create_pptx(os.path.join(output_dir, "AI_SDLC_Presentation.pptx"))
    create_pdf(os.path.join(output_dir, "AI_SDLC_Presentation.pdf"))
