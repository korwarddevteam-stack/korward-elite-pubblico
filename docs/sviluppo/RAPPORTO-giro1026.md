# Giro 1026 · PO-1215 — Spogliatoio: chi parla e chi è seduto sta fermo (+ mani del mister in ufficio)

Richieste di Antonio (15/12):
- «Quando parla qualcuno nello spogliatoio non deve muoversi con le gambe, deve stare fermo sul posto» · «Anche chi parla».
- Aggiunta nello stesso giro (dal coordinatore): «Le mani si muovono in maniera compulsiva ed attraversano il tavolo» (ufficio del mister, verifica trimestrale), con la scelta già data: «Sì, solo le mani dalla scrivania». Al treno: decidere se dare a questa parte un PO a sé.

## Causa misurata (sonda `tests/visual/misura-1026.mjs`, corpi accesi, telefono 412x915)
Spostamento massimo dei piedi (ossa foot_l/foot_r, mondo) nella finestra in cui qualcuno parla:

| Scena | Chi | Prima | Dopo |
|---|---|---|---|
| Sconfitta pesante | capitano che parla (clip `idle`: fa un passo) | 24,4 cm | 0 |
| Discorso del mister prima della partita | mister (`idle` + `rohr-clap-twice-hand-up`) | 19,4 cm, 16,8 cm in quota | 0 |
| idem, applauso da seduti | seduti (`sit-clap` muove i piedi) | 9 cm | 0 |
| Variante «capitano» | mister + capitano | (come sopra) | 0 |
| Variante «cerchio» | mister | (come sopra) | 0 |
| Sconfitta, «Prendi la parola» | tu in piedi che parli | idle pieno | 1,8 cm (assestamento dopo l'alzata) |

Ufficio del mister: la pelle delle mani (vertici skinnati, dentro l'impronta della scrivania) stava **6,5 cm dentro il piano anche da ferma** (pollice e punte piegate dalla clip seduta, mano inclinata in giù) e **fino a 11,5 cm** durante il gesto del giro 992 (avambraccio che sale e ridiscende, 1,07 m di strada della mano destra in 9 s: il «compulsivo»).

## Cosa cambia (solo `src/16-scene-3d-cerimonie.jsx`)
1. **Gambe ferme** (`_g1026`, `GAMBE1026`, `parti1026`, opzione `gambe` di `suona` in `Spogliatoio854`): chi parla e chi è seduto ha due azioni a tracce disgiunte, le gambe (bacino, cosce, polpacci, piedi, ik dei piedi) da una posa ferma (`idle` o `sit-to-stand` in pausa) e il resto dalla clip che suona. Busto, braccia e testa respirano e gesticolano come prima (gesto del capitano 884, sguardi 891/992, applausi). Stessa idea del mister in tuta fermo del 7.999.299, ma solo sulle gambe.
2. **Ufficio**: il gesto del mister seduto (992) è spento; le mani restano ferme. `_maniScrivaniaUff` appoggia le mani davvero: mano in piano, polso 4 cm sopra il piano, dita distese, lato del pollice alzato (appoggio sul taglio del mignolo). Pelle: dita +0,2 cm · palmo +1,2 cm · pollice +0,9 cm sopra il piano.
3. Testimoni: `__CPM_G854.gambe1026`, `__CPM_UFF862.mani1026` (punto più basso delle ossa e della pelle delle mani, strada della destra).
4. Rosso `window.__CPM_NO_G1026` = com'era (gambe dalla clip, gesto del mister e vecchia posa delle mani).

## Cosa NON cambia
Festa nello spogliatoio (balli, gavettone, selfie), camminata verso il tunnel, l'alzata dell'eroe, il cerchio dopo il discorso, i tempi delle scene, lo sguardo del mister in ufficio. Nessun salvataggio toccato, GAME_VERSION non toccata.

## Controlli
- **Nuovo guardiano `npm run spogliatoio-1026`** (riga in MAPPA src/16): verde = piedi 0 cm in sconfitta/mister/capitano, mani in ufficio a +0,2 cm e strada 0; rosso = capitano 24,8 cm, mister 18,9 cm, mani −11,5 cm e strada 1,08 m. VERDE (anche dopo l'allineamento a main 7.999.368).
- `gesti-sguardi-992`: VERDE. Il braccio dell'ufficio ora arma `__CPM_NO_G1026` (il gesto esiste solo lì, per scelta di Antonio); le mani ferme le giudica spogliatoio-1026.
- `spogliatoio-854`, `spogliatoio-879`, `gesti-884`, `scene-spogliatoio`, `ufficio-862`, `mister-tuta`, `test:logic`, `save-compat`, `mappa-unica`: VERDI.
- Non girati qui (al treno su GitHub Actions): gate completo, partita-vera, career-critical, il resto della mappa.

## Foto (412 px, prima | dopo)
- `docs/sviluppo/giro1026/1026-ufficio-prima-dopo.jpg`: prima la mano alzata a metà gesto, dopo le mani ferme sul piano.
- `docs/sviluppo/giro1026/1026-sconfitta-prima-dopo.jpg`: un fotogramma del capitano che parla (un fotogramma non mostra il movimento: il numero è nella tabella).

## Aperto
- Non posso confermarlo sul telefono: in headless il tempo di scena è lento, ma la misura è sulle ossa e non dipende dagli fps.
- Il gesto del mister seduto (992) resta nel codice solo col rosso: se Antonio un giorno vuole gesti misurati in ufficio, vanno rifatti sopra il piano.
