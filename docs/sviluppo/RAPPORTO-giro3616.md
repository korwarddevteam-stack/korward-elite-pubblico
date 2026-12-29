# Giro 3616 (PO-3843): il rigore assegnato all'eroe si batte sempre

Trovato leggendo la corsa GitHub 52438212712 (`rigore-139` rosso).

- **Difetto**: partita r187d-56, 90'. Nello stesso minuto il motore dava prima un'occasione dell'eroe nata da una punizione, poi il rigore. Il gioco prendeva la prima
  dell'elenco: la cronaca diceva «RIGORE!» e si apriva la scheda «Solo davanti al portiere!». Il rigore non veniva mai battuto.
- **Correzione** (src/15, rosso `__CPM_NO_G3616`): fra piu' occasioni dello stesso minuto vince il rigore. Senza altre occasioni nello stesso minuto non cambia niente.
- **Prova**: `rigore-139` rosso prima (0 battute nella partita testimone, 2 in tutto), verde dopo (91' battuto in scena, 3 in tutto, nessun doppio; il suo rosso si vede).
- `calcio-serie-1767` era rosso solo sulla macchina lenta (0 campioni nella prima scena): vedi RAPPORTO-giro3614.md.
- Tre prove rosse da tempo per un conteggio loro, non per il gioco: `rigorista-249` e `rigorista-257` contavano i rigori alla battuta e le offerte alla scena, cosi' un rigore
  ancora sul dischetto al fischio finale dava «11 su 10»; `piazzato-204` giudicava come rigore anche la punizione dell'eroe gia' calciata (57', «BARRIERA!»), che dal giro 932
  passa dallo stesso ramo. Nessuna soglia cambiata.
