# Giro 1957 (PO-2184) · la 689 era davvero più lenta: un testimone di collaudo nel disegno della scena

Misura usata: budget-1631 in misura (banco, CPU x4, gi14, giorno sereno e notte con pioggia), **bracci alternati** sulla stessa macchina,
poi profilo CPU (profilo-1950, gi14, CPU x4) per funzione. Il banco non ha scheda grafica: i ms sono indicativi, i rapporti fra bracci no.

## Più lenta o rumore?
JS mediana in scelta, due giri alternati (giorno / pioggia):
688 68,4 / 76,1 e 62,2 / 75,1 · 689 82,3 / 86,4 e 82,4 / 86,8 · 690 93,9 / 87,0 e 82,8 / 71,2 · ramo stadi c8eyn1 sopra la 690 77,3 / 81,3 e 65,0 / 69,6.
689 sopra la 688 in 4 coppie su 4 (+15-20%); la 690 la eredita; il ramo stadi (1676-1679, 2107-2108) non aggiunge peso.
Conferma indipendente del thread «Rendere il gioco più rapido» (gi50, 6 coppie su 6, e bisezione: il salto entra con l'unione 4 della 689).

## Causa
Profilo per funzione, 688 contro 689: `_disegna1525` (src/12, chiamata a ogni render della partita) passa da ~0 a **10 ms per fotogramma**.
Il giro 1999 (7a1e9de7, stacco sul guardalinee) vi aveva messo un testimone `__CPM_ST1999` con metà delle istruzioni fuori dal suo `if`:
quando il testimone non è armato (sempre, nel gioco vero) `window.__CPM_ST1999.dir=` lancia un'eccezione, catturata in silenzio, a ogni
render, più un `new THREE.Vector3()`. Nessun controllo lo vedeva perché il `try/catch` la nascondeva.

## Correzione e misura
Il testimone scrive solo quando esiste (stesso contenuto di prima quando è armato). Rosso `__CPM_NO_G1957` = codice della 689.
- Profilo gi14 CPU x4: `_disegna1525` 9,6-10,5 → ~0 ms per fotogramma; JS mediana in scelta 77,7 → 64,4 ms (688: 59,1).
- budget-1631 alternato 690 / 690+1957, due giri: conclusione 80,3 / 77,8 / 85,3 / 86,6 → 71,0 / 76,9 / 76,3 / 69,2 ms (media −9 ms);
  scelta 74,5 → 69,2 ms di media (qui il rumore fra corse della stessa versione è ±15 ms).
- Guardiano nuovo `npm run disegno-1957`: il debugger si ferma su ogni eccezione, anche catturata, e conta quelle nel disegno.
  Verde 0 eccezioni su 114 render · rosso 96 su 97. `stacco-guardalinee-1999` resta verde.

## Criterio che non dipende dalla macchina (proposta per il treno e per budget-1631)
Il tempo totale di un fotogramma sul banco balla di ±15 ms fra due corse della STESSA versione e deriva nel tempo: non può essere un rosso
da solo. Proposta: (1) chiamate, triangoli, programmi, trame e memoria restano tetti assoluti (non dipendono dalla macchina); (2) il tempo
JS si giudica solo contro la base corsa nello stesso lavoro a bracci alternati (almeno 2 coppie, rosso se peggio in tutte le coppie e di
oltre il 10% di media); (3) un rosso di tempo si attribuisce col profilo per funzione (self time per nome, numeri di riga tolti) prima di
fermare un ramo; (4) eccezioni catturate nel ciclo di disegno = rosso sempre (disegno-1957).
