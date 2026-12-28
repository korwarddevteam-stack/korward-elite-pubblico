# Giro 3488 · PO-3715 · le mani scendono sulle cosce da sopra

**Difetto.** `mani-cosce-1884` usciva rosso circa una volta su 12 («una mano dentro la coscia di 15-16 mm»). Non era il controllo: seguendo tutti i passi, a ogni spogliatoio due compagni
che finiscono un gesto riportano le mani sulle cosce passandoci dentro, fino a 41 mm, per circa un terzo di secondo. Il controllo guardava un passo solo e lo vedeva per caso.

**Causa.** La rampa di `_maniSu1884` (0,45 s) gira ogni osso dalla posa di partenza a quella di arrivo: la mano taglia dentro la coscia.

**Correzione.** `_alza3488` (src/16): nel mezzo della rampa il braccio gira dalla spalla e tiene la mano qualche centimetro piu' su. Partenza e arrivo invariati. Rosso `__CPM_NO_G3488`.

| | prima | ora |
|---|---|---|
| punto piu' basso della mano rispetto alla coscia | −41 mm | +3 mm |
| mano arrivata | 10 mm | 10 mm |
| passo piu' lungo della mano (1/30 di secondo) | 24 mm | 26 mm |

**Scartati.** Una posa di mezzo rialzata (la mano svolazzava, scatti di decine di cm). Rileggere la rotazione intera della spalla: con le ossa a scala non uniforme dava scatti di 3 cm; si applica
solo la differenza.

**Guardiani.** Nuovo `discesa-mani-3488` (tutti i passi della discesa, verde e rosso, soglia −8 mm). `mani-cosce-1884` riparato: misura quando nessuno sta ancora portando le mani giu', non piu' a un
passo fisso; soglie invariate.

**Non girati.** Gate completo, partita-vera, catena.
