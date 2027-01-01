# Fonti dei Crediti (PO-238) — verificate il 14/10

Fonti: risposte del PO al questionario del 14/10 (DECISIONI.md) e verifica sulle pagine ufficiali. Dove il dato non è verificabile: «Non posso confermarlo».

Giro 25b (15/10, decisione PO «Rimettile con la loro fonte»): le ultime cinque righe tornano nei Crediti con la fonte già presente nel repo. Decisione PO «Senza riga licenza»: per «Regular Male» e per i ritratti la schermata mostra autore e provenienza senza riga Licenza; lo stesso vale per le righe con Licenza «—».

Giro 161b (11/11, decisione PO «Togliere il file»): il suono «Stadium joy shouting crowd» (n. 3022, licenza propria del sito d'origine, non CC0) è uscito dal repo, dal gioco e dai Crediti; la sua riga è tolta. Il testo della licenza letto l'11/11 resta come documentazione in `docs/sviluppo/giro161/`.

Giro 184 (13/11, PO-374, decisione PO 12/11 «Toglierli dal repo»): gli originali CGTrader (`assets/source/cgtrader-soccer-player/originals/`: FBX, OBJ/MTL, GLB parziali; e `TEXTURES.zip`) sono tolti dal repo e dal sito il 13/11; restano nella storia git (nessun force push, decisione PO) e il PO li conserva nel suo acquisto CGTrader. Il gioco usa solo i GLB convertiti in `assets/` (verificato con grep e sulla rete del browser, rapporto `docs/sviluppo/RAPPORTO-giro184.md`). Guardiano `licenze-184`: nessun originale CGTrader/Mixamo/Rohr in `assets/`, `dist/`, `dist-web/`.

Giro 233 (17/11, PO-453 «primo avvio leggero»): le quattro texture della testa del pacchetto CGTrader (`assets/hair-colors/source-textures/HEAD_hair_{brown,black,blond,auburn}.png`) hanno una copia in formato WebP in `assets/hair-colors/webp/` (stesso disegno 2048×2048, ritaglio alfa identico pixel per pixel, 9,91 → 0,85 MB), prodotta da `tools/capelli-233.py`. È un cambio di formato dello stesso file già in elenco (riga «Giocatori 3D … CGTrader»): stessa fonte, stessa licenza, nessuna risorsa nuova. I PNG restano nel repo: li usa il braccio rosso `__CPM_NO_G233`.

| Risorsa | Autore | Licenza | Fonte |
|---|---|---|---|
| Giocatori 3D «Soccer Player - Rigged» (CGTrader) | Hisenberg | Royalty Free (standard) — dichiarata dal PO | ordine CGTrader #17876008 del 2026-09-20, ricevuta (foto) nel repository privato korward-elite-asset, ricevute/po238-ordine-cgtrader.jpg |
| Corpo «Regular Male» | Mixamo (Adobe) | — (dichiarata dal PO la provenienza) | risposta PO 14/10 |
| Ritratti delle figurine | generati con l'API a pagamento di OpenAI | — | risposta PO 14/10 |
| Font Great Vibes | Robert Leuschke («The Great Vibes Pro Project Authors») | SIL Open Font License 1.1 | github.com/google/fonts/blob/main/ofl/greatvibes/METADATA.pb, OFL.txt |
| Font Barlow, Barlow Condensed | Jeremy Tribby («The Barlow Project Authors») | SIL Open Font License 1.1 | github.com/google/fonts/blob/main/ofl/barlow/ e /barlowcondensed/ |
| Suoni «The Designer's Choice» (fischietti, applausi/boato, impatti) — giro 149 | Nicholas A. Judy | CC0 1.0 (licenseurl dell'oggetto, caricato dall'autore) | archive.org/details/Designers-Choice-Collection-{Whistles,Crowds,Fight,Cloth,Metal,Sports}, letta il 10/11; file per file in assets/audio/LICENZE.json |
| Suoni «Interface Sounds» e «85 Short Music Jingles» — giro 149 | Kenney | CC0 (pagina + License.txt nel pacchetto) | opengameart.org/content/interface-sounds · /content/85-short-music-jingles, lette il 10/11 |
| Musica «Victory Fanfare Short» — giro 149 | cynicmusic | CC0 | opengameart.org/content/victory-fanfare-short, letta il 10/11 |
| Musica «Beach Sports Theme (Loop)» — giro 149 | Trex0n (nota sulla pagina: Cal McEachern) | CC0 | opengameart.org/content/beach-sports-theme-loop, letta il 10/11 |
| Musica «Aeitian National Anthem» — giro 1010 (PO-476, inno a centrocampo; usati i primi 9 s con dissolvenza, `assets/audio/music/ceremony/inno-centrocampo.*`) | Spring | CC0 | opengameart.org/content/aeitian-national-anthem, letta il 15/12 |
| Musica «Happy Adventure (Loop)» — giro 149 | TinyWorlds | CC0 | opengameart.org/content/happy-adventure-loop, letta il 10/11 |
| Suono «Brusio di folla» (file `assets/audio/sfx/crowd/brusio-folla-korward.wav`) | generato per Korward Elite (giro 20, 14/10) | nostra: nessun campione di terzi, solo sintesi da numeri pseudo-casuali con seme fisso | tools/gen-crowd-bed.mjs (procedimento nel commento in testa e in assets/audio/sfx/crowd/README.md). Sostituisce il vecchio mp3 «football crowd 3» (fonte e licenza non verificabili: su freesound.org l'id 69245 è un altro suono), tolto dal repo e dal gioco su decisione PO 14/10 «Sostituiscilo» (DECISIONI.md, «14/10 sera — brusio di folla») |
| DiceBear (libreria) | Florian Körner | MIT | dicebear.com/licenses, github.com/dicebear/dicebear LICENSE |
| DiceBear «Avataaars» | Pablo Stanley | «Free for personal and commercial use» — dichiarata da dicebear.com e dai metadati della libreria inclusa (`assets/dicebear-avatars.min.js`: `license.name`, `url` avataaars.com; giro 68). Testo originale su avataaars.com: Non posso confermarlo (sito non raggiungibile durante la verifica) | dicebear.com/licenses, assets/dicebear-avatars.min.js |
| DiceBear «Micah» (Avatar Illustration System) | Micah Lanier | CC BY 4.0 (attribuzione obbligatoria: nei Crediti autore, fonte figma.com/community/file/829741575478342595 e link creativecommons.org/licenses/by/4.0, dai metadati della libreria inclusa) | dicebear.com/licenses, assets/dicebear-avatars.min.js |
| React/ReactDOM 18.2.0, Three.js r128, Babel standalone 7.23.6 | come da rapporto giro 15 | MIT | docs/sviluppo/RAPPORTO-giro15.md |
| Microsoft Rocketbox: giornalista e presentatori delle cerimonie (`assets/actor-journalist.glb`, `actor-presenter.glb`, `actor-presenter-f.glb`; Female_Adult_15, Male_Adult_03, Female_Adult_11) | Microsoft (github.com/microsoft/Microsoft-Rocketbox) | MIT | docs/archivio/EXTRA-FIELD-MODELS.md (righe 5-7 e 96: «licenza MIT» dal README Rocketbox, 12/2020). Il testo dell'avviso di copyright della LICENSE non è nel repo: vedi docs/sviluppo/RAPPORTO-giro25.md, giro 25b |
| Animazioni Mixamo (`assets/anim-*.glb`, `cgtrader-clip-mixamo.glb`, `cgtrader-clip-po*.glb`) e modello CH38 (`assets/footballer*.glb`) | Mixamo (Adobe) | «royalty free for personal, commercial, and non-profit projects, including creating video games» (FAQ Adobe) | tests/character-lab/CLIP_REGISTRY.md (tabella licenze, righe 10, 26, 53), FAQ helpx.adobe.com/creative-cloud/faq/mixamo-faq.html; CH38 «Mixamo»: docs/LIVE_MATCH_ENGINE_ANALYSIS.md riga 268 |
| Animazioni Anderson Rohr (`assets/cgtrader-clip-rohr.glb`: 28 clip riadattate allo scheletro CGTrader; il gioco usa `rohr-clapping-hands-up`, ripiego `rohr-clap-twice-hand-up`, per il saluto della serata di presentazione — giro 240, PO-499) | Anderson Rohr | «This pack can be used for free in both personal and commercial projects. Attribution is not required […] You may not redistribute, resell, or repackage this pack as a standalone product.» | andersonrohr.gumroad.com/l/mocap_pack5 e /l/mocap_pack4 (sezione «Licensing», riletta dal giro 180b il 12/11/2026); tests/character-lab/CLIP_REGISTRY.md; registrazione completa più sotto |
| Movimenti delle esultanze (`assets/mocap-cmu/*.glb` nel repo asset privato: bachata, giubilo, aereo, treno, ricavati da registrazioni dell'archivio e cotti con `tools/mocap-4063/` — giri 4063-4066) | CMU Motion Capture Database (Carnegie Mellon University) | Uso consentito anche commerciale dentro un prodotto; i dati non si rivendono come tali (sezione «FAQs», riletta dal giro 4063) | mocap.cs.cmu.edu/faqs.php («may be copied, modified, or redistributed without permission») e data.4tu.nl/datasets/0448aab2-3332-449f-a8e2-d208cb58c7df («You may include this data in commercially-sold products, but you may not resell this data directly, even in converted form»); lettura adottata dal coordinatore il 01/01/2027, non un parere legale |
| GLTFLoader e SkeletonUtils (esempi di three@0.128.0) | three.js authors | MIT, come Three.js — «Copyright © 2010-2021 three.js authors» | src/00-head.html righe 64-65 (three@0.128.0/examples/js/...); LICENSE del pacchetto npm three 0.128.0 (devDependency di tests/visual/package.json), che contiene anche examples/js |
| Effetti sonori sintetizzati con Web Audio | realizzati per Korward Elite | — | assets/audio/README.md (righe 6-7), src/09-audio-scout-anagrafiche.jsx |
| Icone dell'app e grafiche dello store | realizzate per Korward Elite | — | tools/gen-pwa-icons.mjs, tools/gen-store-graphics.mjs |

## Clip Anderson Rohr (giro 180b, 12/11/2026) — registrazione completa

**Giro 256 (17/11/2026, seguito di PO-499, decisione PO «Alternarle»):** il saluto della serata usa **tutte e due** le clip indicate dal PO, una serata `rohr-clapping-hands-up` e la successiva `rohr-clap-twice-hand-up` (stesso file, stessa licenza, nessun asset nuovo).

**Giro 240 (17/11/2026, PO-499, decisione PO «Posa ora, clip nella 197»):** le clip **entrano nel gioco**: il saluto della serata di presentazione usa `rohr-clapping-hands-up` (ripiego `rohr-clap-twice-hand-up`). Come deciso dalla madre nel giro 180c, la riga è ora **nella tabella** qui sopra e nella finestra Crediti del gioco (`src/17`, voce «Animazioni Anderson Rohr»; guardiano `crediti-254`), e `assets/cgtrader-clip-rohr.glb` (1.878.652 byte) **entra in `dist/`** (`tools/build-dist.mjs`, `tools/validate-dist.mjs`). Gli originali (zip, FBX) restano fuori dal repository e dal pacchetto (`licenze-184`). Il testo che segue è la registrazione del giro 180b, lasciata com'era.

**Perché fuori dalla tabella:** il guardiano `crediti-254` pretende nella finestra Crediti del gioco ogni riga della tabella qui
sopra (conta ogni riga che comincia con «|», per questo qui è un elenco); aggiungere la riga senza toccare `src/` lo renderebbe rosso, e il mandato del giro 180b vieta cambi a `src/` (le clip non
sono ancora collegate ai gesti). La riga entra in tabella **quando** le clip entreranno nel gioco — domanda aperta per la
sessione madre nel rapporto 180b §6. **Decisione madre (180c):** la riga entra in tabella e nella finestra Crediti solo quando le clip
entreranno nel gioco; la riga di cortesia è preparata (non attivata) nel rapporto 180c §7.

- **Risorsa:** 28 clip di animazione (giro 184 = 180d; 24 nel 180c, 9 nel 180b) convertite e riadattate allo scheletro CGTrader, file `assets/cgtrader-clip-rohr.glb` (nessuna mesh, solo animazioni; **fuori da `dist/`** finché il gioco non lo carica)
- **Autore:** Anderson Rohr
- **Fonte:** «Free mocap pack 05: Soccer» <https://andersonrohr.gumroad.com/l/mocap_pack5> e «Free mocap pack 04: Crowd Reactions» <https://andersonrohr.gumroad.com/l/mocap_pack4> (Gumroad)
- **Licenza, parola per parola (sezione «Licensing», identica sulle due pagine, riletta alla fonte il 12/11/2026):** «This pack can be used for free in both personal and commercial projects. Attribution is not required, but feel free to tag me (my socials: https://linktr.ee/andersonrohr). I’d love to see what you create with it. You may not redistribute, resell, or repackage this pack as a standalone product.»
- **Credito nel gioco:** non richiesto dalla licenza («Attribution is not required»)
- **Scaricamento:** **scaricato dal PO il 12/11/2026** (carrello Gumroad a prezzo 0) e messo a disposizione della sessione tramite una sua cartella Drive condivisa via link; zip: pack 05 135.824.549 byte, sha256 `1a26159823911a0b509cee8b82e1f9916714dcf0dc71e90139ece7fc99792c44` · pack 04 161.335.621 byte, sha256 `56fcdcc77ceb7d4591309fbb088f32c35f2a39aebe087344fff1282c69721786`
- **Originali:** gli zip e gli FBX **non sono nel repository né in `dist/`** (tenuti solo in una cartella temporanea fuori dal clone e cancellati a fine giro); rete di sicurezza in `.gitignore`
- **Rischio repo pubblico:** il GLB convertito si scarica come file a sé dal repository pubblico; se questo sia «redistribute … as a standalone product»: Non posso confermarlo. **Rischio accettato dal PO il 12/11/2026**, come per CGTrader e Mixamo

## Altri brani e suoni di terzi nel repo (giri 161-3513, aggiunto il 28/12)

Righe prese da `docs/sviluppo/RAPPORTO-giro3513.md`: licenza letta sulla pagina dell'autore alla data indicata in ogni riga; quelle datate 28/12 lette quel giorno alla fonte, le altre alla data del registro, non rilette il 28/12. Ogni file ha la sua riga in `assets/audio/LICENZE.json`.

- Suoni della folla «Match amical France-USA» (`sfx/crowd/ohh-1` e altri 4) — giro 161 · Romainbehar (Wikimedia Commons, «Own work», 9 June 2018) · CC0 1.0 · commons.wikimedia.org/wiki/File:Match_amical_France-USA_-_58241_spectateurs_-_Action_rat%C3%A9e_sur_faute_21h38.ogg, letta il 11/11
- Musica «Triumphant» — giro 161 (`music/awards/trionfo`) · Emma_MA · CC0 · opengameart.org/content/triumphant, letta il 11/11
- Musica «The World Is Ours» — giro 161 (`music/ceremony/il-mondo-e-nostro`) · Zane Little Music · CC0 · opengameart.org/content/the-world-is-ours, letta il 11/11
- Musica «Storm Chasers» — giro 316 (`music/ceremony/cacciatori-di-tempeste`) · Eldritch Grim · CC0 · opengameart.org/content/storm-chasers, letta il 21/11
- Suono «The Designer's Choice», Ambiences (`sfx/crowd/caldo-2`) — giro 161 · Nicholas A. Judy (The Designer's Choice) · CC0 1.0 · archive.org/details/Designers-Choice-Collection-Ambiences, letta il 11/11
- Musica «Determined Pursuit (Epic Orchestra Loop)» — giro 429 (`music/menu/429-a-orchestra`) · Emma_MA · CC0 · opengameart.org/content/determined-pursuit-epic-orchestra-loop, letta il 27/11
- Musica «Virtual Rush (loop)» — giro 429, non usato nel gioco (`music/menu/429-b-elettronica`) · Vitalezzz · CC0 · opengameart.org/content/virtual-rush, letta il 27/11
- Musica «Fever Stadium (bpm165)» — giro 429 e 2562 (`music/menu/429-c-stadio`) · MintoDog · CC0 · opengameart.org/content/fever-stadium, letta il 27/11
- Musica «The Ancient Legend» — giro 2696 (`music/temi/2696-vigilia`) · vitalezzz · CC0 · opengameart.org/content/the-ancient-legend, letta il 25/12
- Musica «A Legend Will Rise» — giro 2696 (`music/temi/2696-vittoria`) · CodeManu · CC0 · opengameart.org/content/a-legend-will-rise-orchestral, letta il 25/12
- Musica «At Home - Orchestral» — giro 2696 (`music/temi/2696-vita`) · Wolfgang_ · CC0 · opengameart.org/content/at-home-orchestral, letta il 25/12
- Musica «Prologue Theme» — giro 2696 (`music/temi/2696-presidente`) · CleytonKauffman · CC0 · opengameart.org/content/prologue-theme, letta il 25/12
- Musica «Cinematic percussion loop» — giro 3497 (`music/temi/2696-vigilia-b`) · Marwan Antonios · CC0 · opengameart.org/content/cinematic-percussion-loop, letta il 28/12
- Musica «Hero's Reprise» — giro 3496 (`music/temi/2696-vittoria-b`) · nene · CC0 · opengameart.org/content/heros-reprise, letta il 28/12
- Musica «Silver Lining (2025 remix)» — giro 3496 (`music/temi/2696-vita-b`) · Bobjt · CC0 · opengameart.org/content/silver-lining, letta il 28/12
- Musica «Pirates Incoming» — giro 3497 (`music/temi/2696-vigilia-c`) · Eldritch Grim · CC0 · opengameart.org/content/pirates-incoming, letta il 28/12
- Musica «Happy moments (piano 1.4)» — giro 3513 (`music/temi/2696-tenera`) · Centurion_of_war · CC0 · opengameart.org/content/happy-moments, letta il 28/12
- Musica «Epic Trial» — giro 3513 (`music/temi/2696-sfida`) · Eldritch Grim · CC0 · opengameart.org/content/epic-trial, letta il 28/12
- Suoni di tamburi, cori, campo e ambienti — giri 2693-2695, 3494, 3513 · generati per Korward Elite · nostri: nessun campione di terzi (la sala parte dal letto CC0 `sfx/crowd/letto-2`) · tools/audio-2693/, tools/audio-3494/genera.py
