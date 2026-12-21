# Giro 1133 (PO-1363 provvisorio) — smistamento dei rossi «strumento» del treno notturno

**Voce nuova:** giro 1133 / PO-1363 (numeri provvisori, li conferma il treno).

Punto di partenza: `docs/governo/RIEPILOGO-TRENO.md` (treno del 18/12) elenca 83 rossi nuovi. Fuori dallo smistamento, perche' li hanno altri
lavori: highlight-95, riproduci-187, portiere-410, tiri-726, muro-735, deviazione-796.

Metodo: i 81 guardiani restanti sono stati rifatti girare tutti su GitHub Actions su `main` (corsa 50747062372, 6 parti, esiti letti dai log dei job).
Dopo tre giorni di giri 1040-1132, **22 su 81 sono tornati verdi da soli**: misura-233 (giri 1112/1130), firma-1019, firma-1029, tifosi-1029,
stadi-071, seguaci-853, lotteria-191, portiere-265, portiere-295, parata-843, forza-kind-828, ripresa-1045, rigori-296, salto-scena-758,
sguardo-891, ombra-1056, volti-1053, infermeria-1018, guida-929, esultanza-656, festa-882, fallo-389 (e angolo-653, mister-77,
spogliatoio-1026, tunnel-585 nella parte 5). Gli altri sono stati letti uno per uno.

## A. Strumento, sistemato in questo ramo

| guardiano | causa (misurata) | correzione |
|---|---|---|
| misura-233 | TimeoutError: attendeva «Nuova carriera» nel testo della pagina, che il CSS scrive maiuscolo | gia' sistemato dai giri 1112/1130; ora verde |
| profilo-369 (+ misura-369), audio-avvio-427, primo-avvio-401 | la home ha il tasto `⚽Nuova carriera→`: il regex `^\s*Nuova carriera\s*$` sul `textContent` non lo trova piu' (riprodotto in locale: la schermata resta sulla home, `input[name=cpm-hero-name]` non compare) | regex `^[^A-Za-z]*Nuova carriera[^A-Za-z]*$` con `i`. profilo-369 verde+rosso in locale |
| etichette-95 | da quando tutti e 5 i gesti sono «collegati» l'elenco delle parole vietate e' vuoto e `\b()\b` combacia con OGNI testo: 809 «promesse» false | nessuna parola vietata = nessuna promessa. Verde in locale |
| audio-172 (e forse audio-149/161) | `FileNotFoundError: 'ffmpeg'`: sul runner non c'e' il comando di sistema | passo «ffmpeg di sistema» in `verifica-guardiani.yml` e `trenino-giro-671.yml` |
| figurine-729 | dal giro 776 `teste-470.py` ripiega su `scipy_lite776`: il braccio rosso («caricamento di prima») non cadeva piu', rosso cieco | il braccio rosso rende introvabile anche `scipy_lite776`; ora cade (ModuleNotFoundError) |
| figurine-208 | la cornice uniforme delle figurine dal giro 408 e' `data-cpm-cornice408`, non piu' il grigio `e2e8f0`: la sonda contava 0 carte uniformi su 4 | conta anche `data-cpm-cornice408` (prima il verde chiedeva 4/4 grigie). Verde in locale |
| assets-731 | si aspettava `d7-corpi` nel trenino di `assets/footballer.glb`: quel guardiano non sta piu' in nessuna riga della mappa | atteso `avvio-233` al suo posto. Verde in locale |
| estratti-809 | 9 sonde nuove (giri 1029-1106) valutano `eval(<nome componente>)`, e passo-1071 valuta l'espressione estratta da src/18: senza voce nel registro | 8 voci «pulite per costruzione» + 1 voce vera per passo-1071. Verde in locale |
| controlli-lunghi-557, accessibilita-234 | la prova del rosso leggeva un commit vecchio (`0554b4e`, `ea02adf0^`) che nel repo pubblico non esiste (la storia parte il 16/12): «non giudicato» | il rosso ricostruisce la base dal testo di oggi (velocita' `'4'`; manifest con i due difetti di allora). controlli-lunghi-557 verde+rosso in locale |
| tuffo-740 | partite vere a 2-10 fps: due semi danno 2 tiri in scena su 4 richiesti, «non giudicato» in entrambi i bracci | semi di default 7,2021,1234,99 (+~7 min sul runner) |

**Verifica su Actions** dei pezzi A: corsa sul ramo (vedi in fondo).

## B. Famiglia da sapere: prove del rosso che leggono commit che non esistono piu'

Il repo pubblico ha 258 commit dal 16/12. Questi script chiamano `git show <sha>` su commit precedenti e daranno «non giudicato» quando
arrivera' il loro turno (non sono tutti nell'elenco dei rossi di stanotte): accessibilita-234 (sistemato), controlli-lunghi-557 (sistemato),
audio-161b (8cddd75), controlli-lunghi-541 (35dda76), deploy-326 (c0dd9cf), dopo-partita-539 (0056f90), esultanza-420 (49769faf, fb3c71f),
giovane-anno-leggibile (0b8071b), nomi-scrittori-696 (5b8061b8), notte-333 (d681977), notte-359/trenino-317 (db4da95), notte-519 (bb398d0),
rilascio-312 (406263a9, 4fdd468b), treno-330 (55a500d5), treno-tempo-358 (cfbb772), via-poc-338 (5b8061b8, d681977), ci-runner.mjs (2f2c1c2b, ea02adf0).
Un lavoro dedicato (Sonnet) puo' fare per ognuno quello che qui si e' fatto per i due: ricostruire la base dal testo di oggi.

