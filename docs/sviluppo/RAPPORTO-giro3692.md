# Giro 3692 · PO-3919 · Girare fra le schede non smonta le scene pronte

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa
Classifica, Calendario, Club, Profilo cambiano `screen`. Per la preparazione voleva dire «uscito dalla Home»: riunione tecnica, conferenza, intervista della settimana, ufficio, gala, festa, discorso, fascia, autografi e ritiro già pronti si smontavano, e al ritorno ripartivano da zero.

## Correzione (src/18)
`sc3692`: per chi PREPARA una scheda del menu vale la Home. Chi APRE una scena guarda ancora `screen`, quindi niente si apre in posti nuovi. Partita, premiazioni e fine stagione smontano come prima. Rosso `window.__CPM_NO_G3692`.

## Misura (banco, processore a metà)
Home, Classifica, Club, Home e subito «Gioca»: sala della riunione in 0,13 s, prima 2,2 s, con un montaggio solo. Zona mista: resta montata, prima si smontava.

## Controllo
`npm run pronta-3692` (R riunione · I intervista · P in partita non resta niente), `:rosso` boccia R e I. Telefono vero non misurato.

## Prove vicine corrette
- `pronta-3525` R pretendeva che la festa si smontasse cambiando scheda: era il difetto corretto qui. Ora chiede che resti pronta fra le schede e sparisca quando la festa non è più dovuta.
- `pronta-3444` contava un velo con `visibility:hidden` e aspettava per sempre: scartato come nelle altre sonde (verde 0,81 s, rosso 9,13 s).
- Bocciate con due sonde insieme e passate da sole: `pronta-3489`, `pronta-3626`.
