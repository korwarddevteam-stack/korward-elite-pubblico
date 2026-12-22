# Giro 1186 · PO-1412 — Premiazione come in TV

Richiesta: Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»; coordinatore 16:44: costo di ogni scena sotto circa il 15% dei fotogrammi. Ultima scena del secondo blocco.

## Prima (misurato sulle foto, 412 x 915, corpi accesi)
- Palco piatto: cassone grigio, nessuna scritta, gradino senza finitura.
- Piedistallo della coppa grigio opaco.
- La freccia dell'eroe (cono) galleggiava sopra la squadra durante tutta la cerimonia.
- Coriandoli di scena (`confPts`) disegnati come quadrati bianchi da 70 cm.
- Torce dei telefoni in tribuna: quadrati bianchi da mezzo metro.

## Fatto (src/12, `_premia1186`, rosso `__CPM_NO_G1186`)
- Palco: fascia LED sul fronte col nome della competizione e stelle (tela 1024x160 ridisegnata solo quando cambia la chiave), fianchi coordinati, moquette blu notte con bordo e stemma d'alloro dorati sul piano, gradino rifinito. Geometria invariata: le quote del giro 191 restano quelle.
- Tutte le tele in sRGB (prima la moquette usciva grigio-lilla).
- Quattro fontane di scintille (4 x 90 punti, shader, fusione normale: in additivo sull'erba diventavano verdi), accese solo al sollevamento e alla festa; punti vicini alla camera limitati e spenti (niente dischi giganti).
- 520 nastrini di carta che cadono e sventolano nel vertex shader, colori per competizione (campionato: colore del club + bianco e oro; Europa oro; coppa bianco e oro; Nazionale azzurro).
- Piedistallo nero lucido con base, anelli e cappello oro.
- Durante la cerimonia (non nella cerimonia di maglia) la freccia dell'eroe e i quadrati di coriandoli sono nascosti.
- Torce dei telefoni: punti tondi sfumati da 32 cm.
- Testimone `window.__CPM_PREM1186` {led, scintille, nastrini, chiave, kind, su, disegni}.

## Misure
- Guardiano nuovo `npm run premiazione-1186` (riga src/12 della MAPPA): VERDE. Testimone verde led=1, scintille 360 accese al sollevamento, nastrini 520, disegni 27; rosso assente. Fotogrammi al secondo (migliore di 4 finestre da 2 s, sollevamento) 9 contro 9 del rosso (finestre 8/9/8/8,5 contro 9/8,5/9/8,5): costo entro il rumore, sotto il 15%. Zero errori di pagina.
- Vicini: premiazione-palco-191 verde (e il rosso si vede), coppe-1161 verde, test:logic 81/0, mappa-unica 0, check-src: HTML ricomposto da committare (fatto).

## Foto
- docs/sviluppo/giro1186/premiazione-prima-dopo.jpg (presentazione, passaggio, sollevamento, festa; sopra prima, sotto dopo).
- docs/sviluppo/giro1186/premiazione-dettaglio-dsf2.jpg (sollevamento a doppia densità).
- Copia in /mnt/project-files/giri/giro1186/.

## Non toccato
- Corpi, gesti, coppe (scala del giro 1161), camere della cerimonia, cerimonia di maglia.
- cerimonie-192 non rigirato qui (D era verde dopo il giro 1159): lo vede il treno.
