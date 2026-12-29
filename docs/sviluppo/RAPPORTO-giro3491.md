# Giro 3491 · PO-3718 — Il discorso del presidente si prepara senza fermare la Home

Seguito del 3489 e del 3490 (Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D»).

- **Causa misurata** (profilo della pagina): gli otto corpi del discorso si vestivano tutti nello stesso compito, 1,4-1,6 s con la Home ferma.
- **Correzione** (src/16, `DiscorsoStage2588`): si vestono uno alla volta con `_pezzi1521`, come parata, ritiro e firma. Chi muove la scena li riceve quando ci sono tutti. Rosso `__CPM_NO_G3491`.
- **Misure** (banco, processore 2×): fermo più lungo della Home 1,5-1,8 s → 0,6-0,7 s con una pagina sola; 1,0 s con tre pagine insieme. Apertura al tocco invariata, 0,5 s. Telefono vero non misurato.
- **Guardiano** `npm run corpi-3491` (punto C di `pronta-3489`, verde e rosso; riga src/16 della MAPPA). In `pronta-3489` l'orologio della scena ora si legge nel fotogramma in cui la scena
  appare: prima lo leggeva la sonda dopo, e a computer carico usciva più alto del vero.
- Verdi: corpi-3491 (bracci rifatti uno alla volta dopo quella correzione), pronta-3489, presidente-2588, mappa-unica. Non girati: gate completo, partita-vera, catena.
