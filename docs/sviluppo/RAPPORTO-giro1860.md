# Giro 1860 · PO-2087 · L'inquadratura del tiro non scatta più

Richiesta di Antonio (23/12, 23:31): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Nota di versione
Dopo il tiro l'inquadratura non si allarga e non si stringe più di colpo: segue il pallone con un movimento continuo.

## Difetto misurato
Camera del fotogramma disegnato (testimone `__CPM_G241W`, riga `hn`/`fov`), telefono 384×758, circa 60 campioni al secondo di scena, tiri fuori.
Censimento interrotto a 49 scene su 126 (31 analizzate per gli scatti): chi tira non esce mai dal quadro, ma in 7 scene l'ottica cambia di 8-16 gradi
in un solo fotogramma, fuori dagli stacchi neri (gi 23, 43, 24, 4, 22, 25, 42: soprattutto cross e colpi di testa).

## Causa
La correzione del giro 96a («quadro dell'eroe», `src/12`) apre l'ottica per tenere dentro anche il pallone e lo lascia andare quando chiede troppo.
È continua nello spazio, non nel tempo: un pallone veloce attraversa quella soglia in uno o due fotogrammi.

## Correzione
`src/12`, blocco subito dopo la correzione 96a. Rotazione e ottica rispetto alla regia passano da due medie in fila (0,06 s l'una, tempo di scena).
Se il ritardo porta chi tira oltre 0,93 del quadro, il fotogramma torna subito su di lui. A ogni stacco si riparte da zero. Abbraccio, primo piano
e giri di camera, che hanno già le loro dissolvenze, passano senza ritardo. La regia non legge nulla di questo.
Il limite laterale del giro 1859 vale ora anche durante il giro di camera del 1800.
Interruttore del rosso: `__CPM_NO_G1860`.

## Misure
| scena | prima | dopo |
|---|---|---|
| gi23 azione 0 | 9,6° | 1,2° |
| gi22 azione 0 | 11,7° | 1,2° |
| gi42 azione 0 | 11,3° | 0,9° |

Salto massimo dell'ottica fra due fotogrammi. Chi tira resta nel quadro in tutti i fotogrammi.

## Controlli
- `scatto-1860`: verde 3 su 3, rosso 3 su 3 (nuovo, nella riga `src/12` della mappa).
- `quadro-1859` verde, `volo-1703` verde e rosso.
- `scena3d-96` (solo telefono, non finito nel tempo massimo): rossi sulle scene 5, 15, 58 e 64 e, a seconda dell'ordine, 18. Ripetute con `__CPM_NO_G1860`: stessi esiti, difetti
  già presenti. Le scene 16 e 31, rosse nella prima corsa con tre controlli insieme, sono verdi rifatte da sole.
- `camera-241` (solo braccio verde): 22 azioni su 22 con chi tira nel quadro. Il punto su gi55 (pallone dentro il portiere sul palo) è rosso 2 volte su 3: è la traiettoria, che
  questo giro non tocca; non rifatto con l'interruttore.
- Controllo completo: PASS, impronta 00001505, 0 failure (14 categorie, 191 scene). `mappa-unica` e `test:logic` verdi.

## Non coperto
Le altre 77 scene del censimento, la partita vera, un telefono vero.

- **Video:** `/mnt/project-files/giri/giro1860/prima-dopo.mp4` (gi23 e gi22, rallentato).
