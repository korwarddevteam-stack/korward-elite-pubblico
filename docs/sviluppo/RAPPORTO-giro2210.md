# Giro 2210 · PO-2437 — a fine costruzione nessuno si ferma di colpo

Seguito dei giri 2208-2209 (Antonio 24/12: «I piedi e le gambe non devono muoversi all'impazzata senza senso negli highlights»;
coordinatore: «guarda partenze, frenate e cambi di direzione»).

## Misura (partite vere, film-1700, semi 1 e 6, primo highlight)
Nel fotogramma in cui la costruzione dell'azione finisce, gli attori che l'esecutore guidava si fermano di colpo per un fotogramma e
ripartono: seme 6, quattro corpi nello stesso fotogramma (7,4 → 0 → 2,9 u/s; 6,7 → 0 → 2,0; 5,1 → 0 → 1,6; 3,8 → 0 → 1,2), seme 1 uno.
Causa (trappola sul setter di `proc.position`): in quel fotogramma nessuno chiama `animOne` per loro. Il ciclo dei corpi li salta
perche' l'esecutore li ha guidati nel fotogramma PRIMA (giro 1722: `_fr295` cresce dopo il ciclo e prima dell'esecutore) o perche'
sono attori della scena larga (giro 364, `_in364&&tlOn`); l'esecutore, finita la costruzione (`tlOn=false`), non li guida piu'.

## Correzione (src/12)
I due `continue` del ciclo mettono il corpo saltato in una lista del fotogramma (`sr.current._sk2210`). Dopo il blocco dell'esecutore,
chi e' in lista e in questo fotogramma non e' passato da `animOne` (`_n798`) fa il suo passo verso l'ultimo bersaglio ricevuto
(`_tx798/_tz798`). Nessuna allocazione per fotogramma (lista riusata). Rosso `window.__CPM_NO_G2210`.

## Numeri
| | seme 1 | seme 6 |
|---|---|---|
| prima (rosso) | 1 arresto | 4 arresti |
| dopo | 0 | 0 |

## Guardiani
- nuovo `npm run frenata-2210` (~3 min, quattro film in parallelo): verde 0 arresti, rosso 5; rosso `__CPM_NO_G2210`.
- `corsa-doppia-1722`: verde 4,0-6,5 u/s (soglia 11,5). Il suo braccio rosso NON separa gia' sulla base 2209 (rosso 3,7-9,7 contro >13):
  difetto del guardiano, non di questo giro.
- `fasce-364` braccio verde B rosso (2 cross su 14, «salto del pallone 34,8 / 37,7 u (ws0)») identico con e senza questo giro; controllo su main in corso.

## Visto e non toccato (cambi di direzione)
- Seme 6, compagno che riceve e tira (corpo 8, f193-203): da 8 u/s frena a 1,1 in 0,13 s, torna indietro a 4,5 u/s con la clip di corsa
  in avanti per 3 fotogrammi (corre all'indietro), poi il tiro lo ferma da 4,4 a 0 in un fotogramma. E' la guida dei compagni che
  concludono: segnalato al thread delle conclusioni dei compagni.
- Strafe mentre il corpo va quasi dritto (11-29 gradi dalla direzione): 2-7 fotogrammi per partita.
