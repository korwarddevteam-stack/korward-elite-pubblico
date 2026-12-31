# Giri 3979 (PO-4206) e 3980 (PO-4207) · colori e bordi della partita, niente burattini

Parole di Antonio, 31/12: «Si vede male anche l'ingresso in campo» · «ingresso in campo sembra slavato» · «Per un attimo si sono visti i burattini, poi t pose e poi ha caricato» · «La qualità sembra peggiorata» · «colori sbiaditi anche nel campo 2D». Confermato da lui: passava dal gioco a un'altra app e tornava.

## Cause misurate
- **Definizione**: nelle sue foto il 3D ha un punto ogni 2,17 dello schermo = 1,5, il massimo del telefono. Mancavano i **bordi lisci**: una sola perdita della scheda grafica (basta cambiare app) scriveva `cpm-aa3216=no` per sempre.
- **Colori**: è la **nebbia** (icona a nuvoletta). Nel campo 2D un velo bianco al 16% su tutto: prato della foto (96,125,81), banco con lo stesso velo (95,126,81), sereno (71,106,51). Nell'ingresso la nebbia degli highlight (22-140 u) copriva le tribune (90-160 u). C'era già prima della 827.
- **Burattini**: la perdita della grafica rimonta il 3D; nei momenti salienti l'attesa non copriva il rimontaggio.

## Correzioni
- 3979: la perdita con l'app sullo sfondo o appena tornata non conta; due perdite a partita davanti in 24 ore tolgono i bordi lisci per un giorno, e la definizione massima sale a 2 (non sui telefoni sotto 3 GB). Il vecchio divieto si cancella da solo. Nebbia dell'ingresso 60-340; nebbia 2D solo ai bordi. La nebbia dei momenti salienti è invariata.
- 3980: il velo d'attesa copre anche i momenti mentre il 3D si rimonta, coi tempi della scelta fermi; l'uscita forzata dell'attesa non vale più per il 3D rimontato; ultima difesa nel disegno: un burattino o un corpo a T non si disegna finché tutti sono pronti la prima volta.
- Rossi: `__CPM_NO_G3979`, `__CPM_NO_G3980`.

## Misure (banco)
| | prima | dopo | sereno |
|---|---|---|---|
| ingresso, saturazione | 0,179 | 0,228 | 0,251 |
| ingresso, contrasto | 47,1 | 53,7 | 55,8 |
| campo 2D, saturazione | 0,341 | 0,455 | 0,482 |

Grafica persa in un momento: disegni con burattini o braccia a T 3 → 0.

## Guardiani
`slavato-3979`, `scoperta-3980` (verde e rosso; CPM_CPU, CPM_SALTA, CPM_Q), `definizione-3216` A3-A5.

## Non confermabile
Se i bordi lisci fossero attivi sul telefono di Antonio prima della perdita. Il nero di maglie e arredi è del giro 3981.

## 3980b · niente nero al rientro (collaudo sulla 829)
Chiuso il processo grafico in un momento saliente, fra la perdita e il ritorno della grafica la scena era nera (~2 s) con le scelte attive e la pressione che correva: il velo del 3980 partiva solo al rimontaggio. Ora parte alla perdita (anche nell'ingresso, e al ritorno sulla pagina se l'evento tarda) e ferma i tempi. Prova `CPM_GPU=1 scoperta-3980`: controlli neri senza velo 0 (senza la correzione 8). Rosso `__CPM_NO_G3980B`. Verdi anche rete-3707, rete-velo-3726, ingresso-lento-3706.

Macchie bianche in alto a sinistra nell'ingresso (collaudo 829): sono i fuochi d'artificio voluti del giro 3807. L'orbita portava la camera a 23 u dal centro di uno scoppio e le scintille vicine diventavano macchie. Ora lo scoppio sfuma fra 40 e 24 u. Rosso `__CPM_NO_G3980C`; ingresso-3807 verde.

## 3980d · una regola sola per tutte le scene 3D della partita (collaudo sulla 831)
- **Causa.** Il velo del rimontaggio valeva solo per momenti e ingresso. Allo scambio di maglia la scena si rifaceva sotto gli occhi. La premiazione finiva da sola: il suo orologio correva nella pagina ferma e con la grafica persa (banco: tornati dopo 4 s, chiusa in 0,4-9 s senza mai rivedersi).
- **Regola.** `_scena3980(fase)` in src/15 dice quali fasi mostrano il 3D. Dalla perdita ai corpi pronti: velo, tasti e tastiera fermi, tempi fermi, orologio della scena fermo (`fermo3980`). Tolto il velo premiazione, festa e scambio ripartono dall'inizio, il rigore in corso si rivede. A pagina nascosta il tempo di premiazione e scambio non scorre. Rosso `__CPM_NO_G3980D`.
- **Chi la usa.** Partita: ingresso, momenti salienti (4 fasi), premiazione, festa sotto la curva, scambio di maglia, rigori finali. Il gioco fluido (campo 2D, rigori e punizioni dei compagni) resta sotto l'attesa dei corpi che aveva.
- **Fuori dalla partita** la regola comune c'era (`_velo1029` + `_persa3922`, src/16): vale per ogni scena creata nel gioco, cioè sala stampa, zona mista, interviste, presentazione, parata, gala, ritiro, spogliatoio, discorso, pullman, sorteggio, ufficio, impegni, infermeria, firma, bordo campo, autografi, staff, palco e intro. Fuori dal velo solo l'aereo (nessun volto). Le due regole restano separate: quella della partita deve fermare anche tempi e scelte.
- **Prove** (`scoperta-cerimonia-3980`, processo grafico chiuso davvero): scambio, premiazione e rigori verdi, 0 disegni con corpi sbagliati, ripartenza da 0; rossi con la cura spenta. `scoperta-3980` con `CPM_TASTI=1`: 21 tocchi e i tasti 1, 0, Invio, Spazio sotto il velo, la scelta non si muove.

## 3980e · la serie dei rigori aspetta la scena (collaudo sulla 833)
- **Difetto vero:** con l'app nascosta la serie finale andava avanti da sola (la pausa automatica vale solo per gioco fluido e momenti). Banco: 10 s nascosta, passo 0 → 4, due rigori persi. Ora 0 → 0.
- **Regola:** la serie si ferma a pagina nascosta o congelata, con la grafica persa e finché i corpi non sono pronti, anche se il velo non c'è (al più 45 s). Poi il rigore in corso si rivede da capo; se l'esito era già sul tabellone si passa al successivo. Rosso `__CPM_NO_G3980E`.
- **Foto del collaudo:** la sonda `rig.mjs` gira con `?cpmtest=1` senza `__CPM_T196ON=1`, quindi col velo spento: per questo si vedeva il buio. Per vedere ciò che vede il giocatore va acceso. Con Playwright `Page.setWebLifecycleState frozen` non ferma i timer (misurato): non simula l'app nascosta.
- **Velo negli highlight:** stessa prova, processore 2 volte più lento: 831 21,7 s, 833 21,5 s, con gli stessi passi. Non è più lento.
- **Tempo di scelta negli highlight:** velo di 26 s, la scelta resta aperta e poi ha ancora 12,3 s a scena scoperta prima di scadere (`scoperta-3980` con CPM_TEMPO=1). Fermo.
- **Prove:** `scoperta-cerimonia-3980` con CPM_Q=rigori, anche CPM_VELO=0 e CPM_NASC=1; rosso CPM_ROSSOE=1.
