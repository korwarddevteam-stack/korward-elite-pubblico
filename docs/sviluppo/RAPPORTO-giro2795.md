# Giro 2795 · «Rosa», «Club» e «Calendario» del filo

Voce nuova: PO-3022 (Rosa e Club) e PO-3023 (Calendario), dentro la nuova interfaccia «Il filo» (giro 2794). Interruttore: quello del filo.

## Cosa cambia col filo acceso
- **Rosa**: formazione tipo sul campo col modulo vero del club e il tuo posto in oro; rigori, punizioni e fascia in una riga l'uno; due porte: «Lo spogliatoio» e «Tutta la rosa».
- **Club**: stemma e prestigio, poi porte brevi: Mister, Presidente (progetto, rapporto, promesse, sponsor), Stadio (e curva), Bacheca, Stagioni del club.
- **Calendario**: si apre sulla settimana di adesso; i risultati sono raccolti in una riga (vinte, pari, perse, l'ultima) e si aprono con voto, gol e assist; poi le prossime cinque partite e «Altre N».
- Il tasto Indietro di Android torna di un passo.
- I pezzi sono quelli della scheda Club di sempre, sfogliati da `Club2795` (src/17). Un pezzo nuovo che nessuna pagina nomina finisce in «Stagioni del club» e fa cadere il guardiano.
- Tolti di proposito: obiettivi della stagione (stanno in Squadra) e la griglia delle 38 settimane (c'è la striscia di Adesso, e l'elenco è completo).

## Misure
- 4 salvataggi × 384×758, 412×915 e testo grande: 78 porte aperte. Rosa e Club stanno in una schermata a testo normale (Rosa con 7 px di margine a 384×758). Col testo grande Rosa scorre di 56-121 px.
- Spento: HTML di Calendario e Club uguale alla base 86ab7039 su tre salvataggi, tranne l'ora dell'ultimo salvataggio e gli avvisi di passaggio.
- Verdi: `squadra-2795` (verde e rosso), `filo-2794` e `profilo-2810` (solo il braccio verde), `mappa-unica`, `design-system`, `asset-pubblici`. Non girati: treno, gate completo.

## Da sapere
- `_vaiSez2794` (src/18) ora non ha più chi la chiama.
- Nel riquadro Fascia «Spogliatoio» mostra i decimali (89.3) anche a filo spento: non toccato.
