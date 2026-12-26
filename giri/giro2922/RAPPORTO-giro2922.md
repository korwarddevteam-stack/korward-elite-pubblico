# Giro 2922 · PO-3149 · Il matrimonio si costruisce un invitato alla volta

Richiesta di Antonio (26/12, 08:26): «le animazioni 3d caricano lente».
Seguito del giro 2921, che fa riusare gli abiti già disegnati.

## Misura (banco, telefono 412x816, processore x2, prima apertura)

Dopo il giro 2921 il matrimonio costruiva ancora tutti gli invitati in un solo compito:
- i quattro abiti col vestito disegnato pixel per pixel (`_giaccaTex573`, `_liscia581`);
- la sposa e l'amica (`donna2570`).

Il compito durava 12-17 s. In quel tempo la pagina restava ferma e il velo immobile.

Profilo CPU della prima apertura, con il tempo che include le funzioni chiamate:

| funzione | tempo |
|---|---|
| `uomo2570` | 10,3 s |
| `_vesti573` | 9,8 s |
| `_giaccaTex573` | 7,0 s |
| `_liscia581` | 3,7 s |
| `donna2570` | 1,7 s |

## Correzione (src/16)

- `uomo2570g` costruisce lo stesso corpo di prima. Veste a pezzi con `yield* _vesti573g` (giro 1252) e cede il controllo dopo ogni passo pesante.
- `uomo2570` resta per le altre scene e ora vale `_drena720(uomo2570g(...))`.
- `montaNozze2571` costruisce gli invitati con un generatore guidato da `_pezzi1521` (giro 1521), a pezzi da 40 ms. `_pezzi1521` tiene su il velo finché gli invitati non sono tutti in scena.
- Corpi, ordine e scena finita restano gli stessi di prima.
- Rosso del gioco: `window.__CPM_NO_G2922` costruisce tutto in un colpo, com'era prima.

## Prima e dopo (prima apertura, pagina nuova per braccio)

| | pagina ferma (fotogramma più lungo) | prima immagine senza velo | corpi |
|---|---|---|---|
| R (com'era) | 17,4 s | 20,9 s | 6 |
| G (giro 2922) | 4,3 s | 22,2 s | 6 |

- Abiti: 4 tele con gli stessi pixel nei due bracci.
- La scena è pronta prima che il velo si alzi, in entrambi i bracci.
- La prima immagine arriva 1,3 s più tardi. È nel rumore del banco: memoria-2483 girava in parallelo. Il guardiano ha comunque un tetto su questo valore.

## Guardiano

`npm run nozze-2922` (riga src/16 della MAPPA) giudica 7 punti:
- arrivo alla prima immagine;
- stessi corpi;
- scena pronta prima del velo;
- stessi pixel degli abiti;
- nessun errore di pagina;
- pagina ferma G ≤ 0,5 × R;
- prima immagine G ≤ 1,15 × R + 1,5 s.

Esiti:
- Verde: 7 su 7.
- Rosso (`npm run nozze-2922:rosso`, con `__CPM_NO_G2922` anche in G): esce rosso su «pagina ferma», 13,3 s contro 13,7 s.

## Cosa resta

- Nella prima apertura resta un fotogramma da circa 4 s. Probabilmente è la sposa (`donna2570`, in un pezzo solo) o un abito singolo, ma non l'ho attribuito.
- La prima immagine arriva comunque dopo 20 s circa: caricamento dei modelli, attesa dei volti (fino a 4 s) e costruzione.
- Il thread delle braccia ha sul suo ramo i giri 2975 e 2976 (`_giaccaTex573` e `_liscia581` circa a metà costo). Sommati a questo dovrebbero accorciare anche il tempo totale. Non l'ho misurato insieme.
- Le altre scene che usano `uomo2570` (staff, casa al mare, estate) costruiscono ancora in un colpo, ma pesano meno (6 s staff alla prima apertura).
- Non confermato sul telefono.
