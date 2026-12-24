# Giro 2064 (PO-2291) — testi delle carriere che vanno male

Mandato del coordinatore 24/12 15:40: carriere in difficoltà (panchina lunga, retrocessione, infortunio grave, prestito,
rescissione), stesso metodo su carriere vere. Solo testi: effetti e probabilità invariati.

## Misurato
Tre carriere vere (sonda misura-racconti-1480): riserva in un club che vince il campionato con distorsione di 14 settimane,
club di metà classifica, prestito in Lega B nella seconda stagione. Ripetizioni trovate:
- fine stagione «Questa stagione i premi sono andati ad altri…» identico ogni anno;
- infortunio lungo: 3 frasi per 14 settimane di aggiornamenti.

## Corretto
- src/16: la frase dei premi andati ad altri ha 4 forme, scelte dalla stagione.
- src/03: `_LUNGO1481` da 3 a 7 frasi.
Rosso `__CPM_NO_G2064` (testo e frasi di prima). Guardiano: testi-2057 bracci D e statico sui premi.

## Non un difetto
«Contusione in partita! Stop: 1 settimana» e poi l'eroe in campo la settimana dopo: è la sonda che clicca il primo pulsante,
«Forza il rientro (62% ricaduta)» (handleForceReturn, src/18). Regola del gioco, non toccata.

## Voce nuova
Nessuna delle tre carriere è retrocessa: la retrocessione vera e la rescissione restano da misurare (2065-2066).

# Giro 2065 — la card della prossima gara con le due squadre in fondo

Carriera vera FC Brianzolo (OVR 52, fiducia 25): 16°-18° tutta la stagione, retrocessa in Lega B, prima in Lega B l'anno dopo.
Il diario racconta la retrocessione («Retrocessi in Lega B») e il patto con la curva mantenuto; nessuna contraddizione nei testi.
Unico difetto: con la tua squadra ultima e l'avversario penultimo la card diceva «⚠️ Avversario in zona retrocessione» (6 settimane
su 38). Ora, con tutte e due nelle ultime tre, dice «🆘 Scontro salvezza» (src/18, le due card). Rosso `__CPM_NO_G2065`.
Guardiano `npm run testi-2065` (classifica messa dal banco: A tutte e due in fondo, B solo l'avversario, rosso).

Carriera vera FC Salento (OVR 50, fiducia 30, 3 stagioni): sempre fra 10° e 12°, niente da correggere.

Voce nuova (numeri, non toccati): nella carriera retrocessa il morale sta fra 86 e 100 da metà stagione con 1 gol in 30 gare; la
sonda clicca sempre la prima risposta, che spesso dà morale. Da rimisurare con la sonda del morale (che chiude le finestre) prima
di dirlo ad Antonio.

# Giro 2097 (PO-2324) — panchina lunga e svincolato

Carriera vera Torino Athletic (OVR 48, fiducia 15, 2 stagioni) e carriera da svincolato (FC Salento, contratto scaduto dal banco).
- Il confronto bacheca col rivale diceva «Lui ha vinto più di te (1 trofei a 0)» e «Stessa bacheca, 1 trofei a testa»: ora «trofeo» col
  numero 1 (src/18). Rosso `__CPM_NO_G2097`. Braccio C di `testi-2065` (le righe eseguite in node coi conti 1-0, 0-1, 1-1).
- Lo svincolato: testi coerenti (club che gioca senza di te, Agente, «Fermati un anno»); dopo la firma «prima busta paga», «i tuoi in
  tribuna per la prima volta» e «Prima stagione da pro» vengono dalla carriera sintetica che parte a stagione 1, non dal gioco.

Voce nuova (regola, non toccata): la panchina lunga non succede. Una punta da 48 in un club da 95 gioca 32 gare su 34 con 0 gol fino alla
settimana 36, e la fiducia del mister sale da 15 a 100 in due stagioni (la sonda sceglie sempre la prima risposta). Minuti e convocazioni
non sono modellati (CLAUDE.md: «matchStatus/minutesPlayed» resta roadmap): da decidere con Antonio prima di toccare.
