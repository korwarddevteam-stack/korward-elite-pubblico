# Giro 3706 · PO-3933 — L'ingresso in campo lento non viene piu' interrotto

Contiene il giro 3741 / PO-3968 (thread dei volti, commit 4d48a64a5): stessa causa, una correzione sola.

**Sintomo.** Ingresso in campo fermo a «Passo 4 di 4 · 77-99%», poi «La partita in 3D non si carica». 807 mai, 808-810 sempre (collaudo, processore x4).

**Causa.** Durante la preparazione il 3D per scelta non disegna la tela visibile. La rete del giro 3707 dopo 12 s senza disegni la credeva ferma,
buttava via il caricamento e lo rifaceva; la seconda volta apriva l'avviso.

**Correzione (src/15, src/12).**
- 3741: ogni pezzo di preparazione finito e' un segno di vita, il tempo in cui la pagina e' occupata non conta. Rosso `__CPM_NO_G3741`.
- 3706 (rosso `__CPM_NO_G3706`): coi modelli ancora in arrivo la rete aspetta (decidono i tetti gia' esistenti di quell'attesa); finche' la preparazione
  non e' finita il limite senza segni di vita e' 30 s; l'avviso della rete non da' piu' la colpa a internet; sotto l'avviso «Salta ingresso» non c'e'
  piu': da li' si finiva col campo fermo a 0'.

**Misure (salvataggio Salerno, un browser alla volta).**
| processore | rete com'era | con la correzione |
|---|---|---|
| x4 | 808-810 avviso (collaudo) | entra, 14 s senza disegni, nessun intervento |
| x6 | due rimontaggi e avviso in 17 s | entra, 17 s senza disegni, nessun intervento |

«Salta ingresso» 3 s dopo l'inizio a x6: la partita parte. «Riprova» dall'avviso: la partita riparte in circa 15 s.
Blocco vero (grafica persa due volte): rimontata in 5 s, avviso in 12 s.

**Controlli.** Nuovo `npm run ingresso-lento-3706` (verde e rosso). Verdi: rete-lenta-3741, rete-3707, rete-velo-3726, partita-coperta-3705, attesa-persa-3623.
Rossi UGUALI anche senza questa modifica (rifatti sulla 810): ingresso-277, avviso3d-209 (29/36 in tutti e due). lingua-1426: 3 errori d'italiano
di altre schermate. Non arrivati in fondo per il tempo: ingresso-3624 (verde nel braccio verde), simula-215.
Telefono vero: non misurato.

## Seguito (3706c): chi comincia dalla panchina
simula-215, braccio panchina, rosso: coi modelli persi al 30' l'avviso non compariva mai. Causa: la partita arriva al gioco prima che il montaggio a pezzi abbia
creato i testimoni dei corpi; l'effetto che li controlla usciva e, senza una scena dell'eroe, non ripartiva piu'. Ora li aspetta. Rosso `__CPM_NO_G3706C`.
Dopo: braccio panchina 11/11. Aggiornato anche avviso3d-209 alla schermata del risultato (36/36).
