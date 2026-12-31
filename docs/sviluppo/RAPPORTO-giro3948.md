# Giro 3948 · PO-4175 — la girata del compagno spalle alla porta

**Richiesta** (Antonio, 31/12): «i giocatori che hanno il pallone a spalla alla porta e la girata resta ancora un po' robotica».

**Difetto.** La girata del giro 3914 ruotava il corpo su se stesso: posa quasi ferma, 0,38 u di strada, bacino che scende di 0,08 u.

**Causa.** Il verso del corpo era una curva scritta a mano, non legata a un movimento: gambe e busto non sapevano di girare.

**Correzione** (`src/12-three-match-view.jsx`). La rotazione e gli spostamenti del bacino escono da due clip vere gia' nel gioco:
1. da `mx-ruleta`: si abbassa, spinge, fa i passi e porta il pallone (di norma);
2. da `running-to-turn`: frenata a gambe larghe col piede d'appoggio piantato (girate sotto i 150 gradi, meta' dei casi, scelta fissa per scena e giocatore).
Le clip sono specchiate secondo il lato. Testa e spalle partono prima del bacino. Il pallone segue il piede. Le suole restano sul prato mentre il corpo si abbassa.
Le curve si calcolano una volta al caricamento, la scelta non usa sorteggi; esiti, probabilita' e durata della scena non cambiano. Rosso `__CPM_NO_G3948`.

**Misura** (seme 1001, politica assist):

| | prima | girata 1 | girata 2 |
|---|---|---|---|
| durata | 0,63 s | 0,63 s | 0,63 s |
| strada del corpo | 0,38 u | 1,07-1,46 u | 0,33 u |
| bacino che scende | 0,08 u | 0,16 u | 0,29 u |
| pallone, distanza massima | 0,63 u | 0,64 u | 0,64 u |

**Guardiano.** `npm run girata-vera-3948` (due bracci verdi e uno rosso), nella riga di src/12-13 della mappa.

**Verdi.** girata-vera-3948, girata-compagno-3914 (ora col 3948 spento nei due bracci: giudica la girata di riserva), gira-pallone-2934, stop-1891, piede-pallone-1887, tiro-compagno-1888, doppio-calcio-1885, gira-passi-3763, consegna-1892, consegna-2140, compagno-sbaglia-2141, molla-compagno-3484, marcatore-vero-3169, tiro-centrocampo-3653, frozen-mate, volano-366, accompagna-ripartenza-3913, parata-prato-3915, finalizzatore-415, mappa-unica, test:logic.

**Eroe e avversari.** Nelle scene «spalle alla porta» viste (gi69, gi123) l'eroe si gira gia' in corsa: lasciato com'e'. Non ho trovato avversari che ricevono spalle alla porta.

(finalizzatore-415 supera i 10 minuti: girato un braccio per processo con `CPM_SOLO`.)

**Non girati.** Gate completo, prove su telefono vero.
