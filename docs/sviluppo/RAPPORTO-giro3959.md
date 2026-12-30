# Rapporto giro 3959 / PO-4186: dallo spogliatoio si esce tutti insieme

Antonio, 30/12: «A un certo punto l'eroe piglia, si alza e esce dalla porta. Non è tanto figa. […] Al massimo deve spronare i compagni e uscire insieme ai compagni dalla porta.»

**Prima**: a discorso finito l'eroe si alzava e camminava da solo, di spalle, verso una porta dipinta sul muro; i compagni restavano seduti.

**Adesso**, nelle tre scene prima della partita (mister, capitano, urlo in cerchio) e in tutte le occasioni che le usano:
1. l'eroe in piedi davanti alla panca parla ai compagni (battuta sua, diversa per tipo di partita);
2. i compagni si alzano uno dopo l'altro e rispondono col pugno o applaudendo;
3. la porta è un varco vero sul tunnel: l'eroe esce per primo, i compagni dietro, ripresi di fronte.

Il dopo partita, la fascia e le altre scene dello spogliatoio non cambiano. Rosso: `window.__CPM_NO_G3959`.

## Misure (banco, prima fra parentesi)
| | mister | cerchio | capitano |
|---|---|---|---|
| durata, s | 15,0 (14,4) | 16,5 (16,4) | 18,3 (17,6) |
| fuori dalla porta al nero | eroe + 3 (0) | eroe + 3 (0) | eroe + 3 (0) |
| distanza minima fra i corpi, m | 0,68 | 0,48 | 0,63 |
| chiamate di disegno, picco | 79 (78) | 86 (93) | 88 (100) |
| chiamate di disegno, media | 62 (53) | 72 (68) | 63 (57) |
| triangoli, picco | 93.355 (93.073) | 104.749 (107.543) | 106.779 (120.963) |
| ms a fotogramma (senza scheda grafica) | 114 (107) | 134 (121) | 126 (119) |

La media sale perché dove si vedeva l'eroe solo contro il muro ora c'è il gruppo; il fotogramma più pesante resta entro quello che la scena aveva già.

## Controlli
- Nuovo `npm run uscita-3959` (verde + rosso, nella riga src/16 della mappa); sonda per i filmati `film-3959.mjs`.
- `spogliatoio-854`: CAMMINA chiedeva 4 m da solo; col gruppo chiede 3,4 m e quattro persone fuori. DURATA fino a 16 s.
- `spogliatoio-svegli-3601`: FLUIDO salta i due soli fotogrammi di stacco dell'uscita (cambio d'inquadratura); fuori dagli stacchi i salti li misura `uscita-3959`.
- `ritmo-2051`: durata attesa dello spogliatoio fino a 13,8 s (era 13,2), misurata 13,3.
- Verdi: uscita-3959, spogliatoio-854, scene-spogliatoio, spogliatoio-1026, -2415, -svegli-3601, -vicino-3108, piedi-1716, ritmo-2051. Rifatti una volta: spogliatoio-854 (PELLE 16,4 su un compagno con altre prove in corsa, poi 8,3) e ritmo-2051 (firma e spot fuori tempo con altre prove in corsa, poi verdi come sulla base). Non girata qui: la catena completa (la gira il treno).
