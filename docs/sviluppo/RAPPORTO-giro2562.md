# Giro 2562 · PO-2789 · La musica della serata di presentazione

Richiesta di Antonio, 25/12 12:56: «non sempre i soliti fuochi d'artificio… si deve distinguere in generale se l'eroe gioca in una squadra piccola o un club più prestigioso».

## Prima
Un solo brano («The Storm Chasers», scelto da Antonio) per ogni club e ogni anno.

## Adesso
| Club | Un anno | L'anno dopo | Volume |
|---|---|---|---|
| piccolo e Primavera | Happy Adventure (allegro, leggero) | The World Is Ours | 0,38 |
| medio | The Storm Chasers | The World Is Ours | 0,48 |
| grande | The Storm Chasers | Fever Stadium (da stadio) | 0,60 |

Il volume di prima era 0,55 per tutti. I brani si ripetono finché la serata è aperta. Quando l'eroe arriva in un club nuovo sente l'altro brano della coppia rispetto alla serata della squadra dello stesso anno.

- Nessun file nuovo: tutti già nel gioco, licenza CC0 con pagina di origine in `assets/audio/LICENZE.json` (la licenza è quella annotata lì, non riletta oggi sul sito).
- «Fever Stadium» era una delle tre proposte per la musica del **menu** (giro 429): Antonio per il menu ha scelto un'altra. Qui è una scelta nostra: se non piace si toglie da una riga.
- «Beach Sports Theme» lasciato fuori apposta: Antonio il 27/11 l'aveva trovata non molto bella.
- Convocati, premiazioni e fine stagione tengono la musica di prima.
- «Fever Stadium» si scarica solo quando serve (986 KB) e non resta in memoria. Se non si scarica (senza rete), suona il brano di sempre.

Codice: `BRANI2562`/`brano2562`/`_suona2562` in src/09, scelta in src/18, crediti in src/17. Rosso `window.__CPM_NO_G2562` (brano unico).

## Controlli
- Guardiano nuovo `musica-2562`: licenze e file; sul sito servito i sei brani partono, si ripetono, col volume giusto, e si spengono all'uscita; chiudere la scena durante lo scaricamento non lascia musica dietro; file mancante → brano di sempre; in tre carriere (piccolo, medio, grande) per due stagioni la serata chiede il brano della sua fascia e l'anno dopo cambia. Il rosso torna al brano unico.
- Verdi: audio-149, audio-161, audio-161b, audio-172, musica-316, musica-menu-429, brusio-238, festa-882, sw-cache-120, arrivo-2560, career-critical, save-compat, testi-318, design-system, mappa-unica.
- `presentazione-2559`: rosso una volta con altri controlli in parallelo (tele grafiche 11,64 contro un tetto di 10,92 × 1,02), verde rifacendo da sola la parte B. La musica non tocca la grafica; la causa dello sforo non è dimostrata.
- `audio-161`: aggiornata la riga che cerca la chiamata alla musica, che ora porta anche il brano. Stessa regola: un solo punto.
- Rifatti i tre controlli rimasti a metà nel giro 2561, ora tutti verdi: `ingresso-206`, `occasioni-2408`, `tunnel-245`. Il primo dura 39 minuti con altri due in parallelo.
- Dopo questi controlli è entrata solo la riga del brano di riserva: rifatti musica-2562, musica-316, audio-161b, copyright.
- Non girati: gate completo, partita-vera (già verde sul 2561). Volume e scelta dei brani non sono stati ascoltati da nessuno: li giudica Antonio.
