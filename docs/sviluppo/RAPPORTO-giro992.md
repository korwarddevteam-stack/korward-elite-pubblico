# Rapporto giro 992 — PO-1192 (= PO-1094 + PO-1105) «gesti e sguardi di chi parla»

Ramo `claude/project-thread-smgvk1`, base main 35ec6ee (7.999.347). GAME_VERSION e docs/governo non toccati. Codice tutto in `src/16-scene-3d-cerimonie.jsx`, sotto `_g992()`.

## Cosa vedi
- **Ufficio del mister (PO-1094).** Mentre ti dice la sua frase (da 0,8 a 7,5 s di scena) il mister seduto gesticola: a turno (guida la destra, la sinistra più piccola) l'avambraccio si stacca dal piano di circa 25°, va verso di te, la mano si gira col palmo in su e le dita si aprono; poi torna giù. Busto, testa e gambe restano fermi. Finita la frase le mani tornano sulla scrivania, ferme come prima. In più ti guarda negli occhi anche di lato, non solo in altezza.
- **Bordo campo (PO-1105).** Il mister in tuta ti guarda negli occhi: prima lo sguardo era giusto in altezza ma 8,9° di lato.
- **Spogliatoio, discorso del mister prima della partita (PO-1105).** Mentre parla guarda i giocatori seduti uno alla volta (cambia ogni 1,1 s, sequenza fissa); prima teneva la testa della clip, 24° in media lontana da chiunque.
- **Festa (PO-1105).** Mentre applaude e ride la testa si gira verso il marcatore (da 99° a 55° di scarto). Non arriva a guardarlo dritto: vedi «Scelte».

Foto (corpi accesi, 412 px a 2x, banco): `docs/sviluppo/giro992/` e `giri/giro992/` nei file di progetto.
- `992-ufficio-gesto-prima-dopo.jpg` · `992-bordocampo-sguardo-prima-dopo.jpg` · `992-spogliatoio-sguardo-prima-dopo.jpg` · `992-festa-sguardo-prima-dopo.jpg`

## Come
- `_parlaSeduto992(av)`: gesto sulle sole braccia (omero, avambraccio, torsione, mano, dita verso la posa di legame), metodo del 884 ma partendo dalla posa seduta con le mani sul piano. Ossa prese dallo scheletro della maglia disegnata. Scritto dopo la posa seduta riscritta in assoluto (invariante 261) e prima di `_spalle146`. Nessun Math.random.
- Sguardo: riuso di `_sguardo891` (collo 40 % + testa, tetto 46°). Ufficio e bordo campo: bersaglio = camera, al posto dell'alzata `alzaTesta564` (che resta come rosso e come misura). Spogliatoio e festa: `SGUARDOM992` dopo il mixer e prima della risata del 882, che piega il collo sopra lo sguardo.
- Col rosso del 869 (`__CPM_NO_G869`) anche lo sguardo pieno si spegne: l'ufficio torna a testa bassa come quel rosso pretende.
- Rosso `window.__CPM_NO_G992`: tutto com'era.

## Guardiano `npm run gesti-sguardi-992` (riga src/16 della MAPPA)
Esito: `PASS (verde VERDE · rosso ROSSO)`, tre corse complete su tre (una con le foto).

| scena | controllo | verde | rosso |
|---|---|---|---|
| ufficio | GESTO | 3+3 battute, mano a 0,11 m sul piano, 7,3 s | nessun gesto |
| ufficio | BUSTO | testa 0,01 cm mentre gesticola | — |
| ufficio | POSA dopo | polsi a 0,819 m, fermi 0 cm | — |
| ufficio | SGUARDO | 0,8° dalla camera | 3,2° (l'alzata del 869 c'era già) |
| bordo campo | SGUARDO | 0,6° | 8,9° |
| spogliatoio | SGUARDO | max 0,8°, 3 seduti guardati | medio 23,8° |
| festa | SGUARDO | medio 54,8° | medio 99,1° |

## Catena (sessione)
verdi: check-src · mappa-unica · test:logic · save-compat · design-system · griglia-mobile · ufficio-862 · bordocampo-876 · spogliatoio-854 · festa-882 · gesti-884 · sguardo-891 · gesti-sguardi-992 · career-critical (vedi sotto).
`ufficio-862` cambiato in un punto: il controllo «fermo mentre parla» (G) ora misura dopo la frase (scena ≥ 8,4 s), perché durante la frase le mani gesticolano; la testa ferma durante il gesto la misura il guardiano nuovo (0,01 cm). Soglie invariate. Corretto anche il testimone `sguardo0` di ufficio e bordo campo, che ora legge la testa della clip PRIMA dello sguardo nuovo (al primo giro E risultava rosso per questo).
**NON girati qui (al trenino)**: validate-situations, replay, partita-vera, pelle-240, spogliatoio-879, typing-shortcuts.

## Scelte (la più prudente)
1. Il gesto dell'ufficio riguarda solo le mani, e solo mentre il mister dice la sua frase: Antonio aveva chiesto un mister fermo (09/12 e 14/12). Ho chiesto con una scheda se va bene; finché non risponde resta questa versione.
2. Festa: la clip dell'applauso tiene la testa ~105° lontano dal marcatore; per guardarlo dritto bisognerebbe girare il corpo e la camera, che in quel momento inquadra lui, vedrebbe solo il profilo. Ho lasciato il corpo com'è: la testa si gira fin dove arriva il collo.
3. Spogliatoio: lo sguardo sui seduti solo nella scena «mister» (non in «cerchio» e «capitano», dove parla un altro o si sta in piedi in cerchio).

## Cosa resta aperto
- Non provato su telefono vero.
- Voce nuova: «Nella festa il mister si gira col corpo verso il marcatore mentre ride» (con una camera che lo segue).
- Visto nelle foto, non mio: nei primi 2 s dell'ufficio la testa del mister appare con un'altra chioma (scura) prima che arrivi la testa cotta della figurina.
