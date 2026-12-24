# Giro 1796 · PO-2023 — Gli occhi dei giocatori sono occhi veri

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima**: da vicino i biondi avevano occhi gialli senza pupille, i rossi occhi rossi; su molti restava un velo chiaro (`giro1796-occhi.jpg`, sinistra prima, destra dopo).

**Cause misurate**
- le quattro trame della testa nascono ricolorando i capelli: la tinta aveva preso anche iridi, palpebre, ciglia e narici (saturazione dell'iride: biondi 69%, rossi 87%)
- in partita la trama della testa si legge non decodificata: pelle e capelli hanno la loro correzione, l'occhio no

**Dopo**
- `tools/occhi-1796/rifai.py` rimette occhi e narici originali nelle quattro trame (repo degli asset), con l'iride marrone scuro per mori e castani; le sopracciglia tengono il colore dei capelli, sfumato. Fuori dai riquadri di occhi, sopracciglia e narici non cambia un pixel del PNG
- `OCCHI1796` (src/16): dentro le palpebre l'occhio si decodifica come i capelli. Luminosità dell'iride contro la fronte: 30-56% → 5-24%
- nessun disegno in più, file un po' più leggeri

Il codice funziona anche con le trame vecchie, ma il giallo e il rosso spariscono solo con le nuove.

**Controlli**
- nuovo `occhi-1796`, verde e rosso (`__CPM_NO_G1796`) come attesi, nella MAPPA. Con le trame vecchie esce rosso e lo dice
- verdi: mento-1107, capelli-1035, mappa-unica, check-src
- guardati a occhio: giocatori e arbitro da vicino, spogliatoio, ufficio, autografi, festa
- NON girati: gate completo, partita-vera, sentinelle, pelle-240, attaccatura-414

I volti dalla figurina (eroe e personaggi vicini) non usano queste trame e non cambiano.
