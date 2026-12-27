# Giro 3141 · PO-3368 — i gesti dei corpi non si portano dietro la memoria finché non partono

Primo candidato del giro 3140 (crescita di memoria-938), su indicazione del coordinatore del 27/12 05:07.

## Causa misurata

Sonda del giro: `memoria-275.mjs` con un contatore su `AnimationMixer.clipAction` e su `play` (le azioni create, quelle
vive, quelle partite). All'avvio della 1ª partita, 7.999.754 più il ramo:

- 8.328 `AnimationAction` vive su 69 corpi (circa 120 per corpo: ogni gesto e le sue varianti specchiate);
- 225 piste per azione, quindi 1.573.443 interpolatori;
- a fine partita le azioni partite almeno una volta sono 424 (il 5%), con 94.176 interpolatori.

Nell'istantanea del giro 3140 gli interpolatori (tre classi) e i loro array pesano circa 60-80 MB sulla 754: three.js li crea
nel costruttore dell'azione, per ogni pista, anche se il gesto non verrà mai suonato.

## Correzione (src/12, «GESTI PIGRI»)

Subito dopo la creazione di un'azione nuova, l'azione lascia andare i suoi interpolatori: piste, legami col mixer
(`_propertyBindings`) e impostazioni (`_interpolantSettings`) restano. La prima volta che il mixer la attiva
(`_activateAction`: ci passano `play`, `fadeIn`, `crossFadeTo/From`) o la rilega (`_bindAction`), gli interpolatori si rifanno
dalle piste, con gli stessi passi del costruttore di three.js (r128) e lo stesso buffer di uscita che ci mette `_bindAction`.
Sono gli stessi oggetti di prima, quindi le pose sono le stesse. I due posti del gioco che ritoccano la pista del bacino dopo
la creazione (giri 381 e 682) restano giusti: se l'azione è pigra non trovano l'interpolatore, e quello rifatto legge la pista
già ritoccata.

Interruttori:
- rosso `__CPM_NO_G3141`: interpolatori subito, come prima;
- `__CPM_ROTTO3141`, solo collaudo: interpolatori rifatti che scrivono in un buffer loro invece che nel mixer, per provare che
  il guardiano vede le pose.

Il disegno e i movimenti dei corpi non cambiano.

## Misure

| | verde | rosso `__CPM_NO_G3141` |
|---|---|---|
| sonda, heap dopo GC all'avvio della 1ª partita | 240 MB | 348 MB |
| sonda, avvio della 2ª partita (agganci di sonda ancora attivi) | 377 MB | 578 MB |
| sonda, interpolatori all'avvio della 1ª | 65.475 | 1.573.443 |
| gesti-3141, interpolatori sui 23 corpi della partita (2 pagine per braccio) | 8.970 | 211.965 |
| gesti-3141, heap dopo GC con la scena della partita pronta | 197-207 MB | 219-253 MB |
| memoria-938 (disco volti acceso), 3ª partita | **288 MB** | 415 MB sulla 754 (giro 3091) |

memoria-938 torna sotto il valore del 12/12 (322 MB). Il suo tetto torna da 470 a 400 MB, il valore di prima del giro 3091:
288 lascia 112 MB di margine, e 470 era stato alzato solo per questo peso.

Pose: `gesti-3141` suona da soli, a peso 1, in tre istanti, i 216 gesti di 4 corpi di movimento e dei portieri (comprese le
varianti specchiate e i gesti difensivi). L'impronta di posizione e rotazione di ogni osso è la stessa in tutte le pagine
dei due bracci (`9049381e`). Il braccio rotto dà un'impronta diversa (`b579f21e`), quindi la prova vede le pose.

Nella partita il costo si sposta: 225 interpolatori creati la prima volta che un gesto parte, circa 400 volte in una partita.
Non ho misurato un fotogramma più lento: non giudicato. Non confermato sul telefono.

## Guardiano

`npm run gesti-3141` (riga src/12-13 della MAPPA e riga propria del file). Usa la stessa partita del giro 2167 (corpi della
scena nascosta pronti). Giudica:
- A) interpolatori del verde sotto il 20% del rosso;
- B) le pose identiche fra le pagine dei due bracci;
- C) il braccio rotto con le pose diverse.
Circa 6 minuti.

## Rituale

Elenco dei passi:
- `mappa-unica` verde;
- `memoria-938` verde a 288 MB, misurato col tetto 470 prima di riportarlo a 400;
- catena `node ci-runner.mjs giro gesti-3141`: 18/18 verdi (gesti-3141 + 17 sentinelle), sul build di questo commit.

⚠️ Durante la sonda il clone è stato ricostruito con il braccio rosso ancora acceso. I suoi numeri dell'avvio della 1ª e della 2ª
partita erano già scritti, il resto non l'ho usato.

Sonda: un contatore su `clipAction` e `play` in una copia di `memoria-275.mjs`, cancellata a fine giro; il conto degli interpolatori lo rifà `gesti-3141`.
