# Giro 3575 · PO-3802 · Le scene delle scelte si vestono a pezzi

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Come è stato trovato
Due carriere giocate da sole sul gioco vero (versione 798), processore rallentato quattro volte, registrando ogni punto in cui la pagina resta ferma. Fra i fermi più lunghi: le persone delle scene montate da
`StaffStage2576` (contestazione, lite, murale, accademia, campetto, preparatore, mental coach, nascita) venivano vestite tutte insieme dietro la Home, 0,9-1,4 s di fila. Il giro 3549 aveva corretto impegni, infermeria e festa, non queste.

## La correzione (src/16)
- `personaG`: vestire una persona è un generatore che cede dopo il corpo, la divisa e ogni pezzo del vestito; `persona` lo percorre d'un fiato.
- `staff` di un ambiente può essere un generatore che cede dopo ogni persona; anche l'eroe (`eroeG`).
- Finché la scena è nascosta passa da `corpi3549` (giro 3549); aperta senza preparazione è tutto d'un fiato, come prima. La riunione tecnica (3504) resta com'era.
- Rosso `__CPM_NO_G3575`.

## Misure (banco, CPU x2, scheda grafica simulata, stessa corsa per i due bracci)
| Scena | Vestire tutti d'un fiato (prima) | Pezzo più lungo (dopo) | Fermo più lungo della pagina, prima → dopo | Scena aperta dopo, prima → dopo |
|---|---|---|---|---|
| Contestazione | 1813 ms | 263 ms | 1891 → 361 ms | 7,7 → 8,4 s |
| Preparatore | 1286 ms | 374 ms | 1287 → 589 ms | 6,5 → 7,1 s |
| Lite fra compagni | non misurato | non misurato | 459 → 460 ms | 4,3 → 6,4 s |

Costo dichiarato: dietro la Home la scena è pronta 0,6-2 s più tardi, perché fra un pezzo e l'altro passano i tocchi. Nella lite il fermo più lungo è un altro pezzo e non cambia.
Immagini dei due bracci guardate affiancate per tutte e tre: stesse persone, stessi vestiti. Telefono vero non misurato.

## Scartato
Volti «non pronti» all'apertura della lite segnalati dalla prova automatica: falso allarme, dalla foto sono pronti e giusti.

## Guardiano
`npm run corpi-3575` (riga src/16): contestazione e preparatore, il pezzo più lungo al massimo metà di quanto dura vestire tutti insieme nel rosso, stessi corpi, scena pronta.
La prima stesura giudicava il fermo della pagina intera ed è uscita rossa una volta: nel braccio rosso del preparatore il fermo andava da 557 a 1323 ms. Ora misura solo il vestire (`fiato3575`).
Stesso difetto trovato in `corpi-3549`, fisioterapia (538-1508 ms senza il giro, rosso una volta): stessa correzione (`fiato3549`). La soglia di 0,7 non è cambiata.

## Controlli
Verdi: corpi-3575, corpi-3549, contesta-2808, lite-2809, gente-2580, staff-2576, notte-2804, riunione-2789, campetto-2816, memoria-2576, viso-sempre-3227, design-system, test:logic, mappa-unica, check-src IDENTICO.
`pronta-3437`: tutte le scene verdi tranne il matrimonio, che dopo il tocco non si vede entro 90 s; succede uguale con questo giro spento (difetto o sonda già sulla 798: lo guarda il giro 3576).
Non girati, lasciati al treno: gate completo, partita-vera, sentinelle, career-critical.
