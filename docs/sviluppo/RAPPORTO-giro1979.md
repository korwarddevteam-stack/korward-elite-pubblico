# Giro 1979 · PO-2206 · il ritmo degli highlight in una partita intera

Voce nuova: «Ritmo degli highlight: niente lampi, niente camera che frusta, niente tempi morti».

**Misura.** Sei partite intere (semi 21-26, 384x758, corpi accesi) a passo fisso di 33 ms: per ogni fotogramma camera disegnata, nero dello stacco, eroe sul quadro.

| Difetto | Prima | Dopo | Causa |
|---|---|---|---|
| Primo fotogramma dell'highlight | nero 0 (si vedeva la scena vecchia spostata) | nero pieno | l'animazione dello stacco partiva da opacita' 0: `blackCutPieno` (src/00, src/15) |
| Uscita dal primo piano d'apertura | 70-104 u/s | ~41-50 u/s | salita di 0,8 s tutta in coda: ora 1,25 s e curva piu' lineare |
| Inizio dell'esultanza | 254 gradi/s | 123 | la camera girava attorno all'eroe a velocita' fissa: ora parte piano, frena prima di fermarsi |
| Finali sull'eroe | 150-170 gradi/s | 113-133 | tetto di velocita' del giro |
| Palla persa alle spalle dell'eroe | fino a 249 gradi/s, eroe schiacciato sul bordo | 145 | regia 241: passo del giro limitato, con partenza morbida |
| Eroe fuori dal quadro mentre conduce palla | 1,1 s | 0 | lo zoom sul portiere (948) leggeva la bandiera della parata dell'azione PRIMA |
| Tiro del compagno respinto | 5,0-5,6 s sulla schiena del compagno | 3,3-4,0 s | si aspettava il riquadro dell'esito, che arriva ~4 s dopo |

Restano voluti: scatti brevi (4-10 fotogrammi, 150-156 gradi/s) nel momento del tiro. Nessun disegno in piu': cambia solo dove sta la camera. La fluidita' su telefono vero non e' misurabile qui.

**Guardiano** `npm run ritmo-1979` (~2 min): partita intera seme 23, verde + rosso `__CPM_NO_G1979`.
Verde: nero 1 · uscita 41 u/s · giro 152 gradi/s · fuori quadro 0 s. Rosso: nero 0 · 296 · 1759 (lo stacco a vista) · 1,12 s.

**Rigirati verdi:** apertura-1976, primo-piano-1700, gol-diversi-1977 (prima rosso: la partenza dell'esultanza era troppo lenta, ritarata), compagno-1807, fallita-1803, finale-1801, intervento-1800, difesa-persa-1975, contrasto-1978, festa-libera-1806, cross-finale-1802, esultanza-fronte-1413, test:logic, mappa-unica; camera-241 solo braccio verde su gi55/77/21 (gi77 verde alla ripetizione).
**Non chiusi:** freccia-1276 verde nel braccio verde, il braccio rosso non e' finito nel tempo massimo. Gate completo non girato da qui (lo copre il treno).
