# Giro 4040 · PO-4267 — Sul cross il pallone arriva sulla fronte del compagno, senza saltino

**Difetto** (prova rossa incornata-al-volo-2969). Cross riuscito, compagno di testa (gi46): al tocco il pallone saliva di 0,23 u in un fotogramma (1,82 → 2,05).
**Causa** (src/12). L'arco portava il pallone a 2,22 u, ma il richiamo a terra in fondo al blocco della quota (6/s, dipende dai fotogrammi al secondo) lo disegnava a 1,83: sotto la fronte.
**Correzione** (rosso `__CPM_NO_G4040`). Negli ultimi 0,24 s del volo, solo col compagno già in elevazione, il richiamo si spegne piano e il bersaglio è la fronte vera (+0,58 u invece di +0,75, che compensava a occhio). Esiti e tempi invariati.
**Misura.** Salto 0,23 → 0 u; a 30 e a 60 fotogrammi al secondo la quota scende regolare fino alla fronte (2,05).
**Visto, non toccato:** lo stesso richiamo abbassa ogni pallone in volo di circa il 20 % a 30 fps e il 10 % a 60 fps. Correggerlo cambierebbe l'altezza di tutti i tiri: fuori dalla stabilizzazione.
**Prove riparate:** legno-rete-1761 (attesa massima 4 → 4,6 s: la rincorsa a giro del 3890 è più lunga; il rosso non parte mai), parata-mani-2965 (rosso di gi96 da 0,72 a 0,60, il verde sta sotto 0,55).
