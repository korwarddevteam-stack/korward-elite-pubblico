#!/usr/bin/env python3
"""[giro 2087 PO-2314] Il taglietto scuro sulla nuca. Nelle quattro trame della testa la pelle e i capelli finiscono di netto sul nero vuoto; la cucitura del modello corre proprio
li' (dietro il collo, a meta' nuca) e la trama rimpicciolita mescolava quel nero: da vicino, una riga scura verticale. Per 12 punti oltre il bordo il vuoto prende il colore
del punto disegnato piu' vicino. Nessun punto gia' disegnato (e visibile: qualche bordo era trasparente) cambia nel PNG.
Lavora nella cartella degli asset privati (PNG di partita e webp). Una volta sola: un segno nel PNG evita la seconda passata.
Uso: python3 tools/nuca-2087/rifai.py ../korward-elite-asset"""
import sys
import numpy as np
from scipy import ndimage as N
from PIL import Image
from PIL.PngImagePlugin import PngInfo
B = sys.argv[1] + '/assets/hair-colors/'; LARGO = 12
for k in ('brown', 'black', 'blond', 'auburn'):
    p = B + f'source-textures/HEAD_hair_{k}.png'; im = Image.open(p); segni = {x: y for x, y in im.info.items() if str(x).startswith('giro')}
    if segni.get('giro2087') == '1': print(k, 'gia\' fatto'); continue
    a = np.asarray(im.convert('RGBA')).copy(); nero = (a[..., :3].max(-1) == 0) | (a[..., 3] == 0); l, n = N.label(nero); grandi = np.bincount(l.ravel()) > 100000; grandi[0] = False; vuoto = grandi[l]
    d, (iy, ix) = N.distance_transform_edt(vuoto, return_indices=True); m = vuoto & (d <= LARGO); a[m] = a[iy[m], ix[m]]
    out = Image.fromarray(a, 'RGBA'); t = PngInfo()
    for q, v in {**segni, 'giro2087': '1'}.items(): t.add_text(q, str(v))
    out.save(p, pnginfo=t); out.save(B + f'webp/HEAD_hair_{k}.webp', quality=90, method=6, alpha_quality=100, exact=True); print(k, 'punti riempiti', int(m.sum()))
