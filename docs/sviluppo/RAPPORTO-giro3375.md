# Giro 3375 (PO-3602): velo, hocus pocus e finta di corpo da fermo, un piede sempre a terra

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «la preparazione dei gesti in generale» deve diventare più naturale. Seguito del 3349 (doppio passo).

**Difetto misurato.** Le finte nascono sopra la clip di conduzione. Quando l'eroe le gioca senza spostarsi, tutti e due i piedi restavano per aria: velo (gi110) 67-78% dei fotogrammi, hocus pocus (gi100) 55%, finta di corpo (gi18, gi19) 67%. Sembrava una corsa sul posto.

**Correzione** (src/12, `_daFermo3375`, `VELO3375`, `HOCUS3375`, `_fermo3375`): se il tratto di finta non sposta l'eroe (stessa condizione del 3349) il gesto nasce sul corpo fermo riportato a terra. Velo e hocus pocus hanno una tabella propria: nel velo la gamba passa davvero
sopra il pallone, nell'hocus pocus passa dietro quella d'appoggio e tocca di là. La finta di corpo tiene la sua tabella. In corsa non cambia niente. Durate, esiti e camera invariati. Le clip si costruiscono una volta col resto dei gesti, l'azione sul corpo solo per l'eroe.
Destro e mancino. Rosso `__CPM_NO_G3375`.

**Misura dopo.** 0% in tutte le azioni provate da fermo (gi18, gi19, gi100, gi110 az. 0, 1, 2; gi10 az. 2, lenta). Nelle finte in corsa (gi3, gi11, gi20, gi30, gi174) clip di prima.

**Guardiano** `npm run finte-ferme-3375` (verde 0/0/0, rosso 67/55/67, ~75 s). Attrezzo: `provini-finte-3375.mjs`, un foglio con le finte viste da vicino in pochi secondi.

**Verdi:** finte-ferme-3375, velo-578, hocus-588, rientro-575, doppio-piede-3349, doppio-gesto-148, finta-resta-3298, finta-gambe-2317, test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera.
