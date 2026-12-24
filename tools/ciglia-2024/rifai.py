#!/usr/bin/env python3
"""[giro 2024 PO-2251] Palpebra di sotto senza la frangia rossastra. Nelle quattro trame della testa le ciglia di sotto sono righe scure e rosse larghe un punto, dipinte sulla
palpebra: da vicino, coi corpi leggeri, si leggevano come una frangia di graffi sotto l'occhio. La palpebra (due poligoni, uno per occhio) si richiude col colore della
pelle fra una riga e l'altra; resta un quarto delle ciglia. Iride, bianco, palpebra di sopra e tutto il resto della trama non cambiano di un punto nel PNG.
Lavora nella cartella degli asset privati (PNG di partita e webp). Una volta sola: un segno nel PNG evita la seconda passata.
Uso: python3 tools/ciglia-2024/rifai.py ../korward-elite-asset"""
import sys
import numpy as np
from scipy import ndimage as N
from PIL import Image, ImageDraw
from PIL.PngImagePlugin import PngInfo
B = sys.argv[1] + '/assets/hair-colors/'; S = 2048; RESTA = .25
# contorni letti su un ritaglio ingrandito 3,255 volte, con l'angolo in (1520,6 1183,5) e (1183,5 1458,6)
P1 = [(232, 92), (212, 130), (198, 165), (186, 205), (178, 245), (172, 285), (150, 300), (135, 260), (140, 200), (160, 150), (195, 100)]
P2 = [(285, 105), (250, 140), (215, 160), (188, 182), (160, 212), (130, 238), (112, 245), (110, 210), (150, 165), (200, 130), (250, 105)]
m = Image.new('L', (S, S), 0); g = ImageDraw.Draw(m)
for P, (ox, oy) in ((P1, (1520.6, 1183.5)), (P2, (1183.5, 1458.6))): g.polygon([(ox + x / 3.255, oy + y / 3.255) for x, y in P], fill=255)
M = np.asarray(m) > 0; W = np.clip(N.distance_transform_edt(M) / 2.5, 0, 1); W[~M] = 0
for k in ('brown', 'black', 'blond', 'auburn'):
    p = B + f'source-textures/HEAD_hair_{k}.png'; im = Image.open(p); segni = {x: y for x, y in im.info.items() if str(x).startswith('giro')}
    if segni.get('giro2024') == '1': print(k, 'gia\' fatto'); continue
    a = np.asarray(im.convert('RGBA')).astype(float); c = a[..., :3]; y0, y1, x0, x1 = 1180, 1600, 1180, 1660; Z = c[y0:y1, x0:x1]; w = W[y0:y1, x0:x1]
    L = Z.mean(-1); chiaro = N.gaussian_filter(N.grey_closing(L, footprint=np.hypot(*np.mgrid[-4:5, -4:5]) <= 4.2), 1.2)
    pelle = np.clip((L - (chiaro - 12)) / 8, 0, 1) * (w > 0) + 1e-4  # la pelle fra una riga e l'altra
    F = np.stack([N.gaussian_filter(Z[..., i] * pelle, 2.6) / N.gaussian_filter(pelle, 2.6) for i in range(3)], -1)
    c[y0:y1, x0:x1] = Z + (F - Z) * (w * (1 - RESTA))[..., None]
    out = Image.fromarray(np.dstack([np.clip(np.rint(c), 0, 255), a[..., 3]]).astype('uint8'), 'RGBA'); t = PngInfo()
    for q, v in {**segni, 'giro2024': '1'}.items(): t.add_text(q, str(v))
    out.save(p, pnginfo=t); out.save(B + f'webp/HEAD_hair_{k}.webp', quality=90, method=6, alpha_quality=100, exact=True); print(k, 'punti cambiati', int((w > 0).sum()))
