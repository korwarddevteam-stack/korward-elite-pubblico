# RAPPORTO giro 1557 — chi è il migliore in campo (solo misura, gioco non toccato)

Richiesta del coordinatore (23/12 17:18 UTC) dopo il 1555: misurare su almeno 60 partite quante volte il voto più alto delle
pagelle è di un avversario, diviso per vittoria, pareggio e sconfitta, e la media dei voti delle due squadre.

## Partite giocate dal vivo (53 diverse, sonda misura-fine-1555 in 6 carriere: Felsineo p74 OVR 74, Cittadino Lega B p52 OVR 65,
## FC Milano p86 OVR 83, FC Genova p66 OVR 72)

⚠️ Correzione (giro 1558): la prima stesura contava 68 partite, ma 15 erano la stessa gara riscritta più volte dalla sonda (eroe
infortunato: la gara non si giocava e la sonda ripeteva il resoconto di prima; una carriera aveva 14 volte la stessa sconfitta).
Contate una volta sola restano 53. La conclusione non cambia.

| Esito | Partite | Migliore avversario | Migliore = eroe | Media voti tua squadra | Media voti avversari |
|---|---|---|---|---|---|
| Vittoria | 31 | 2 su 28 lette (7%) | 7 | 7,18 | 6,12 |
| Pareggio | 6 | 3 su 5 | 2 | 6,58 | 6,75 |
| Sconfitta | 16 | 9 su 9 lette | 0 | 6,12 | 7,28 |

## Partite simulate dal motore (240, `simulaPartitaMotore` con le pagelle, forze 70-70, 80-65, 65-80, 60-60, 85-75, in casa e fuori)

| Esito | Partite | Migliore avversario | Media voti tua | Media voti avversari |
|---|---|---|---|---|
| Vittoria | 107 | 2 (2%) | 7,14 | 6,09 |
| Pareggio | 49 | 20 (41%) | 6,57 | 6,60 |
| Sconfitta | 84 | 84 (100%) | 6,04 | 7,17 |

## Conclusione
Le pagelle seguono il risultato, in modo simmetrico: chi vince prende circa un punto in più di media, e il migliore in
campo è quasi sempre della squadra che ha vinto. Quando vinci le pagelle avversarie NON sono più alte (6,1 contro 7,2).
Il «6 su 8» del 1555 veniva da un campione con 5 sconfitte e 1 pareggio su 8. Nessun errore da correggere.

## Voci nuove (non toccate)
- Dal vivo i pareggi sono rari: 6 su 53 (11%), contro il 20% del motore simulato e circa un quarto nel calcio vero (misura grande nel giro 1558).
