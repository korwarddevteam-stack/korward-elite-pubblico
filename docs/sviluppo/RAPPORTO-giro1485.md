# Giro 1485 · PO-1715 — la telefonata del CT solo a chi e' davvero fuori dalla lista

## Cosa ho trovato
Sonda `misura-racconti-1480`, carriera C (Italia, OVR 84), stagione 3: alla 3ª settimana «📞 Il CT ti chiama personalmente:
«Non sei nella lista per il prossimo torneo»», alla 9ª «Italia 3-2 Francia (con te in campo)» nella qualificazione al Mondiale.
Il momento di carriera `cm_nazionale_escluso` guardava solo presenze (5+) e assenza di convocazioni in calendario, mai se il
giocatore era sotto la soglia del CT.

## Correzione
- `fuoriCT1485(p)` (src/17): vero solo con OVR sotto la soglia di convocazione (livello della nazionale − 8), la stessa della
  convocazione e della scheda Nazionale («Non sei ancora nella lista: il CT chiama da OVR …»).
- La tabella dei livelli (`NAT_CALL_LEVEL_1485`) ora sta in src/17; CareerApp la legge da li', valori invariati.
- Il trigger del momento (src/03) la chiede in piu'. Probabilita' ed effetti invariati.
Rosso `__CPM_NO_G1485` = telefonata anche sopra la soglia.

## Guardiano
`npm run testi-1485` (trigger vero): Italia OVR 84 → niente telefonata · OVR 74 → telefonata · Spagna OVR 80 (soglia 81) → telefonata.
Rosso: telefonata anche a OVR 84.

## Controlli
testi-1485 (verde e rosso), nazionale-155, estratti-809, career-critical, test:logic, save-compat.: tutti 0.

## Letto e lasciato com'e'
- Albo dei ricordi (worldMemory): record di gol del club scritto solo quando migliora; «Firmasti per il doppio» segue la scelta vera.
- Diario: premi e obiettivi personali coerenti coi gol; la corsa al capocannoniere e' gia' sistemata dal giro 1483.
- «Il Sorpasso» del rivale usa il distacco vero in carriera (7.161).
