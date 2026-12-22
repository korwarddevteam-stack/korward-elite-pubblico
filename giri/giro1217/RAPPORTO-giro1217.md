# Giro 1217 (PO-1449) — le sonde cercavano ancora «Vedi le formazioni»

Voce nuova: rossi del treno grande del 22/12 (corsa 50941874567), gruppo «partita non raggiunta / tasti non trovati» dello smistamento.

## Causa (controllo, non gioco)
Il commit e6310aa8 (giro 1160P, 21/12) ha cambiato il sottotitolo del tasto «Gioca la partita» della pre-partita da «Vedi le formazioni…» a
«Formazioni, ingresso in campo…». Le sonde che premevano il tasto cercando il testo «Vedi le formazioni» non lo trovavano più e la partita
restava ferma su matchday. prepartita-287 cercava «Solo le tue azioni» con la S maiuscola (il testo ora è minuscolo).

## Correzione (solo sonde)
- avvio-703, avvio-714, pullman-1020, tocco-720: regex `/Vedi le formazioni|Gioca la partita|Diplomatico|Siamo pronti|Continua/i`.
- formazioni-204, formazioni-262, formazioni-339, rigorista-257: prima il tasto per marca `[data-cpm="gioca-336"]`, poi il testo vecchio.
- ingresso-294: `premi()` preferisce il tasto `[data-cpm=gioca-336]` quando cerca «Vedi le formazioni».
- prepartita-287: `/solo le tue azioni/i`.

## Misura
Verdi sul banco: avvio-703, pullman-1020, tocco-720, formazioni-204, formazioni-262, formazioni-339, ingresso-294, rigorista-257,
prepartita-287 (braccio rosso compreso dove la sonda ne ha uno).

## Resta rosso: avvio-714 (causa diversa, non di questo giro)
Ora la sonda arriva all'ingresso in campo, ma nel braccio verde la fase resta `walkout` per tutti i 110 s della prova: corpi pronti
(`__CPM_HYPER_COMPILED74` vero), attesa dei corpi spenta (`__CPM_ATT196` falso, `__CPM_WALKHOLD74` falso). Il banco disegna a
**3,3 fotogrammi al secondo** durante l'ingresso. L'ingresso dura 10,5 s di scena (`WALK_DUR`) e il tempo di scena per fotogramma ha un
tetto: a quella cadenza non finisce entro il tempo della prova. Uguale anche col rosso del giro 1222 (`__CPM_NO_G1222`), quindi non dipende
da quel giro. Da misurare a parte: è il banco che è lento o l'ingresso è diventato più pesante?
