#!/usr/bin/env python3
"""[giro 3494 · PO-3721] GLI AMBIENTI: pioggia, tuono, vento, mare, prato, grilli, pullman, aereo, sala stampa. Generati da noi con seme fisso
(la sala parte dalla registrazione CC0 dello stadio gia' nel gioco, resa un brusio di stanza).
Uso: python3 tools/audio-3494/genera.py [nomi]  (numpy, ffmpeg). Scrive assets/audio/sfx/ambiente/*.{ogg,mp3} e le righe «altri» di LICENZE.json.
I cicli sono periodici per costruzione: rumore filtrato nel dominio delle frequenze (il filtro e' circolare) e inviluppi con un numero intero di
periodi. Il file porta 0,25 s in piu' in testa e in coda, presi dal ciclo stesso: il gioco ripete fra 0,25 e 0,25 + P e il ritardo che la
compressione aggiunge in testa non apre un buco nel giunto."""
import json, os, subprocess, sys
import numpy as np
SR = 48000; BORDO = .25
RAD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); OUT = os.path.join(RAD, 'assets', 'audio')


def rumore(r, n, forma):
    """rumore periodico: forma(f) = ampiezza per frequenza"""
    f = np.fft.rfftfreq(n, 1 / SR); s = np.exp(2j * np.pi * r.random(len(f))) * forma(np.maximum(f, 1)); s[0] = 0
    x = np.fft.irfft(s, n); return x / np.sqrt(np.mean(x * x))


def banda(lo, hi, pend=0., n=2):
    return lambda f: (f / 1000.) ** pend / np.sqrt((1 + (lo / f) ** (2 * n)) * (1 + (f / hi) ** (2 * n)))


def onda(r, n, lenti, forte):
    """inviluppo lento e periodico, medio 1"""
    t = np.arange(n) / n; e = sum(np.cos(2 * np.pi * (k * t + r.random())) / np.sqrt(k) for k in lenti); return np.exp(forte * e / np.std(e))


def posa(x, y, o):
    """somma y a partire dal campione o, girando in tondo"""
    np.add.at(x, (o + np.arange(len(y))) % len(x), y)


def stereo(f, sm):
    return np.stack([f(np.random.default_rng(sm)), f(np.random.default_rng(sm + 500))])


def pioggia():
    n = 14 * SR
    def c(r):
        x = rumore(r, n, banda(500, 9000, -.35)) * onda(r, n, (1, 2, 3), .10) + .5 * rumore(r, n, banda(120, 500))
        for _ in range(1500):  # gocce vicine: colpi brevissimi su erba e plastica
            f, d = r.uniform(900, 4200), r.uniform(.0015, .005); t = np.arange(int(.03 * SR)) / SR
            posa(x, np.sin(2 * np.pi * f * t * (1 + 4 * t)) * np.exp(-t / d) * r.exponential(.9), r.integers(n))
        return x
    return stereo(c, 1)


def vento():
    n = 18 * SR
    def c(r):
        g = onda(np.random.default_rng(77), n, (1, 2, 3, 5), .55)
        return rumore(r, n, banda(90, 380, -.3)) * g + .55 * rumore(r, n, banda(350, 1100, -.4)) * g ** 1.8 + .10 * rumore(r, n, banda(1500, 5000)) * g ** 2.4
    return stereo(c, 2)


def mare():
    n = 16 * SR; t = np.arange(n) / SR
    def c(r):
        x = .30 * rumore(r, n, banda(70, 500, -.4))
        for k, (t0, a) in enumerate(((0, 1), (5.6, .75), (10.4, .9))):
            u = (t - t0) % 16; cresce = np.clip(u / 2.2, 0, 1) ** 2 * np.exp(-np.maximum(0, u - 2.2) / 1.5); risacca = np.clip((u - 2) / 1., 0, 1) * np.exp(-np.maximum(0, u - 3) / 1.6)
            x += a * (rumore(r, n, banda(120, 1400, -.3)) * cresce + .32 * rumore(r, n, banda(1500, 7500)) * risacca)
        return x
    return stereo(c, 3)


