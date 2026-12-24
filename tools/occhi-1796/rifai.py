#!/usr/bin/env python3
"""[giro 1796 PO-2023] Occhi veri nelle quattro trame della testa. La ricolorazione dei capelli aveva preso anche iridi, palpebre, ciglia e narici
(biondi con gli occhi gialli, rossi con gli occhi rossi). Negli occhi e nelle narici torna la trama originale del modello (dentro il corpo lod0); le
sopracciglia restano del colore dei capelli, mescolate all'originale (bordo sfumato). Tutto il resto della trama non cambia di un pixel.
Lavora nella cartella degli asset privati e riscrive i PNG di partita e i webp (stessi parametri di tools/capelli-233.py). Si puo' ripetere: il risultato e' lo stesso.
Uso: python3 tools/occhi-1796/rifai.py ../korward-elite-asset"""
import io, json, struct, sys
import numpy as np
from PIL import Image
A = sys.argv[1] + '/assets/'
d = open(A + 'cgtrader-review-lod0-kit-adapter.glb', 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); b = d[28 + n:]
v = j['bufferViews'][[i for i in j['images'] if i['name'] == 'HEAD'][0]['bufferView']]; o0 = v.get('byteOffset', 0)
O = np.asarray(Image.open(io.BytesIO(b[o0:o0 + v['byteLength']])).convert('RGBA')).astype(float)[..., :3]
Y, X = np.mgrid[0:2048, 0:2048]; box = lambda x0, y0, x1, y1: (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1)
narici = box(1405, 1270, 1465, 1350) | box(1225, 1315, 1275, 1370)
alto = box(1535, 1170, 1660, 1320); basso = box(1190, 1465, 1330, 1580)
sopr = (alto & (X > np.interp(Y, [1210, 1248, 1277, 1300], [1610, 1610, 1591, 1580]))) | (basso & np.where(Y > 1519, X > 1200 + (1570 - Y) * 70 / 51, X > 1270 + (1519 - Y) * 20 / 29))
occhi = (alto | basso) & ~sopr
MIX = {'brown': .75, 'black': .75, 'blond': .5, 'auburn': .5}  # quanto resta del colore dei capelli nelle sopracciglia
# castani e mori: iride marrone scuro (l'originale e' grigio-azzurra); biondi e rossi tengono l'originale
iride = np.zeros(X.shape)
for cx, cy, rx, ry in ((1585, 1255, 12, 19), (1253, 1517, 19, 17)): iride = np.maximum(iride, np.clip((1.15 - np.hypot((X - cx) / rx, (Y - cy) / ry)) / .3, 0, 1))
L = O.mean(-1); sat = O.max(-1) - O.min(-1); iride *= np.clip((150 - L) / 30, 0, 1) * np.clip((90 - sat) / 30, 0, 1)
SCURI = O + iride[..., None] * (np.stack([L * .88, L * .5, L * .3], -1) - O)
for k, m in MIX.items():
    p = f'{A}hair-colors/source-textures/HEAD_hair_{k}.png'; im = Image.open(p).convert('RGBA'); a = np.asarray(im).astype(float); out = a.copy()
    out[..., :3][occhi | narici] = (SCURI if k in ('brown', 'black') else O)[occhi | narici]
    if im.info.get('giro1796') != '1': out[..., :3][sopr] = a[..., :3][sopr] * m + O[sopr] * (1 - m)
    out = Image.fromarray(np.clip(np.rint(out), 0, 255).astype('uint8'), 'RGBA'); c = np.abs(np.asarray(out).astype(int) - a).max(-1) > 0
    from PIL.PngImagePlugin import PngInfo
    t = PngInfo(); t.add_text('giro1796', '1'); out.save(p, pnginfo=t); q = io.BytesIO(); out.save(q, 'WEBP', quality=90, method=6, alpha_quality=100, exact=True)
    open(f'{A}hair-colors/webp/HEAD_hair_{k}.webp', 'wb').write(q.getvalue()); print(k, 'pixel cambiati', int(c.sum()), 'fuori dai riquadri', int((c & ~(occhi | narici | sopr)).sum()), 'webp', len(q.getvalue()))
