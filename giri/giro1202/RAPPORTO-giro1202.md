# Giro 1202 · PO-1428 — Scene 3D fuori partita sulla build del sito: caricamento e uscita con un modello che manca o è in ritardo

## Prova nuova: `tests/visual/scene-sito-1202.mjs`
Usa lo stesso banco di prova-sito (giro 1199):
- build `dist-web` servita in locale, senza rete esterna;
- telefono 412×816 col tocco, CPU ×2;
- file pesanti in un tubo a 2000 KB/s.

Ogni scena viene montata da sola, con le props del censimento 1029, in tre reti:
- **normale**;
- **manca**: ogni `.glb` risponde 404;
- **lento**: ogni `.glb` resta appeso per 90 s.

La prova è rossa se un velo resta sopra la scena per più di 30 s, se non c'è nessun fotogramma entro 30 s, oppure se compaiono errori di pagina. I veli guardati sono tre: attesa233, tela nera del giro 1029 e i suoi puntini.

Le scene provate sono 17: presentazione, parata, galà, ritiro, spogliatoio, pullman, aereo, sorteggio, ufficio, spot, ospedale, scuola, infermeria, firma, bordocampo, autografi, sala stampa. Ingresso, premiazione e festa in campo stanno dentro la partita e le giudica prova-sito.

## Misura sulla 7.999.524 (prima)
- **Normale:** tutte le scene disegnano entro 3 s. Il velo dei volti dura da 5,6 a 9 s (tetto 10 s del giro 1029). La schermata attesa233 dura circa 1 s.
- **Manca:** tutte le scene disegnano subito, senza corpi. Ufficio e bordocampo lasciano una promessa non gestita (`ProgressEvent`). È solo un errore nel registro, non si vede: lo segno come voce a parte.
- **Lento: DIFETTO.** Presentazione, parata, spogliatoio e ritiro restano sotto «Caricamento dei giocatori» per sempre (oltre 30 s, 0%).
  - La schermata (`copri233`, src/11) si toglieva solo quando il modello arrivava o falliva. Su una rete che non risponde non succede né l'una né l'altra cosa.
  - La schermata ha `z-index:3` dentro un contenitore senza contesto di sovrapposizione, quindi sta sopra anche ad «Avanti» e «Salta» della serata. Lo ricavo dal codice: nel gioco vero non l'ho misurato.
  - È la stessa classe del blocco al 95% della partita.
- **Ritiro:** il primo giro non disegnava perché era la prova. Il ritiro di gioco è `idea:'campo'`, mentre «tiri» richiede `__CPM_RITIRO481`. Corretto nella prova.

## Correzione (`src/11`, `copri233`)
Tetto di 20 s, lo stesso dell'attesa dei corpi in partita (giro 1200). Allo scadere la schermata se ne va con esito `tetto` e la scena va avanti. I corpi entrano quando arrivano, perché la promessa era già fatta così.

Rosso `__CPM_NO_G1202`. Vale per tutte le scene che usano `copri233`: presentazione, parata, ritiro, spogliatoio e intro.

## Dopo
In rete lenta il velo dura 16,9 s nella presentazione, 18,1 nella parata, 18,6 nello spogliatoio e 18,5 nel ritiro, poi si toglie. In rete normale e mancante nulla cambia.

Foto `docs/sviluppo/giro1202/presentazione-modello-appeso-prima-dopo.jpg`: a sinistra il rosso a 30 s, a destra il verde dopo 20 s, con lo stadio senza corpi e i tasti liberi.

## Guardiano
`npm run scene-sito-1202`, riga src/16 della MAPPA. Gira le quattro scene in rete lenta (verde), poi la presentazione col rosso, che deve cadere. Rosso atteso ✓.

La passata intera (17 scene × 3 reti, circa 25 min) è `node scene-sito-1202.mjs`.

Ho girato anche test:logic e mappa-unica, entrambi verdi. Non ho girato la catena completa.

## Voce nuova
Ufficio e bordocampo con modello mancante: `Promise.all(...).then(...)` senza `.catch` (src/16 circa riga 10028), che produce una promessa non gestita nel registro errori. Non si vede.
