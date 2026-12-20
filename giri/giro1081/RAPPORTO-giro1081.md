# Giro 1081 · PO-1311 (numeri provvisori, da confermare dal treno) — il viso del mister nell'ufficio

Richiesta di Antonio (17/12): «La qualità del viso del mister è molto bassa, sembra ustionato» (ufficio del mister, foto: Mister Conti).
Modello: Opus (grafica 3D, resa delle teste cotte).

## Causa misurata
Metro di pelle-240 (`misura-1043.mjs`: resa della testa cotta contro il ritratto sugli stessi pixel), 12 volti del mister (`COACH_NAMES`):
1. L'ufficio non aveva compensazione della pelle (D532 = 1,1,1): tutti i visi uscivano troppo rossi rispetto a verde e blu, di più quelli scuri.
   Conti: resa 104,58,33 contro ritratto 138,85,56 (scarto 12,1). Media sui 12: 9,1.
2. Chiazze grigio-azzurre alle tempie: il fattore della chioma dell'ufficio (C869, giro 869) entrava anche sui pixel di pelle al bordo della calotta.

## Correzione (src/16)
- `UFF1311` / `_uff1311(pg)`: per l'ufficio la stessa regola per viso dello spogliatoio 861, D × lin(pelle del ritratto)^e, tarata sui 12 volti.
- Bordo della chioma (solo ufficio, chiave di programma `|h1311`): il fattore della chioma pesa solo sui pixel più vicini al colore dei capelli (R.ca)
  che a quello della pelle (R.pe). Un primo tentativo col peso sulla luminanza toglieva le chiazze ma rendeva arancioni le chiome chiare: scartato.
- Rosso: `__CPM_NO_G1311` (ufficio com'era).

## Misura (scarto resa/ritratto, prima → dopo)
Ferrari 6,9→3,9 · Rossi 9,1→6,9 · Bianchi 6,3→6,9 · **Conti 12,1→5,7** · Greco 11,6→5,6 · Mancuso 8,9→2,8 · Bellandi 9,4→4,8 · Coralli 10,3→6,5 ·
Petrucci 9,0→3,4 · Montaldo 10,9→3,4 · Ferrantini 8,1→6,1 · Tarantola 6,9→9,6. **Media 9,1 → 5,5.**
Foto prima/dopo (Conti, Greco, Tarantola): `prima-dopo-ufficio.jpg`.

Residuo dichiarato: i due visi più chiari (Tarantola, Bianchi) peggiorano un poco (un filo più pallidi e freddi del ritratto).
Lo spogliatoio (seconda frase di Antonio, «anche nello spogliatoio») ha già la regola 861: Conti misurato lì scarto 2,7, non toccato.

## Controlli
- Guardiano nuovo `npm run ufficio-1311` (Conti, Greco, Rossi; verde Conti ≤ 7,5 e media ≤ 7,5; rosso Conti ≥ 10): verde 5,7/media 5,9, rosso 12,1. Nella riga src/16 della MAPPA.
- `ufficio-862` verde · `test:logic` 51/51 · `mappa-unica` verde.
- Non girati: mappa intera (al treno su Actions).
- `misura-1043.mjs`: aggiunti `reso532` nei visi e l'opzione `flag` (bandiere della pagina).

Voce nuova: PO-1311 «viso del mister ustionato nell'ufficio» (da scrivere nel BACKLOG dal treno).
