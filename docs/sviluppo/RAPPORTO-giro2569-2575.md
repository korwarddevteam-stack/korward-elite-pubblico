# Giri 2569-2575 (PO-2796-2802): le scelte di vita in 3D

- Antonio 25/12 13:01: «Le scelte nell'ufficio o con la gente devono anche mostrare ogni tanto, oppure per determinate cose, delle scene 3D che fanno vedere la conseguenza».
- Antonio 25/12 14:20: «Mi raccomando alle braccia, la scena con il neonato c'è un braccio storto».

| Giro | Cosa vede chi gioca | Rosso |
|---|---|---|
| 2569 | registro delle scene: prima volta e momenti importanti, mai due di fila, si salta con un tasto, il resto resta in coda | `__CPM_NO_G2569` |
| 2570 | casa al mare con chi esiste nella carriera (compagna, figlio, padre) | `__CPM_NO_G2570` |
| 2571 | matrimonio in comune, chiesetta o terrazza sul mare, con compagni di squadra veri come invitati | `__CPM_NO_G2571` |
| 2572 | nascita: l'eroe col neonato in braccio, la compagna accanto | `__CPM_NO_G2572` |
| 2573-2575 | casa, villa, tenuta, tre auto, tre barche, ristorante: ognuno col suo bene in scena | `__CPM_NO_G2573` |

## Braccia (stessa giornata, dopo la segnalazione)
- Causa: bersagli delle mani scritti a occhio, fuori dalla portata del braccio (0,44 u): gomito teso a 171-180 gradi, polso fino a 101. Nella nascita la mano sinistra di lei finiva a mezz'aria dietro di lui.
- Ora: neonato con la testa nell'incavo del gomito e mani col palmo in su, quote prese dalla spalla dell'eroe (`spalla2570`, vale per ogni statura); `abbraccia2570` = braccio attorno alle spalle di lei, che segue il corpo di lei; `manico2570` = mano chiusa sul manico della carrozzina; saluto col gomito sotto la spalla; mano sulla nuca o sulla spalla del figlio secondo la statura.
- Chi aggiunge una persona a queste scene aggiunge il caso in `braccia-vita-2570.mjs`: polso <= 50, gomito mai sotto 50 ne' rovesciato, almeno 10 cm sotto la spalla, teso solo se pende. 16 casi verdi; rosso `__CPM_NO_BRACCIA2570`.

