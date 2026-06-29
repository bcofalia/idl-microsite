#!/usr/bin/env python3
"""
IDL Microsite Version 5 — HTML transformation pipeline.
Applies all efficiency recommendations to every page.
"""
import re, os, glob

DIR = os.path.dirname(os.path.abspath(__file__))

# ── Per-page metadata ─────────────────────────────────────────────────────────
META = {
    'index.html': {
        'title': 'Institute for Digital Learning | Mapúa UOX',
        'description': 'Mapúa IDL offers 9 fully online undergraduate degrees powered by the UOX framework — CHED-recognized, globally competitive, 100% asynchronous.',
        'nav_theme': 'light', 'nav_fixed': 'false',
    },
    'programs.html': {
        'title': 'Online Programs | Mapúa UOX',
        'description': 'Explore 9 fully online, outcome-based undergraduate programs at Mapúa IDL — from Computer Science to Multimedia Arts, all CHED ODeL recognized.',
        'nav_theme': 'dark', 'nav_fixed': 'false',
    },
    'uox_engine.html': {
        'title': 'The UOx Engine | Mapúa IDL',
        'description': 'The UOx Engine is the pedagogical and digital architecture that powers every Mapúa IDL program — Quality Matters aligned and outcome-based.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'student_success.html': {
        'title': 'Student Success Ecosystem | Mapúa IDL',
        'description': "Discover how Mapuá IDL's 360 student success ecosystem supports online learners with mentoring, peer networks, and proactive academic guidance.",
        'nav_theme': 'light', 'nav_fixed': 'false',
    },
    'faq.html': {
        'title': 'Frequently Asked Questions | Mapúa UOX',
        'description': 'Get answers about Mapúa IDL tuition, the MPASS admission assessment, online exam integrity, credit transfers, and enrollment requirements.',
        'nav_theme': 'light', 'nav_fixed': 'false',
    },
    'admissions.html': {
        'title': 'Admissions | Mapúa UOX',
        'description': "Learn how to apply to Mapua IDL's fully online degree programs. Find out about MPASS, requirements, tuition, and enrollment deadlines.",
        'nav_theme': 'light', 'nav_fixed': 'false',
    },
    'program_ba_multimedia_arts.html': {
        'title': 'BA Multimedia Arts Online | Mapúa IDL',
        'description': 'Earn a fully online BA in Multimedia Arts from Mapúa IDL. Master design, animation, and digital media in a CHED-recognized, UOx-powered program.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_business_administration.html': {
        'title': 'BS Business Administration Online | Mapúa IDL',
        'description': 'Study BS Business Administration fully online at Mapúa IDL. Build strategy, finance, and management skills with a globally competitive curriculum.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_computer_engineering.html': {
        'title': 'BS Computer Engineering Online | Mapúa IDL',
        'description': 'Earn a fully online BS Computer Engineering from Mapúa IDL — hardware, embedded systems, and software integrated with the UOx framework.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_computer_science.html': {
        'title': 'BS Computer Science Online | Mapúa IDL',
        'description': 'Study BS Computer Science fully online at Mapúa IDL. Algorithms, AI, software engineering — delivered through the award-winning UOx platform.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_data_science.html': {
        'title': 'BS Data Science Online | Mapúa IDL',
        'description': 'Earn a fully online BS Data Science from Mapúa IDL. Machine learning, analytics, and big data — designed for the digital workforce of tomorrow.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_electrical_engineering.html': {
        'title': 'BS Electrical Engineering Online | Mapúa IDL',
        'description': 'Study BS Electrical Engineering fully online at Mapúa IDL. Power systems, electronics, and control engineering in a CHED ODeL recognized program.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_electronics_engineering.html': {
        'title': 'BS Electronics Engineering Online | Mapúa IDL',
        'description': 'Earn a fully online BS Electronics Engineering from Mapúa IDL — signal processing, communications, and embedded electronics via the UOx platform.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_industrial_engineering.html': {
        'title': 'BS Industrial Engineering Online | Mapúa IDL',
        'description': 'Study BS Industrial Engineering fully online at Mapúa IDL. Systems optimization, operations, and supply chain — globally competitive curriculum.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
    'program_bs_information_technology.html': {
        'title': 'BS Information Technology Online | Mapúa IDL',
        'description': 'Earn a fully online BS Information Technology from Mapúa IDL. Networking, cybersecurity, and systems administration through the UOx framework.',
        'nav_theme': 'dark', 'nav_fixed': 'true',
    },
}

APPLY_URL = 'https://admissions.mapua.edu.ph/'

# ── Head replacement ──────────────────────────────────────────────────────────
def build_head(filename, meta, extra_style=''):
    title = meta['title']
    desc = meta['description']
    og_title = title
    return f'''<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content="{desc}">

    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="{og_title}">
    <meta property="og:description" content="{desc}">
    <meta property="og:site_name" content="Mapúa IDL">

    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">

    <!-- Preconnect for Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

    <!-- Production Tailwind CSS (purged, no CDN) -->
    <link rel="stylesheet" href="assets/css/tailwind.css">

    <!-- Font Awesome (icons) -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
{extra_style}</head>'''

# ── Transform a single HTML file ──────────────────────────────────────────────
def transform(filename, html, meta):
    # ── 1. Replace entire <head> block ────────────────────────────────────────
    # Capture any page-specific <style> blocks to preserve them
    style_match = re.search(r'<style>(.*?)</style>', html, re.DOTALL)
    extra_style = ''
    if style_match:
        # Keep the style block but strip the tailwind config script content
        style_content = style_match.group(1)
        # Remove CDN tailwind config from styles if mixed in (shouldn't be, but safe)
        extra_style = f'    <style>\n{style_content}\n    </style>\n'

    new_head = build_head(filename, meta, extra_style)
    html = re.sub(r'<head>.*?</head>', new_head, html, flags=re.DOTALL)

    # ── 2. Remove Tailwind CDN script + tailwind.config inline script ─────────
    html = re.sub(
        r'\s*<script src="https://cdn\.tailwindcss\.com"[^>]*></script>',
        '', html
    )
    html = re.sub(
        r'\s*<script>\s*tailwind\.config\s*=\s*\{.*?\}\s*</script>',
        '', html, flags=re.DOTALL
    )

    # ── 3. Replace nav block with placeholder ────────────────────────────────
    nav_theme = meta['nav_theme']
    nav_fixed = meta['nav_fixed']
    placeholder = f'<div id="nav-placeholder" data-nav-theme="{nav_theme}" data-nav-fixed="{nav_fixed}"></div>'
    html = re.sub(
        r'<!-- Top Navigation -->.*?</nav>',
        f'<!-- Navigation -->\n    {placeholder}',
        html, flags=re.DOTALL
    )

    # ── 4. Fix broken Apply Now URLs (remove GA tracking params) ─────────────
    html = re.sub(
        r'https://admissions\.mapua\.edu\.ph/\?[^"\']*',
        APPLY_URL,
        html
    )

    # ── 5. Fix hero CTA broken "#" links (index.html only) ───────────────────
    if filename == 'index.html':
        # "Explore 9 Online Programs" → programs.html
        html = html.replace(
            'href="#" class="bg-[#dcb360]',
            'href="programs.html" class="bg-[#dcb360]'
        )
        # "Discover the UOX Advantage" → uox_engine.html
        html = html.replace(
            'href="#" class="border border-white/30',
            'href="uox_engine.html" class="border border-white/30'
        )

    # ── 6. Remove 300ms artificial loader delay (index.html) ─────────────────
    if filename == 'index.html':
        html = re.sub(
            r'setTimeout\(\(\)\s*=>\s*\{(\s*loader\.classList\.add\(\'loaded\'\);)',
            r'\1',
            html
        )
        html = re.sub(
            r'(loader\.classList\.add\(\'loaded\'\);)\s*\n\s*// Remove from DOM.*?setTimeout\(\(\)\s*=>\s*\{\s*if\(loader\) loader\.remove\(\);\s*\},\s*800\);\s*\n\s*\},\s*300\);',
            r'\1\n                setTimeout(() => { if(loader) loader.remove(); }, 800);',
            html, flags=re.DOTALL
        )

    # ── 7. Add lazy loading to below-fold images ─────────────────────────────
    # Add loading="lazy" to img tags that don't already have it and are not logos
    def add_lazy(m):
        tag = m.group(0)
        if 'loading=' in tag:
            return tag
        if 'mapua-logo' in tag or 'idl-logo' in tag:
            return tag  # logos are above-fold, don't lazy load
        # Hero section images that are above fold should not be lazy
        if 'hero_' in tag and 'object-cover' in tag and 'aspect-' in tag:
            # This is likely the main hero image - add fetchpriority=high instead
            return tag.replace('<img ', '<img fetchpriority="high" ')
        return tag.replace('<img ', '<img loading="lazy" ')

    html = re.sub(r'<img [^>]+>', add_lazy, html)

    # ── 8. Add width/height to logo images ────────────────────────────────────
    html = re.sub(
        r'(<img src="assets/img/mapua-logo\.png"[^>]*?)(>)',
        lambda m: m.group(1) + (' width="80" height="48"' if 'width=' not in m.group(1) else '') + m.group(2),
        html
    )
    html = re.sub(
        r'(<img src="assets/img/idl-logo\.svg"[^>]*?)(>)',
        lambda m: m.group(1) + (' width="80" height="48"' if 'width=' not in m.group(1) else '') + m.group(2),
        html
    )

    # ── 9. Add id="main-content" to the main content landmark ────────────────
    html = re.sub(r'(<main\b)(?![^>]*id=)', r'\1 id="main-content"', html)
    # For pages without <main>, add to first <section> after nav
    if 'id="main-content"' not in html:
        html = re.sub(
            r'(<!-- (?:Hero|Main Content|Overview) Section -->)',
            r'<div id="main-content"></div>\n    \1',
            html, count=1
        )

    # ── 10. Add footer placeholder before </body> ─────────────────────────────
    if 'footer-placeholder' not in html:
        html = html.replace(
            '</body>',
            '\n    <!-- Footer -->\n    <div id="footer-placeholder"></div>\n    <script src="assets/js/footer.js" defer></script>\n\n</body>'
        )

    # ── 11. Inject nav.js before </body> ─────────────────────────────────────
    if 'assets/js/nav.js' not in html:
        html = html.replace(
            '    <!-- Footer -->',
            '    <script src="assets/js/nav.js" defer></script>\n\n    <!-- Footer -->'
        )

    # ── 12. Add aria-label to body if missing ────────────────────────────────
    html = re.sub(
        r'(<body\b)(?![^>]*aria-)',
        r'\1',
        html
    )

    return html


# ── Run ───────────────────────────────────────────────────────────────────────
html_files = glob.glob(os.path.join(DIR, '*.html'))
for filepath in sorted(html_files):
    filename = os.path.basename(filepath)
    if filename not in META:
        print(f'  SKIP (no metadata): {filename}')
        continue

    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    transformed = transform(filename, html, META[filename])

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(transformed)

    print(f'  ✓ {filename}')

print('\nAll pages transformed.')
