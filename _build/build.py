#!/usr/bin/env python3
"""Générateur du site statique « DouZia ».

Usage (depuis le dossier site_ML/) :
    uv run --with markdown --with latex2mathml _build/build.py
ou, après `pip install markdown latex2mathml` :
    python3 _build/build.py

Le script lit les fichiers de _build/content/ et écrit les pages HTML
finales à la racine de site_ML/. Les formules LaTeX sont converties en
MathML au moment du build : le navigateur les affiche nativement, sans
aucune bibliothèque JavaScript.

Format d'un fichier de contenu (.md ou .html) :
    title: Titre de la page
    description: Phrase courte (cartes, balise meta)
    script: sims/perceptron.js        (optionnel)
    cards: yes                        (optionnel : liste les pages de la section)
    toc: no                           (optionnel : pas de sommaire)
    ---
    corps en Markdown (ou HTML brut pour .html)

Dans le Markdown :
    ```latex  … ```   → formule centrée (MathML)
    $ … $             → formule dans le texte (MathML)
    L_S(h), x^2       → indices / exposants simples rendus automatiquement
"""
import hashlib
import html
import json
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "_build" / "content"
SITE_NAME = "DouZia"
SITE_TAGLINE = "Machine Learning pour l'ingénierie IA"
GITHUB_URL = "https://github.com/Oussama763"  # lien affiché en bas de chaque page

# (dossier, libellé du menu, pages dans l'ordre, affiché dans le menu principal)
SECTIONS = [
    ("cours", "Cours", ["index", "chapitre-1", "chapitre-2", "chapitre-3", "chapitre-4",
                        "chapitre-5", "chapitre-6", "chapitre-7", "synthese"], True),
    ("modeles", "Modèles", ["index", "perceptron", "regression", "descente-gradient",
                            "regularisation", "svm-noyaux", "knn-arbres", "reseaux-neurones"], True),
    ("simulations", "Simulations", ["index", "perceptron", "regression-polynomiale",
                                    "biais-variance", "validation-croisee", "dimension-vc",
                                    "complexite-echantillon", "descente-gradient", "knn",
                                    "kmeans"], True),
    ("exercices", "Exercices", ["index", "theorie", "modeles"], True),
    ("qcm", "QCM", ["index"], True),
    ("formulaire", "Formulaire", ["index"], True),
    ("ressources", "Ressources", ["index"], True),
    ("glossaire", "Glossaire", ["index"], False),
    ("a-propos", "À propos", ["index"], False),
]

MD_EXT = ["extra", "sane_lists", "toc", "smarty"]
MD_CFG = {
    "toc": {"slugify": lambda v, sep: re.sub(r"[^\w]+", sep, v.lower(), flags=re.U).strip(sep),
            "permalink": False},
    "smarty": {"smart_quotes": False},
}


# ---------------------------------------------------------------- lecture
def read_page(path: Path):
    raw = path.read_text(encoding="utf-8")
    head, _, body = raw.partition("\n---\n")
    meta = {}
    for line in head.splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip()
    return meta, body


def find_source(section: str, page: str) -> Path:
    for ext in (".md", ".html"):
        p = CONTENT / section / (page + ext)
        if p.exists():
            return p
    raise FileNotFoundError(f"{section}/{page}")


# ---------------------------------------------------------------- maths
# ---------------------------------------------------------------------------
# Formules : rendu avec KaTeX (typographie de LaTeX) au moment de la génération.
# Les pages contiennent directement le HTML des formules : aucun JavaScript côté lecteur.
# ---------------------------------------------------------------------------
import atexit
import subprocess

_KATEX = None


