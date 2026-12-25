# Giro 2228 · PO-2455 — Nel ritiro ogni compagno ha il suo viso («migliora tutti i dettagli 3D»)

**Che cosa si vedeva.** Aprendo il ritiro, piu' compagni avevano lo stesso viso (e lo stesso aspetto da adulto severo), l'eroe compreso; dopo qualche secondo cambiavano faccia.

**Causa misurata** (banco, 384x758, prima apertura). La scena chiede 12 volti insieme e se ne prepara uno alla volta: circa 20-25 s in tutto. La scena resta coperta mentre aspetta (giro 1029), ma al massimo 10 s: alla scoperta 5-6 corpi su 12 avevano ancora la testa del pacchetto, uguale per tutti.

**Correzione** (`src/18`): quando si apre la scheda che porta al ritiro, i volti di squadra, eroe e mister si mettono in fila (`preparaTeste502`, la stessa preparazione anticipata del prepartita). I nomi li da' una funzione sola (`nomiRitiro2228`), la stessa della scena. Nessun volto cambia.

| alla scoperta della scena | prima | dopo |
|---|---|---|
| corpi col viso di riserva (scheda letta 6 s) | 5 su 12 | 0 su 12 |

Limite: chi preme «Parti per il ritiro» subito guadagna solo i secondi passati sulla scheda. I tempi sul telefono non sono misurati.

**Fluidita' della scheda** (9 s, due giri per braccio): 540 fotogrammi contro 541, mediana 16,7 ms in entrambi, un fotogramma da 33 ms contro 17, nessun compito lungo.

**Guardiano** `npm run volti-ritiro-2228`, rosso `__CPM_NO_G2228`.
**Prove verdi:** volti-ritiro-2228, ritiro-489, ritiro-1905, home-opening, teste-502, mappa-unica. **Non girati:** gate, partita-vera, sentinelle, career-critical.

La foto «prima» e' presa nel momento in cui la scena si scopre.
