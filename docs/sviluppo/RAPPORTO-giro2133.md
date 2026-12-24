# Giro 2133 · PO-2360 · scatto in profondita' e cross: la camera aspetta il cross

Voce nuova: nello scatto in profondita' con cross la camera resta sul tuo giocatore finche' il cross parte davvero.

**Misurato** (censimento a passo fisso, 384x758; gi148): lo stacco sull'area (giro 1281) partiva appena il pallone era a piu' di 5 u dall'eroe. Nella costruzione dell'azione ci passava gia' a meta' campo, circa 1 s prima del cross: per 3 s prato vuoto, eroe tagliato in basso e poi fuori.

**Correzione**: lo stacco vale solo da quando il volo del cross e' cominciato. Negli altri cross nulla cambia.

**Guardiano**: `npm run scatto-cross-2133` (verde + rosso `__CPM_NO_G2133`).

## Con lo stesso pezzo · 2134 · PO-2361 · gol del compagno su cross
Voce nuova: quando il compagno segna sul tuo cross, resta in quadro un po' piu' a lungo mentre la palla entra.

**Misurato** (gi46, gi100; pallone in rete, primi 30 fotogrammi): `cross-vicino-1808` era rosso a volte, anche col 2133 spento (compagno nel quadro 0,89 contro 0,90): chi segnava usciva di lato mentre il pallone entrava. Fotogrammi col marcatore intero: 11-17 prima, 12-19 ora; pallone nel quadro 30 su 30 in tutte le corse. Guadagno piccolo.

**Correzione**: anche a pallone in rete lo sguardo sta fra i due finche' sono vicini; se si allontanano troppo vince il pallone. Spento da `__CPM_NO_G2134`; lo controlla `cross-vicino-1808` (nessun braccio rosso suo).