**Seconda fase (21/12, su decisione del coordinatore):** notte-333, notte-359 e notte-519 ora ricostruiscono la mappa di `ci-runner.mjs` da oggi quando la base git manca: braccio rosso cade con 20/18/16 controlli, verde ok (provati in locale). Ancora senza base e **non ricostruiti** perche' il rosso dipende dal testo vecchio di un file specifico: nomi-scrittori-696 (src prima del giro 696), treno-tempo-358 (`ci-treno-308.mjs` della base), audio-161b (lista degli asset della base), giovane-anno-leggibile e esultanza-420 (src di prima del loro giro). macchina-755 dichiarato `solo_runner` in `ROSSI-DICHIARATI.json`.

## C. Strumento ma non sistemato (serve un giro dedicato)

- **Famiglia «scena lenta / non giudicato»** — la sonda aspetta eventi che a 2-11 fps del runner non arrivano nel tempo concesso:
  bordo-752 (coppie giudicabili 0 su 3), camera-cut-mask (1 salto oltre soglia su 3: «CIECO»), stacchi-811, camera-nero-792 (il braccio rosso scopre 1),
  ripresa-716 (nessuna scena a cavallo dell'intervallo), gol-cronaca-608 (rosso: nessuna riga di gol a scheda aperta su 15), scene-178 (S3 nessun
  fotogramma; S1 campione non letto), piede-cross-p1b2, macchie-556 (rosso 0,71/0,92/0,14/1,37 contro «2 volti sopra 1 %»), ingresso-276, doppio-gesto-148
  (rosso174 generico non si vede), portiere-252 (rosso: 0 KO su 11 giudicati; gi1/gi16 «bruciapelo»), festa-537 (nessun big match vinto senza prestazione super in 10 semi).
  Rimedio per tutti: provocare la scena dalla sonda (regola PROCESSO.md «Controlli instabili») o aspettare un evento, non un tempo.
