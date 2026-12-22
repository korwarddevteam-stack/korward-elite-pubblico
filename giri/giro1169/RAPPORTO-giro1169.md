# Giro 1169 · PO-1395 — Ufficio del mister: dettagli e realismo

**Richiesta (Antonio, 21/12 14:27):** «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici.»
Primo pezzo del giro sulle scene 3D fuori partita (un miglioramento per commit).

## Cosa si vedeva (riquadro vero: 412 px di larghezza, 42% dell'altezza dello schermo)
Muro a tinta unita, scrivania come una lastra scura che prende un terzo del quadro, nulla sopra la testa del mister,
finestra come una cartolina senza davanzale. Foto: `docs/sviluppo/giro1169/ufficio-prima.jpg`.

## Cosa cambia (src/16, `_arredi1169`, rosso `__CPM_NO_G1169`)
- Legno venato su fronte, fianchi e piano della scrivania (piano più lucido), due pannelli in rilievo sul fronte, bordo scuro sotto il piano, battiscopa in ottone.
- Boiserie bassa in legno sul muro di fondo fino alla fascia del club, con i montanti disegnati nella tela (una chiamata sola); intonaco con grana.
- Foto di squadra incorniciata sopra il mister (cornice dorata, passe-partout, tre file con la maglia del club, nome del club).
- Sottomano in pelle sotto le mani (1 mm sopra il piano: le mani restano dove sono), lampada da scrivania con paralume verde accesa, portapenne con tre penne, cornice di spalle.
- Davanzale sotto la finestra e un riflesso leggero sul vetro.
- Nessuna luce nuova: la resa della pelle dell'ufficio (giri 1043/1311) non cambia. Tutto procedurale, nessun file nuovo.
Foto dopo: `docs/sviluppo/giro1169/ufficio-dopo.jpg`.

## Misure (guardiano `npm run ufficio-1169`, due pagine nuove, verde e rosso)
| | verde | rosso (stanza di prima) |
|---|---|---|
| oggetti aggiunti | 26 | 0 |
| dettaglio del muro (gradiente medio, colonne fra lavagna e finestra) | 3,69 | 0,02 |
| dettaglio del fronte della scrivania | 1,78 | 0,02 |
| mani sul piano (m) | 0,026 | 0,026 |
| fotogrammi/s sul banco software | 25-27,7 | 32,7-35 |
| texture della scena | 2,32 Mpx | 1,69 Mpx |
| heap dopo due raccolte forzate | 41 MB | 40 MB |
Costo: +0,63 Mpx di texture, +1 MB di heap, fotogrammi 0,76-0,79 del rosso sul banco (software, solo confronto). Il filtro anisotropo è tenuto solo su piano e sottomano (guardati di sbieco): sugli altri costava 3 fotogrammi su 26.

## Guardiani vicini
- `ufficio-1311`: verde ROSSO già **senza** questo giro (Conti 8,5 > 7,5 identico con e senza `__CPM_NO_G1169`, due giri ciascuno). Non è di questo giro: da segnalare al treno.
- `ufficio-862`: braccio B rosso («dopo Salta finestra normale», domanda assente) identico con e senza `__CPM_NO_G1169`. Riguarda la finestra, non la scena: da segnalare al treno.
- `test:logic` 81/81, `mappa-unica` verde.
