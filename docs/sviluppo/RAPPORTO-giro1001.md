# Rapporto giro 1001 — PO-1200 «nel tuffo sul tiro del compagno il portiere esce dalla linea di 2-3 u»

Ramo `claude/project-thread-nbvymy`, base 7.999.353 (repo pubblico). GAME_VERSION non toccata.

## Causa misurata

Sonda `misura-710.mjs` con le parate del compagno PROVOCATE (`CPM_PARATA=1`), corpi accesi, schermo 412×915, semi 1234 e 99, e un
testimone nuovo `__CPM_W1200` (solo sonde, `CPM_W1200=1`) sul fotogramma DISEGNATO: punto logico, radice, bacino e busto del portiere
avversario per tutto il gesto, bacino nel quadro e peso dello stringere del giro 996.

- Il punto logico del portiere NON si muove in x durante il tuffo (44,5-45,0, cioè 3,6-4,1 u davanti alla linea 48,6: è il portiere
  che stringe l'angolo prima del tiro, non tocca il tuffo).
- Il **bacino del corpo disegnato** invece avanza verso il campo di **2,5-3,9 u in 5 tuffi su 7** (3,13 · 3,91 · 3,36 · 2,46 + 0,16 · 0,36 · 0,94)
  e si stacca di lato dal punto logico di 2,0-4,1 u.
- Perché: la correzione del giro 410 (la clip non sposta il portiere) toglieva lo spostamento del bacino dalla radice **solo in z**, e col
  portiere girato verso il pallone parte del volo laterale della clip finisce in x. E soprattutto il blocco 96a **D5** (corpi che non si
  compenetrano) negli highlight riparte dal **punto logico** e rimetteva la radice lì a ogni fotogramma: misurato radice = punto logico
  su tutti i fotogrammi disegnati, quindi anche la correzione in z del giro 410 negli highlight non arrivava mai a schermo.
- Dopo la prima correzione restava uno scatto di un fotogramma (bacino 2,2 u avanti a t ≈ 0,3 s del gesto): il blocco del giro 410 legge la
  posa del fotogramma prima, il mixer aggiorna dopo.

## Cosa cambia (src/12, rosso unico `__CPM_NO_G1200`)

1. Nel blocco del giro 410 anche lo spostamento del bacino in **x** si toglie dalla radice, con 0,25 u di margine (un tuffo vero va appena
   in avanti). La correzione totale (x, z) resta sull'avatar (`_k1200`).
2. Il blocco 96a D5 parte dal punto logico **più** quella correzione, ricalcolata lì dopo il mixer di questo fotogramma (niente scatto).
3. L'inquadratura della parata del giro 996 (`_gk948`) riporta il busto sulla radice che verrà disegnata **con** la correzione: senza, la
   prima stesura metteva il portiere sul bordo sinistro del quadro (visto nelle foto, poi corretto).
4. Testimone `__CPM_W1200` (solo sonde) e opzione `CPM_W1200` / `CPM_FOTO_TUFFO` in `misura-710.mjs`.

## Cosa NON cambia

Il punto logico del portiere (dove si piazza prima del tiro, i bound del gate, F13), la scelta e i tempi del tuffo, la clip, gli esiti,
la camera della regia. Solo il corpo disegnato del portiere avversario durante `gk_dive`/`gk_block`.

## Misure (stessa sonda, semi 1234+99, 7 tuffi)

| braccio | avanzata del bacino verso il campo | deriva di lato dal punto logico | bacino fuori quadro con la parata stretta |
|---|---|---|---|
| rosso `__CPM_NO_G1200` (= prima) | 3,19 · 3,91 · 0,17 · 3,36 · 2,46 · 0,35 (mediana 3,19) | mediana 3,05 (fino a 3,9) | — |
| verde | 0,16-0,25 (mediana 0,24) | mediana 0,01 | 0 su 223 fotogrammi |

Foto a metà tuffo (t ≈ 1,15-1,2 s del gesto, stesso seme): `docs/sviluppo/giro1001/tuffo-prima-dopo.jpg` (sinistra prima, destra dopo).

## Controlli

- **portiere-1200** (nuovo, in MAPPA su src/12, fra i LENTI): verde ✅ (2 volte) · rosso ✅ (avanzata mediana 3,19 ≥ 1,5).
- `npm run mappa-unica` ✅ · `build-src` + `check-src` ✅.
- **parata-948** verde: inquadratura invariata (altezza 0,18 su 7 parate, busto fuori quadro 0), ma «regia tornata» **3/7 e 2/7** contro la
  soglia 4/7 (metà). Stessa misura col rosso `__CPM_NO_G1200` (= il gioco di prima): **4/7**, al limite. Guardando i singoli tuffi, in
  entrambi i bracci la «regia non tornata» è sempre una registrazione chiusa a 8 s di orologio con il peso ancora in discesa
  (0,42 · 0,74) o fermo a 1 perché il contatto arriva tardi (t 2,4-3,4 s): la finestra del testimone 710 è in tempo reale e il banco
  va a pochi fotogrammi al secondo. Non ho toccato la soglia. Lo dichiaro come instabile di strumento: voce nuova qui sotto.
  Non posso confermare al 100% che la mia modifica non sposti questo numero: il campione (7 tuffi) è troppo piccolo per separarlo.
- **portiere-410**: non girato fino in fondo (oltre 10 minuti in sessione): lo gira il treno su GitHub. Attenzione: ora la sua
  correzione in z arriva davvero a schermo negli highlight, quindi il suo esito può cambiare.
- Non girati (li gira il treno): gate 14/14, partita-vera, gk-dive-sync, portiere-265/295, tiri-367, parata-710.

## Resta aperto

- Voce nuova: «parata-948, braccio "regia tornata": la finestra del testimone 710 è di 8 s di orologio; sul banco lento il peso
  non fa in tempo a tornare a 0 (anche senza modifiche: 4/7 al limite)». Si lega a PO-1199.
- Il portiere resta 3,6-4,1 u davanti alla linea già PRIMA del tiro (punto logico, angolo chiuso): se Antonio lo vuole più sulla
  linea è un'altra scelta (posizionamento, non tuffo), con guardiani propri (portiere-265/295, bound del gate).
