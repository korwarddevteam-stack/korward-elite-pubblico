# Giro 3587 · PO-3814 — il montaggio della scena 3D nascosta si fa a pezzi

Voce nuova (coordinatore, 28/12 sera): fra le attese della partita, l'unico fermo che si vede davvero è il cartellino prima della partita, subito dopo «Gioca vs».

## Misura della causa
Profilo della CPU dal tocco su «Gioca vs» fino alle formazioni, con carriera vera e interfaccia vera (filo acceso), a CPU x4:
- l'effetto di montaggio di `ThreeMatchView` (src/12, circa 22.000 righe) gira come **un solo compito di 3,99 s**;
- dentro quel compito: `buildStadium` 1,01 s, codice dell'effetto 1,06 s, `luce1676` 0,17 s, `panorama2508` 0,16 s, `coppa1750` 0,11 s, poi panchine, striscioni e LED;
- per tutto quel tempo il cartellino è fermo e un tocco su «Gioca la partita» aspetta. Fotogramma più lungo: 5,0 s; le formazioni arrivano 8,6 s dopo il tocco.

## Correzione (src/12)
- Il corpo del montaggio diventa un generatore (`_gen3587`). `_corre3587` lo fa avanzare a pezzi di al massimo 40 ms e fra un pezzo e l'altro (`setTimeout 0`) lascia passare fotogrammi e tocchi.
- I punti di cessione sono 28 `yield`, inseriti da uno script (`/mnt/project-files/misure/giro3587/tr.cjs`) prima delle istruzioni del corpo:
  - circa ogni 60 righe;
  - sempre attorno a stadio, fondale e luce;
  - **solo fino al blocco dei corpi GLB** (`if(_useGLB){const _hideProc…`), compreso.
- Da lì in poi partono caricamenti con `.then` e timer: fra due pezzi potrebbero leggere costanti non ancora dichiarate. Quel tratto resta quindi in un pezzo solo, che misura circa 1 s.
- Se la partita si smonta a metà, il montaggio si finisce subito e poi si pulisce come prima.
- Rosso `__CPM_NO_G3587`: tutto in un colpo come prima. Testimone `__CPM_W3587` {pezzi, max, fine, t0, dur}.

## Misure (CPU x4, 412 px, salvataggio di carriera, filo acceso, tocchi subito, bracci alternati)
| | fotogramma più lungo dopo «Gioca vs» | dal tocco alle formazioni | dal tocco al campo |
|---|---|---|---|
| nuovo | 1,30 · 1,63 · 1,14 s | 4,4 · 4,5 · 2,7 s | 34,8 · 33,7 · 28,9 s |
| di prima | 5,00 · 3,09 · 3,73 s | 8,6 · 4,7 · 6,6 s | 40,2 · 30,6 · 34,0 s |

- Le colonne del fermo e del tocco non si sovrappongono.
- Il tempo fino al campo si sovrappone, quindi non si allunga. La partita non parte mai in 2D: il velo aspetta il 3D come prima.
- Il pezzo più lungo resta `buildStadium`, che è una sola funzione di src/11: 1,0-1,3 s a x4. Il prossimo passo possibile è farlo a pezzi.

Non confermato sul telefono.

## Guardiano `npm run montaggio-3587` (riga src/12-|13-)
Banco v2 412x915, corpi accesi, `__CPM_COMEVERO703`, CPU x4.
- **Verde:** almeno 5 pezzi, il pezzo più lungo sotto il 60% del montaggio, il fotogramma più lungo del tratto sotto il 70%, nessun errore di pagina.
- **Rosso:** un pezzo solo.
- Ultima corsa: verde 8 pezzi, il più lungo 1140 ms su 4280 ms, fotogramma più lungo 1348 ms; rosso 1 pezzo da 2576 ms, fotogramma 3463 ms.

## Fuori ambito
- Il contenuto del montaggio è invariato: stesse istruzioni nello stesso ordine.
- Il pezzo dei corpi GLB e `buildStadium` restano interi.
- Sonde e profili sono in /mnt/project-files/misure/giro3587/.
