# Giro 1037 (PO-1233) · «Sta roba è nascosta, me ne sono accorto per caso»

**Richiesta di Antonio (16/12):** le storie in Home («L'errore che hanno visto tutti», «La corsa al capocannoniere», «Duello capocannoniere», «La tua settimana», «Giovane promessa») stanno in fondo, chiuse in fisarmonica, e non si notano. Due doppioni: il titolo della saga ripetuto dentro la card, e il Duello che sembra la stessa cosa.

## Cosa ho cambiato (src/18, Home)
- **La saga a puntate** («La corsa al capocannoniere», puntata N di M, con i tasti di scelta) e **il capitolo dell'età** («L'errore che hanno visto tutti», «Nel pieno della carriera», «L'ultimo tratto») salgono nel blocco **«⚡ Da decidere»** in cima alla Home (quello del giro 199/335), aperti, con il segno **«✨ Nuova storia»**. Stesso stato e stessi pulsanti di prima: cambia solo il posto.
- **Doppione 1:** dentro la card della saga l'occhiello ripeteva il titolo («La corsa al capocannoniere» due volte). Tolto: restano il titolo e i pallini delle puntate.
- **Doppione 2 (Duello):** il Duello è una cosa diversa (classifica marcatori col rivale, senza scelta), quindi resta dov'è; da chiuso ora mostra il distacco («a -3», «pari», «a +2»), così non sembra più la saga. Se Antonio preferisce toglierlo quando la saga è attiva, è una riga.
- Non toccati: «La tua settimana» e «Giovane promessa» (non chiedono una scelta, restano in fisarmonica).
Rosso `__CPM_NO_G1037`: com'era prima.

## Misura (guardiano `npm run storie-1037`, verde + rosso)
Salvataggio con la saga attiva, 412 px: verde = la storia sta in «Da decidere», segno presente, i due tasti visibili, titolo nella card 1 volta, sopra il tasto principale. Rosso = niente di tutto questo (bocciato).
Regressioni girate: `home-199` e `home-335` verdi (il blocco «Da decidere» regge anche col rosso), `design-system` verde.

## Foto
`docs/collaudo-grafico/g1037/dopo.png` (Home a 412 px: sponsor + nuova storia in cima). `prima.png` è la stessa schermata col rosso: la storia non compare in alto (era in fondo, chiusa).

## Limiti dichiarati
- Il «Nuova storia» indica una storia in attesa di scelta, non «mai vista prima»: sparisce quando scegli.
- Non ho girato catena completa e mappa: le gira il treno.
