# Giri 3013 · 3014 · 3015 (PO-3240 · 3241 · 3242) — I volti sono già pronti quando si apre la scena

Antonio, 26/12: «Nelle scene 3D i volti devono essere già caricati!»

## Censimento (38 scene aperte da zero, corpi accesi, banco)
Volti in quadro senza la loro testa quando si alza il velo (tetto di 10 s), e quanto dopo l'apertura era pronta l'ultima:

| Scena | Prima | Ultima pronta | Dopo |
|---|---|---|---|
| infermeria | 2 su 2 | 23,2 s | 0 |
| fisioterapista | 2 su 2 | 21,4 s | 0 |
| festa | 5 su 5 | 79,2 s | 0 (si scopre in 14,6 s, prima 20,8) |
| preparatore | 3 su 3 | — | 0 (10,2 s, prima 18,3) |
| trainer | 1 | 4,2 s | 0 |
| piano tattico | 2 | 18,2 s | 0 |
| investimento | 2 | 11,3 s | 0 (7,8 s, prima 18,1) |
| matrimonio | 4 su 4 | — | 0 |
| vacanza | 1 | 10,2 s | 0 |
| murale | 4 su 6 | — | preparato quando è in coda; scena non rimisurata |
| contestazione | 5 su 6 | — | preparata quando è vicina; scena non rimisurata |
| autografi | 2 su 3 | 76,8 s | 0 su 9 (guardiano volti-autografi-2715) |
| parata | 16 su 16 | 80,9 s | 0 su 66 (guardiano volti-parata-2716) |

Le altre scene non avevano volti in ritardo. Il «dopo» di queste righe (tranne autografi e parata) è misurato con le teste già preparate sul disco.
Se si entra in una scena pochi secondi dopo l'avvio la preparazione può non essere finita: 20 teste, circa 1-3 s l'una sul banco.

## Cause e correzioni
1. **3013** Nella Home si preparavano solo le teste della prossima partita (se l'ultima è stata giocata dal vivo), del ritiro, della parata e degli autografi.
   Ora anche le persone della carriera: eroe, mister, presidente, medico, fisioterapista, autista; poi staff, compagni, tifosi del murale e della contestazione.
   A turno libero, sul disco, niente in memoria (`persone3013`/`scaldaPersone3013`, src/16; effetto in src/18). Col disco pieno escono per ultime.
2. **3014** Sotto il velo la fila cuoceva nell'ordine di nascita dei corpi. Ora prima chi è più grande nel quadro (`_ordina3014`).
3. **3015** Le teste già sul disco si leggevano una alla volta, dietro a quelle da cuocere, e ogni lettura aspettava il filo principale occupato a montare i corpi
   (le prime due 4,9 e 5,7 s). Alla parata, con 23 teste su 23 già sul disco, fino a 64 corpi su 66 restavano senza. Ora si leggono insieme, fuori dalla fila
   (`_letti3015`, al massimo 24). `volti-parata-2716` era rosso già su 7.999.744: ora è verde.

## Controlli
- Nuovo `volti-casa-3013` (~1 min): A Home prepara · B infermeria senza volti in ritardo · C niente resta in memoria · D disco pieno · E ordine sotto il velo · F lettura
  con la fila occupata. Rossi `__CPM_NO_G3013`, `__CPM_NO_G3014`, `__CPM_NO_G3015`.
- Verdi: cottura-2170, volti-parata-2716, volti-autografi-2715, casa-2356, volti-ritiro-2228, volti-1029, velo-2668, attesa-2055.
- `casa-2356` e `volti-autografi-2715` spengono il 3013: contano le loro teste.
- Rossi già su 7.999.744 senza questi giri (stesso banco): apri-2907, carico-2052, volti-1073.
- `volti-parata-2716` aspetta anche le persone del 3013, che stanno nella stessa fila.
- `teste-502` verde da solo; girato insieme a un altro guardiano era rosso (P e D misurano tempi).
- Stessa corsa, stesso browser, parata con e senza 3014+3015: 0 contro 62 corpi su 66 in ritardo, attesa 23,1 contro 29,1 s.
- Memoria della Home (heap dopo la raccolta): 23,9 MB con 20 teste preparate, 21,1 MB senza.

## Limiti misurati
- Su un disegno lentissimo (banco a densità 3, pochi fotogrammi al secondo) la parata tocca ancora il tetto di 10 s e si scopre coi volti in ritardo (17 su 18, uguale a prima):
  letture e montaggio dei corpi si dividono lo stesso filo. Il tetto non è stato alzato per non allungare l'attesa.
- Niente foto prima/dopo: sul banco i corpi della parata sono piccoli e l'infermeria, scoperta a macchina scarica, non mostra differenze. Fanno fede i conteggi.
- Non girati: gate completo, partita-vera, sentinelle, memoria-2483.
