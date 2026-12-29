# Giro 3400 (PO-3627): vinta la chiusura, l'eroe riparte invece di restare a gambe larghe

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto misurato** (partite vere, semi 483 hl 2 e 484 hl 1, «Chiusura immediata» riuscita). Il piede toccava il pallone a 0,6 s; poi fino a 1,5 s la gamba restava tesa nella posa e il corpo avanzava di circa mezzo metro.

**Causa.** Tre regole insieme: la posa durava fino in fondo, la ripartenza (giri 3265 e 3293) cominciava solo a 0,9 s, e finché durava l'azione il corpo guardava il pallone, cioè alle spalle della corsa.

**Correzione** (src/12). Intervento in piedi vinto col pallone già lontano dal piede: la ripartenza parte a 0,7 s, la posa si scioglie a metà, l'eroe si gira dove corre. Corre un po' più a lungo alla stessa velocità, per non fermarsi prima della fine. Non vale quando è l'eroe a portare via il pallone (giro 3348) né per spallata e scivolata. Rosso `__CPM_NO_G3400`. Esiti e durata invariati.

**Misura dopo** (seme 483). Strada fra 0,7 e 1,4 s: 2,37 u (rosso 1,18). Posa ancora montata a 1,1-1,3 s: 0,05 (rosso 0,89). Angolo fra corpo e corsa a 1,35-1,65 s: 8 gradi (rosso 178).

**Guardiano** `npm run spazzato-riparte-3400` (verde e rosso, circa 45 s).

**Verdi:** spazzato-riparte-3400, vinto-corre-3348, anticipo-riparte-3293, scivolata-riparte-3265, piede-pallone-3289, battuto-parte-3347, contrasto-terra-3202, guardia-contrasto-3297, recupero-dietro-3158, affondo-2335, difesa-343, vincitore-2112, test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera, allungo-605 (oltre 8 minuti).
