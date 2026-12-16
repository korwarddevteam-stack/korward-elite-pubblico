# Giro 1030 (PO-1220) — revisione grafica delle schermate, lotto 1

## Misura di partenza
Griglia mobile (`tests/visual/griglia-mobile.mjs`, 412x915, Chromium headless, 14 schermate): overflow 0, testo sotto 10 px 0/2051, contrasto sotto soglia 0/2012 (esclusi per gradiente ed emoji: vedi REPORT). Il gioco ha **un solo tema** (scuro, dalla 7.947): non esiste un tema chiaro da fotografare.

## Difetto n.1 (impatto massimo): commento di codice stampato a schermo
In `src/18-career-app.jsx` (2 punti, righe ~7810 e ~8592, introdotto dal giro 1019) un `/* … */` stava come figlio JSX nudo: Babel lo rende come testo. Risultato sulla 7.999.381: la frase «/* nello stesso aggiornamento: la presentazione sotto non si scopre fra le due scene */» in cima a **ogni** schermata di carriera (Home, Stagione, Club, Carriera, Agente, Ufficio). Stessa classe della lezione 7.529.
- Correzione: `{/* … */}` nei due punti. Nessun'altra logica toccata.
- Foto prima/dopo: `docs/collaudo-grafico/g1030/lotto1-commento-prima-dopo.png`.
- Guardiano: `npm run commento-1030` (statico, ~3 s). Verde = 0 commenti nudi; sul sorgente vecchio trova 2; braccio rosso (iniezione di un commento nudo) trovato 1/1. Riga nella MAPPA su `src/`.

## Controlli
design-system verde · test:logic verde · save-compat 15/15 · griglia-mobile uscita 0 (stessi numeri). Memoria e fluidità: la modifica toglie due nodi di testo, nessun lavoro per fotogramma; non ho misura dedicata, non cambia il percorso di rendering. NON girati qui (toccano il treno): career-critical, mappa intera.

## Cosa NON cambia
GAME_VERSION, docs/governo, scene 3D.

## Lotto 2 — bersagli del dito (misura, nessuna correzione necessaria)
Aggiunta alla griglia mobile la misura «bersagli sotto 44 px» (`R.piccoli` in dati.json): bottoni, link e campi visibili col rettangolo OPPURE l'estensione `::before/::after` (lo strato `tocco213` del giro 213) sotto 44 px. Prima stesura senza l'estensione: 108 «difetti» (toggle 24x42, strisce «Sostieni/Idee» 27, righe di Ufficio 31) tutti falsi, perché il tocco vero è già esteso a 44. Con l'estensione: **0 su ~500 elementi interattivi in 14 schermate**. Quindi nessuna modifica al gioco; la misura resta come metro. Taratura della griglia 13/13.

## Lotto 3 — Stagione · Coppe (stato vuoto «Nessuna coppa in corso»)
Occhio da designer: tre paragrafi grigi da 12 px in riquadri piatti con emoji minuscola, senza gerarchia e senza il «quando» a colpo d'occhio. Ora (componente `AnteprimaSezione`, src/11): riquadro con bordo, emoji in tessera 40 px, titolo 13 px, **chip «quando»** (Sett. 9·19·28·35 · Sett. 5-15 + eliminazione · Da sett. 20), testo 12 px con più aria. Stesso componente per l'anteprima delle coppe da Primavera/U18. Foto: `docs/collaudo-grafico/g1030/lotto3-coppe-prima-dopo.png`. Guardiano statico `npm run anteprima-1030` (verde + rosso `__CPM_NO_G1030B`), in MAPPA su src/. Griglia dopo: overflow 0, contrasto 0/2006, sotto 10 px 0. design-system, save-compat, mappa-unica verdi. Memoria/fluidità: solo markup statico, nessun lavoro per fotogramma; non misurato a parte.

## Lotto 4 — Ufficio · Staff privato
Ogni membro dello staff era una riga con filetto, con l'icona isolata al centro lontano dal titolo. Ora è un riquadro (fondo surface2, bordo, bordo oro se attivo), icona allineata al titolo; la larghezza del testo resta invariata (il primo tentativo con tessera da 36 px stringeva la colonna e l'ho scartato). Foto: `docs/collaudo-grafico/g1030/lotto4-ufficio-prima-dopo.png`. Verdi: design-system, livello-79, trainer-288, acquisti-281, patrimonio-303, griglia (overflow 0, contrasto 0/2006). Guardiano: `anteprima-1030` esteso (verde + rosso). Non ho toccato la logica dello staff.

