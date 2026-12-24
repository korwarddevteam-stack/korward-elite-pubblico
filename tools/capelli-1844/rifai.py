#!/usr/bin/env python3
"""[giro 1844 PO-2071] Tempie e basette nelle quattro trame della testa. Nel modello i capelli sopra l'orecchio e la basetta sono rasati (zona grigia nella trama originale): la
ricolorazione li prendeva per pelle, e da vicino restava una chiazza chiara dal bordo strappato, senza basetta. Qui ogni punto della trama si porta sulla sua posizione 3D (corpo lod0)
e la zona fra attaccatura, basetta e orecchio, disegnata di profilo e uguale sui due lati, diventa capello corto nella tinta della variante, con un bordo netto di 1,2 mm.
Si applica UNA volta, dopo capelli-1798 (marca «giro1844» nel PNG). Uso: python3 tools/capelli-1844/rifai.py <asset di partenza> [<cartella di uscita>]"""
import io, json, os, struct, sys
import numpy as np
from PIL import Image
from PIL.PngImagePlugin import PngInfo
from scipy import ndimage as N
A = sys.argv[1] + '/assets/'; B = (sys.argv[2] if len(sys.argv) > 2 else sys.argv[1]) + '/assets/'; NOMI = ('black', 'blond', 'brown', 'auburn'); S = 2048
sorg = {k: Image.open(A + f'hair-colors/source-textures/HEAD_hair_{k}.png') for k in NOMI}
if all(i.info.get('giro1844') == '1' for i in sorg.values()): print('gia fatto'); sys.exit(0)
assert all(i.info.get('giro1798') == '1' for i in sorg.values()), 'prima capelli-1798'
d = open(A + 'cgtrader-review-lod0-kit-adapter.glb', 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); b = d[28 + n:]
v = j['bufferViews'][[i for i in j['images'] if i['name'] == 'HEAD'][0]['bufferView']]; o0 = v.get('byteOffset', 0)
O = np.asarray(Image.open(io.BytesIO(b[o0:o0 + v['byteLength']])).convert('RGB')).astype(float); L = O.mean(-1)
def acc(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype({5126: '<f4', 5123: '<u2', 5125: '<u4'}[a['componentType']]); c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]
    o = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride') or c * t.itemsize
    return np.ndarray((a['count'], c), t, b, o, (st, t.itemsize)).astype(float)
p = [p for nd in j['nodes'] if 'mesh' in nd for p in j['meshes'][nd['mesh']]['primitives'] if j['materials'][p['material']]['name'] == 'Material.002'][0]
P, U, F = acc(p['attributes']['POSITION']), acc(p['attributes']['TEXCOORD_0']), acc(p['indices']).astype(int).reshape(-1, 3)
Q = np.full((S, S, 3), np.nan)
for f in F:  # posizione a riposo di ogni punto della trama, coi bordi delle isole un poco allargati
    u = U[f] * S - .5; x0, y0 = np.maximum(np.floor(u.min(0)).astype(int) - 2, 0); x1, y1 = np.minimum(np.ceil(u.max(0)).astype(int) + 2, S - 1)
    if x1 < x0 or y1 < y0: continue
    X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); e, g = u[1] - u[0], u[2] - u[0]; D = e[0] * g[1] - g[0] * e[1]
    if abs(D) < 1e-9: continue
    s = ((X - u[0, 0]) * g[1] - g[0] * (Y - u[0, 1])) / D; t = (e[0] * (Y - u[0, 1]) - (X - u[0, 0]) * e[1]) / D; m = 1e-6 + 1.5 * np.abs(np.array([e, g])).max() / abs(D)
    k = (s >= -m) & (t >= -m) & (s + t <= 1 + m) & (np.isnan(Q[y0:y1 + 1, x0:x1 + 1, 0]) | ((s >= 0) & (t >= 0) & (s + t <= 1)))
    Q[Y[k], X[k]] = P[f[0]] + s[k][:, None] * (P[f[1]] - P[f[0]]) + t[k][:, None] * (P[f[2]] - P[f[0]])
