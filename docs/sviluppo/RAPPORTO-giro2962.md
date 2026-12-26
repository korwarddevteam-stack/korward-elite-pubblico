# Giro 2962 · PO-3189 · Due controlli sul viso nello spot non cambiano piu' esito da soli

- **Difetto (solo dei controlli, gioco intatto):** pelle-1043 (spot 5,8-6,3 contro il limite 6) e viso-impegni-2663 (spot verde 0,71-1,00, rosso 1,02-1,23; rosso 3 volte su 3 sul commit b9f58749) cambiavano esito senza che il gioco cambiasse.
- **Causa:** la scena correva in tempo vero: la foto cadeva ogni volta in un punto diverso del palleggio.
- **Rimedio:** orologio di scena fermo (`orologio2962` / `fermo2962` / `avanti2962` in misura-1043.mjs): durante il caricamento la scena avanza di 1 ms a passo, poi si porta a un istante scelto (2,4 s per pelle-1043; 3 / 3,9 / 4,8 s per viso-impegni-2663). Soglie non toccate.
- **Misura:** viso-impegni-2663 sei volte su sei verde (spot 1,01-1,02 contro 1,22-1,23; scuola 1,02 contro 1,24-1,25); pelle-1043 quattro volte su quattro verde (spot 5,8 sempre), anche con tre controlli insieme.
- **Durata:** viso-impegni-2663 circa 2 minuti e mezzo.
- **Non girati:** nessun controllo sul gioco, che non e' cambiato.
