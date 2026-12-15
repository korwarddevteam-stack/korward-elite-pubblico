# Rapporto · scene dello spogliatoio che cambiano

Voce nuova: «la scena del secchio in testa è carina ma va allungata un po', e vanno individuate altre scene, non può essere sempre la stessa» (Antonio, 09/12 19:59) e «ci devono essere più combinazioni di scene, non sempre la stessa» (Antonio, 10/12 18:13). Il mister in abito del 10/12 è già risolto: ora è in tuta.

## Cosa c'era (misurato su main e1d50da)

- La festa dopo la vittoria (coppa o derby) aveva una sola scena: il gavettone, 7,8 s. Il marcatore bagnato restava in quadro dalle 3,2 alle 4,9 s, poi la camera passava al mister.
- Lo spogliatoio prima della partita (derby, finale, Nazionale, debutto) aveva una sola scena: parla il mister, l'eroe si alza e va al tunnel. La frase del mister era una sola per stile e tipo di partita, quindi sempre la stessa (per esempio Difensivo + Nazionale: «Prima si difende tutti insieme…» ogni volta).

## Cosa cambia (src/16, una riga in src/15)

**Festa dopo la vittoria: tre scene.**
1. **Gavettone**, più lungo: 9,2 s invece di 7,8. Il marcatore bagnato che ride resta in quadro 1,4 s in più e la camera si allarga piano. Il secchio si posa solo a camera girata sul mister, quindi non si vede mai sparire. Le gocce a terra sfumano nella pozza.
2. **Cerchio** (nuova): tutti in cerchio intorno al marcatore, si salta insieme (9 cm, a 1,7 salti al secondo) e la camera gira intorno al gruppo, entrando dal varco lasciato davanti. Riga: «🙌 Tutti in cerchio intorno a …: si salta e si canta!».
3. **Selfie** (nuova): il marcatore scatta un selfie col gruppo dietro, col telefono in mano (clip `rohr-standing-selfie`). Per 1,4 s la camera diventa il telefono, e la polaroid del diario è proprio quel selfie. Riga: «🤳 Selfie di gruppo con …: tutti dentro!».

Anche la voce del diario cambia con la scena: «Gavettone a…», «Tutti in cerchio intorno a…», «Selfie di gruppo dedicato a…».

**Spogliatoio prima della partita: tre scene.**
1. **Mister**: com'era.
2. **Cerchio** (nuova): dopo il discorso tutti si alzano, si stringono in cerchio col mister (con un varco verso la camera), alzano le braccia, poi l'urlo coi pugni al cielo (per esempio nel derby «Uno, due, tre... la città è nostra!»). Poi l'eroe esce verso il tunnel. Dura 16,1 s.
3. **Capitano** (nuova): dopo il mister parla il capitano, in piedi davanti alla panca. Gesticola (giro 884), guarda i compagni (giro 891) e ha la sua frase per tipo di partita. Poi applaude, i compagni applaudono e l'eroe esce. Dura 17,6 s. Il capitano è quello della fascia (`fascia299`); se il capitano sei tu parla il vice; senza capitano questa scena non esce.

**Frasi del mister**: è arrivata una seconda frase per ognuna delle 24 combinazioni di stile e tipo di partita, e le due frasi si alternano.

**Rotazione** (`scenaVaria`): una scena non si ripete mai due volte di fila, e prima di ripeterne una si fa il giro completo. La prima scena la sceglie il seme. Le ultime scene stanno in localStorage, quindi nessun campo nuovo nel salvataggio e nessun aumento di SAVE_VERSION.

## Cosa NON cambia

- Quando le scene si aprono: stesse condizioni di prima (contaFesta882, contaSpogliatoio854).
- La scena dopo la sconfitta (879).
- I tempi interni del secchio (alzata, versata, reazione): i guardiani 887/895/930/931 li misurano identici.
- Sotto `?cpmtest=1` la scelta resta la prima dell'elenco (gavettone, mister), salvo `window.__CPM_SCENA_<festa|pre|frase>`. Così i guardiani di prima vedono la stessa scena.

## Guardiano

`npm run scene-spogliatoio` (GLB acceso, telefono 412x915), una riga nella MAPPA sotto src/16. Rosso: `window.__CPM_NO_GVARIA`, che rimette sempre il gavettone corto e sempre lo stesso spogliatoio.

| Controllo | Verde | Rosso |
|---|---|---|
| ROTAZIONE (9 di fila) | festa cerchio,selfie,gavettone ×3 · pre mister,capitano,cerchio ×3 · frasi b,a alternate | sempre gavettone / sempre mister / sempre la stessa frase |
| FRASI | 24/24 diverse | 0/24 |
| GAVETTONE | fine a 9,25 s, momenti 0-4, secchio posato | 7,89 s |
| CERCHIO (festa) | 8 corpi, distanza minima 0,88 m, salto 0,09 m, deriva 0, foto 14 KB | scena assente |
| SELFIE | telefono a 0,73 m dalla testa, camera-telefono 4 fotogrammi, foto 13,5 KB | scena assente |
| CERCHIO (pre) | 7/7 al loro posto (errore 0), distanza minima 0,48 m, velocità massima 2,24 m/s, urlo, eroe alla porta | scena assente |
| CAPITANO | riga «Capitano · Davide Conti», gesti 3,6 s, sguardo su 3 compagni, applauso a 10,3 s | scena assente |

## Altri controlli (tutti eseguiti in questo giro)

- festa-882 PASS. Ho cambiato una cosa: la durata accettata ora va da 7 a 10 s (prima da 7 a 8,6), perché il gavettone ora dura 9,2 s, come chiesto. La foto a scena ferma passa da 6,75 a 8,15 s.
- spogliatoio-854, spogliatoio-879, gavettone-887, gavettone-895, gavettone-930, gavettone-931, gocce-893, gesti-884, sguardo-891: tutti PASS (verde + rosso).
- mappa-unica verde · test:logic verde · save-compat 15/0 · design-system OK.
- **Non eseguiti**: gate completo (validate-situations), career-critical, partita-vera. Le modifiche stanno nelle scene 3D dello spogliatoio e in una prop della pre-partita, non nel motore.

## Foto (docs/sviluppo/scene-spogliatoio/, 412x915 a 2x)

festa-gavettone-bagnato · festa-cerchio-salto · festa-cerchio-giro · festa-selfie-gruppo · festa-selfie-scatto · festa-selfie-polaroid · pre-cerchio-si-stringono · pre-cerchio-urlo · pre-capitano-parla. I nomi sulle maglie sono quelli finti del banco.

## Cosa resta aperto

- Sul banco le gocce del gavettone cadono al rallentatore: la fisica avanza al massimo di 0,05 s per fotogramma e il banco gira a circa 8 fotogrammi al secondo. Per questo nella foto le gocce a terra sono già sfumate. Su un telefono a 60 fps cadono in meno di un secondo. Come rendono sul telefono non posso confermarlo finché non le vedi tu.
- Selfie: la camera-telefono è messa davanti al viso del marcatore, non esattamente nella mano, così il braccio non copre il quadro.
- Il cerchio prima della partita è un cerchio «a braccia alzate», non abbracciati spalla a spalla: un abbraccio vero richiede di posare le mani sulle spalle dei vicini, cioè un lavoro a parte sulle braccia.
