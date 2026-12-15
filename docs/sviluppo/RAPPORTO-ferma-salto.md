# Rapporto · Tasto «Ferma» per «Vai al prossimo momento» (Antonio 15/12)

**Voce nuova:** poter fermare «Vai al prossimo momento» in ogni momento (numero di giro e PO da assegnare al treno).

## Causa misurata
Un «Ferma» esisteva già (`salta163-ferma`), ma solo dentro la card della Home. Mentre la corsa gira, le scene 3D (src/16, tele a schermo intero, z-index fino a 10001) e le finestre lo coprono: da lì la corsa non si poteva fermare. In più fermava a metà passo, non a fine settimana.

## Cosa cambia
- Mentre la corsa è viva compare un tasto FISSO «⏹ Ferma il salto» in basso (z-index 10060, sopra ogni scena, con safe-area). Verificato a 412×915 (`docs/collaudo-po/ferma-salto-412.png`, sotto una tela a schermo intero).
- Il tocco (sia il tasto fisso sia quello della card) chiede lo stop: si ferma al primo passo pulito (nessuna finestra della settimana aperta, oppure scena 3D già in pausa per PO-1177). Il tasto diventa «Mi fermo a fine settimana…». Se in 4 s non arriva un passo pulito, ferma lo stesso (mai un tasto che non risponde).
- Riepilogo finale come prima (motivo «fermato da te»); salvataggio automatico invariato.

## Cosa NON cambia
Motore, partite, carriera, SAVE_VERSION (nessun campo nuovo nel salvataggio), regole di fermata del giro 163/165, pausa sotto le scene.

## Controlli
- `ferma-salto` (nuovo, in MAPPA su src/18): A senza scena e B con tela a schermo intero: tasto sopra la tela, tocco vero ferma entro 6 s con motivo «fermato da te», tela intatta → VERDE. Rosso `__CPM_NO_GFERMA` (CPM_ROSSO=1): A e B cadono → ok.
- `salta-163` 19/19 verde · `momento-165` 33/33 verde · `design-system` verde · `mappa-unica` verde · build-src/check-src ok.
- Non girati: catena completa, gate 14/14, save-compat, career-critical, griglia-mobile (modifica a un solo tasto; li lascia al treno).

## Aperto
Il tasto fisso non è ancora provato su un telefono vero. Non posso confermare l'uso dal vivo con scene 3D reali oltre agli autografi già coperti da `scena-pausa`.

## Seconda mano (Antonio 15/12, 7.999.343: «si accavalla in maniera non armonica»)
Dalla foto: il tasto fisso copriva la barra di navigazione, aveva fondo nero con filo bianco fuori tema e in Home faceva doppione col «Ferma» della card.
- Ora il tasto fisso compare SOLO dove la card non si vede (scena 3D o una finestra aperta: settimana, partita, mister, intervista, momento, traguardo); in Home normale resta solo il «Ferma» della card.
- Stile del tema: fondo card, filo card, testo brand, raggio RAD.lg, ombra morbida, margini SP.lg; non intercetta i tocchi fuori dal tasto.
- Foto a 412 px: `docs/collaudo-po/ferma-salto-prima-dopo.png` (prima · dopo sopra scena · Home a corsa finita sulla finestra della partita).
- Controlli: `ferma-salto` verde (A: niente doppione + Ferma della card ferma; B: tasto fisso sopra la tela) e rosso `__CPM_NO_GFERMA` (B cade); design-system e griglia-mobile verdi.
- Non posso confermare il rendimento su un telefono vero: la posizione sopra la barra durante una scena è misurata solo sulla tela finta.
