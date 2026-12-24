# Giri 1775-1779 · PO-2002-2006 — Revisione d'insieme delle scene 3D fuori dal campo

Richiesta di Antonio (23/12): «migliora tutti i dettagli 3D». Dopo molti lavori sulle stesse scene, revisione della versione unita
(7.999.675 + giri 1770-1774) guardando ogni scena a 384 x 758, corpi accesi. Solo difetti, nessuna aggiunta.

Scene guardate (22): firma, spot, ospedale, scuola calcio, beneficenza, infermeria, fisioterapia, autografi, parata, gala' (2 momenti),
spogliatoio, sconfitta, festa, presentazione, pullman (giorno e sera), aereo, sorteggio, ufficio, bordo campo, sala stampa, ritiro.
Volti: nessun mosaico. A qualita' ridotta riguardate 9 scene: nessun difetto in piu'.

| Giro | Difetto visto | Correzione | Misura (rosso → verde) |
|---|---|---|---|
| 1775 | cartello infermeria: la croce copriva l'inizio del nome | testo spostato | −0,3 → 14,1 cm |
| 1775 | ospedale: «Forza campioni» sotto il titolo | mira piu' in alto | bordo alto −3 → 66 px (titolo fino a 48) |
| 1775 | autografi: insegna tagliata ai lati | insegna ristretta | −3…458 → 31…370 px su 384 |
| 1775 | firma: stemma alla parete tagliato | stemma spostato, un'applique sola | bordo destro 423 → dentro 384 px |
| 1775 | etichette in alto illeggibili sui fondi chiari (7 scene) | fondo scuro a pillola | trasparente → 0,55 |
| 1775 | «del Atletico», «al Villa dei Pini» | articoli giusti | 4 casi su 4 |
| 1776 | pullman: triangolo bianco che pareva una montagna | era il frontone dello stadio: mattoni | — |
| 1776 | pullman: onde della livrea dietro al nome | onde piu' in basso | 2094 → 0 punti chiari |
| 1776 | aereo: nome addosso ai finestrini | nome piu' in alto | 3,71 → 4,26 m (finestrini fino a 3,9) |
| 1777 | beneficenza: due coni laterali, eroe al buio | un faro sull'eroe, pozza di luce, ombra del leggio | 1,34 → 2,04 |
| 1777 | festa: acqua del secchio come plastica blu | acqua chiara e trasparente | 0,95 → 0,46 |
| 1777 | bambini: gambe grigie (rilievi con le coordinate vecchie) | rilievi tolti dove la trama e' piana | 3/3 → 0/3 |
| 1778 | ritiro: abeti dentro l'albergo | alberi sempre fuori | 2 → 0 |
| 1779 | caricamento: i tre puntini cadevano sul titolo della schermata d'attesa | nascosti finche' c'e' la schermata | visibili → nascosti |

Interruttori `__CPM_NO_G1775`…`__CPM_NO_G1779`. Guardiano unico `npm run revisione-1775` (15 misure; il rosso le fa cadere tutte).
`ospedale-1170` e `ospedale-1772` ora spengono il 1775 in entrambi i bracci: misurano muro e giochi in una zona della foto che la mira nuova ha spostato.

Passati ad altri: penna infilata nella maglia e mani incrociate dell'eroe agli autografi (braccia); suola strappata della scarpa vista
da sotto nello spot (corpi).

Foto: `foto-giro1775-prima-dopo.jpg`, `foto-giro1775-tutte.jpg` (tutte le scene della versione corretta).
Controlli verdi: revisione-1775 (verde e rosso), pullman-1180/1401, viaggi-1759, ritiro-1182/1774, autografi-1184, titolo-1434, impegni-863,
infermeria-1018/1753, ospedale-1170/1772, gavettone-895, firma-1019/1754, mappa-unica, test:logic. Non girati: gate completo, partita-vera.
Premiazione e scambio maglia non riguardati qui (altro lavoro).
