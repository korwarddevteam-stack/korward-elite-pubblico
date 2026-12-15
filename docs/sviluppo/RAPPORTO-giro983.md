# Rapporto giro 983 · PO-1101 — pochi stranieri nella Primavera

Antonio, 15/12 12:30 sulla scheda: «Tienili, pochi».

**Causa misurata.** Dal giro 886 `slotStranieri886` (src/09) dava 2-5 stranieri a ogni rosa, Primavera comprese (540 rose Primavera su 15 stagioni: stranieri = 13,3% dei posti, 4 per rosa nei casi misurati).

**Cosa cambia.** Per i club `isU18` la quota è **1 o 2 stranieri** (fisso per club, dall'hash: 1/2 alla pari), cioè 21-22 giocatori su 23 del paese del club. Misurato su 540 rose Primavera: **5,8% dei posti** (720 stranieri su 12.420), nessuna rosa oltre 2. Prime squadre invariate (2-5).

**Cosa NON cambia.** Gli slot scelti sono un sottoinsieme di quelli di prima (stesso mescolamento, meno elementi): ogni altro nome resta uguale, spogliatoio e slot 10 identici, nazionali senza stranieri, nessun campo nel salvataggio, SAVE_VERSION e GAME_VERSION non toccati. Nessuna modifica grafica, quindi niente foto.

**Controlli.**
- `npm run stranieri-886` verde (4.320 rose; Primavera 1-2, prime squadre 2-5, chi c'era resta); rosso 886 atteso (0 stranieri); **rosso nuovo `__CPM_NO_G983`** (`CPM_PROVA_ROSSO983=1`): Primavera tornano a 2-5, cade A/P (63 rose su 108 sopra 2).
- `save-compat` 15 pass / 0 fail. `maglie-639` verde.
- `mappa-unica` verde (il guardiano ha già la sua riga, giro 886).
- `build-src` + `check-src` identici.
- **Non girati:** `nomi-368` (supera il tetto di 4 min in sessione, sta nelle partite vere → lo giudica il trenino), `test:logic`, `career-critical`, catena completa, `partita-vera`. Non posso confermare che siano verdi.

**Aperto.** Quota scelta da me (1-2): se la vuoi 0-1 o 2-3 è una riga in `slotStranieri886`.
