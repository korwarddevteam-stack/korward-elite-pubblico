# Giro 1173 · PO-1399 · Bordo campo del centro sportivo: panchina vera, prato, sacca, palazzina

**Richiesta.** Antonio 21/12 14:27: «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e
realistici.» Coordinatore 21/12 16:44: «tieni sempre il costo di ogni scena sotto circa il 15%».

**Scena.** `BordoCampoStage876` (src/16): il mister ti prende da parte a bordo campo nella settimana del big match. Riquadro del gioco:
412 x 421 (46% dei 915 del telefono).

## Prima (misurato, foto `docs/sviluppo/giro1173/bordocampo-prima.jpg`)
- sedili a scatole piatte rosa dietro un vetro lattiginoso senza telaio; il guscio scendeva fino alle ginocchia davanti ai sedili;
- prato a macchie: pixel di una trama da 512 su 16 m, ingranditi vicino alla camera;
- sacca nera a palla, palazzina a scatola con cinque lastre blu, cielo su una sfera intera;
- 42 chiamate di disegno.

## Dopo (`_bordo1173`, src/16; rosso `window.__CPM_NO_G1173`)
- **panchina**: sedili stampati a guscio (profilo curvo estruso con bordi arrotondati, plastica lucida nel colore del club) su una trave
  con piantoni; guscio in policarbonato chiaro con fianchi pieni sul profilo del tetto, tetto che sporge e finisce all'altezza della testa,
  profili d'alluminio su ogni bordo, fascia del club sul bordo del tetto, pavimento in gomma, asciugamano piegato su un sedile, borracce;
- **prato**: fili d'erba veri (piastrella di 50 cm) come mappa, righe del tosaerba e chiazze morbide moltiplicate nello stesso materiale;
- **sacca** da allenamento con fondi tondi, bande del club, maniglie e cerniera; **palazzina** con intonaco, finestre col telaio, porta a
  vetri, fascia del club, zoccolo in UNA trama; **chiome** con trama di foglie;
- **costo**: materiali Lambert (Phong solo per i sedili), cielo solo come fascia sull'orizzonte sopra il fondo, pezzi fermi a tinta unita
  uniti in UNA maglia coi colori nei vertici, palloni in un'altra.

## Misure (guardiano `npm run bordocampo-1173`, 412 x 421, corpi accesi, pagine nuove)
| | verde | rosso |
|---|---|---|
| dettaglio panchina (gradiente, righe 48-80%) | 9,96 | 3,39 |
| dettaglio prato (righe 88-99%) | 6,84 | 2,39 |
| chiamate di disegno | 20 | 42 |
| fotogrammi/s (migliore di 4 finestre) | 25,7 | 20,7 |
| texture | 1,48 Mpx | 1,58 Mpx |
| heap dopo 2 raccolte | 42 MB | 41 MB |

La scena ora costa MENO di prima (+24% di fotogrammi sul banco), con più dettaglio.

## Guardiani vicini
- `bordocampo-1029`: il suo braccio rosso (alberi di prima, 28 maglie) con la panchina nuova veniva unito in una sola chiamata e il confronto
  «chiamate non crescono» non separava più. Ora gira tutti e due i bracci con `__CPM_NO_G1173` (misura gli alberi nella scena di prima). VERDE.
- `chioma-bordocampo-1029`, `rete-sf1`, `bordocampo-876` (compito, pelle del mister), `tuta-876` (quattro bracci): VERDI.
- Non girato: `gesti-sguardi-992` (misura lo sguardo del mister, che non e' toccato).

## Fuori ambito
Il mister, la regia e le luci non sono toccati.
