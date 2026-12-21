# Giro 1096 · PO-1326 — statura vera dei corpi

Causa (trovata nel giro 1095): `corpoCG23` (src/12) scalava l'estensione delle OSSA sulla statura dichiarata. Le ossa del corpo CGTrader
vanno da `ik_foot_root` (0) all'osso `head` (1,561, alla base del cranio), ma la cima della testa sta a 1,758 (letti dal GLB lod1):
ogni corpo usciva 1,126 volte la statura dichiarata (eroe da 1,86 misurato 2,06-2,09 m sui vertici).

## Cosa si sposta (misurato)
- **Partita (highlight, ingresso, festa, premiazione dentro ThreeMatchView):** NON passa da `corpoCG23`, scala con `_skeletonWorldHeight` x 0,9
  (giro 21, «ridurrei la grandezza generale»): 0,9 x 1,126 = 1,01, quindi la statura e' gia' giusta. Non toccata: colpi di testa, volee,
  inquadrature e guardiani della partita restano uguali.
- **Scene fuori dalla partita (17 chiamate in src/16 + schermata d'avvio in src/19):** tutte 12,6% troppo alte. Corrette.
- **Bambini degli impegni:** li riscala `_bimbo1234` sulle ossa, non cambiano (giro 1095).

## Correzione
`corpoCG23` misura la statura alla cima della testa (riquadro della posa di legame, fra 1,0 e 1,2 volte le ossa; `userData.cima1096`).
Rosso `__CPM_NO_G1096`. Lo **spogliatoio** resta al metro di prima (`ossa1096:true`): col metro nuovo cadono ALZATA (bacino in piedi
0,935 < 0,95), TESTE (0,996 < 1,0), la pelle dei visi (dE 19-31 contro 2,6) e l'eroe seduto china la testa: va rimisurato a parte.
Il misuratore del giro 212 (`hM`) riporta la statura vera per i corpi corretti.

## Misure
- Guardiano nuovo `npm run statura-1096`: 6 scene, statura sui vertici / dichiarata. Verde: in piedi 0,96-1,05, seduti 0,74-0,75.
  Rosso: in piedi 1,06-1,18, seduti 0,84. Verde 2/2 con 9 pagine in parallelo.
- Verdi: firma-1019, ufficio-862, bordocampo-876, infermeria-1018 (da solo; sotto carico una durata 6,6 s), presentazione-225 (verde),
  autografi-1023, intro-118, gigante-212 cerimonie (1,58-1,87 m), impegni-863, bimbi-1095, test:logic 51/51.
- serata-261 B rosso «verde con rilievi» anche SENZA la correzione (nuca 0,0059 sulla base): preesistente, non di questo giro.
- Foto prima/dopo: project-files `giri/giro1096/`.

## Fuori
- Spogliatoio al metro nuovo (vedi sopra).
- Gala: la presentatrice non passa da `corpoCG23` (1,70 m, gia' giusta).
