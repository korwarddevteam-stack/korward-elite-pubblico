# Giro 1168 · PO-1394 — parata: il primo piano dell'eroe col trofeo si avvicina (parata-838 braccio A)

## Misura (prima)
`parata-838` sul banco (412x820, corpi accesi), braccio A: l'eroe nel primo piano della regia (inquadratura del giro 838,
camera [1,8 · 8,7 · 10] verso [0 · 7,5 · 5]) arrivava a **0,226-0,227** dell'altezza del quadro e stava sopra 0,22 (e piu' grande
di tutti sul tetto) solo **0,093-0,128** del ciclo: rosso o al limite contro la soglia 0,12, anche senza il giro 1163
(stessa corsa con `__CPM_NO_G1163`: 0,099). Sul runner era verde: un guardiano con la soglia dentro il rumore.

## Correzione (src/16, `ParataBus3D`, SHOTS; rosso `__CPM_NO_G1168`)
Stessa direzione di ripresa, un quinto piu' vicina: camera [1,45 · 8,25 · 8,95] verso [0 · 7,35 · 5]. Eroe e trofeo restano interi
nel quadro (foto `docs/sviluppo/giro1168/primo-piano-eroe-dopo.jpg`).

## Misura (dopo)
- verde: altezza massima **0,281**, in primo piano **0,203-0,235** del ciclo (tre corse).
- guardiano: soglia del primo piano alzata **0,12 → 0,16** (piu' severa: la vecchia stava nel rumore della ripresa di prima) e nuovo
  braccio `rossoA` (`__CPM_NO_G1168`): 0,123 → ROSSO come deve. Bracci `rosso` (838) e `rossoC` ancora rossi; verde VERDE.
- test:logic 81/81, mappa-unica 0.

## Voce nuova
Nessuna.
