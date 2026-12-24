# Giri 2178-2179 (PO-2405, PO-2406): una via di mezzo sui primi piani degli highlights

Voce nuova. Antonio, 24/12: «Troppo tempo perso a zoomare sull'eroe ad ogni highlights e sul tiratore. Quasi preferivo com'era prima», poi «Una via di mezzo».

## Misura (due partite vere a passo fisso, semi 23 e 24, 11 highlights, 384x758)
| | prima degli zoom (7.999.666) | ramo prima di questo giro | dopo |
|---|---|---|---|
| secondi per highlight con l'eroe da vicino (alto almeno il 20% del quadro) | 0,2 | 3,6 | 0,8 |
| di cui in apertura | 0 | 1,6 | 0,16 (solo il primo highlight, 0,9 s) |
| durata dell'highlight | 7,8 s | 7,7 s | 7,7 s |

La durata non era cresciuta: era cambiato come veniva speso il tempo.

## Cosa cambia (src/12, solo camera)
- Il momento «conta» se e' il primo highlight della partita, un rigore, o un'occasione d'attacco dall'80' con al massimo un gol di scarto. Deciso all'ingresso nella scena, non anticipa l'esito.
- Momento che conta: primi piani come prima, apertura piu' breve (finisce 0,7 s prima dell'azione).
- Highlight normale: nessuna apertura da vicino; ottica sul tiro al massimo 1,35 volte (era 2,2); camera sul compagno, sul cross e sul portiere piu' larga; finale a 12,5 u invece di 8,2; niente contrasto da vicino; dopo l'occasione sfumata del compagno niente stacco per tornare sull'eroe.
- Invariati: esultanza del gol, correzioni di difetti (palo, eroe fuori quadro, pallone sul viso).
- 2179: nei momenti che contano, tiro del compagno fuori o sul legno: il finale sull'eroe arriva (prima camera sulla porta vuota).

## Controlli
Guardiani nuovi `mezza-via-2178` (rosso `__CPM_NO_G2178`) e `assist-fuori-2179` (rosso `__CPM_NO_G2179`). `__CPM_CONTA2178` (0/1, solo collaudo) impone il momento: film-1700, ritmo-1979 e misura-710 girano a 1, cosi' i guardiani dei primi piani giudicano ancora i primi piani.
`apertura-1976`: finestra di misura portata a 0,1-0,7 s perche' l'apertura ora e' piu' breve per scelta; soglie d'altezza invariate.
Gate completo non girato qui (lo gira il treno).
