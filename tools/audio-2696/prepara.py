#!/usr/bin/env python3
"""[giro 2696 — PO-2923, Antonio 25/12 «Audio, musica e suoni fighi»] I cinque temi: vigilia, vittoria, sconfitta, scene di vita, presidente.

  python3 -I tools/audio-2696/prepara.py [--cache DIR]

1. scarica ogni sorgente (OpenGameArt, CC0 letta sulla pagina il 2026-12-25) e ne verifica lo sha256;
2. ritaglia il tratto e lo sfuma in testa e in coda: anche i due temi che si ripetono finiscono nel silenzio, quindi il giro non ha giunto;
3. porta a -20 LUFS integrati, picco <= -1,5 dBFS;
4. codifica Opus 64k + MP3 96k in assets/audio/music/temi/ e scrive le righe in assets/audio/LICENZE.json («altri»: fuori dalla precarica).
"""
import hashlib, json, os, subprocess, sys, tempfile, urllib.request, zipfile
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
OUT = os.path.join(ROOT, 'assets/audio')
CACHE = sys.argv[sys.argv.index('--cache') + 1] if '--cache' in sys.argv else os.path.join(tempfile.gettempdir(), 'audio-2696')
SR = 48000
LETTA = '2026-12-25'
OGA = 'https://opengameart.org/'
CC0 = 'CC0 (campo License(s) della pagina OpenGameArt)'
# tratto = (da, a, sfumata in testa, sfumata in coda) in secondi
TEMI = {
  'vigilia': dict(titolo='The Ancient Legend', autore='vitalezzz', pagina='content/the-ancient-legend', file='sites/default/files/the_ancient_legend_2.mp3',
                  sha256='b4c3e932f43483b09f2a14accc46a2bdeb5b7d2f4beafc0ad1644fcf092e7298', tratto=(30, 108, 1.5, 4), loop=True, quando='prepartita di derby, finali e partite pesanti',
                  licenza=CC0 + '. Notice: «Vitalezzz - The Ancient Legend»'),
  'vittoria': dict(titolo='A Legend Will Rise', autore='CodeManu', pagina='content/a-legend-will-rise-orchestral', file='sites/default/files/A%20Legend%20Will%20Rise.mp3',
                  sha256='6c38472a541777c3ac2826e8623f1424a1d2ccc3757e16cafb270b004e64a65b', tratto=(0, 48, 0.02, 5), loop=False, quando='schermata di fine partita dopo una vittoria',
                  licenza=CC0 + ". L'autore: «No attribution required but always appreciated»"),
  'sconfitta': dict(titolo='Sad Orchestral Theme', autore='Gichco (profilo «obscure music»)', pagina='content/sad-orchestral-theme', file='sites/default/files/mess.wav',
                  sha256='ad0b17f5af2b71714731f0cbe6de58c254b1aa354c7998b38245fa146cbebcfe', tratto=(30, 74, 1.5, 5), loop=False, quando='schermata di fine partita dopo una sconfitta',
                  licenza=CC0 + ". L'autore: «Released under Public Domain»"),
  'vita': dict(titolo='At Home - Orchestral', autore='Wolfgang_', pagina='content/at-home-orchestral', file='sites/default/files/cinematic-calm.wav',
                  sha256='2977b4e410edc2d21269406b0d464f3602c4678fbd81d81d6b8b36e30963360f', tratto=(0, 74, 0.3, 2.5), loop=True, quando='autografi, impegni fuori dal campo, infermeria',
                  licenza=CC0),
  'presidente': dict(titolo='Prologue Theme', autore='CleytonKauffman', pagina='content/prologue-theme', file='sites/default/files/Prologue%20Theme.zip', dentro='Prologue Theme.ogg',
                  sha256='2d8d2cb25f61cccb174f887e1b7db97de235d3513c3affc19510764766d411fe', tratto=(3.6, 79, 1.2, 4), loop=True, quando='firma, trattativa e richiami del presidente',
                  licenza=CC0 + '. Notice: «Music by Cleyton Kauffman - https://soundcloud.com/cleytonkauffman/»'),
  # [giro 3496 · PO-3723] le seconde tracce, alternate con le prime
  'vigilia-b': dict(titolo='Cinematic percussion loop', autore='Marwan Antonios', pagina='content/cinematic-percussion-loop', file='sites/default/files/Cinematic%20percussion%20loop%202.wav',
                  sha256='ade4b816c9cfd27993efac89e308f2646e2b0791dcbce521f67cfc3653b25559', tratto=(0, 12, 0.004, 0.004), giri=[(0, 0), (0, 0), (-9, 0), (0, 0)], loop=True, quando='riunione tecnica e prepartita di derby, finali e partite pesanti',
                  licenza=CC0, letta='2026-12-28'),
  # [giro 3497 · PO-3724] Antonio 28/12 sui tamburi: «I primi 9 seconda della musica sono fighissimi» → un secondo brano della stessa famiglia
  'vigilia-c': dict(titolo='Pirates Incoming', autore='Eldritch Grim', pagina='content/pirates-incoming', file='sites/default/files/pirates_incoming_loop.wav',
                  sha256='00d1ec0b442db60ade056fe24a72c18cc0f8deed23301f5ec961029f3eb810f9', tratto=(0, 11.61, 0.004, 0.004), giri=[(0, 0), (0, 0), (-9, 0), (0, 0)], loop=True, quando='prepartita di derby, finali e partite pesanti (a turno coi tamburi)',
                  licenza=CC0, letta='2026-12-28'),
  'vittoria-b': dict(titolo="Hero's Reprise", autore='nene', pagina='content/heros-reprise', file='sites/default/files/hero_reprise.ogg',
                  sha256='d84fdd82d483ac6051973f051afee114d2ecc5dc4fd564bac2c12722eb172f92', tratto=(0, 29.8, 0.02, 3), loop=False, quando='schermata di fine partita dopo una vittoria (a turno)',
                  licenza=CC0, letta='2026-12-28'),
  'sconfitta-b': dict(titolo='A New Start (short solo piano)', autore='Wolfgang_', pagina='content/a-new-start-short-solo-piano', file='sites/default/files/anewstart-short_0.wav',
                  sha256='6cdb3014048a3cb24b0dd6f5b4e11bf75d51dffaa2c1da92a8e4a91de6046997', tratto=(0, 22, 0.02, 1), loop=False, quando='schermata di fine partita dopo una sconfitta (a turno)',
                  licenza=CC0, letta='2026-12-28'),
  'vita-b': dict(titolo='Silver Lining (2025 remix)', autore='Bobjt', pagina='content/silver-lining', file='sites/default/files/silver_lining_2025_loop.mp3',
                  sha256='a02598a7a9da936ac45d7e452f5fe706bee612c9b3ffb2c4622a72fb0c69a51f', tratto=(0, 55, 0.3, 2.5), loop=True, quando='autografi, impegni fuori dal campo, infermeria (a turno)',
                  licenza=CC0, letta='2026-12-28'),
  # [giro 3513 · PO-3740] tre temi per le scene che erano mute
  'tenera': dict(titolo='Happy moments (piano 1.4)', autore='Centurion_of_war', pagina='content/happy-moments', file='sites/default/files/piano1.4_0.ogg',
                  sha256='c8a94e9bc928e6701784c6533a467392f7fee7490c53c65766401a71e5d5b496', tratto=(2, 44, 0.05, 3), loop=True, quando='nozze, nascita, brindisi di Natale',
                  licenza=CC0, letta='2026-12-28'),
  'ricordo': dict(titolo='Piano & Drums, positive melancholy [2:12]', autore='Dizzy Crow', pagina='content/piano-drums-positive-melancholy-212', file='sites/default/files/Valentin.ogg',
                  sha256='07edf39dc2409fb1afc78da821b3e5992940a5903cef4015b1aa8905c9b72c83', tratto=(0, 40, 0.02, 3), loop=True, quando='rientro da un lungo infortunio e addio al pubblico',
                  licenza=CC0, letta='2026-12-28'),
  'sfida': dict(titolo='Epic Trial', autore='Eldritch Grim', pagina='content/epic-trial', file='sites/default/files/epic_trial.mp3',
                  sha256='8bd1c41225dfbe5b555fb4ebc4bd5040bf93a7c25ace22d75e988ce7aaf581b8', tratto=(0, 47, 0.004, 1.5), loop=True, quando='arrivo in un club nuovo, murale, contestazione',
                  licenza=CC0, letta='2026-12-28'),
}


