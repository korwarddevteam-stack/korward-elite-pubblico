# Giri 3736-3738 · velocità e caricamento delle schermate

Richiesta: Antonio 29/12 «ora spingi sul gioco!». Misure sul pacchetto del sito (`dist-web`), processore rallentato 4 volte, scheda grafica simulata: valgono come confronto, non come tempi di un telefono. Telefono vero non misurato.

## 3736 / PO-3963 · spogliatoio della festa e divise a pezzi
- Causa: mentre la scena si prepara dietro la Home, stanza, calze e divise si costruivano in un colpo solo, e un tocco in quel momento aspettava la fine.
- Correzione: `_calza1745`, `_socksTex061`, `_applyHyperKitG`, `_spogliatoio1177g` sono generatori; si gira a pezzi solo se la scena è preparata dietro, altrimenti tutto insieme come prima.
- Pezzo più lungo sul banco, quattro corse: 611-714 -> 109-132 ms. Stanza 53/53 pezzi identici, 9/9 trame identiche.
- Rosso `__CPM_NO_G3736`.

## 3737 / PO-3964 · pantaloni e maniche di mister e staff a pezzi
- `_trama573` generatore, chiamato da `_vesti573g`. Pezzo più lungo 361-485 -> 47-55 ms, trame identiche.
- Rosso `__CPM_NO_G3737`.
- Difetto trovato nella prima stesura (commit fcd1889e4) e corretto: a pezzi, due persone vestite insieme con lo stesso abito cominciavano la stessa trama tutte e due. Prova diretta: una persona 3 trame, due insieme 6. Ora la seconda aspetta la prima: 3. Non aspetta chi percorre il conto d'un fiato, ne' una pittura ferma da 1,5 s (scena chiusa a meta'). Rosso `__CPM_NO_G3737B`.
- L'ha fatto cercare `aggiornamento-3636`, rosso alla prima prova e verde alla seconda (10 trame rifatte contro 6 della prima apertura). Che quel rosso venisse proprio da qui NON e' dimostrato: la sonda con l'elenco delle trame non e' arrivata in fondo.

Guardiano di tutti e due: `npm run dietro-3736` (verde e rosso nella stessa corsa).
`firme-3637` e `aggiornamento-3636`: Babel toglie le parentesi attorno a `(function*…)`, quindi le espressioni che cercano i pezzi della firma accettano anche la forma nuova. Nessuna soglia cambiata.

## Provati e NON messi nel gioco
- 3738 / PO-3965, barra in basso misurata solo quando cambia. Il profilo le attribuiva 100-170 ms a ogni ridisegno, ma le misure della barra scendevano da circa 18 a 3 senza che calasse il costo: impaginazione + stile di «Squadra» 34-78 ms con la correzione e 34-75 senza, di «Adesso» 55-67 e 62-77 (3 aperture per parte). Era lavoro che la pagina fa comunque. Tolta.
- Precedenza del tocco sulle schede rispetto alle scene in preparazione (provata col numero 3739, da considerare libero): tocco -> disegno, con le due correzioni insieme, 6 aperture per parte: mediane «Squadra» 344 contro 388 ms, «Adesso» 324 contro 368, valori singoli da 256 a 704 in tutte e due le parti. La differenza è più piccola del rumore, quindi non dimostrata. Tolta.

## Restano
- La festa e' pronta dietro la Home solo dopo 80-89 s sul banco (CPU x2), con e senza questi giri: i corpi ci sono dopo circa 5 s, il resto e' attesa. Causa non cercata qui.
- A fine stagione il gala si prepara dietro la Home con un pezzo unico di circa 1,4 s.
- `corpi-3549` parte F («pronte» entro 60 s) è rossa anche su main 810 senza questi giri; O e I passano.
