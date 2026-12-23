# Giro 1487 — «Il Volto della Lega» e «La Campagna Mondiale» solo con i numeri da stella

Numero PO: finiti (PO-1707-1716 usati fino al giro 1486). Voce nuova da registrare dal treno.

## Cosa ho trovato
Sonda `misura-racconti-1480` (giro 1486), carriera E: Lega B, FC Cremona 16° in classifica, 1 gol nella stagione 4 e mai piu' di 12 a
stagione → «📺 La Lega ti sceglie come immagine ufficiale della stagione: sarai TU su ogni locandina…». Carriera B (8-14 gol) →
«Il tuo volto illuminò i cartelloni di mezzo mondo». I due momenti della fase «stella» guardavano solo la fase (popolarita' 82+).

## Correzione
`stellaVera1487(p)` (src/03): serve anche una stagione da almeno 15 gol, fra quelle chiuse (`history`) e quella in corso.
Aggiunta al trigger di `cm_stella_volto_lega` e `cm_stella_brand_globale`. Probabilita', testi ed effetti invariati; la
taratura della popolarita' (quando si diventa «stella») resta quella di oggi: la decide Antonio.
Rosso `__CPM_NO_G1487` = solo la fase, come prima.

## Guardiano
`npm run testi-1487` (trigger veri, fase «stella» verificata): migliore stagione 12 gol → nessuno dei due · 15 in una stagione chiusa →
entrambi · 16 nella stagione in corso → entrambi. Rosso: entrambi anche a 12.

## Controlli
testi-1487 (verde e rosso), estratti-809, career-critical, test:logic, save-compat: tutti 0.

## Sonda
`misura-racconti-1480`: il nome di lega di default era «Liga Iberica» senza accento, quindi il trasferimento (TRASF) non trovava
club e non partiva. Corretto in «Liga Ibérica».
