#!/usr/bin/env python3
"""[giro 3520] TAMBURI DI BATTAGLIA E SUONI DEL PREMIO, generati da noi: nessun campione di terzi, seme fisso.
Uso: python3 tools/audio-3520/genera.py  (numpy, scipy, ffmpeg). Scrive assets/audio/sfx/premio/*, music/temi/2696-riscossa e le righe «altri» di LICENZE.json.
Il MOTIVO e' uno solo, sol-do-re-sol (quinta, tonica, seconda, quinta: nessuna terza minore, quindi mai triste). Ogni giocata riuscita di fila ne suona
una nota in piu', il gol lo suona intero con gli ottoni, il traguardo con le campane, il brano della riscossa lo porta sui tamburi."""
import json, os, subprocess
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
SR = 48000; MOTIVO = [67, 72, 74, 79]
def filt(x, tipo, f, n=2): return sosfilt(butter(n, f, tipo, fs=SR, output='sos'), x)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def sala(sec, t60, buio, sm):
    r = np.random.default_rng(sm); n = int(sec * SR); t = np.arange(n) / SR; o = []
    for c in range(2): x = filt(r.standard_normal(n) * 10 ** (-3 * t / t60) * np.minimum(1, t / .012), 'low', buio); o.append(x / np.sqrt((x * x).sum()))
    return o
GRANDE = sala(1.9, 1.7, 5200, 1); PICCOLA = sala(.6, .5, 6500, 2)
def bagna(x, I, k): return np.stack([np.pad(x[c], (0, len(I[c]) - 1)) + k * fftconvolve(x[c], I[c]) for c in range(2)])
def pan(x, p): return np.stack([x * np.cos(p * np.pi / 2), x * np.sin(p * np.pi / 2)])
def metti(B, x, t, g=1.):
    i = int(t * SR); n = min(x.shape[1], B.shape[1] - i)
    if n > 0: B[:, i:i + n] += x[:, :n] * g
def taiko(f0, sm, forza=1., sec=.8):
    """pelle grande: cinque modi, caduta d'intonazione, colpo di legno; saturato, cosi' si sente anche dove i bassi non arrivano"""
    r = np.random.default_rng(sm); n = int(sec * SR); t = np.arange(n) / SR; x = np.zeros(n); cad = 1 + .7 * np.exp(-t / .020)
    for m, a, d in [(1, 1.1, .26), (1.59, .8, .16), (2.14, .55, .11), (2.65, .4, .08), (3.5, .28, .05)]: x += a * np.sin(2 * np.pi * np.cumsum(f0 * m * cad) / SR) * np.exp(-t / d)
    x += filt(r.standard_normal(n), 'band', [900, 4200]) * np.exp(-t / .008) * 2.4 * forza + filt(r.standard_normal(n), 'band', [180, 800]) * np.exp(-t / .04) * 1.3
    return np.tanh(x * 1.7 * forza) * np.minimum(1, t / .0005)
def fila(f0, sm, forza=1.):
    B = np.zeros((2, int(1.0 * SR))); r = np.random.default_rng(sm)
    for i in range(4): metti(B, pan(taiko(f0 * r.uniform(.95, 1.06), sm * 9 + i, forza), r.uniform(.2, .8)), 0 if i == 0 else r.uniform(.001, .010), .55)
    return B
def rullante(sm, forza=1.):
    r = np.random.default_rng(sm); n = int(.28 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(205 * (1 + .35 * np.exp(-t / .010))) / SR) * np.exp(-t / .055) + filt(r.standard_normal(n), 'band', [1400, 8500]) * np.exp(-t / .060) * 1.3
    return pan(np.tanh(x * 1.6 * forza) * np.minimum(1, t / .0004), .5 + r.uniform(-.08, .08))
def bacchetta(sm):
    r = np.random.default_rng(sm); n = int(.07 * SR); t = np.arange(n) / SR; return pan(filt(r.standard_normal(n), 'band', [2600, 9000]) * np.exp(-t / .011), r.uniform(.25, .75))
def ottoni(m, dur, sm, apri=3200, voci=5):
    """sezione di ottoni: seghe scordate di pochi centesimi, filtro che si apre nell'attacco, vibrato solo in coda"""
    r = np.random.default_rng(sm); n = int((dur + .25) * SR); t = np.arange(n) / SR; B = np.zeros((2, n))
    for v in range(voci):
        f = hz(m + r.normal(0, .055)) * (1 - .035 * np.exp(-t / .022)) * (1 + .004 * np.sin(2 * np.pi * 5.3 * t + r.uniform(0, 6)) * np.clip((t - .25) / .3, 0, 1)); ph = 2 * np.pi * np.cumsum(f) / SR + r.uniform(0, 6); x = np.zeros(n)
        taglio = 500 + apri * np.minimum(1, t / .045) * (.55 + .45 * np.exp(-t / .22))
        for k in range(1, int(min(28, 11000 / hz(m))) + 1): x += np.sin(k * ph) / k ** .92 / (1 + (k * hz(m) / taglio) ** 4) ** .5
        B += pan(x, .5 + (v - (voci - 1) / 2) * .16) / voci ** .5
    e = np.minimum(1, t / .018) * np.where(t < dur, .72 + .28 * np.exp(-t / .12), .72 * np.exp(-(t - dur) / .07)); return np.tanh(B * e * .9)
