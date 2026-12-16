# Giro 1031 (PO-1221) — scambio di maglia: stoffa vera, piedi fermi, corpi vivi, scambio più raro

Base: main 7.999.383 (eac606c). Ramo `claude/project-thread-chf6br`. GAME_VERSION, main e docs/governo non toccati.

## Richiesta (parole del PO, 16/12)
- 09:07 «Lo scambio delle maglie è ancora brutto da vedere, poco realistico e fluido, sembrano robot e la maglia sembra di marmo. Va migliorata molto questa scena. Inoltre lo scambio delle maglie lo farei un po' più raro, dopo un po' stufa.»
- 09:15 «Durante lo scambio delle maglie i giocatori camminano sul posto, devono stare fermi con i piedi.»
- 08:53 scene 3D credibili e di qualità, badando a prestazioni e memoria.

## Misura prima (main 7.999.383)
- maglia: sagoma piatta rigida sempre voltata verso la camera, sospesa fra le mani;
- piedi: fino a 1,9 u di spostamento nella scena (ingresso a piedi, assestamento sulla stretta, scivolate in abbraccio e congedo);
- corpi fermi fra un gesto e l'altro; mano più veloce 5,6 u/s;
- scambio a ogni partita idonea (38 su 38 nella prova di due stagioni).

## Cosa cambia (src/12, src/15)
1. **La maglia è stoffa** (`_stoffa1031`/`_passo1031`): griglia 15×13 a Verlet, passo fisso 1/60 s (al massimo 4 passi per fotogramma), gravità, vento leggero, vincoli di struttura/taglio/piega, collisione con testa, petto e bacino dei due corpi, appesa alle due mani (punti 3 e 11 sui palmi). Trama, colletto, polsini e cuciture disegnati una volta su una tela 64 px.
2. **Gesti nuovi** (chiavi `togli868`/`scambio868`/`indossa868`/`abbraccio868`): presa incrociata dell'orlo, maglia su davanti al viso e sfilata dalla testa, scambio all'altezza del petto, infilata dalla testa, abbraccio col busto che si inclina e la clavicola che porta la mano sulla schiena (`_clav1031` + IK).
3. **Piedi fermi**: i due giocatori sono già a 0,31 dal centro dall'inizio della scena (niente camminata d'ingresso), posa `fermi868` in incontro e congedo, peso del gesto pieno al primo fotogramma (niente miscela con la corsa).
3b. **Abbraccio (seconda stesura, Antonio 16/12 18:48 «L'abbraccio mi sembra peggiorato addirittura... Era meglio prima»).** Misurato sulle foto: la prima stesura teneva i due a 0,62 u e li faceva abbracciare piegando il busto di 30°, con le teste che si scontravano. Ora per abbracciarsi si sporge tutto il corpo: il bacino va avanti di 0,14 u e scende di 4,5 cm, i piedi restano piantati (`_gambe1031`: IK a due ossa + rifinitura ciclica nello spazio del genitore, il piede tiene l'orientamento), busto quasi dritto (8-10°), sfalsati di lato di 0,14 u come nel 1025. Petti 0,35 u (prima stesura 0,39, main 0,32). Il braccio dell'abbraccio ha il gomito verso il basso (`_ik1025(...,giu)`): col braccio quasi teso il piano preso dalla clip si ribaltava e la mano saltava di 7 cm in un fotogramma (4,4 u/s, ora 2,7).
4. **Corpo vivo** (`_vita1031`): ogni osso del busto e delle braccia segue la clip con un filtro nel tempo (niente scatti ai cambi di gesto), respiro sul petto, peso che passa da un piede all'altro, testa mai ferma; più lento quando si scioglie l'abbraccio.
5. **Camera di 3/4** in togli/scambio/indossa (di lato la stoffa si vedeva di taglio).
6. **Più raro** (`_raro1031`, chiamato da `_decidi868` in src/15): deterministico su stagione+settimana+avversario, 34 % delle partite idonee (50 % se campione), mai prima di 6 settimane dall'ultimo.

## Misura dopo
| | prima | dopo |
|---|---|---|
| piedi (8 punti, max) | 1921 mm | 0,91 mm (0,4 fuori dall'abbraccio) |
| mano più veloce fuori dagli stacchi | 5,6 u/s | 2,71-2,76 u/s |
| maglia di stoffa (fotogrammi) | 0 | 187 |
| pende / piega / onda | — | 0,43 / 75° / 0,73-0,87 |
| petto prima della stretta | fermo | 5 mm |
| scambi per stagione (tutte idonee) | 38 | 4 e 6, distanza ≥ 6 sett. |

Memoria: due griglie da 195 vertici e due tele 64 px, create una volta all'inizio della scena e liberate alla successiva; nessun array nuovo per fotogramma nel ciclo della stoffa (sfere in un `Float32Array` riusato). Il primo fotogramma (t 0,033) ha il salto dello stacco iniziale, già escluso dai guardiani.

Foto prima/dopo a 412 px: `docs/sviluppo/giro1031-scambio-prima-dopo.jpg` (prima stesura) e `docs/sviluppo/giro1031-abbraccio-prima-dopo.jpg` (abbraccio rifatto).

## Guardiano
`npm run scambio-1031` (riga di src/12 della MAPPA). Verde: P piedi ≤ 1,5 mm (misurato 0,91) · F mano ≤ 4 u/s · S stoffa (≥100 fotogrammi, pende, piega, onda) · V petto ≥ 3 mm prima della stretta · R rarità (≤ 7 a stagione, distanza ≥ 6, deterministica). Rosso `__CPM_NO_G1031`: deve cadere su P F S R (visto).
Adattato `maglia-868` (braccio G: con 1031 i due sono fermi a ±0,31 dall'inizio).

## Controlli girati
scambio-1031 verde+rosso · scambio-1025 verde+rosso · maglia-868 verde+rosso · segni-866 · mappa-unica · test:logic 51/51 · check-src.
**Non girati** (al treno): gate 14/14, catena completa, partita-vera, spalle-146, pelle-240, memoria-938.

## Rossi / rischi
- `_decidi868` ora salta lo scambio in circa 2 partite idonee su 3: una sonda che aspetta lo scambio in una partita qualunque deve forzarlo (`_forza`) come fanno 868/1025/1031.
- La vita del corpo gira dopo la regola delle spalle e si disfa a inizio fotogramma (ordine inverso: abbraccio, vita, presa).
