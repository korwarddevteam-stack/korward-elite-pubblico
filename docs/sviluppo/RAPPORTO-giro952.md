# Giro 952 (PO-1167) — Requisiti Google Play dal 15/02/2027 e la nostra TWA

Letto il 15/12/2026. Nessuna modifica al gioco.

## Fonti ufficiali
- Memoria + DEX: https://support.google.com/googleplay/android-developer/answer/18852573 (copia letta il 12/12)
- Annuncio: https://android-developers.googleblog.com/2026/08/app-quality-memory-optimization-secure-onboarding.html (dice «febbraio 2027»; la data 15/02 e le soglie vengono dalla pagina di aiuto)

## Cosa chiede Google (dalla pagina di aiuto)
- Dal 15/02/2027: memoria dinamica (Anonymous RSS + Swap) e memoria bitmap entro soglia, misurate con il P90 giornaliero su 7 giorni in Android vitals, solo Android 16+, telefoni e tablet.
- Soglie app, primo piano, per RAM del telefono: 4 GB 2 GB · 6 GB 2,25 GB · 8 GB 2,25 GB · 12 GB 3,25 GB · 16 GB 4,25 GB. Giochi: 2,25 · 2,75 · 3,5 · 4 · 5 GB. Bitmap: nessun limite in primo piano, 200 MB in servizio percepito/sfondo, 400 MB in cache. Sotto i 4 GB e sopra i 18 GB: n.d.
- App o gioco: decide la categoria scelta in Play Console (sbagliarla per avere soglie più larghe viola la policy Metadata).
- DEX: app con codice DEX > 10 MB (giochi > 50 MB) devono avere almeno 25% di offuscamento/ottimizzazione/riduzione (R8). Si valutano solo i numeri disponibili.
- Se si sforano: «può influire su visibilità e capacità di pubblicazione». Nessuna esenzione dichiarata (né per TWA né per WebView) in quelle pagine.

## La nostra app (letto nel repo, twa/android/app/build.gradle)
- È una TWA: nessun codice proprio, solo `androidbrowserhelper:2.7.3`, `minifyEnabled false`, targetSdk 36 (già a posto).
- **DEX**: l'app contiene solo la libreria di Google, quindi quasi certamente molto sotto i 10 MB. Non misurato qui (serve costruire l'AAB). Se sotto soglia la regola R8 non si applica. Abilitare `minifyEnabled true` è comunque un cambio piccolo e a basso rischio, ma non è necessario e non lo faccio in questo giro.
- **Memoria**: la pagina non dice di chi sia la memoria di una TWA, il gioco gira nel processo di Chrome. Non posso confermare come Android vitals la attribuisca alla nostra app: va letto in Play Console, sezione Android vitals > Memoria, quando ci sono dati. Per riferimento, le nostre misure interne del giro 938 sono sotto i 400 MB alla terza partita (heap JS, non lo stesso numero), lontane dai 2 GB della soglia più bassa; la soglia vale solo per telefoni da 4 GB in su.
- Se la categoria in Play Console è «Gioco», valgono le soglie giochi (più larghe).

## Cosa blocca la richiesta di produzione del 19/12
Niente di questa regola: è in vigore dal 15/02/2027, dopo la richiesta. Bloccano invece (dal repo e dalle note di progetto, non da queste pagine):
1. Il repo punta ancora a `antoniovairo-rgb.github.io` (strings.xml, AndroidManifest, twa-manifest.json), che risponde 404. Serve il nuovo AAB con `https://korward-elite.pages.dev`.
2. `assetlinks.json` sul nuovo host con lo SHA-256 della chiave di Play App Signing, altrimenti la TWA si apre con la barra di Chrome.
3. URL privacy della scheda Play sul nuovo host.
4. 14 giorni di test chiuso con 12 tester (verso il 20/12 secondo le note).

## Cosa non blocca ma conviene
- Guardare Android vitals dopo il lancio per la memoria; DEX sotto soglia.
- Zero-Tap Sign-In (aprile 2027, annuncio del blog): vale per app con accesso utente; il gioco non ha login, non applicabile (non verificato nel dettaglio).
