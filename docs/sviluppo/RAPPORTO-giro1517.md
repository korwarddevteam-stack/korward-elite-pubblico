# Giro 1517 — economia di una carriera lunga (solo misura)

Mandato del coordinatore (23/12): ingaggi, valore, premi, sponsor, spese e patrimonio credibili per categoria ed eta' su
una carriera lunga. Errori evidenti si correggono; le scelte di regola si portano con numeri e opzioni, senza toccare il gioco.

## Come si e' misurato

Sonda `tests/visual/misura-racconti-1480.mjs` (eroe sempre Attaccante), ora con `fatti.eco` a ogni passo
(ovr, prestigio club, ingaggio settimanale, scadenza, valore, conto, `patrimonioNetto24`, sponsor, staff, beni, procuratore)
e con `WAGE0` (ingaggio iniziale: la prima tornata partiva da 20.000 a settimana per tutti, valore finto).
Quattro carriere, il giocatore preme il primo pulsante di ogni finestra:

| carriera | partenza | stagioni |
|---|---|---|
| mod | 18 anni, OVR 55, FC Cittadino (Lega B, p52), 808/sett | 14 |
| star | 18 anni, OVR 66, FC Felsineo (Lega A, p74), 6.538/sett | 12 |
| vera | figlio di una carriera finita (Primavera FC Partenope, p88) | 13 |
| top | 24 anni, OVR 78, FC Milano (Lega A, p86), 87.700/sett | 10 |

Tabelle stagione per stagione: `/mnt/project-files/giri/giro1517/economia-4-carriere.txt`.

## Cosa torna

- Conto e patrimonio crescono senza salti, mai negativi; patrimonio = conto + beni (125-200 mila).
- Valore di mercato in scala: 1 mln a 18 anni OVR 60 in Lega B, 50-75 mln al picco OVR 85-88, cala dopo i 30 (32 mln a 31 anni).
- Nessun numero con decimali sporchi a schermo (il valore salvato ne ha, il testo no).
- Retrocessione: ingaggio -25% (1.616 -> 1.212), regola voluta.
- «L'Offerta della Notte» (ingaggio x2, +2 anni): una volta per carriera, in tutte e quattro fra la stagione 2 e la 3.

## Due scelte di regola (gioco non toccato)

### 1. Il rinnovo non segue il valore del giocatore
La proposta di rinnovo (src/18 ~7676) e' l'ingaggio attuale x0,97/1,08/1,18 secondo i gol, con tetto al 125% della stima
del procuratore (`_ovrToWageWeekly133`). Chi resta nel club cresce del 3-18% a rinnovo, la stima cresce in modo esponenziale
con l'OVR: a fine carriera lo stipendio e' l'**8-13% di quello che il procuratore dice che vale**.

| carriera | fine | stima procuratore | ingaggio oggi | B: almeno 60% della stima | C: meta' strada | D: un quarto di strada |
|---|---|---|---|---|---|---|
| mod | OVR 80, p52 | 3,5 mln/anno | 289 mila (8%) | ~3,5 mln | ~4,6 mln | ~3,4 mln |
| star | OVR 88, p74 | 13 mln | 1,7 mln (13%) | 8,2 mln | 10,2 mln | 7,2 mln |
| vera | OVR 87, p88 | 14,4 mln | 1,8 mln (13%) | 9,9 mln | 13,0 mln | 9,7 mln |
| top | OVR 87, p86 | 14,4 mln | 22,6 mln | invariato | invariato | invariato |

(B-D proiettati sulla stessa sequenza di rinnovi, stima, non partite rigiocate.) Nella carriera modesta arrivano offerte di
altri club (via d'uscita); nelle carriere star e vera, gia' in club forti, nessuna offerta in 12-13 stagioni: lo stipendio
resta basso per sempre.

### 2. Gli sponsor non guardano la categoria
Gli sponsor (src/08 `_SPON_TIERS`) dipendono solo dalla popolarita' e si sommano: locale 400, tecnico 1.200, nazionale
3.000, globale 8.000 a settimana. Il giocatore modesto (Lega B, 2.937/sett di ingaggio) arriva a **11.435/sett di sponsor
con un «testimonial globale»**: popolarita' 76 + anticipo dei seguaci (10 punti) bastano per la soglia 86. Gli sponsor
valgono 4 volte lo stipendio; per il top valgono il 3%.

## Voci nuove
- Rinnovo che segue la stima del procuratore (scelta di regola).
- Sponsor in scala col club o con la Nazionale (scelta di regola).
