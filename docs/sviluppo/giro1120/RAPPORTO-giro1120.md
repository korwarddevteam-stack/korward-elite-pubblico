# Giro 1120 (PO-1350 provv.) — pre-partita della Nazionale uguale al club

Richiesta di Antonio 21/12: «Colore pulsante gioca partita sbagliato e la schermata pre partita è leggermente diversa da quella con il club».
Foto a 412 px: `naz-rosso.png` / `club-rosso.png` (prima), `naz-dopo.png` (dopo).

## Differenze trovate (stessa `MatchdayCard`, stesso codice)
1. **Colore di «Gioca la partita»** — in Nazionale prendeva il colore del CLUB del giocatore (`_TP235.c`), non quello della squadra per cui gioca (Italia blu). **Corretto**: ora prende `homeTeam.c` / quello di `mySide`, come il «Gioca solo i momenti salienti».
2. **Riga del turno** — «Giornata 1/3» contro «Giornata 8 di 34» del club. **Corretto**: «Giornata 1 di 3».
3. Pillola della competizione: swatch verde 🌍 contro bandiera ⚽ del campionato — **voluto** (7.180: nelle coppe vale il colore della competizione).
4. Sotto lo stadio manca la tipologia («Storico in mattoni»): gli stadi nazionali non hanno modello di impianto — dato, non grafica; lasciato.
5. «Simula la partita» c'è in Nazionale e non nel club — **voluto** (decisione PO 13/12, giro Simula-Nazionale).

Guardiano `npm run prepartita-naz-1120` (verde: tasto Nazionale ≠ colore club; rosso `__CPM_NO_G1120`: uguale al club, boccia). `design-system` verde.

## Aggiunta (21/12, formazioni)
Anche «Ingresso in campo» nelle formazioni della Nazionale era nel colore del club: ora nel colore della squadra per cui si gioca (prop `tinta1120` di FormationView). Stesso guardiano, stesso rosso; foto `formazioni-naz-*.png`.
