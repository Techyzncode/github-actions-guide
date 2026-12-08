"""Builds site/index.html from tools/template.html + the YAML files in recipes/.

Why a build step? The recipes live in ONE place (recipes/*.yml). The website
embeds them, so the copy-paste code on the site is always identical to the repo.

Run:  python tools/build_site.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

recipes = {p.name: p.read_text(encoding="utf-8") for p in sorted((ROOT / "recipes").glob("*.yml"))}
# json.dumps gives a valid JS object literal; escaping "</" stops a recipe
# from ever closing the <script> tag early.
recipes_js = json.dumps(recipes, ensure_ascii=False).replace("</", "<\\/")

template = (ROOT / "tools" / "template.html").read_text(encoding="utf-8")
html = template.replace("{{RECIPES_JSON}}", recipes_js)

(ROOT / "site").mkdir(exist_ok=True)
(ROOT / "site" / "index.html").write_text(html, encoding="utf-8")
print(f"Built site/index.html with {len(recipes)} recipes")