def prato():
    n = 20 * SR; r0 = np.random.default_rng(4); x = np.stack([.30 * rumore(np.random.default_rng(40 + i), n, banda(150, 900, -.5)) * onda(np.random.default_rng(9), n, (1, 2, 3), .3) for i in range(2)])
    for _ in range(11):  # uccelli lontani: frasi di 2-5 note
        o, p, f0, g = r0.uniform(0, 20), r0.uniform(.15, .85), r0.uniform(2600, 4600), r0.uniform(.12, .40); tipo = r0.integers(3)
        for j in range(r0.integers(2, 6)):
            d = r0.uniform(.06, .16); t = np.arange(int(d * SR)) / SR; u = t / d
            f = f0 * (1 + (.18 * np.sin(np.pi * u) if tipo == 0 else .22 * (1 - u) if tipo == 1 else .05 * np.sin(2 * np.pi * 28 * t))) * r0.uniform(.96, 1.04)
            y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * u) ** 1.5 * g
            for c, q in ((0, np.cos(p * np.pi / 2)), (1, np.sin(p * np.pi / 2))):
                for e, h in ((0, 1), (.09, .22), (.17, .10)): posa(x[c], y * q * h, int((o + j * .17 + e) * SR))
    return x


def grilli():
    n = 10 * SR; t = np.arange(n) / SR; x = np.stack([.10 * rumore(np.random.default_rng(50 + i), n, banda(120, 700, -.4)) for i in range(2)]); r = np.random.default_rng(5)
    for f, p, g, per in ((4180, .2, .28, 1.0), (4460, .75, .20, .8333333), (3900, .5, .13, 1.25)):
        u = (t + r.random()) % per; tr = np.where(u < .36, np.sin(np.pi * np.clip(u / .36, 0, 1)) ** .7 * np.abs(np.sin(2 * np.pi * 27 * u)) ** 1.5, 0); y = np.sin(2 * np.pi * round(f * 10) / 10 * t) * tr * g
        x[0] += y * np.cos(p * np.pi / 2); x[1] += y * np.sin(p * np.pi / 2)
    return x


def motore(giri, strada, sm, n=8 * SR):
    """armoniche del motore (frequenze intere di ciclo: periodiche) e rotolamento della strada"""
    t = np.arange(n) / SR; T = n / SR; r = np.random.default_rng(sm); trem = .5 * np.sin(2 * np.pi * 2 / T * t) + .3 * np.sin(2 * np.pi * 5 / T * t + 1); m = np.zeros(n)
    for k in range(1, 15): m += np.sin(2 * np.pi * round(giri * k * T) / T * t + k * .06 * trem + r.uniform(0, 6)) * (.5 if k % 2 else 1) / k ** .75
    def c(q): return .55 * m / np.std(m) + strada * rumore(q, n, banda(60, 900, -.6)) * onda(q, n, (1, 2, 3), .10)
    return stereo(c, sm)


def aereo():
    n = 10 * SR; t = np.arange(n) / SR
    def c(r): return rumore(r, n, banda(60, 420, -.5)) + .20 * rumore(r, n, banda(700, 5000, -.2)) + .10 * np.sin(2 * np.pi * 118 * t) * (1 + .4 * np.sin(2 * np.pi * .3 * t))
    return stereo(c, 7)