- **macchina-755**: tempi di fotogramma 26-31 ms con escursione 16,6 % contro tetto 10 %: rumore del runner (il braccio rosso 46-61 ms e' pulito). Non si alza la soglia
  (regola); va dichiarato `solo_runner` in `ROSSI-DICHIARATI.json` — scelta di Antonio.
- **salta-163**: «tasto non cliccabile a S1 W20: chiudi prima la finestra aperta»: una finestra nuova (probabile Suggerimento/guida del giro 929) non e'
  conosciuta dalla sonda che chiude le finestre; la stagione si ferma a meta' (17/34 gare) per questo.
- **audio-149**: «decodificati 0/68» e «monta=false»: da rivedere dopo il passo ffmpeg (la corsa di verifica lo dice).
- **audio-161**: punto 8 «gol subiti nel libro mastro 0 · NON GIUDICATO»: la partita campione non subisce gol; va provocato.
- **attaccatura-414**: il braccio rosso di giorno non mostra il difetto (4,0 punti sotto la soglia di 5): misura cieca di giorno, la notte funziona.
- **pulsanti-263**: ✗ «Simula acceso (atteso spento)» sul bottone della Nazionale: il guardiano e' stato superato dalla scelta di Antonio (Simula Nazionale, 7.999.289).
  Il resto (rapporto larghezze 5,6 a 1366 px) e' del layout: vedi D.
- **classifica-259**: «statico NO» con verde e rosso a posizioni diverse: serve leggere cosa controlla il passo statico dopo i cambi di src/18.

## D. Difetti veri probabili (non toccato il gioco): da affidare a Opus

| guardiano | cosa dice il log | causa probabile |
|---|---|---|
| arrivo-750 | braccio verde: gi86 testa arriva sul fondo a 0,19 m dal bersaglio (tetto 0,05) | l'arco del colpo di testa non si chiude sul bersaglio (ma il log dice fps 2-11: prima ripetere la misura a fps pieni) |
| testo-grande-400 | fine partita: «#% ⟷ Poss. · 37 %» sovrapposti a 360 px; home: testi tagliati | riga del possesso nella scheda fine-partita (`div.cpm-num@sez210`) a testo grande |
| spazio-296 | menu-home e opzioni: 2 distanze a 10,1 oltre il tetto 10 («1 Crea il tuo calciatore», «2 Gioca tre provini») | i tre passi «come si inizia» del menu: 0,1 px oltre il tetto; non verificato cosa l'ha spostato |
| sguardo-564 | B casa-mister: sguardo 4,6…10,2° fuori da [-6, 10] | orientamento dello sguardo del mister nel colloquio (non indagato) |
| salienti-243 | amichevole della Nazionale: bottoni «Gioca la partita · Analisi · Salta formazioni · Torna alla home», manca «Gioca solo i momenti salienti» | ipotesi: `onSolo243` non passato dal flusso pre-partita nazionale (src/15, `MatchdayCard`); non verificato |
| europa-530 | [A] il rollover legge `postiEuropa530` in 1 punto su 2 | calcolo dei posti europei al rollover di stagione (non indagato) |
| agent-lifecycle | il confronto compare ma non e' rispondibile: nessuna risposta proposta | procuratore: confronto senza risposta proposta (non indagato) |
| lunge-845 | verde: contatto riuscito 0,668 u su esiti con intervento 2/2 → ROSSO | non indagato (contatto 0,668 u sul cross) |
| nomi-368 | A/B/C: cognomi uguali nei due undici (Sergio Colombo, Dario Spada, Norman Bailey), cognomi che sono parole della cronaca, stesso stadio Primavera | generatore di nomi rosa/Primavera |
| rosa-228 | verde: fumetto aperti 6/6 ma «ruoli non in sigla 72 · senza ruolo intero 72» | etichetta di ruolo nella rosa |
| spot-266 | verde: compagno incollato alla bandierina nella scena dopo (gi 64) | battitore d'angolo non rilasciato |
| piedi-203 | rosso: nessun affondamento neanche spento (quota piedi 0,05 in entrambi) | la quota dei piedi in cerimonia non dipende piu' dalla leva |
| punizione-926 | goal/saved/post/wide/blocked da [79,56], [78,44]…: 6 punti ✗ «punto [29,4.08] · barriera …» | non indagato (la sonda stampa punto, barriera e racconto) |
| passaggio-795 | il bersaglio del passaggio cambia fra due corse sullo stesso seme (gi121 ricevente #-1/#8, gi38 #8/#9, durate diverse) | ipotesi: scelta del ricevente non deterministica; non verificato dove |
| braccio-908 | rosso __CPM_NO_G908: lo scatto non torna (6,14° ≤ 7) | clip dell'applauso: il braccio rosso non e' piu' abbastanza rosso |
| capelli-526 | verde ingresso: un volto a 5,2 punti (soglia 5): «fascia chiara all'attaccatura Reece Pearce» | un volto a 5,2 su soglia 5, vicino al rumore; soglia da non toccare |
| passi-1029 | rosso non rosso: quota 0,013 verde contro 0,007 rosso | passi sul posto: il braccio rosso non separa |
| braccia-704 | verde KO (quota max 0,18 u contro tetto), rosso il difetto torna | braccia alzate fuori scena |
| corpi-657 | «velo al buio»: 7/9 fotogrammi sotto lo stacco nero (max 25 %); il braccio rosso non e' rosso | stacco nero sulla finta |
| scene-spogliatoio | SELFIE/CERCHIO-PRE/CAPITANO: scena senza righe, gesti nulli | non indagato: le tre scene escono senza righe/gesti |
| spazio, pulsanti-263 | vedi sopra | layout del pulsante principale a 1366 px |

(D e' un'ipotesi dai log; per ciascuno serve prima ripetere la misura a fps pieni e sul commit attuale. Nessuno e' stato corretto. Le «cause probabili» sono ipotesi dai log, non diagnosi.)

## E. Verifica su Actions
Vedi l'ultima sezione aggiornata nel messaggio del thread (esito della corsa 50763229833 sul ramo).
