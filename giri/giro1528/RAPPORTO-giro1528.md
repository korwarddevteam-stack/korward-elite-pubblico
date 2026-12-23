# Giro 1528 · PO-1755 — Sonde che misurano un percorso che il giocatore non fa, e attesa vera all'avvio partita

Voce (coordinatore 23/12 14:03): cercare le altre sonde e gli altri guardiani su avvio partita, attese, blocchi e memoria che
girano con `?cpmtest=1` senza `__CPM_COMEVERO703`, e quindi misurano un percorso che il giocatore non fa (lezione del giro
1527). Correggere quelli in cui cambia il giudizio, lasciando stare soglie e rossi. Poi misurare l'attesa vera dal tocco al velo
che si alza.

## Censimento

Circa 24 sonde e guardiani toccano avvio, attese o memoria e non accendono `__CPM_COMEVERO703`. Le candidate in cui la
preparazione della partita (703 attesa dei corpi, 714 scena nascosta, 720/1464/1467 prova e corpi a pezzi) entra nella misura
sono sei. Ognuna è stata girata due volte sullo stesso build: com'è (banco) e sul percorso vero, accendendo `__CPM_COMEVERO703`
in ogni pagina senza toccare la sonda (`node --import ./comevero-1528.mjs <sonda>.mjs`).

| sonda | banco | percorso vero | giudizio |
|---|---|---|---|
| attesa-241 | verde | verde | uguale |
| memoria-275 | verde | verde (scena 1, renderer 2→2, corpi 1076→1090) | uguale |
| fluidita-547 | verde (fluido mediano 133 ms) | verde (133 ms) | uguale |
| tocco3d-219 | verde 9/9, rosso 6/6, G3 2/2 | verde 9/9, rosso 6/6, G3 2/2 | uguale |
| lentezza-540 | verde pc 17→17 ms, tel 17→17 ms | verde pc 17→17 ms, tel 17→17 ms | uguale |
| memoria-1076 | — | — | fuori: scena autografi, non passa dall'avvio partita |

In nessuna cambia il giudizio, quindi nessuna correzione: soglie e rossi intatti. `candidato-1245` era l'unica in cui il
percorso cambiava il verdetto (giro 1527).

## Attesa vera vista dal giocatore

Sonda nuova `tests/visual/attesa-vera-1528.mjs`: carriera c177, telefono 412x915, corpi accesi, CPU x2, percorso vero,
pre-partita 6 s, «Gioca la partita», formazioni 3 s, tocco su «Ingresso in campo». Tempi dal tocco:

| Chrome | velo a schermo | ingresso | scena compilata | velo tolto | pezzi dopo il tocco |
|---|---|---|---|---|---|
| 158 (banco) | 0,3 s | 0,8 s | 8,0 s | **10,4 s** | prova 5,2 s · compila 0,8 · texture 0,1 |
| 158 (banco) | 0,3 s | 0,6 s | 10,7 s | **10,7 s** | prova 8,0 s · compila 0,3 · texture 0,2 |
| 161 (runner) | 0,3 s | 1,7 s | 8,1 s | **8,3 s** | prova 4,8 s · compila 1,1 · panchina 0,4 |
| 161 (runner) | 0,7 s | 0,8 s | 2,2 s | **2,2 s** | (prova poi rimasta a fotogrammi lenti) |

Il velo compare in 0,3-0,7 s dal tocco (il tocco risponde). Il velo resta su finché la prova del primo fotogramma
(`_provaA720`, disegno fuori schermo + lettura dei pixel) non ha finito: 4,8-8 s dei 8-11 s sono quella prova, cioè la scheda
grafica simulata del banco (già visto ai giri 1251, 1419, 1463). Corpi e panchina finiscono prima del tocco, come previsto dal
giro 1251. Buco massimo fra due fotogrammi 2,3-3,3 s.

Il pilota automatico di `__CPM_CAREER.playMatch` salta formazioni e ingresso e non passa dall'attesa 703: misurato così
(sonda di prova) il campo è libero in 1,9-5,6 s, che non è l'attesa del giocatore. Per l'attesa vera servono i tocchi.

**Non confermato sul telefono:** quanto pesi la prova su una scheda grafica vera il banco non lo dice.

## Giro 1529

Nessuna attesa accorciabile a immagine identica trovata: il tempo sotto il velo è la prova sulla scheda grafica, e togliere il
velo prima mostrerebbe la compilazione a schermo (immagine diversa). Il numero 1529 / PO-1756 resta libero.

## File

- `tests/visual/attesa-vera-1528.mjs` (sonda, non guardiano, nessuno script npm).
- `tests/visual/comevero-1528.mjs` (aggancio `--import` che accende il percorso vero in ogni pagina, per provare qualsiasi sonda).
- Nessun file di gioco toccato.
