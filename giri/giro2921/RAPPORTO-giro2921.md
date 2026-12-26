# Giro 2921 · PO-3148 — gli abiti dei ruoli non si ridisegnano da capo

**Richiesta (Antonio, 26/12 08:26, via coordinatore):** «le animazioni 3d caricano lente». Il coordinatore: misurare per ogni
scena 3D fuori partita il tempo dal tocco alla prima immagine, alla prima e alla seconda apertura, e trovare la parte più grossa.

## Misura (banco, Chromium 158, CPU x2, 412x816, tocco → prima immagine senza velo)

Una corsa per braccio: ±1 s è rumore.

| scena | 1ª apertura | 2ª apertura, prima | 2ª apertura, con il giro |
|---|---|---|---|
| parata | 26,6 s | 24,1 s | 21,1 s |
| matrimonio (vita) | 21-30 s | 19-21 s | 10-16 s |
| staff, preparatore | 18,5 s | 6,6 s | — |
| firma | 16,5 s | 7,4 s | 5,4 s |
| infermeria | 15,7 s | 7,6 s | 4,9 s |
| autografi | 14,8 s | 14,1 s | 14,0 s |
| spogliatoio | 14,4 s | 5,3 s | 5,8 s |
| sala stampa | 11,3 s | 5,2 s | 4,2 s |
| nascita (vita) | 10,1 s | 3,8 s | — |
| casa al mare (vita) | 9,7 s | 3,7 s | — |
| ospedale · scuola · ufficio · bordocampo · presentazione · spot | 7,9-9,9 s | 3,0-6,2 s | uguale |
| ritiro | 4,9 s | 14,0 s | 14,0 s |

- Galà, pullman, aereo e sorteggio: la sonda non vede il loro velo, quindi numeri non giudicabili.
- Il ritiro è più lento alla seconda apertura: è ancora da capire.

**La parte più grossa.** Il profilo CPU della parata dà 21,5 s di JavaScript.
- `_vesti573g` pesa 8,8 s, di cui `_giaccaTex573` 5,2 s: è il disegno pixel per pixel di tute, giacche e felpe.
- Le teste pesano 3,7 s.
- La compilazione pesa 2,6 s.

Il **matrimonio** è il caso peggiore: una sola pausa della pagina di **19-23 s a ogni apertura**.
- 14,6 s di quella pausa vengono da `_giaccaTex573`, cioè quattro abiti da cerimonia a 1024 px, 3,6 s l'uno.
- Sono lo stesso abito su quattro corpi identici, con quattro colori diversi.
- Ogni volta si ricalcolano anche la mappa del busto (`_shirtGeoMap`, 4 volte) e la sua lisciatura.

## Correzione (src/12, rosso `__CPM_NO_G2921`)

1. **Tela già disegnata tenuta fra le scene.** La chiave è il contenuto: abito, colori, interruttori e impronta dei vertici. Il tetto è 48 MB e la tela più vecchia esce per prima.
   - Dopo il disegno la tela viene ritoccata (stemma, maniche). Per questo si tiene una **copia fatta subito** e ogni scena ne riceve una sua.
   - La prima versione teneva la tela viva, e i pixel differivano di 768-3072 byte su 1-4 M.
2. **Forma degli strati riusata** per gli abiti dei ruoli (`strati1902`). Quale strato copre quale texel, e quanto, dipende dal corpo e dallo stile, non dai colori.
   - Si salva in doppia precisione: indice del texel, strato, copertura. Il tetto è 32 MB.
   - Gli altri colori rifanno solo la miscela. I numeri sono gli stessi, quindi i pixel sono gli stessi.
3. **Mappa del busto per impronta**, non per copia del corpo. L'impronta è sui bit esatti di vertici, uv e indici, con due hash da 32 bit.

## Prima e dopo (guardiano, bracci alternati sulla stessa macchina)

| | prima (rosso) | dopo |
|---|---|---|
| matrimonio, pagina ferma, 1ª apertura | 20,9-22,7 s | 12,3-12,6 s |
| matrimonio, pagina ferma, 2ª apertura | 19,3-20,6 s | 3,9-4,2 s |
| matrimonio, JavaScript 1ª apertura (profilo) | 23,7 s | 12,5 s |
| impronte delle tele degli abiti (matrimonio, parata) | — | uguali al bit, abito per abito |

Memoria: tele fino a 48 MB e forme fino a 32 MB, entrambe con tetto. Sul matrimonio 16,8 MB di tele e 3,4 MB di forme.

## Guardiano

`npm run abiti-2921` è riga src/12 della MAPPA. Due bracci, gioco contro `__CPM_NO_G2921`, ognuno su pagina nuova, matrimonio e parata, due aperture per scena.
- Pixel degli abiti uguali, abito per abito. Il testimone è `__CPM_H2921`, solo collaudo.
- Il riuso è acceso davvero.
- Pagina ferma sul matrimonio: alla 2ª apertura ≤ 0,5 x, alla 1ª ≤ 0,85 x.

Esiti:
- Verde 13/13.
- `npm run abiti-2921:rosso` (`CPM_ROSSO=1`) esce rosso su 3 controlli: riuso, 1ª e 2ª apertura.

## Non fatto / resta

- La prima apertura resta lunga per altro:
  - teste (`_cuoci470g`/`_msg534`);
  - compilazione;
  - `_trama573`, `_maniche2014`, la lisciatura (2,9 s sul matrimonio).
  Sono i pezzi successivi.
- Il matrimonio è ancora **un compito solo da 12 s**: `uomo2570` chiama `_vesti573` sincrono. Spezzarlo a pezzi non accorcia l'attesa ma toglie il blocco della pagina; resta da valutare.
- Il riuso fra scene vale solo dentro la stessa sessione dell'app.
- Tutto è misurato sul banco: non confermato sul telefono.