def katex(tex: str, display: bool):
    """Envoie une formule au processus Node (katex_render.js) ; renvoie (html, erreur)."""
    global _KATEX
    if _KATEX is None:
        _KATEX = subprocess.Popen(["node", str(CONTENT.parent / "katex_render.js")], stdin=subprocess.PIPE,
                                  stdout=subprocess.PIPE, text=True, encoding="utf-8")
        atexit.register(_KATEX.terminate)
    _KATEX.stdin.write(json.dumps({"tex": tex, "display": display}) + "\n")
    _KATEX.stdin.flush()
    res = json.loads(_KATEX.stdout.readline())
    return res.get("html"), res.get("error")


LIMITS = re.compile(r"\\(min|max|sup|inf|lim|argmin|argmax)(?=\s*_)")


def prepare_tex(tex: str) -> str:
    tex = tex.strip()
    # sigles en indice / exposant en romain : d_{VC}, m^{PAC}, L^{NU}… (et non en italique)
    tex = re.sub(r"([_^])\{(VC|PAC|APAC|CU|UC|NUL|NU|CON|MDL|SRM|ERM|test|seuil|all|fini|app|est|opt)\}",
                 lambda m: m.group(1) + "{\\mathrm{" + m.group(2) + "}}", tex)
    tex = re.sub(r"(?<![\\A-Za-z])(ERM|MDL|SRM)(?=[_(\s]|$)", r"\\mathrm{\1}", tex)
    # arg min / arg max : un seul opérateur, indices dessous
    tex = re.sub(r"\\(?:operatorname\{arg\}|arg)\s*\\(min|max)", r"\\arg\1", tex)
    # indices de min, max, sup, inf, lim, arg min toujours sous le symbole (même dans le texte)
    tex = LIMITS.sub(lambda m: "\\" + m.group(1) + "\\limits", tex)
    # parties entières à la hauteur de leur contenu
    for l, r in (("lceil", "rceil"), ("lfloor", "rfloor")):
        if tex.count("\\" + l) == tex.count("\\" + r) and "\\left\\" + l not in tex:
            tex = re.sub(r"\\" + l + r"(?![a-z])", r"\\left\\" + l, tex)
            tex = re.sub(r"\\" + r + r"(?![a-z])", r"\\right\\" + r, tex)
    return tex


def split_top(tex: str, sep: str = "\\qquad") -> list:
    """Découpe une formule sur les \\qquad de premier niveau (hors accolades et environnements)."""
    if "\\begin" in tex:
        return [tex]
    parts, depth, cur, i = [], 0, "", 0
    while i < len(tex):
        if tex.startswith(sep, i) and depth == 0 and not tex[i + len(sep):i + len(sep) + 1].isalpha():
            parts.append(cur); cur = ""; i += len(sep); continue
        ch = tex[i]
        if ch == "{" and tex[i - 1:i] != "\\": depth += 1
        elif ch == "}" and tex[i - 1:i] != "\\": depth -= 1
        cur += ch; i += 1
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def render_tex(tex: str, display: bool) -> str:
    out, err = katex(prepare_tex(tex), display)
    if err:
        print(f"  ! LaTeX non converti ({err[:90]}): {tex[:60]}")
        return f'<code class="tex">{html.escape(tex)}</code>'
    return out


def mml(tex: str, display: bool) -> str:
    if not display:
        return render_tex(tex, False)
    # plusieurs formules séparées par \qquad : côte à côte, et à la ligne sur petit écran
    parts = split_top(tex.strip())
    if len(parts) > 1:
        return '<div class="math-block multi">' + "".join(render_tex(p, True) for p in parts) + "</div>"
    return f'<div class="math-block">{render_tex(tex, True)}</div>'


