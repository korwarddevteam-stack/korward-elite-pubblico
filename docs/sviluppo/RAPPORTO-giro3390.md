# Giro 3390 · PO-3617 — Mister della premiazione più leggero, tre controlli riparati

## Nel gioco
Il mister di premiazione, festa e scambio maglia si prepara dal minuto 80. Anche quando è in tuta (oggi sempre) si preparava
pure la superficie della giacca, che nessuno vede. Ora si prepara solo se il mister è davvero in giacca (`src/12`).
- Memoria a fine preparazione, due giri: 217 contro 242 MB e 230 contro 251 MB (25 e 21 MB in meno).
- Il tempo di preparazione NON separa i due bracci (418/639 e 723/646 ms): nessun guadagno di tempo dichiarato.
- I vestiti disegnati sono identici (impronta delle superfici uguale nei due bracci).
- Guardiano `npm run mister-leggero-3390`, rosso `__CPM_NO_G3390`.

## Nei controlli
- `mister-tuta`: era rosso, ora verde (per via della correzione).
- `maniche-2014`: conta solo la stoffa retta da avambraccio o mano; la manica corta accanto al gomito piegato lo faceva rosso. Verde.
- `ritiro-1774`: il riquadro delle colline stava sul cielo, le chiamate si contavano in un solo istante (167 contro 145, nello stesso
  istante 171 contro 167). Ora riquadro sulle colline e massimo su tutto il giro. Verde: colline +6,8 contro −31,5, chiamate 186 contro 184.
- `presentazione-2559`: aspetta che le superfici siano ferme e confronta ogni stagione col proprio rosso. Il punto delle tele è verde.
  **Resta ROSSO il punto C sul club piccolo**: 203 e 206 disegni contro 170 (limite +26). Soglia non toccata.
  Non sono corpi (28 e 28), sono pezzi fermi dello stadio e del palco. Provato a unire i pezzi uguali: da 203 a 192, 183 a 174, 199 a 189
  disegni, tempo di disegno da 3,4 a 3,3 · 3,4 a 3,1 · 3,7 a 3,2 ms: poco più del rumore, scartato. I triangoli sono meno del rosso (128k contro 211k).

## Verdi
mister-leggero-3390 (due volte), mister-tuta, cerimonia-pronta-3258, maniche-2014, ritiro-1774, mappa-unica, check-src IDENTICO.
## Non girati
Gate completo, partita-vera, sentinelle.
