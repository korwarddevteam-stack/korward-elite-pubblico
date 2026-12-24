# Giro 1941 · PO-2168 — attese fuori dalla partita sulla 7.999.678, e verifica della correzione della memoria

Solo rapporto: nessuna attesa peggiorata, niente da correggere. Misure sul banco (Chromium del banco), mai confermate sul telefono.

## Confronto 7.999.672 (1651900c) contro 7.999.678 (95df3216)

| Attesa | 672 | 678 | Come |
|---|---|---|---|
| Schede della carriera (S12, CPU x4), compito più lungo al primo ingresso | 61-208 ms (Nazionale 208) | 61-185 ms (Nazionale 184) | sonda _tab, salvataggio save-190-s12-ovr93 |
| Apertura dell'app fino alla carriera, cache fredda (dist-web gzip, 1000 KB/s, CPU x4) | — | 3,85-3,87 s, compiti lunghi nei 10 s dopo 96-207 ms | sonda ap.mjs, due giri |
| Avanza settimana con partita simulata (S5 sett. 36-38, CPU x4, due giri alternati) | 330-511 ms | 312-441 ms | avanza912, simulaPartitaMotore 263-445 ms = il lavoro vero (giri 1332/1336) |
| Salvataggio (setItem di cpm-v3) | 95-213 KB, 2-4 ms a scrittura | uguale | aggancio su Storage.prototype.setItem |

src/14 (motore simulato) non è cambiato fra le due versioni: le differenze sulla settimana sono rumore del banco.

## Correzione della memoria del giro 1839 (62a3a1c6, ramo claude/project-thread-gemvnl), misura indipendente

- memoria-938: verde. 3ª partita senza agganci 354 MB (sulla 678: 741), 1 scena, oggetti 15.702 come alla 1ª.
  Con gli agganci __CPM della sonda la 3ª partita sta ancora a 709 MB (43.000 oggetti): li trattiene la sonda, non il gioco.
- vera-1839 (pagina del giocatore, senza ?cpmtest, CPM_N=3 CPM_SEC=30): in campo 313 / 303 / 341 MB, dopo il fischio 320 / 334 / 318, sempre 1 scena, 0 errori.

## A margine

- teste-fila-1222 non giudica più perché dal giro 1521 gli autografi costruiscono i corpi a pezzi: la fila _TURNO496 non si accumula.
  Con __CPM_NO_G1521 in entrambi i bracci il guardiano torna a separare (verde +4, rosso +122). Passato al thread dei controlli, che lo corregge.

Voce nuova: nessuna.
