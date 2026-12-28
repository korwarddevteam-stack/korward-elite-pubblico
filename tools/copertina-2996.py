#!/usr/bin/env python3
"""[giro 2996 · PO-3223] Prepara la copertina della schermata di caricamento (#ld, src/00-head.html).

Uso: python3 tools/copertina-2996.py VERTICALE.jpg ORIZZONTALE.jpg
Le due immagini di partita sono girate dal gioco vero (9:16 e circa 2:1). Lo script scrive in assets/apertura/ i file
copertina-<v|o>-<impronta>.<avif|webp> e stampa i nomi e le due anteprime da 27x48 e 48x23 punti: nomi e anteprime vanno
ricopiati nel blocco «giro 2996» di src/00-head.html. Il nome cambia col contenuto perche' sw.js non riscarica la copertina.
Serve Pillow 11.3 o successivo (AVIF).
"""
import base64, hashlib, io, os, sys
from PIL import Image

FUORI = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'apertura')
PEZZI = [  # sigla, larghezza, qualita' avif, qualita' webp, anteprima
    ('v', 810, 42, 60, (27, 48)),
    ('o', 1600, 35, 45, (48, 23)),
]


def in_byte(im, formato, **opz):
    b = io.BytesIO()
    im.save(b, formato, **opz)
    return b.getvalue()


for sorgente, (sigla, larga, q_avif, q_webp, mini) in zip(sys.argv[1:3], PEZZI):
    im = Image.open(sorgente).convert('RGB')
    grande = im.resize((larga, round(larga * im.height / im.width)), Image.LANCZOS)
    for est, dati in (('avif', in_byte(grande, 'avif', quality=q_avif, speed=2)),
                      ('webp', in_byte(grande, 'webp', quality=q_webp, method=6))):
        nome = f'copertina-{sigla}-{hashlib.sha256(dati).hexdigest()[:12]}.{est}'
        with open(os.path.join(FUORI, nome), 'wb') as f:
            f.write(dati)
        print(nome, len(dati), 'byte')
    piccola = in_byte(im.resize(mini, Image.LANCZOS), 'webp', quality=40, method=6)
    print('anteprima', sigla, 'data:image/webp;base64,' + base64.b64encode(piccola).decode())
