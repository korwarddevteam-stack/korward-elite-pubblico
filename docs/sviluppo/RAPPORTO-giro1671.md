# Giro 1671 (PO-1898) — Il prato

Richiesta di Antonio (23/12/2026): «Migliora la grafica degli stadi».

**Prima.** Verde fluorescente (rosso del pixel 4 su 255), due sole fasce in quadro, chiazze ovali scure ripetute, con la neve tinta unita.

**Adesso** (`prato1671` in `src/11`, letta da `src/12` per il 3D e da `src/15` per il campo 2D, così restano uguali):
- verde naturale, con la tinta che cambia un po' per lega e club; più scuro col bagnato;
- fasce del taglio vere: 18 da porta a porta o 12 da linea a linea, o a scacchi in un club su cinque, allineate alle righe del campo;
  il contrasto è pieno guardando lungo il taglio e cala di traverso;
- fili d'erba da una trama letta a due scale; con la neve una spolverata sottile, righe ancora leggibili;
- un piano solo invece di uno per fascia: circa 10 disegni in meno per fotogramma.

**Misure** (`npm run prato-1671`, inglese 30.000): rosso/verde 0,54 contro 0,04 · grana 2,6 contro 1,1 · disegni 273 contro 284 · 2D 0,65 e 3D 0,54.

**Spegnere:** `__CPM_NO_G1671`. **Guardiano:** `prato-1671` (riga `src/11`), rosso con `CPM_ROSSO=1` visto.

**Rigirati verdi:** bagnato-2112, stadi-70, campo2d-939, partita2d-297, mappa-unica. **Non girati:** sentinelle (al treno), telefono vero.
**Nota:** le scene fuori dalla partita (allenamento, cerimonie di `src/16`) hanno un prato loro, non toccato.
Foto: `giri/grafica-stadi/giro1671-prato-prima-dopo.jpg` nei file di progetto.
