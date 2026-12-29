# Giro 3450 · PO-3677 — I file delle scene 3D arrivano dalla Home

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Misura
Costruzione del sito, carriera di prova, tasto Continua, 15 s di Home, poi 62 scene aperte una dopo l'altra leggendo i file chiesti in quel momento.

| File | Peso (compresso) | Chi lo chiedeva aprendosi |
|---|---|---|
| cgtrader-clip-rohr | 1,33 MB | spogliatoio, presentazione, parata e altre |
| testa-lod1 e testa-lod2 | 0,19 MB | ogni scena con più persone |
| bimbo, bimbo-lod | 0,90 + 0,21 MB | ospedale, scuola, parata |
| actor-journalist | 0,60 MB | intervista, matrimonio |
| actor-presenter, -f | 1,0 MB | gala |

## Correzione
`scorta3450` (src/16), chiamata dalla Home (src/18): dopo 5 s di Home chiede i file uno alla volta, a bassa priorità. Prima movimenti e teste, poi i volti della
carriera, poi bambini e giornalista; i presentatori solo dalla settimana 30. I byte restano nella memoria dei file del telefono: nessun modello si apre in anticipo.
Niente con «risparmio dati», nell'app con i file già dentro e sul banco (`?cpmtest=1`). Le teste di base ora usano la copia compressa, come gli altri modelli.

## Prima e dopo (rete da 600 KB/s, una apertura per braccio, due bracci insieme)
| Scena | Prima | Dopo |
|---|---|---|
| Spogliatoio | 7,4 s | 5,7 s |
| Ospedale | 4,4 s | 3,1 s |

Con rete veloce la differenza è piccola: lì il tempo lo prendono i vestiti (altro lavoro in corso).
Costo: circa 3,2 MB scaricati nella Home anche se quelle scene non si aprono; una volta sola, poi li tiene il service worker.

## Provato e non toccato
- La partita, chiusa, libera la memoria: 115 → 50 MB, due volte di fila, nessuna scena rimasta viva.
- La pagina «ferma» in attesa della scheda grafica (7 s nella registrazione della firma) è la lettura dello schermo della grafica simulata del banco: non dice niente sul telefono.
- Preparare i programmi grafici nella Home: già provato e scartato nel giro 3076.

## Controllo
`npm run scorta-3450` (45 s, verde e rosso), rosso `window.__CPM_NO_G3450`.
Verdi anche: gz-1552, volti-pronti-3396, avvio-233, peso-403, memoria-scene-3398, volti-casa-3013, mister-pronto-3331, mappa-unica.
