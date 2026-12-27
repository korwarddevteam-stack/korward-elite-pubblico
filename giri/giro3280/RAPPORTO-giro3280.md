# Giro 3280 · PO-3507 — solo misura: il campo 2D prima del primo highlight, e i neri dal secondo highlight in poi

## Richieste
- Coordinatore 27/12 21:00: «Nel percorso vero (CPU 4×) il campo 2D resta circa 18 s prima del primo highlight: è l'attesa che pesa di
  più ad Antonio».
- Coordinatore 27/12 22:05, prova da giocatore della 779 (Salerno, CPU 4× senza GPU): un campione tutto nero all'ingresso del SECONDO
  highlight (21'), con la scheda «THYS alza la testa» già scritta; campo 2D 24 s prima del primo highlight. «Verifica se [il 3279] copre
  anche questo caso, filmando fitto gli ingressi dal secondo highlight in poi.»

## Strumenti (scratch, non committati)
- `_h3280.mjs` (copia di `nero-3219.mjs --una`): provino, pilota automatico dopo il fischio, film dello schermo 384x758 per tutta la partita,
  registro in pagina ogni 50 ms di fase / campo 2D / minuto / attese / stacchi neri (`_CUT471`), compiti lunghi (longtask), chiamate
  `linkProgram` e `texImage2D`, testimone `__CPM_T3279`. Bandiere: `__CPM_COMEVERO703`, `__CPM_T196ON` (attesa dei corpi come nel gioco
  vero), `__CPM_CINE`, `__CPM_PRESENT`. Opzioni PROF (profilo CPU), TRACE (traccia del browser), CALDO (fotogrammi 3D durante il 2D).
- `_v3280.mjs` (da `ingresso-3075.mjs`, SENZA ?cpmtest=1): titolo → nuova carriera → Gioca → Ingresso in campo, CPU x4, registro dal DOM.

## 1. Neri dal secondo highlight in poi (CPU x4, tre highlight per partita)
| | 1º ingresso | 2º ingresso | 3º ingresso |
|---|---|---|---|
| tela vuota senza 3279 (`__CPM_NO_G3279`) | 71 ms | 69 ms | 75 ms |
| tela vuota col 3279 | 0 | 0 | 0 |
| nero filmato attorno all'ingresso (-5 s / +6 s), col 3279 | nessuno | 0,33-0,42 s a +3,4/+3,7 s | 0,20-0,22 s a +3,1/+3,4 s |

- Il ridimensionamento della tela (fascia della telecronaca che sparisce) avviene a OGNI ingresso: il 3279 lo copre tutte le volte.
- Il campione della 779 cade PRIMA della scelta (testo d'apertura sopra il nero): e' la finestra del ridimensionamento. A x4 il buco dura
  ~0,07 s, quindi un campione ogni 1,5-2,5 s lo prende di rado: compatibile, **non certo** finche' la prova da giocatore non gira su una
  versione col 3279.
- Il nero filmato col 3279 cade DOPO la scelta: e' lo stacco di regia che apre la conclusione (`_CUT471` 360-814 ms, presente dal secondo
  highlight). E' regia voluta (regola 7.471): non toccato.

## 2. Il campo 2D prima del primo highlight
### Dal provino senza ingresso (CPU x4, 3 partite)
attesa opaca dei corpi 14,5 s («regular», sopra il campo) → 8 minuti di campo 8,5-12 s (il primo provino corre a 2x fino al primo
highlight, `_per115`) → un compito di 2,0-2,3 s all'apertura della scena → 2,8-5,4 s fermi all'8' sotto il campo finche' la scena 3D e'
ferma (`_fermo2986`: pallone fermo 1,2 s + 8 fotogrammi).
- Il compito di 2 s e' il **primo disegno** della scena 3D: traccia = `Commit → GLES2::ReadPixels → WaitForGetOffset` 1,8 s, cioe' la
  scheda grafica simulata del banco che disegna la prima volta. Anche a CPU x1 vale 1,9 s. Con il 3D acceso anche durante il 2D
  (`__CPM_NO917`) all'apertura resta 0,36 s; disegnando un fotogramma ogni 5 s durante il 2D il costo **si sposta** al primo di quei
  fotogrammi (minuto 2: 2,7 s di minuto) e il tempo dal fischio al 3D resta uguale (11,6 contro 10,9 s). Sul banco non si guadagna nulla.
### Dal percorso vero con l'ingresso in campo (senza cpmtest, CPU x4)
ingresso in campo ~47 s a x4 → **campo 2D 12,4 s prima del primo highlight** (minuti 1-7 da 1,1-1,7 s, poi 2,75 s fermi all'8'), 10 s
prima del secondo (5 minuti). Niente compito di 2 s: la scena e' gia' stata disegnata durante l'ingresso.

### Lettura
- Il grosso e' il **ritmo voluto**: il primo highlight cade all'8' (F4, highlight su [8,84]) e un minuto dura 1,7 s a 1x
  (`MATCH_TICK_MS`) → 13,6 s in carriera, la meta' nel primo provino (2x).
- L'attesa vera e' il fermo all'8' (2,5-5 s sul banco) per la scena che si assesta, e in carriera la parte di minuti rallentati dal
  processore. Il compito di 2 s del primo disegno vale solo senza ingresso in campo e sulla scheda simulata: **non confermato sul telefono**.

## Scelte possibili (non fatte: la prima e' una scelta di ritmo)
1. In carriera i minuti fino al primo highlight a 2x come gia' nel primo provino: ~7 s in meno a ogni partita, nessun costo tecnico.
2. Il fermo all'8': chiedere il pallone fermo per 0,6 s invece di 1,2 s (`_fermo2986`) — ~0,6 s, rischio di aprire col pallone ancora in
   corsa (la ragione del 2986b); va misurato con nero-3219 e campo-2986.
3. Lasciare.

## Voce nuova
Nessun codice in questo giro.
