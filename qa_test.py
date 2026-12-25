import sys
import json
from playwright.sync_api import sync_playwright

def run_tests():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        results = {
            "functional": {},
            "responsive": [],
            "accessibility": {},
            "console_errors": []
        }

        page.on("console", lambda msg: results["console_errors"].append(f"{msg.type}: {msg.text}") if msg.type == "error" else None)

        # Test Functional
        try:
            page.goto('http://localhost:5173')
            page.wait_for_load_state('networkidle')

            # Check Title
            results["functional"]["title"] = page.title()

            # Check Sections
            sections = ["about", "skills", "projects", "experience", "education", "contact"]
            for section in sections:
                results["functional"][f"section_{section}"] = page.locator(f"#{section}").count() > 0

            # Check Resume Link
            resume_link = page.locator('a[href="/Chiquito-Wilson-DC_Resume.pdf"]')
            results["functional"]["resume_link_exists"] = resume_link.count() > 0

            # Check Navigation
            nav_buttons = page.locator('.nav button')
            results["functional"]["nav_buttons_count"] = nav_buttons.count()

        except Exception as e:
            results["functional"]["error"] = str(e)

        # Test Responsive
        viewports = [
            {"name": "Small mobile", "width": 320, "height": 720},
            {"name": "Mobile", "width": 375, "height": 812},
            {"name": "Tablet", "width": 768, "height": 1024},
            {"name": "Small desktop", "width": 1024, "height": 768},
            {"name": "Desktop", "width": 1280, "height": 800},
            {"name": "Large desktop", "width": 1440, "height": 900}
        ]

        for vp in viewports:
            page.set_viewport_size({"width": vp["width"], "height": vp["height"]})
            # Check for horizontal scroll
            scroll_width = page.evaluate("document.documentElement.scrollWidth")
            has_overflow = scroll_width > vp["width"]
            results["responsive"].append({
                "name": vp["name"],
                "width": vp["width"],
                "overflow": has_overflow,
                "scroll_width": scroll_width
            })

        # Test Accessibility (Basic)
        results["accessibility"]["h1_count"] = page.locator("h1").count()
        results["accessibility"]["main_landmark"] = page.locator("main").count() > 0 or page.locator("[role='main']").count() > 0
        results["accessibility"]["nav_landmark"] = page.locator("nav").count() > 0

        print(json.dumps(results, indent=2))
        browser.close()

if __name__ == "__main__":
    run_tests()
