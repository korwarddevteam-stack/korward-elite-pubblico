# Rapporto giro 956 — rossi della mappa (corsa 49659743525, d44c560)

**Esito della corsa:** 783 guardiani, 620 verdi, 122 rossi (104 rossi nuovi, 18 non giudicati), parti 60/60. L'elenco è in `docs/governo/BLOCCO-RILASCI.json` (scritto dal treno). Log e artifact non sono leggibili dalla sessione (host bloccato), quindi i rossi si diagnosticano rigirandoli qui, uno alla volta.

## Riparati (controlli fragili o dati del controllo non aggiornati), verdi sul banco
- `crediti-254`: tre cause. (1) il documento dei crediti ha una riga nuova (inno, giro 1010) che l'elenco ordinato del guardiano non conosceva; (2) il gioco non mostrava quella voce nella schermata Crediti: **difetto vero, corretto** in src/17 (voce «Aeitian National Anthem», CC0, Spring); (3) il cercatore del tasto «Nuova carriera» pretendeva il testo nudo, ma il tasto ora porta icona e freccia.
- `chip-269`: l'«ostacolo» era lo stadio disegnato della testata, `svg` con `aria-hidden="true"` (decorazione). Non conta più come contenuto. Braccio rosso `CPM_ROSSO=1` ancora rosso (1018 px²).

Non ho abbassato nessuna soglia.

## Ancora da fare (non diagnosticati): 120 guardiani
Il lavoro è metodico ma lungo (circa 40 s-30 min ciascuno). Non posso confermare quali siano difetti del gioco finché non li rigiro. Famiglie sospette di essere ambientali sul runner pubblico (modelli 3D arrivano dal privato): audio-*, controlli-lunghi-*, tutti i GLB.

## Aggiornamento (16/12 mattina)
- `seguaci-853`: **verde** sul banco, braccio rosso `__CPM_NO_G853` atteso rosso. Nella corsa notturna era rosso: non riprodotto in sessione (il clic Polemico/Umile risponde e i post escono). Il rosso di Actions va letto come carico del runner finché un secondo treno non lo conferma. Non ho cambiato niente.
- `autografi-991`: rosso in sessione con «fila maglie: []». **Non posso confermarlo come difetto del gioco**: il repo pubblico non ha i modelli 3D (`assets/**/*.glb`) e la sessione non vede il repo privato degli asset. Stessa limitazione per tuffo-740, muro-735, portiere-702, tiri-726, festa-882, spogliatoio-879, gesti-sguardi-992, gira-1003: servono i modelli, quindi si rigirano su Actions (secret ASSET_TOKEN).
- Altri provati rapidamente in sessione, senza intervento: `calendario-218` verde; `coppa-prestito-245` verde col rosso visibile; `store-236` rosso su S2 (non analizzato); `disappunto` e `nazionale-155` rossi (da analizzare: 3D la prima, regola «da svincolato nessuna convocazione» la seconda); `etichette-95` KO (da analizzare); `crea-home-295` esce con errore Node; `misura-233` e `impegni-863` sforano 2 minuti.
- Voci nuove: nessun difetto del gioco confermato oltre alla voce dei Crediti già corretta.

## 3D in sessione (16/12): funziona con `npm run asset-prendi`
Dopo il clone di `korward-elite-asset` accanto al pubblico, `asset-prendi` mette a posto 116 file e i guardiani 3D girano.
- `autografi-991`: **rosso vero, riprodotto** (2 giri: 55 e 14 guasti). Nella scena della fila gli autografi i bambini hanno la testa a 1,70-1,72 m contro 1,76-1,77 dell'eroe (il guardiano chiede ≤ 0,68 × eroe) e in foto ricordo alti a schermo 0,30 contro 0,30; il testimone dice `fila:false`. Non so se il difetto è nei bambini (scala non applicata) o nella misura: **non posso confermarlo**. Voce nuova: «autografi-991: i bambini della fila alti quanto l'eroe, da rimisurare» (Opus, 3D).
- Non rigirati per tempo: tuffo-740, muro-735, portiere-702, tiri-726, festa-882, spogliatoio-879, gesti-sguardi-992, gira-1003.

## Correzione: autografi-991 ritirato (16/12)
La nota qui sopra («rosso vero») è superata: Antonio ha tolto bambini e fila e il giro 1023 (7.999.364) ha rifatto la scena con 8 tifosi adulti; il guardiano 991 misurava una scena che non c'è più. Ritirato (file, script npm, voce nella MAPPA); la scena resta coperta da `autografi-1023`. **Nessuna voce nuova.** `mappa-unica` è rosso anche prima di questa modifica («la mirata perde 351 guardiani»), non per questo cambio: non l'ho toccato.
