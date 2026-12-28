# Giro 3451 · PO-3678 — niente conti a vuoto mentre una scena 3D si apre

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
Profilo dell'apertura di 67 scene partendo dalla Home, sull'unione locale dei rami già finiti (3435-3449).
- **Casa, auto, barca**: la mano che abbraccia cerca dove posarsi sulla spalla (giro 3358). Sotto il velo la scena fa 40 passi di assestamento e la ricerca ripartiva a ogni passo: 39 volte a vuoto, perché la posizione era sempre la stessa, e una buona. Circa 1,5 s su un computer (punti 0,3-0,4 · cassetti 0,3 · posa 0,7-1,1).
- **Infermeria e fisioterapia**: una misura dei vertici dentro gli oggetti, che serve solo ai controlli, girava anche nel gioco ogni 60 fotogrammi (blocco di 0,2 s a CPU x2).

## Correzione
- `_fermi3451`: una ricerca fallita non si rifà finché polso, gomito e spalla non si spostano di 2 mm (ogni 30 passi si riprova comunque). Ricerche: 40 → 5.
- `_punti3451`, `_cassetti3451` e la ricerca di `_posa3358`: stessi conti senza creare oggetti, vicini uniti una volta sola, passi impossibili saltati. Vale anche per 3387 e 3389.
- La misura dell'infermeria resta solo con `?cpmtest=1`.
- Rosso `__CPM_NO_G3451`, testimone `__CPM_G3451`.

## Prima e dopo (CPU x3, quattro aperture per braccio alternate, dopo una prima apertura; mediana)
| scena | prima | oggi | blocco più lungo |
|---|---|---|---|
| casa2 | 4,9 s | 2,5 s | 3,9 → 1,6 s |
| casa3 | 5,1 s | 2,4 s | 4,1 → 1,4 s |
| auto3 | 5,0 s | 2,1 s | 3,9 → 1,3 s |
| barca2 | 4,8 s | 2,2 s | 3,8 → 1,3 s |

Sono tempi del banco, non di un telefono vero.

## Controlli
- Nuovo `posa-svelta-3451` (verde e rosso nella stessa corsa, 53 s): dallo stesso punto di partenza i conti nuovi e i vecchi danno gli stessi 82.000 punti e la stessa posa, scarto 0.
- Verdi: abbraccio-mano-3358, fisio-tocca-3387, fisio-mani-3146, fisio-schiena-2836, fisio-fianco-3362, mano-figlio-3389, infermeria-1018, nozze-3273, mappa-unica.
- `nozze-3273`: il braccio rosso era cieco coi volti già pronti (3396); ora spegne anche quelli.
- Non girati: gate completo, partita-vera, catena.

## Provato e scartato
Chiedere tutti insieme i programmi grafici anche al primo disegno (pullman, intervista): 870 contro 927 ms, dentro il rumore.

Il ramo contiene l'unione di main 7.999.791 (d0188a664).
