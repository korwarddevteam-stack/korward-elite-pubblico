# Giro 1333 · PO-1560 — la scheda Nazionale ferma la pagina 1,2 s in una carriera lunga

Voce: apertura delle schermate pesanti in una carriera lunga (coordinatore 22/12, blocco 1330-1339).

## Misura (stagione 12, `fixtures/save-190-s12-ovr93.json`, processore x4, prima apertura di ogni scheda)
classifica 121 · calendario 63 · profilo 112 · club 100 · coppe 90 · agente 52 · ufficio 57 · **nazionale 1.149-1.250 ms**
(seconda apertura 0: cache).

## Causa (profilo CPU)
`ctListView` (src/18, lista del CT) chiede la rosa della Nazionale per prendere le tre punte rivali (nome e club).
`generateTeamRoster` di una Nazionale aggiunge i numeri di maglia: `maglie600 → _maglieBase600` risale stagione per stagione
fino alla 1, e ogni stagione convoca dai ~200 club → 1.011 ms su 1.149. La lista usa solo nome, ruolo e club.

## Correzione
La rosa per le punte si chiede senza numeri (`generateTeamRoster(nd,sn,true)`, l'opzione del giro 1236).
Rosso `__CPM_NO_G1333` = la rosa coi numeri come prima.

## Dopo
- apertura Nazionale: **1.149 → 180 ms** (guardiano: verde 166 ms, rosso 1.126 ms), testo della scheda identico nei due bracci.
- Le altre schede invariate (profilo 114 contro 96, rumore).

## Guardiano
`npm run nazionale-1333` (verde + `CPM_ROSSO1333=1` che deve uscire rosso: misurato 1.088 ms). Riga MAPPA `src/18-|src/10-`.
Verdi anche: convocazione-1236, test:logic 81/81, mappa-unica.