def sh(*a, **k):
    r = subprocess.run(a, capture_output=True, **k)
    if r.returncode: raise SystemExit(f"comando fallito: {' '.join(a[:6])}\n{r.stderr.decode()[-400:]}")
    return r


def sorgente(k, s):
    """il file da decodificare, scaricato una volta sola; lo sha256 e' quello del file audio (dentro lo zip, se c'e')"""
    os.makedirs(CACHE, exist_ok=True); p = os.path.join(CACHE, k + '.' + s.get('dentro', s['file']).rsplit('.', 1)[-1])
    if not os.path.exists(p):
        z = p + '.scarico'
        with urllib.request.urlopen(urllib.request.Request(OGA + s['file'], headers={'User-Agent': 'audio-prep/1.0'}), timeout=180) as r, open(z, 'wb') as f: f.write(r.read())
        if 'dentro' in s:
            with zipfile.ZipFile(z) as a: dati = a.read(s['dentro'])
            open(p, 'wb').write(dati); os.remove(z)
        else: os.rename(z, p)
    h = hashlib.sha256(open(p, 'rb').read()).hexdigest()
    if h != s['sha256']: raise SystemExit(f"HASH DIVERSO per {k}: {h}: la sorgente e' cambiata, rileggere la licenza")
    return p


def lufs(x):
    e = sh('ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-', input=x.astype(np.float32).tobytes()).stderr.decode()
    return float([l for l in e.splitlines() if l.strip().startswith('I:')][-1].split()[1])


