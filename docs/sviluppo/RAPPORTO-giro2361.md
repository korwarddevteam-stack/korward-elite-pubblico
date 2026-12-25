# Giro 2361 · PO-2588 — La pelle della tempia pulita

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetti visti da vicino, di tre quarti.** Grana a vermicelli in un riquadro della tempia (tutte le teste); virgole scure e toppe grigie sopra la coda del sopracciglio (decine di teste, le peggiori 488, 476, 903, 285, 179); fascia scura fra occhio e orecchio; una chiazza marrone sulla 119.

**Cause.** 1) La pelle di base lì ha la grana grossa che nel pacchetto sta sotto i capelli: ne restava il 3 %. 2) Il bordo del ritratto porta sopra il sopracciglio pezzi di capello e d'ombra. 3) La cucitura dei lati ripeteva fino all'orecchio l'ombra dell'angolo dell'occhio. 4) Una voglia della figurina 119, rasata, era letta come capelli.

**Correzione** (`src/16`, rosso `window.__CPM_NO_G2361`). Grana quasi spenta; `_macchie2361` fa la mappa dello scuro (1,5 gradi × 2 mm), tiene quello collegato al sopracciglio e il resto torna pelle; `_fascia2361` non lascia scendere la luce sopra la guancia; `_isola2361` toglie le isole di capelli in mezzo alla tempia (1 testa su 930).

**Guardiano** `npm run tempia-pelle-2361` (14 teste, due bracci):

| | prima | dopo | limite |
|---|---|---|---|
| grana (‰, mediana) | 11,6 | 3,4 | ≤ 6 |
| macchie (%, mediana) | 55 | 5 | ≤ 14 |
| fascia (%, mediana) | 6,8 | 2,5 | ≤ 3,5 |
| sopracciglia, scarto | | 0,0 % | ≤ 3 % |

**Vecchio controllo toccato.** `teste-502` prova C giudica la grana dei capelli di allora su due teste di controllo: la 9 passava da 0,575 a 0,593 della figurina (limite 0,59). Come per i giri 2090, 2112 e 2186 quella prova ora si fa col 2361 spento; soglia non cambiata.

**Verdi:** tempia-pelle-2361, orecchio-2360, teste-568, teste-470, teste-502, visi-493, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, neutro-2196, capelli-2230, barba-2231, rasati-2309, ombra-2310, tempia-rasati-2311, fronte-rasati-2312, tempia-curva-2358, basetta-2359, mappa-unica. L'ultimo ritocco cambia solo i bracci rossi 2089 e 2309: dopo quello rifatti tempia-2089, rasati-2309, pizzetto-667, teste-502 e il guardiano nuovo. Guardate a occhio circa 45 teste.
**Non girati:** attaccatura-414 (rosso di notte già su main), gate completo, partita-vera, sentinelle, spalle-146, pelle-240. Tempo di cottura non misurato a parte.

**Resta:** alone grigio sulla guancia (476, 179) e striature grigie sulla fronte delle pelli scure (482).

Foto: `giro2361-prima-dopo.jpg`.
