# Giri 2940-2943 · PO-3167-3170 — grafica omogenea nel filo

Richiesta (Antonio, 26/12 08:26 UTC): «Occhio solo a rendere graficamente tutto omogeneo a volte ci sono vecchie schermate».
Vale solo a filo acceso (`?filo=1`); a filo spento non cambia niente.

## Cosa cambia
- Testata unica `Testa2940` (colori del club) su Opzioni, offerte iniziali, fine Primavera, avvisi e finestre; tasti `_tasto2940`.
- Emoji → disegni (`Emo2940`, tabella `_ALTRI2940` in src/11); senza disegno resta il segno neutro.
- Tavolozza unica `_tinte2943`: via viola, indaco, azzurri e gialli fuori da TINTE; niente maiuscolo forzato fuori dai titoli.
- Addio: cerimonia e lettera sul fondo del club, un solo tasto principale. Video d'apertura: tasti come il resto.
- Svincolato: la finestra si chiude con «Chiudi» (il tasto Indietro del telefono la riconosce).

## Regole
- Una testata nuova usa `Testa2940`; un'emoji nuova vuole la riga in `_ALTRI2940`; un colore nuovo sta in TINTE.
- Guardiano `npm run coerenza-2943` (9 schermate, verde + rosso `__CPM_NO_G2943`).

## Controlli
Verdi: coerenza-2943, filo-2794, squadra-2795, profilo-2810, affari-2796, indietro-2797, salto-2797, finestra-230, procuratore-253,
testa-1266, design-system, mappa-unica. Filo spento: 30 pagine su 30 identiche alla 7.999.737 (tre salvataggi, impronta dell'HTML).
Non girati: gate completo, carriera, treno grande.
