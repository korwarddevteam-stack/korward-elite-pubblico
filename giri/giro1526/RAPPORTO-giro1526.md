# Giro 1526 · PO-1753 — Prima apertura dell'app: misura e cose da rimandare (solo rapporto)

Voce (coordinatore 23/12 11:12): misurare la prima apertura dell'app (scaricata, secondi alla Home) e guardare se c'e' altro
da rimandare.

## Come si e' misurato

Sito costruito come per l'app (`build-dist --web`), file serviti compressi come dal telefono, telefono 412x816 col tocco,
CPU x4, Chrome del banco. «Scaricato» = file locali (rete 200 MB/s, 2 ms); per confronto anche rete da 1000 KB/s. Tre giri:
**prep** = primissima apertura col salvataggio S12 del banco (che ha giornate da recuperare), **freddo** = nuovo profilo con
la cache vuota e il salvataggio gia' sistemato (la normale apertura dopo l'installazione), **caldo** = ricarica.

## Numeri (CPU x4)

| giro | rete | pagina pronta | Home col tasto | clic → carriera | compiti lunghi nei 10 s dopo la carriera | compito piu' lungo |
|---|---|---|---|---|---|---|
| freddo | file locali | 0,58-0,90 s | **0,84-1,20 s** | 0,56-0,62 s | 0,67-0,68 s | 432-453 ms |
| prep (giornate da recuperare) | file locali | 1,02 s | 1,45 s | 0,60 s | 3,9 s (recupero a pezzi del giro 1418) | 598 ms |
| freddo | 1000 KB/s | 2,98 s | 3,19 s | 0,48 s | 0,08 s | 350 ms |

Ricarica: pagina pronta in 0,45 s (la ricarica torna alla schermata di prima).

## Dove va il tempo (profilo CPU del giro freddo)

- **Prima della Home (1,15 s):** 0,49 s lettura e compilazione del codice (`(program)`, 1,9 MB compressi), 0,10 s il primo layout
  (attribuito a `_ecc254`, la misura dei nomi squadra: forza il layout che il disegno farebbe comunque, non e' doppio), 0,06 s
  `HomeScreen` (di cui 0,055 `fmtDate`), il resto React.
- **Clic → carriera (0,80 s):** il primo disegno di `CareerApp` (0,28 s React + 0,12 s del componente) e un compito unico di
  0,45 s: e' il disegno della schermata che compare, non lavoro rimandabile.
- **Dopo:** i modelli delle animazioni caricati in sottofondo (lettura GLB ~0,25 s in pezzi), nessun compito sopra 200 ms.
- Con la rete lenta il tempo alla Home e' quasi tutto lo scaricamento del codice; nell'app i file sono locali.

## Conclusione

Nessun guadagno vero da rimandare oggi: la Home arriva in 0,8-1,2 s a CPU x4 con i file locali, il pezzo piu' grosso e' la
compilazione del codice (si toglierebbe solo con la cache di compilazione della WebView, che il gioco non comanda) e l'unico
compito sopra 300 ms e' il primo disegno della carriera. Il recupero delle giornate (salvataggi rimasti indietro) e' gia' a
pezzi dal giro 1418; i suoi pezzi da 450-600 ms a CPU x4 si potrebbero stringere, ma riguardano solo chi rientra dopo giornate
saltate. Il resto lo dira' la misura dal telefono di Antonio (📊 Misura: righe «apertura», «avvio partita», «compilazione
grafica», «letture di pixel»).

Sonda: /tmp/sonde/ap.mjs (non committata; KBS/LAT/CPU/PROF nell'ambiente). Nessun codice di gioco toccato.
