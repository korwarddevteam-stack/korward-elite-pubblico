# Giro 2560 · PO-2787 · la presentazione dell'eroe quando cambia squadra

Richiesta (Antonio, 25/12 12:56): «si deve distinguere in generale se l'eroe gioca in una squadra piccola o un club più prestigioso».

**Prima:** la stessa pagina di riquadri per tutti i club. **Ora:** una scena 3D in tre riprese (stadio e festa · la maglia vista da dietro · il saluto), a schermo intero, con «Salta».

| | piccolo | medio | grande |
|---|---|---|---|
| gente (min · mediana · max, 252 club × 6 arrivi) | 453 · 585 · 746 | 5.392 · 6.839 · 8.600 | 17.831 · 42.848 · 69.907 |
| feste | merenda, furgone, palloncini, sagra | coriandoli, fumogeni, palco, palloncini | droni, tifo, luci, palco |

- Cognome e numero dell'eroe su striscioni, schermo e droni. Nel club grande la gente cresce con forza e popolarità; in prestito ne viene meno.
- Mai i fuochi, mai la festa della squadra dello stesso anno, mai quella dell'arrivo precedente (campo `arrivi2560`, facoltativo, nessun cambio di SAVE_VERSION).
- Frase del mister, atmosfera e tipo di contratto stanno dentro le riprese. La pagina di prima resta con movimento ridotto, senza grafica 3D e come rosso (`__CPM_NO_G2560`).
- Firma e visite mediche passano prima; la scena si monta quando sono finite.

**Costo** (triangoli · disegni, contro la serata della squadra di prima del 2559): Salernum 95.401 · 163 contro 234.489 · 211; Genova 126.789 · 153 contro 357.242 · 234; Zebre 191.155 · 175 contro 610.466 · 246.

**Prova da giocatore:** salvataggio con offerta vera, tasti toccati a 384×758 col testo al 200%: Accetta, firma, visite, tre riprese, ritorno alla carriera. Nessun tasto coperto, mai due scene insieme. Guardata anche in orizzontale.

**Difetto trovato e corretto durante il giro:** nella pagina di riserva il tasto finale passava l'evento del tocco e finiva nel salvataggio (visto da testi-1601).

**Controlli verdi:** arrivo-2560 (nuovo, bracci A B C D e rosso), presentazione-2559, -142, -1179, -1758, -200, serata-314, -492, -vicino-2449, storia-1537, testi-1601, firma-1019, infermeria-1018, design-system, testi-318, griglia-mobile, career-critical, stadi-1239, folla-499, save-compat, test:logic, copyright.
presentazione-2559 era uscita rossa una volta: leggeva solo 220 caratteri, coperti dalla scritta di caricamento; ora ne legge 420.
**Rosso:** budget-1631, 6 sfori di millisecondi su scene di partita, girato insieme ad altri due controlli; in partita questo giro non cambia niente. Rifatto da solo: vedi RAPPORTO-giro2561.
**Non girati:** gate completo, partita-vera, pelle-240, web-237.

## Aggiunta: la memoria quando la scena si chiude (25/12 sera)
Guardiano nuovo `memoria-2560`: sei arrivi (piccolo, medio, grande) aperti e chiusi quattro volte, 24 aperture nella stessa pagina.

| | Memoria | Oggetti 3D | Scene in memoria |
|---|---|---|---|
| prima di aprirla | 7,3 MB | 49 | 0 |
| scena aperta (grande club) | 32,6 MB | 769 | 1 |
| chiusa, prima della correzione | 29,3 MB | 764 | 1 |
| chiusa, dopo la correzione | 18,2 MB | 210 | 0 |

- Trovato un difetto del giro 2559, valido anche per la serata della squadra: il testimone `__CPM_PRES2559` portava il passo della festa e teneva in memoria l'ultima scena (una sola, non cresceva). Ora la chiusura lo libera. Parte dei numeri di prima veniva anche da ganci che esistono solo sul banco e che il guardiano ora toglie: quanto pesasse il solo difetto nel gioco non è misurato a parte.
- Dal primo al quarto giro: 18,0 → 18,2 MB, 210 oggetti fissi, nessun contesto grafico aperto, nessuna tela. I circa 11 MB in più rispetto all'inizio sono le scorte comuni (corpi, volti, movimenti) che restano pronte per le altre scene.
- Braccio rosso (chiusura del contesto tolta): visto, 5 contesti rimasti aperti.
