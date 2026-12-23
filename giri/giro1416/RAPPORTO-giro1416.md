# Giro 1416 · PO-1643 — i corpi di riserva: quando si vedono, e il conto nel riepilogo «📊 Misura»

**Voce (Antonio 22/12 23:24, dal coordinatore):** «Eroe passeggia sul posto senza senso in alcune scene 3d come scambio maglia e
festeggiamenti». Il giro 1345 ha spiegato il passo sul posto: compariva solo col corpo «regular», quello di riserva. Da capire in quali
casi il gioco ci finisce, e contarlo sul telefono.

## Misura sul banco (percorso vero, attesa dei corpi del giro 196 accesa: `__CPM_T196ON`, testimone per fotogramma `__CPM_T196W`)
| caso | esito |
|---|---|
| rete lenta 2 Mbit/s a banda condivisa, CPU x2, telefono vuoto (tpose-196, `CPM_KBS=250`) | attesa «Si entra in campo» 78 s, poi ingresso 180 fotogrammi e highlight 108: **0** con corpi di riserva |
| fine partita forzata, cerimonia e scambio di maglia, CPU x4 | 616 fotogrammi, **0** corpi di riserva (la cerimonia resta nella stessa vista: non si rimonta) |
| contesto grafico perso e ripristinato a metà partita (WEBGL_lose_context), poi fine partita | la vista si rimonta (glbTry), 1143 fotogrammi, **0** corpi di riserva |
| corpi completi rifiutati dal banco (come un telefono su cui non arrivano) | nel gioco vero: avviso «Riprova / Simula» (giro 209), non si gioca coi corpi di riserva. Sul banco (attesa spenta) la partita gira con corpi di riserva e figure semplici |

Strade che nel codice mostrano ancora corpi non completi: la partenza dopo 20 s di «ultimi ritocchi» con i modelli all'85-95% (giro 1200,
motivo `corpi`: un corpo visibile non CGTrader) e il banco senza attesa. Le scene fuori partita (spogliatoio, firma, autografi, ritiro…)
se il corpo completo non arriva non mostrano corpi (il `then` esce), non mostrano quello di riserva.

**Modelli sul telefono:** il service worker tiene i file in una cache chiamata con la versione (`korward-<versione>`) e all'attivazione
di una versione nuova cancella le altre: dopo ogni aggiornamento (tre al giorno) i modelli escono dalla sua cache. Resta la cache del
browser, ma il sito la dichiara `max-age=0, must-revalidate`: con la rete ogni file si ricontrolla (risposta breve), senza rete non vale.
Questo è il pezzo successivo (cache dei modelli che sopravvive alle versioni).

## Cosa cambia
- **src/12 `_ris1416`**: una volta al secondo, sui fotogrammi disegnati di una scena 3D della partita (non nel gioco fluido, che è 2D),
  conta i corpi visibili non CGTrader (`_conta196`, quello dell'attesa 196) e somma i secondi per motivo (modelli in arrivo, caricamento
  fallito, pronti ma non ancora montati), per circostanza (partenza dopo 20 s, contesto grafico ripristinato), per fase e per chi.
  Evento `riserva1416` nel registro a ogni nuova volta. `window.__CPM_RIS1416`.
- **src/15**: la partenza dopo 20 s del giro 1200 lascia il segno `__CPM_VIA1200` (conto delle volte).
- **src/19 riepilogo «📊 Misura»**: righe nuove «corpi di riserva a schermo: N volte, S s · perché · dove · chi» (o «mai»),
  «modelli 3D: N dal telefono, M dalla rete (MB) · file oltre 10 s» (PerformanceObserver sui .glb/.webp: un file arrivato con meno del
  5% dei byte è dal telefono), «partita partita dopo 20 s di attesa…», «contesto grafico perso…».
  Disegno e movimenti: niente di cambiato.

## Guardiano
`npm run riserva-1416`: braccio A (corpi completi rifiutati, misura accesa, fine partita forzata, 25 s di cerimonia e maglia): conto
≥ 1 volta e ≥ 5 s con motivo «caricamento fallito» e riga nel riepilogo — misurato 1 volta, 23 s; braccio B (corpi completi): «mai» e
modelli contati (51 dalla rete). Rosso `CPM_ROSSO1416=1` (`__CPM_NO_G1416` nel braccio A): niente conto, niente riga → rosso, verificato.

**Altri controlli:** misura-1250 e misura-1075 verdi (verde e rosso), test:logic verde, mappa-unica verde (righe src/12, src/15, src/19).

**Per Antonio:** con «📊 Misura» acceso nelle Opzioni, dopo qualche partita il riepilogo dice se e perché ha visto corpi di riserva.
