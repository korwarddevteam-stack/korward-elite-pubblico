# Giro 3534 · PO-3761 · la riunione del big match si apre da sola quando è pronta

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa
Nella settimana del big match il mister assegna un compito e la riunione tecnica compare da sola sulla Home. Il giro 3504 preparava solo la riunione che si apre da «Gioca»: questa si apriva subito, coi nove corpi ancora da montare.

## Cosa cambia
- `src/18`: la riunione aspetta di essere pronta dietro la Home, che intanto resta usabile; al massimo 45 s, poi si apre comunque come prima. Sui telefoni che non preparano le scene (sotto 4 GB) si apre dopo pochi secondi, come prima.
- Chi tocca «Gioca» prima la trova lì, col suo compito, una volta sola. Se la partita è già passata non compare più.
- Mentre si prepara, la sala stampa del 3505 non le prende il posto.
- `ci-runner`: `pronta-3506` anche nella riga di `src/15`.
- `src/16`: `_g3534`, `prontaRiu3534`. Rosso `__CPM_NO_G3534`. Sul banco l'attesa è spenta, salvo `__CPM_ATT3534`: gli altri guardiani aprono la riunione subito.

## Misure
Banco: processore rallentato 2 volte, scheda grafica simulata. Il telefono vero non è stato misurato.

| | prima (rosso) | dopo |
|---|---|---|
| dalla comparsa della riunione alla sala visibile | 20,05 s | 0,33 s |
| dall'arrivo nella Home alla comparsa | subito | 30 s, con la Home libera |

## Prove
- `pronta-3534` verde e `:rosso` (cade solo A).
- `riunione-2789`, `bordocampo-876`, `pronta-3504`, `pronta-3505`, `mappa-unica` verdi.
- `compito-965` rosso su due bracci (fiducia -1,3 invece di -1 e -1,2 invece di 0): stesso esito identico sul commit precedente, quindi non viene da qui. Da guardare a parte.

## Non girati
Gate completo, partita-vera, mappa intera, memoria-2483 parte A.
