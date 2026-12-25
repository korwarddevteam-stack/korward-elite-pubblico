# Giro 2203 · gol del compagno sul tuo cross, si passa prima all'esultanza

Voce nuova (PO-2430).

- Difetto (partita vera seme 75, terza azione): il compagno segna da 14 u; la camera segue il pallone in porta, il marcatore esce dal quadro e per 1,2 s si vede solo il portiere a terra. Al banco lo stesso su gi96 e gi46.
- Ora: se il marcatore e' fuori dal quadro, lo stacco verso l'eroe e il compagno che esultano parte 0,45 s dopo il gol invece di 1,1 s. Se il marcatore si vede, tutto resta com'era.
- Codice: `_fu03` nel blocco O9 di `src/12-three-match-view.jsx`. Rosso `__CPM_NO_G2203`.
- Guardiano `assist-subito-2203`: attesa verde 0,53 s, rosso 1,19 s in tutti e due i gol.

Scelte ed esiti invariati, nessun disegno in piu'.

Riguardato e lasciato com'e': duello perso (seme 74), l'eroe resta fuori centro circa 0,8 s ma sempre visibile.
