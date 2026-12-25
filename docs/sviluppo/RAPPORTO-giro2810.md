# Giro 2810 · «Attributi» e «Storia e trofei» del filo

Voce nuova: PO-3037 (Attributi) e PO-3038 (Storia e trofei), dentro la nuova interfaccia «Il filo» (giro 2794). Interruttore: quello del filo. Spento, il Profilo è identico.

## Cosa cambia col filo acceso
- **Attributi**: otto valori, ruolo, piede e statura, «Dove cresci» (il lavoro vero dell'allenamento settimanale, preso dal criterio di `weeklyGrowthFields`, e il piano del personal trainer) e il posto in squadra. Tutto in una schermata.
- **Storia e trofei**: prima la bacheca, poi le porte Stagioni, Record, Imprese, Diario, Persone, Tifosi; dai 32 anni «Fine carriera».
- Ogni porta apre una pagina breve con titolo e «‹ Storia». Il tasto Indietro di Android torna di un passo.
- Il resto del Profilo non è copiato: `Profilo2810` (src/17) sfoglia l'albero già costruito e mostra i pezzi della pagina aperta. Un pezzo nuovo che nessuna pagina nomina finisce in «Diario» e fa cadere il guardiano.
- Fuori di proposito, perché hanno casa altrove: numeri della stagione (Tu), contratto, mercato e prestito (Affari), avviso di squalifica.

## Misure
- 4 salvataggi × 384×758, 412×915 e testo grande: 78 porte aperte, nessuna pagina principale da scorrere a testo normale (margine da 18 a 314 px sopra la prossima mossa). Col testo grande scorre un poco solo a fine carriera (18 trofei).
- Spento: HTML del Profilo identico carattere per carattere alla base 878a4b78 su due salvataggi (stagione 6 e 12).
- Verdi: `profilo-2810` (verde e rosso), `filo-2794` verde (130 porte), `mappa-unica`, `design-system`, `asset-pubblici`. Non girati: treno, gate completo.

## Da sapere
- I messaggi a comparsa in alto coprono per qualche secondo titolo e tasto indietro.
