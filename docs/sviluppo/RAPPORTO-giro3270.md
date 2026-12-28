# Giro 3270 · PO-3497: il piede d'appoggio nel rigore

**Difetto** (trovato da `gesto-177`, misurato sulle ossa del corpo disegnato, 1/60 s, gi5 e gi58): mentre l'eroe calcia il rigore, il piede
d'appoggio stava 13 cm sopra il prato e scivolava di 3,8-3,9 cm a fotogramma, dall'appoggio fino a 5 fotogrammi dopo il tocco.

**Causa**: il profilo `_g177Prof` (src/12) fa avanzare il corpo di quanto serve perché il piede a terra resti fermo, ma considera «a terra»
solo un piede a meno di 0,07 u dalla quota più bassa di tutta la clip. Nella clip `penalty` i piedi stanno 6-16 cm sopra quella quota
proprio al momento del calcio: il codice credeva il corpo in volo e teneva l'ultima velocità (8 cm a fotogramma).

**Correzione** (rosso `__CPM_NO_G3270`, solo clip `penalty`):
- chi tiene fermo il passo è sempre il piede più basso, con 0,02 u di isteresi fra un piede e l'altro;
- il corpo disegnato scende di quanto il piede più basso sta sopra il prato (media pesata su 11 campioni, massimo 0,16 u, sfumata col peso del
  gesto), un po' meno nell'istante del tocco perché la punta prenda il pallone e non ci passi sotto.

| gi5, prima azione | prima | dopo |
|---|---|---|
| caviglia d'appoggio sopra l'attesa | +13,3 cm | +4 cm circa |
| scivolamento mediano | 3,9 cm/f | 1,9 cm/f |
| scivolamento fra il tocco e 5 fotogrammi dopo | 2,0-4,9 cm/f | 0,2-1,2 cm/f |

La probabilità del gol e la traiettoria del pallone non cambiano.

**Guardiano**: `gesto-177`, soglia della caviglia da 20 a 8 cm e braccio rosso nuovo per il 3270. Era rosso da prima di questo giro.

**Limite dichiarato**: vale per il rigore calciato in partita. La punizione usa un'altra clip e non è toccata.

**Prove**: gate PASS 00001505 (191 scene). Verdi in locale: gesto-177, rigore-rincorsa-3213, rigore-area-3210, punizione-ferma-3211, guanti-gol-3137.

**Due prove che misuravano male**, corrette:
- `legno-rete-1761`: contava come difetto il pallone che in rete prosegue la sua diagonale (giro 2957). Ora conta solo il ritorno verso il
  centro, che era il difetto del giro 1761 (verde 0,00 u, rosso 2,27 u).
- `spalle-2615`: contava anche la svolta secca di 4 fotogrammi. Ora giudica i tratti di oltre 5 fotogrammi di fila (verde 0/273, rosso 64/264).

**Visto e non corretto qui**: `budget-1631` è rosso sul peso scaricato (33,5 MB contro 31,8), disegni e triangoli nei limiti.
