# Giro 3266 · PO-3493 · Nella festa del gol decisivo nessun compagno copre l'eroe

**Nota di versione:** nella festa di un gol decisivo i compagni arrivano di fianco all'eroe e non gli passano più davanti al viso.

## Misura e causa
Scene forzate a passo fisso, esultanza corale di 7 s, corpi accesi, 384×758. Si contano i fotogrammi in cui un compagno sta fra la camera e l'eroe
(a meno di 2,5 u, a meno di 0,45 u di lato). Prima: 71 fotogrammi su 6 scene (fino a 31 in una, un secondo). Dopo: da 0 a 4.
La regola del giro 2377 (chi arriva a festa quasi finita si ferma di fianco) valeva solo per la festa breve; in quella corale l'ultimo compagno tagliava davanti all'eroe a 6 u/s.

## Correzione (src/12)
- La regola del 2377 vale anche nella festa corale.
- Chi entra negli ultimi 2,5 u dal davanti gira largo di lato e non attraversa la linea camera-eroe.
- Rosso `__CPM_NO_G3266`. Nessun effetto su esiti o probabilità di gol.

## Guardiani
`coro-2125` riscritto su scene forzate, col rosso del 3266.

## Prove riparate (sbagliava la prova, non il gioco)
| prova | che cosa non andava |
|---|---|
| barriera-viva-2365, barriera-tempo-2367 | la punizione dura di più dal giro 3211: filmavano troppo poco |
| frenata-2210, spalle-2615 | semi di partita non più validi: ora scene forzate; spalle calcolava male gli angoli negativi |
| intercetto-291, laterale-2613 | stesso errore sugli angoli |
| compagno-largo-2787 | soglia del solo braccio rosso (motivo nella testata) |
| rigore-191 | il braccio rosso era coperto da regole successive |
| testa-libera-2866 | semi non più validi: punizione forzata e colpo di testa con compagno messo sulla linea |
| tiri-2189 | aggiunta gi63 e schermo da telefono |
| posto-2085 | gi21 al posto di gi3, che stava sulla soglia |

## Non girato
Partita intera; intercetto-291 e laterale-2613 solo corretti nel calcolo.
