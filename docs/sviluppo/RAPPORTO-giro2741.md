# Giro 2741 · PO-2968 — nessuna riga chiara sulla cima della testa

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** Sui ricci castani, visti dall'alto, una riga sottile color pelle correva dalla fronte alla nuca.

**Causa.** La trama della testa è cucita in mezzo. La maschera dei capelli fuori dalla cucitura vale 0 e il filtro la sfuma sul bordo: lì i capelli prendevano la luce della pelle. Il bordo allargato esisteva solo per lisci (giro 2111) e rasati (giro 2309).

**Correzione.** `src/16`: il bordo allargato vale per tutti i tagli. Nessun programma grafico nuovo, stessa dimensione della maschera. Rosso `__CPM_NO_G2741`.

**Guardiano.** `npm run cucitura-2741`: punti della cucitura alla luce della pelle 0 % su tutte e quattro le teste; col rosso 73-79 % sulle tre ricce, 0 % sulla liscia (già a posto).

**Controlli rifatti.** Verdi: teste-470, visi-493, teste-568, teste-502, fili-2111, rasati-2112, rasati-2309, nuca-2087, ricci-luce-2740, ciuffo-nodo-2739, chioma-piena-2738, aloni-guancia-2362, stacco-guancia-2503, barba-2231, viso-intero-2622, capelli-parata-1029, capelli-2230 (infermeria, spogliatoio, firma, presentazione, autografi), mappa-unica.
- fili-2111: rosso al primo giro (la correzione nuova restava accesa nel suo braccio rosso), sistemato e verde.
- pelle-1043: rosso una volta (spot 6,3 contro soglia 6), verde rifatto (5,7). È vicino al limite.
- attaccatura-414: di notte rosso 6,8 contro 5, come prima di questo giro; di giorno verde.

**Non girati.** Gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
