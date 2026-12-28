# Giro 3366 · PO-3593 · Nessun corpo scatta o sterza di colpo

**Sintomo.** Nelle scene in partita un compagno, un avversario o chi va sul pallone raddoppiava la velocità in un fotogramma o invertiva la corsa di netto (`scatti-2212` rosso sul treno).
**Misura** (quattro semi di partita, circa 3.100 corpi per fotogramma): prima 8 scatti e 8 sterzate, dopo 0 e 0.

**Cosa cambia in `src/12`** (rosso unico `__CPM_NO_G3366`):
- le spinte dei giri 2331 e 2334 accelerano meno (55 e 65 u/s², erano 90);
- lo spostamento laterale del giro 3267 vale per tutti i giocatori di movimento e accelera a 55 u/s²;
- chi mura il cross cambia velocità al massimo di 88 u/s² e non arretra lungo la corsa;
- passata finale sulla velocità disegnata: cambia al massimo di 150 u/s² e cresce al massimo di 85 u/s². Esclusi eroe, portieri, chi abbraccia nella festa, chi mura col gesto e i salti oltre 40 u/s (stacchi);
- la camera che libera il corridoio dopo il calcio parte e arriva dolce.

Esiti, probabilità e punteggi non cambiano.

**Solo collaudo** (`src/04`): con `__CPM_OFFRI389` anche la scena di conclusione offre il fallo cercato.

## Prove rimesse in funzione
| Prova | Cosa non andava |
|---|---|
| portatore-2145, corsa-doppia-1722, conduzione-1498 | semi di partita che non davano più il caso: ora scene forzate a passo fisso |
| testa-lontana-2966 | come sopra: ora due scene forzate giocate da centrocampo |
| fallo-389 | il fallo cercato non veniva mai offerto in area: ora si provoca e si gioca finché ce n'è uno in area |
| piede-700 | il rosso era coperto dai giri 2129, 2187, 3253 e 3295: li spegne anche loro |
| muro-1596, scatti-2212, festa-ferma-3267 | il rosso spegne anche il 3366 |
| pallone-libero-2660, punizione-1129, misura-419 | attese e casi non giudicati |
| misura-364, ricevente-424, ricevente-cross-3121, portatore-286 | pagina disegnata più piccola: abbastanza fotogrammi sul runner lento |

`film-1700.mjs` ha `CPM_POS="88,46"`: la scena forzata si gioca in quel punto.

## Limiti dichiarati
- Se il terzo uomo è già accanto al pallone a oltre 40 m dalla porta (scena spinta apposta a centrocampo, gi28), calcia da lì: visto solo sul banco, non corretto.
- `contrasto-1978` gi155: eroe coperto nel 33% del finale, identico coi rossi 3269-3366 accesi: non nasce qui.
- `testa-419`: il braccio rosso non separa ancora.
