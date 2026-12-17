# Giro 1058 (PO-1261) — rassegna finale delle schermate

## Misura
Griglia mobile (`tests/visual/griglia-mobile.mjs`, Chromium headless, tema unico) su 14 schermate a 360·375·390·412·430, più 17 schermate (con HUD in gioco, HUD con la scelta, post-partita) a 412 e a PC 1280.
- Overflow orizzontale: 0 ovunque. Testo sotto 10 px: 0 su 2061. Contrasto sotto soglia: 0 su 2022. Bersagli del dito sotto 44 px (estensione `::before/::after` compresa): 0.
- NUOVO (aggiunto alla sonda): **testi tagliati** senza puntini = 0 su tutte le schermate e larghezze; con puntini voluti = 1 (Nazionale a 360). **Scorrimenti annidati**: solo lo scorritore principale, più due voluti (lista dei 200 club in Creazione, velo Impostazioni).
- Corretto anche lo strumento: a 1280 la pagina si apriva in modalità «telefono» (isMobile); ora sotto 900 px è telefono, sopra è PC.

## Difetti riprodotti
Nessuno che meriti una correzione al gioco.
- Fondi a gradiente (partita): 1 nodo a 2,92:1 contro 3, la sigla «POL» a 27 px nello stemma. È un falso positivo della sonda: lo stemma disegna la sigla con un contorno di 2,6 px a contrasto (`paintOrder stroke`) che la misura non vede. Non tocco lo stemma.
- Home a 360x800: lo scorritore è 807 px contro 800 (7 px di scorrimento). Su un telefono vero con la barra del browser la pagina scorre comunque: non lo considero un difetto e non lo tocco.
- Occhio da designer sulle schermate a 360 (Agente, Profilo, Club, Home, Calendario, Ufficio): gerarchia e riquadri coerenti. Nello Staff privato di Ufficio il testo esplicativo sta in una colonna stretta e va a capo su molte righe: è leggibile, lo segnalo ma non ho una misura che lo dichiari difetto.

## Cosa NON cambia
Nessun file del gioco (src/), nessun GAME_VERSION, nessun docs/governo.

## Controlli
griglia-mobile uscita 0 (due corse) · taratura 14/14 · design-system verde. NON girati: catena completa, career-critical (non tocco gioco).

## Non posso confermarlo
Overlay raggiungibili solo in stati particolari (esonero, firma, sorteggio, infermeria) e scene 3D: non coperti dalla griglia. Il tocco col pollice su telefono vero e la barra di sistema restano fuori dalla misura (dichiarato nella sonda).
