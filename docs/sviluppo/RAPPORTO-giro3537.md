# Giro 3537 · PO-3764 — la consegna della fascia di capitano si apre subito

Richiesta (Antonio, 28/12 10:57): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa misurata
La card «Nuovo capitano» aspetta nella Home, ma lo spogliatoio della consegna si montava solo dopo il tocco: 13,0 s (banco, processore 2 volte più lento, scheda grafica simulata).

## Correzione
- `src/18`: finché la card aspetta, lo spogliatoio si monta di nascosto (chiave `fascia`). È l'ultimo della fila: se nella stessa settimana si prepara la riunione tecnica, la conferenza o la serata dei premi, lascia il posto a loro e la fascia si apre come prima.
- `src/16`: `dati3537`, `stage3537`, `firma3537`, `prepara3537`. Chi prepara e chi apre danno gli stessi dati. `Spogliatoio854` non è toccato.
- Rosso: `window.__CPM_NO_G3537`.

## Misura
0,3-0,8 s invece di 12-13. Lo spogliatoio è pronto dopo 20,4 s di Home: chi tocca prima aspetta la parte che manca. Telefono vero non misurato.

## Prove
Verdi: pronta-3537 con la prova contraria (cade solo su A), fascia-434, pronta-3504, pronta-3505, pronta-3536, mappa-unica. Foto della Home e della scena guardate: a posto.
`fascia-434` era rosso anche senza questo giro (provato sul 3536 da solo): un evento della settimana («Il Dopo-Carriera», «L'Ultimo Ballo») può aprirsi sopra la card e il tocco del controllo non arriva. Ora il controllo chiude la finestra prima di toccare.
Con tre prove insieme sul banco la preparazione non finiva in 25 s: il controllo dà 40 s di Home.

## Non girati
Gate completo, partita-vera, mappa intera, memoria-2483 parte A.
