# Giri 3440-3443 · PO-3667..3670 — parata, serata di presentazione e autografi pronti quando si aprono

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Cosa cambia
La scena vera (stessi corpi, abiti, volti, programmi) si monta in anticipo dietro la schermata che si sta leggendo, ferma e senza disegnare; al tocco la stessa tela passa davanti.
- 3441: la parata si prepara durante il gala dei premi.
- 3442: la serata di presentazione si prepara mentre si leggono i passi d'apertura che la precedono (dopo estate e ritiro).
- (sul banco gli altri controlli aprono gli autografi subito; l'attesa si accende con `__CPM_ATT3443`)
- 3443: gli autografi, che arrivano da soli sulla Home, compaiono quando sono pronti (al massimo 60 s); intanto la Home resta libera.

## Misure (banco, processore 2 volte più lento, scheda grafica simulata; telefono vero non misurato)
| | prima | dopo |
|---|---|---|
| parata, dal tocco | 17,4-19,2 s | 0,49-0,60 s |
| presentazione, dal tocco | 7,8 s | 0,42 s |
| autografi, da quando compaiono | 16,0 s (6 volti provvisori) | 0,38-0,41 s (0 volti provvisori) |

Fermo più lungo della schermata davanti durante la preparazione: gala 1,0-1,2 s, apertura di stagione 1,25 s, Home 0,8-1,1 s. Il primo disegno intero sotto il velo fermava il gala 5-6 s: ora si passa a
sei oggetti per fotogramma. Memoria della scena in attesa (presentazione): circa +15 MB di oggetti e +19 MB di dati, la stessa che occupa da aperta; si libera con la scena.

## Come funziona (src/16)
`preparaScena3441(chiave, elemento, firma)` monta di nascosto; `<ScenaPronta3441 k firma>` consegna o monta da capo se la firma è diversa; `buttaScena3441(chiave)` smonta; `dopoVelo3441(f)` aspetta
che la scena visibile abbia finito. Una sola scena in attesa alla volta; niente se il telefono dichiara meno di 4 GB. Il ciclo della scena comincia con `if(_ferma3441(renderer)){t0=tPrev=performance.now();return;}`.

## Scartato
3440: disegno delle trame dei vestiti più rapido e pezzi più lunghi sotto il velo. A turni alternati il guadagno non si distingue dal rumore: tolto.

## Limiti
- Chi salta il gala nei primi 30 s (banco) trova la parata a metà preparazione: finisce sotto il velo come prima.
- Campione senza nessun podio: si va dritti alla sintesi, la parata non ha tempo di prepararsi.
- Lo spogliatoio resta da fare.

Rossi: `__CPM_NO_G3441` (tutto), `__CPM_NO_G3442`, `__CPM_NO_G3443`. Guardiani `pronta-3441`, `pronta-3442` (verde + rosso).
