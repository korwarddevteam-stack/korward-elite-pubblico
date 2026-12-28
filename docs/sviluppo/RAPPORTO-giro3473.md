# Giri 3473-3475 · PO-3700, PO-3701, PO-3702 — il lavoro pesante esce dal tocco

Richiesta di Antonio, 28/12: «cerca di ottimizzare le prestazioni il più possibile! spingi spingi spingi!».
Banco: build del sito, telefono 384x758, processore rallentato quattro volte, carriera alla stagione 12.
Telefono vero non misurato. Nessuna scena, regola o dato di gioco cambia.

## 3473 · «Continua» (src/09, src/17)
Dentro il tocco cadevano la nascita dell'audio e la prima prova della carriera salvata. Ora si preparano mentre la
schermata d'avvio aspetta (0,5 s dopo il titolo, a processore libero, mai se c'e' gia' stato un tocco); il risultato della
prova si butta, il salvataggio non si tocca. Primo disegno dopo il tocco: 0,91 -> 0,68 s (media di quattro coppie alternate).

## 3474 · I tasti che aprono una scena (src/16)
Camminata di una stagione intera a tocchi: tutte le schermate normali rispondono in 40-200 ms; le peggiori sono a fine stagione.
Causa: React esegue l'effetto di montaggio dentro il tocco, e li' la scena costruiva tutto prima del disegno. `_useScena3474`
mette subito l'attesa del giro 2756 e costruisce la scena dopo quel disegno: venti scene fuori partita (tranne il pullman
preparato di nascosto). Film dello schermo, tocco -> prima immagine nuova:

| Tocco | prima | ora |
|---|---|---|
| Chiudi la stagione | 3,8 s | 0,25-0,38 s |
| Salta il galà | 6,8 s | 0,5-0,6 s |

Il tempo totale per avere la scena pronta NON cambia: cambia cio' che si vede intanto. Le scene della partita non sono toccate.
Attenzione alla misura: due requestAnimationFrame di fila cadono dopo la costruzione e dicono ancora «5 s»; vale il film.

## 3475 · Le giacche a strisce (src/12)
Mentre la parata si riempie, ogni giacca nuova era un colpo solo e un tocco aspettava. Ora `_giaccaTexG573` cede il passo dopo
la mappa del busto, dopo la lisciatura e ogni 64 righe, e il vestito cede dopo ogni maglia. Otto abiti confrontati: trame
identiche punto per punto. Blocco piu' lungo dei tifosi della parata: 1252 -> 371 ms alla prima apertura, 358 -> 252 alla seconda.
Resta: il montaggio della scena stessa, 1,2-3 s in un colpo, sotto la schermata d'attesa.

## Controllo
`npm run tocchi-3473`: non usa cronometri, guarda dove cade il lavoro. Rosso `CPM_ROSSO=1` (`__CPM_NO_G3473/3474/3475`): cadono tutti e tre i bracci.

## Unione con la 792

- `src/11` (ritocchi del corpo a tratti 3447 e gomiti 3427) e `src/12` (vestito a tratti 3475 e pittore a parte 3435) erano in conflitto: tenuti entrambi. `_giaccaTex573` non chiama
  `_drena720`, perche' il processo a parte del 3435 porta con se' solo il codice di quella funzione. `abiti-3435` verde e con la prova del rosso.
- `pronta-3441`, punto C: col vestito a strisce i volti del pullman sono tutti pronti prima che il velo faccia il primo conto, quindi l'elenco dei volti misurati resta vuoto e il controllo
  diceva rosso con 18 teste pronte su 18. Ora l'elenco vuoto vale solo se nessuna testa e' provvisoria. Nessuna soglia cambiata.
- `vesti-1252` era rosso su «identici»: dal giro 3312 il conto del vestito porta i materiali delle braccia, con sigle a caso diverse a ogni apertura. Il controllo ora li salta,
  e salta la trama della testa, che arriva quando e' pronta. Le trame dei vestiti si confrontano tutte come prima.

## 3476 · PO-3703 · la partita finita restava in memoria

- Trovato dalla catena: `memoria-2483` parte B rossa, e lo era gia' sulla 792 senza questi giri (dopo la 1ª partita 1 scena viva e 230 MB).
- Causa, letta nell'istantanea della memoria: la controluce del giro 1705 avvolge lo shader dei materiali; uno e' del modello in cache `cgtrader-review-lod2`, comune a tutte le
  partite. La funzione nasceva dentro la partita e se la tirava dietro intera, e ogni partita avvolgeva l'involucro della precedente.
- Correzione: `_avvolgi3476` (src/12) nasce fuori dalla partita e sostituisce l'involucro vecchio. Shader e chiavi dei programmi non cambiano (`luce-1705` verde).
- Banco, percorso vero, Home dopo la partita (raccolta forzata): 1ª 309 → 138 MB (230 sulla 792), 2ª 410 → 154 MB; scene vive 3 → 0. Sul telefono di Antonio non misurato.
- Guardiano `memoria-2483`, nuovo braccio rosso `CPM_ROSSO=3476` (`__CPM_NO_G3476`).
- Regola: una funzione messa su un materiale (`onBeforeCompile`, `customProgramCacheKey`) nasce a livello di modulo, mai dentro la partita: il materiale puo' essere di un modello in cache.

## Catena sulla punta (b392e636, con la 792)

- 17 sentinelle verdi su 17. Verdi anche tocchi-3473, pronta-3441, pronta-3442, vesti-1252, abiti-2975, abiti-3435, tuta-1106, parata-705, gala-3d, memoria-scene-3398, autista-3317,
  velo-3318, velo-2668, luce-1705. `memoria-2483`: parte B verde sulla correzione e rossa col braccio nuovo; parte A verde prima della correzione, non rifatta dopo.
- `budget-1631` rosso su un punto solo, i file scaricati (35,4 MB contro 31,8). Questi giri non toccano `assets/`; la pagina cresce di 24 KB. Non rifatto sulla 792 da sola.
- `memoria-2483` parte A rifatta sulla punta: verde.
- `memoria-938`: tre partite senza passare dalla Home, 248 MB (tetto 400). Diceva rosso perche' pretendeva una scena sola, ma gia' all'avvio della 1ª partita ce ne sono 3 (due piccole, di
  preparazione, non identificate per nome; a fine partita ne resta 1) e alla 3ª sono di nuovo 3, con gli stessi oggetti (13.354 e 13.368). Ora la 3ª non deve averne piu' della 1ª.
  Il giudizio nuovo e' ricalcolato sui numeri della corsa, la prova intera non e' stata rifatta.

## Unione con la 794

Lo stesso difetto del 3476 era gia' corretto nella 794 dal giro 3463 (`_vesteLuce3463`), nello stesso punto e allo stesso modo. Il 3476 e' quindi TOLTO dal gioco: resta la correzione 3463, e
del 3476 restano solo i controlli (`memoria-938` che confronta con la 1ª partita, il braccio rosso di `memoria-2483`, ora `CPM_ROSSO=3463`). Il numero 3476 / PO-3703 non porta codice.
