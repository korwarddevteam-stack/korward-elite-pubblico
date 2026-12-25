# Giri 2521-2522 — «Riepilogo in corso…» per sempre a fine stagione (PO-2748, PO-2749)

Base: 7.999.710. Salvataggio: pro nato sulla 7.999.690, stagione 1, settimana 40 (`fixtures/save-2521-690-pro-sett40.json`).

## Causa (misurata)
La stagione si chiude con l'intervista della settimana ancora aperta. Sul bilancio l'intervista non e' disegnata, quindi non si puo' chiudere, ma
la coda degli avvisi (`_drainNotif`, giro 23) la aspetta lo stesso: `notifPending` resta vero e «Inizia Stagione» spento (20 s nel braccio rosso,
30-37 s nelle misure del thread carriere intere). Prova: tolta solo quell'attesa, il tasto si accende in 4,1 s. Non dipende dalla versione del
salvataggio: serve un'intervista lasciata aperta, cosa che capita nelle stagioni giocate dal banco (`dismiss` non la chiude).
Con i soli tocchi non l'ho riprodotto: l'intervista copre «Chiudi la stagione» e va chiusa prima.

## Correzione
- **2521** Sul bilancio intervista e scene a tutto schermo fermano la coda solo se sono davvero nel DOM.
- **2522** Rete di sicurezza: qualunque cosa trattenga la coda, dopo 8 s sul bilancio gli avvisi rimasti entrano nel riquadro e il tasto si accende.

## Verifica
`npm run bilancio-2521`: via normale 4,0 s, sola rete 8,1 s, due avvisi su due nel riquadro, stagione 2 settimana 1, premi e storico identici, l'intervista
rimasta aperta ricompare e si puo' rispondere, l'apertura parte. Rosso (`__CPM_NO_G2521` + `__CPM_NO_G2522`): spento dopo 20 s.
Stagioni portate alla fine dal banco su altri tre salvataggi (1530 reso pro, 1540, c177): tasto acceso in 4,0-5,7 s, senza la rete.

Verdi: avvisi-1548, avvia-1534, fine-1931, fine-2388, passaggi-2391, toast-247, toast-scena-1307, toast-scene-1308, testi-1664/1666/1667/1668,
calendario-247, duello-2247, offerta-1247, prepartita-1256, stagione-2163, mercato-621, mappa-unica, test:logic, save-compat, career-critical,
design-system, griglia-mobile. Rossi anche sulla 710 senza modifiche: toast-256 e toast-intervista-247.
Non girati: gate completo, partita-vera, mappa intera.
