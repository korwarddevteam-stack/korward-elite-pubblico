# Giro 2128 · PO-2355 · Il cross respinto tocca davvero chi lo respinge

Richiesta di Antonio (23/12, 23:31): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Nota di versione
Quando un difensore respinge un cross, ora il pallone gli sbatte addosso e schizza via di lato. Prima gli passava accanto o attraverso, e a volte il difensore passava attraverso chi crossava.

## Difetto misurato
Distanza fra pallone e ossa del corpo disegnato nel fotogramma della svolta, esito «blocked», telefono 384×758. Senza la correzione: 16:0 1,65 u · 91:0 1,96 · 87:0 1,43 · 100:0 1,25 · 102:2 1,08 · 102:0 0,06. Per fotogramma: gi16 il pallone passa a 0,5 u dal piede e tira dritto; gi91 scorre 0,3 s lungo braccio e testa; gi102 l'uomo arriva da 9 u a 17 u/s.

## Causa
Il cross murato (giro 1287) sceglieva l'uomo più vicino a un punto fisso e rimbalzava sul punto, non sul corpo; il rimbalzo era a caso. Il tiro era già corretto dai giri 1855 e 1863, il cross no.

## Correzione (`src/12`, rosso `__CPM_NO_G2128`)
Il cross respinto usa la stessa strada del tiro, con la direzione del cross al posto della porta: uomo, distanza e contatto sulle ossa. Dopo il contatto il pallone va di lato, lontano da chi ha crossato, e un poco indietro. L'uomo si cerca fino a 16 u, corre e poi scivola; se e' gia' a un passo dalla linea del pallone resta in piedi e si fa colpire, senza passare attraverso chi crossa. Esito invariato.

## Controlli
- `cross-tocca-2128` (nuovo, riga `src/12` della mappa): verde, distanza al rimbalzo 0,29-0,51 u in 6 scene su 6; col rosso 0,24-4,94 u, tre scene oltre 1,4.
- Scene in più, solo verde, : 17:0 0,20 · 46:0 0,20 · 42:1 0,34 · 63:2 0,13 · 72:2 0,11 u (versione precedente all'ultimo ritocco).
- Vicini verdi: `mappa-unica`, `muro-1596`, `fasce-364`, `cross-murato-1287`, `difesa-343`, `esiti-241`, `test:logic`.
- `murato-corpo-1855` ROSSO su gi9 (corpo 0,24 contro 0,27). Rifatto sei volte per parte: 3 rossi su 6 con il giro 2128, 2 su 6 con il giro 2128 spento. La scena gi9 e' instabile di suo e il giro non tocca i tiri: rosso non dovuto a questo giro, da stabilizzare.
- Gate completo: PASS, impronta 00001505, 0 fallimenti.
- **Video:** `/mnt/project-files/giri/giro2128/prima-dopo.mp4` (scene 16, 91 e 102).

## Non coperto
Telefono vero. Le punizioni crossate respinte (gi14, gi15) non passano di qui: guardate, rimbalzano a 0,1-1,0 u da un difensore.
