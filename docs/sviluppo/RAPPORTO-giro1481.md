# Giro 1481 · PO-1710/1711 — l'infortunio lungo e la Nazionale raccontati per quello che sono

Seguito del 1480 (racconti di più stagioni contro i fatti). Sonda `misura-racconti-1480.mjs` con l'opzione nuova `INFORT="s:w:settimane"`
(infortunio grave provocato a quella settimana). Tre carriere: centravanti Lega A con 14 settimane di stop alla W.10 della stagione 2;
centravanti forte in Nazionale (OVR 78) con 12 settimane alla W.30 della stagione 1; carriera in difficoltà in Lega B con 10 settimane
alla W.3 della stagione 2. In più il «momento di carriera» ora è dichiarato finestra (`role="dialog"`): la sonda non lo vedeva e lo
lasciava aperto per settimane («Domani parti titolare nel big match» dalla W.10 alla W.24) — difetto della sonda, non del gioco; il ruolo
serve anche ai lettori di schermo.

## Trovato e corretto
1. **La riabilitazione raccontava un infortunio breve** (PO-1710). `INJURY_REHAB` è scritto per settimane mancanti di un infortunio
   corto: il primo passo di ogni tipo è la diagnosi. Su 14 settimane di distorsione, all'undicesima di stop: «🩻 Risonanza magnetica…
   Inizia il protocollo RICE… 'Tre settimane e sei a posto'»; nelle prime dieci «Ancora qualche giorno di stop». Ora `rehab1481` (src/03):
   prima settimana = diagnosi con la durata vera («distorsione, 14 settimane di stop»), in mezzo «mancano N settimane» (tre testi a
   rotazione), il primo passo della scaletta diventa «il peggio è alle spalle. Ora 3 settimane per tornare in gruppo»; gli infortuni brevi
   restano come prima.
2. **Infortunato, il CT ti convocava lo stesso per la Coppa delle Nazioni** (PO-1711). Le soste lo saltavano già (`!player.injured`),
   la Coppa delle Nazioni d'estate no: alla W.39, ancora fermo, 3 gare simulate coi suoi gol/assist/voto e la zona mista «Oggi l'assist
   l'hai fatto tu» e «Finale persa con la Nazionale». Ora niente convocazione finché è infortunato (se guarisce entro la W.39 lo chiama),
   con una riga nel registro e un avviso, una volta sola (`nc1481`, campo additivo, nessun bump SAVE).

## Controllato e a posto
- Durante l'infortunio: tabellone «N sett. rimanenti», «Forza il rientro (x% ricaduta)», qualificazioni «(senza di te)», nessun post o
  notizia che lo dia in campo; mercato e procuratore normali. Dopo il rientro nessuna frase sull'infortunio fuori tempo.

## Guardiano
`npm run testi-1481` (pagina vera, verde + rosso `window.__CPM_NO_G1481`): A testi di `rehab1481` su 14 settimane e su 3, B
`natTournamentPatch` vero alla W.38 della stagione della Coppa delle Nazioni, infortunato e sano. Verde, e il rosso vede le due famiglie.
Rigirati: career-critical, cammino-440, testi-1480, mondiale-706, nazionale-155, test:logic, save-compat.

## Voce nuova
- Europeo/Mondiale simulati (`simulateEuroMondialeMatch`) e Coppa delle Nazioni già in corso danno gol/assist/voto all'eroe anche se si
  infortuna DURANTE il torneo (come la Coppa delle Nazioni prima di questo giro). Da misurare: quanto spesso succede in fase finale.
