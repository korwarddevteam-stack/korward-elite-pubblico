# Giro 1488 — dopo il trasferimento e coi trofei: niente racconti fuori tempo o inventati

Numero PO: da assegnare (PO-1707-1716 finiti col giro 1486).

## Sonde
`misura-racconti-1480` con trasferimento all'estero (corretta nel 1487: «Liga Ibérica»), 4 stagioni, 0 errori di pagina:
G Lega A → AT Manzanares (Liga Ibérica) alla 5ª della stagione 2 · H Lega A → FC Islington (Premier Division) alla 5ª della 3.

## Cosa ho trovato e corretto
1. «Quella Notte» (l'ex club in TV): la scena dal 7.161 non dice piu' che l'ex club ha vinto, ma la risposta («Sono felice per loro»)
   e il ricordo nell'albo («Guardasti il trionfo dell'ex club senza rimpianti») raccontavano ancora una vittoria mai avvenuta
   (G stagione 3, H stagione 3). Ora «Gli voglio ancora bene. Ero lì anch'io.» → «Rivedesti l'ex club in TV senza rimpianti.»
2. «Al paese è arrivata la notizia del tuo primo trofeo»: usciva in qualsiasi momento dopo il primo trofeo (H: Coppa delle Nazioni
   a fine stagione 1, festa alla 20ª della 2). Ora solo nella stagione del primo trofeo o nelle prime 8 settimane della successiva
   (`primoTrofeoFresco1488`, src/03).
Rosso `__CPM_NO_G1488` = entrambe come prima.

## Guardiano
`npm run testi-1488`: A testi veri del momento senza trionfo/vince/titolo/felice per loro; B festa con trofeo della stagione 1:
si' a 1/39 e 2/5, no a 2/20 e 3/10. Rosso: parole di prima e festa sempre.

## Controlli
testi-1488 (verde e rosso), paese-395, raro-436, estratti-809, career-critical, test:logic, save-compat: tutti 0.
`paese-395` riallineato: il trofeo della sua prova non aveva la stagione, ora e' un trofeo della stagione in corso.

## Letto e lasciato com'e'
- Storia, albo e diario dopo il trasferimento: club e lega giusti, «Prima parte: FC Felsineo» col conto vero.
- `record_club` (record di gol in stagione) somma anche i gol segnati col club precedente nella stagione del trasferimento:
  si legge solo nel testo dello scout quando affronti quel club, poco visibile. Voce aperta.
