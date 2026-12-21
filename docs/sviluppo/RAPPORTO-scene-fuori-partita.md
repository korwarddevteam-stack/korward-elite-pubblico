# Scene 3D fuori partita più credibili (21/12, ramo claude/project-thread-eexqna)

Richiesta di Antonio (16/12 e 21/12): scene 3D credibili e di qualità, con attenzione a mani e fluidità, senza pesare su memoria e prestazioni.
Il numero di giro e di PO li assegna il treno: i pezzi qui si chiamano SF1…SF4.

## Censimento (412 px, corpi accesi)
Ho usato `tests/visual/censimento-scene-1029.mjs`, a cui ho aggiunto la scena `aereo`, la scena `galavince` e la variabile `CPM_ALTO`, che dà l'altezza del riquadro vero della scena. Le scene sono 17, fotografate a 2/5/9 s e in alta definizione a 6/14/22 s.
Attenzione: il bordo campo vive in un riquadro alto il 46% dello schermo e l'infermeria in uno alto il 66%. A schermo pieno sembrano tagliate, ma nel gioco non lo sono.

Difetti in ordine di visibilità:
1. **Bordo campo: la rete del centro sportivo era una X da 2 m.** Si leggevano due fili giganti dietro al mister. → SF1
2. **Spogliatoio (pre-partita, festa, sconfitta, fascia): il soffitto era nero** e la plafoniera sembrava sospesa nel vuoto. → SF2
3. **Mister in piedi a braccia larghe (25-33°)**, posa ad A da manichino, a bordo campo e nello spogliatoio. → SF3
4. **Medico dell'infermeria, stesso difetto (29-33°).** → SF4

Scene viste senza difetti evidenti, perché già curate dai giri 1029, 1043-1053, 1105 e 1130: ufficio, firma, presentazione, spot, galà (i presentatori; l'eroe sul palco è tolto per scelta del PO 7.999.52), parata, pullman, aereo, sorteggio, scambio di maglia (guardiano scambio-1031 verde) e festa nello spogliatoio (a parte il soffitto).
Non le ho toccate perché sono di altri thread: bambini e mascotte (scuola, ospedale, autografi) e gli highlights.
Il ritiro non si disegna se lo si monta da solo. Il guardiano `ritiro-1029` fatto sul percorso vero è verde.

## Pezzi
| Pezzo | Commit | Cosa | Guardiano | Rosso | Misura |
|---|---|---|---|---|---|
| SF1 | 686cecc | rete con maglia da 12 cm, 33 pali, corrimano (2 InstancedMesh) | `npm run rete-sf1` | `__CPM_NO_GSF1` | maglia 0,12 m contro 2 m |
| SF2 | 9b03491 | controsoffitto a pannelli da 60 cm, chiaro, plafoniere incassate | `npm run soffitto-sf2` | `__CPM_NO_GSF2` | luminanza in alto 167 contro 50 |
| SF3 | 478ea00 | `braccia_SF3` (src/16): braccio che pende portato a 12°, dopo il mixer e prima di `_spalle146`; gesti sopra 60° intatti | `npm run braccia-sf3` | `__CPM_NO_GSF3` | 8-9° contro 25-31° |
| SF4 | f923046 | lo stesso per il medico dell'infermeria | `braccia-sf3` (braccio inf) | `__CPM_NO_GSF3` | 12° contro 29-33° |
| SF5 | ec04b0e | dita del mister seduto in ufficio accostate e pollice verso l'indice (`_ditaSF5`, una volta sulla posa ferma) | `npm run dita-sf5` | `__CPM_NO_GSF5` | ventaglio 12° contro 29,5°, pelle sopra il piano |
| SF6 | — | braccia del personale in autografi e ospedale: misurato, nessun adulto in posa ferma (16-24° erano applausi dei tifosi, eroe, bambini). Niente da correggere | — | — | — |
| SF7 | 789cb86 | galà, proclamazione: pavimento del palco satinato (il flash dei fotografi faceva una banda bianca su tutto il fondo) | `npm run pavimento-sf7` | `__CPM_NO_GSF7` | luminanza del fondo 53 contro 114 |
| SF8 | e3af0a8 | palleggio di spot e scuola calcio: il pallone esce in avanti dai tratti della gamba dopo la fisica (`_pallaFuoriSF8`) | `npm run palleggio-sf8` | `__CPM_NO_GSF8` | 0 fotogrammi compenetrati contro 9-12% (fino a 8,9-11,6 cm) |

Ho fatto girare questi guardiani e sono verdi: test:logic, bordocampo-876, bordocampo-1029, chioma-bordocampo-1029, spogliatoio-854, spogliatoio-1026, spalle-scene, infermeria-1018, infermeria-1029, scambio-1031 e ritiro-1029.
Non ho fatto girare né la catena completa né la mappa: è compito del treno.
Il costo è minimo: SF1 aggiunge 2 chiamate di disegno e SF2 aggiunge 1 tela da 128 px e 3 cornici, mentre SF3 e SF4 non allocano niente a ogni fotogramma.

Foto prima e dopo, a 412 px, in project-files `giri/scene-fuori-partita/`.

## Candidati successivi
- (SF5, SF7, SF8 fatti; SF6 senza difetto.) Verdi anche dita-sf5, pavimento-sf7, palleggio-sf8, gala-1029, gala-3d, impegni-863.
- Mani in primo piano (firma, infermeria, spot, spogliatoio, bordo campo): nessun difetto grave; l'eroe dello spot tiene le dita un po' chiuse ad anello (clip), lieve.
- Intervista 3D: eroe a manichino bianco in posa a T, ma la scena e' codice morto (si monta solo col rosso `__CPM_NO963`): non toccata.
