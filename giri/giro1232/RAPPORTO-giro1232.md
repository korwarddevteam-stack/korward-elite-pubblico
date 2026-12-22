# Giro 1232 · PO-1459 · testo di sistema grande (130%) a 360 px

**Esito: tre difetti veri corretti** (punto 2 del piano di stabilità: schermate come sul telefono di Antonio).

## Misura (testo-grande-400, larghezze 360 e 412, scale 100/130/200%)
Prima, a 360 px col carattere di SISTEMA al 130% (Chrome Android / WebView, non la scelta «testo grande» del gioco):
- Carriera, striscia sopra la navigazione: «☕ Sostieni il prog…» tagliato (a 200% anche «💡 Idee e feed…»).
- Fine partita, testata del tabellino: «SELEZIONE GRA…» e «POLISPORTIVA C…» tagliati coi puntini.
- La Carriera a 360 px usciva «non giudicata»: il primo testo della pagina era un avviso che sparisce da solo (toast23),
  e lo strumento lo usava come campione della scala.

## Cause e correzioni
- Le due voci della striscia andavano a capo solo con la scelta «testo grande» del gioco (`testoGrande234`), mai col
  carattere di sistema. Ora vanno a capo sempre (`_g1232s`, src/18): a 100% entrano su una riga e nulla cambia.
- I nomi del tabellino erano span con ellissi: ora passano dalla scala dei nomi (`NomeSquadra182`: intero → corto →
  sigla, regola del giro 296), src/15.
- Strumento: il campione della scala e' il primo testo presente in tutte e due le misure fra i primi dodici.

## Dopo
360/412 x 100/130/200 su Carriera e Fine partita: **verde**, 4 difetti guariti e tolti da `testo-grande-400-noti.json`
(tolto anche «Stadio Salernum», gia' guarito). Restano noti solo i nomi grandi del riepilogo a **200%**.
Catena grafica: griglia-mobile verde (14 schermate x 5 larghezze), design-system verde, test:logic, save-compat 15/15,
career-critical verdi.

## Guardiano
`npm run testo-1232`: verde a 360 su Carriera e Fine partita, poi `CPM_ROSSO400=1232` (`__CPM_NO_G1232`, come prima)
deve uscire rosso — misurato: 4 difetti nuovi (Sostieni, Idee, i due nomi). Righe MAPPA src/18 e src/15.
