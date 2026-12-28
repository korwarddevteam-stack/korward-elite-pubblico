# Giri 3513-3516 · scene con il loro suono, momenti di carriera, partita che si sente, fine stagione (PO-3740/3741/3742/3743)

Antonio, 28/12: «Spingi tanto su gestione audio e relativi audio, suoni e musighe».

Misure sull'uscita vera del gioco (dist-web), interruttori accesi e spenti. `npm run scene-3513`: 19/19, il rosso cade.

| Cosa | Prima | Dopo |
|---|---|---|
| Scene 3D senza alcun suono di luogo | 15 | 0: ufficio, infermeria, palestra, casa, strada, sala con gente, campo d'allenamento, cortile, contestazione |
| Contratto firmato, rinnovo, convocazione, traguardo, record | cinque jingle nel pacchetto che nessuno chiamava | suonano, con la musica che si abbassa di 10 dB |
| Righe di cronaca in una partita vera (stesso seme, 62 righe) | circa 55 mute | tiri, parate, legni, falli, cartellini, angoli, cambi con il loro suono |
| Fischietto | −4 LUFS, più forte del boato del gol (−9,5) | −13,5; la cronaca sta fra −13,5 e −24,8, il gol a −9,6 |
| Stesso colpo ripetuto | identico | intonazione ±5 %, volume ±1,5 dB, con seme (nessun sorteggio libero) |
| Fine stagione | la stessa musica di festa per chi vince e per chi retrocede | festa per titolo, promozione, Europa; tema quieto a metà classifica; tema triste con la sua sigla alla retrocessione |
| Titolo vinto, ritiro | muti | fanfara e tema della vittoria; stadio, applausi e tema dei ricordi |
| 75 s di partita vera: volume medio / attacchi netti | −19,5 LUFS / 20 | −19,0 LUFS / 28 |

- **3513**: `useScena3513(ambiente, tema)` in `src/09`, agganci in `src/16`. Tre temi nuovi: `tenera`, `ricordo`, `sfida`. Rosso `__CPM_NO_G3513`.
- **3514**: `AudioMgr.momento(k)` / `useMomento3514(k)`: contratto, rinnovo, convocazione, traguardo, record. Alla lista dei convocati anche i tamburi. Rosso `__CPM_NO_G3514`.
- **3515**: `AudioMgr.cronaca(...)`: solo in gioco fluido, al massimo un suono ogni 320 ms, tace nella partita simulata; fischio d'inizio e del secondo tempo. `ball.net` resta senza variazione (il guardiano boati-2694 ha un margine sottile). Rosso `__CPM_NO_G3515`.
- **3516**: `esito3516` in `src/16`, `useRitiro3516` in `src/09`, agganci in `src/17` e `src/18`; anche il passaggio tra i grandi ha il suo tema. Guardiano `npm run fine-3516`, 14/14. Rosso `__CPM_NO_G3516`. **Cambia una scelta precedente** (giro 316: la fine stagione tiene «The World Is Ours»): resta per le stagioni belle, non per retrocessione e metà classifica.
- **temi-2696** riparato: la scena degli autografi si apriva dietro lo sponsor, il controllo ora parte da una settimana normale.

Chi aggiunge una scena 3D chiama `useScena3513` col luogo e, se serve, il tema.

## Provenienza dei suoni nel repo pubblico

Tutti i 257 file di `assets/audio` hanno la loro riga in `LICENZE.json`, nessuna riga senza file, tutti CC0 oppure generati da noi. **Due cose da sistemare in docs:**

1. In `CREDITI-fonti.md` mancano 21 righe di terzi (sotto), non solo quelle di oggi. Fatto che non tocca il gioco: le licenze erano già registrate in `LICENZE.json`.
2. `docs/sviluppo/giro149/prima/gol.mp3` è la registrazione del vecchio gol e contiene il boato di Mixkit (licenza propria, non CC0). L'originale è già stato tolto su decisione di Antonio (giro 161b), questo campione no. Non l'ho toccato: è da togliere.

