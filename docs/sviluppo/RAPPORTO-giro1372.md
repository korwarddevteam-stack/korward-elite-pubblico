# Giro 1372 · PO-1599 — I cartelli di panchina e di uscita non coprono altro

**Dove:** partita di carriera, telefono 360×740 e 412×915 con il testo grande (+30%).

## Cosa non andava (misurato)
- **Entri dalla panchina.** Il cartello «⚡ Sostituzione · Entri in campo, #77 …» sta al 9% dal fondo del campo. La riga
  della telecronaca (`com661`) sta all'11%. Per tutta la durata dell'ingresso le due righe si scrivono una sopra l'altra.
  Misura: 12 campioni su 12 sovrapposti a 360 e a 412.
- **Sostituito o espulso.** La pillola «Sostituito al NN' / Segui il finale dalla panchina» sta a 78 px dall'alto. Col testo
  grande la striscia delle statistiche finisce a circa 220 px, quindi la pillola copriva tiri, xG e linguette per tutto il
  resto della partita. Misura: 12 campioni su 12 a 360 e a 412.

## Cosa cambia (src/15)
- Durante l'ingresso (`benchPhase==="entering"`, pochi secondi reali) la riga della telecronaca non si mostra: parla il
  cartello.
- La pillola d'uscita (`data-cpm="uscito1372"`) misura il fondo delle linguette (`linguette918`) e si mette sotto,
  mai sopra 78. È la regola già scritta per questa pillola nel commento 918 e già usata da «A disposizione» (`panca64`).
- Rosso: `__CPM_NO_G1372`.

## Cosa resta fuori
- La posizione della telecronaca, decisa dal PO.
- Gli eventi che fermano «Vai al prossimo momento».

## Guardiano
`npm run panchina-1372` (`panchina-1372.mjs`). Gioca la partita di carriera vera (salvataggio S12) in due bracci:
entrata dalla panchina e sostituzione forzata al 25'. Pretende zero sovrapposizioni.
- Verde: 4/4, 12 campioni per caso, 0 sovrapposizioni.
- Rosso: 48/48 sovrapposti, cade.

## Controlli vicini
- `hud-voci`, `pallino-sostituito`, `panchina-riga`, `test:logic`, `mappa-unica`: verdi.
- `panca-64` è rosso anche sulla base senza questa modifica («schede d'interazione in panchina 1»): non nasce qui.

Foto prima/dopo: `giri/giro1372/cambi-partita-prima-dopo.jpg` (cartella dei file di progetto).
