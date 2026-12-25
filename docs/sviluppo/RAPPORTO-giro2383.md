# Giro 2383 · PO-2610 — «Fammi giocare di più»

**Richiesta.** Antonio 25/12: «spingi, c'è solo oggi e domani per evolvere». Voce presa dalle proposte del rapporto «agente-cuore» (idea nostra, non parole sue).

**Prima.** Il prestito per giocare arrivava solo a caso (`wi_prestito_inverno`, `cm_lotta_prestito_giocare`). La riserva non poteva chiederlo.

**Ora.** Scheda Agente, «Chiedi al procuratore»: «⚽ Fammi giocare di più», solo per riserva, fuori rosa e rotazione.
- Riserva: fino a tre club più deboli dove `calcCoachDecision` (la regola che sceglie la formazione) ti schiera dall'inizio in almeno 6 gare su 10.
- L'offerta nasce da `generateTransferOffer`: prestito secco fino a fine stagione, minuti da titolare, stipendio e bonus del giro 351. Una ricerca per finestra. A mercato chiuso resta la pista.
- Rotazione: risposta chiara, nessun club (regola del giro 351). Titolare: il tasto non c'è.
- No motivato con contratto in scadenza, infortunio, ritiro annunciato, svincolo.

**Misure** (`npm run prestito-2383`). Riserva di 67 in un club da 74: titolare 50% delle gare oggi, 92% nei club proposti. 60 offerte su 60 in prestito secco, minuti minimi 72%. Un club trovato in 58 casi su 58 (OVR 58-76, club da 60 in su). Firma: ruolo titolare, club madre e contratto ricordati. Rosso `__CPM_NO_G2383` bocciato.

**Limite.** La quota è calcolata con la fiducia della firma (74) e forma 70: se il rendimento cala, il posto si può perdere. Non è stata giocata una stagione intera in prestito.

**Salvataggi.** Nessun campo nuovo: `pistaAgente.tipo` accetta anche "prestito".

**Saltate perché esistono già.** «Voglio giocare la Champions» e «Torno a casa» (giro 1007, PO-1165).
