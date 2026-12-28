# Giro 3290 · PO-3517 · Nessuno passa attraverso pali e rete

**Richiesta** (Antonio, 27/12): in una foto dell'esultanza un calciatore «attraversa il palo».

**Difetto**: le guide dei corpi non sanno che la porta esiste. Su 18 gol al banco, 8 corpi (mai i portieri) finivano dentro palo o rete, uno fermo per 172 fotogrammi. La correzione 3224 riguardava solo la camera della festa di fine partita, non i corpi.

**Correzione** (`src/12`, dopo tutte le guide e prima dell'animazione, rosso `__CPM_NO_G3290`): pali, rete di lato e rete di fondo delle due porte tengono fuori ogni corpo a meno di 0,48 u, che scivola accanto. Vale per i ventidue e l'arbitro, in ogni fase; esclusi i portieri durante un gesto.

**Guardiano**: `npm run porta-corpi-3290` (4 gol, due bracci): distanza minima 0,48 col verde, 0,16 col rosso.

**Verdi**: sfiorato-festa-2781, festa-avversario-3167, marcatore-rete-3155, assist-marcatore-3166, testa-angolo-2698, piede-pallone-3289, mappa-unica.

**Non girati**: catena completa, partita-vera.
