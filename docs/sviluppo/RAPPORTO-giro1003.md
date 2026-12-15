# Rapporto giro 1003 — PO-1198 «nella festa il mister si gira col corpo verso il marcatore»

Ramo `claude/project-thread-x1z7jp` (korward-elite-pubblico), base main 90e5fad (7.999.353). GAME_VERSION e docs/governo non toccati.
Codice in `src/16-scene-3d-cerimonie.jsx`, sotto `GIRA1003` (accanto a `SGUARDOM992`).

## Cosa vedi
- Festa nello spogliatoio (gavettone, cerchio, selfie), momento in cui il mister applaude e ride: appena la camera passa su di lui,
  in 0,8 s il mister si gira sul posto, col corpo, verso il marcatore. Prima restava di tre quarti fra il gruppo e la camera
  (petto a 37-42° dal marcatore) e girava solo la testa.
- La camera di quel momento gira con lui: resta alla stessa distanza e allo stesso angolo dal suo petto di prima (41,5°), quindi il viso
  si vede ancora di tre quarti. Lo sguardo del giro 992 fa il resto con la testa.
- Nessun passo, nessun gesto nuovo: solo la rotazione del corpo (Antonio 15/12: mister fermo, gesti misurati).

Foto (corpi accesi, 412 px a 2x, banco, cronologia ferma poco prima della foto di gruppo):
`docs/sviluppo/giro1003/1003-gavettone-prima-dopo.jpg` · `1003-cerchio-prima-dopo.jpg` (anche in `giri/giro1003/` nei file di progetto).
Nelle foto ferme la differenza è piccola, perché la camera gira insieme al mister: si vede soprattutto lo sfondo cambiato (armadietti di
NERI invece di FERRI/BASSI). Il marcatore NON entra nel quadro: la camera resta un primo piano del mister.

## Misure (guardiano `npm run gira-1003`, due scene × verde/rosso)
| scena | controllo | verde | rosso (`__CPM_NO_G1003`) |
|---|---|---|---|
| gavettone | petto → marcatore | 0° (k 1) | 41,5° (k 0) |
| gavettone | testa → marcatore, scarto medio | 18,8° | 54,7° |
| gavettone | camera: punto / vera | 41,5° / 52,5° dal petto | 41,5° |
| cerchio | petto → marcatore | 0° | 36,8° |
| cerchio | testa → marcatore, scarto medio | 19,6° | 51,7° |
| entrambe | deriva dei piedi | 0 m | 0 m |
Esito: `PASS (verde VERDE · rosso ROSSO)`, 0 errori di pagina.

## Altri controlli girati qui
- `gesti-sguardi-992` (solo festa) verde; il suo braccio rosso ora spegne anche il giro 1003 (`__CPM_NO_G1003`), perché misura «com'era».
- `gavettone-887` verde · `festa-882` verde da solo (la prima corsa, con tre browser in parallelo, ha dato BALLO 5/0: carico, non il gioco).
- `mappa-unica` verde (gira-1003 nella riga di src/16), `check-src` ok.
- NON girati qui (al trenino su Actions): validate-situations, replay, partita-vera, pelle-240, spogliatoio-854/879, gesti-sguardi-992 completo.

## Scelte
1. Il petto punta dritto al marcatore. La clip della risata gira la testa ~65° da un lato: anche col collo del 992 al tetto (46°) resta
   uno scarto medio di ~19°. Torcere anche la schiena lo chiuderebbe, ma sarebbe un gesto in più: lasciato.
2. Camera: stesso angolo relativo di prima, non un campo che includa il marcatore (servirebbe una camera dietro di lui, a 4 m, col
   secchio in mezzo). Se Antonio vuole vederli insieme, è un giro di regia.

## Cosa resta aperto
- Non provato su telefono vero. La rotazione è senza passi (piedi che girano sul posto in 0,8 s).
