# Giro 2756 · PO-2983 — Niente schermata nera mentre una scena 3D si carica

Antonio, 25/12: «NellLe scene 3d il caricamento non deve essere con schermata nera.» Letto come valido per tutte le scene 3D, partita compresa.

## Misura di partenza (telefono 384×758, filmato di ciò che lo schermo compone)
- 13 scene su 19 si aprivano al buio, fino a 15 s al banco: parata 15,1 · spogliatoio 12,7 · autografi 11,6 · firma 11,5 · nozze 10,6 · Natale 10,0 · zona mista 9,3 · ufficio 7,7 · infermeria 7,5 · sala stampa 7,4 · impegno 5,5 · casa al mare 4,5 · presentazione 3,9. Il banco non ha scheda grafica: sul telefono i secondi sono altri, la causa è la stessa.
- Partita: 1,4 s di nero al primo highlight (il campo dall'alto se n'è andato, la tela 3D non ha ancora disegnato) e altri 0,5 s perché lo stacco, al cambio di fase, ricominciava da capo; veli quasi neri su «Verso il fischio d'inizio» e «Si accendono i riflettori».

## Che cosa si vede adesso
Una schermata coi colori del club (blu della sera fuori dalla carriera): due fasci di luce, il prato, il pallone e il nome della scena. Sta sotto ai testi e a «Salta». È tutta CSS: nessuna immagine, nessuna tela in più. Va via in dissolvenza quando la scena è pronta.
- `src/11`: `_fondo2756`, `sf2756` (fondo dei riquadri), `_schermo2756`, `_viaSchermo2756`; stesso fondo per `copri233` e `AttesaScena1175a`.
- `src/16`: `_velo1029` monta e toglie la schermata; fondi dei 24 riquadri; titoli `data-tit2756`.
- `src/15`: stacco d'ingresso negli highlights, primo ingresso nel 3D (`prima2756`), i due veli del pre-partita. Colore e movimento dello stacco si decidono quando nasce.
- Restano neri di proposito gli stacchi brevi fra due inquadrature (0,15-0,2 s) e la dissolvenza di chiusura di pullman, sorteggio e aereo: non sono caricamenti.

## Misura di arrivo
- Buio all'apertura: 0 s in tutte le scene rifilmate e all'ingresso negli highlights.
- L'attesa non si allunga. Media di 4 aperture per braccio, alternate, senza filmare (nuovo / prima, secondi): ufficio 5,2 / 5,3 · infermeria 7,5 / 7,6 · autografi 12,0 / 11,8 · spogliatoio 12,8 / 12,7. Memoria nello stesso intervallo nei due bracci.

## Controlli
- Nuovo `npm run nero-2756`: autografi, firma, parata, spogliatoio e ingresso nel primo highlight; verde 0 s, rosso (`__CPM_NO_G2756`) 12,6 · 10,3 · 15,4 · 12,0 · 1,5 s. In MAPPA su `src/15` e `src/16`.
- `attesa-1175a` aggiornato: «opaco» non cerca più il vecchio blu notte ma un colore di fondo senza trasparenza.
- Verdi: mappa-unica, tema-unico, design-system, attesa-1175a, revisione-1775, attesa-2055, velo-2668, ritocchi-302, volti-1029, ingresso-277, ritmo-1979, apertura-1343. `carico-2052` rosso una volta con altri controlli in corsa (corpi della folla 702 contro 630), verde da solo.
- Sentinelle sul ramo unito alla 722: 16 su 17 verdi (mappa-unica, test:logic, save-compat, replay, migrazione-194, design-system, tema-unico, griglia-mobile, career-critical, partita-vera, render-3d-023, tunnel-285, gk-dive-sync, home-298, schermate-97, web-237). `battito-264` rosso, uguale sulla 722 pulita (3 coppie divergenti su 3): non dipende da questo giro.
- `riduci-909` non giudicato («nessun lampo chiesto») sia qui sia sulla 722 pulita: la partita di prova non chiede più il lampo, non dipende da questo giro.
- `camera-cut-mask`: braccio verde PASS; il braccio rosso non ha finito nel tempo dato (560 s): non giudicato.

Foto: `giro2756/prima-adesso.jpg`, `giro2756/ingresso-highlight.jpg`, `giro2756/verso-il-fischio.jpg`.
