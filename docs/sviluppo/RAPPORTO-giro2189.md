# Giri 2189, 2190, 2191 · PO-2416, PO-2417, PO-2418 — tre tiri che si vedevano finti

Segnalati dal test critico di realismo sulla 7.999.700 (thread «Trovare i punti deboli del gioco»), riprodotti a passo fisso con `film-1700.mjs`.

| Giro | Difetto misurato | Causa | Ora |
|---|---|---|---|
| 2191 | il tiro passa dentro a un difensore (gi6 0,09-0,17 u dalle ossa, gi116 0,13-0,16) | nessuno guardava chi sta sulla linea fra pallone e porta | dal caricamento chi ha il corpo sulla traiettoria, sotto 2 u di quota, si scosta di mezzo passo dal suo lato (al massimo 4 u/s): 0,5-1,0 u |
| 2190 | la punizione «Tiro rasoterra» parata o in gol vola fino a 2,9 u | l'arco basso del giro 1624 valeva solo per il tiro fuori | il pallone corre a terra (0,24 u) sotto la barriera, che salta 0,15 s piu' tardi |
| 2189 | tiro al volo a 44 u/s (165 km/h, gi49), passaggi prima del tiro a 48 u/s (gi72) | durata contata dal punto della scena e non dal pallone; tetto dei passaggi a 48 u/s | tiro 28 u/s, passaggi al massimo 32 u/s (il racconto aspetta il pallone, mai oltre 0,4 s) |

Esiti, probabilita', bersagli e portiere non cambiano. Rossi: `__CPM_NO_G2189`, `__CPM_NO_G2190`, `__CPM_NO_G2191`. Guardiano `npm run tiri-2189` (verde e rosso, ~90 s).

`muro-tocca-1863`: il braccio rosso spegne anche i giri 2129, 1855 e 1596 e deve non passare la prova del verde. Dal giro 2129 il tiro teso trova spesso un corpo anche col rosso, quindi «due scene su sei senza nessuno» usciva a caso; le soglie del verde non cambiano.

## Nota di versione
I tiri non passano piu' dentro ai difensori, la punizione rasoterra resta davvero bassa e passa sotto la barriera, e tiri al volo e passaggi prima del tiro hanno velocita' da calcio vero.
