# Giro 972 — PO-849: la scivolata della caduta dell'eroe è sempre uguale

Ramo `claude/project-thread-fcrgyx`, creato da main 298a4f5 (7.999.330). GAME_VERSION, main, docs/governo e ROSSI-DICHIARATI non toccati.
Voce del backlog (dal giro 654): la velocità dell'eroe all'inizio della caduta varia fra corse (1,6-9 u/s), quindi la scivolata breve va
da 0,2 a 0,6 u; «si può fissare se Antonio la vuole sempre uguale». Il coordinatore ha mandato il giro, con il tuo «vai avanti veloce con il backlog».

## Causa misurata (prima, su main)
Guardiano del giro 654 (`caduta-654`, braccio verde, scena 150 «Dribbling provocatorio — il fallo c'è!» riuscita, corpi accesi, 4 clip
della scivolata, una pagina nuova per ognuna):

| clip | velocità d'avvio | scivolata |
|---|---|---|
| slide-tackle | 6,43 u/s | 0,60 u |
| mx-soccer-tackle | 4,85 u/s | 0,58 u |
| mx-soccer-tackle-2 | 2,24 u/s | 0,27 u |
| mx-soccer-tackle-3 | 9,00 u/s (tetto) | 0,60 u (tetto) |

La scivolata del giro 654 è velocità × 0,12 s, e la velocità era presa da **un solo fotogramma** (posizione meno quella del fotogramma prima,
diviso il passo del fotogramma). Un passo è rumoroso (passi diversi della guida, fotogrammi di durata diversa), quindi la stessa caduta
scivola una volta 0,27 u e un'altra 0,60 u. Nel braccio rosso del guardiano nuovo (sotto) la velocità d'avvio va da 4,4 a 9 u/s.

## Cosa cambia (src/12, il blocco del giro 654), rosso `__CPM_NO_G972`
- Un anello di 16 posizioni dell'eroe in tempo di scena (`_hh972`), registrate solo prima della caduta.
- All'inizio della caduta la scivolata è lunga **sempre 0,45 u** (`SCIV972`, in mezzo al vecchio 0,2-0,6), nella direzione in cui l'eroe si è
  mosso negli ultimi 0,25 s di scena; se in quel tratto si è mosso meno di 0,05 u, nella direzione in cui guarda.
- Profilo nel tempo (1 − e^(−t/0,12)), tetto 0,6 u, punto di caduta, durata e tutto il resto del giro 654 restano uguali.
- Testimone solo banco `__CPM_G972` (sorgente della direzione, lunghezza, angolo con l'ultimo passo), scritto in entrambi i bracci.

## Cosa NON cambia
- Quando e dove l'eroe cade (giri 631/846), le clip della caduta (giro 664), esito, fischio, punizione, pallone, camera, difensore.
- A corpi spenti (banco del gate) il blocco non fa nulla, come il 654: gate invariato.
- Nessun salvataggio toccato.

## Misure (dopo) — guardiano `npm run caduta-972` (riga nella MAPPA di src/12)
| braccio | scivolate (4 clip) | velocità d'avvio |
|---|---|---|
| verde | **0,45 · 0,45 · 0,45 · 0,45 u**, direzione dalla corsa 4/4, 0° dall'ultimo passo | 3,75 u/s (= 0,45/0,12) |
| rosso `__CPM_NO_G972` | 0,60 · 0,60 · 0,53 · 0,60 u | **9,00 · 5,70 · 4,38 · 9,00 u/s** |

Soglie: verde = ogni scivolata 0,40-0,50 u, differenza ≤ 0,05 u, direzione dal moto in almeno 3 su 4, mai oltre 60° dall'ultimo passo.
Rosso = differenza fra le scivolate ≥ 0,15 u **oppure** velocità d'avvio che varia di ≥ 2 u/s. Il secondo criterio c'è perché col tetto
0,6 u molte corse finiscono uguali per caso: nella prima prova del rosso le scivolate differivano solo di 0,07 u (il criterio sulla sola
distanza non riproduceva), mentre la velocità d'avvio variava di 4,6 u/s. Meno di 4 cadute misurate = non giudicato = rosso.

## Foto
`docs/sviluppo/giro972/` — sonda `foto-654.mjs` (nuova variabile `CPM_ROSSO_FLAG=__CPM_NO_G972`), clip slide-tackle, quattro fotogrammi per
braccio all'orologio della caduta 0 · 0,7 · 1,4 · 2,2 s. ⚠️ La differenza su una singola corsa è di pochi decimi di unità (0,60 → 0,45 u) e
a occhio si vede appena (nella foto il «prima» è a 0,60 u, il «dopo» a 0,45 u): il difetto era la variazione fra corse, che si legge nei numeri del guardiano, non in una foto.

## Controlli girati
Catena `node ci-runner.mjs giro caduta-972 caduta-654 caduta-664 fallo-631 caduta-eroe validate-situations` (6 + 17 sentinelle) sul codice finale:
**23/23 verdi** — caduta-972 · caduta-654 · caduta-664 · fallo-631 · caduta-eroe · validate-situations (816 s) · le 17 sentinelle
(mappa-unica, test:logic, save-compat, replay, migrazione-194, design-system, tema-unico, griglia-mobile, render-3d-023, tunnel-285, home-298,
web-237, career-critical, battito-264, partita-vera, gk-dive-sync, schermate-97). Nessun rosso, nessuna ripetizione.

`check-src` verde, `mappa-unica` verde.

## Cosa resta aperto
- La lunghezza 0,45 u è una mia scelta (metà del vecchio intervallo): se la vuoi più lunga o nulla, è una costante (`SCIV972`).
- Resa sul telefono: non posso confermarla, misurata solo sul banco. Non girate la catena `notte` e la mappa intera (le fa il treno).
