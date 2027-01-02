# Giro 3413 · PO-3640 — Pulizia dell'inglese dopo il collaudo sulla 7.999.866

**Cosa vede chi gioca in inglese:** non restano più frasi a metà fra italiano e inglese in Home, stagione, partita, interviste, ritiro e fine partita. In italiano non cambia niente.

## «Deutsche Siga» e «Vorldwide»
A schermo non ci sono mai stati: la foto del collaudo dice «Deutsche Liga» e «Worldwide». Sbagliava la rilettura. In inglese il gioco rilegge i testi in italiano
(`innerText`), e una lettera isolata della forma («L» = sconfitta) cambiava la prima L di tutto il blocco riletto. Ora si va nell'ordine della pagina e si cambiano
solo pezzi interi. Per leggere lo schermo vero da una sonda: nodi di testo (`TreeWalker`, `nodeValue`), non `innerText`.

## Scritte rimaste in italiano
Robot in inglese su cinque carriere (Primavera, prestito, seconda stagione, Nazionale, fine stagione), quasi 10.000 scritte diverse raccolte e ritradotte fuori dal browser. Circa 80 tipi di frase erano in parte in italiano:
riepilogo della scelta («→ ha pagato…», «→ concessi 3 tiri prima del 75'»), «Pari al 78': il mister…», titoli di cross, angoli e gol, compito del mister, distacchi in
classifica, interviste ricordate, ritiro, prestiti, prima squadra. Dizionario: `tools/lingua/diz/zz-collaudo-3413.json`.

Testi accorciati dal codice prima della traduzione (src/18 sommario delle notizie, src/16 riga sotto il titolo): in inglese ora si traduce la frase intera e poi si
accorcia (`__LINGUA.taglia`). Senza inglese la riga è la stessa di prima.

## Prove
- `lingua-3410`: verde e rosso come atteso. Controllo nuovo (6) sulla rilettura: col motore di prima cade («Neutsche Piga|Vorldwide»), con quello nuovo passa.
- `lingua-pronta-4150`, `lingua-avvio-3411`: verde e rosso come attesi.
- Braccio italiano di `lingua-3410`: nessuna richiesta del dizionario, letture del browser originali, stesso salvataggio.

## Visto e non toccato (riguarda l'italiano)
«⚽ Terzi segna su assist di primavera!»: il cognome del compagno arriva come «primavera» quando il nome finisce per «Primavera». È un difetto del testo italiano.

Se en.js va in conflitto: `node tools/lingua-build.mjs`, mai a mano.
