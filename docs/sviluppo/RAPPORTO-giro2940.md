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

## Seconda passata a occhio (26/12, sopra 17a463ca)
Metodo: partita col dopo partita, finestre, interviste, offerte, premi, fine stagione S12 e apertura S13, stagione 6 dalla settimana 1 alla 34
(trasferimento, Coppa, rigori, notte del mercato), infortunato, scene di vita; 384x758, testo normale e +30%. Zero errori di pagina.
In piu' una misura del contrasto di ogni scritta contro il suo fondo (sotto 2,6): restano solo due tasti spenti.
- Finestra del mister in partita: le scelte erano diventate crema con premio e rischio chiari, illeggibili (difetto nostro del 2943). Ora riquadro neutro (`_v2943` in `_tasto2940`).
- Pannello delle mosse neutro (era blu); feste delle tappe in oro; ritiro sul fondo del club; un solo titolo (`_tit2943`) sopra le scene 3D.
- Recupero e coro non finiscono piu' sopra la premiazione e la fascia di fine primo tempo.
- Offerte di fine Primavera col tasto a tutta larghezza (testo grande); righe delle voci di mercato non piu' bianche.
Lasciata com'e': l'attesa delle scene 3D col cielo del club e il prato (giro 2756, chiesta da Antonio il 25/12 contro lo schermo nero).
