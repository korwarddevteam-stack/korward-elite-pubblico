# Giro 1738 · PO-1965 · Il tifo all'arrivo del pullman, e due riparazioni

**Arrivo del pullman.** Prima: due folle ferme senza una bandiera, e sui pali quattro cartelli rettangolari. Ora chi ospita ha bandiere e sciarpe coi suoi colori, i nostri venuti in trasferta coi nostri (in campo neutro metà e metà), un fumogeno per parte, e sui pali la stoffa vera. 33 bandiere, 47 sciarpe, 5 disegni per la stoffa e uno per il fumo.

**Riparazione 1 · la passata antisfarfallio del giro 1241.** Confrontava fra loro le stoffe a istanze (la cui geometria base sta nell'origine) e ne copiava il materiale: la copia perdeva lo shader, le bandiere sparivano e in mezzo alla strada compariva un riquadro. Ora salta le geometrie a istanze. Vale anche per serata e parata del giro 1737: **i due giri vanno insieme**.

**Riparazione 2 · il maxischermo.** `maxischermo-458` era rosso sul 1736 (stadio di provincia, finale, notte: 31 % del pannello coperto). Due cause: nel gioco i bandieroni della curva davanti al pannello (25 %, ora 0: lì solo aste che stanno sotto il suo bordo, le altre si spostano di lato); all'ingresso il fumo, che il testimone esclude di proposito ma cercava solo negli oggetti vecchi (ora riconosce anche quello del giro 1733).

**Guardiano** `npm run pullman-tifo-1738` (rosso `__CPM_NO_G1738`): trasferta e campo neutro, nessuna stoffa senza shader dopo la passata del giro 1241, fumogeni accesi; rosso visto.

**Non girati qui:** le sentinelle (le gira il treno).

**Foto:** project-files `giri/giro1730/pullman-384-prima-dopo.jpg`.

## Controlli rifatti sul codice finale (24/12)

- `ingresso-206` era rosso: «fumogeni 10 (dose 1..8)» in big match, derby, coppe europee e Nazionale. A schermo i fumogeni accesi erano 5
  (fuori dalle finali fuma solo la curva di casa); il testimone `G.nF` contava anche quelli spenti degli ospiti. Ora conta solo quelli accesi
  (`nc` = fonti di casa). Rifatti big, finale e i due bracci rossi: verde (big 5, finale 10 su un massimo di 16). Soglie non toccate.
- Verdi su a8605927: maxischermo-458 intero, tunnel-485, pullman-1315, pullman-1401, tifo-1730, derby-1736, memoria-938 (347 MB alla terza partita,
  limite 400). `fumo-1733` verde dopo la correzione. Derby, europea e Nazionale non rifatti dopo la correzione (stesso ramo del big).
- `parata-843` e' rosso anche prima di questi giri. Sentinelle lasciate al treno.
- Memoria, confronto con la base 2e7f9863 (una misura per braccio): alla prima partita 257 MB contro 272, alla seconda 472 contro 477, alla terza
  347 contro 331. Le differenze vanno nei due versi (da -15 a +16 MB): nessun aumento chiaro, sotto il limite di 400. Oggetti e texture uguali.
