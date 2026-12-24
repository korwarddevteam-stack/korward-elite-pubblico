# Giro 1752 · PO-1979 — Lo spogliatoio da vicino
Antonio, 24/12 00:28: «migliora tutti i dettagli 3D».

**Difetti visti a 384 px.** Un terzo del quadro era soffitto grigio; armadietti marroni a tinta unita; asciugamani come tavolette; mobili senza ombra a terra; nella camminata dell'eroe un muro nudo.

**Cosa cambia** (`_spog1752`, src/16, chiamata prima dell'unione del 1177): isola di doghe con le luci sopra il tappeto; legno venato lungo ogni asse; fondo degli armadietti a doghe illuminato dal led; sportello con feritoie e serratura; asciugamani e maglie a pieghe, maglie sulla gruccia; lastre con fuga sottile; ombre di contatto; muro d'uscita con zoccolo di legno e scritta del club. Vale anche per festa, sconfitta e fascia.

**Misure** (384x758, due passate alternate): disegno 80,1 contro 71,8 ms (+12%, tetto +18%; una misura singola balla fra +5% e +27% sul banco); chiamate 79 contro 75; trame 7,5 contro 6,4 Mpx; memoria 56 contro 55 MB. Sotto la panca luminanza 9,9 contro 27.
Scartati: riflesso d'ambiente sul pavimento e venature sulle lastre (macchie finte).

**Guardiano** `npm run spogliatoio-1752`, rosso `__CPM_NO_G1752`. `spogliatoio-1177` ora giudica solo il suo giro (1752 spento nei due bracci).
**Vicini verdi**: spogliatoio-1177, 854, 1026, 879, soffitto-sf2, festa-882, festa-1185, mappa-unica.
**fascia-434 instabile, anche sulla base**: finestre settimanali casuali («L'Ultimo Ballo», «Il Dopo-Carriera») coprono il tasto e il controllo si interrompe (1 su 4 sul ramo e 1 su 4 sulla base, da solo). Quando arriva alla scena passa: 3 su 3 sul ramo, 3 su 3 sulla base. Una volta, con un altro controllo in corsa accanto, la scena e' uscita rossa sul ramo; da sola non si e' ripetuta e la condizione caduta non e' stata individuata.
