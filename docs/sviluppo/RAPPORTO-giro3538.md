# Giro 3538 · PO-3765 — una scena preparata che finisce da sola si chiude davvero (difetto online)

Trovato lavorando alla richiesta di Antonio del 28/12 sul caricamento delle scene 3D.

## Difetto
Dal giro 3437 le scene della settimana si montano di nascosto e poi passano davanti; dal 3503 anche il ritorno dall'infortunio e l'ultima in casa. Se la scena finisce da sola, senza toccare «Salta»:
- staff, investimento, vita, impegni, infermeria: la scena sparisce, ma per il gioco resta aperta e quelle dopo non arrivano più, fino a quando si ricarica;
- ritorno dall'infortunio e ultima in casa: la scena resta lì e la partita non parte.

## Causa
Il timer di fine scena nasce al montaggio e teneva la chiusura della copia nascosta. Quella vera arriva quando la scena passa davanti, ma il timer non la leggeva. «Salta» funzionava perché legge sempre l'ultima: per questo i controlli, che toccano tutti «Salta», non lo vedevano.

## Correzione
`src/16`: `Velo2569`, `ImpegnoScena863`, `InfermeriaScena1018` leggono la chiusura del momento (`_fine3538`). Spogliatoio, autografi e viaggio la leggevano già così. Rosso `window.__CPM_NO_G3538`.

Regola per chi prepara una scena di nascosto: un timer o un ascoltatore armato al montaggio non deve usare direttamente le funzioni ricevute, ma un riferimento aggiornato a ogni disegno.

## Prove
- `fine-3538` (nuovo): staff, impegno e infermeria finiscono da sole e la scena dopo si apre, 3 su 3. Rosso: 0 su 3.
- `pronta-3503`, caso ritorno, ora aspetta la fine da sola: con la correzione si passa all'ingresso in campo; senza (`CPM_NO3538=1`) la partita non parte entro il minuto di attesa.
- `mappa-unica` verde.

## Non girati
Gate completo, partita-vera, mappa intera, memoria-2483 parte A, pronta-3437 intera, il caso «ultima in casa» fino alla fine da sola (stessa funzione del ritorno).
