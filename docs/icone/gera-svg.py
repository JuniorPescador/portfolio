"""Desenha o ícone do site em SVG: "JP" branco (Inter 700 em traço) no preto do site (issue #16).

Uso (na raiz do repo):  python3 docs/icone/gera-svg.py [caminho/da/Inter-700.ttf]
Saída: docs/icone/icone.svg (cantos arredondados, para a aba e o manifest) e
       docs/icone/icone-apple.svg (quadrado cheio: o iPhone arredonda sozinho).
Os dois SVG ficam no repo e são a fonte; depois rode `node docs/icone/renderiza.mjs`.
Precisa de fontTools (pip install fonttools) e da Inter 700 (licença OFL; rsms.me/inter).
"""
import os
import sys

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

# O desenho, como dado: mude aqui, não no código abaixo.
ICONE = {
    "texto": "JP",
    "fundo": "#050507",  # o --fundo do site
    "cor": "#ffffff",
    "largura_das_letras": 0.60,  # fração do quadrado
    "espaco_entre_letras": -0.02,  # em ems
    "canto": 0.225,  # raio do canto, fração do quadrado
    "contorno": {"cor": "#ffffff", "opacidade": 0.16, "espessura": 0.008},  # só no arredondado
}

AQUI = os.path.dirname(os.path.abspath(__file__))
FONTE = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/www/imt-motion/public/cacador/fontes/Inter-700-o24.ttf")
if not os.path.exists(FONTE):
    sys.exit(f"não achei a Inter 700 em {FONTE}; passe o caminho do .ttf como argumento")

f = TTFont(FONTE)
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm


def letras(texto: str):
    """Path SVG das letras (unidades da fonte, y para baixo) e a caixa real delas."""
    x, partes = 0.0, []
    caixa = [1e9, 1e9, -1e9, -1e9]
    for ch in texto:
        g = gs[cmap[ord(ch)]]
        t = (1, 0, 0, -1, x, 0)
        pen = SVGPathPen(gs)
        g.draw(TransformPen(pen, t))
        partes.append(pen.getCommands())
        bp = BoundsPen(gs)
        g.draw(TransformPen(bp, t))
        if bp.bounds:
            a, b, c, d = bp.bounds
            caixa = [min(caixa[0], a), min(caixa[1], b), max(caixa[2], c), max(caixa[3], d)]
        x += g.width + ICONE["espaco_entre_letras"] * upm
    return " ".join(partes), caixa


def svg(arredondado: bool, tam: int = 512) -> str:
    d, (x0, y0, x1, y1) = letras(ICONE["texto"])
    esc = tam * ICONE["largura_das_letras"] / (x1 - x0)
    tx = tam / 2 - (x0 + (x1 - x0) / 2) * esc
    ty = tam / 2 - (y0 + (y1 - y0) / 2) * esc - tam * 0.01  # centro ótico: 1% acima
    r = tam * ICONE["canto"] if arredondado else 0
    c = ICONE["contorno"]
    contorno = (
        f'<rect x="{tam*c["espessura"]/2:.2f}" y="{tam*c["espessura"]/2:.2f}" width="{tam*(1-c["espessura"]):.2f}" '
        f'height="{tam*(1-c["espessura"]):.2f}" rx="{r:.2f}" fill="none" stroke="{c["cor"]}" '
        f'stroke-opacity="{c["opacidade"]}" stroke-width="{tam*c["espessura"]:.2f}"/>'
        if arredondado
        else ""
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {tam} {tam}">'
        f'<rect width="{tam}" height="{tam}" rx="{r:.2f}" fill="{ICONE["fundo"]}"/>{contorno}'
        f'<path transform="translate({tx:.2f} {ty:.2f}) scale({esc:.5f})" fill="{ICONE["cor"]}" d="{d}"/></svg>\n'
    )


open(os.path.join(AQUI, "icone.svg"), "w").write(svg(True))
open(os.path.join(AQUI, "icone-apple.svg"), "w").write(svg(False))
print("ok docs/icone/icone.svg e docs/icone/icone-apple.svg")
