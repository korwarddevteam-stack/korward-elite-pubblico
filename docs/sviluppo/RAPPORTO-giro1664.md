# Giro 1664: la Primavera vista da un tester nuovo

Ho riletto la prima stagione di Primavera della carriera del giro 1603 (FC Capitale Primavera, 17 anni) dall'inizio alla fine, come la vedrebbe chi gioca per la prima volta. Ogni riga è confrontata con lo stato vero di quella settimana.

## Difetti corretti
1. **Un risultato vecchio usciva come se fosse l'ultimo.** Alla 10ª e all'11ª settimana, da infortunato con «2 sett. di stop rimanenti», a schermo compariva «Vittoria 2–0 in trasferta vs FC Brianzolo Primavera · 1 assist · voto 7,7». Era la gara della 6ª settimana: l'ultima giocata (W9) ha voto vuoto, saltata per infortunio.
   - Causa: l'avviso del risultato è prioritario e non scadeva mai, a differenza degli altri avvisi, che scadono a fine settimana. Con la coda ferma dietro i momenti a tutto schermo (infortunio, eventi), è uscito quattro settimane dopo.
   - Correzione: un avviso prioritario vale per la sua settimana e per quella dopo. Il risultato della gara appena chiusa resta. Gli avvisi accodati durante un'intervista (giro 247) non cambiano. Codice in src/18, `_drainNotif`. Rosso `__CPM_NO_G1664`.
2. **«Un giornalista ti chiede in conferenza se vuoi essere ceduto»** usciva a un diciassettenne di Primavera primo in classifica (W19). In Primavera nessuno ti cede: il salto in prima squadra lo decide il merito (giro 323). Ora la domanda esce solo da professionista. Codice in src/03, `wi_giornalista_mercato`. Rosso `__CPM_NO_G1664B`.

## Coerenti, nessuna modifica
- Convocazioni, presenze e gol con la prima squadra: il conteggio cresce con ogni chiamata.
- Infortunio raccontato settimana per settimana, con «mancano N» che scende.
- Costi bloccati col conto a 0 €, dichiarati sul pulsante.
- «Ti giudicano dalla 6ª partita».
- Prima convocazione al bar del paese solo dopo la prima chiamata vera (giro 1602).

## Lasciati come sono
- «Un canale sportivo ti vuole per una rubrica»: esce solo se sei noto (`_notoOk453`).
- «In mixed zone»: battuta leggera, plausibile anche nelle giovanili.

## Guardiano
`npm run testi-1664` (gancio di sola sonda `__CPM_CAREER.toast1664`):
- un avviso prioritario di 3 settimane prima non esce;
- quello della settimana prima esce;
- la domanda sulla cessione non esce in Primavera ed esce da professionista.

Il rosso rifà tutti e tre i difetti.

## Prove
testi-1664 (verde e rosso), investimento-223, coppa-662, compito-965, post-home-1310, testi-1351, raro-436, save-compat PASS, test:logic 81/0.