## Lotto 5 — contrasto sui fondi a gradiente (Home «Come si inizia»)
La griglia escludeva i fondi a gradiente (49 nodi su 14 schermate a 412). Ora li misura sul PEGGIORE fra le tinte dichiarate del gradiente (`nGradMisurati`/`nGradSotto`/`gradPeggiori` in dati.json). Risultato: 47 su 49 ok; **3 sotto soglia** nella Home: le cifre 1-2-3 di «Come si inizia» (inchiostro scuro su `oroCornice`, tratto #9c6a12: 4,09:1 contro 4,5). Corretto: tinta unica `TINTE.oro`, stessa aureola. Dopo: 0 sotto soglia su tutte le schermate (con e senza gradienti). Limite dichiarato: legge le tinte dei gradienti, non i pixel; le immagini (url) restano escluse. Foto: `docs/collaudo-grafico/g1030/lotto5-home-cifre-prima-dopo.png`. Guardiano: `anteprima-1030` esteso (verde + rosso). Verdi: design-system, home-199, crea-home-295, taratura griglia 14/14.

## Lotto 6 — Opzioni, cursori del volume
Occhio da designer + contrasto non testuale: il tratto pieno dei cursori era rosso scuro (#8e1f33) sulla scheda (~1,7:1, sotto il 3:1 dei componenti) e il tratto vuoto era bianco abbagliante in un'interfaccia scura. Ora `accentColor` oro e `colorScheme: dark` (parte vuota scura): src/19. Foto: `docs/collaudo-grafico/g1030/lotto6-opzioni-prima-dopo.png`. Guardiano statico: `anteprima-1030` esteso (verde + rosso). Verdi: design-system, griglia; accessibilita-234: il braccio verde passa (cursori 49 px, comandi audio 13/13), ma l'esito finale è ✗ perché il clone è shallow e non trova la base `ea02adf0^` (prova del manifest «non giudicato (git)»), non per questa modifica. Non posso confermare che sia verde sul treno.

## Lotto 7 — pagina intera, tablet/PC, partita 2D (solo revisione, nessuna modifica al gioco)
- Strumento: `CPM_PAGINA=1` (+ `CPM_ALTEZZA`) nella griglia mobile fa la foto della pagina INTERA (l'app scorre in un contenitore interno: si allunga la finestra). Usato a 412 su 14 schermate (Home 2541 px, Profilo 1940, Ufficio 2038).
- Parti sotto la piega (Home, Profilo, Ufficio, Agente): gerarchia e riquadri coerenti, nessun difetto nuovo oltre ai lotti già fatti. Osservazione: la Home è lunga (circa 10 fisarmoniche in coda); è una scelta di prodotto, non la tocco.
- Tablet 820 / PC 1280: la colonna dei contenuti è larga (~930 px a 1280) e le righe di testo da 12 px diventano lunghissime (es. testo dello sponsor su una riga sola). Esiste già la classe `.cpm-leggi289` (62ch) ma è applicata solo in alcuni punti. **Proposta, non fatta** (tocca il layout deciso dai giri 156/289/292 e serve il loro guardiano `pc-tablet-292`): limitare a ~760 px la colonna sopra i 1024 px e applicare `.cpm-leggi289` ai paragrafi lunghi delle card della Home.
- Partita 2D (HUD, scelta, post-partita) a 412: nessun overflow, 0 sotto 10 px, contrasto 0 difetti; resa coerente. Foto: `docs/collaudo-grafico/g1030/partita-2d-412.png`.
- Scena 3D (festa a fine partita, solo l'angolo della foto del banco): i corpi sembrano a bassa definizione; NON posso dire se sia il banco headless senza i corpi veri. Da giudicare dal giro 1029 con i corpi accesi.

## Lotto 8 — colonna da PC a ~760 px (ok del coordinatore)
`.cpm-career` sopra i 1024 px: max-width 680 px css (= ~760 a schermo, perché `.cpm-scroll` ha zoom 1,12; il primo tentativo a 760 css dava 852 a schermo), centrata (src/19, rosso `__CPM_NO_G1030D`). Prima 1180 css (~925-1000 a schermo, 150 caratteri per riga). Foto prima/dopo a 1280: `docs/collaudo-grafico/g1030/lotto8-pc1280-*.png`; a 412 nulla cambia (regola sopra 1024). Verdi: pc-tablet-292 (verde + rosso), pc-289, anteprima-1030 esteso. **Non ho applicato `.cpm-leggi289` ai paragrafi**: a 62ch (~400 px) in una colonna da 760 il testo occuperebbe poco più della metà e lascerebbe vuoto il resto; con la colonna già stretta le righe sono ~100 caratteri. Non ho rifatto la griglia completa a 412 dopo questa modifica (regola solo ≥1024): `pc-tablet-292` conferma «telefono identico».

## Club
Ho guardato la schermata Club: gerarchia e riquadri già coerenti, nessuna modifica proposta ora.

## Aperto
- «Giornata 99 di 1» nella Prepartita: probabile artefatto della giornata iniettata dalla sonda, da verificare nel gioco vero.
- Contrasto sui fondi a gradiente (ESCLUSI dalla griglia: 16 nodi nel Profilo, 18 nella Nazionale, 9 in Classifica): serve una misura a pixel, non l'ho ancora fatta.
- Scene 3D: nessuna segnalazione da questo giro finora (non le ho valutate).
