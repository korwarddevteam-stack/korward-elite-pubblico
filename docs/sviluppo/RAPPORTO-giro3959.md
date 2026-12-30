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
- `spogliatoio-854`: il metro dei visi (PELLE, SCURI) poteva leggere lo stato della scena precedente e misurare con 1 testa pronta su 7; ora lo azzera. Confronto a coppie sulla stessa pagina, 4 volte: tinte uguali con e senza il giro (massimo 11,1 su 12). CAMMINA conta anche chi è uscito nel primo fotogramma della dissolvenza.

## Seconda stesura (Antonio, 30/12 18:36: «Sì, l'idea è carina, ma deve sembrare meno stupido»)
- L'eroe non allarga più le braccia sopra la testa: parla coi gesti misurati del capitano (`_parla884`) e, quando chiama tutti in piedi, alza le due mani a palmi in su fino al petto.
- Guarda un compagno alla volta (testa entro 0,38 rad, mai china); nel tunnel un'occhiata al compagno di fianco, che la ricambia, poi avanti.
- Il gruppo cammina con le braccia sciolte lungo il corpo (`walk59`), non tenute avanti.
- Durate e pesi come nella tabella (picchi 79, 85 e 88 chiamate).

Verdi sulla seconda stesura: uscita-3959, spogliatoio-854, scene-spogliatoio, spogliatoio-1026, -2415, -svegli-3601, -vicino-3108; piedi-1716 (presentazione e spogliatoio): altezza da terra come sulla base. ritmo-2051 verde sulla prima (durate invariate). Non girata qui la catena completa (la gira il treno).
