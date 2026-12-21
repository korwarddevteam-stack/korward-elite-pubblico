# Giro 1161 · PO-1387: coppe e trofei giganti rispetto all'eroe

**Voce:** richiesta di Antonio del 21/12 alle 13:46: «La coppe ed i trofei sono giganti rispetto all'eroe».

## Dove ho cercato
- **Premiazione in campo** (src/12, `trophyGrp`), per coppa, campionato e internazionale: è la scena del difetto.
- **Parata sul pullman** (src/16): la coppa sta già a 0,31 dell'eroe, quindi sotto la scala vera (una coppa europea vera è circa 0,40 dell'altezza di un uomo). In foto a 412 px è piccola. Non l'ho toccata.
- **Galà** (src/16): trofeo di 0,65 m su una colonna, nessun eroe che lo tiene. Non l'ho toccato.
- **Bacheca:** è a schermo, non 3D. Fuori ambito.

## Misura prima
Telefono 412x915, corpi accesi, riquadro dei pezzi visibili in metri di scena. L'eroe è alto 1,70-1,90.

| trofeo | alto | largo |
|---|---|---|
| coppa | 0,71 | 0,73 |
| piatto di campionato | 0,61 | 0,53 |
| internazionale | 0,83 | 0,80 |

La coppa era larga quanto le spalle: in mano al compagno davanti alla camera copriva il busto (foto `confronto-cup-present.jpg`, a sinistra). Le coppe vere stanno fra 0,5 e 0,75 m di altezza e sono molto più strette.

## Correzione
- `_K1161()` in src/11 vale 0,78 e si applica alle tre scale della premiazione (src/12).
- Presa, mani e fondo della coppa si leggono già dalla scala, quindi seguono da soli.
- Rosso `__CPM_NO_G1161`.
- Il testimone `_mani191` porta anche la scala vera della coppa (`sc`).

## Misura dopo
| trofeo | alto | largo | rapporto con l'eroe |
|---|---|---|---|
| coppa | 0,56 | 0,57 | 0,30 |
| piatto | 0,47 | 0,33 | – |
| internazionale | 0,65 | 0,62 | – |

Foto prima e dopo in `docs/sviluppo/giro1161/confronto-*.jpg` (cup-present, int-lift, league-present).

## Guardiani
- **Nuovo `coppe-1161`:** VERDE. Il rosso si vede: coppa a 0,713.
- **`coppa-mani-191`:** la sonda usava 0,14 × 0,62 fisso per la presa, ora usa la scala vera. I due rossi girano alla grandezza di prima (`__CPM_NO_G1161`). Esiti: verde con scarto 0,08 e 0,03; rossi 0,49 e 0,21.
  - ⚠️ Il rosso del 443 è vicino alla soglia (0,21 contro 0,20).
- **Altri verdi:** `posa-sollevamento-191`, `premiazione-palco-191`, `palco-corpi-191`, `mister-77`, `cerimonie-192` (A, B).
- **`test:logic`:** 81/81.
- **`mappa-unica`:** 0.
