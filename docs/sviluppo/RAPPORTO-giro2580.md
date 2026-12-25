# Giri 2580-2581 / PO-2807-2808: due scelte con la gente si vedono in 3D

**Richiesta** (Antonio, 25/12 12:01): «Le scelte nell'ufficio o con la gente devono anche mostrare ogni tanto, oppure per determinate cose, delle scene 3D che fanno vedere la conseguenza.»

## Cosa vede il giocatore
- **Murale (2580).** Al murale dei tifosi scegli «Vado di persona»: cade il telo e sul muro c'e' il tuo ritratto dipinto, col tuo numero, il cognome e i colori del club. Poi l'eroe con la mano sul cuore in mezzo a cinque tifosi. Due disegni diversi. Col video di ringraziamento non parte niente.
- **Accademia (2581).** Quando la fondi, nell'Ufficio o dalla scelta della settimana, si aprono i cancelli e i ragazzi entrano di corsa. Ogni livello ha il suo posto: campetto con spogliatoio, centro tecnico, convitto. Sull'insegna il nome vero dell'accademia.
- 7,8 secondi, «Salta» sempre presente. Regia comune `registraScene2569`: se la settimana e' gia' piena la scena aspetta.

## Come funziona
- src/16: `AMB2576.murale`, `AMB2576.accademia`, `TESTI2580`, `GenteScena2580`, chiavi `gente.murale` e `gente.accademia1/2/3`. Corpi, volti, ragazzi (`bimbo1108`) e ambiente sono quelli gia' nel gioco: nessun file nuovo.
- src/18: `scenaGente2580`, chiamata da `wi_murale`, `wi_scuola_calcio`, «Fonda» e «Compra». Nessun campo nuovo nel salvataggio. Rosso `__CPM_NO_G2580`.

## Testi dello staff (richiesta del thread sulle informazioni ridondanti)
Tolte da staff, secondo test e investimento le cifre e le etichette gia' scritte sul tabellone o sullo schermo della scena. `staff-2576` e `prova-2579` cercavano le vecchie frasi: ora controllano il numero nella scena e che il testo non lo ripeta.

## Misure
| Cosa | Valore |
|---|---|
| Chiamate di disegno | murale 72, accademia 63 / 77 / 79 (tetto 100) |
| Aperture e chiusure di fila | 30 e 30, contesto grafico sempre chiuso |
| Memoria dopo ogni giro | 23,2 · 23,3 · 23,3 MB, 1.323 oggetti di scena |
| Polsi accademia | al massimo 31 gradi; mani e gomiti guardati ingranditi da tre lati |
| Polso dell'eroe al murale | 47 gradi, mano sul cuore: la posa piu' piegata |

## Controlli
Verdi: gente-2580, prova-2579, scelte-2569, regia-2593 e mappa-unica (verde e rosso); staff-2576 e memoria-2576 (verde e rosso); design-system, save-compat, career-critical, test:logic, tripath-chokepoint; ricomposizione identica.
**Non fatti:** gate completo, partita-vera, telefono vero.
