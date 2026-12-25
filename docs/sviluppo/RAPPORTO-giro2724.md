# Giri 2724-2727 / PO-2951-2954 — Portiere: difetti visti nelle partite vere
Richiesta di Antonio (23/12): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; (25/12) «ora concentriamoci sul realismo, la fluidità dei movimenti».

## 2724 — In guardia anche sul tiro del compagno
- Misura (partita vera, seme 75, assist): finito il volo del passaggio il portiere usciva dalla guardia e si rialzava dritto (bacino 0,80 → 0,99) mentre il compagno riceveva e calciava; tuffo 0,2 s dopo.
- Correzione (src/12, `_con2724`): resta in guardia finché il compagno deve ricevere, incornare o tirare.
- Guardiano `guardia-compagno-2724`: verde 0,81 e 0,81, rosso 0,99 e 0,99. Rosso `__CPM_NO_G2724`.

## 2725 — Chi corre gira intorno al portiere a terra
- Misura (12 azioni di partite vere, semi 71-84): in 4 un giocatore passava dentro il corpo del portiere a terra o che si rialza; caso peggiore 0,16 u fra i bacini, 19 fotogrammi in piena inquadratura.
- Correzione (src/12): nell'esito il passo di chi arriva si piega di lato fra 2,4 e 1,0 u dal corpo (tratto testa-piedi), a velocità uguale. Fuori l'eroe, chi è nel gesto, chi ha il pallone.
- Guardiano `intorno-portiere-2725`: verde 0 e 0 fotogrammi (minimo 1,06 e 1,27 u), rosso 18. Rosso `__CPM_NO_G2725`.

## 2726 — Dopo la parata in tuffo non resta disteso
- Misura (gi58, volée respinta in tuffo, pallone vivo): bacino a terra 1,09 s. Correzione (src/12, sul giro 2661): da disteso 2,3 volte più svelto, poi 1,6 come prima → 0,79 s.
- Guardiano `rialzata-2726`, rosso `__CPM_NO_G2726`.

## 2727 — Il nome del portiere sta sul suo corpo
- Misura (gi58): nel tuffo il nome restava al centro della porta, a 4,11 u dal corpo. Ora segue il bacino: 0,01 u. Stesso guardiano, rosso `__CPM_NO_G2727`.

## Controllo riparato
- `respinta-1686`: contava 330 fotogrammi dall'armo; a banco carico il tiro parte anche 290 fotogrammi dopo e la scena finiva prima della respinta («9 = mai»). Ora conta dal gesto. Soglie invariate. gi53 resta vicino alla soglia (1,6-2,1 s) da una corsa all'altra.
- `portiere-fluido-2268`: il braccio rosso non separava più dal 7.999.719 (C 16, D 4: i giri 2541-2542 cambiano come si arriva al tuffo). Nel solo braccio rosso si spengono anche quelli. Il braccio verde gira sul gioco di adesso, soglie invariate.

## Non difetti
- Rigore parato (gi88) col pallone vicino: il portiere lascia la posa 0,9 s dopo il contatto e lo raccoglie (misurato, seme 2 azione 0).
- Portiere fermo col pallone oltre 40 u: normale.

## Controlli
- `validate-situations` 14/14, 0 failure, impronta 00001505 (base 7.999.719). Verdi: portiere-410, pallone-libero-2660, respinta-1686, raccolta-1687, guardia-1683, battuto-2027, mappa-unica, test:logic.
- Non girati: partita-vera, portiere-1200 completo. anticipo-1598 rosso solo nel braccio al contrario, come prima.
