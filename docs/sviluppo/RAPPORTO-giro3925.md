# Giro 3925 · PO-4152 — La parete davanti allo stadio (presentazione)

Coordinatore 30/12: recuperare le immagini al secondo dei tifosi veri (giro 3907), senza scendere di nitidezza e senza tornare ai tifosi dipinti.

**Causa misurata** (banco, 412x816, scena ferma, prove alternate). Nell'inquadratura vera la parete dello sponsor copre stadio e tifosi: della folla si vedono circa 500 punti su 336 mila, ma tutto veniva disegnato e poi coperto. L'ordine di three guarda il materiale, non la distanza.

**Correzione** (src/16, src/11; rosso `__CPM_NO_G3925`)
- `_ordine3925`: prima gli uomini, poi la parete, poi il resto.
- `_dietro3925`: uno spicchio di folla salta il fotogramma se ogni tifoso sta dietro la parete o fuori dal quadro. Il conto costa circa 0,1 ms.
- Nella serata con la parete gli spicchi sono 72 invece di 24 (`spicchi3925`). Partita, parata e pullman invariati.

**Misure**, stesso fotogramma: 172 → 135 ms col solo ordine e i primi spicchi; con tutto 185 → 153 e 178 → 137 ms (prove diverse, banco condiviso). Triangoli 126 → 99 mila, disegni 152 → 157. `presentazione-1758`: 15,7 fotogrammi al secondo contro 11,3 della base. Immagine identica punto per punto da sei punti di vista. Telefono vero non misurato.

**Provato e scartato.** Fermare nel vertice i tifosi fuori quadro: 4 ms su 160, non vale il rischio sui telefoni.

**Regola.** Chi aggiunge una parete piena davanti allo stadio la marca `userData.quinta3925` (2 = il telo che nasconde, 1 = si disegna presto). Il disegno della serata passa da `_disegna3925`.

**Guardiano** `npm run parete-3925` (un minuto; `:rosso` deve cadere su B).

**Controlli.** Verdi: parete-3925 (e il rosso cade), tifosi-3907, presentazione-1313, -1758, -3773, -225 ripiego, serata-314, serata-261, folla-499, design-system, mappa-unica.
- `presentazione-1758` riparato: la foto partiva a tempo fisso e sul banco carico cadeva sul velo d'attesa (succede anche sulla base). Ora aspetta che il velo si alzi. Soglie invariate.
- `presentazione-225` braccio verde ROSSO di misura: viso di Iván Olivares a 12,2 e 12,7 contro un limite di 12. La base senza questo giro sta a 12,0 e gli altri visi si muovono di 1-4 punti fra due corse nei due versi. Il disegno e' identico punto per punto: non e' di questo giro, ma e' al limite.
- Non girati: partita-vera, mappa intera, bracci rosso, rosso240 e 256 di presentazione-225 (oltre i dieci minuti).

**Azioni 3D della partita: misurato e lasciato.** Stesso metodo su tre azioni (14, 0, 50): ordinare dal vicino al lontano rende 5-15 ms su 80-150, con prove uguali che distano fino a 13 ms, e cambia da 40 a 940 punti dell'immagine (superfici alla stessa quota). Spostare in fondo solo terreno, prato o tribune: nessuna differenza chiara. In partita non c'e' una parete che copre lo stadio: non riprovare.

**Prova `memoria-2483`, parte B, riparata (solo la prova).** Con l'interfaccia «Il filo» il robot non arrivava mai a una misura: dopo 23 minuti nessuna partita. Tre cause: «Torna alla home» sta ora nella stessa schermata di «Gioca la partita» e veniva toccato prima; i tasti coperti da una finestra contavano come toccabili; la Home e il fischio si riconoscevano da scritte in maiuscolo che non ci sono piu'. Ora tre partite durano circa 10 minuti. Tetti e controlli invariati.

## 823 contro 822, seconda parte (30/12 pomeriggio, CPU x4, tre giri alternati)
- **Memoria** dopo la 1a, 2a, 3a partita: 822 159-165-174 MB, 823 152-167-175 MB. Pari, nessuna scena resta viva.
- **Partitella del ritiro**: apertura 18,8-32,9 s contro 24,4-27,9; una immagine 256-378 ms contro 264-316. Pari dentro il rumore.
- **Arrivo del ritiro**: una immagine 339-433 ms contro 256-310, tre giri su tre. Causa: l'inquadratura del giro 3819 e' piu' vicina (mister di quinta, giocatori grandi), voluta. Spegnendo il 3819 si torna a 298. Il lavoro del processore e' lo stesso (7 contro 6 ms): la differenza e' tutta nel colorare i punti dei corpi, che sul banco fa la grafica software. Su un telefono non e' misurato.
- **Provato e lasciato**: saltare pieghe, stemma e scritte della maglia dove non ci sono (meno di 10 ms su 260); ombre e corpi fuori quadro gia' non costano; corpi prima del resto, circa 20 ms su 245, stesso rischio di punti cambiati delle azioni di partita.
