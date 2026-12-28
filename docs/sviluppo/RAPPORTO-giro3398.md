# Giro 3398 · PO-3625 · Le scene 3D chiuse restavano in memoria

**Richiesta** (Antonio, 28/12): «le prestazioni del gioco devono essere davvero importanti».

## Difetto e causa (misurati in modalità gioco, senza `?cpmtest=1`)
Chiusa una scena 3D, alcuni testimoni `window.__CPM_*`, scritti anche in gioco, tenevano un corpo, uno scheletro, un mixer o una funzione della scena.
Un oggetto 3D tiene il suo genitore, quindi restava viva la scena intera fino alla successiva dello stesso tipo.
- folla: `__CPM_FOLLA129.corpi2705` / `abiti2704` (serata di presentazione);
- parata: `__CPM_AUT2450.g` / `.viso`;
- arrivo del pullman: `__CPM_G1020.gente2535`;
- l'ultimo autobus: `__CPM_BUS2625`.

## Correzione
- `src/16` `_velo1029`: il disegnatore ricorda le scene che ha disegnato; alla chiusura `_lascia3398` toglie dai testimoni ogni riferimento a un oggetto di
  quelle scene. Numeri, testi e altre scene non si toccano. Le funzioni si tolgono solo da due testimoni nominati (`FUN3398`).
- `src/11`: le due funzioni della folla esistono solo sul banco quando un controllo le chiede (`__CPM_FOLLA_FN3398`).
- Sul banco i testimoni restano: i controlli li leggono dopo la chiusura. Rosso `__CPM_NO_G3398`.

## Misura (stesse 5 scene aperte e chiuse di fila)
| dopo la chiusura | prima | dopo |
|---|---|---|
| presentazione | 27,9 MB · 981 oggetti | 17,5 MB · 214 |
| parata | 63,3 MB · 10180 | 23,6 MB · 375 |
| pullman | 71,7 MB · 11470 | 24,9 MB · 379 |
| pullman di sera | 72,5 MB · 11467 | 25,7 MB · 379 |
| spogliatoio | 73,9 MB · 11467 | 27,1 MB · 375 |

Censimento di 67 scene in due metà: 66 non lasciano niente. L'unica che resta è `InterviewStage3D`, codice morto non raggiungibile in gioco.
Costo alla chiusura: 3,6 ms serata, 5,7 ms parata, 4,9 ms pullman (una volta, banco).

## Guardiano
`npm run memoria-scene-3398` (circa 75 s, i due bracci insieme): VERDE 0 scene su 5, braccio rosso 5 su 5.

## Controlli rossi del treno grande del 27/12
- `memoria-2570` e `memoria-2576`: braccio rosso cieco dal giro 3033, che chiude il contesto passando dal prototipo di WebGL; ora la sonda blocca anche quello. Bracci rossi di nuovo verdi (0 contesti chiusi su 15 e su 12), bracci verdi verdi. In `memoria-2576` il braccio rosso fa un giro e non due: con i contesti davvero aperti il browser del banco finiva la memoria.
- `ritmo-2051`, `testi-2236`: controlli aggiornati al gioco di oggi (velo, testo «Il video gira dappertutto»); `ritmo-2051` rifatto solo su pullman e firma.
- `braccia-vicino-2705`, `tifosi-giusti-2704`: accendono `__CPM_FOLLA_FN3398`. Verdi.
- `apri-2907`, `fondali-1898`, `crescita-2567`, `gesto-1224`, `ritiro-1774`: verdi rifatti da soli.
- Lasciati ai loro thread, non toccati: `ridondanze-2641` (testi: la scritta della scena ripetuta al 130% in spot, ufficio, bordo campo) e `citta-2508` (ambienti: tele della scuola 0,88 su 0,7 Mpx).
- `gesti-sguardi-992`: 0,51 contro 0,5 cm su un gesto spento nel gioco, soglia non toccata.

## Controlli vicini
Verdi: memoria-2560, braccia-vicino-2705, tifosi-giusti-2704, fuori-quadro-3256, viso-pacchetto-3397, mister-leggero-3390, testi 2236.

## Non girati
`carico-3033`: sul banco non finisce entro il tempo massimo (700 s), esito non disponibile.
Gate completo, partita-vera, sentinelle: al treno.
