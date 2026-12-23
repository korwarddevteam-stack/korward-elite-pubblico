# Giro 1374 · PO-1601 — Nella serie di rigori le file di pallini stanno nello schermo

**Dove:** partita, tabellino «Calci di rigore» (`tabellone214`), serie finale di una coppa. Misurato a 360×740 e
412×915 con il testo grande (+30%) e a 360 con testo normale.

## Cosa non andava (misurato)
A 360 col testo grande la riga «SLR ✗●●●●●● NRZ ✗●●●●●●» era più larga dello schermo:
- la sigla di casa partiva a −3 px e si leggeva «LR»;
- gli ultimi pallini ospiti finivano oltre il bordo destro.

Il difetto c'era per tutta la serie: in 69 campioni su 69 in casa e in 68 su 68 in trasferta. A 412 e a 360 con testo
normale la riga ci stava.

## Cosa cambia (src/15)
La riga dei pallini (`data-cpm="pallini1374"`) va a capo solo se non ci sta: la seconda squadra scende sotto la prima.
Ogni fila (sigla + pallini) resta intera. Dove ci stava già, resta su una riga.

Rosso: `__CPM_NO_G1374`.

## Guardiano
`npm run rigori-1374` (`rigori-1374.mjs`). Usa il salvataggio della sonda 214: finale di coppa, serie forzata con
`__CPM_SO_FORCE`. Prova quattro casi: 360 grande in casa, 360 grande in trasferta, 412 grande e 360 normale. Durante
tutta la serie ogni elemento delle file deve stare dentro lo schermo.
- Verde: 4/4, da 69 a 75 campioni per caso, 0 fuori.
- Rosso: cade (69/69 e 68/68 fuori a 360 grande).

## Controlli vicini
- `tabellone-214` (striscia «RIGORI» e serie): verde.
- `mappa-unica`: verde.
- `rigori-296` non è arrivato in fondo entro 10 minuti: è lungo e misura le cerimonie. I suoi bracci B1-B5 hanno
  stampato durate regolari, ma l'esito finale non c'è: dichiarato **non giudicato**.

Foto prima/dopo: `giri/giro1374/rigori-prima-dopo.jpg`.

## 1374b — il coro non copre più il cartello «Sostituito / Espulso»
È un difetto nato dal giro 1372. La pillola d'uscita è scesa sotto le linguette, che è anche il punto in cui il coro
scende dal giro 1302. È stato misurato nella Coppa delle Nazioni a 360 e a 412 col testo grande: «¡ÁRBITRO!» copriva
«Sostituito al 25'».
- **Correzione.** Quando c'è la pillola d'uscita, il coro la conta fra gli ostacoli e scende sotto di lei.
- **Interruttore rosso** solo per questo passo: `__CPM_NO_G1374B`.
- **Guardiano `panchina-1372`.** Ora accende il coro con `__CPM_HUD_FORCE` durante i casi «sostituito» e ha un terzo
  braccio, `--rosso-coro`.
  - Verde: 4/4, coro in scena in 11 campioni su 12 per caso, 0 sovrapposizioni.
  - Rosso coro: 11 su 11 sovrapposti, il braccio cade.
- **Altro controllo:** `coro-1302` è verde.
