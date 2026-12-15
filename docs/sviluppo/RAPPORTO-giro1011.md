# Giro 1011 (PO-1201) — parata-948, voce «regia tornata» instabile

**Esito:** non era un difetto del gioco. Era il testimone.

## Causa (misurata)
Il testimone `__CPM_W710` (src/12) registrava le parate per **8 s di parete** dopo il tiro del compagno. Il peso dello stringere
(giro 996) torna a 0 solo a 1,65 s di **scena** dopo il contatto. Sul banco la scena gira a una frazione del tempo reale, quindi i
8 s di parete finivano a volte prima del ritorno della regia.

Misura sul codice di prima (semi 1234 e 99, 7 parate): tutte le registrazioni finiscono a 7,83–7,98 s di parete; nelle 3 parate che
non risultano «tornate» l'ultimo fotogramma ha ancora peso 1 / 1 / 0,87 (finestra chiusa col peso ancora acceso). Le altre 4 sono
«tornate». Cioè 4/7, lo stesso 2/7–4/7 del guardiano: contava la velocità del banco, non il gioco.

## Correzione
La finestra del testimone ora è di scena: dura fino a 3,2 s di scena dalla partenza dello stringere (oltre i 3,05 s in cui il peso
è 0 per costruzione), con 60 s di parete solo come tetto di sicurezza. La soglia del guardiano (almeno metà delle parate) e la
regola del gioco non sono toccate. Solo sonde: nessun cambio al gioco, nessun bump di versione.

## Dopo
`parata-948` verde, braccio verde: regia tornata 7/7, altezza mediana 0,18, busto fuori quadro 0.
Rosso (`__CPM_NO_G948`): altezza mediana 0,064, il difetto si vede ancora. Verde 7/7 in due giri di fila (CPM_SEMI 1234,99). Le ripetizioni su Actions restano al treno.
