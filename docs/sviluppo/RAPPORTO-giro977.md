# RAPPORTO giro 977 — «Con un'offerta aperta la tab Classifica dice la stessa classifica dell'offerta» (PO-1126)

**Ramo** `claude/project-thread-mfnvxr` · base main c0698b7 · `GAME_VERSION`/`SAVE_VERSION`, `docs/governo` non toccati · modello: Sonnet.

## Decisione applicata
Antonio, 09/12 (giro 927, scheda): la tab Classifica mostra la classifica riallineata quando c'è un'offerta aperta.

## Causa misurata
Anteprima dell'offerta e firma usano `legaDopoTrasferimento212` (giornate passate riaccoppiate, giro 927); la tab Classifica delle altre leghe
usava `calcWorldStandings` (classifica del mondo). Nei casi misurati dal guardiano la tabella del mondo differisce da quella dell'anteprima
in 3 casi su 3 (3 club/settimane); nel giro 927 era il 55% dei salti, il 84% delle righe degli altri club.
Esempio (Lega A, settimana 20, offerta FC Zebre): tab **prima** ZBR 3º con 39 punti dietro RSN e NRZ; offerta e firma dicono «1ª su 18, 39 punti».

## Cosa cambia (solo `src/18`, `getRows` della tab Classifica)
Se la lega scelta nella tendina è quella del club di un'offerta aperta (non rinnovo, lega diversa dalla tua), la tabella è `newStandings`
di `legaDopoTrasferimento212` (la stessa dell'anteprima). Senza offerta aperta, o in qualunque altra lega: classifica del mondo come prima.
Testimone `__CPM_G977` (solo con `__CPM_REC`). Rosso `__CPM_NO_G977` = classifica del mondo.

## Cosa NON cambia
Anteprima, firma, calendario, la tua lega, salvataggi (nessun campo nuovo), la classifica delle altre leghe senza offerta aperta.
Con l'offerta chiusa o rifiutata la tab torna alla classifica del mondo (la tabella mostrata è una derivazione, niente è salvato).

## Controlli
| Controllo | Esito |
|---|---|
| `classifica-977` verde | ✅ 3/3: tabella della tab = anteprima (id:punti:giocate, stesso ordine), e in tutti e 3 la classifica del mondo è diversa |
| `CPM_ROSSO977=1` | ❌ atteso, 3/3 senza la tabella riallineata, esce 1 |
| `classifica-919` · `anteprima-212` · `offerta-633` | ✅ verdi |
| `career-invariants` · `save-compat` · `test:logic` · `tripath-chokepoint-test` | ✅ |
| `mappa-unica` (riga MAPPA `src/18-` con `classifica-977`) | ✅ |
| `build-src` + `check-src` | ✅ (HTML ricomposto) |
| `classifica-259` | ❌ **statico: residuo `15:2125`** (un `.sort` su `pts` in `src/15`, riga non toccata da me; verde/rosso dinamici regolari). Non lo riparo: fuori ambito, serve una voce a parte |

Non girati: gate visivo 14/14, `partita-vera`, catena completa (restano al trenino/Actions come da regole del progetto).

## Foto
`docs/sviluppo/giro977/classifica-prima-dopo-412.jpg` (412 px, Lega A settimana 20, offerta FC Zebre): a sinistra prima (ZBR 3º), a destra dopo (ZBR 1º, 39 pt come nell'offerta). Il modale dell'offerta è nascosto solo per la foto (copre la tab).

## Aperto
- `classifica-259` rosso statico su `src/15` riga 2125 (da verificare se è su main anche prima del giro: nel mio diff non c'è).
- Con l'offerta aperta il modale copre la tab: la tabella si vede solo chiudendo/riaprendo; la scelta di Antonio non chiedeva altro.
