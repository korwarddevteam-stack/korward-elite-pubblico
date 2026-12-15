# Giro 968 · PO-933 — volti dei tifosi del ritiro

**Voce (dal giro 701):** «volti dei tifosi del ritiro tutti uguali (solo capelli e tuta cambiano)».
Foto prima/dopo a 412 px: [`giro968-prima-dopo.jpg`](giro968-prima-dopo.jpg) (sopra il quadro della scena tifosi, sotto il primo piano della transenna).

## Causa misurata (main, 7.999 di oggi)

I 20 tifosi del ritiro (giro 701) sono corpi CGTrader `lod2` vestiti in tuta, con corporatura e capelli dal seme
(`appearanceFromSeed`), ma **senza figurina**: niente `figurina240`, quindi niente pelle dalla figurina e niente testa cotta
(`testa470`). Tutti portano la testa di base del corpo: stesso viso, stessa pelle. Testimone nuovo `__CPM_R518.g968` sul main:
`volti 0 · cotte 0`.

## Cosa cambia (solo `src/16-scene-3d-cerimonie.jsx`, creazione dei tifosi del ritiro)

- Ogni tifoso prende una figurina (`figurina240`, chiave `tifoso968/<k>`, stesso indice dei giocatori), quindi **pelle, colore dei
  capelli e volto cotto** come i compagni, con la compensazione delle luci del ritiro gia' tarata (`ritiro-day` / `ritiro-dusk`, ruolo
  `compagno`).
- **Memoria:** i volti sono **6** (`_NV968`), assegnati a turno lungo la transenna (`(i+seme)%6`): due vicini non hanno mai lo stesso
  viso, e la trama cotta e' una per volto, condivisa dai corpi che lo portano (cache `TESTE470.rit`).
- Il colore dei capelli del seme e' sostituito da quello della figurina gia' alla prima scelta della testa (altrimenti `ritiro-489`
  vedeva figurina «neri» e testa «brown»).
- Rosso `window.__CPM_NO_G968` = giro 701. Testimone `__CPM_R518.g968 = {volti, cotte, vicini}`.

## Peso (banco, 412x838, scena tifosi, a cotture finite in entrambi i bracci)

| | trame raggiungibili dalla scena | MB di trame della scena | `renderer.info` trame | heap |
|---|---|---|---|---|
| prima (rosso) | 77 | 151,2 | 308 | 115-129 MB |
| dopo (verde) | 80 | **95,2 (−56)** | 335 (+27) | 136-156 MB |

La scena pesa meno perche' le teste dei tifosi non usano piu' le trame dei capelli da 2048 del pacchetto ma le sei teste cotte da 512.
`renderer.info` sale di 27 e l'heap di 14-21 MB (rumoroso fra due giri): le trame grandi restano caricate dal pacchetto in cache anche se
la scena non le usa, e le sei cotture hanno le loro tele. **Non posso confermare** gli fps sul telefono: sul banco una testa cuoce in
~5 s (scheda software), sul telefono le misure del giro 937 dicevano ~0,2 s; le teste dei tifosi vanno in coda DOPO quelle della squadra.

## Esiti dei controlli (build finale)

- **`npm run ritiro-968` (nuovo)**: verde `volti 6 · cotte 20 · vicini 0`, 0 difetti; rosso cade su V (`volti 0`). Riga nella MAPPA
  (`src/16-`), `npm run mappa-unica` verde.
- `ritiro-701` verde (rosso cade su P, W, S, T).
- `ritiro-489`: **rosso, ma non per questo giro**. I sei volti dei tifosi passano (capelli giusti, pelle dE 3,0-5,8 contro soglia 12);
  resta rosso un compagno, **Simone Rossi dE 14,1-14,2**, identico sul main senza le mie modifiche (provato con le modifiche messe da
  parte: 14,1). Non tocco la taratura della pelle.
- Catena grafica: `test:logic` verde · `save-compat` 15/15 · `design-system` verde · `griglia-mobile` uscita 0 · `career-critical` verde.
- Non girati: gate 14/14 e catena completa (non tocco motore, partita, carriera), `pelle-240` (la scena del ritiro e' coperta da 489).

## Cosa NON cambia

Squadra, mister, foto di squadra, clip e posizioni dei tifosi, numero dei tifosi (20), partita, carriera, salvataggi, GAME_VERSION,
docs/governo.

## Resta aperto

- Voce nuova: «ritiro-489 rosso sul main: Simone Rossi viso reso 185,130,93 contro figurina 158,94,59 (dE 14,1, soglia 12)».
- Un tifoso puo' avere per caso lo stesso volto di un compagno (stesso indice dei giocatori, 6 volti su ~500): raro, non misurato.