## Seconda revisione (coordinatore e thread delle braccia, 25/12 14:47)
- Mano di lui: il polso sta sopra e dietro la spalla di lei e le dita la seguono (prima il verso della piega era assente e la mano sporgeva); `braccia-vita-2570` misura anche questo (polso entro 12 cm dall'articolazione: 9,2).
- Neonato: le due mani si muovono col fagotto (`PRESA2572`, punti nel riferimento del fagotto). Viso rifatto: una sola superficie liscia con occhi, labbra e rossore dipinti, al posto dei pezzi appoggiati che facevano rughe.
- Sorriso (`sorride2570`): gli angoli della bocca salgono di 5 mm sulla testa della scena, solo nelle quattro scene della vita privata. Il papa' guarda il figlio, alza gli occhi a meta' scena e torna su di lui. Lei non sorride: il suo modello non ha la testa 470.
- Casa e ristorante: camera finale piu' vicina e centrata, movimento in 5,2 s. Municipio: colori della citta' (il club) e bandiera del Paese del club (`NAZ2571`).

## Guardiani
`scelte-2569`, `vita-2570` (dal tasto vero; `CPM_CASO=altro` per il resto della vetrina), `braccia-vita-2570`. Verdi col rosso che separa. Tara dei volti: `tara-2570.mjs`.
Prima dell'unione col 713: matrimonio-708, acquisti-528, acquisti-759, impegni-863, ufficio-1258, save-compat, design-system, career-critical, griglia-mobile verdi.
Dopo l'unione, rifatti: scelte-2569, regia-2593, vita-2570, braccia-vita-2570, mappa-unica.
Memoria: otto aperture e chiusure di fila, 19-22 MB stabili, nessuna tela rimasta. Non provato su un telefono vero.

## Terza revisione (25/12, pomeriggio): lei è viva

- **Prima:** nelle scene con la compagna lei stava rigida, braccia lungo i fianchi, sguardo in camera, nessuna espressione.
- **Sorriso** (`sorrideDonna2570`): gli angoli della bocca del suo modello salgono di 5,6 mm e si allargano, le guance si alzano. Si copia la geometria del viso di quella scena, che si libera alla chiusura.
- **Braccia** (`tiene2570`): in coppia tiene una mano sul petto di lui e un braccio dietro la sua vita; col figlio o la carrozzina una mano è lungo il fianco. I due punti sono presi sul busto di lui e lo seguono quando si gira.
- **Sguardi** (`sguardi2570`): per circa tre secondi si guardano negli occhi, poi tornano verso la camera. Col figlio guardano lui, con le chiavi in mano guardano le chiavi. Alla nascita lei alza gli occhi quando lui la guarda.
- **Testi:** tolte tre ripetizioni («Fuori dal campo» di serie, «È nato», «siete sposati»).
- **Misure** (`braccia-vita-2570`, 16 scene): polso di lei al massimo 44 gradi, mano di lui sulla spalla al massimo 46, gomiti fra 55 e 162 dove il braccio è alzato. Il guardiano ora pretende anche il sorriso e la testa girata (39-67 gradi misurati).
- **Memoria** (`memoria-2570`, nuovo): 8 scene aperte e chiuse per tre giri di fila: 24 contesti grafici chiusi su 24, nessuna tela rimasta, 718 oggetti 3D in tutti e tre i giri, memoria 20,6 · 20,6 · 20,8 MB. Il braccio rosso (chiusura del contesto tolta) viene visto.
- **Non provato:** telefono vero, gate completo 14/14, carriera intera. Il figlio non sorride ancora.

## Terzo passaggio sulle braccia (secondo occhio, 25/12)
- Difetto: a 6,5 s, nella casa al mare in coppia, il braccio destro di lei attraversava il busto. Riprodotto anche in villa e ristorante (gomito 12-13 cm dentro la linea della spalla).
- Causa: finito lo sguardo il busto tornava verso la camera mentre la mano restava sul petto di lui: serviva un braccio quasi teso attraverso la pancia.
- Correzione: in coppia lei resta di tre quarti verso di lui (testa verso la camera), gomito in basso e in fuori, mano sul lato vicino del petto.
- Guardiano braccia-vita-2570: per tutta la durata, in quattro punti del braccio, un raggio dal davanti deve incontrare prima la manica del busto (max 8 cm); gomito non oltre 5 cm dentro la linea della spalla (misurato 4,4: una mano che arriva al petto di chi sta accanto porta per forza il gomito un po' avanti).

## Si arriva davvero a queste scene? (25/12)
Carriere simulate sugli handler veri del gioco (base carriere-intere-1245), il giocatore accetta l'invito quando compare e rinnova il contratto; nessuna forzatura della vita privata.
Dieci carriere (tre da 11 stagioni, sette da 9: nessuna portata fino al ritiro). Eta' dell'incontro · nozze · figlio; soldi per la casa in citta' e per quella al mare:
- Primavera, 4 carriere da 16 anni: 20 · 21 · 22; casa a 18 (una a 20), mare a 20-21 (una a 24).
- Club piccolo da 20 anni, 2 carriere, e riserva in un grande club da 21: 21-22 · 22-23 · 23-24; casa a 20-21, mare a 24-25.
- Attaccante debole da 24 anni (OVR 48), 2 carriere: 25-27 · 26-28 · 27-29; casa a 24, mare a 30 in una, mai nell'altra.
- Veterano da 29 anni, 1 carriera: 30 · 31 · 32; casa a 29, mare a 31.
Tutti ci arrivano: frequenze e soglie non toccate. Limite: simulazione senza finestre, quindi la concorrenza fra finestre e' stata misurata a parte, qui sotto.
- Trovato: nella settimana delle nozze (una all'anno) in 3 prove su 8 «La tua storia» prendeva la finestra e il matrimonio restava un riquadro chiuso in Home. Ora quella settimana la finestra e' delle nozze (8 su 8). Rosso __CPM_NO_G2575C, guardiano nozze-finestra-2575.
- Trovato: dopo la nascita la vita privata taceva per sempre; il figlio cresceva solo nelle scene. Ora quattro tappe (1, 4, 6, 10 anni), una volta ciascuna, morale +3, diario; a 4 anni scena 3D col pallone. Campo pigro life.cresc: un salvataggio vecchio vede solo la tappa della sua eta'. Rosso __CPM_NO_G2575B, guardiano figlio-2575.
- Nelle scene il figlio era un ragazzo rimpicciolito e serio: testa in proporzione all'eta', sorriso, labbra e sopracciglia.
- Lettera d'addio: «nostro figlio» (il figlio e' uno), prima «nostri figli».

## Il bambino meno rigido (seconda rifinitura, richiesta dal secondo occhio)
- La mano del papa' spariva dietro la testa del figlio: ora si vede, sulla testa se e' alto meno di 1,02 m, sulla spalla vicina se e' piu' alto.
- Il bambino stava sull'attenti: gomiti un po' piegati, guarda il papa' mentre i genitori guardano lui, e nel «primo pallone» tiene la palla sotto il braccio.
- La copia delle rotazioni dal corpo adulto gli lasciava il palmo sinistro girato in avanti: le mani si orientano sulle sue ossa (`mani2575`), e la palla si appoggia al palmo vero.
- Guardiano braccia-vita-2570: palla fra 0 e 8 cm dal polso del bambino, letta per tutta la scena. Rosso `__CPM_NO_G2575B`.
- Terzo passaggio: il corpo-guida ha le braccia piu' corte di quelle del bambino e arrivava sempre teso (gomiti 173-177, polso con la palla 57). Il gomito si risolve sulle ossa del bambino: 151-155 a braccia libere, 125 con la palla, polso 31 al massimo.
- Mano del papa': col figlio di 9 anni spariva dietro il collo, ora sta sulla spalla; nel primo pallone il braccio non e' piu' teso (140-159).
- Guardiano braccia-vita-2570: misura anche le braccia del bambino (ossa `L_/R_`), rosso se il gomito supera 172.
- Figlio dai 6 anni in su: la mano del papa' affondava nella spalla. Ora e' 3 cm piu' alta e inclinata come la spalla: quattro dita intere sopra la maglia (viste a 7 e 9 anni; caso `marefiglio7` aggiunto al guardiano, 19 scene).
