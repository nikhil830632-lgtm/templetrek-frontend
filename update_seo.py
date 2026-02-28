import os
import glob
import re

html_files = glob.glob('*.html')

meta_tags = """
    <meta property="og:title" content="TempleTrek - Plan Your Pilgrimage">
    <meta property="og:description" content="Budget-friendly temple travel planner in India">
    <meta property="og:image" content="assets/hero-bg.jpg">
    <meta property="og:type" content="website">
"""

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Add meta tags if not already present
    if "og:title" not in content:
        content = re.sub(r'</title>', f'</title>\n{meta_tags}', content, flags=re.IGNORECASE)

    # Add loading="lazy" to imgs that don't have it
    def add_lazy_loading(match):
        img_tag = match.group(0)
        if 'loading="lazy"' not in img_tag:
            # insert loading="lazy" before the closing bracket
            img_tag = img_tag[:-1] + ' loading="lazy">'
        
        # Add a default alt attribute if it doesn't exist
        if 'alt=' not in img_tag:
            img_tag = img_tag[:-1] + ' alt="TempleTrek image">'
            
        return img_tag

    content = re.sub(r'<img[^>]+>', add_lazy_loading, content, flags=re.IGNORECASE)

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Updated {len(html_files)} HTML files with SEO and performance tags.")
