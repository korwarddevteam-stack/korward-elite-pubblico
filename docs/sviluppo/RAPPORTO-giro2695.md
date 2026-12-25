# Giro 2695 · PO-2922 · suoni del campo attaccati al pallone

**Prima.** Il calcio suonava quando si sceglieva l'azione e l'esito quando compariva la scritta, non quando il pallone partiva e arrivava. Sul banco l'anticipo era 1,68-2,03 s (il banco è lento: su un telefono è probabilmente minore, non misurato). I calci piazzati non avevano il suono del calcio. Due campioni (`rete-1`, `contrasto-1`) avevano 0,155 e 0,17 s di silenzio in testa.

**Ora.**
- il calcio suona nel fotogramma in cui il pallone parte, rete, parata, palo e fuori quando arriva (`AudioMgr.campo`, agganci in `src/12` e `src/15`);
- sul passaggio finito in gol la rete aspetta il tiro del compagno;
- piazzati col loro calcio; silenzi in testa saltati;
- dieci suoni nuovi generati da noi (`tools/audio-2693/genera_campo.py`): cuoio 3, rete 2, guanto 2, tonfo 1, scivolata 2; circa 75 KB in tutto, caricati solo in partita.
Riserva: se il pallone non arriva entro 12 s il suono parte lo stesso.

**Misure.** 8 scene su 8: calcio entro 0,02 s dal contatto, esito entro 0,02 s dall'arrivo. Partita vera con lo stesso seme, con e senza 2694+2695: stessa impronta (304 eventi, 1-1), quindi il risultato non cambia. Misura fatta su una stesura precedente agli ultimi ritocchi dei volumi.

**Guardiano** `npm run campo-2695` (due bracci). Rosso `__CPM_NO_G2695`.

**Non verificato.** Non posso ascoltare; ritardo su un telefono vero non misurato.
