#!/usr/bin/env python3
"""[giro 2693 · PO-2920] TAMBURI, BATTIMANI E CORI DELLA CURVA, generati da noi: nessun campione di terzi, seme fisso.
Uso: python3 tools/audio-2693/genera.py  (numpy, scipy, ffmpeg). Scrive assets/audio/sfx/tifo/*.{ogg,mp3} e le righe «altri» di LICENZE.json.
 - tamburo: pelle a cinque modi con caduta d'intonazione, corpo a 120-190 Hz e colpo di mazza (l'altoparlante di un telefono non rende i 60 Hz);
 - battimani: molte mani sfasate di pochi centesimi;
 - cori: 70 gole (12 per gli ospiti) con altezza, tempo e vibrato propri, formanti di vocale, fiato, riverbero di uno stadio. Vocali senza parole e
   melodie scritte per il gioco: nessun coro vero. Il tempo e' quello del gioco (BPM), una frase = due battute."""
import json, os, subprocess, sys
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
SR = 48000; BPM = 116; Q = 60 / BPM; FRASE = 8 * Q
QUI = os.path.dirname(os.path.abspath(__file__)); RAD = os.path.join(QUI, '..', '..'); OUT = os.path.join(RAD, 'assets', 'audio')
R = np.random.default_rng(2693)
def bp(x, lo, hi, n=2): return sosfilt(butter(n, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, n=2): return sosfilt(butter(n, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, n=2): return sosfilt(butter(n, f, 'high', fs=SR, output='sos'), x)
def ir(sec, t60, buio, sm):
    """risposta di uno stadio: qualche ritorno dalla tribuna di fronte e una coda scura; due canali scorrelati"""
    r = np.random.default_rng(sm); n = int(sec * SR); t = np.arange(n) / SR; o = []
    for c in range(2):
        x = r.standard_normal(n) * 10 ** (-3 * t / t60) * np.minimum(1, t / 0.03); x = lp(x, buio); x /= np.sqrt(np.sum(x * x))
        for d in np.sort(r.uniform(0.02, 0.24, 6)): x[int(d * SR)] += 0.35 * np.exp(-d * 5) * r.choice([-1, 1])
        o.append(x)
    return o
SALA = ir(1.5, 1.5, 3200, 1); CORTA = ir(0.7, 0.6, 3800, 2)
def bagna(x, I, k):
    x = x if x.ndim == 2 else np.stack([x, x]); return np.stack([np.pad(x[c], (0, len(I[c]) - 1)) + k * fftconvolve(x[c], I[c]) for c in range(2)])
def tamburo(f0, sec, forza, sm):
    r = np.random.default_rng(sm); n = int(sec * SR); t = np.arange(n) / SR; x = np.zeros(n); cad = 1 + 0.55 * np.exp(-t / 0.022)
    for m, a, d in [(1, 1, .20), (1.59, .85, .14), (2.14, .60, .10), (2.65, .42, .075), (3.5, .25, .05)]:
        x += a * np.sin(2 * np.pi * np.cumsum(f0 * m * cad) / SR + r.uniform(0, 0.4)) * np.exp(-t / d)
    colpo = bp(r.standard_normal(n), 500, 3600) * np.exp(-t / 0.007) * 1.6 + bp(r.standard_normal(n), 160, 700) * np.exp(-t / 0.035) * 1.1
    return np.tanh((x + colpo * forza) * 1.5) * np.minimum(1, t / 0.0006)
def gruppo(f0, quanti, sm):
    """un colpo della curva: piu' tamburi insieme, qualche millesimo di scarto"""
    r = np.random.default_rng(sm); n = int(1.1 * SR); x = np.zeros((2, n))
    for i in range(quanti):
        d = tamburo(f0 * r.uniform(.94, 1.07), .7, r.uniform(.8, 1.2), sm * 31 + i); o = 0 if i == 0 else int(r.uniform(0, .009) * SR); p = r.uniform(.25, .75)
        for c, g in ((0, np.cos(p * np.pi / 2)), (1, np.sin(p * np.pi / 2))): x[c, o:o + len(d)] += d * g * (1 if i == 0 else .7)
    return bagna(x, CORTA, .30)
def rullo(sm):
    """il tamburo piccolo, secco e acuto, che riempie i tempi deboli"""
    r = np.random.default_rng(sm); n = int(.35 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(215 * (1 + .3 * np.exp(-t / .012))) / SR) * np.exp(-t / .05) + .5 * np.sin(2 * np.pi * 342 * t) * np.exp(-t / .035)
    x += bp(r.standard_normal(n), 1200, 5200) * np.exp(-t / .045) * .9; return bagna(np.tanh(x * 1.4) * np.minimum(1, t / .0005), CORTA, .25)
def mani(quante, sm, scarto=.017):
    r = np.random.default_rng(sm); n = int(.42 * SR); x = np.zeros((2, n)); t = np.arange(int(.05 * SR)) / SR
    for i in range(quante):
        f = r.uniform(700, 1900); c = bp(r.standard_normal(len(t)), f * .7, f * 1.6, 1) * np.exp(-t / r.uniform(.004, .011)); o = int(np.clip(.05 + r.normal(0, scarto), 0, .2) * SR); p = r.uniform(0, 1); g = r.uniform(.35, 1)
        x[0, o:o + len(c)] += c * g * np.cos(p * np.pi / 2); x[1, o:o + len(c)] += c * g * np.sin(p * np.pi / 2)
    return bagna(x, CORTA, .35)  # il centro del battito e' a 50 ms: il gioco anticipa di MANI_ANT
VOC = {'o': [(480, 1, 90), (850, .55, 110), (2500, .10, 220)], 'e': [(520, 1, 100), (1750, .45, 160), (2500, .22, 220)], 'a': [(760, 1, 120), (1200, .65, 140), (2600, .14, 240)]}
def nota(voci, midi, v, t0, dur, n, sm, urlo=0.):
    """una nota cantata da una folla: seghe a banda limitata per gola, formanti in comune per gruppi di gole, fiato"""
    r = np.random.default_rng(sm); out = np.zeros((2, n)); G = 8; per = max(1, voci // G)
    for g in range(min(G, voci)):
        src = np.zeros(int((dur + .30) * SR)); T = np.arange(len(src)) / SR
        for _ in range(per):
            ott = r.choice([-12, 0, 0, 0, 12], p=[.22, .26, .26, .20, .06]); st = r.normal(0, .28 + .5 * urlo); f = 440 * 2 ** ((midi + ott + st - 69) / 12)
            at = max(0, r.normal(.030, .028)); du = dur * r.uniform(.86, 1.04); gl = -1.2 * np.exp(-np.maximum(0, T - at) / .045) + (-(1.5 + urlo * 2) * np.maximum(0, T - at - du * .8) / max(.05, dur))
            vib = .16 * np.sin(2 * np.pi * r.uniform(4.2, 6) * T + r.uniform(0, 6)) + .10 * np.sin(2 * np.pi * r.uniform(.7, 1.6) * T + r.uniform(0, 6)); ph = 2 * np.pi * np.cumsum(f * 2 ** ((gl + vib) / 12)) / SR + r.uniform(0, 6)
            s = np.zeros_like(src); K = int(min(22, 5200 / f))
            for k in range(1, K + 1): s += np.sin(k * ph) / k ** .92
            inv = np.clip((T - at) / r.uniform(.03, .07), 0, 1) * np.clip((at + du - T) / r.uniform(.05, .13), 0, 1); src += s * inv * r.uniform(.5, 1)
        env = np.convolve(np.abs(src), np.ones(960) / 960, 'same'); src += r.standard_normal(len(src)) * env * (.55 + .5 * urlo)
        y = sum(a * bp(src, max(80, f * r.uniform(.94, 1.06) - b), f * r.uniform(.96, 1.04) + b, 1) for f, a, b in VOC[v]) + .05 * src
        p = (g + .5) / G; o = int(t0 * SR); m = min(len(y), n - o)
        out[0, o:o + m] += y[:m] * np.cos(p * np.pi / 2); out[1, o:o + m] += y[:m] * np.sin(p * np.pi / 2)
    return out
# melodie nostre: (quarti dall'inizio, durata in quarti, nota midi, vocale)
CORI = {'coro-1': [(0, .9, 57, 'o'), (1, .45, 57, 'o'), (1.5, .45, 60, 'o'), (2, .9, 62, 'o'), (3, .9, 60, 'o'), (4, .9, 57, 'o'), (5, .9, 55, 'o'), (6, 1.8, 57, 'o')],
        'coro-2': [(0, 1.4, 62, 'o'), (1.5, .45, 60, 'o'), (2, .9, 57, 'e'), (3, .9, 57, 'e'), (4, 1.4, 60, 'o'), (5.5, .45, 59, 'o'), (6, .9, 55, 'e'), (7, .9, 55, 'e')],
        'coro-3': [(0, .45, 57, 'e'), (.5, .45, 57, 'e'), (1, .9, 64, 'o'), (2, .45, 62, 'e'), (2.5, .45, 60, 'e'), (3, .9, 62, 'o'), (4, .45, 57, 'e'), (4.5, .45, 57, 'e'), (5, .9, 60, 'o'), (6, 1.7, 57, 'o')]}
def coro(mel, voci, sm):
    n = int((FRASE + .4) * SR); x = np.zeros((2, n))
    for i, (q, d, m, v) in enumerate(mel): x += nota(voci, m, v, q * Q, d * Q, n, sm * 101 + i)
    return bagna(x, SALA, .55)
def grido(voci, sm):  # «eh!» secco sul battere
    n = int(.7 * SR); return bagna(nota(voci, 59, 'e', 0, .26, n, sm, urlo=1), SALA, .45)
FILE = [('tamburo-1', lambda: gruppo(74, 3, 11), 1.0), ('tamburo-2', lambda: gruppo(70, 3, 12), 1.0), ('tamburo-solo', lambda: gruppo(82, 1, 13), .9), ('rullo-1', lambda: rullo(14), .5),
        ('mani-1', lambda: mani(110, 15), .45), ('mani-2', lambda: mani(90, 16), .45), ('mani-poche', lambda: mani(14, 17, .013), .45),
        ('coro-1', lambda: coro(CORI['coro-1'], 72, 21), None), ('coro-2', lambda: coro(CORI['coro-2'], 72, 22), None), ('coro-3', lambda: coro(CORI['coro-3'], 72, 23), None),
        ('coro-ospiti', lambda: coro(CORI['coro-3'], 16, 24), None), ('grido-1', lambda: grido(72, 25), .8)]
def lufs(x):
    p = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.T.astype('<f4').tobytes(), capture_output=True).stderr.decode()
    return float(p.rsplit('I:', 1)[1].split()[0])
def scrivi(elenco, cartella, prefisso, giro):
    """scrive ogg+mp3 e le righe di licenza: None = sostenuto (-18 LUFS), altrimenti impatto (picco -3 dBFS)"""
    dest = os.path.join(OUT, 'sfx', cartella); os.makedirs(dest, exist_ok=True); reg = json.load(open(os.path.join(OUT, 'LICENZE.json'), encoding='utf8')); me = 'tools/audio-2693/' + os.path.basename(sys.argv[0])
    for nome, fa, forza in elenco:
        x = hp(fa(), 45); pk = np.max(np.abs(x))
        if forza is not None: x *= 10 ** (-3 / 20) / pk
        else:
            x *= 10 ** ((-18 - lufs(x / pk)) / 20) / pk; pk = np.max(np.abs(x)); x *= min(1, 10 ** (-1.5 / 20) / pk)
        e = np.max(np.abs(x), 0); ultimo = len(e) - np.argmax(e[::-1] > 10 ** (-50 / 20)); x = x[:, :ultimo]; f = min(x.shape[1], int(.04 * SR)); x[:, -f:] *= np.linspace(1, 0, f)
        mono = cartella == 'campo' or nome.startswith(('rullo', 'tamburo-solo', 'mani-poche')); raw = (x.mean(0) if mono else x.T).astype('<f4').tobytes(); byte = {}
        for est, cod in (('ogg', ['-c:a', 'libopus', '-b:a', '40k' if mono else '64k']), ('mp3', ['-c:a', 'libmp3lame', '-b:a', '64k' if mono else '96k'])):
            p = os.path.join(dest, f'{nome}.{est}'); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1' if mono else '2', '-i', '-', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', *cod, p], input=raw, check=True); byte[est] = os.path.getsize(p)
        for est in byte: reg['altri'][f'sfx/{cartella}/{nome}.{est}'] = {'evento': prefisso + nome, 'licenza': f'nessuna di terzi: generato da noi ({me}, giro {giro}, seme fisso)', 'cc0': True, 'generatore': me, 'durata_s': round(x.shape[1] / SR, 3), 'canali': 1 if mono else 2, 'byte': byte}
        print(nome, round(x.shape[1] / SR, 2), 's', byte, 'picco', round(20 * np.log10(np.max(np.abs(x))), 1), flush=True)
    json.dump(reg, open(os.path.join(OUT, 'LICENZE.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
if __name__ == '__main__': scrivi(FILE, 'tifo', 'tifo.', 2693)
