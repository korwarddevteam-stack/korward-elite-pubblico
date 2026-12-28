# Giro 3363 · PO-3590 — Fisioterapista: la manica non si strozza al polso

**Difetto visto:** la manica bianca del fisioterapista, sulla mano bassa, finiva in un imbuto al polso.

**Causa:** quel palmo sta quasi a mezzo giro (−166 gradi). La regola che fa seguire la mano all'avambraccio (`_torsione1875`) oltre i 130 gradi torna verso zero, per non saltare quando una mano attraversa il mezzo giro: l'avambraccio restava indietro di 138 gradi e la stoffa si avvitava in pochi centimetri.

**Correzione:** le mani del fisioterapista stanno ferme sulla gamba e non attraversano il mezzo giro da un lato all'altro: per quel corpo la torsione resta piena e il verso è quello del primo fotogramma (`pieno3363`, src/12 e src/16). Tutti gli altri corpi usano la regola di prima. Rosso `__CPM_NO_G3363`.

**Misura:** punto più stretto della manica rispetto al più largo da 0,43 a 0,74; fra un momento e l'altro la torsione cambia di 3 gradi, nessun salto. In diciotto scene cercate, il censimento ha dato un solo corpo oltre gli 80 gradi: questo.

**Guardiano:** `npm run polso-fisio-3363` (circa 11 s, verde + rosso), righe di src/12 e src/16 della MAPPA.

**Rifatti, verdi:** mappa-unica, fisio-fianco-3362, fisio-mani-2627, fisio-mani-3146, fisio-schiena-2836, polso-1695, polso-1878, scheletro-3047, copie-1952. `braccia-1875` rosso solo per il suo braccio di prova, già rosso sulla base (il verde è a posto).

**Non girati (al treno):** gate, partita-vera, sentinelle.
