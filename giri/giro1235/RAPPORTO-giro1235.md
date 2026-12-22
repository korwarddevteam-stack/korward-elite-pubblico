# Giro 1235 · PO-1462 · partite vere di fila (punto 1 del piano di stabilità)

**Esito: nessun blocco della carriera, memoria stabile su 12 partite. Un fermo pagina all'avvio del gioco in campo col 3D,
che il banco non sa misurare come sul telefono.** Nessun codice di gioco.

## Strumento
`stress-player-1160.mjs` col nuovo modo `CPM_MODE=partite` (`CPM_PARTITE=12`): ogni giro avanza fino alla partita e la
gioca (autoplay) col percorso di caricamento del gioco vero (`__CPM_COMEVERO703`: attesa dei corpi, teste, mascotte).
Per partita: secondi fino al gioco, compiti lunghi della pagina (PerformanceObserver longtask), heap dopo GC, cache 703.
Workflow `stress-player-1160.yml` con gli input `modo` e `partite`.

## Corsa su GitHub Actions 51081150057 (12 partite per job)
| Job | Partite | Heap 1ª → 12ª | Compito piu' lungo | Pagina ferma > 6 s |
|---|---|---|---|---|
| senza 3D, CPU x1 | 12/12 | 69 → 67 MB | 2,5 s | 0 |
| senza 3D, CPU x4 | 12/12 | 69 → 67 MB | 2,5 s | 0 |
| 3D, CPU x2 | 12 | 301 → 305 MB (max 338) | 7,5-8,8 s | 6 |

Nel job 3D ogni partita ha un fermo di 7-9 s nei primi ~20 s di gioco; la sonda lo vede come «pagina che non risponde»
e passa alla partita dopo, che trova gia' avviata (per questo le partite pari risultano finite e senza fermo).

## Attribuzione (profilo CPU sul banco, 3D)
- **Prima partita**, CPU x1: 4,2-4,6 s; la coda della preparazione dei 22 corpi (`_drena720a` in modo «presto»: a
  partita a schermo tutto in un colpo): gesti (`_mkGestures`), clip a terra (`_aTerra366/381`, poi in cache 703), maglie.
- **Dalla seconda partita**, CPU x1: 4,7-6 s, di cui **75% `readPixels` dentro `_provaA720b`**: il fotogramma di prova che
  compila i programmi grafici, in modo «presto» tutto il resto della scena in un solo disegno + attesa della scheda grafica.
  La cache 703 funziona (riparazioni a terra 277 → 73 ms).
- Prova: pezzi da 0,2 s anche in modo «presto» → la pagina risponde sempre (0 fermi > 6 s), ma resta un compito
  unico di 3,6-5,2 s (il fotogramma di prova). Ritirata, non spedita.

## Perche' non correggo
Sul banco la scheda grafica e' software (SwiftShader): `readPixels` aspetta un disegno fatto dal processore. Sul telefono
lo stesso passo aspetta la GPU vera: il costo non e' misurabile qui (CLAUDE.md: «gli fps headless non provano nulla»).
Spezzare la prova sposterebbe la compilazione sui primi fotogrammi veri (il giro 720 l'ha scelto apposta).
**Serve la misura sul telefono**: col `?misura=1` del giro 1075, o un taccuino dei compiti lunghi all'avvio della partita.

## Guardiano
Nessun codice di gioco toccato: la sonda e' lo strumento (`CPM_MODE=partite`), si lancia su Actions a mano.
