# Giro 2796: «Affari» e «Coppe» nell'interfaccia «Il filo»

Voce nuova: PO-3024 (pagine dietro «Affari»), PO-3025 (pagina «Coppe» della scheda Squadra). Solo col filo acceso.

## Cosa vede il giocatore
- **Contratto**: in cima lo stato vero e la cosa da fare. Svincolato: «Sei senza contratto», tratta col club, cerca un'altra squadra se il mercato è aperto, o quando riapre. Ultimo anno: quante settimane restano (fino alla 35), tratta, o prima fallo preparare al procuratore (+10%). Anche: prestito, ritiro annunciato, anno fermo, trattativa chiusa, pagato meno del mercato, Primavera. Sotto, stipendio, quanto darebbero altrove, scadenza.
- **Offerte**: offerta in attesa, mercato aperto («Fai girare il nome»), giro già fatto, mercato chiuso e quando riapre, prestito, senza procuratore. «Lasciare il club» dietro una porta.
- **Procuratore**: cosa dice, il compito della settimana; dietro porte «Chiedigli» e «Piano e rapporto».
- **Conto**: il patrimonio; dietro una porta «Investimento». **Staff privato**: tre persone con costo ed effetto, una pagina a testa. **Proprietà**: le cose tue; Accademia, Da comprare, Cosa si dice di te.
- **Coppe**: la prossima partita di coppa e una porta per competizione con lo stato; Storico. In Primavera e senza coppe: quando si giocano, col dettaglio dietro «Come funzionano».
- Ritorno di un passo col tasto in alto e con Indietro di Android.

## Come è fatto
`VISTE2796`, `vista2796d`, `Affari2796`, `Coppe2796` in fondo a `src/17`; in `src/18` lo stato `vista2796` e i dati. I comandi sono quelli delle schede di sempre, presi dall'albero già costruito. Un riquadro nuovo di Agente, Ufficio o Coppe va messo in `VISTE2796` o `FUORI2796`: altrimenti compare in fondo alla pagina e il guardiano cade.

## Prove
- Guardiano `affari-2796`: 9 situazioni di carriera su 384x758, 412x915 e testo grande; ogni porta aperta e chiusa; tasti provati davvero (giro di mercato, preparazione del rinnovo, trattativa, offerta). Rosso `--rosso` (filo spento). Combinazioni una alla volta: `CPM_VISTA=0|1|2`, `CPM_CASO=<nome>`.
- Filo spento: 21 schermate confrontate con 784c7c11, unica differenza l'ora dell'ultimo salvataggio.
- Col testo grande Procuratore e Conto scorrono fino a un terzo di schermo.
- Non girati: treno e gate completo.