def campana(m, sm, sec=1.4, dolce=1.):
    """barra di metallo e legno: fondamentale, due modi alti che muoiono subito, attacco morbido"""
    n = int(sec * SR); t = np.arange(n) / SR; f = hz(m); x = np.sin(2 * np.pi * f * t) * np.exp(-t / .42) + .30 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / .28) + .34 * dolce * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / .07) + .12 * dolce * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / .025)
    return pan(x * np.minimum(1, t / .0015), .5)
def basso(m, dur, sm):
    n = int(dur * SR); t = np.arange(n) / SR; f = hz(m); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in range(1, 22)) + sum(np.sin(2 * np.pi * f * 1.006 * k * t) / k for k in range(1, 22))
    x = filt(np.tanh(x * 1.8), 'low', 1500) * np.minimum(1, t / .003) * np.exp(-t / (dur * .9)) * np.minimum(1, (dur - t) / .012); return pan(x, .5)
def salita(sec, sm):
    r = np.random.default_rng(sm); n = int(sec * SR); t = np.arange(n) / SR; a = filt(r.standard_normal(n), 'band', [500, 2500]); b = filt(r.standard_normal(n), 'band', [2500, 9000]); u = t / sec
    return pan((a * (1 - u) + b * u) * u ** 2.4, .5)
def chiudi(B, picco=.89, spinta=1.):
    B = filt(B, 'high', 32); B = np.tanh(B / np.abs(B).max() * (1.15 + spinta)); return B / np.abs(B).max() * picco

def riuscita(k):
    """la giocata riuscita numero k di fila (1..4): un colpo di pelle e le ultime due note del motivo fin li'"""
    B = np.zeros((2, int(1.5 * SR))); metti(B, pan(taiko(110, 40 + k, .6, .4), .5), 0, .42); q = .085
    for i, j in enumerate(range(max(0, k - 2), k)): metti(B, campana(MOTIVO[j], 1), i * q, .75); metti(B, campana(MOTIVO[j] + 12, 2, .8, .5), i * q, .20)
    if k == 4: metti(B, campana(MOTIVO[3] - 7, 3), q, .4); metti(B, ottoni(67, .28, 4, 2200), q, .22)
    return chiudi(bagna(B, PICCOLA, .16), .8, .2)
def gol():
    B = np.zeros((2, int(3.4 * SR))); metti(B, salita(.34, 5), 0, .9); t0 = .34
    for i, (d, g) in enumerate([(0, 1.1), (.17, .8), (.34, .85), (.51, 1.25)]):
        metti(B, fila(62 if i in (0, 3) else 84, 50 + i, 1.2), t0 + d, g); metti(B, ottoni(MOTIVO[i], .13 if i < 3 else 1.25, 60 + i, 4200), t0 + d, .62); metti(B, ottoni(MOTIVO[i] - 12, .13 if i < 3 else 1.25, 70 + i, 3000), t0 + d, .5)
    for m in (60, 64, 67): metti(B, ottoni(m, 1.2, m, 3000, 3), t0 + .51, .30)
    metti(B, basso(36, 1.2, 1), t0 + .51, .35); return chiudi(bagna(B, GRANDE, .30), .89, .5)
def traguardo():
    B = np.zeros((2, int(3.2 * SR))); q = .11
    for i, m in enumerate(MOTIVO): metti(B, campana(m, i), i * q, .7); metti(B, pan(taiko(96 + 6 * i, 80 + i, .6, .35), .5), i * q, .28)
    for i, m in enumerate([84, 88, 91, 96]): metti(B, campana(m, 9 + i, 1.2, .4), 4 * q + i * .055, .28)
    for m in (60, 64, 67, 72): metti(B, ottoni(m, .95, 90 + m, 2300, 3), 3 * q, .24)
    metti(B, fila(70, 91, .9), 3 * q, .55); return chiudi(bagna(B, GRANDE, .26), .85, .25)
