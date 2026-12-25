# Giro 2317 · PO-2544 · Nella finta le gambe vanno a passo d'uomo

**Nota di versione:** Nelle finte (finta, sterzata, rientro, doppio passo, elastico, tunnel, hocus pocus, velo) le gambe non corrono più a velocità doppia: i passi sono quelli di un uomo e il movimento si legge.

Richiesta di Antonio, 25/12: «concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## Causa misurata
Le finte sono costruite sopra la clip di conduzione (1,375 s) e si giocano in 0,55 s: la corsa sotto la finta girava a 2,5 volte la sua velocità, coi polpacci a 40-50 gradi per fotogramma.

## Correzione
`_lenta2317` (src/12): prima di costruire le finte la base viene ricampionata a 0,42. Le pose della finta, la sua durata, il pallone e gli esiti non cambiano. Rosso `__CPM_NO_G2317`.

## Misure (fotogrammi in cui un osso della gamba gira di oltre 30 gradi, stesse scene)
| Finta | prima | dopo |
|---|---|---|
| finta (gi116, gi18) | 7 e 8 | 0 e 0 |
| doppio passo (gi21, gi94) | 12 e 11 | 1 e 1 |
| sterzata (gi176) | 9 | 1 |
| elastico (gi93) | 8 | 0 |
| tunnel (gi98) | 9 | 0 |
| hocus pocus (gi100) | 6 | 0 |
| velo (gi110) | 7 | 0 |

Guardiano nuovo `finta-gambe-2317` (circa 45 s, quattro scene, verde e rosso insieme; controlla anche che la durata non cambi).

## Controllo difesa-343 riparato
«1 non giudicato» su gi65 (corsa del 24/12 17:50 e due corse del 25/12): il testimone raccoglieva anche la richiesta della partita sotto, con chiave 0, che si risolveva mentre la scena veniva forzata. Quella richiesta non arriva mai al contatto perché la scena è stata sostituita. Il controllo ora giudica solo le scene forzate (chiave da 10000 in su) e stampa quante richieste scarta. È un difetto del controllo, non del gioco: su pagina nuova gi65 è giusto in tutte le prove.
