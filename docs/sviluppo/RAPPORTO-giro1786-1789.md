# Giri 1786-1789 — testi contro fatti: Lega B e una Nazionale diversa dall'Italia (PO-2013-2016)

Base 7.999.676. Tre carriere da cinque stagioni con la sonda `misura-racconti-1480` (nuova variabile `NAZ`):
Argentina/FC Parmense in Lega B (OVR 62, due promozioni e due retrocessioni), Francia/FC Cremona in Lega B (OVR 68,
promozione alla S3, Coppa Nazionale), Olanda/FC Felsineo (OVR 76, KEC S4, KCC S5, finale KCF persa S3).

| Giro | Frase o silenzio contro il fatto | Correzione | Rosso |
|---|---|---|---|
| 1786 | Promozione e retrocessione del club: il diario taceva | `_promoDiary1786` (src/18, cambio di stagione): «Promossi in X» / «Retrocessi in X»; se cambi club la riga parla del club e dice «Tu cambi maglia» | `__CPM_NO_G1786` |
| 1787 | «Capocannoniere — Lega: 21 gol» con 19 gol in campionato e 2 in Coppa | corpo con `leagueGoalsOf(p)` «N gol in campionato» | `__CPM_NO_G1787` |
| 1788 | Finale europea vinta o persa, uscita ai quarti: il diario taceva | `_euroFin1788` da `p.euro.koResults`: «Campioni: …!», «…: finale persa», «…: fuori ai quarti» (con «poi i rigori» se il punteggio è pari) | `__CPM_NO_G1788` |
| 1789 | Corsa al capocannoniere a pari gol: «Sei davanti» | «Appaiati · l'hai raggiunto», epilogo «Arrivi alla volata appaiato» | `__CPM_NO_G1789` |

Guardiani: `npm run testi-1786` (1786 + 1788: settimana 38, club ultimo, finale europea vinta, poi `startNewSeason`),
`npm run testi-1787` (1787 stagione chiusa vera con 40 gol in campionato e 5 in Coppa; 1789 via `serial1483`).
Verdi anche: testi-1483, testi-1780, testi-1665, storia-355, career-invariants, save-compat (15), test:logic.

Visti e lasciati: «della Nazionale Francia», «il vecchio capitano ha applaudito» dopo il suo ritiro, due «Patto mantenuto»
nella stessa stagione (patti diversi).
