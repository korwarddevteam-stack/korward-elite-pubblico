# Giro 1095 · PO-1325 — scene coi bambini credibili

Richiesta di Antonio (20/12 23:05): «Le scene con i bambini devono essere credibili!»

## Censimento (412x915, corpi accesi)
- **Reparto pediatrico e scuola calcio (impegni):** tutti i bambini avevano LO STESSO volto, quello del corpo adulto (~40 anni, rughe, barba grigia ripulita solo in parte), stesso taglio di capelli; erano di spalle alla camera e quelli esterni uscivano dal quadro sul telefono; pigiami con calzettoni a strisce.
- **Ingresso in campo:** i bambini per mano ai giocatori erano corpi adulti rimpiccioliti a 1,25 m (testa da adulto).
- **Autografi:** dal giro 1023 solo tifosi adulti, nessun bambino.

## Pezzi
1. **Volti** (src/01 `VOLTI_BIMBI1095`, src/16): ogni bambino prende un volto di figurina giovane e senza barba (49 volti scelti a mano, carnagioni diverse, mai ripetuti nella scena) con capelli e pelle; quando la testa cotta arriva viene rimodellata da bambino (`_bimboCotto1095`, viso più corto e rotondo, misura più leggera sui volti veri).
2. **Inquadratura e pose** (src/16 `_inquadra1095`, posizioni `_p1095`): la camera arretra sulla sua retta finché ogni corpo sta nel 94% del campo orizzontale; bambini disposti a semicerchio e girati verso la camera; letto spostato in quadro; calzettoni del pigiama lisci.
3. **Ingresso in campo** (src/12): proporzioni da bambino (`SCALE1234`) ai 22 accompagnatori, riapplicate dopo il mixer.

## Misure
- Guardiano `npm run bimbi-1095` (`bimbi-1095-g.mjs`): A volti tutti diversi · B teste cotte e rimodellate · C tutti in quadro a metà e fine carrellata (fase fissata su `stato.t0`) · D bambini verso la camera (≤110°).
  Verde 3/3, anche con 6 pagine in parallelo; rosso `__CPM_NO_G1095`: A, B, C, D cadono (scarti fino a 137°, 3 corpi fuori quadro nella scuola).
- `impegni-863`: J ora accetta il volto di figurina (il rosso C torna ai bambini di prima); verde, rossi B e C vedono il difetto.
- `bambini-294` verde con rosso visibile; `bambini-236` club e nazionale verdi (il braccio rosso nazionale non è finito nei 10 minuti); `test:logic` e `save-compat` 15/15 verdi.
- Foto prima/dopo: project-files `giri/giro1095/`.

## Fuori
- Statura dell'eroe misurata 2,06 m sui vertici (capelli compresi?): non indagata.
- Calzettoni del pigiama: righe ancora appena visibili da vicino.
- Mascotte all'ingresso: il guadagno si vede poco a quella distanza.
