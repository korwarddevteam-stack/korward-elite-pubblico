# Giro 3229 (PO-3456) - Polsino del portiere e controlli rossi della notte

## Difetto vero corretto
Un punto della pelle dell'avambraccio bucava la fascia verde e il bordo del guanto del portiere: una mano su due, in tutte e tre le scene provate (gi13, gi0, gi50), visibile solo da molto vicino.
Causa: la pelle nascosta sotto il polsino saliva fino al polso stringendosi del 38%, non abbastanza (`_imbottisci1792`, src/12).
Ora si ferma 1 cm dentro il bordo e comincia a stringersi poco prima. Nessun triangolo in piu', nessun disegno in piu'.

| mano peggiore, dentatura della fascia | prima | dopo |
|---|---|---|
| gi13 | 0,67 mm | 0,15 mm |
| gi0 | 0,43 mm | 0,18 mm |
| gi50 | 0,23 mm | 0,16 mm |

Guardiano `polsino-2022` (tetto 0,25 mm per ogni mano), rosso `__CPM_NO_G3229`. Foto guardate: sei mani, otto lati ciascuna, nessun buco e nessuna fessura fra pelle e bordo.

## Controlli che sbagliavano (il gioco era a posto)
- `polsino-2022`: il quadro era rimasto dove il polso stava prima, la fascia ne era uscita. Proprio rimettendolo a posto si e' visto il difetto qui sopra.
- `guanti-1792`: la soglia del braccio rosso era 10%, con la luce di oggi il guanto vecchio ne ha 18-24% (verde 98%, minimo richiesto 45%).
- `occhi-1796`: leggeva la trama delle teste delle figurine invece di quella di base. Verde e rosso ora separano (velo 6-24% contro 31-56%).
- `nero-2756`: il braccio rosso deve spegnere anche il 2986; la parte in partita si ripete da sola se scatta il tetto di 12 s.
- `vesti-1521`, `vesti-1522`: misuravano il fermo d'apertura (trame della scena, sotto il velo) e non i vestiti: ora il pezzo piu' lungo di vestizione (`__CPM_W1521[k].mx`).
- `vesti-1252`: confrontava l'ordine delle chiavi, non i valori.
- 24 controlli sui calciatori aspettavano 15 corpi in vista dove oggi se ne vedono 7-8 e arrivavano sempre al tetto di 150 s: ora basta che il numero sia fermo da 6 s. `guanti-1792`: da 180 a 31 s.

  Uno solo dei 24, `orlo-1793`, dipendeva dal momento: appena arrivati i corpi corrono e quello leggero (il lontano) segna 7-10 cm2, da fermo 2-2,6. Ora aspetta 20 s;
  soglia verde del corpo medio stretta da 4 a 1,5 (misurato 0,37-0,43), rosso da 6 a 3 (misurato 3,5-4,2).

## Rossi della notte rifatti da soli e verdi, senza toccare niente
parata-vicina-2712, stemma-1838, strisce-1433, spogliatoio-871, scuola-1770, mister-578 (11 min), pantaloni-1717, polsini-1105, viso-braccia-1879, maglia-1615, mani-1876,
capelli-1029, dita-1029, piedi-a-terra-1716, kit-061, raccolta-1496 (10 min), spalla-1599, volti-1053 (i due bracci uno alla volta).
persone-1902: firma, infermeria, fisio, autografi, sala, beneficenza, scuola, ospedale verdi; parata verde da sola (rossa con altre prove accanto: e' un tempo di disegno).

## Restano rossi
- `attaccatura-414` di notte (6,8 contro 5): solo luce sulla fronte, foto pulite.
- `sala-1751`: la foto cade a un momento diverso della ripresa nei due bracci (13,8 contro 12,8). La sala a occhio e' a posto. Non toccato: e' degli ambienti.
- `teste-502`, punto P: da solo a macchina libera 54 volti pronti su 73 a 5 s, ne vuole 60 (rosso anche su main 771: 42). Gli altri quattro punti verdi, D compreso.

Non girati: gate completo, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
