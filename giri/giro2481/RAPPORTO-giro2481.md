# Giro 2481 · PO-2708 — le novità 3D del 25/12 (709, 710) rallentano il gioco? No, a meno del rumore

Richiesta (coordinatore 25/12 09:47): confronto a bracci alternati sulla stessa macchina, 709 e poi 710 contro 706. Si misurano:
fotogrammi in partita e negli highlights, attesa del velo e memoria alla terza partita. Se la somma rallenta, si trova il pezzo che
pesa. **Solo rapporto, nessuna modifica al gioco.** Il risultato sul telefono non è confermato.

## Metodo
- Tre copie dello stesso clone: 706 (bf76ed31), 709 (28118772), 710.
- Stessi modelli 3D in tutte (asset d2d36d9: dopo la 706 non è cambiato nessun modello), quindi cambia solo il codice.
- Sonda `_br2481.mjs` (scratch, in /tmp/sonde/br):
  - banco con corpi accesi e percorso vero (`__CPM_COMEVERO703`, `__CPM_PRESENT`, `__CPM_T196ON`), notte, CPU x2, salvataggio S12;
  - una partita intera con autoplay seedato (stessa partita in ogni braccio, 275-295 s);
  - un registro rAF per fotogramma (intervallo, JS, fase da `__CPM_PHASE`, velo visibile);
  - heap dopo la pulizia a fine partita; in due corse anche il profilo CPU di tutta la partita.
- Memoria alla terza partita: `npm run memoria-938` in ogni copia.

## Fotogrammi, velo, memoria dopo una partita (mediane; ms)
| braccio | velo s | gioco int. 50/95 | gioco JS 50 | highlights int. 50/95 | highlights JS 50/95 | heap MB |
|---|---|---|---|---|---|---|
| 706 | 25,9 | 33/67 | 3,3 | 267/350 | 35/64 | 219 |
| 709 | 25,3 | 33/67 | 3,6 | 283/400 | 38/69 | 234 |
| 709 | 29,9 | 33/67 | 3,4 | 283/383 | 39/74 | 234 |
| 706 | 28,9 | 33/67 | 3,3 | 267/383 | 34/64 | 229 |
| 709 (profilo) | 25,7 | 33/67 | 3,0 | 233/350 | 33/60 | 229 |
| 706 (profilo) | 27,3 | 33/67 | 2,9 | 233/317 | 31/54 | 219 |
| 710 (profilo) | 26,0 | 33/67 | 3,1 | 250/367 | 33/62 | 229 |

- Il gioco fluido è identico.
- Gli highlights si sovrappongono: 706 233-267 contro 709 233-283 ms per fotogramma. Il banco disegna con la grafica simulata, quindi
  questi numeri sono soprattutto disegno.
- Il velo si sovrappone: 26-29 s contro 25-30 s.
- L'heap a fine partita è 5-15 MB più alto in 709 e 710 (229-234 contro 219-229): piccolo, ma presente in 4 corse su 4.

## Profilo CPU (tutta la partita, x2)
JS totale: 706 121,9 s · 709 120,5 s · 710 117,5 s, quindi uguale.

L'unica voce nuova che pesa è nella cottura dei volti: `_g2161` 1,5 s, `_g2360` 1,3-1,4 s e `_v568` +0,6-0,7 s, cioè circa 3,5 s per
partita. Viene dai giri 2360/2361:
- `_zona470` e `_zona474`, chiamate per ogni punto della cottura, chiamano `_att2360()`;
- `_att2360()` controlla `_g2360()` (catena di interruttori) prima di guardare la sua cache.

La cottura va a fette col suo budget (54,5 contro 54,8 s in tutti e due i bracci): non rallenta i fotogrammi, ma circa il 7% delle fette
va in controlli e i volti arrivano più tardi. Misura e correzione a risultato identico (tenere l'esito in `_VM496`, come `_v488`)
**passate al thread «Migliorare i calciatori visti da vicino»**, che ha fatto i giri dei volti.

## Memoria alla terza partita (`memoria-938`, heap dopo la pulizia all'avvio di ogni partita)
| braccio | 1ª | 2ª | 3ª |
|---|---|---|---|
| 699 (2 partite) | 313 | 538 | — |
| 706 | 320 | 551 | 776 |
| 709 | 336 | 560 | 780 → 816 nel giudizio |
| 710 | 335 | 561 | 784 → 792 nel giudizio |

Le novità di oggi aggiungono 10-40 MB alla terza partita (una corsa per braccio). Il grosso, cioè +220 MB a partita con una scena in più
viva a ogni avvio, c'è già nella 699. Il guardiano è rosso anche nel treno grande (BLOCCO-RILASCI). Le note del 24/12 dicono che una
delle scene in più all'avvio è la preparazione nascosta (714/1251) e che sotto gli agganci di collaudo la sonda trattiene le partite
vecchie. Quindi qui **non si può dire** se sul telefono la memoria cresce davvero di 220 MB a partita: va separato in un giro a parte.

## Esito
La somma delle novità del 25/12 non rallenta il gioco in modo misurabile su questo banco. Resta il controllo dei volti, passato al
thread dei volti. Voce nuova proposta: separare nella crescita di memoria-938 la parte della sonda da quella del gioco, dalla 699.
