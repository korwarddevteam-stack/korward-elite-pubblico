# Giro 1738 · PO-1965 · Il tifo all'arrivo del pullman, e due riparazioni

**Arrivo del pullman.** Prima: due folle ferme senza una bandiera, e sui pali quattro cartelli rettangolari. Ora chi ospita ha bandiere e sciarpe coi suoi colori, i nostri venuti in trasferta coi nostri (in campo neutro metà e metà), un fumogeno per parte, e sui pali la stoffa vera. 33 bandiere, 47 sciarpe, 5 disegni per la stoffa e uno per il fumo.

**Riparazione 1 · la passata antisfarfallio del giro 1241.** Confrontava fra loro le stoffe a istanze (la cui geometria base sta nell'origine) e ne copiava il materiale: la copia perdeva lo shader, le bandiere sparivano e in mezzo alla strada compariva un riquadro. Ora salta le geometrie a istanze. Vale anche per serata e parata del giro 1737: **i due giri vanno insieme**.

**Riparazione 2 · il maxischermo.** `maxischermo-458` era rosso sul 1736 (stadio di provincia, finale, notte: 31 % del pannello coperto). Due cause: nel gioco i bandieroni della curva davanti al pannello (25 %, ora 0: lì solo aste che stanno sotto il suo bordo, le altre si spostano di lato); all'ingresso il fumo, che il testimone esclude di proposito ma cercava solo negli oggetti vecchi (ora riconosce anche quello del giro 1733).

**Guardiano** `npm run pullman-tifo-1738` (rosso `__CPM_NO_G1738`): trasferta e campo neutro, nessuna stoffa senza shader dopo la passata del giro 1241, fumogeni accesi; rosso visto.

**Non girati qui:** le sentinelle (le gira il treno).

**Foto:** project-files `giri/giro1730/pullman-384-prima-dopo.jpg`.
