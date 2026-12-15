# Giro 995 — controlli lunghi rigirati (versione 7.999.347, main c5bdb8a)

Nessun file di gioco o di controllo toccato: sono solo misure. Girati nella sessione (GitHub Actions fermo).

## 1. ball-jump-census con i tetti nuovi (PO-1073)
- Braccio verde (tetti buildup-volo 28, continuo 23): **verde** («misura valida»). 26/26 scene su 4 partite, 5.657 fotogrammi, 31 salti, **velocità 0**, vero-scoperti 0, non giudicati 0. Durata 820 s a 2x, GLB acceso.
- Braccio rosso `CPM_NO_G825=1` (34 per tutti): anch'esso verde, 30 salti, stesse classi.
- **Cosa significa:** i due bracci non si distinguono perché nessuna velocità sale sopra 28 (buildup-volo, max misurato 22,0) né sopra 23 (continuo, max 18,2): il tetto nuovo è più stretto ma non viene mai toccato da queste 26 scene. Il rosso quindi non «cade» da solo sul gioco com'è; la prova che i tetti nuovi mordono richiede una velocità provocata fra 28 e 34 (non fatta qui). Dichiarato, non abbassata nessuna soglia.
- Il resto: 2 salti su 31 senza stacco nero vivo (scena scoperta, 11,4 e 12,7 u), già noti come classe «dentro la maschera»; non cambiano il verdetto.

## 2. career-matrix (PO-1194), tetto portato a 25 min (`CPM_TIME_LIMIT_MS=1500000`)
- Seed 30-35, 3 stagioni ciascuna: 277 s totali, 6 carriere. 1 comando fallito (seed 30, `renew-click-blocked` a stagione 5 senza contratto): **non riproducibile**, il bottone «Negozia rinnovo» era l'elemento in cima; rigirato il seed 30 a 5 stagioni da solo: 73 s, 0 fallimenti. Lo giudico instabilità della sonda sotto carico (girava insieme al censimento, 4 core), non difetto del gioco.
- Anomalie: 24 `offer-unreadable` (media: «forceOffer=true, club non identificato nel riquadro»), 6 `save-restore` (alta).
- **Difetto vero (voce nuova): `save-restore` a stagione 4, settimana 1, su tutti i 6 seed (6/6).** Dopo salva+ricarica `playedMd` cambia: in memoria resta `{s:3, md:[…]}` della stagione precedente, dopo il ricaricamento diventa `{s:4, md:[]}` (la migration di CareerApp, src riga ~64870, lo riallinea). Stessa famiglia del vecchio PO-176 (chiuso su 7.999.145): ricompare come variante al rollover di stagione. Tocco di gioco necessario: azzerare/riallineare `playedMd` al cambio stagione (non fatto qui).
- `offer-unreadable`: da guardare se è la sonda (non legge il nome del club nel riquadro forzato) o la UI; non giudicato.
- Il tetto: la matrice a 6 seed × 3 stagioni sta in ~4,6 min; la matrice intera (36 carriere) non è stata girata. Risultato pieno del seed 30 a 5 stagioni: `giro995/career-matrix-seed30-5stagioni.json` (42 anomalie: 40 `contract` media, 2 `save-restore`).

## Voci nuove proposte
1. **playedMd non azzerato al cambio stagione** (save-restore S4 W1, 6/6 seed) — difetto, Sonnet per la sonda + Opus se serve toccare la migration.
2. **offer-unreadable ×24** in career-matrix — da giudicare (sonda o UI).
3. Per provare il rosso di PO-1073 serve una velocità provocata 28-34 u/s su buildup-volo.
