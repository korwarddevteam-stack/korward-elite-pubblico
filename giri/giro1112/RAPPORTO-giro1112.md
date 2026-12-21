# Giro 1112 · PO-1343 (provvisorio) · avvio-233 «non giudicato» sul runner

## Cause misurate (due, entrambe dello strumento)
1. **CPM_PARTE del treno.** Il workflow mette `CPM_PARTE: <nome della parte>` («parte 18 di 63 (12 guardiani, ~70 min)») per
   `ci-treno-308.mjs esegui`, e i guardiani lo ereditavano. Per avvio-233 `CPM_PARTE` è il filtro dei suoi pezzi (1|2|3): sul runner
   usciva in 1 s con «solo la parte parte 18 di 63 …: NON GIUDICATO». Riprodotto sul banco con `CPM_PARTE="parte 18 di 63 (prova)"`.
   Altri ~27 guardiani leggono `CPM_PARTE` (verde|rosso, default «tutto»): con un valore sconosciuto girano tutto, quindi non erano
   ciechi, ma era un caso.
2. **Menu in maiuscolo.** `misura-233` aspettava `/Nuova carriera|Continua/` in `innerText`; il tasto del menu ora è in maiuscolo da
   CSS («NUOVA CARRIERA») e la misura (1) andava in timeout a 300 s.

## Correzioni (solo strumenti)
- `ci-treno-308.mjs` (`esegui`): i guardiani non ereditano `CPM_PARTE`; il nome della parte resta al processo del treno. Rosso
  `CPM_NO_G1112=1` (lo ripassa: avvio-233 torna «solo la parte …: NON GIUDICATO», verificato).
- `misura-233.mjs` e `avvio-233.mjs`: la ricerca del menu ignora maiuscole/minuscole.

## Esito sul banco (`npm run avvio-233`)
- (2) intro VERDE · (3) partita telefono e PC VERDE (modelli telefono 16,64 MB, soglia 26).
- (1) **ROSSO vero**: prima del menu + 12 s, sul filo 3,54 MB (soglia 3,50) e file 10,12 MB (soglia 8,50). La pagina
  CARRIER-MANAGER-AV.html oggi pesa 10,5 MB non compressa (al giro 233 era 7,3). Non è dello strumento: il gioco è cresciuto.
  Soglie NON toccate. Va al lavoro sulle prestazioni (giri 1070-1079), che decide se alleggerire la pagina o ridichiarare la soglia
  con Antonio.
