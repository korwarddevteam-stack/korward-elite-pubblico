# La scheda delle scelte in partita, nella grafica «Il filo»

Voce nuova: la scheda del mister (e di compagni, avversari, arbitro) durante la partita passa alla grafica nuova. Numeri di giro e PO dal treno.

Richiesta di Antonio (1/1/2027, con la foto della scheda all'81'): «Rivedi questa schermata, è rimasta olf style».

## Cosa cambia
- `src/15-live-match.jsx`: `PopFilo919`, resa da `PopScelta919` quando il filo e' acceso. Volto grande nello stadio del club, nome, minuto, frase, barra del tempo, scelte coi due righi Premio/Rischio incolonnati (affiancati da 900 px).
- Testi, scelte, effetti, tempi e posizione al centro: invariati. Etichette `data-cpm` conservate. Col filo spento resta la scheda di prima.
- Ritirata: `window.__CPM_NO_MISTERFILO=1`. Gancio solo collaudo: `window.__CPM_POP919` (sotto `?cpmtest=1`).

## Misure
- `npm run mister-filo` (nuovo, nella riga `src/15` della mappa): 13 schede x 4 schermi (360x640 e 384x758 col testo +30%, 412x915, 1280x720), 52 su 52 dentro lo schermo; rosso 52 su 52 cadute (il rosso non e' stato rigirato dopo l'ultimo ritocco alle altezze).
- Partita vera col filo acceso, testo +30%: 360x640 scheda 54-586 su 640; 384x758 scheda 155-603 su 758.
- Verdi: design-system, test:logic, tema-unico, griglia-mobile, save-compat, career-critical, mappa-unica.
- NON giudicato: `pop-1647` a 360x640 (la partita «Censo360» non fa comparire la scheda entro 400 s, due giri su due; 384x758 verde). La scheda vecchia, che quel guardiano misura, non e' stata toccata; non verificato se cada anche su main.
- NON girati: gate completo, partita-vera, mister-578 e pop-1301 (segnati come rossi gia' su main).

Attenzione: sotto `?cpmtest=1` `CPM_FILO=1` da solo NON accende il filo; serve `window.__CPM_G2794=1` (dopo `openMatch`, perche' il percorso dei provini ha testi diversi).
