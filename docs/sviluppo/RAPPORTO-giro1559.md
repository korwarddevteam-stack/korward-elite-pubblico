# Giro 1559 — Testi di mercato contro i fatti (offerte, messaggi dell'agente)

Mandato del coordinatore (23/12 18:17 UTC): «col 1559, testi e fatti di mercato, offerte e messaggi dell'agente».

## Come
Sonda nuova `tests/visual/misura-mercato-1559.mjs` (non guardiano): una carriera simulata settimana per settimana. A ogni offerta
registra la finestra dell'offerta e l'oggetto offerta (club, tipo, stipendio, durata, riscatto) accanto ai fatti del giocatore
(club, ingaggio, scadenza, valore, gol, presenze), poi la rifiuta (`ACCETTA=n` accetta la n-esima). Registra anche ogni finestra
e ogni riga nuova di registro, diario e Home che parla di mercato, agente, contratti. Due trappole della sonda corrette lungo la
strada: le offerte arrivano 600 ms dopo il passo (il dismiss le chiudeva prima di vederle), e un'offerta può aspettare dietro
un'altra finestra (prima si risponde a quella).
Campione: 6 carriere da 3 stagioni (Lega A e B, 23-33 anni, OVR 70-85), 13 offerte (3 accettate), circa 600 righe.

## Cosa torna coi fatti
- Finestra dell'offerta: stipendio oggi/dopo all'anno (×52), durata residua, ruolo dal minutaggio, prestigio, scheda del club,
  scadenza «Ci penso» alla chiusura della finestra: tutto giusto sul campione letto.
- «Il presidente ti offre il doppio»: ingaggio da 15.000 a 30.000, scadenza allungata. Giusto.
- Saghe di mercato (sondaggio → offerta → «Mercato chiuso: l'offerta è scaduta»): coerenti con le finestre (5 e 23).
- Prestito con obbligo e con opzione: club, ingaggio e ritorno coerenti alla stagione dopo.
- «Il tuo contratto non rispecchia più il giocatore che sei diventato»: detto con ingaggio basso e OVR alto. Giusto.

## Corretto
1. **Controproposta del procuratore su un PRESTITO**: diceva «Durata: 2 stagioni» e allungava l'offerta, ma il prestito finisce
   comunque a fine stagione (`acceptTransfer`: `untilSeason` = stagione+1). Ora sul prestito la controproposta tocca solo lo
   stipendio e dice «1 stagione» (`durataContro1559`, src/06). Sul trasferimento definitivo resta +1 anno (col tetto per età).
2. **Milioni col punto** nei testi («€10.7M come da piano», «Rivalutazione… €15.1M», bonus sponsor, clausola del prestito): ora con
   la virgola (`virgola1559`, src/06), come il resto delle cifre del gioco («€2,4 mila»).

Guardiano `npm run mercato-1559` (finestra vera dell'offerta + statico sui cinque punti): verde A e B; rosso `CPM_ROSSO=1`
(arma `__CPM_NO_G1559`) → A e B rossi. Girati verdi: contratto-438, offerta-249, test:logic, save-compat 15/15, career-critical.

## Voci per dopo (non toccate)
- «📩 X presenta un'offerta ufficiale: hai superato il livello del tuo club» compare anche quando l'offerta è un prestito da
  riserva (37% di minutaggio, 31 anni). Il livello è vero (OVR contro club), il tono da «grande occasione» meno. Regola di
  generazione delle offerte: da decidere, non un testo sbagliato.
- La saga «ha presentato l'offerta: il tuo agente ti aspetta» scade se non apri la scheda Agente: la sonda non la apre, un giocatore
  sì. Non misurato col giocatore che la apre.
- Il primo anno da pro a 26-33 anni è un artefatto della sonda (carriera sintetica), non del gioco.
