# Giro 3143 · PO-3370 — dove si perdono i fotogrammi a nitidezza piena (solo misura)

Antonio, 27/12: «Sbaglio o la qualità del 3d è minore e più scattosa?». Poi: «tendi sempre alla nitidezza!» e «Spingi sulla
qualità, ottimizzazione e collauda».

La nitidezza ora non scende sotto 1,0 (giro 3142). Questo giro misura dove va il tempo all'ingresso in campo e negli highlights.
Nessun codice di gioco cambiato.

## Banco

- Partita vera di carriera, corpi 3D accesi, notte, telefono emulato 412x915 con dpr 2, definizione arrivata a 1,0.
- Processore x4 con CDP. Profilo CPU campionato a 1 ms, intervalli fra fotogrammi misurati in pagina.
- La scheda grafica del banco è simulata: il tempo «(program)» del profilo è quasi tutto disegno. Sul telefono quel tempo è diverso, e qui
  conta soprattutto il JavaScript.
- Sonda: `/mnt/project-files/misure/giro3143/_f3143.mjs`, copia di `fluidita-547` con `PROF=`, `WALK=1` (ingresso in campo senza
  saltarlo), `GM=1` (memoria grafica) e `R42=1` (braccio 768). Per usarla va copiata in `tests/visual`.

## Highlights (30 s, x4)

| | per fotogramma |
|---|---|
| intervallo fra fotogrammi | mediana 183 ms, massimo 550 |
| JavaScript dentro il fotogramma | mediana 28 ms, 90° 52, massimo 82 |
| cottura dei volti fra un fotogramma e l'altro | mediana 8 ms, massimo 88, in tutto 1,6 s su 27,7 |

Sui 27,7 s del profilo, 18,1 s sono disegno simulato. Il JavaScript è diviso fra disegno three.js (`_disegna1525`, 2,6 s),
corpi (`_updateAvatarMixerLod` 2,1 s, di cui mixer 1,1 e postura/spalle 0,6) e cottura dei volti (`_msg534`, 1,8 s).

Nessun fotogramma lungo dipende da un pezzo di codice solo: i picchi sono disegno.

## Ingresso in campo (45 s di inno e fila, x4)

| | per fotogramma |
|---|---|
| intervallo fra fotogrammi | mediana 417 ms, 90° 500, massimo 1.100 |
| JavaScript dentro il fotogramma | mediana 117 ms, 90° 148, massimo 314 |
| cottura dei volti fra un fotogramma e l'altro | 166 fette, mediana 39 ms, 90° 63, massimo 141; in tutto 6,0 s su 49 |

L'ingresso pesa più del doppio di un highlight. Le voci principali:
- disegno simulato: 25 s su 49;
- disegno three.js (`_disegna1525`): 7,2 s;
- **cottura dei volti (`_msg534`, `_cuoci470g`): 6,3 s.** È la voce di codice più grossa. Durante l'ingresso i volti stanno ancora
  cuocendo: la regola del giro 2170, che ferma la cottura negli highlights, non vale in `walkout`. Questo spiega anche perché
  all'ingresso possono comparire teste non pronte, cioè i volti neri prima del giro 3182 dell'altro thread;
- matrici di scena (`updateMatrixWorld`): 3,7 s;
- mani della fila e dei bambini (`_mano2150`, `_filaSu2150`, `_tieni1108`): circa 2,6 s.

## Memoria grafica in partita (highlights)

Conteggio fatto agganciando `texImage2D`/`texStorage2D` e stimando i byte da dimensioni e formato. È approssimato: le scritte delle
maglie sono contate a 4 byte per punto, ma ne usano 2-3.

- immagini sulla scheda: **circa 150 MB**, 370 trame;
- tela del gioco: 410x850 a definizione 1,0;
- renderbuffer: 5 MB.

Le voci maggiori:

| voce | MB |
|---|---|
| corpi CGTrader, mappe 1024x1024 (5) | 26,7 |
| tele dei volti 512x512 (32, parte come uniform dello shader) | circa 42 |
| stadio (cartelloni, nomi, bandiere, fasce) | circa 20 |
| scritte delle maglie 256x256 (44) | circa 11 (sovrastimato) |
| texture delle ossa 32x32 (132) | 2 |

Le tele dei volti contano per circa un quarto. Sono 32 tele da 512 per 22 giocatori più il resto: la cache delle teste le tiene
caricate tutte. Che sia la memoria grafica a far perdere le trame sul telefono di Antonio resta un'ipotesi: non confermato sul telefono.

## Candidati, nessuno fatto (nitidezza piena come chiesto)

1. **Cottura dei volti durante l'ingresso**: è la voce di codice più grande dell'ingresso, e i volti dovrebbero arrivarci già
   pronti. È il terreno del thread «Far trovare i volti già pronti»: gliel'ho passata.
2. **Tele dei volti non inquadrate** tolte dalla scheda grafica (`dispose` della trama, tela tenuta): meno memoria grafica, ma ogni
   ritorno costa un nuovo caricamento. Da misurare prima su più partite.
3. Mani della fila (2,6 s su 49 all'ingresso): calcolate a ogni fotogramma per tutti, anche per chi è fuori quadro.

Non confermato sul telefono.
