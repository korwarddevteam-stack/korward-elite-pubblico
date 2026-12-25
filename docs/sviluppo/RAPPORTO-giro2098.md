# Giro 2098 (PO-2325) — convocazioni dalla forza

Scelta di Antonio 24/12 17:50 Roma, scheda «Una riserva debole in un grande club deve giocare meno partite?» → «Sì, convocazioni dalla forza».

## Causa misurata
`calcCoachDecision` (src/08) confronta OVR e prestigio del club, ma il malus si fermava a -12 da 17 punti sotto in giù: una punta da 48,
una da 60 e una da 70 in un club da 95 avevano le stesse percentuali (sonda `misura-convocazioni-2098.mjs`). La tribuna nasceva solo con
fiducia sotto 12. E la Simula senza il prompt aperto (Home, «Vai al prossimo momento», banco) faceva giocare sempre in campionato.
Carriera vera Torino Athletic, punta da 48, fiducia 15: 33 presenze su 34 nella prima stagione.

## Correzione
- Fino a 15 punti sotto la rosa resta tutto com'era (le quattro fasi di difficolta-156 stanno tutte lì). Oltre, 1,2 punti di punteggio
  a punto di distanza, fino a -45.
- Tribuna: almeno 15 punti sotto e punteggio sotto 35, probabilità da 0 a 0,8, estratta da un hash di stagione/settimana/nome (stessa
  gara, stessa scelta nel prompt, nella Simula e nel banco).
- La Simula in campionato senza prompt usa la stessa scelta: in tribuna niente presenza, voce «non convocato» (come il prompt, PO-222).
Rosso `__CPM_NO_G2098`.

## Misure (fiducia 60, riserva, 114 settimane)
| profilo | prima tit/panc/trib | dopo |
|---|---|---|
| 48 in club 95 | 46/54/0 | 2/40/58 |
| 60 in club 95 | 46/54/0 | 4/66/30 |
| 70 in club 95 | 46/54/0 | 25/75/0 |
| 80 in club 95 | 47/53/0 | invariato |
Carriera vera punta da 48 al Torino Athletic: presenze prima stagione 33 → 10; seconda stagione 37 perché la fiducia arriva a 100 (la sonda
sceglie sempre la prima risposta). Punta da 70: 33 presenze e 12 gol, titolare dalla metà della prima stagione.

## Controlli
convocazioni-2098 (nuovo, verde e rosso), convocazione-190 (caso «panchina» riallineato: OVR 55 in club 88 ora va spesso in tribuna, il
caso usa una riserva da 72), neutro-287, squalifica-222, career-critical, test:logic, save-compat verdi. difficolta-156: 19/20, fuori
declino.tit 77,7 (bersaglio 67): rosso già dichiarato in ROSSI-DICHIARATI, e il declino (OVR 82 in club da 78) non tocca la regola nuova.

## Voce nuova
La fiducia del mister sale da 15 a 100 in due stagioni anche con 1 gol: con la fiducia piena la riserva da 48 torna a giocare. Da misurare
con risposte miste prima di proporre qualcosa.

## Giro 2099 — la fiducia del mister ha un tetto dai risultati (scelta di Antonio 24/12 19:58 UTC, scheda «Le parole col mister devono poter portare la fiducia a 100 senza risultati?» → «No, tetto dai risultati»)

**Misura (sonda misura-racconti-1480, `SCELTA=mista`, risposte a rotazione):** in due stagioni la fiducia saliva di +85 dalle risposte alle finestre e scendeva di 6 dalle partite. Una punta da 48 al Torino Athletic andava da 30 a 100 con 0 gol, e tornava titolare: la regola del giro 2098 (convocazioni dalla forza) contava solo il primo anno.

**Correzione:** `tettoFid2099` e `frenoFid2099` (src/17), applicati da CareerApp a ogni cambio di settimana, stagione o fiducia, e una volta al montaggio, perché la migrazione del caricamento cancellava il riferimento.
- **Tetto:** 55 senza voti. Altrimenti 55 + (media voto − 6,3) × 30 + gol × 5 sulle ultime 6 gare con voto, fra 55 e 100.
- **Freno:** un aumento oltre il tetto si ferma al tetto, oppure al valore di prima se era già più alto. Un calo passa sempre.
- **Sopra il tetto:** la fiducia scende di 1 a settimana.
- **Primavera:** esclusa.

**Dopo (stesse carriere):**
- **Riserva da 48:** fiducia intorno a 60 con 0 gol. Nella seconda stagione 8 gare di campionato, 4 di coppa, 5 volte in tribuna.
- **Giovane di 19 anni:** sale a 74-80 coi gol e cambia club, quindi non resta bloccato.
- **Titolare da 80:** fiducia fra 84 e 99.

**Guardiano:** `npm run fiducia-2099` (tetti, freno, Primavera, pagina vera; rosso `__CPM_NO_G2099`).

**Controlli verdi:** compito-965, esonero-1014, patto-227, simula-215, ufficio-862, convocazioni-2098, test:logic, save-compat, career-critical.