def sala():
    """la registrazione CC0 dello stadio (sfx/crowd/letto-2) resa brusio di stanza: solo la banda delle voci, piu' tracce sovrapposte e sfasate"""
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(OUT, 'sfx/crowd/letto-2.ogg'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    s = np.frombuffer(b, np.float32).astype(float); n = 9 * SR; xf = int(1. * SR); s = s[:n + xf].copy(); u = np.linspace(0, np.pi / 2, xf); s[:xf] = s[:xf] * np.sin(u) + s[n:n + xf] * np.cos(u); s = s[:n]
    f = np.fft.rfftfreq(n, 1 / SR); s = np.fft.irfft(np.fft.rfft(s) * banda(260, 1300, -.2)(np.maximum(f, 1)), n); s /= np.std(s)
    return np.stack([s + .7 * np.roll(s, int(3.1 * SR)), .7 * np.roll(s, int(5.3 * SR)) + np.roll(s, int(1.7 * SR))])


def tuono(sm):
    r = np.random.default_rng(sm); n = int(6.5 * SR); t = np.arange(n) / SR; x = np.zeros((2, n))
    e = sum(a * np.clip((t - o) / .25, 0, 1) ** 1.5 * np.exp(-np.maximum(0, t - o - .25) / d) for o, a, d in zip(np.r_[0, np.sort(r.uniform(.4, 3, 4))], np.r_[1, r.uniform(.3, .8, 4)], r.uniform(.6, 1.3, 5)))
    for c in range(2): x[c] = (rumore(np.random.default_rng(sm * 9 + c), n, banda(45, 160, -.5)) + .45 * rumore(np.random.default_rng(sm * 9 + 2 + c), n, banda(160, 700, -.8)) * e) * e
    return x * np.clip((6.5 - t) / 1.5, 0, 1)


def scatto(sm):
    """una macchina foto: specchio, tendina, ritorno"""
    r = np.random.default_rng(sm); n = int(.22 * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for o, a, lo, hi, d in ((0, .7, 900, 4200, .006), (.032 * r.uniform(.8, 1.2), 1, 1800, 8000, .004), (.085 * r.uniform(.8, 1.3), .6, 700, 3600, .008)):
        x += a * rumore(r, n, banda(lo, hi)) * (t >= o) * np.exp(-np.maximum(0, t - o) / d)
    return np.stack([x, x])


# [giro 3513 · PO-3740] le stanze
def stanza(sm, sec, basso=90, alto=520):
    """aria di una stanza chiusa: ventilazione lontana, senza toni riconoscibili"""
    n = sec * SR; return stereo(lambda r: rumore(r, n, banda(basso, alto, -.7)) * onda(r, n, (1, 2), .06) + .10 * rumore(r, n, banda(900, 3500, -.3)), sm)


def ufficio():
    """la stanza del presidente: aria e un orologio a pendolo discreto (un colpo al secondo, tic e tac diversi)"""
    x = stanza(61, 8); r = np.random.default_rng(61)
    for i in range(8):
        t = np.arange(int(.09 * SR)) / SR; f = 1750 if i % 2 else 2150
        y = (np.sin(2 * np.pi * f * t) * np.exp(-t / .010) + .6 * np.sin(2 * np.pi * f * .43 * t) * np.exp(-t / .018) + .5 * r.normal(size=len(t)) * np.exp(-t / .002)) * .85
        for c, q in ((0, .55), (1, .9)): posa(x[c], y * q, int((i + .2) * SR))
    return x


def infermeria():
    """corridoio di clinica: aria e un segnale lontano ogni due secondi"""
    x = stanza(62, 8, 110, 700)
    for i in range(4):
        t = np.arange(int(.16 * SR)) / SR; y = np.sin(2 * np.pi * 880 * t) * np.sin(np.pi * np.clip(t / .16, 0, 1)) ** .5 * .30
        for d, h in ((0, 1), (.06, .35), (.13, .18)):
            posa(x[0], y * h * .8, int((2 * i + .6 + d) * SR)); posa(x[1], y * h * .5, int((2 * i + .61 + d) * SR))
    return x


def palestra():
    """sala pesi: aria, tapis roulant che gira"""
    x = stanza(63, 9, 80, 900); r = np.random.default_rng(63)
    for i in range(27):
        t = np.arange(int(.14 * SR)) / SR; y = (np.sin(2 * np.pi * (78 if i % 2 else 86) * t) * np.exp(-t / .03) * 1.5 + .5 * r.normal(size=len(t)) * np.exp(-t / .008)) * .8
        posa(x[0], y * .35, int(i / 3 * SR)); posa(x[1], y, int(i / 3 * SR))
    return x


def peso(sm):
    """un disco di ghisa che torna al suo posto: modi inarmonici smorzati e il tonfo del tappeto"""
    r = np.random.default_rng(sm); n = int(.9 * SR); t = np.arange(n) / SR; x = np.zeros(n); f0 = r.uniform(420, 620)
    for o, a in ((0, 1), (r.uniform(.07, .13), .45)):
        u = np.maximum(0, t - o); v = sum(np.sin(2 * np.pi * f0 * k * u + r.uniform(0, 6)) * np.exp(-u / d) * g for k, d, g in ((1, .10, .7), (1.83, .16, .8), (2.71, .12, .6), (4.13, .07, .5), (5.9, .04, .4)))
        x += a * (t >= o) * (v + 1.2 * np.sin(2 * np.pi * 95 * u) * np.exp(-u / .05) + .8 * rumore(r, n, banda(500, 5000)) * np.exp(-u / .006))
    return np.stack([x, x])


def casa():
    """la casa: aria quieta e il giardino oltre la finestra"""
    x = stanza(64, 16, 70, 360); g = prato()[:, :16 * SR].copy(); xf = SR; u = np.linspace(0, np.pi / 2, xf); y = prato()[:, 16 * SR:17 * SR]
    g[:, :xf] = g[:, :xf] * np.sin(u) + y * np.cos(u); f = np.fft.rfftfreq(16 * SR, 1 / SR)
    return .8 * x + 2.2 * np.fft.irfft(np.fft.rfft(g) * banda(200, 2600)(np.maximum(f, 1)), 16 * SR)


def strada():
    """una strada di quartiere: il fondo della citta' e quattro macchine che passano da un lato all'altro"""
    n = 16 * SR; t = np.arange(n) / SR; x = stereo(lambda r: rumore(r, n, banda(50, 420, -.7)) * onda(r, n, (1, 2, 3), .12), 65); r = np.random.default_rng(65)
    for t0, v in ((1.8, 1), (6.1, -1), (9.6, 1), (13.4, -1)):
        u = (t - t0 + 8) % 16 - 8; larg = r.uniform(.8, 1.3); e = 1 / (1 + (u / larg) ** 2) ** 1.2; p = np.clip(.5 + v * u / 4, .08, .92); y = rumore(r, n, banda(160, r.uniform(1100, 1900), -.35)) * e * r.uniform(1.1, 1.7)
        x[0] += y * np.cos(p * np.pi / 2); x[1] += y * np.sin(p * np.pi / 2)
    return x


# nome: (funzione, ciclo?, canali)
ELENCO = {'pioggia': (pioggia, 1, 2), 'vento': (vento, 1, 2), 'mare': (mare, 1, 2), 'prato': (prato, 1, 2), 'grilli': (grilli, 1, 2), 'pullman': (lambda: motore(29, .75, 6), 1, 2), 'aereo': (aereo, 1, 2),
          'sala': (sala, 1, 2), 'tuono-1': (lambda: tuono(11), 0, 2), 'tuono-2': (lambda: tuono(12), 0, 2), 'scatto-1': (lambda: scatto(21), 0, 1), 'scatto-2': (lambda: scatto(22), 0, 1), 'scatto-3': (lambda: scatto(23), 0, 1),
          'ufficio': (ufficio, 1, 2), 'infermeria': (infermeria, 1, 2), 'palestra': (palestra, 1, 2), 'casa': (casa, 1, 2), 'strada': (strada, 1, 2),
          'peso-1': (lambda: peso(71), 0, 1), 'peso-2': (lambda: peso(72), 0, 1), 'peso-3': (lambda: peso(73), 0, 1)}
GIRO3513 = ('ufficio', 'infermeria', 'palestra', 'casa', 'strada', 'peso-1', 'peso-2', 'peso-3')


def ff(*a, x=None): return subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-y', *a], input=None if x is None else x.T.astype(np.float32).tobytes(), capture_output=True, check=True).stderr.decode()


def main():
    p = os.path.join(OUT, 'LICENZE.json'); reg = json.load(open(p, encoding='utf8')); os.makedirs(os.path.join(OUT, 'sfx/ambiente'), exist_ok=True); tot = 0; solo = [a for a in sys.argv[1:] if a in ELENCO]  # nomi da rifare: senza, tutti
    for k, (f, ciclo, ch) in ELENCO.items():
        if solo and k not in solo: continue
        x = f(); per = x.shape[1] / SR
        if ciclo: b = int(BORDO * SR); x = np.concatenate([x[:, -b:], x, x[:, :b]], 1)
        raw = ('-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-')
        if ciclo:
            I = float([l for l in ff(*raw, '-af', 'ebur128', '-f', 'null', '-', x=x * .05).splitlines() if l.strip().startswith('I:')][-1].split()[1]); x = x * .05 * 10 ** ((-22 - I) / 20)
        x = x * min(1 if ciclo else 1e9, 10 ** (-3 / 20) / np.abs(x).max()); nome = f'sfx/ambiente/{k}'; base = os.path.join(OUT, nome)
        for est, cod in (('ogg', ['-c:a', 'libopus', '-b:a', '40k' if ch == 2 else '32k', '-vbr', 'on', '-serial_offset', '3494']), ('mp3', ['-c:a', 'libmp3lame', '-b:a', '64k' if ch == 2 else '48k'])):
            ff(*raw, '-ac', str(ch), *cod, '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', f'{base}.{est}', x=x)
        by = {e: os.path.getsize(f'{base}.{e}') for e in ('ogg', 'mp3')}; tot += sum(by.values())
        riga = {'evento': f'ambiente.{k}', 'licenza': f'nessuna di terzi: generato da noi (tools/audio-3494/genera.py, giro {3513 if k in GIRO3513 else 3494}, seme fisso)' + (', dalla registrazione CC0 sfx/crowd/letto-2 (vedi la sua riga)' if k == 'sala' else ''),
                'cc0': True, 'generatore': 'tools/audio-3494/genera.py', 'durata_s': round(x.shape[1] / SR, 3), 'canali': ch, 'byte': by}
        if ciclo: riga['ciclo_s'] = [BORDO, round(BORDO + per, 3)]
        for e in by: reg['altri'][f'{nome}.{e}'] = riga
        print(f'{k:10s} {per:5.1f}s {by}')
    json.dump(reg, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('totale', tot)


if __name__ == '__main__': main()
