# Giro 1424 · PO-1651 — tocco-720 «l'ingresso non finisce»: 180 s di parete contro una scena che va a 2 fotogrammi al secondo

Treno grande 51155370941: `tocco-720` rosso nel braccio verde (TOCCO «l'ingresso non finisce»). Col Chrome 161 del runner (giro 1421)
si riproduce: fase `walkout` ancora dopo 180 s.

## Misura

Durante l'ingresso, contatore di `requestAnimationFrame` della pagina: col 161 ~1,8 fotogrammi al secondo, col 158 ~3,2. La scena
avanza al massimo di 0,05 s a fotogramma, quindi i 23,1 s di scena dell'ingresso durano 102 s di parete col 161 qui (rosso
__CPM_NO_G720: 100-156 s) e oltre i 180 s sul runner; col 158 55-59 s. Nessuna trattenuta: `__CPM_WALKHOLD74` falso, corpi pronti
(`__CPM_PRONTI196` pronti, 63 CGTrader). Il disegno 3D simulato del 161 e' circa due volte piu' lento del 158 (anche giro 1422:
spogliatoio 140 contro 60 ms a disegno).

## Correzione (solo sonda)

«L'ingresso finisce da solo» si giudica sul TEMPO DI SCENA (regola dei controlli instabili, PO-311): la sonda arma il testimone
`__CPM_WALK245` (gia' nel gioco, solo collaudo) e aspetta `playing` finche' il tempo di scena avanza; rosso se la scena resta ferma
45 s di parete («l'ingresso si ferma») o oltre 600 s. Braccio rosso nuovo `CPM_ROSSO1424=1` (nello script npm): l'ingresso
trattenuto al tunnel (giro 74, `__CPM_GLB_READY=false`) → «si ferma» riconosciuto (scena ferma a 0,45 s).

| browser | verde: scena, parete | rosso 720: scena, parete | rosso 1424 |
|---|---|---|---|
| 161 | 23,13 s in 102 s | 23,15 s in 100 s | — |
| 158 | 23,13 s in 55 s | 23,13 s in 59 s | si ferma a 0,45 s, riconosciuto |

## Resta col 161 (non corretto, da decidere)

Il punto PREP puo' uscire rosso col 161: `compito di 2034 ms > 1800 e oltre 1,5 volte il pezzo piu' lungo`. Profilo CPU: e' la
PRIMA lettura di pixel da una tela 2D della scheda grafica (`getImageData`, ~2 s una volta sola col 161 simulato). Cade dove capita:
in `_img470` (pelle delle teste, fuori dai pezzi → rosso), oppure in `_socksTex061` o `_shirtGeoPaint061` (dentro un pezzo → verde).
Ho provato a passare quelle tele al processore (`willReadFrequently`): il costo si sposta sulla lettura successiva, non sparisce, quindi
l'ho tolto. Sul telefono la lettura dalla scheda vera non costa 2 s: e' da misurare li' (riga 📊) prima di toccare il gioco.
Nota a margine: col 161 la pelle letta da tela della scheda differisce di 1 livello da quella letta dal processore; col 158 e' identica.