def main():
    reg_p = os.path.join(OUT, 'LICENZE.json'); reg = json.load(open(reg_p, encoding='utf8'))
    solo = [a for a in sys.argv[1:] if a in TEMI]  # nomi dei temi da rifare: senza, tutti
    for k, s in TEMI.items():
        if solo and k not in solo: continue
        a, b, fi, fo = s['tratto']
        x = np.frombuffer(sh('ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b - a), '-i', sorgente(k, s), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-').stdout, np.float32).reshape(-1, 2).copy()
        if 'giri' in s:  # [giro 3497] il ciclo ripetuto con un respiro: per ogni giro i dB all'inizio e alla fine (rampa)
            x = np.concatenate([x * (10 ** (np.linspace(u, v, len(x)) / 20))[:, None].astype(np.float32) for u, v in s['giri']])
        ni, no = int(fi * SR), int(fo * SR)
        x[:ni] *= np.sin(np.linspace(0, np.pi / 2, ni))[:, None]; x[-no:] *= np.cos(np.linspace(0, np.pi / 2, no))[:, None]
        x *= 10 ** ((-20 - lufs(x)) / 20); x *= min(1, 10 ** (-1.5 / 20) / np.abs(x).max())
        nome = f'music/temi/2696-{k}'; base = os.path.join(OUT, nome); os.makedirs(os.path.dirname(base), exist_ok=True)
        for est, cod in (('ogg', ['-c:a', 'libopus', '-b:a', '64k', '-vbr', 'on', '-serial_offset', '2696']), ('mp3', ['-c:a', 'libmp3lame', '-b:a', '96k'])):
            sh('ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', *cod, '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', f'{base}.{est}', input=x.tobytes())
        riga = {'evento': f"tema.{k}: {s['quando']}", 'cc0': True, 'titolo': s['titolo'], 'generatore': 'tools/audio-2696/prepara.py', 'formati': ['ogg', 'mp3'],
                'durata_s': round(len(x) / SR, 2), 'canali': 2, 'lufs': round(lufs(x), 1), 'picco_dbfs': round(float(20 * np.log10(np.abs(x).max())), 1), 'loop': s['loop'],
                'byte': {e: os.path.getsize(f'{base}.{e}') for e in ('ogg', 'mp3')},
                'sorgente': {'pagina': OGA + s['pagina'], 'file': OGA + s['file'], 'autore': s['autore'], 'licenza': s['licenza'], 'letta': s.get('letta', LETTA), 'sha256': s['sha256'],
                             'taglio': f'tratto [{a:g}, {b:g}) s, sfumato in testa e in coda' + (f", ripetuto {len(s['giri'])} volte con un crescendo" if 'giri' in s else '')}}
        for e in ('ogg', 'mp3'): reg['altri'][f'{nome}.{e}'] = riga
        print(f"{k:11s} {riga['durata_s']:6.2f}s {riga['lufs']} LUFS picco {riga['picco_dbfs']} · {riga['byte']}")
    json.dump(reg, open(reg_p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
