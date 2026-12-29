# Giro 3561 · PO-3788 — Chi tocca subito «Vivi la settimana» non aspetta l'intervista

Richiesta (Antonio, 28/12): «il caricamento è molto lento, a volte diversi secondi.»

## Difetto misurato
L'intervista della settimana si preparava dopo 3,6 s di calma nella Home: chi toccava prima la trovava da montare (1-3,6 s d'attesa). Secondo difetto, trovato misurando: se l'intervista era già aperta a freddo, dietro se ne montava una seconda copia. La striscia dell'intervista è più bassa di mezzo schermo, quindi il controllo «c'è già una scena davanti» non la vedeva.

## Correzione (src/16, `preparaPoi3489`)
Solo per l'intervista: la preparazione parte dopo 0,3 s e si ferma per sempre se l'intervista è già aperta. Un velo aperto la fa aspettare come prima. Rosso `window.__CPM_NO_G3561`.

## Misure (`pronta-3561`, processore a metà)
| | con | senza |
|---|---|---|
| tocco dopo 2 s: dall'intervista alla scena | 0,31 s | 1,67 s |
| tocco immediato | 1,05 s | 1,94 s |
| fotogrammi con una copia dietro | 0 | 19-24 |

Processore a un quarto, tocco dopo 0,5 s, una prova per volta: 0,8 · 0,9 · 1,1 · 1,4 s. I 2,8 s misurati prima venivano da due prove insieme sullo stesso banco (un blocco di 2 s che da sole non compare).

## Prove
Verdi: pronta-3561 (verde e rosso), pronta-3524, fila-3559, pronta-3548, mappa-unica, pronta-3525, memoria-scene-3398 (le ultime due sul 3560). pronta-3489 (tempo scaduto della sonda) e pronta-3492 caso C (3,87 s) rosse al primo giro con due catene insieme, verdi rifatte. Il caso C, rifatto altre 3 volte: 2 verdi (0,41 e 0,35 s) e una interrotta dal limite di tempo del comando; è la corsa «Salta», dove l'intervista non si prepara.
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non misurato.