def protect_math(text: str, store: list) -> str:
    """Remplace les formules par des jetons avant le passage Markdown."""

    def keep(s):
        store.append(s)
        return f"MLABMATH{len(store) - 1}Z"

    # blocs ```latex
    text = re.sub(r"```latex\n(.*?)\n```", lambda m: "\n\n" + keep(mml(m.group(1), True)) + "\n\n",
                  text, flags=re.S)
    # autres blocs de code : à protéger aussi du traitement $…$
    code_blocks = []

    def keep_code(m):
        code_blocks.append(m.group(0))
        return f"MLABCODE{len(code_blocks) - 1}Z"

    text = re.sub(r"```.*?```", keep_code, text, flags=re.S)
    text = re.sub(r"`[^`\n]+`", keep_code, text)
    # $$ … $$ puis $ … $
    text = re.sub(r"\$\$(.+?)\$\$", lambda m: "\n\n" + keep(mml(m.group(1), True)) + "\n\n", text, flags=re.S)
    text = re.sub(r"(?<![\\\w])\$([^$\n]+?)\$", lambda m: keep(mml(m.group(1), False)), text)
    text = re.sub(r"MLABCODE(\d+)Z", lambda m: code_blocks[int(m.group(1))], text)
    return text


def restore_math(text: str, store: list) -> str:
    text = re.sub(r"<p>\s*MLABMATH(\d+)Z\s*</p>", lambda m: store[int(m.group(1))], text)
    return re.sub(r"MLABMATH(\d+)Z", lambda m: store[int(m.group(1))], text)


SUB_BRACE = re.compile(r"(?<=[\w)\u0370-\u03ff*\u0302\u0304∪∩Σ∑∏])_\{([^{}]+)\}")
SUB_BARS = re.compile(r"(?<=\w)_\|([^|<>]+)\|")
SUB_SIMPLE = re.compile(r"(?<=[A-Za-z)\u0370-\u03ff*\u0302\u0304])_([A-Za-z0-9\u0370-\u03ff*]+)")
SUP_BRACE = re.compile(r"(?:(?<=[\w)\u0370-\u03ff²])|(?<=</sub>))\^\{([^{}]+)\}")
SUP_BARS = re.compile(r"(?<=\w)\^\|([^|<>]+)\|")
SUP_SIMPLE = re.compile(r"(?:(?<=[\w)\u0370-\u03ff])|(?<=</sub>))\^([A-Za-z0-9\u0370-\u03ff*−\-∞]+)")


def pretty_inline(htmltext: str) -> str:
    """Rend L_S(h) → L<sub>S</sub>(h) et e^{-εm} → e<sup>-εm</sup> hors code et MathML."""
    out, skip = [], 0
    for piece in re.split(r"(<[^>]+>)", htmltext):
        if piece.startswith("<"):
            tag = re.match(r"</?(\w+)", piece)
            name = tag.group(1).lower() if tag else ""
            if name in ("math", "code", "pre", "script", "style", "svg", "canvas"):
                if piece.startswith("</"):
                    skip = max(0, skip - 1)
                elif not piece.endswith("/>"):
                    skip += 1
            out.append(piece)
            continue
        if not skip and ("_" in piece or "^" in piece):
            piece = SUB_BRACE.sub(r"<sub>\1</sub>", piece)
            piece = SUB_BARS.sub(r"<sub>|\1|</sub>", piece)
            piece = SUB_SIMPLE.sub(r"<sub>\1</sub>", piece)
            piece = SUP_BARS.sub(r"<sup>|\1|</sup>", piece)
            piece = SUP_BRACE.sub(r"<sup>\1</sup>", piece)
            piece = SUP_SIMPLE.sub(r"<sup>\1</sup>", piece)
            piece = SUB_BRACE.sub(r"<sub>\1</sub>", piece)  # 2e passe : indices contenant un exposant
        out.append(piece)
    return "".join(out)


def render_body(src: Path, body: str) -> str:
    if src.suffix == ".html":
        store = []
        body = protect_math(body, store)
        return pretty_inline(restore_math(body, store))
    store = []
    text = protect_math(body, store)
    md = markdown.Markdown(extensions=MD_EXT, extension_configs=MD_CFG)
    out = md.convert(text)
    out = restore_math(out, store)
    out = pretty_inline(out)
    # tableaux larges : conteneur défilant sur mobile
    out = out.replace("<table>", '<div class="table-wrap"><table>').replace("</table>", "</table></div>")
    return out


