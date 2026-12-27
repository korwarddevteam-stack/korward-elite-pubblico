# Giri 3033 · 3034 · 3035 · 3036 · 3037 (PO-3260 · PO-3261 · PO-3262 · PO-3263 · PO-3264) — quanto ci mette una scena 3D a comparire

Antonio, 26/12: «occhio ai tempi di caricamento delle scene 3D, a volte ci mettono davvero tanto» e «Nelle scene 3D i volti devono essere già caricati!».

Tutti i tempi sono del banco: sito costruito, telefono 384×758, processore rallentato ×2, scheda grafica simulata, rete 2 MB/s. Servono al confronto fra prima e
dopo; sul telefono vero non posso confermarli.

## Che cosa ho misurato
`tests/visual/carico-3033.mjs`, 34 scene fuori partita (più una che il banco non sa aprire: `gente.campettoestate`), tre aperture ciascuna: prima volta, seconda
nella stessa sessione, gioco chiuso e riaperto. Il cronometro va dal montaggio al primo fotogramma che si vede davvero.

Medie su 34 scene (prima del lavoro → col 3033 e il 3034): prima apertura 15,2 → 15,0 s; seconda 9,5 → 4,5 s (sotto i 5 s: 4 scene → 27); gioco riaperto
12,0 → 10,2 s.

## Le cause e le correzioni
1. **3033 · la scheda grafica ripartiva da zero.** Ogni scena apriva un contesto grafico nuovo e lo buttava: ricompilava tutti i programmi (pelle, stoffa, luci,
   folla) anche alla decima apertura. Ora il contesto si parcheggia vuoto, coi soli programmi, e la scena dopo li trova pronti. Due contesti al massimo; si buttano
   quando parte la partita o l'app va sullo sfondo. Rosso `__CPM_NO_G3033`.
2. **3034 · i vestiti si ridipingevano ogni volta** (matrimonio: 12 s su 20). La giacca dipinta si conserva compressa, in memoria (6 MB) e sul disco (48 al massimo),
   identica punto per punto; la chiave comprende versione, colori e forma del corpo. Rosso `__CPM_NO_G3034`.
3. **3035 · il velo aspettava volti che nessuno può distinguere** (parata: 26 teste su 34 sotto i 14 pixel). Ora aspetta tutte le teste da 14 pixel in su nel quadro
   d'apertura; le più piccole e quelle fuori quadro arrivano a scena aperta, prima le più vicine. Rosso `__CPM_NO_G3035`.

4. **3036 · i modelli già sul telefono tornavano in rete a ogni avvio** (`sw.js`). Il sito dichiara i file `max-age=0, must-revalidate` (verificato il 26/12 con una
   richiesta HEAD) e il service worker chiedeva sempre prima alla rete: con poco campo ogni file aspettava la risposta, fino a 6 s se la rete taceva, e le catene
   di una scena si sommano. Ora un file di `assets/` già controllato sotto la versione corrente si legge dalla copia; dopo un aggiornamento si richiede una volta.
   Banco, 12 file in fila con 700 ms di risposta: 8,5 s → 0,03 s. L'attesa di una rete muta, quando serve ancora, scende da 6 a 3 s. **Conseguenza per i rilasci:** un file di
   `assets/` cambiato senza versione nuova non arriva a chi l'ha già; con la versione nuova arriva. Rosso: `CPM_ROSSO3036=1` (service worker di prima).

5. **3037 · la pagina aspettava la scheda grafica un programma alla volta** (profilo della prima apertura: 3,4-4,7 s fermi su 19-22). Ora, sotto la schermata d'attesa, i
   programmi dei materiali entrati in scena si chiedono tutti insieme senza pretenderli e intanto vestiti e volti vanno avanti; il primo disegno arriva quando sono
   pronti (al massimo 1,5 s dopo se il telefono non sa dirlo, 3 s se lo sa). Rosso `__CPM_NO_G3037`.
   Coi volti già sul disco, due coppie alternate: firma 12,2 · 10,9 → 9,1 · 9,0 s; spogliatoio 11,6 · 11,2 → 10,4 · 10,6 s. Coi volti ancora da preparare il
   totale non cambia: in quel caso comanda la loro preparazione, che il gioco anticipa dalla Home. Con la rete pronta subito la prima apertura non scende: la rete
   non è la causa principale.

## Seconda apertura, secondi
| scena | prima | ora |
|---|---|---|
| spogliatoio | 11,1 | 2,8 |
| presentazione | 10,7 | 4,1 |
| infermeria | 10,0 | 3,8 |
| firma | 7,2 | 2,7 |
| preparatore | 11,6 | 3,1 |
| allenatore personale | 12,7 | 2,9 |
| investimento | 11,9 | 4,4 |
| ospedale | 7,8 | 5,0 |
| sala stampa | 7,3 | 2,6 |
| pullman | 7,9 | 1,4 |
| matrimonio | 19,2 | 7,3 |
| autografi * | 17,1 | 3,3 |
| murale * | 17,4 | 3,5 |
| contestazione * | 20,4 | 3,2-8,4 |
| ritiro * | 15,9 | 5,4-7,7 |
| parata | 32,5 | 14,6 |

\* coi volti già finiti alla prima visita. **Questo è l'«a volte»:** se la scena si chiude mentre i volti sono ancora in preparazione, quei volti si buttano e la
volta dopo la scena li aspetta di nuovo (12-15 s). Li anticipa il lavoro sui volti pronti dalla Home.

## Che cosa non è cambiato
- **Prima apertura: 9-24 s sul banco, quasi come prima.** Lì pesano modelli, prima compilazione, prima pittura dei vestiti e volti.
- Le immagini: confrontate a occhio prima e dopo, uguali.

## Controlli
- `npm run carico-3033` (nuovo, verde e rosso): limite di tempo per scena, programmi e abiti ritrovati. `npm run carico-3033:tutte` per tutte le scene.
- `npm run programmi-3037` (nuovo, verde e rosso): scena di prova disegnata col lancio e senza, 0 punti diversi, stesso numero di programmi.
- `npm run rete-lenta-3036` (nuovo, verde e rosso); `sw-modelli-1417`, `sw-cache-120`, `avvio-1070`, `avvio-1572` verdi.
- `volti-parata-2716` verde: 0 corpi su 66 senza la loro testa quando il velo si alza.
- `contesti-mf`: 2 contesti su 36 aperture (prima 36), tele vive 0. Il conteggio delle tele guarda ora solo quelle grandi come lo schermo: quello di prima contava le
  teste tenute apposta ed era rosso anche sulla base.
- `memoria-2483`: scene fuori campo verdi; partita vera verde 3 volte su 3 (0 scene, 141-147 MB, tetto 260). In 2 corse precedenti su 6 diceva «1 scena viva»:
  l'istantanea della memoria ha mostrato che era la zona mista dell'intervista, aperta da sola nella Home in quel momento. Provato di proposito: aperta 1 scena,
  chiusa 0, due volte su due. Il controllo ora conta a parte le scene a schermo.
- `volti-nuova-3017`, `volti-casa-3013`, `gz-1552`, `avviso-923`, `twa-120`, `licenze-184` verdi.
- Giro 3037: catena `giro programmi-3037 carico-3033` 19/19 verde; `contesti-mf` e `volti-parata-2716` verdi. `memoria-2483` A ha poi trovato una scena chiusa rimasta viva
  (la lista vera dei valori era scritta dentro la funzione che riceve la scena, e la teneva con sé): corretto, e sul codice corretto verdi `memoria-2483` A e B,
  `programmi-3037`, `contesti-mf` e `carico-3033`.
