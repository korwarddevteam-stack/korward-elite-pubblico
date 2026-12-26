# Giri 2804-2805 · PO-3031, PO-3032 — La notte prima della finale, L'ultimo giorno di mercato

Richiesta di Antonio (25/12/2026): scene nuove sulla vita del calciatore, senza replay, allenamenti e interviste. Scelta sulla scheda: «Tutte e sette»; qui la 1 e la 4.

## 2804 · La notte prima della finale
- **Quando:** dopo la vigilia della finale (coppa del club o Nazionale), al massimo una volta ogni 24 settimane, dal registro delle scene (`vigilia.notte`, tre varianti di dialogo). Prende il posto dell'ultima scheda della vigilia («tifosi»), i cui messaggi si leggono sul telefono.
- **Cosa si vede:** camera d'albergo, due letti, lo stadio acceso dalla finestra, il compagno di stanza vero (l'amico della rosa, altrimenti uno non in conflitto; in Nazionale un convocato).
- **Scelte:** parla con lui (intesa +3, morale +2) · rispondi ai messaggi (morale +5, stanchezza +3) · spegni e dormi (stanchezza −5). Riga di diario. «Salta» non cambia niente.
- Rosso `__CPM_NO_G2804`, guardiano `npm run notte-2804`.

## 2805 · L'ultimo giorno di mercato
- **Quando:** nella notte del mercato (giro 867), alle 23 con un'offerta aperta, al massimo una volta ogni 60 settimane (`mercato.ultimo`).
- **Cosa si vede:** il salotto di casa, il procuratore in viva voce, l'orologio a muro che corre verso mezzanotte, la valigia accanto al divano.
- **Scelte:** «Parto» prende il manico della valigia e apre l'offerta vera (la firma resta li') · «Resto qui» la rifiuta, fiducia del mister +2 e riga di diario. La fiducia ha il tetto dei risultati del giro 2099: se non puo' salire, l'etichetta non compare. «Salta» lascia l'offerta aperta.
- Rosso `__CPM_NO_G2805`, guardiano `npm run mercato-2805`.

## Misure
- Pelle, cinque carnagioni a schermo contro il ritratto: albergo 2,0-6,9 (mediana 3,9), salotto 4,4-10,3 (mediana 4,9).
- Gomiti 55-83 gradi, polsi 35-58; mano sul manico della valigia a 2,9 cm.
- Memoria, nove aperture sulla stessa pagina: 18,1 · 18,7 · 18,9 MB e 18,2 · 19,2 · 19,2 MB; tutti i contesti grafici chiusi.
- Pantaloni da seduti: la fascia fra le cosce faceva una toppa scura a bordo strappato e righe sottili contro il sedile (`_seduta2804`, solo in queste due scene).

## Strumenti e limiti
- Foto: `foto-2804.mjs` (`CPM_SCENA=mercato` per il salotto), pelle: `pelle-2576.mjs notte2804,mercato2805`.
- La toppa sui pantaloni riguarda anche le altre scene con persone sedute in tuta: qui non toccate. Voce nuova: usare `_seduta2804` anche li'.

## Prove
Verdi: notte-2804, mercato-2805, test:logic, design-system, save-compat, career-critical, griglia-mobile, notte-867, convocati-2461, festa-848, regia-2593, scelte-2569, memoria-2576, mappa-unica, asset-pubblici.
Rosse gia' prima di questi giri, con lo stesso esito sulla base: cessione-870 (si aspetta fiducia +4, ma il tetto dei risultati del giro 2099 la ferma a 69) e regia-2596 (etichetta sopra il testo).
