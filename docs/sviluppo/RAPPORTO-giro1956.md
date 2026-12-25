# Giro 1956 (PO-2183) · la partita è più lenta dalla 686? No: cambia la sequenza dei momenti salienti

Domanda (coordinatore 24/12 16:34): prova-sito misurava 685 = 161/140 s, 686 = 181/158, 687 = 184/150, 688 = 205/159 (partita intera /
solo salienti, corse in sequenza). Misura usata qui: la stessa prova-sito (sito costruito con `build-dist --web` da ciascun commit, telefono
emulato, CPU x2, rete 2000 KB/s), **bracci alternati** sulla stessa macchina, con le fasi della partita e i loro secondi.

| corsa | totale | velo max | fasi (s dall'apertura) |
|---|---|---|---|
| intera 685 | 144 | 5,6 | walkout 18 · playing 86 · hl 112-121 (senza scelta) · playing 126 · hl 139-144 (con scelta) |
| intera 688 | 134 | 5,8 | walkout 17 · playing 84 · hl 109-113 (senza scelta) · playing 118 · hl 130-134 (con scelta) |
| intera 688 | 136 | 3,9 | walkout 14 · playing 86 · hl 111-114 (senza scelta) · playing 119 · hl 131-136 (con scelta) |
| intera 685 | 120 | 5,6 | walkout 18 · playing 83 · hl 109-120 (con scelta) |
| salienti 685 | 102 / 109 | 6,1 / 6,2 | un highlight (con scelta) |
| salienti 688 | 111 / 107 | 0 / 5,6 | due highlight: il primo senza scelta, poi quello con scelta |

- Le fasi uguali durano uguali nelle due versioni (ingresso in campo 65-72 s, gioco fluido fino al primo highlight ~25 s, un highlight 3-12 s).
- Quello che cambia il totale è **quanti momenti salienti arrivano prima del primo con la scelta**: prova-sito si ferma al primo risolto con
  scelta, e un highlight in più costa 12-20 s. Sulla 688 il primo momento è quasi sempre uno senza scelta (azione d'altri, ~3 s di scena
  + ~5 s di gioco), sulla 685 varia da corsa a corsa. È la sequenza della partita, non un rallentamento.
- Tempo per fotogramma: già misurato a bracci alternati 682 contro 687 (rapporto 1955): uguale. Memoria +1-3 MB, disegni +2-7.
- Le corse in sequenza della prima misura avevano anche la deriva della macchina (vista nel giro 1955: +15-35% fra due corse di fila).

Verdetto: **nessun rallentamento**, niente da correggere. La conferma su GitHub Actions non è stata lanciata (Actions pieno oggi e le
otto corse alternate già separano). Per misurare il caricamento con prova-sito, contare i secondi per FASE, non il totale.
