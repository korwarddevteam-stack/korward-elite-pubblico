# Giro 2965 · PO-3192 · Il tiro del compagno parato arriva ai guanti

**Nota di versione:** quando il portiere para il tiro o il colpo di testa di un compagno, il pallone gli arriva davvero sui guanti e riparte da lì.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»

**Difetto misurato (caccia-2543, partite vere).** Su 4 colpi di testa parati in 13 partite il pallone si fermava a mezz'aria e rimbalzava a 0,8-1,0 u dalla mano più vicina.
**Causa (src/12).** Il punto d'arrivo stava 0,6 u davanti alla figura del motore, ma il tuffo disegnato porta il corpo 1,5-2,5 u più indietro.
**Correzione.** Il punto d'arrivo va dove i guanti del corpo disegnato possono arrivare (dalle spalle verso il pallone, a braccia quasi distese) e la respinta aspetta la fine del volo. Rosso `__CPM_NO_G2965`.
**Dopo:** 0,12 u dalla mano sui due cross (prima 0,96 e 0,84), 0,16 u su un lancio (prima 0,60).
**Tiro da vicinissimo (il portiere fa muro):** il punto è fra le due mani: 0,28 u (prima 0,67 e 0,76, controllo `parata-vicina-2712`).

**Guardiano** `npm run parata-mani-2965` (verde e rosso, circa 3 minuti).

**Esiti, probabilità e durata dell'azione non cambiano.**

**Video:** `giri/giro2965/prima-dopo.mp4`.
