# Rapporto giro 985 · PO-1098 · quando salta la cessione del senatore

Solo misura: **nessun file del gioco toccato** (src/, CARRIER-MANAGER-AV.html, GAME_VERSION, docs/governo intatti). Unica modifica: la sonda `tests/visual/misura-888.mjs` (giro 888) ora accetta `CPM_APRI=p`, la probabilità che il giocatore apra il riquadro in una settimana di W19-23 (deterministica per club/stagione/settimana; default 1 = comportamento di prima) e stampa in che settimana lo scontro risulta chiuso.

## Esito in una riga
La cessione **non salta per colpa del motore**: con un giocatore che apre il riquadro la vedo 4 volte su 4. Salta **solo se il giocatore non apre il riquadro in W19-23**: con «mai» è 0 su 4 (il riquadro era visibile tutte e 5 le settimane, nessuno l'ha aperto).

## Numeri (5 club × 5 stagioni per braccio, club dal 4° del pool, giro locale)
| Politica del giocatore in W19-23 | Scontro chiuso | Cessione fatta | Saltata |
|---|---|---|---|
| apre sempre (come giro 888) | 4 | 4 | 0 |
| apre ogni settimana con prob. 30% | 4 | 3 | 1 (il riquadro c'era per 5 settimane, non aperto) |
| non apre mai | 4 | 0 | 4 (riquadro visibile 5/5 settimane in tutti e 4) |

Insieme al giro 888 (14/14 con «apre sempre») fanno 18 stagioni con scontro chiuso: **tutte e 18 le cessioni passano quando il giocatore apre il riquadro; nessun salto causato da altre saghe, club cambiato o perdente fuori rosa.** In tutti i casi lo scontro risultava chiuso entro W18, quindi la finestra W19-23 è sempre raggiungibile.

## Cosa NON posso dire
- **Campione piccolo** (4 stagioni con scontro per braccio): il «1 su 4» del braccio 30% non è una frequenza, è un solo caso. A 30% a settimana, apertura in almeno una delle 5 settimane ≈ 83% (calcolo, non misura).
- Non so **quanto spesso un giocatore vero non apra la Home** in 5 settimane: non c'è telemetria. La politica «30%» e «mai» sono ipotesi della sonda, non comportamenti osservati.
- La saga vive **una volta per carriera** (stato `p.sagas[id]` mai azzerato, giro 888): se salta, non torna.

## Proposta (scelta di Antonio)
1. **Avviso in W22** (consigliata, piccola): se la cessione è visibile e non aperta, una notifica «🧳 Il senatore ha chiesto la cessione» in Home. Tocca solo la notifica, non il passaggio di settimana. Modello: **Sonnet** (testo + condizione, guardiano sulla sonda con `CPM_APRI=0` che deve passare da 0/4 a 4/4).
2. **Farla passare dal passaggio di settimana** (la cessione avviene da sola, senza scelta di saluto): tocca i tre percorsi settimana, area delicata. Modello: **Opus**, catena completa + guardiani carriera.
3. **Lasciare com'è**: se il riquadro visibile 5 settimane basta.

## Controlli
`node --check misura-888.mjs` ok; sonda girata 3 volte come sopra. Catena gate/guardiani **non girata**: nessun file del gioco cambiato.

Voce nuova: nessuna.

---
## Seconda parte: avviso in settimana 22 (scelta di Antonio 15/12 «Avviso in settimana 22», Sonnet)
**Cosa vede il giocatore:** a W22, se un senatore ha chiesto la cessione e il riquadro è ancora chiuso, compare un avviso: «🧳 <Nome> ha chiesto la cessione: apri il riquadro nella Home entro la prossima settimana, poi il mercato di gennaio chiude.» (foto: `/mnt/project-files/giri/giro985/avviso-verde-412.png`, 412×915). Non compare se il riquadro è già stato aperto, a W21/W23, o senza cessione.
**Come:** `avviso985(p)` in src/09 (funzione pura, nessun campo nuovo nel salvataggio, nessun bump di SAVE_VERSION) + un `useEffect` in CareerApp (src/18) su `[player.week, player.season]`: i tre percorsi della settimana cambiano `week`, quindi un solo punto li copre. Versione 7.999.342 (base main 9349531).
**Controlli:**
| Controllo | Esito |
|---|---|
| `npm run avviso-985` (estrae la vera funzione; 8 asserzioni) | verde; rosso `CPM_NO_G985=1` bocciato come deve |
| sonda foto `avviso-985-foto.mjs` (W21→W22, handler veri) | verde: accodato 1, mostrato 1; rosso: 0 e 0 |
| `save-compat` | 15 pass · 0 fail |
| `test:logic` · `cessione-878` · `saghe-986` | verdi |
| build-src / check-src | ricomposto dai frammenti |
| gate 14/14, partita-vera, catena completa, career-invariants | **non girati qui** (tocca solo un avviso a W22; lascio alla catena del treno) |
Limite: nel test il toast è comparso dopo gli altri avvisi della settimana (coda); non ho misurato dopo quanti secondi in una settimana carica.
Voce nuova: nessuna.
