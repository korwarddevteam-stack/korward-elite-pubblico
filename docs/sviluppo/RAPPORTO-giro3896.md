# Giro 3896 · PO-4123 · sotto «Si entra in campo» si ridisegna solo l'attesa

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Dove vanno i secondi (banco, processore 4 volte più lento)
- Prima partita in assoluto: 45-50 s (gesti circa 8,5, che poi restano sul disco; maglie 4,3; panchina 3,8; bambini 1,9).
- Chi ha già giocato: circa 32 s, senza una voce grossa. Formazione 6, primo fotogramma di prova 4,3, panchina 3, React 2,3, ricontrollo dei materiali 1,8, riflesso e stadio 1,8, pose sedute 1,5, volti 1,5.
- Velocità normale: 16,5-17 s, di cui 7,4 sono la lettura della tela del banco (grafica software), che su un telefono non c'è.

## Che cosa cambia
1. La percentuale dell'attesa ridisegnava l'intera partita a ogni passo: ora si ridisegna solo l'attesa (`Tic3896`, src/15).
2. Il contatore nascosto dei fotogrammi (907) ridisegnava la partita anche quando non si vede: ora scrive solo se è mostrato.
3. Il contatore di chi salta l'ingresso (`setHoldTick`) faceva lo stesso.
4. I materiali si ricontrollavano ogni secondo mentre il campo si preparava: ora aspettano che sia pronto (src/12), e poi il controllo si fa una volta per intero.

## Misura
Quattro coppie alternate, chi ha già giocato, processore x4, dal tocco al campo: verde 24,7 · 28,7 · 26,5 · 31,7 s (media 27,9); rosso 33,1 · 35,7 · 34,7 · 39,3 (media 35,7). Il verde vince in tutte e quattro. La quarta coppia aveva un'altra sonda accesa. Le coppie sono state fatte prima della correzione 3.
A velocità normale la differenza è dentro il rumore: 16,5-17,5 contro 17,0 s (prove singole).

**Seconda partita nella stessa sessione** (percorso vero, velocità normale, due corse): prima partita 13,0 e 11,8 s, seconda 10,3 e 9,3 s. Dei 9,3 s, 5,7 sono l'attesa che la scheda grafica finisca i disegni di prova (`readPixels`): sul banco la grafica è software. Il lavoro del gioco è circa 3 s, diviso in voci da 0,1-0,6 s: nessuna voce grossa da accorciare. A CPU x4 la seconda partita non è stata misurata.

**Non misurato:** telefono vero.

## Regola
Sotto l'attesa niente `setState` di LiveMatch per far avanzare qualcosa: si passa da `_tic3896()`.

Rosso `__CPM_NO_G3896`, guardiano `npm run attesa-leggera-3896` (verde 10 ridisegni della partita, rosso 39).
