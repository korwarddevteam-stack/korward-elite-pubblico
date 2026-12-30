# Giro 3835 (PO-4062) — Riparato perde-palla-1594

**Richiesta.** Segnalazione del thread dei tiri: `perde-palla-1594` rosso anche nel treno grande. Solo controlli, il gioco non cambia.

**Causa.** Il braccio rosso `__CPM_NO_G3431` non mostrava piu' il difetto: le regole 3725 e 3765 tengono gia' libera la strada dell'eroe. Provato su sei scene (gi31 az. 0, 1 e 2; gi133, gi138 e gi155 az. 1): con e senza 3431 la distanza minima e' uguale entro 0,05 u.

**Correzione.** Tolto quel braccio. La distanza dall'eroe ora si misura da quando il portatore si muove, non solo da quando il pallone e' lontano: l'incrocio fra i due corpi prima restava fuori. Soglie invariate.

**Misura.** Verde: corsa 5,4-5,6 u, distanza minima 1,52-1,56 u (chiesta 1). Rosso 1594: 0-1,0 u di corsa.

**Limite.** Per la sola distanza dall'eroe non c'e' piu' una prova del rosso.

**Verdi.** perde-palla-1594 (~2 min).
