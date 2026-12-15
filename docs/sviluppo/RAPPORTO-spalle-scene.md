# Spalle in tutte le scene 3D (richiesta di Antonio 14/12 21:23 e 21:26)

**Riferimento:** le spalle degli highlight dell'eroe (Antonio: «già ok») = spalle/anche alle articolazioni 2,34-2,44.
La regola che le dà esiste già ed è unica (`_spalle146` in src/12): il difetto era che **tre gruppi di corpi non ci passavano**.

## Misura (sonda nuova `tests/visual/spalle-scene-misura.mjs`, corpi accesi, ogni corpo che il renderer disegna)

| Scena | Prima | Dopo |
|---|---|---|
| Partita: **guardalinee** | **1,96** | 2,34-2,40 |
| Parata sul pullman: **tifosi lungo la via** | **2,07-2,16** | 2,34-2,36 |
| Presentazione squadra | 2,34-2,36 | invariata |
| Ritiro | 2,34-2,35 | invariata |
| Spogliatoio | 2,34 | invariata |
| Ufficio del mister | 2,35 | invariata |
| Impegni (spot ecc.) | 2,34 | invariata |
| Bordocampo | 2,34 | invariata |
| Giocatori in partita (riferimento) | 2,34-2,43 | invariata |

## Correzione
- src/12: la regola delle spalle passa dopo il mixer dei guardalinee (come già in panchina).
- src/16: la regola passa dopo il mixer dei tifosi della parata (metà per fotogramma, come i loro mixer).
- Rosso `__CPM_NO_GSPALLE` (= come prima).

## Fuori ambito (dichiarato)
- **Intervista 3D**: misurata a 2,11, ma nel gioco è spenta (si vede la scena 2D; il 3D solo col varco `__CPM_NO963`): non toccata.
- **Galà**: dal 7.999.52 sul palco ci sono solo i presentatori (modelli «attore» con scheletro diverso, in giacca): non sono calciatori, non toccati.
- **Bambini dell'ingresso in campo**: corpo CH38 da bambino con scheletro diverso: non toccati.
- Panchina seduta: la regola non si applica ai seduti per scelta del giro 146 (si rompe la seduta).

## Guardiano
`npm run spalle-scene` (parata + partita, GLB acceso): ogni corpo dentro [2,30 · 2,65].
Verde: parata 2,338-2,365 (240 campioni) · partita 2,338-2,404 (21). Rosso `__CPM_NO_GSPALLE`: CADE (parata 216/240 fuori, guardalinee 1,96).

## Foto
`spalle-prima-dopo.jpg` (tifoso della parata e guardalinee, fronte e tre quarti) · `spalle-zoom-prima-dopo.jpg` (guardalinee da vicino).

## Seconda parte (richiesta del 14/12 sera: presentatori del galà e bambini, «ognuno con proporzioni adatte al suo corpo»)

| Corpo | Prima | Dopo | Fascia |
|---|---|---|---|
| Presentatore del galà (uomo) | 2,38 | 2,38 (invariato) | calciatori 2,34-2,62 |
| Presentatrice del galà | 1,95 (spalle/statura 0,198) | 2,07 (0,21) | donna: minimo 2,07 |
| Bambini dell'ingresso in campo | 1,84-1,87 (0,174-0,201) | 2,07 (0,195-0,227) | bambino: minimo 2,07 |

- La fascia di donna e bambini è una **stima** (spalle/statura ~0,21, circa il 90% dei calciatori), non una misura di anatomia: si ritocca in un punto solo (src/12 `_SPALLE_DONNA`/`_SPALLE_BIMBO`).
- `_ossa23` ora legge anche lo scheletro Biped dei presentatori (Bip01): la regola delle spalle è sempre la stessa, con la fascia come parametro.
- Rosso `__CPM_NO_GSPALLE2`. Guardiano `npm run spalle-scene` ora su parata, partita, galà e ingresso: verde, il rosso (tutti e due i varchi) cade su tutte e quattro.
- spalle-146 verde su tutte le cinque scene (stavolta anche la panchina) · test:logic 51/51.
- Foto: `spalle-presentatrice-bambini-prima-dopo.jpg`.
