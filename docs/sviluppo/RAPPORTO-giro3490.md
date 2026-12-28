# Giro 3490 · PO-3717 — Le scene si preparano senza fermare la schermata davanti

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
Una scena preparata di nascosto (giro 3441) si disegna a pezzi di sei oggetti. L'elenco dei pezzi si faceva una volta sola, all'inizio: tutto ciò che entrava in scena dopo
(volti, tifosi, vestiti) non era in elenco e veniva disegnato **intero in ogni pezzo**. Nella parata: 66 pezzi su 73 oltre i sei oggetti, fino a 182 insieme, con più programmi
grafici nuovi nello stesso istante. La schermata del gala si fermava 1,1-2,1 s.

## Che cosa cambia (src/16, `_fettina3490`)
- L'elenco si aggiorna a ogni fotogramma: chi arriva dopo fa la fila con gli altri.
- Ogni pezzo ha al massimo un materiale mai visto; i pezzi leggeri si fanno più d'uno per fotogramma (60 ms), un programma nuovo chiude il fotogramma.
- Rosso `__CPM_NO_G3490`. Vale per tutte le scene preparate di nascosto (parata, presentazione, autografi, firma, discorso, scelte della settimana).

## Misure (banco, processore 2×, scheda grafica simulata; telefono vero non misurato)
| parata, dietro il gala | prima | dopo |
|---|---|---|
| oggetti nel pezzo più pieno | 182 | 6 |
| fermo più lungo, prove con lo stesso codice | 1,0-2,1 s | 0,67-0,75 s |
| scena pronta dopo | 23,1 s | 22,9 s |
| dal tocco alla parata | 0,4-0,6 s | 0,7-1,0 s |

«Dopo» = tre prove sul codice finale. **Costo:** l'apertura al tocco è 0,3-0,5 s più lenta (tetto 2,5); causa non cercata.
Altre scene, fermo più lungo: serata 1,4-2,0 → 0,6 s, autografi 0,9-1,2 → 0,5 s, firma 1,1 → 0,6 s, discorso 1,4 → 1,5 s (nessun guadagno).

## Provato e scartato
Solo «un materiale nuovo alla volta», senza aggiornare l'elenco: tre coppie alternate, nessun guadagno.

## Guardiani
- `pronta-3441`: punto nuovo E (al massimo 6 oggetti per pezzo). Il punto C era rosso da quando i volti arrivano già pronti (giro 3396): pretendeva che almeno un volto fosse stato in attesa.
  Ora accetta anche il caso «nessuno in attesa», ma solo se tutti i volti sono pronti. Nessuna soglia abbassata.
- `npm run pezzi-3490` = verde e rosso (riga src/16 della MAPPA).
- Verdi: pezzi-3490 (due bracci), pronta-3441:rosso, pronta-3442 (due bracci), pronta-3489 (due bracci), memoria-scene-3398, mappa-unica. Foto della parata guardata.

Non girati: gate completo, partita-vera, catena.
