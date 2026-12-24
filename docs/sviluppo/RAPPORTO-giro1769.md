# Giro 1769 (PO-1996): punizioni dirette, rincorsa, area e arbitro

**Nota di versione:** punizioni più credibili: chi calcia prende la rincorsa, in area si corre verso la porta e l'arbitro non attraversa più la barriera.

## Metodo
Riprese a orologio fermo, un fotogramma ogni 50 ms, telefono 384x758, corpi accesi, prima e dopo.

## Difetti visti e corretti (src/12, rosso `__CPM_NO_G1769`)
1. **Punizione del compagno, battitore.** Scivolava da 2,7 u senza muovere le gambe: `a.lx` veniva azzerato a ogni fotogramma, quindi la clip di corsa aveva peso 0. Ora parte da 3,4 u e corre davvero (peso 0,98).
2. **Punizione del compagno, corpi in area.** Un corpo stava dentro la barriera (0,41-0,56 u) e al calcio nessuno si muoveva. Ora nessuno sta a meno di 1,37 u dalla barriera, i corpi in area distano almeno 0,93 u fra loro e al calcio 9 su 10 corrono verso la porta, fuori dalla linea del pallone.
3. **Punizione dell'eroe, arbitro.** Cambiava lato a scena in corso e attraversava la barriera (0,53-0,62 u). Ora il lato resta quello scelto e l'arbitro è al posto già in apertura (minimo 2,13 u).

## Trovato dai controlli durante il giro
La prima stesura partiva da 4,0 u: `punizione-926` rosso, battitore coi piedi sotto il bordo del quadro prima del calcio in 4 campioni su 7. Rincorsa portata a 3,4 u, soglia non toccata: verde.

## Controlli
- Controllo completo delle scene: PASS, impronta 00001505, 0 errori.
- `barriera-area-1769` (nuovo): verde e rosso.
- Verdi: punizione-926 (banco, dopo la correzione; le partite vere erano già verdi), punizione-camera-1766, calcio-serie-1767, rigore-reazione-1628, barriera-salta-1760, portiere-punizione-1765, arbitro-piazzati-2112, mappa-unica, test:logic.
- `punizione-932`: una corsa rossa insieme ad altri controlli (il banco leggeva ancora la scena precedente), rifatta verde. La parte in partita vera non è stata esercitata (nessuna punizione dell'eroe in 3 partite).
- `punizione-lenta-1440`: il gioco passa 6 scene su 6 anche con CPU x8, ma il braccio rosso boccia solo 1 scena su 6 (ne servono 3). Succede uguale con `__CPM_NO_G1769`: su questo banco il controllo non distingue più, non dipende dal giro.
