# Giro 991 · PO-1191 — La fila degli autografi sembrava una squadra in posa

**Segnalazione (Antonio, 15/12 14:12, foto dal telefono, Primavera, «Vai al prossimo momento»):** «Ma che cos'è sto schifo??»

## Riprodotto (412x915, salvataggio Primavera n. 19, corpi accesi)
- I sei «bambini» erano corpi adulti rimpiccioliti (1,16-1,38 m, testa x1,14) con la **divisa completa** e il **tuo numero anche sui calzoncini**: sei 19 uguali all'eroe = una squadra, non dei tifosi.
- Nella foto ricordo stavano **davanti all'eroe**, più vicini alla camera: a schermo alti 0,19-0,20 contro 0,24 dell'eroe, quindi sembravano adulti e l'eroe un gigante.
- L'eroe aveva la clip del selfie: posa storta, braccio tirato, corpo che si abbassa (testa a 1,62 m invece di 1,74).
- Fuori dal quadro due bambini su sei nella foto; piazzale spoglio.

## Correzione (src/16, `AutografiStage883`, interruttore `_g991`)
- Bambini **vestiti da tifosi**: magliette del club o colorate, pantaloncini da passeggio, calzini bianchi, scarpe da ginnastica, **nessun numero**; 1,02-1,22 m, testa x1,32, corporatura stretta.
- Foto ricordo: bambini **ai lati dell'eroe alla sua profondità**, camera un passo indietro: tutti e sei nel quadro.
- Eroe che **applaude** al posto del selfie.
- **Piedi a terra** a ogni fotogramma (suola della posa ferma misurata al montaggio).
- Piazzale: bandiere del club, cartello «AUTOGRAFI», tavolino coi fogli (tolto nella foto di gruppo), vasi.

## Misure (testimone `__CPM_AUT883._mis()`)
| | prima | dopo |
|---|---|---|
| testa bambini / eroe (fila) | 1,19-1,21 / 1,74 (0,69) | 1,10-1,12 / 1,77 (0,63) |
| a schermo bambini / eroe (foto) | 0,19-0,20 / 0,24 (0,85) | 0,15-0,16 / 0,25 (0,63) |
| numeri dei bambini | 19×6 | nessuno |
| bambini nel quadro (foto) | 4/6 | 6/6 |
| piedi eroe / bambini | — | 0,04 / 0,03 m |

## Guardiani
- **Nuovo** `npm run autografi-991` (412x915, GLB): S scala · P piedi a terra · N numeri/vestiti · T bambini nel quadro. Verde 0 guasti; rosso `CPM_ROSSO=1` (`__CPM_NO_G991`) cade su S, T, N → vede il difetto. Riga in ci-runner accanto ad autografi-883.
- `autografi-883` aggiornato (C: nessun bambino col tuo numero; D: clip `rohr-standing-clapping`): verde, pelle 7,3 ≤ 12.
- test:logic verde · save-compat 15/15 · mappa-unica verde · check-src ok.
- Non girati: gate 14/14, partita-vera, career-critical (scena di carriera solo 3D, nessun campo di salvataggio nuovo).

## Limiti dichiarati
- I volti dei bambini restano visi adulti (nel pacchetto non esiste un corpo da bambino): la testa più grande e i vestiti li fanno leggere come bambini, non li rendono tali.
- Il «sospeso» della foto di Antonio non l'ho riprodotto come quota dei piedi (l'eroe di prima stava a terra sul banco): era il selfie che abbassava e torceva il corpo. Il rimedio piedi-a-terra vale per ogni clip.

Foto prima/dopo: `giri/giro991/autografi-prima-dopo.jpg` (cartella del progetto).
