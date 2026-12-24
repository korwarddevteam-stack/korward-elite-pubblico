# Giro 1946 · PO-2173 — costo prima del fischio della grafica degli stadi (solo rapporto)

Richiesta del coordinatore (24/12 12:03): misurare i giri 1676-1678 del thread stadi prima del fischio, tenendo il totale sotto la 678.
Misurato il commit indicato dal thread stadi, **65641d6a** (ramo claude/project-thread-c8eyn1, ombra a tre letture, riflesso più
leggero) contro la sua base **main 7.999.686** (b4439a3f). Banco v2 412x915, corpi accesi, percorso vero (__CPM_COMEVERO703),
CPU x2, pre-partita 6 s, formazioni 3 s, tocco su «Ingresso in campo». Corse alternate, una pagina nuova per corsa.
Sonda /tmp/sonde/tl1946.mjs (= tl1942 + `WX=rain` con `cpmwx=rain&cpmtod=night` sull'indirizzo prima della partita + programmi).

| | 686 | stadi 65641d6a |
|---|---|---|
| sereno · velo tolto dal tocco | 12,1 · 15,9 · 23,3 s | 18,3 · 20,1 · 17,4 s |
| sereno · tocco → fischio | 67,5 · 69,3 · 79,0 s | 75,9 · 83,3 · 82,6 s |
| pioggia notte · velo tolto | 18,6 · 16,9 · 20,2 s | 18,8 · 19,9 · 22,0 s |
| pioggia notte · tocco → fischio | 74,2 · 75,0 · 80,4 s | 86,1 · 85,1 · 88,9 s |
| programmi compilati | 74 (pioggia 75) | 74 (pioggia 75) |
| compito più lungo | 3,4-4,2 s | 3,2-4,5 s |
| pezzo «prova» | 7,9-10,6 s | 8,1-10,6 s |

Lettura:
- **Velo**: mediane 15,9 → 18,3 s (sereno) e 18,6 → 19,9 s (pioggia); le corse si sovrappongono, sul banco il velo balla di 8-14 s
  sulla stessa versione (giri 1635, 1942): non separabile. Programmi identici, compito più lungo uguale.
- **Ingresso in campo → fischio**: più lungo in **6 corse su 6**, mediana +7-10 s. È tempo di scena dell'ingresso a fotogrammi più lenti:
  ogni fotogramma dell'ingresso costa di più col nuovo stadio. Sul banco il disegno è simulato (SwiftShader), quindi la misura dice
  «più caro», non quanto sul telefono.
- Totale rispetto alla 678 (12/24, stesso metodo: velo 8,5-11,5 s): i giorni non sono confrontabili (oggi anche la 686 sta a 12-23 s);
  nessun pezzo nuovo prima del fischio oltre a quello che già c'era.
- La corsa della pioggia: depth 1024² + 6 facce 128² non compaiono come pezzo dopo il tocco (stessi pezzi «texture» 120-250 ms).

Non confermato sul telefono.

Voce nuova: nessuna.
