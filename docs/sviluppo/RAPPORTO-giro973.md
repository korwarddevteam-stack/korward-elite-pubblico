# Rapporto giro 973 — ritiro-489 rosso su Simone Rossi (voce nuova dal giro 968)

Ramo `claude/project-thread-m8c3aj` da main ba763d1 (7.999.331). GAME_VERSION, src/ e docs/governo non toccati.

## Esito in breve

- **Non e' un difetto del colore della pelle: era il riferimento della prova.** La testa cotta di Rossi e' fedele al suo ritratto
  nella stessa zona del viso: dE **7,0 · 7,6 · 9,0 · 9,2** in quattro misure (soglia 12). Il guardiano la confrontava con la mediana
  del riquadro occhi-naso della **figurina intera** (158,94,59, ombre di occhi e narici comprese): il ritratto stesso, nella zona che la
  camera del testimone inquadra, sta gia' a **8,8-10,2** da quel numero. Bastava la luce di un giro per passare 12 (14,1 nel giro 968,
  16,3 in una delle mie misure).
- Corretto il **guardiano**, non il gioco: per le teste cotte il riferimento ora e' il ritratto nella stessa zona (`rif532`, stessa
  camera e stessi pixel), come deciso da te il 02/12 per il giro 532 («stessa zona del ritratto»). Le teste non ancora cotte restano
  sul riferimento di prima.
- Foto: `docs/collaudo-po/973-pelle-ritiro.jpg` (ritratto, testa 3D e i tre colori; senza nomi).

## Perche' a volte verde e a volte rosso

Il guardiano misurava 3 s dopo la foto di squadra; le teste cotte arrivano una alla volta in 70-90 s (giro 681). Una testa ancora
cruda e' tinta uniforme col colore della figurina, quindi coincide col riferimento per costruzione (Rossi 3,2 nella mia prima corsa).
Una testa gia' cotta mostra il ritratto vero, piu' chiaro sulle guance: Rossi era fra le prime cotte (giro 508), quindi il rosso
dipendeva da quante teste erano pronte in quel momento.

Con tutte le teste cotte, il riferimento di prima avrebbe bocciato anche **De Luca 15,2 e Molinari 20,9** (stessa causa), e nel braccio
rosso nuovo (pelle schiarita) avrebbe lasciato passare 6 volti su 12 (6,6 · 8,2 · 8,5 · 10,8 · 11,8 · 11,9 contro la figurina): era cieco proprio
sul difetto che deve vedere.

## Cosa cambia (solo `tests/visual/ritiro-489.mjs`)

- Prima di giudicare A si aspettano le teste cotte (`attendiTeste` del giro 681, gia' usata da misura-532).
- Il testimone 240 si arma con `rif532`: per ogni testa cotta il riferimento e' il ritratto nella zona letta; per le crude la figurina.
- Per corpo si prende la passata **mediana** delle tre, non la migliore (fra due passate lo stesso viso cotto e' andato da 6,7 a 11,8).
- Braccio rosso nuovo **`rosso973`**: il banco raddoppia la luce della pelle di ogni testa cotta (uniform `uD532` del materiale 470,
  solo sulla pagina di prova); A deve vedere il difetto su tutte e 12. `CPM_NO_G973=1` rimette il riferimento di prima.
- Il verde ora pretende almeno 12 teste giudicate sul ritratto, altrimenti «non giudicato» (= rosso).

## Esiti (ora di giorno, telefono 390x844)

| braccio | esito |
|---|---|
| verde | ✅ 12/12 teste cotte; dE contro il ritratto da 4,3 a 9,5 (Rossi 7,6, il piu' lontano Molinari 9,5); B, C, D, E verdi |
| rosso (481) | ✅ il difetto si vede: capelli sbagliati e pelle a 8,6-39,2 |
| rosso973 | ✅ 12 su 12 fuori soglia (15,0-22,7) |

`npm run ritiro-489` verde (con i tre bracci) · `npm run mappa-unica` verde. La riga nella MAPPA c'era gia' (src/01, src/16).
Tempo del guardiano: piu' lungo di circa 1,5-2 minuti per braccio (attesa delle teste).

## Cosa NON cambia

Gioco (src/, HTML ricomposto), colori e compensazioni delle teste, soglia DE_PELLE (12), giudizi B-E, GAME_VERSION, docs/governo.

## Resta aperto

- Il viso 3D di Rossi resta un po' piu' chiaro del ritratto (+6 L* in una misura, −2 in un'altra): dentro la taratura del giro 532
  (dL da −4 a +7 sulle 12 teste), non lo tocco.
- Non girato: ora del tramonto (`CPM_TOD=dusk`), e altri guardiani che usano lo stesso riferimento alla figurina (`pelle-240`,
  `bordocampo-876`, `ufficio-862` dicono «pelle entro 12»): **non posso confermare** se hanno lo stesso rischio sulle teste cotte.
  Voce nuova proposta: «controllare quali guardiani della pelle confrontano le teste cotte con la figurina intera invece che col ritratto».
