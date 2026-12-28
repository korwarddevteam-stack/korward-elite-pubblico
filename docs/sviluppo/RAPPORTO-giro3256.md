# Giro 3256 (PO-3483) - Nelle scene fuori dal campo chi non e' inquadrato non si disegna

Le maglie coi muscoli non passano dal controllo automatico «e' nel quadro?» (giro 2534: la loro sfera e' un punto fra i piedi), quindi il telefono disegnava tutti a ogni fotogramma, anche chi stava dietro la camera.

Ora, per la durata di un disegno, si spengono le maglie di chi sta tutto fuori dalla camera (`_fuori3256` / `_dentro3256`, src/16, nel disegno comune `_velo1029`). Sfera attorno al bacino, una volta e mezza la distanza dell'osso piu' lontano, posizione aggiornata al momento.
Una maglia mai disegnata, o con una trama non ancora in scheda, si disegna comunque: nessuno scatto quando entra. Mai in partita, mai dove ci sono ombre vere.

| disegni per fotogramma (mediana) | prima | dopo | tolti quando qualcuno e' fuori |
|---|---|---|---|
| spogliatoio | 71 | 36 | 49% (58% dei triangoli) |
| presentazione | 106 | 85 | 20% (23%) |
| ritiro | 306 | 145 | 16% (16%); la mediana cambia con la ripresa |
| parata | 256 | 240 | 14% (13%) |
| festa | 92 | 85 | 8% (11%) |

Tempo del processore per disegnare un fotogramma, sul banco: ritiro 3,4 -> 2,3 ms, spogliatoio 1,0 -> 0,7 ms, ufficio (nessuno fuori) 0,3 -> 0,3 ms. Il controllo da solo costa 0,003-0,04 ms. Sul telefono non misurato.

**Immagine identica.** Lo stesso istante disegnato con e senza la regola: 0 punti diversi in 16 scene (ritiro, spogliatoio, festa, parata, presentazione, autografi, ufficio, infermeria, fisioterapista, firma, zona mista, scuola, ospedale, bordo campo, beneficenza, spot).
Pullman e gala non giudicati: non passano dal velo sul banco e la regola li' non si accende.

Guardiano `fuori-quadro-3256` (~80 s, ritiro, spogliatoio, festa, parata), braccio rosso dentro ogni confronto (`__CPM_NO_G3256`).

Verdi: fuori-quadro-3256, spogliatoio-854, ritiro-gradoni-3117, ritiro-viso-3073, festa-braccia-3114, capelli-aperto-3145, applauso-3164, passi-cerchio-3181, autografi-tutti-3222, capelli-copia-3231, tifosi-parata-2830, volti-gpu-590, parata-1074, serata-261, mappa-unica.
Rossi in coda con altre prove e verdi da soli: chi-conta-3228, ritiro-489 (braccio verde), viso-sempre-3227 (caso infermeria).
**Rosso anche con la regola spenta:** presentazione-2559, punto C (immagini della scena oltre +2%). Tolti volti e capelli dal conto, le feste a tema pesano 0,2-0,4 Mpx piu' della scena vecchia per i cartelloni 1280x220 e 1536x484: non toccato, e' della scena di presentazione.
Non girati: gate completo, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
