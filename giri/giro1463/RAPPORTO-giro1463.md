# Giro 1463 · PO-1690 — che cosa blocca la pagina all'avvio di ogni partita (prova del candidato, corsa 51253027002)

Solo rapporto, nessun codice. Versione 7.999.642 (punta di main 261b4110), Chrome 161 simulato come il runner, modelli veri.

## Riprodotto

Carriera della sonda `candidato-1245.mjs` sul banco: blocco massimo 8,9 s gia' a «base in carriera» (runner 10,5-11,4 s). Partita della
carriera di prova (S12) aperta come la apre la sonda: `playMatch` + pilota automatico, che salta l'ingresso. Compiti lunghi in fase
`playing` al minuto 0: 2,3 · 3,2 · **6,6** · 3,0 · 3,8 s.

## Chi li fa (profilo CPU, 25 s dal calcio d'inizio)

| pezzo | tempo | cosa |
|---|---|---|
| prova del primo fotogramma (`_prova16` → `_provaA720b`, giro 720/1419) | 3,8 s in un compito di ~5 s | 3,3 s dentro `getProgramParameter` (three.js `getUniforms`): e' la **compilazione dei programmi grafici**, che il disegno simulato fa sul filo |
| preparazione dei corpi della formazione e della panchina (`_drena720`, `_lineupGen720`, `_benchGen720`, `_vesti573g`) | 3,3 s | maglie, calzettoni (`getImageData` 0,6 s) |
| pelle delle teste (`_img470`, `im.onload`) | 2,3 s | la prima lettura di pixel da una tela della scheda (giro 1424) |
| cottura delle teste (`_msg534` → `_cuoci470g`) | 11 s in tutto | a fette, raffiche da ~1 s |

## Perche' cade al minuto 0

La preparazione e' pensata per girare sul pre-partita e sulle formazioni (giri 714, 1251), mentre il giocatore legge. La sonda tocca
subito e salta l'ingresso: tutto finisce nei primi secondi di gioco. E quando il tocco e' gia' arrivato la prova fa il resto IN UN COLPO
(scelta del 7.999.16: sul disegno simulato la prova a fette costa il doppio), da cui il compito da 5-6 s.

## Riusare la prova dalla seconda partita?

No, cosi' com'e': la prova non produce un dato da riusare, compila i programmi grafici DENTRO il contesto della partita, e il contesto si
rilascia a ogni fine partita (giri 219/933, memoria: 581 → 380 MB alla 2ª partita). Tenerlo vivo vuol dire rimettere quella memoria.
La compilazione non si puo' spostare fuori dal filo con three r128: `getUniforms` chiede lo stato del programma subito dopo il link.
Sul telefono la scheda vera compila molto piu' in fretta e Chrome tiene una cache dei programmi gia' compilati, quindi dalla seconda
partita costa meno: e' da misurare li', non sul banco.

## Da misurare sul telefono

«📊 Misura» → riga «avvio partita N»: «dopo il tocco» e «prima del tocco» danno i pezzi (prova, formazione, panchina), e la riga del
momento «partita · playing» dice blocchi e massimo. Se la prova sul telefono e' sotto ~300 ms non c'e' niente da fare nel gioco.
Possibile giro dopo la misura: la prova continua a fette anche dopo il tocco quando l'attesa e' gia' a schermo (scambio: piu' lenta in
tutto sul disegno simulato, ma senza un compito unico lungo).
