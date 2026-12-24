# Giri 2057-2059 · PO-2284-2286 — testi fuori dal campo che tornavano identici

Mandato del coordinatore (24/12): eventi e dialoghi fuori dal campo su tre stagioni di fila, solo testi.

Misura: una carriera vera di tre stagioni (misura-racconti-1480 + misura-ripetizioni-1981).

- **2057 procuratore:** il confronto torna 5 volte in tre stagioni. Prima le quattro risposte, le repliche e la lettura sullo stipendio («Il tuo contratto non rispecchia più…», 4 volte) erano sempre identiche. Ora ruotano sull'indice del giro 1981, con 4 forme ciascuna. Id, effetti e scelta restano gli stessi. La forma «felice» contiene sempre «Sto benissimo qui.», che è il testo cliccato da impulsi-769. Rosso `__CPM_NO_G2057`.
- **2058 riabilitazione:** il passo di contusione, stiramento e distorsione ora ha più forme, scelte dalla settimana (`rehab1481(...,sem)`). Effetti e tempi restano gli stessi. Rosso `__CPM_NO_G2058`.
- **2059 assist «cena»:** tre forme, scelte dalla settimana. Rosso `__CPM_NO_G2059`.

Guardiano: `npm run testi-2057`. Verde: 16 risposte, 4 repliche, 8 testi di riabilitazione, effetti invariati. Rosso: torna il testo unico.

Altri controlli verdi: testi-1665, impulsi-769, lingua-1426, testi-1481, test:logic, save-compat.

Voce aperta: «LO SHOOTING NELLA SETTIMANA SBAGLIATA» (3 volte) è un titolo di situazione. Il testo varia già con lo sponsor, quindi non l'ho toccato.

## Giro 2060 · PO-2287 — «La piazza mormora» e «La risposta del campo»

Rimisurato su una carriera nuova di tre stagioni (`/tmp/t4.jsonl`, 267 passi, 0 errori). Le forme dei giri 2057-2059 non tornano più identiche. Restava identico ogni stagione l'arco «La piazza mormora», che dà tre partite senza gol, e la sua risposta. Ora la prima ha quattro forme e la risposta tre, scelte dalla stagione. Effetti invariati. Rosso `__CPM_NO_G2060`; braccio statico C di testi-2057.

Contraddizioni sulla stessa carriera: i due casi segnalati dallo scanner («Doppietta contro FC Parmense», «hai segnato nel Derby») sono veri. La partita col gol è quella appena giocata; lo scanner confrontava lo stato di prima del clic. Il resto erano falsi segnali noti: squalifica in Coppa simulata, avversario in zona retrocessione.

Ripetute ma lasciate stare: gli annunci delle finestre di mercato (uno per finestra) e le risposte alla verifica del mister (pescate da una lista di 10 per ogni livello).
