# Giro 3536 · PO-3763 — l'ultima notte di mercato si apre subito

Richiesta (Antonio, 28/12 10:57): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa misurata
Alle 23 la notte del mercato mostra il salotto 3D, che si montava solo in quel momento: 6,86 s dalla comparsa al salotto visibile (banco, processore 2 volte più lento, scheda grafica simulata).

## Correzione
- `src/18`: mentre la finestra della notte scorre dalle 18 alle 23 il salotto si monta di nascosto (`prepara3536`, chiave `mercato`); se la notte si chiude si butta (`butta3536`).
- `src/16`: `Mercato2805` prende la scena pronta con `ScenaPronta3441`. Chi prepara e chi apre usano lo stesso oggetto (`val3536`), così «Parto» e «Resto» arrivano alla scena.
- Rosso: `window.__CPM_NO_G3536`.

## Misura
Un'ora ogni 3 secondi: 0,23 s invece di 6,86. Il salotto è pronto in 6,5 s: chi scorre le ore più in fretta aspetta la parte che manca. Telefono vero non misurato.

## Prove
Verdi: pronta-3536 con la prova contraria (cade solo su A), mercato-2805, notte-867, pronta-3535, mappa-unica. Foto del salotto guardata: a posto.

## Non girati
Gate completo, partita-vera, mappa intera, memoria-2483 parte A.
