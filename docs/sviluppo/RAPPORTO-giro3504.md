# Giro 3504 · PO-3731 — la riunione tecnica si apre subito

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Cosa cambia
- La sala della riunione tecnica (prima delle partite pesanti) viene montata di nascosto mentre il giocatore è nella Home
  e presa pronta su «Gioca». Stesso meccanismo del giro 3441, chiave `riunione`; parte dopo gli altri veli e si butta se si lascia la Home.
- `pacchetto3504(p,q)`: la scena legge `d.passo` dal vivo, quindi copia nascosta e finestra vera condividono lo STESSO oggetto dei dati.
- `preparaScena3441` ha un quarto argomento `misura` (stile del riquadro): la copia nascosta ha le misure vere, niente ridimensionamento.
- I nove corpi si montano uno per pezzo quando la sala è dietro la Home (`amb.staff3504`, generatore).
- Rosso unico `__CPM_NO_G3504`. Nessuna scena nuova, nessun campo di salvataggio.

## Misure (banco, processore rallentato ×2, scheda grafica simulata; telefono vero non misurato)
| | rosso | verde |
|---|---|---|
| da «Gioca» alla sala visibile | 10,2 s | 0,44-0,47 s |
| fermo più lungo della Home durante la preparazione | — | 2,0 s con i corpi insieme → 0,96 s a pezzi |
| pronta dopo | — | 24-28 s di Home |

Chi tocca «Gioca» prima che sia pronta aspetta il resto della preparazione, come prima.

## Controlli
- `pronta-3504` verde (due corse) e `pronta-3504:rosso` (fallisce solo A, come atteso; B non si giudica: niente preparazione).
- `riunione-2789` verde: il braccio K misurava con la presa di `Scene.add` anche la sala preparata dietro la Home (57 mm e scene «rimaste»); ora la sonda K spegne la preparazione (`__CPM_NO_G3441`) e misura solo la scena montata da lei: 88 mm, nulla rimasto.
- `staff-2576`, `stessa-tuta-3332`, `pronta-3466`, `attesa-3467`, `mappa-unica` verdi; check-src eseguito.

## Non fatto
Gate completo, partita-vera e mappa intera non girati ; memoria-2483 non rifatto (li fa il treno). Riunione aperta da sola col compito del mister: resta come prima.
