# Giro 1305 · PO-1532 — Offerta di mercato: il nome del club che offre non si spezza più a metà parola

**Area:** finestra dell'offerta ufficiale / proposta di rinnovo (src/18, fascia `offerta-v2`).

## Misura (prima)
Il nome del club nella fascia andava a capo con `overflowWrap: anywhere`. Aperta l'offerta vera (`forceOffer`) per **tutti i 252 club**:
| taglia | nomi spezzati a metà parola |
|---|---|
| 360x800, testo +30% | 58 (es. «FC SAMPIERDA / RENA», «FC NERAZZUR / RI») |
| 360x800, testo normale | 7 (Biancocelesti, Sampierdarena, Wolverhampton, Paris Île-de-France…) |
| 412x915, testo normale | 1 (Paris Île-de-France) |

## Correzione
Il nome passa da `NomeSquadraRighe1304` (giro 1304, src/11): la stessa scala dei nomi del gioco (intero → senza sigla → nome corto →
abbreviato) su **due righe**, mai una parola a metà. Esempio a 360 px col testo grande: «SAMPIERD.» su una riga invece di tre righe
spezzate. Stesso stile (carattere TV, maiuscolo). Rosso `__CPM_NO_G1305`.
`__CPM_CAREER.forceOffer(id)` accetta ora il club (solo per la sonda; senza argomento è come prima).

## Dopo
252/252 offerte in tutte e tre le taglie: 0 spezzati, 0 oltre due righe, 0 fuori dalla colonna.

## Guardiano
`npm run offerta-nomi-1305` (`tests/visual/offerta-nomi-1305.mjs`, verde + `--rosso`), nelle righe MAPPA di src/1[17] e src/18.
Foto prima/dopo: `giri/giro1305/offerta-nome-prima-dopo.jpg` (cartella del progetto).

## Controlli girati
offerta-nomi-1305 verde 3/3 · rosso CADE · offerta-1247 verde+rosso · offerta-249 verde · test:logic 81/81 · design-system OK · mappa-unica OK.
finestre-150: rosso solo su «ivPost» al PC (velo dell'intervista post partita), l'offerta è ✓ in tutte le taglie: non legato a questo giro.
testo-160: 2 rossi sulla schermata Ufficio («Ufficio»/«Patrimonio» sovrapposti), l'offerta è pulita: non legato a questo giro.

## Fuori ambito
Contenuto e tasti dell'offerta, confronto «Oggi → nuovo club», altre schermate con nomi di club (thread delle schermate).
