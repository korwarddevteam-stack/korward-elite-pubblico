# Giri 3062-3068 e 3089-3090 · PO-3289-3295, PO-3316-3317 — Rossi fuori dal 3D in partita: seconda passata

**Domanda (coordinatore, 26/12):** rifare i rossi del 25/12 fuori dal 3D in partita, dire se sbaglia il gioco o la prova, correggere.
Corsa GitHub 52004003377 (63 guardiani, cinque parti) sul codice della 7.999.751 piu' il ramo.

**Sbagliava il gioco.**
- 3090 (`sfondo-ritorno`): dal giro 1944 in pausa il campo 2D non si ridisegna. Se il telefono svuota la tela mentre la partita e' in pausa, al
  ritorno il prato restava nero finche' non si toglieva la pausa. Ora al ritorno si ridisegna (prato 74,112,52; rosso `__CPM_NO_G3090` 0,0,0).
  Il danno e' simulato: sul telefono non e' stato riprodotto.
- 3089 (`fine-1931`): 360x640 col testo grande, «Inizia Stagione» su due righe (92 px contro 62, il tasto saliva di 30 px). Ora 62 e 62.
  Rosso `__CPM_NO_G3089`. Tocca solo quel tasto in src/16.

**Sbagliava la prova.**
- Aggancio di carriera svuotato durante la partita, o settimana gia' giocata: `spogliatoio-871`, `retire-announce`, `rinnovo-238`, `rassegna-202`,
  `rassegna-200`, `rassegna-224`, `cessione-870`, `cessione-878`, `intervista-231`, `tabellino-228`, `salienti-246`.
- Schermate cambiate da giri successivi: `scene-178`, `presentazione-522`, `sfondo-1945`, `audio-172`, `riduci-909`, `forma-239`,
  `cronaca-2078` (la riga del gol si legge dal registro: a video c'e' la grafica del gol, giro 2077), `sonda-214` di `tabellone-214`
  (sigla con lo stemma accanto; la cerimonia la legge anche un testimone nella pagina), `avvio-233` (testo della striscia; tetto di 20 s del giro 1202).
- Braccio rosso coperto da regole nuove: `mister-578`, `difetti-373`, `toast-256`, `avviso-1249`, `strisce-1433`.
- `esito-280`: mancava la funzione `al2797`. `patto-227`: i voti muovono la fiducia (giro 2437), si legge subito prima del tocco.
- `avvio-1251`: aspettava 6 s fissi, ora aspetta che la preparazione finisca e stampa quanto dura (31,5 s sul banco rallentato).
Nessuna soglia abbassata.

**Restano rossi, dichiarati.**
- `avvio-233`, un punto: i file del gioco prima del menu pesano 10,62 MB aperti (soglia 8,50). Sul filo 3,31 MB (soglia 3,50, verde). E' il codice cresciuto.
- `memoria-938`: 428 MB alla terza partita (tetto 400). Lo segue «Rendere il gioco piu' rapido».
- `senza-scipy-776`: vedi RAPPORTO-giro3059.

**Non girati:** gate completo, partita-vera, mappa intera. `tabellone-214`: bracci A, C, D, E verdi insieme, B rifatto da solo dopo la correzione.

## Ripetizione su GitHub (52026773471, commit 8782c4b4)
Rosse per la lentezza del runner, corrette nella prova (nessuna modifica al gioco, soglie invariate salvo dove detto):
- `presentazione-522`: aspetta che la settimana avanzi. `intervista-231`: la settimana non ancora leggibile non vale «passata».
- `tabellone-214` B: se una serie da' pochi campioni se ne giocano altre, fino a tre, e i conti si sommano.
- `campo-2986` D: corpi semplici (piu' fotogrammi) e attesa al tetto giudicata da 40 fotogrammi invece che da 20: alla scena pronta ne servono
  20-32, quindi a 20 il controllo bocciava una macchina lenta. Col rosso le attese al tetto hanno 88-89 fotogrammi. Nessuna attesa giudicata = rosso.

### riduci-909 (terza parte della ripetizione su GitHub)
Il braccio verde passava, il rosso no: «scossa 0 fotogrammi». La prova smetteva di guardare a 61 fotogrammi e sul runner lento il pallone non era ancora in porta.
Ora aspetta che il pallone superi la linea (è lì che si arma la scossa) più 20 fotogrammi, in tutti e due i bracci; se il pallone non arriva è «non giudicato». Soglie uguali.
Banco: verde 0 fotogrammi di scossa e 0 lampi passati; rosso 14 fotogrammi, potenza massima 0,55, 1 lampo passato.

**Esito della ripetizione su GitHub (27/12):** 28 verdi su 33 al primo giro; i 5 rossi (intervista-231, tabellone-214, campo-2986, presentazione-522, riduci-909) erano della prova e, corretti, sono verdi (corse 52042649281 e 52046165801).