def build_toc(body_html: str) -> str:
    items = re.findall(r'<h3 id="([^"]+)">(.*?)</h3>', body_html)
    if len(items) < 3:
        return ""
    lis = "".join(f'<li><a href="#{i}">{re.sub("<[^>]+>", "", t)}</a></li>' for i, t in items)
    return f'<details class="toc" open><summary>Sommaire</summary><ol>{lis}</ol></details>'


# ---------------------------------------------------------------- gabarit
def rel(depth: int) -> str:
    return "../" * depth


def nav_html(current: str, r: str) -> str:
    links = [f'<a href="{r}index.html"{" aria-current=page" if current == "" else ""}>Accueil</a>']
    for sec, label, _, in_menu in SECTIONS:
        if in_menu:
            cur = " aria-current=page" if sec == current else ""
            links.append(f'<a href="{r}{sec}/index.html"{cur}>{label}</a>')
    return "".join(links)


def page_html(*, title, description, body, r, current, crumbs, script=None, prevnext="", toc=""):
    crumb = ""
    if crumbs:
        parts = [f'<a href="{r}index.html">Accueil</a>'] + [
            f'<a href="{href}">{html.escape(t)}</a>' if href else f"<span>{html.escape(t)}</span>"
            for t, href in crumbs]
        crumb = f'<nav class="crumbs" aria-label="Fil d\'Ariane">{" / ".join(parts)}</nav>'
    scripts = f'<script src="{r}assets/js/sims/common.js" defer></script><script src="{r}assets/js/{script}" defer></script>' if script else ""
    katex_css = f'\n<link rel="stylesheet" href="{r}assets/katex/katex.min.css">' if 'class="katex' in body else ""
    full_title = f"{title} · {SITE_NAME}" if title != SITE_NAME else f"{SITE_NAME} · {SITE_TAGLINE}"
    footer_links = "".join(
        f'<a href="{r}{sec}/index.html">{label}</a>' for sec, label, _, _ in SECTIONS)
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(full_title)}</title>
<meta name="description" content="{html.escape(description)}">
<meta name="theme-color" content="#0f5c4d">
<link rel="icon" href="{r}assets/img/icon.svg" type="image/svg+xml">
<link rel="manifest" href="{r}manifest.webmanifest">
<link rel="stylesheet" href="{r}assets/css/style.css">{katex_css}
<script>try{{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script>
<script src="{r}assets/js/main.js" defer></script>{scripts}
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="{r}index.html"><img src="{r}assets/img/icon.svg" alt="" width="28" height="28"><span>{SITE_NAME}</span></a>
    <nav class="menu" aria-label="Menu principal">{nav_html(current, r)}</nav>
    <button class="theme" type="button" aria-label="Changer de thème" title="Thème clair / sombre"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/></svg></button>
  </div>
</header>
<main id="contenu" class="wrap">
{crumb}
<article class="page">
<h1>{html.escape(title)}</h1>
{toc}
{body}
</article>
{prevnext}
</main>
<footer class="foot">
  <div class="wrap">
    <p><strong>{SITE_NAME}</strong> — {SITE_TAGLINE}. <a class="gh" href="{GITHUB_URL}" rel="noopener"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>Oussama763</a></p>
    <nav class="foot-links">{footer_links}</nav>
    <p class="small">Contenu pédagogique fondé sur le cours <em>Machine Learning: Theory and Algorithms</em> (ENSIAS) et sur le livre <em>Understanding Machine Learning</em> de S. Shalev-Shwartz et S. Ben-David.</p>
  </div>
</footer>
<div id="offline" class="offline" hidden>Hors ligne : vous consultez la version enregistrée.</div>
</body>
</html>
"""


def cards_for(section: str, pages: list, r_section: str) -> str:
    items = []
    for i, p in enumerate(pages):
        if p == "index":
            continue
        meta, _ = read_page(find_source(section, p))
        items.append(
            f'<a class="card" href="{r_section}{p}.html"><span class="card-num">{i:02d}</span>'
            f'<strong>{html.escape(meta.get("title", p))}</strong>'
            f'<span>{html.escape(meta.get("description", ""))}</span></a>')
    return f'<div class="cards">{"".join(items)}</div>'


# ---------------------------------------------------------------- build
def main():
    outputs = []

    # Accueil
    meta, body = read_page(CONTENT / "index.html")
    (ROOT / "index.html").write_text(page_html(
        title=SITE_NAME, description=meta.get("description", SITE_TAGLINE),
        body=render_body(Path("x.html"), body), r="", current="", crumbs=None), encoding="utf-8")
    outputs.append("index.html")

    for sec, label, pages, _ in SECTIONS:
        (ROOT / sec).mkdir(exist_ok=True)
        for i, p in enumerate(pages):
            src = find_source(sec, p)
            meta, body = read_page(src)
            body_html = render_body(src, body)
            if meta.get("cards") == "yes":
                body_html += cards_for(sec, pages, "")
            toc = "" if meta.get("toc") == "no" else build_toc(body_html)
            crumbs = [(label, None)] if p == "index" else [(label, "index.html"), (meta["title"], None)]
            prevnext = ""
            if p != "index" and len(pages) > 2:
                prev_p = pages[i - 1] if i > 1 else None
                next_p = pages[i + 1] if i + 1 < len(pages) else None
                links = []
                if prev_p:
                    t = read_page(find_source(sec, prev_p))[0]["title"]
                    links.append(f'<a class="prev" href="{prev_p}.html"><small>Précédent</small>{html.escape(t)}</a>')
                else:
                    links.append("<span></span>")
                if next_p:
                    t = read_page(find_source(sec, next_p))[0]["title"]
                    links.append(f'<a class="next" href="{next_p}.html"><small>Suivant</small>{html.escape(t)}</a>')
                prevnext = f'<nav class="prevnext">{"".join(links)}</nav>'
            out = page_html(title=meta["title"], description=meta.get("description", ""),
                            body=body_html, r="../", current=sec, crumbs=crumbs,
                            script=meta.get("script"), prevnext=prevnext, toc=toc)
            (ROOT / sec / f"{p}.html").write_text(out, encoding="utf-8")
            outputs.append(f"{sec}/{p}.html")

    # 404
    (ROOT / "404.html").write_text(page_html(
        title="Page introuvable", description="Page introuvable",
        body='<p>Cette page n\'existe pas. <a href="index.html">Retour à l\'accueil</a>.</p>',
        r="", current="", crumbs=None), encoding="utf-8")
    outputs.append("404.html")

    # Liste des fichiers à mettre en cache pour le mode hors ligne
    # la police mathématique n'est pas préchargée : elle n'est téléchargée (puis mise en cache)
    # que sur les appareils qui n'ont pas déjà une police mathématique installée
    assets = sorted(str(p.relative_to(ROOT)) for p in (ROOT / "assets").rglob("*")
                    if p.is_file() and p.parent.name != "fonts")
    files = outputs + assets + ["manifest.webmanifest"]
    digest = hashlib.sha1()
    for f in files:
        digest.update((ROOT / f).read_bytes())
    sw = (CONTENT.parent / "sw.template.js").read_text(encoding="utf-8")
    sw = sw.replace("__VERSION__", digest.hexdigest()[:10]).replace("__FILES__", json.dumps(["./"] + files, indent=1))
    (ROOT / "sw.js").write_text(sw, encoding="utf-8")
    total = sum((ROOT / f).stat().st_size for f in files)
    print(f"{len(outputs)} pages générées, {len(files)} fichiers en cache, {total / 1024:.0f} Ko au total.")


if __name__ == "__main__":
    main()
