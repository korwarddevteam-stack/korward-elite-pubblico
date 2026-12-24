# Rapporto giro 1855 · PO-2082 · Il tiro murato

**Nota di versione:** Il tiro murato va dritto verso la porta, sbatte sul piede del difensore e schizza di lato: non attraversa più il corpo di chi ha calciato.

Richiesta PO (23/12): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Difetto (visto fotogramma per fotogramma, misurato sul corpo vero)
- Lo scarto di lato del rimbalzo (3,2 u, 7.197) stava dentro il volo: il tiro partiva a 32-58 gradi dalla porta.
- Il pallone attraversava chi aveva calciato: 0,13 u dalle ossa (gi9), 0,03 u (gi147).
- Dopo il muro si assestava 3 u indietro, di nuovo addosso a lui.
- Il volo era lento (circa 8 u/s) e a campana.

## Correzione (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G1855`)
- `_dritto1855`: il volo del tiro o della testa murati punta alla porta; lo scarto va tutto nel rimbalzo, dal lato opposto al corpo di chi ha tirato.
- `_calcio1855`: al calcio il conto si rifà con pallone e corpo dove sono davvero. Volo teso, 16 u/s, più lento solo se la gamba del difensore ha bisogno di tempo (mai sotto 8 u/s).
- Se il piede del difensore tocca il pallone prima della fine del volo, il muro è lì.
- Esito, probabilità e sorteggi non cambiano.

## Misure
| Scena | Angolo prima → dopo | Pallone dal corpo prima → dopo | Piede del difensore dopo |
|---|---|---|---|
| gi9 | 58° → 1-6° | 0,13 → 0,71-0,81 u | 0,14-0,21 u |
| gi147 | 32° → 1-3° | 0,03 → 0,92-0,95 u | 0,09-0,13 u |
| gi0 | 46° → 8° | 0,31 → 0,71 u | 0,15-0,16 u |

## Controlli
- Nuovo guardiano `npm run murato-corpo-1855` (verde e rosso).
- Verdi: tiro-murato-1349, muro-1596, aereo-1348, esiti-241, cross-murato-1287, difesa-343, mappa-unica. piede-598: braccio verde 8 su 8 entro 1 u, braccio rosso non finito nel tempo.
- Gate completo: PASS, impronta 00001505, 0 errori.
- muro-70: rosso 3 volte su 3 anche con il giro 1855 spento. Il suo braccio rosso chiede uno scarto oltre 10 u, che oggi non si produce più (0-4,6 u). È il controllo da aggiornare.
- muro-735 (tiro del compagno, codice non toccato): non finito in 560 s, non giudicato.

Video: `giri/giro1855/prima-dopo.mp4`. Visto e non toccato: nella scivolata su gi9 il corpo del difensore sfiora quello di chi ha tirato.
