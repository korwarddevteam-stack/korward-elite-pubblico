# Giro 1602 (PO-1829) — primo anno da pro: la finestra «che non si vede» e i racconti fuori tempo

## La finestra del procuratore (verificata col tocco vero)
Nel giro 1601 la sonda vedeva un solo evento della settimana nel primo anno da pro, con la Home ferma su «chiudi prima la
finestra aperta». Misurato col testimone `__CPM_FILA1130` a ogni settimana: dalla 1ª settimana c'era un'intervista settimanale
aperta, e il confronto del procuratore la aspettava (com'e' giusto, giro 1130). Foto della 3ª settimana: l'intervista **è a
schermo** e si risponde. Il blocco era della sonda, che cercava le risposte che cominciano con «, mentre ora sopra la risposta c'e'
il tono («🤝 DIPLOMATICO»), e cercava «Domani in edicola» che a schermo è maiuscolo. **Il gioco non è bloccato**; corretta la sonda
`misura-racconti-1480` (risponde, aspetta la transizione, chiude con «Chiudi»; scrive in ogni riga cosa tiene la fila, e con
`STOP=s:w` fotografa e salva la carriera a quella settimana).

## Frasi false riprodotte e corrette (tre carriere nuove: Primavera → pro, misura-primavera-1601 → misura-racconti-1480)
| Frase | Dove usciva | Fatto vero | Ora |
|---|---|---|---|
| «Il primo contratto da professionista: tre copie da firmare…» | 4ª, 10ª, 18ª settimana | si firma prima della stagione | prime 3 settimane |
| «Il tuo armadietto era di una bandiera del club» | 12ª-15ª | l'armadietto si ha all'arrivo | prime 6 |
| «La prima busta paga vera della tua vita» | 7ª, 19ª | lo stipendio arriva dalla 1ª | prime 6 |
| «Battesimo dello spogliatoio dei grandi» | 12ª | | prime 8 |
| Regole del veterano in pullman | 11ª, 14ª | | prime 10 |
| «In vacanza, in una città lontana…» | 4ª, in pieno campionato | | solo nella sosta di Natale (19ª) |
| «Il bar del paese ha incorniciato la tua prima convocazione» | Primavera, 6ª settimana, 0 convocazioni | | dopo la prima convocazione in prima squadra |
| «I media ti criticano aspramente dopo una brutta prestazione» | dopo una gara saltata per squalifica | voto vuoto letto come 6,5 | solo se l'ultima gara è stata giocata (anche per l'opinionista) |

Guardati e lasciati: «La Prima da Grande» (il mister ti fa titolare) alla 5ª-9ª settimana del primo anno con 4-8 presenze: le gare
simulate non dicono se partivi titolare, quindi non posso dirla falsa. Terza e quarta stagione lette su due carriere: niente altro.

## Guardiano
`npm run testi-1602` (statico sulle condizioni vere, ~1 min): 8 casi veri e 8 falsi; rosso `__CPM_NO_G1602` (i falsi tornano veri).
Riallineati: `testi-1601` (la busta del caso pro alla 3ª settimana) e `raro-436` (la vacanza lontana nel suo contesto, settimana 19).
Verdi: testi-1601, testi-1602, raro-436, momento-165b, critica-context, stagione-154, test:logic 81/81, save-compat, career-critical.
