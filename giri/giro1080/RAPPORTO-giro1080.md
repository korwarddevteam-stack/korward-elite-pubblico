# Giro 1080 · PO-1310 (numeri provvisori) — il post per i seguaci si trova

**Richiesta di Antonio (19/12 10:45, foto Home 7.999.441):** avviso «Partita importante: nel Profilo puoi scrivere
un post per i tuoi seguaci» → «Si verifica, non credo ci sia».

## Causa misurata
Il post c'era (giro 853, `SocialProfilo853` in src/17), ma solo in fondo a **Carriera › Profilo**, sotto i grafici dei
gol: dalla Home non c'era nessun accesso e l'avviso non diceva come arrivarci.

## Correzione
- La Home mostra il riquadro del post da scrivere subito sotto la «Prossima partita» (`post-home1310`), con i quattro
  tasti (Umile, Carico, Polemico, Non pubblico niente). Stesso componente e stessa `pubblica853` del Profilo
  (prop `soloPost`): un'unica implementazione. Nel Profilo resta com'era.
- L'avviso ora dice: «scrivi un post per i tuoi seguaci, lo trovi qui nella Home sotto la Prossima partita».
- Rosso: `window.__CPM_NO_G1310` (niente riquadro in Home, avviso vecchio).

## Misura (412x915)
- Guardiano nuovo `npm run post-home-1310`: verde (riquadro a y=647, 4 tasti, avviso che nomina la Home, «Umile» dalla
  Home pubblica e il riquadro sparisce; nessun riquadro senza post aperto) · rosso atteso con `__CPM_NO_G1310`.
- `seguaci-853` verde · `test:logic` 51/51 · `design-system` verde · `griglia-mobile` uscita 0 (14 schermate x 5 larghezze).
- Non girati qui: `career-critical`, `save-compat` (nessun campo salvato nuovo, nessuna logica di carriera toccata).
- Foto: `giri/giro1080/post-home-412.png`.

## Note
- Nella stessa foto la card «Vai al prossimo momento» dice ancora «stop alla partita chiave»: è la voce PO-1316
  (allineare a «solo partite decisive»), la faccio come voce a sé.
- Guardiano aggiunto nella riga della MAPPA di src/18.
