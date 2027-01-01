# Giro 4147 · PO-4374 · Cerimonia d'apertura secondo il Paese ospitante
Stato: **PROVA, ferma fino a dopo la produzione** (Antonio 01/01/2027 20:51 UTC: «da stanotte solo collaudo, stabilizzazione, ottimizzazione e correzione bug»). Non unire al treno.
Stile **approvato** da Antonio, 01/01/2027 21:23 UTC: «Fighissima la cerimonia». Alla ripresa: gli altri Paesi, partendo da quelli che nel gioco possono ospitare (Mondiale: Italia, Spagna, Francia, Germania, Inghilterra, Portogallo, Olanda, Belgio, Brasile, Argentina).

Richiesta (Antonio, 01/01/2027 19:57 UTC): una cerimonia d'apertura diversa secondo il Paese ospitante per Mondiale, Europeo e Coppa delle Nazioni; esempio suo: Brasile, ballerine tipo Carnevale di Rio.

## Cosa c'è
- Scena `Apertura4147` in `src/16` (14,6 s, 4 inquadrature, 15 ballerine sfasate, 5 costumi, bandiera, tappeto a onde, fuochi, coriandoli, tasto Salta; versione leggera con 8 ballerine). Non è collegata alla carriera: la apre solo il banco (`window.__CPM_P4147`).
- Modello `assets/cerimonia/samba-4147.glb` nel repository degli asset, con LICENZA.md.
- Costruzione: `tools/cerimonia-4147/` (estrai → moto → braccia → costruisci; misura e distanze per i controlli). Sonda: `tests/visual/film-4147.mjs`.

## Chi ospita
Mondiale ed Europeo hanno già `euroMondiale.host`, scelto con seme (src/18), e il Brasile è fra le candidate del Mondiale. La Coppa delle Nazioni non ce l'ha: proposta, stesso metodo fra le nazioni del torneo.

## Misure sulla clip (un fotogramma ogni tre)
Mani-piume almeno 3,4 cm · mani-testa 15,5 · mani-busto 8,3 · mano-mano 10,5 · gamba-gamba 4. Le piume della gonna poggiano sulle cosce in circa un fotogramma su cinque. Distanza minima fra due ballerine 0,54 m, piume comprese. Scena: 155 chiamate di disegno, circa 427.000 triangoli, stadio e folla compresi.

## NON fatto, alla ripresa
- Guardiano `apertura-4147` col suo rosso: l'interruttore `_g4147` esiste ma nessuno lo legge ancora.
- Collegamento alla carriera, ospitante della Coppa delle Nazioni, altri Paesi.
- Nessun guardiano girato, né catena né gate; telefono vero e versione leggera non misurati.
- Clip da riscaricare da Mixamo; crediti (Microsoft Rocketbox MIT, Adobe Mixamo) in `CREDITI-fonti.md` e nella finestra Crediti.
