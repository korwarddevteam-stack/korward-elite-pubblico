# Giro 3702 · PO-3929 · La convocazione dal divano si apre subito

> Superato: il montaggio lo fa il giro 3669 (808). Di questo giro resta solo l'orologio fermo sotto il velo, vedi RAPPORTO-giro3703.md.

**Richiesta (Antonio, 28/12).** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento.»

**Censimento.** Coi volti gia' cotti (vedi 3664), 29 scene su 38 aperte a freddo, CPU 2 volte piu' lenta: 2-30 s, mediana circa 10; nessuna apre con volti mancanti (fermato prima delle ultime 9). Confrontando con
le scene che il gioco prepara dietro la Home, fra quelle che arrivano da un tocco ne mancava una: il salotto della convocazione a Europei e Mondiali (giro 3246). Il bordo campo resta solo senza riunione tecnica.

**Cosa cambia.**
- A campionato finito, con la prima gara della fase finale da giocare, il salotto si monta dietro la Home e dietro la pagina della Nazionale. Stessa macchina delle altre scene (`preparaScena3441`, chiave `salotto`);
  suoni, frasi e orologio partono solo quando si guarda. Se il 3D si rompe dietro la Home resta la scena della lista.
- Difetto: l'orologio correva mentre la scena era ancora coperta (1,7-2,5 s: il primo stacco ne dura 2,4). Ora parte quando si vede.
- Difetto: la luce dei fuochi alla finestra stava dentro la stanza; quando la TV si disegna la stanza si nasconde, cambia il numero di luci e 9 materiali si rifanno, circa 0,5 s fermi. Ora la luce sta nella scena: zero.

**Misure (banco, CPU x2, dal tocco al salotto che si vede).** «Gioca» 13,6-17,4 s -> 0,37-1,25; «Simula» 10,7-17,4 -> 0,68-0,75. Pronta 15-22 s dopo l'arrivo in Home; chi tocca prima aspetta il resto. Telefono vero non misurato.

**Controlli.** `npm run pronta-3702` (verde + rosso `__CPM_NO_G3702`, riga src/16 della MAPPA); salotto-3246 verde (S, G, X, K); foto dei momenti confrontate.

**Resta.** «Fuori dalla lista» (3247) si apre da sola 0,7 s dopo l'arrivo in Home: non c'e' tempo per prepararla.
