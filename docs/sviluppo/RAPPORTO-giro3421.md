# Giro 3421 · PO-3648 — Contrasto vinto col pallone che schizza via: l'eroe resta nel quadro

- **Richiesta**: rosso di `contrasto-camera-1280` (gi138) segnalato da un altro thread; rientra in «cura le scene 3d» (Antonio, 26/12).
- **Difetto** (banco gi138 riuscita, passo fisso, fotogramma disegnato): vinto il contrasto, col pallone che schizza dietro, l'eroe sta sul bordo sinistro (0,84 del semiquadro) per circa 2 s, prato vuoto al centro e pallone comunque fuori.
- **Causa**: nel finale «dietro l'eroe» (blocco O9, giri 2640/3293/3401) dopo 1,6 s lo sguardo va a metà fra eroe e pallone anche quando l'angolo fra i due è più largo dello schermo. In più, quando il pallone torna davanti, lo sguardo passava di colpo verso la porta.
- **Correzione** (`src/12`): la quota verso il pallone sfuma a zero fra 1,5 e 2,1 semiquadri di angolo; il passaggio verso la porta dura 0,6 s e lascia l'eroe entro mezzo semiquadro. Durata della scena, giro della camera e gioco non cambiano.
- **Misura dopo**: eroe oltre 0,6 del semiquadro per 0,16 s contro 2,15 s.
- **Guardiano**: `npm run vinto-quadro-3421` (verde + rosso `__CPM_NO_G3421`), testimone `__CPM_NDC3421` (busto dell'eroe sul fotogramma disegnato).
- **Riparato `contrasto-camera-1280`**: leggeva la camera della regia (y -0,42/-0,49) e non quella disegnata (y da -0,07 a -0,22): il rosso «troppo in basso» non si vedeva a schermo. Ora legge il fotogramma disegnato; finale 1800 e sguardo 3119 spenti nei due bracci, perché nel gioco coprono la regola 1280. Verde 100% e 100%, rosso 71% e 71%. Soglia invariata (75%).
- **Verdi**: vinto-quadro-3421, contrasto-camera-1280 (due bracci), giro-eroe-3401, area-finale-3156, spazzato-riparte-3400, recupero-dietro-3158, anticipo-riparte-3293, intervento-1800, test:logic, mappa-unica.
- **Rosso già prima**: duello-quadro-3119 (gi135 a 0,44 contro 0,35; braccio rosso di gi31 a quota 4,7): stessi numeri coi giri 3420 e 3421 spenti.
- **Non girati**: gate completo, partita-vera.
