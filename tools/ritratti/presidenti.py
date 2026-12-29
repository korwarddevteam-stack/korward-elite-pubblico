#!/usr/bin/env python3
"""I VOLTI DEI PRESIDENTI (Antonio 29/12 «Il presidente delle squadre non deve avere sempre lo stesso volto, a volte e' un po' cicciottello, a volte e' magro slanciato»).
Prima i presidenti di tutti i club pescavano fra CINQUE ritratti. Qui se ne ricavano altri dai ritratti NOSTRI (generati, nessuna persona vera): piu' anni (fili grigi, solchi,
occhiaie) e viso piu' pieno o piu' asciutto, secondo la corporatura della riga. Deterministico (numpy + PIL, nessuna rete).
Riga: numero nuovo, ritratto di partenza, tipo (c cicciottello, r robusto, n normale, m magro, s slanciato), anni, grigio 0..1, pienezza del viso (+ largo, - stretto).
Il tipo e la statura li legge anche il gioco: PRES_TIPI in src/01 (stessa tabella, la confronta il guardiano presidenti-volti).
Uso: python3 tools/ritratti/presidenti.py [--foglio f.png]   poi: teste-467.py, volti-488.py, teste-470-figurine.py, visi-491.py, visi-493.py, pelle-225.py, indice-volti.mjs"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RIGHE = [
    (1001, 241, 'c', 61, .55, .07), (1002, 143, 's', 58, .45, -.02), (1003, 155, 'r', 52, .25, .05), (1004, 206, 'n', 55, .60, .02),
    (1005, 355, 'c', 54, .35, .08), (1006, 479, 'm', 66, .70, -.03), (1007, 518, 'r', 57, .65, .05), (1008, 320, 's', 52, .55, -.03),
    (1009, 311, 'c', 63, .80, .07), (1010, 183, 'n', 56, .75, .02), (1011, 821, 'r', 59, .60, .04), (1012, 892, 'm', 57, .60, -.03),
    (1013, 78, 'c', 50, .40, .06), (1014, 974, 's', 60, .85, -.02), (1015, 597, 'n', 62, .80, .03), (1016, 225, 'r', 55, .80, .05),
    (1017, 477, 'c', 57, .50, .06), (1018, 812, 'm', 64, .60, -.02), (1019, 922, 'n', 51, .50, .02), (1020, 554, 'c', 60, .75, .10),
    (1021, 766, 's', 57, .75, -.02), (1022, 961, 'r', 65, .85, .06), (1023, 650, 'm', 54, .50, -.03), (1024, 92, 'c', 58, .80, .09),
    (1025, 733, 'n', 49, .30, .02), (1026, 718, 'r', 60, .70, .06), (1027, 445, 's', 55, .55, -.03), (1028, 238, 'c', 66, .60, .08),
    (1029, 58, 'm', 50, .45, -.03), (1030, 512, 'n', 63, .90, .03), (1031, 269, 'c', 48, .30, .08), (1032, 496, 's', 63, .75, -.02),
]


def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def sfoca(m, r): return np.asarray(Image.fromarray(np.uint8(np.clip(m, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255


def prendi(a, X, Y):
    h, w, _ = a.shape; X = np.clip(X, 0, w - 1.001); Y = np.clip(Y, 0, h - 1.001); x0 = X.astype(int); y0 = Y.astype(int); fx = (X - x0)[..., None]; fy = (Y - y0)[..., None]
    return (a[y0, x0] * (1 - fx) + a[y0, x0 + 1] * fx) * (1 - fy) + (a[y0 + 1, x0] * (1 - fx) + a[y0 + 1, x0 + 1] * fx) * fy


def crea(im, p, anni, grigio, pieno, folta):
    a = np.asarray(im.convert('RGB')).astype(np.float32); L = a.shape[0]; k = L / 1000
    cx, ey, my, iod = (p[0] + p[2]) / 2 * k, (p[1] + p[3]) / 2 * k, p[4] * k, (p[2] - p[0]) * k; h = my - ey
    Y, X = np.mgrid[0:L, 0:L].astype(np.float32); u = (X - cx) / iod; v = (Y - ey) / h
    lum = a @ np.array([.299, .587, .114], np.float32)
    g = a[int(ey + .45 * h):int(ey + .6 * h), int(cx - .55 * iod):int(cx - .4 * iod)].reshape(-1, 3); pelle = np.median(g, 0); lp = float(pelle @ np.array([.299, .587, .114]))
    fondo = ss(12, 40, np.abs(a - np.median(a[:8].reshape(-1, 3), 0)).sum(2)); testa = fondo * (1 - ss(1.75, 1.95, v + .10 * (u / .9) ** 2))
    # capelli e barba: piu' scuri della pelle (o piu' saturi, i chiari), fuori da occhi, narici, labbra
    scuro = ss(.40, .60, (lp - lum) / lp); sat = (a.max(2) - a.min(2)) / np.maximum(1, a.max(2)); sp = (pelle.max() - pelle.min()) / pelle.max()
    pelo = np.maximum(scuro, ss(.24, .36, sat - sp) * (lum < .8 * lp) * .8)
    chioma = 1 - ss(-.95, -.62, v)
    lato = ss(.88, 1.0, np.abs(u)) * (1 - ss(-.05, .2, v))
    barba = ss(.60, .72, v) * (1 - np.exp(-((v - 1) / .13) ** 4 - (u / .50) ** 4)) * (1 - (ss(1.62, 1.80, v) if folta else ss(1.22, 1.42, v + .35 * u * u))) * (1. if folta else .4) * (1 - np.exp(-((v - .62) / .12) ** 2 - (u / .30) ** 4))
    ciglia = np.exp(-((v + .36) / .16) ** 4) * (np.abs(u) < .95) * .35
    m = sfoca(np.clip(np.maximum.reduce([chioma, lato, barba, ciglia]), 0, 1) * pelo * testa, 1.2)
    gr = np.clip(grigio * m * (.78 + .5 * ss(.6, .95, np.abs(u))), 0, .95); t = lum / 255; chiaro = np.clip(t ** .50 * 236 + 36, 0, 226); hm = m > .8; tetto = 1.35 * float(np.median(chiaro[hm])) if hm.sum() > 200 else 226; chiaro = np.minimum(chiaro, tetto)
    filo = np.random.default_rng(7).normal(0, 1, (L, L)).astype(np.float32); filo = np.asarray(Image.fromarray(np.uint8(np.clip(filo * 40 + 128, 0, 255))).resize((L, L // 5)).resize((L, L), Image.BILINEAR)).astype(np.float32) / 128 - 1
    chiaro = chiaro * (1 + .45 * filo); gg = np.stack([chiaro * 1.0, chiaro * .985, chiaro * .96], 2)
    a = a * (1 - gr[..., None]) + gg * gr[..., None]
    # gli anni: i solchi che ci sono gia' si leggono di piu', e se ne aggiungono pochi e morbidi
    e = np.clip((anni - 42) / 24, 0, 1); viso = sfoca(testa * (np.abs(u) < 1.0) * (v > -1.15) * (v < 1.75) * (1 - m), 5)
    base = np.asarray(Image.fromarray(np.uint8(np.clip(a, 0, 255))).filter(ImageFilter.GaussianBlur(6))).astype(np.float32); det = (a - base); det = det * (np.abs(det).max(2, keepdims=True) < 46)
    a = a + det * (1.1 * e * viso)[..., None]
    s = np.zeros((L, L), np.float32); riga = lambda d, w: np.exp(-(d / w) ** 2)
    for q, y0 in enumerate((-.74, -.90, -1.05)): s += .55 * riga(v - y0 - .035 * np.cos(u * 3 + q) - .012 * np.sin(u * 9 + 2 * q), .014) * (1 - ss(.42, .72, np.abs(u + .05 * q)))
    au = np.abs(u); s += .95 * riga(au - (.30 + .30 * ss(.55, 1.12, v)), .022 + .012 * v.clip(0, 1)) * ss(.56, .68, v) * (1 - ss(1.0, 1.16, v))
    s += .75 * riga(v - (.25 - .10 * ((au - .5) / .3) ** 2), .028) * (1 - ss(.24, .36, np.abs(au - .5)))
    for q in (-.06, .02, .10): s += .5 * riga(v - q * (1 + 3 * (au - .82)), .012) * ss(.80, .86, au) * (1 - ss(.94, 1.02, au))
    a = a * (1 - (.24 * e * s * viso)[..., None] * np.array([.85, 1.0, 1.05], np.float32))
    # viso pieno o asciutto: le guance si muovono piu' della bocca; sotto il mento la pappagorgia; le spalle restano dove sono
    w = pieno * (.25 * ss(-.7, .1, v) + .75 * ss(0, .95, v)) * (1 - ss(2.0, 2.7, v)); d = np.abs(X - cx); bordo = 1.12 * iod
    sp_ = w * (d * (.35 + .65 * ss(.35, .95, d / iod))) ; sp_ = np.where(d > bordo, sp_ * np.clip(1 - (d - bordo) / (L * .5 - bordo + 1), 0, 1) ** 1.0, sp_)
    b = prendi(a, cx + np.sign(X - cx) * (d - sp_), Y)
    if pieno > .05:
        dm = np.exp(-((v - (1.86 - .16 * (u / .6) ** 2)) / .035) ** 2) * (1 - ss(.35, .75, au)); b = b * (1 - (.16 * dm * (1 - sfoca(m, 2)))[..., None])
    return Image.fromarray(np.uint8(np.clip(b, 0, 255)))


def main():
    PM = os.path.join(R, 'assets/portraits/ai/manifest.json'); man = [m for m in json.load(open(PM)) if int(m['id'][3:]) <= 1000]; M = {int(m['id'][3:]): m for m in man}
    V = json.load(open(os.path.join(R, 'assets/teste470/volti-488.json')))['t']; D = os.path.join(R, 'assets/portraits/ai/presidenti'); os.makedirs(D, exist_ok=True); fogli = []
    for n, da, tipo, anni, gr, pieno in RIGHE:
        o = M[da]; im = crea(Image.open(os.path.join(R, o['file'])), V[str(da)], anni, gr, pieno, 'piena' in o['barba']); f = f'assets/portraits/ai/presidenti/volto-{n}.webp'; im.save(os.path.join(R, f), quality=86, method=6)
        cap = o['capelli'].split(' '); cap = ('brizzolati ' + ' '.join(c for c in cap[1:] if c != 'scuri')) if gr >= .5 else o['capelli']
        man.append({**{k: o[k] for k in ('carnagione', 'barba', 'viso', 'tratto')}, 'id': f'ai-{n}', 'categoria': 'staff', 'eta': anni, 'capelli': cap, 'file': f, 'lotto': 'presidenti', 'daRitratto': da, 'data': '2026-12-29', 'controlli': {'fondaleBianco': True, 'magliaNeutra': True, 'possibiliDoppioni': []}})
        fogli.append((n, tipo, anni, Image.open(os.path.join(R, o['file'])).convert('RGB'), im))
    json.dump(man, open(PM, 'w'), indent=2, ensure_ascii=False); open(PM, 'a').write('\n')
    if '--foglio' in sys.argv:
        S = Image.new('RGB', (8 * 240, 4 * 262), 'white'); d = ImageDraw.Draw(S)
        for i, (n, t, e, o, im) in enumerate(fogli):
            x, y = (i % 8) * 240, (i // 8) * 262; S.paste(im.resize((238, 238)), (x, y)); S.paste(o.resize((70, 70)), (x, y)); d.text((x + 4, y + 242), f'{n} {t} {e}', fill='black')
        S.save(sys.argv[sys.argv.index('--foglio') + 1])


main()
