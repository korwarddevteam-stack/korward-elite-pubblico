# Giri 2077-2078 / PO-2304-2305: un messaggio alla volta sul campo

Mandato del coordinatore (24/12 14:50): giocare una partita intera a 360 px e guardare tutto insieme; un messaggio alla volta, col piu' importante davanti.

## Misura (partita intera, save-190, seme 7, 246 istantanee)
- 53 istantanee con due o piu' messaggi passeggeri insieme.
- Gol dell'eroe: grafica GOOOL + pillola «Si riparte dal centro» sopra il pannello + riga di cronaca, tre messaggi sullo stesso fatto.
- Scheda del mister aperta con il cartello del recupero o una linguetta sotto il velo.
- Intervallo: grafica «Fine primo tempo» con una riga di cronaca accanto.
- La riga di cronaca del gol scriveva il risultato dalla parte dell'eroe («2-0» con la barra a «0-2» in trasferta).

## Correzioni
- 2077 (src/15): `_big2077` = grafica del gol, intervallo, scheda del mister. Finche' c'e', pillola d'esito, riga di cronaca, linguetta (Sovra1987) e cartello del recupero aspettano. Testimone `window.__CPM_BIG2077`, rosso `__CPM_NO_G2077`.
- 2078 (src/15): la riga «X segna! a-b.» e quella della partita simulata scrivono casa prima, come tabellino e fischio finale. Rosso `__CPM_NO_G2078`.
  Nota: nel secondo tempo la barra si specchia (squadre che cambiano campo, giro 893), quindi li' l'ordine della barra e quello della cronaca differiscono; la cronaca segue il tabellino.

## Guardiani
- `npm run messaggi-2077`: verde 258 istantanee, 39 con un messaggio grande, 0 con un piccolo insieme; rosso 16.
- `npm run cronaca-2078`: verde «0-2» sotto barra «0–2»; rosso «2-0».
- Verdi anche: griglia-mobile, design-system, test:logic, save-compat, career-critical, mappa-unica, hud-voci, gol-1989, sovra-1987, recupero-2009.
- Non girati: gate completo, partita-vera.

## Restano (non toccati, nessuna cosa sempre visibile tolta)
- Esito ripetuto in pillola e pannello d'esito («CHE PECCATO» due volte).
- Riga di cronaca insieme a coro e linguette nel gioco fluido (13-18 istantanee): sono due messaggi piccoli, lasciati.
