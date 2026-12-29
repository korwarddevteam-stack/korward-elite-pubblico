# Giri 3697-3698 (PO-3924, PO-3925) — il pallone dopo il contatto, a velocità vera

**Cosa si vedeva.** Sul gol subìto il pallone attraversava lo schermo a 6-14 m/s, anche su tiri da 20 metri; in due scene (gi44, gi134) tornava
prima indietro di 2 u sulla testa dell'eroe. Sul colpo di testa dell'eroe volava a 7-18 m/s.

**Causa.** Il giro 3511 aveva spento il rallentatore dal contatto in poi solo per il tiro di piede dell'eroe: sul gol subìto e sul colpo di testa
restava acceso per tutto il volo. Il ritorno indietro veniva dall'attesa del colpo di testa (TESTA146), che si applicava anche al tiro dell'avversario.

| Giro | Cosa cambia | Prima | Dopo | Rosso | Guardiano |
|---|---|---|---|---|---|
| 3697 | gol subìto: rallentatore spento in 0,15 s dal contatto, volo a circa 25 m/s (0,44-0,95 s), niente ritorno sulla testa dell'eroe | 6-14 m/s | 17-31 m/s, dieci scene su dieci | `__CPM_NO_G3697` | `tiro-subito-3697` |
| 3698 | colpo di testa dell'eroe: rallentatore spento dal contatto, gol di testa a 15 m/s almeno | 7-18 m/s | 13-22 m/s | `__CPM_NO_G3698` | `testa-viva-3698` |

Le probabilità e gli esiti non cambiano: si tocca solo il tempo di ciò che si vede.

**Prove riallineate**
- `anticipo-tuffo-2785`: il volo più corto cambia i tempi del braccio rosso; criterio aggiornato.
- `testa-murata-2933`: il braccio rosso spegne anche il 3698. Verde.
- `testa-fuori-1502`: toglie dalla misura la strada che il pallone fa dietro la linea (fino a 2,1 m su un colpo obliquo, dal giro 1165): non è larghezza del colpo. Braccio verde 3 su 3.

**Aperte, dichiarate**
- `testa-fuori-1502`, braccio rosso: senza la regola del giro 1502 il difetto non si rivede più (0 tiri su 3 oltre il tetto).
- `testa-569`, terzo braccio (`__CPM_NO_G3430`, gi86): non separa più, con e senza il 3698.
- `portiere-265`: una volta su nove, su gi62, il portiere era ancora in corsa al tiro (3,17 u/s). Non si ripete: 0 su 8 col 3698 e 0 su 8 senza.
- `duello-testa-3670` (area di un altro thread): stesso valore con e senza il 3698.
- Dalla corsa GitHub 52500274595, prima di questi giri: `passi-portiere-1689`, `portiere-fluido-2268`, `intorno-portiere-2725`.
