# Rapporto: cena col presidente rifinita

Voce nuova: rifinitura della scena 3D della cena col presidente (`DiscorsoStage2588`, src/16).

Richieste di Antonio, 30/12/2026: «Ok il primo migliora la scena della cena con il presidente»; «I dettagli non sono curati».

## Cosa cambia
- Tavola: tovaglia con caduta, runner del colore del club smorzato, piatti col cibo (ravioli, tagliatelle, arrosto, insalata), posate, tovaglioli, calici da vino e da acqua, bottiglie con etichetta, cestino del pane, candele, fiori, oliera; a Natale panettone.
- Stanza: mattoni, zoccolatura, porta a pannelli, lavagna col menu, applique, orologio; bancone con bottiglie. Sedie in legno e cuscino.
- Persone: abiti diversi (giacche e maglie di lana), chi parla col vicino, sguardi, sorrisi, mani sul tavolo; il presidente parla a testa alta; brindisi con sei tempi diversi. Un secondo in piu' sulla tavolata.

## Interruttore
`window.__CPM_NO_CENA3900` riporta la scena di prima.

## Misure
- `presidente-2588`: verde 8/8 sul codice finale; il rosso cade su Natale, conforto e grazie. Copre anche questa scena (memoria, scatti, volti): nessun guardiano nuovo.
- Banco (grafica via software, NON un telefono), prima -> dopo: apertura 3,7-4,2 s -> 5,0-6,5 s; volti pronti 6,7-7,8 s -> 8,3-10 s; fotogrammi al secondo 4,1-4,2 -> 2,4-3,0; chiamate di disegno 64 -> 75; triangoli 107.224 -> 207.106; geometrie 48 -> 66; trame 53 -> 63.
- Sonda: `tests/visual/cena-presidente.mjs` (foto, ingrandimenti, video, misure).

## Alleggerimento (stesso aspetto)
- Millisecondi per fotogramma sul banco (grafica software, non un telefono), a 1 / 4 / 7,5 / 13 s: scena vecchia 291/195/214/300; nuova prima dell'alleggerimento 362-373/256-268/343-351/406-435; dopo 371-380/252-262/330-331/407-416. Guadagno piccolo (0-5%); triangoli a schermo 255.000 -> 240.000. Apertura circa invariata: 5,3-5,6 s contro 5,1-5,8 (scena vecchia 3,4-4,0).
- Gia' vero dall'inizio: oggetti uniti in poche maglie, nessuna luce proietta ombre. I corpi costano quanto prima: il di piu' e' la stanza (pareti, tavola, vetri, aloni).
- Tenuto: maglia a parte per la parete del banco (fuori quadro non si disegna), disegno in ordine tavola, persone, stanza; meno triangoli su borchie, petali e grani.
- Scartato perche' NON fa guadagnare: luce calcolata sui vertici (Lambert) per mobili, piatti e figure; un materiale a due facce unico; le persone disegnate per prime (insieme agli altri due tentativi: piu' lento di circa 40-50 ms).
- Maniche del presidente: `snellisci3900` da 0,84 a 0,70.

## Preparata dietro la Home, a pezzi
Voce nuova: sala della cena costruita a pezzi mentre il giocatore e' nella Home.
- I 5,3-5,6 s d'apertura scritti sopra sono la scena montata A FREDDO, senza passare dalla Home. In carriera la cena si prepara gia' di nascosto (giro 3489, chiave `presidente`): dal tocco si vede in 0,5-0,7 s, come la scena vecchia (0,5-0,6). A freddo si apre solo se si tocca nei primi 8-11 s dalla comparsa della card (la scena vecchia era pronta in 7-9).
- Restava il montaggio della sala in un colpo solo: 148-178 ms. Ora `DiscorsoStage2588` e `apparecchia3900` sono generatori (`_monta3739`): 27 pezzi, il piu' lungo 18-28 ms. I pezzi cedono solo prima che partano i corpi.
- Fermo piu' lungo della Home durante tutta la preparazione, CPU x4: 0,69-0,79 s, uguale alla scena vecchia (0,74): e' la prima resa sulla grafica simulata del banco, non la costruzione della sala.
- Memoria: tre cene preparate, viste e chiuse: 33 / 33 / 34 MB, nessuna sala piena rimasta.
- `presidente-2588` verde 8/8. `pronta-3489` intera: una corsa interrotta al caso K (tocco sulla card scaduto dopo 20 s, causa non trovata), la corsa successiva tutta verde, e verde anche la versione di prima.
- Guardiano `npm run cena-dietro` (T tempo, P passo, S sala identica, X buttata a meta', M memoria); braccio rosso `__CPM_NO_G3739`.

## Non girato
`fluida-2588`, catena generale (al treno). Il costo sul telefono non e' misurato: il disegno pesa di piu', da provare su un dispositivo vero.

## Residui
Piccole scaglie sul gomito delle maglie a ingrandimento estremo. Nella sonda, tornando indietro nel tempo dopo il brindisi i flute restano dove stavano le mani: difetto della sonda.
