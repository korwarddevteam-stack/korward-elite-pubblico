# Giro 1634 — il costo sommato della grafica della notte del 23-24/12 (7.999.672 contro 7.999.667)

Richiesta: il thread degli highlight (budget-1631 rosso sui soli programmi grafici, 61-70 contro 56,3-63,2) e il coordinatore
(24/12 03:46: misurare la somma dei lavori grafici con la CPU rallentata, riportare i programmi sotto il limite).
Base: 7.999.667 (d88fdacf, quella su cui e' tarato budget-1631). Ultima: 7.999.672 (1651900c, online).

## Highlight (budget-1631, 412x915, corpi accesi, CPU x4, punizione gi14 e rigore gi50)
| | 667 | 672 |
|---|---|---|
| disegni per fotogramma, punizione in scelta | 238 | 216-219 |
| triangoli, punizione | 161 mila | 135-141 mila |
| trame (MB stimati) | 122,6-126,9 | 107,1-111,4 |
| JS del fotogramma, mediana punizione di giorno | 47,7 | 44,2-47,8 (3 corse) |
| programmi grafici giorno / notte / pioggia, punizione | 49 / 49 / 55 | 61 / 62 / 68 |
| programmi, rigore | 52 / 51 / 56 | 63 / 65 / 71 |
| scaricati | 28,9 MB | 29 MB |
I programmi sono uguali in 2 corse su 2. Il JS del banco oscilla molto fra una corsa e l'altra (una corsa della 672 ha dato 60-73 ms,
le tre successive 44-48): per giudicarlo servono piu' corse.

## Da dove vengono i programmi in piu' (unione per unione, notte, punizione)
667 49 · 668 50 · 669 53 · 670 53 · 671 (48are1 55, o36jtm 57, knij7d 59, gemvnl 61) 59-61 · 672 62. Le chiavi nuove nell'elenco del
renderer: det1672, ringhiera1672, prato1671, folla1670b (stadi), stoffe1730, tessere1732, rete1735, g1741 in quattro varianti
(maglia/calzoncini, con o senza scritta), g1743, i due ShaderMaterial a punti degli highlight (pioggia e scintille, 1700-1706).
Sono shader diversi davvero: unirli vorrebbe dire riscrivere maglie e stadio, cioe' toccare il disegno. Non fatto.

## Quanto costano nella partita vera (sonda programmi-vera-1634.mjs, percorso vero COMEVERO, CPU x2, 3 highlight giocati)
| | 667 | 672 |
|---|---|---|
| programmi in tutto | 56 | 72 |
| compilati dopo il fischio | 4 (3 in gioco, 1 in hl_intro) | 4 (uguale) |
| preparazione «prova» dopo il tocco su Ingresso | 3,6 s | 5,2 s |
| velo tolto dopo il tocco | 5,1 s | 6,9 s |
Una corsa per versione. Il costo dei programmi nuovi e' tutto sotto il velo prima della partita (+1,6-1,8 s a CPU x2), nessuno durante
l'azione. Non confermato sul telefono.

## Scene fuori dal campo (guardiani delle scene, braccio verde)
premiazione-1186: 9 → 9,5 fotogrammi/s · spogliatoio-1177: 15,3 → 17. Nessun peggioramento.

## Decisione
Tetto dei programmi di budget-1631 ribasato sulla 672 (giorno 61/63, notte 62/65, pioggia 68/71), con la prova qui sopra; tutte le
altre voci restano sulla 667. Il costo reale dei programmi (velo +1,8 s) resta aperto: la strada senza toccare il disegno e' che i thread
degli effetti spengano i piu' cari quando effetto1632('caro') e' falso, cosi' i telefoni lenti li compilano solo se servono.
Guardiano: budget-1631 verde sulla 672 per i programmi; braccio rosso invariato.
