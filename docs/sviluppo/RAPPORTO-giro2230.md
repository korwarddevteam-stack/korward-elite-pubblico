# Giro 2230 · PO-2457 — I capelli hanno il colore della figurina («migliora tutti i dettagli 3D»)

**Difetto.** Fuori dalla partita i capelli castani uscivano arancioni e quelli scuri marroni a chiazze (infermeria, firma, spogliatoio, ospedale, autografi…).

**Causa misurata.** Ogni scena ha una compensazione di luce tarata sulla PELLE (`RESA240`, in infermeria rosso ×2,6 e blu ×1,4): arrivava intera anche alla chioma cotta. Il giro 869 l'aveva tolta solo nell'ufficio. Rosso/blu dei capelli rispetto alla figurina: da 1,8 a 3,5 (1 = tinta giusta).

**Correzione (src/16).** `C2230`: un fattore dei capelli per scena e ruolo, tarato sulle teste vere; un poco piu' basso sulle chiome chiare, che con la stessa luce rendono di piu'. Vale anche per riccioli e ciocche di geometria. La serata di presentazione ora dichiara la sua scena (`scena240`). Pelle, viso, partita, ufficio e ritiro non cambiano. Nessun programma nuovo, nessuna trama in piu'. Rosso `__CPM_NO_G2230`.

| scena | rosso/blu prima | dopo |
|---|---|---|
| infermeria | 2,56 | 1,55 |
| fisioterapia | 2,35 | 1,08 |
| firma | 2,37 | 1,16 |
| spogliatoio | 2,31 | 1,03 |
| presentazione | 1,88 | 1,02 |
| autografi | 2,00 | 0,83 |
| ospedale | 3,51 | 1,28 |
| beneficenza | 3,35 | 1,27 |
| scuola / spot | 2,04 / 2,04 | 1,18 / 1,16 |
| bordocampo | 2,83 | 0,95 |
| zona mista | 1,80 | 1,05 |

Restano: il codino del medico non prende la correzione; un medico dai capelli rosso mogano resta un po' caldo (1,48 contro 0,67); parata, gala e festa non misurate.

**Guardiano** `npm run capelli-2230` (12 scene, verde e rosso; accetta scene come argomento).

## Teste tonde piu' leggere (seguito del 2186 · PO-2413)
`TONDO2186.lod1` da 0,3 a 0,4 mm: da 750 a 394 triangoli in piu' per testa media; spigolo da 14,7 a 18,8 gradi (62 prima del 2186).
budget-1631, giorno gi50: 56.259 triangoli sul ramo, 56.258 con `__CPM_NO_G2186`, 56.258 su main 7.999.699. Lo sforo (tetto 54.503) c'e' gia' su main: le teste cotte non fanno in tempo a montarsi durante quella misura.
Riparata la riga di `src/16` nella MAPPA: `tondo-2186` e `bacino-2183` erano finiti dentro un commento e il treno non li giocava.

**Prove verdi:** capelli-2230, tondo-2186, teste-470, teste-502 (da sola; in parallelo era caduta la prova P per carico), teste-568, visi-493, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, lod-testa-1749, infermeria-1018, spogliatoio-854, spogliatoio-879, firma-1029, capelli-1798, capelli-526, serata-261, presentazione-1758, mappa-unica.
**Rosso gia' prima, uguale a main:** attaccatura-414 di notte (6,8 su mister/new 0).
**Non girati:** gate, partita-vera, sentinelle, pelle-240, spalle-146, career-critical.