Righe pronte (licenza letta sulla pagina dell'autore alla data indicata; le tracce del 28/12 lette oggi, le altre alla data del registro e non rilette oggi):

| Suoni della folla «Match amical France-USA» (`sfx/crowd/ohh-1` e altri 4) — giro 161 | Romainbehar (Wikimedia Commons, «Own work», 9 June 2018) | CC0 1.0 | commons.wikimedia.org/wiki/File:Match_amical_France-USA_-_58241_spectateurs_-_Action_rat%C3%A9e_sur_faute_21h38.ogg, letta il 11/11 |
| Musica «Triumphant» — giro 161 (`music/awards/trionfo`) | Emma_MA | CC0 | opengameart.org/content/triumphant, letta il 11/11 |
| Musica «The World Is Ours» — giro 161 (`music/ceremony/il-mondo-e-nostro`) | Zane Little Music | CC0 | opengameart.org/content/the-world-is-ours, letta il 11/11 |
| Musica «Storm Chasers» — giro 316 (`music/ceremony/cacciatori-di-tempeste`) | Eldritch Grim | CC0 | opengameart.org/content/storm-chasers, letta il 21/11 |
| Suono «The Designer's Choice», Ambiences (`sfx/crowd/caldo-2`) — giro 161 | Nicholas A. Judy (The Designer's Choice) | CC0 1.0 | archive.org/details/Designers-Choice-Collection-Ambiences, letta il 11/11 |
| Musica «Determined Pursuit (Epic Orchestra Loop)» — giro 429 (`music/menu/429-a-orchestra`) | Emma_MA | CC0 | opengameart.org/content/determined-pursuit-epic-orchestra-loop, letta il 27/11 |
| Musica «Virtual Rush (loop)» — giro 429, non usato nel gioco (`music/menu/429-b-elettronica`) | Vitalezzz | CC0 | opengameart.org/content/virtual-rush, letta il 27/11 |
| Musica «Fever Stadium (bpm165)» — giro 429 e 2562 (`music/menu/429-c-stadio`) | MintoDog | CC0 | opengameart.org/content/fever-stadium, letta il 27/11 |
| Musica «The Ancient Legend» — giro 2696 (`music/temi/2696-vigilia`) | vitalezzz | CC0 | opengameart.org/content/the-ancient-legend, letta il 25/12 |
| Musica «A Legend Will Rise» — giro 2696 (`music/temi/2696-vittoria`) | CodeManu | CC0 | opengameart.org/content/a-legend-will-rise-orchestral, letta il 25/12 |
| Musica «Sad Orchestral Theme» — giro 2696 (`music/temi/2696-sconfitta`) | Gichco (profilo «obscure music») | CC0 | opengameart.org/content/sad-orchestral-theme, letta il 25/12 |
| Musica «At Home - Orchestral» — giro 2696 (`music/temi/2696-vita`) | Wolfgang_ | CC0 | opengameart.org/content/at-home-orchestral, letta il 25/12 |
| Musica «Prologue Theme» — giro 2696 (`music/temi/2696-presidente`) | CleytonKauffman | CC0 | opengameart.org/content/prologue-theme, letta il 25/12 |
| Musica «Cinematic percussion loop» — giro 3497 (`music/temi/2696-vigilia-b`) | Marwan Antonios | CC0 | opengameart.org/content/cinematic-percussion-loop, letta il 28/12 |
| Musica «Hero's Reprise» — giro 3496 (`music/temi/2696-vittoria-b`) | nene | CC0 | opengameart.org/content/heros-reprise, letta il 28/12 |
| Musica «A New Start (short solo piano)» — giro 3496 (`music/temi/2696-sconfitta-b`) | Wolfgang_ | CC0 | opengameart.org/content/a-new-start-short-solo-piano, letta il 28/12 |
| Musica «Silver Lining (2025 remix)» — giro 3496 (`music/temi/2696-vita-b`) | Bobjt | CC0 | opengameart.org/content/silver-lining, letta il 28/12 |
| Musica «Pirates Incoming» — giro 3497 (`music/temi/2696-vigilia-c`) | Eldritch Grim | CC0 | opengameart.org/content/pirates-incoming, letta il 28/12 |
| Musica «Happy moments (piano 1.4)» — giro 3513 (`music/temi/2696-tenera`) | Centurion_of_war | CC0 | opengameart.org/content/happy-moments, letta il 28/12 |
| Musica «Piano & Drums, positive melancholy [2:12]» — giro 3513 (`music/temi/2696-ricordo`) | Dizzy Crow | CC0 | opengameart.org/content/piano-drums-positive-melancholy-212, letta il 28/12 |
| Musica «Epic Trial» — giro 3513 (`music/temi/2696-sfida`) | Eldritch Grim | CC0 | opengameart.org/content/epic-trial, letta il 28/12 |
| Suoni di tamburi, cori, campo e ambienti — giri 2693-2695, 3494, 3513 | generati per Korward Elite | nostri: nessun campione di terzi (la sala parte dal letto CC0 `sfx/crowd/letto-2`) | tools/audio-2693/, tools/audio-3494/genera.py |

## Voci nuove

- Voce nuova: PO-3740 scene mute con il loro suono · PO-3741 sigle dei momenti di carriera · PO-3742 suoni della partita dalla cronaca · PO-3743 musica di fine stagione, titolo e ritiro.

## Prove

Verdi: scene-3513, fine-3516, regia-3493, temi-2696, crediti-254, mappa-unica, campo-2695, inno-1010, tamburi-2693, audio-149, boati-2694, test:logic, career-critical, quick-gate, staff-2576, arrivo-2560, ritorno-addio-2812, convocati-2461, presidente-2588, firma-1019, traguardi-441, gente-2580. Le prime undici della partita e delle scene sono state fatte prima del 3516, che non tocca quei punti.

Non girati: gate completo, partita-vera, audio-161/161b/172, musica-316, musica-2562, guardiani delle altre scene. Mai ascoltato a orecchio né provato su un telefono vero.
