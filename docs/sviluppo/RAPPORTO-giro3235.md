# Giro 3235 · PO-3462 — L'intervista prima della partita nella sala stampa 3D

Richiesta (Antonio, 27/12/2026, foto dal telefono): «Perché intervista pre partita così?»

**Causa.** In src/18 la scena 3D (`_iv3d`) si apre per vittoria, pari, sconfitta, presentazione e settimanale. `prematch` non era nell'elenco e riceveva
il disegno generico `Quadro2797` (giri 2797/3093). Non era un caricamento fallito. Era l'unica intervista vera col disegno.

**Fatto.**
- `prematch` usa la stessa sala stampa (`SalaStampa1187`, non modificata), di chi ospita la partita e col logo della competizione (regola del giro 1360);
  finale in campo neutro = sala della competizione (`casa3235`).
- «Com'è andata» diventa «Intervista finita» in tutte le interviste; prima della partita «Domani in edicola» diventa «In prima pagina».
- Etichetta PRE-PARTITA: contrasto da 2,7 a oltre 4,5.
- Trovato durante la prova: il rilancio poteva chiedere «Cosa ti è piaciuto di te oggi?» prima di giocare. Ora usa il filtro del giro 1555.

**Guardiano.** `npm run prematch-3235`, dal percorso vero («Gioca»), verde + rosso `__CPM_NO_G3235`. Telefoni 384x758 e 360x640 con testo +30%.
Foto: project-files `giri/3235/prima-dopo.jpg`.

**Non provato.** Telefono vero; finale in campo neutro nel percorso della partita (la sala neutra è provata da sala-1360).