def riscossa(giri=2, bpm=126):
    """sedici battute: tamburi dal primo istante, basso che martella, il motivo agli ottoni. Accordi vuoti (do, sib, fa, do): ne' allegro ne' triste, duro"""
    q = 60 / bpm; s = q / 4; bt = 4 * q; N = 16; B = np.zeros((2, int((N * bt + 2.6) * SR))); r = np.random.default_rng(3520); D = np.zeros_like(B)
    G = [fila(58, 1, 1.3), fila(64, 2, 1.25)]; M = [fila(92, 3, 1.), fila(104, 4, 1.)]; R = [rullante(i, .9 + .1 * i) for i in range(4)]; K = [bacchetta(i) for i in range(6)]
    for b in range(N):
        t = b * bt; pieno = b >= 4; fine = b % 8 == 7
        for p in ([0, 3, 6, 8, 11, 14] if b % 2 == 0 else [0, 3, 6, 8, 10, 12, 14]): metti(D, G[p % 2], t + p * s, 1. if p in (0, 6, 8) else .72)
        for p in range(16):
            if p % 2 == 1 or pieno: metti(D, M[p % 2], t + p * s, (.36 if p % 4 == 2 else .20) * r.uniform(.85, 1.1))
            metti(D, K[r.integers(6)], t + p * s, .20 if p % 4 else .34)
        if pieno:
            for p in (4, 12): metti(D, R[b % 4], t + p * s, 1.)
        if fine:
            for p in range(8, 16): metti(D, R[p % 4], t + p * s, .3 + .09 * (p - 8)); metti(D, M[p % 2], t + p * s, .5)
        rad = [36, 36, 34, 41 - 12][(b // 2) % 4] if b < 14 else 36
        for p in range(16):
            if p % 4 != 1: metti(B, basso(rad + (12 if p in (6, 14) else 0), s * .92, p), t + p * s, .34 if pieno else .22)
        if pieno and b % 2 == 0:
            for m in (0, 7, 12): metti(B, ottoni(rad + 12 + m, q * .42, b * 7 + m, 2600, 3), t, .34); metti(B, ottoni(rad + 12 + m, q * .22, b * 9 + m, 2600, 3), t + 6 * s, .28)
        if b in (8, 10, 12, 14):
            for i, p in enumerate([0, 3, 6, 8]): metti(B, ottoni(MOTIVO[i], s * 2.4 if i < 3 else q * (3.2 if b < 14 else 2.4), 200 + b + i, 3800), t + p * s, .46); metti(B, ottoni(MOTIVO[i] - 12, s * 2.4 if i < 3 else q * 3, 300 + b + i, 2600), t + p * s, .36)
    t = N * bt; metti(D, G[0], t, 1.5); [metti(B, ottoni(m, .9, m, 3600), t, .4) for m in (48, 55, 60, 67, 72)]; metti(B, basso(36, 1., 0), t, .5)
    return chiudi(bagna(D * .8, GRANDE, .22)[:, :B.shape[1]] + bagna(B, GRANDE, .18)[:, :B.shape[1]], .89, .9)
PREMI = {**{f'riuscita-{k}': (lambda k=k: riuscita(k)) for k in (1, 2, 3, 4)}, 'gol': gol, 'traguardo': traguardo}
def ff(*a, x): return subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', *a], input=x.T.astype(np.float32).tobytes(), capture_output=True, check=True).stderr.decode()
def scrivi(nome, x, evento, reg, k, vol=-16):
    I = float([l for l in ff('-af', 'ebur128', '-f', 'null', '-', x=x).splitlines() if l.strip().startswith('I:')][-1].split()[1]); x = x * min(10 ** ((vol - I) / 20), .84 / np.abs(x).max())
    v = np.abs(x).max(0); fine = min(x.shape[1], np.nonzero(v > 10 ** (-50 / 20))[0][-1] + int(.05 * SR)); x = x[:, :fine]; x[:, -int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR)); base = os.path.join(OUT, nome); os.makedirs(os.path.dirname(base), exist_ok=True)
    for e, c in (('ogg', ['-c:a', 'libopus', '-b:a', f'{k}k', '-vbr', 'on', '-serial_offset', '3520']), ('mp3', ['-c:a', 'libmp3lame', '-b:a', f'{k * 3 // 2}k'])): ff(*c, '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', f'{base}.{e}', x=x)
    by = {e: os.path.getsize(f'{base}.{e}') for e in ('ogg', 'mp3')}
    for e in by: reg['altri'][f'{nome}.{e}'] = {'evento': evento, 'licenza': 'nessuna di terzi: generato da noi (tools/audio-3520/genera.py, seme fisso)', 'cc0': True, 'generatore': 'tools/audio-3520/genera.py', 'durata_s': round(x.shape[1] / SR, 3), 'canali': 2, 'byte': by}
    print(nome, round(x.shape[1] / SR, 2), 's', by)
if __name__ == '__main__':
    OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/audio'); p = os.path.join(OUT, 'LICENZE.json'); reg = json.load(open(p, encoding='utf8'))
    for n, f in PREMI.items(): scrivi('sfx/premio/' + n, f(), 'premio.' + n, reg, 56)
    scrivi('music/temi/2696-riscossa', riscossa(), 'tema.riscossa: dopo una sconfitta o una retrocessione (a turno coi tamburi)', reg, 72, -20)
    json.dump(reg, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
