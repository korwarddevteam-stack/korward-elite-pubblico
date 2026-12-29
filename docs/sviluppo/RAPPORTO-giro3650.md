# Giro 3650 / PO-3877 · la gamba non scatta dopo il tiro sbagliato, e undici prove di tiri e piazzati

## Correzione nel gioco
Dopo un tiro sbagliato, quando la corsa dell'eroe cambia andatura, la posa della clip salta di 41 gradi. Lo scarto che
raccorda le pose (`_liscio2316`, src/12) si spegneva nella stessa direzione del salto: polpaccio di 32-40 gradi in un fotogramma.
Ora, fuori dai gesti, la rotazione disegnata di cosce, polpacci e piedi con uno scarto attivo cresce al massimo di 1,6 volte
per fotogramma (piu' 0,07 rad); il resto rimane nello scarto e si smaltisce dopo. Rosso `__CPM_NO_G3650`.
Guardiano `corpo-tiro-2314`: scatti delle gambe 1 -> 0 (rosso 3). Corsa e passi invariati: gambe-2208, gambe-scatto-2687,
scatti-2212, ferma-455, corsa-916 verdi.

## Prove riparate (il gioco non cambia)
| Prova | Perche' era rossa | Riparazione |
|---|---|---|
| tiro-801 | sei azioni di costruzione finiscono palla al piede, senza volo | si giudica solo quella che vola |
| tiro-346 | sul runner lento «Troppo tardi» sostituiva il palo; partenza ereditata dalla scena prima | gancio e punto di partenza espliciti |
| tiro-addosso-2031 | il rosso era coperto dai giri 3510 e 3512 | spenti anche quelli nel braccio rosso |
| angolo-portiere-1407 | 14 s veri: sul runner lento il pallone si leggeva ancora in volo | 4 s di scena dall'esito |
| barriera-area-1769 | sull'arbitro il rosso della scena 13 cambia di volta in volta | rosso richiesto in almeno una delle due scene, sotto 1,2 u |
| arrivo-tiro-1809 | la scena 104 non mostra piu' il difetto | aggiunta la 64 azione 2 (31 azioni provate) |
| inizio-gesto-2363 | il difetto vecchio resta solo sulla rovesciata | il rosso chiede quello scatto, 55 gradi o piu' (verde: massimo 36) |

Nessuna soglia del verde e' stata allargata; `corpo-tiro-2314` e' piu' severo (scatti 0 invece di 1).

## Ancora aperti, dichiarati
- `passi-1029`: il verde passa, il braccio rosso non mostra piu' il difetto (quota 0,054, atteso 0,12).
- `piedi-1022` (solo notte): piedi dei giocatori fermi 7,4-8,2 % contro il limite 6 %.
