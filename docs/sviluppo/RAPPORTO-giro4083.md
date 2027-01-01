# Giro 4083 (PO-4310) — città e stadi: censimento e cartelloni smaltati dei «mattoni»

Richiesta di Antonio (1/1/2027 00:53 UTC): «migliora la qualità delle città e degli stadi.»
Vincolo del treno: solo ritocchi sicuri, niente triangoli nuovi senza `budget-1631`; il resto proposto per dopo la produzione.

## Censimento (foto non nel repo: sono nella cartella del progetto, giri/4083/)

- 18 modelli di stadio di notte (vista di gioco, curva, tribuna), 13 di giorno e al tramonto (gioco, tv), 9 sotto la pioggia (notte e giorno), 4 all'ingresso in campo (borgo, mattoni, vela, arena).
- Città: parata e arrivo del pullman per 5 club (Salerno, Roma, Parigi, Modena, un club piccolo senza monumenti).
- Nessun errore di pagina in nessuna scena.

Difetti, dal più visibile:
1. **Stadi «mattoni»: i cartelloni dipinti lungo il campo sono slavati** (verde acqua e celeste pastello, la scritta chiara quasi non si legge). **Corretto qui.**
2. Negli highlight tutti gli stadi si somigliano: la camera bassa vede quasi solo un muro di tifosi, lo striscione del club e gli stessi cartelloni. Lavoro grande (proposto sotto).
3. Il tabellone esce tagliato dal bordo alto del quadro negli highlight di comunale, collina, ferro. Non toccato: la sua quota la tiene `led-appoggiato-2732`.
4. Vista di fianco: la striscia LED a terra copre il terzo basso dei cartelloni dietro. Non toccato (zona sponsor, altro thread).
5. Nelle viste larghe lo zoccolo sotto gli spalti è un muro grigio liscio. Minore.
6. Borgo/provincia: il fondale di case sembra cartone piatto; bandieroni grandi sopra una tribuna piccola (bandiere = thread coreografie, non toccato).
7. Città: Roma buona (Colosseo, Vittoriano: le quadrighe sono macchie verde scuro grossolane); Salerno (castello, duomo, Stazione Marittima con una banchina piatta e una macchia rossa di fumo); Parigi e Modena buone; un club piccolo senza monumenti ha solo palazzi generici; la parata è sempre di notte; l'arrivo del pullman ha la stessa composizione in ogni città.

## Causa misurata del difetto 1

In `_tex758` (src/12) la tela dei cartelloni dipinti riceve la codifica sRGB solo per `borgo`; negli stadi `mattoni` la tela è letta come lineare (colori sbiancati) e il materiale Lambert ha un bagliore proprio 0x2a2a2a (16%) che li schiarisce ancora.

## Cosa cambia

- src/12 `_tex758`: anche i cartelloni dipinti dei `mattoni` hanno la codifica sRGB.
- src/12 `_mkAdBoard`: bagliore proprio dei cartelloni `mattoni` 0x0c0c0c (5%) invece di 0x2a2a2a.
- Borgo e tutti gli altri stadi: invariati (il guardiano li controlla).
- Costo: triangoli e disegni invariati; un programma grafico in meno (67 contro 68 di notte, 65 contro 66 di giorno, sulla stessa scena).

## Cosa NON cambia

Forme, triangoli, tele, tabelloni, striscia LED, folla, coreografie, città, pullman, parata.

## Guardiano

`npm run smalto-4083` (riga della MAPPA di src/12-/src/13-): mattoni 25.000 di notte, borgo 3.000, moderno_it 50.000.
- verde: mattoni lambert 21 · sRGB 21 · bagliore 0,047; borgo 21/21 · 0,165; moderno solo MeshBasic 21 → uscita 0.
- rosso (`CPM_ROSSO=1` → `__CPM_NO_G4083`): mattoni sRGB 0, bagliore 0,165 → uscita 1.

Sonda neutra `sonda-citta-4083.mjs` (nessuno script npm la nomina): fotografa parata, pullman, autografi, aereo per un club.

## Controlli eseguiti (catena grafica + area)

| controllo | esito |
|---|---|
| smalto-4083 verde / rosso | uscita 0 / uscita 1 |
| mappa-unica | verde col verde, rosso con la mappa vecchia |
| test:logic | uscita 0 |
| save-compat | uscita 0 |
| design-system | SISTEMA GRAFICO OK |
| griglia-mobile | uscita 0, 14 schermate × 5 larghezze |
| career-critical | uscita 0 |
| cartelloni-1674 | VERDE |

Non girati: gate completo, `partita-vera`, `budget-1631` (nessun triangolo nuovo). I report rigenerati da `design-system` in docs/collaudo-grafico non sono nel commit.

## Proposta per dopo la produzione (lavori grandi)

1. Identità dello stadio nell'inquadratura degli highlight: un elemento del modello sempre nel quadro (copertura, colonne, tabellone) invece del solo muro di tifosi.
2. Monumenti da rifinire: quadrighe del Vittoriano, banchina e fumo della Stazione Marittima di Salerno.
3. Arrivo del pullman diverso per tipo di stadio e parata anche di giorno.
4. Zoccolo degli spalti con una trama (calcestruzzo, ingressi) invece del grigio liscio.
5. Ordine degli strati fra striscia LED a terra e cartelloni dietro.

Non posso confermare la resa sul telefono di Antonio: misurato solo sul banco (Chromium senza scheda grafica).
