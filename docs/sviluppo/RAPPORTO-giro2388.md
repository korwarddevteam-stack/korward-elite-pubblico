# Giri 2388-2390 · PO-2615..2617 — Fine stagione senza tocchi inutili (25/12)

Origine: parte 2 del test critico del 24/12, richiesta di Antonio «Prendi spunto dal test critico e correggiamo / evolviamo il gioco».
Due punti erano già corretti: duello capocannoniere (2247) ed estate prima del ritiro (2245). Decisione rispettata: PO-199
(03/10), le buste una per una restano per tutti i premi.

Misura sulla base 7.999.707, salvataggio vero di fine stagione 3 (sonda `misura-2388.mjs`): dal «Chiudi la stagione» al primo «Gioca»
54 passi della sonda; ora 32.

| Giro | Prima | Ora | Rosso |
|---|---|---|---|
| 2388 galà, eroe in nessun podio | 19 tocchi per i premi degli altri, oppure «Salta» senza sapere chi ha vinto | «Chi ha vinto, in breve»: tutti i vincitori in un foglio, 2 tocchi. Buste una per una e «Salta» restano | `__CPM_NO_G2388` |
| 2389 apertura di stagione | dopo ritiro, serata o nuova maglia si tornava in Home a ricercare «Avvia Stagione» | la finestra riprende da sola dal passo dopo | `__CPM_NO_G2389` |
| 2390 titolo del bilancio | «Stagione completata» per quasi ogni stagione sotto i 15 gol e fuori dai primi 4 | titolo dai fatti: primato di gol, doppia cifra, gol e assist, salvezza, poche presenze, parte alta o bassa | `__CPM_NO_G2390` |

Se l'eroe è fra i primi tre di un premio il galà è identico a prima. L'attesa «Riepilogo in corso…» è una scelta di Antonio (1548): non toccata.

Guardiano: `npm run fine-2388` (verde a 384x758 e 360x640 col testo +30%, poi rosso con i tre interruttori).
`gala-2246` gira ora con `__CPM_NO_G2388`: verifica la schermata del 2246.

Limiti: provato su due salvataggi (professionista a fine stagione 3, Primavera). Non misurato con eroe trasferito in estate.

Controlli: 21 guardiani verdi su 24. I tre rossi non vengono da questi giri: `gala-presentatori-516` (presentatore alto 1,953 m contro
un tetto di 1,95) e `passo-ritiro-2343` (il braccio rosso non separa una volta su due) danno lo stesso esito sulla base; `lingua-1426`
segnala uno shader di src/16 (rosso già annotato da altri giri, non rifatto sulla base). Non girati: gate completo e mappa intera.
