# Giro 2205 · sul tiro defilato l'eroe e' intero

Voce nuova (PO-2432).

- Difetto (partita vera seme 80, tiro dal limite a sinistra): l'eroe stava appoggiato al bordo sinistro per tutto il tiro, con braccia e gamba che calcia fuori dal quadro.
- Causa: il riquadro del tiro (giri 1703 e 1804, `src/12-three-match-view.jsx`) trattava l'eroe come una linea dai piedi alla testa, senza larghezza.
- Ora conta 0,8 u per lato, tenuti entro 0,91 del mezzo quadro: prima si sposta il centro, l'ottica si apre solo se non basta. Rosso `__CPM_NO_G2205`.
- Prima stesura scartata: il corpo dentro lo stesso margine dei piedi (0,86) allargava anche i tiri gia' giusti (volo-1703 rosso, porta 0,527 contro 0,649).
- Misura al banco (tiri sbagliati, da 1 a 2,5 s dell'esito), fotogrammi col corpo tagliato: gi55 da 14 a 1. Negli altri tiri provati nessun taglio nei due bracci.
- Limite: nei primi istanti del tiro comanda ancora la regia sotto e su gi55 il corpo resta tagliato per circa 0,35 s. Rientrare piu' in fretta peggiorava.
- Guardiano `corpo-tiro-2205`.

Scelte ed esiti invariati, nessun disegno in piu'.