# profilo (z avanti, y in alto, metri): attaccatura alla tempia, basetta, giro dell'orecchio, nuca
C = np.array([(.0560, 1.700), (.0550, 1.676), (.0500, 1.664), (.0420, 1.650), (.0345, 1.636), (.0315, 1.6185), (.0115, 1.617), (.0085, 1.632), (-.0040, 1.6435), (-.0190, 1.6475), (-.0340, 1.6405), (-.0400, 1.622), (-.0370, 1.600), (-.0300, 1.590), (-.0360, 1.580), (-.0700, 1.578), (-.0800, 1.640), (-.0600, 1.700)])
def dist(z, y):  # distanza con segno dal contorno, > 0 dentro
    dm = np.full(z.shape, 9.); den = np.zeros(z.shape, bool)
    for a, c in zip(C, np.roll(C, -1, 0)):
        w = c - a; h = np.clip(((z - a[0]) * w[0] + (y - a[1]) * w[1]) / (w @ w), 0, 1); dm = np.minimum(dm, np.hypot(z - a[0] - h * w[0], y - a[1] - h * w[1]))
        den ^= ((a[1] > y) != (c[1] > y)) & (z < (c[0] - a[0]) * (y - a[1]) / (c[1] - a[1] + 1e-12) + a[0])
    return np.where(den, dm, -dm)
z, y, x = Q[..., 2], Q[..., 1], np.abs(Q[..., 0]); ok = np.isfinite(z) & (x > .035)
r = N.gaussian_filter(np.random.default_rng(1844).standard_normal((S, S)), 2.2); r = r / r.std() * .0004  # il bordo di un capello corto, non una riga di pennarello
w = np.zeros((S, S)); D = np.full((S, S), -9.); D[ok] = dist(z[ok], y[ok]) + r[ok]; w = np.clip(.5 + D / .0012, 0, 1)
# la maschera del gioco (256 punti) non tinge la pelle a meno di 2,5 mm dai capelli: sulle carnagioni scure restava un orlo chiaro. Li' la pelle si scurisce, come capelli rasati
orlo = np.clip((.0052 + D) / .0026, 0, 1) * (x < .079)
w[x > .079] = 0  # l'orecchio sporge
kb, kc = (np.asarray(sorg[k].convert('RGB')).astype(float) for k in ('black', 'blond')); capelli = N.binary_opening(np.abs(kb - kc).max(-1) > 30, iterations=2)

buoni = N.binary_erosion(capelli, iterations=6) & (L > 12); G = lambda a: N.gaussian_filter(a, 34, truncate=5)  # luminosita' dei capelli attorno, continuata nella zona nuova
lum = np.clip((G(np.where(buoni, L, 0.)) + 78 * 1e-3) / (G(buoni.astype(float)) + 1e-3), 40, 84); fine = np.clip(L - N.gaussian_filter(L, 6), -14, 14)
dentro = N.binary_erosion(capelli, iterations=3); nuovo = w * ~dentro
# i capelli gia' tinti attorno, che sfumavano nell'arancio, scendono alla stessa luminosita': niente gradino fra vecchio e nuovo
giu = N.gaussian_filter(((np.nan_to_num(D, nan=-9.) > -.012) & capelli).astype(float), 5) * dentro * np.clip((L - lum - 2) / 14, 0, 1)
print('luminosita\' media', round(float(lum[nuovo > .5].mean()), 1), '· punti ricolorati', int((nuovo > .5).sum()))
for k in NOMI:
    a = np.asarray(sorg[k].convert('RGBA')); c = a[..., :3].astype(float); s = capelli & (L > 12) & (L < 92)
    T = np.stack([np.polyval(np.polyfit(L[s], c[..., i][s], 1), lum + fine) for i in range(3)], -1); q = nuovo[..., None]
    c = c * (1 - (.40 * orlo * ~capelli)[..., None])
    V = np.stack([np.polyval(np.polyfit(L[s], c[..., i][s], 1), lum + 4 + .35 * fine) for i in range(3)], -1); c = c + (V - c) * giu[..., None]
    out = np.exp(np.log(c + 1) * (1 - q) + np.log(np.maximum(T, 0) + 1) * q) - 1
    im = Image.fromarray(np.dstack([np.clip(np.rint(out), 0, 255), a[..., 3]]).astype('uint8'), 'RGBA'); t = PngInfo()
    for g in ('giro1796', 'giro1798', 'giro1844'): t.add_text(g, '1')
    for q2 in ('source-textures', 'webp'): os.makedirs(B + 'hair-colors/' + q2, exist_ok=True)
    im.save(B + f'hair-colors/source-textures/HEAD_hair_{k}.png', pnginfo=t); im.save(B + f'hair-colors/webp/HEAD_hair_{k}.webp', quality=90, method=6, alpha_quality=100, exact=True); print(k, 'fatto')
