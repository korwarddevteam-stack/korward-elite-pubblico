# Giri 2393-2396 (PO-2620-2623) · Le scelte della settimana tornano

Voce del coordinatore (25/12), dal «test critico» di Antonio: alcune scelte tornano settimane dopo con una conseguenza coerente e leggibile, senza finestre in piu'.

## Prima
Il gioco ricordava gia' gli impulsi (PO-154), ma circa 22 origini soltanto avevano un seguito. Risposte ai compagni nello spogliatoio, promesse alla verifica del mister e risposte dell'intervista della settimana non lasciavano traccia. E quando un seguito usciva non diceva quale scelta lo aveva prodotto.

## Fatto
- **2393** 16 seguiti nuovi di impulsi gia' esistenti (il ragazzo aiutato o no, il bimbo all'allenamento, il massaggiatore, ...).
- **2394** la promessa al mister: dalla verifica o dal colloquio si ricorda la frase detta; dopo almeno tre partite con voto il mister la confronta con la media vera (6,6 o piu' mantenuta, sotto 6,3 mancata; in mezzo non dice niente).
- **2395** la risposta dell'intervista settimanale viene citata parola per parola; i momenti di spogliatoio tornano col nome dello stesso compagno, se e' ancora in rosa.
- **2396** ogni seguito, anche i vecchi, dice «Avevi scelto, cinque settimane fa: ...» nella finestra e nel riquadro in Home.

Freni: escono al posto dell'impulso della settimana (nessuna finestra ne' fermata in piu'), mai due seguiti nuovi in tre settimane, una volta per origine, almeno 30 settimane fra due uguali, spenti cambiando club. Effetti fra 1 e 6 punti, nei limiti di prima. Salvataggi: solo voci in piu' in `impMem`, nessun cambio di SAVE_VERSION.

## Misura (`misura-2393.mjs`, 3 stagioni ciascuna, scelte a caso col seme)
| carriera | seguiti usciti prima | dopo |
|---|---|---|
| attaccante 20 anni, Lega B, seme 1 | 14 | 23 |
| attaccante 20 anni, Lega B, seme 2 | 5 | 20 |
| difensore 29 anni, seme 3 | 7 | 17 |

| attaccante, Lega B, seme 5 (2 stagioni) | 6 | 15 |
| attaccante, Lega B, seme 6 (2 stagioni) | 8 | 11 |

In tutto 40 -> 86 in tredici stagioni, con settimane «con una scelta» quasi uguali (387 -> 387). Morale e fiducia finali si muovono in entrambi i versi fra i semi (fiducia 80->56, 75->75, 76->90, 70->61, 60->76): con scelte a caso e cinque carriere non si vede una spinta in una direzione, ma il campione e' piccolo.

## Controlli
`npm run memoria-2393` (verde e rosso, `__CPM_NO_G2393`...`2396`), nelle righe src/03 e src/18 della MAPPA.
Verdi anche: impulsi-contesto, -289, -377, -769, -775, settimana-1265, settimana-2243, mister-2263, salto-1100, interviste-211, testi-2236, save-compat, test:logic, career-critical, career-sim, tripath-chokepoint, mappa-unica, audit-copyright.
Rosso gia' su main 7.999.707 con gli stessi 2 guasti: impulsi-memoria-154 (il trasferimento della prova non si conclude, «Accetta»). Non girati: gate 14/14, partita-vera, sentinelle.
