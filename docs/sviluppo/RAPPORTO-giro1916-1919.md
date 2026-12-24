# Giri 1916-1919 (PO-2143-2146) — curva coi trofei, infortunio lungo, retrocessione ed esonero contro i fatti

Carriere vere con `misura-racconti-1480` (2 stagioni): FC Felsineo con infortunio provocato di 14 settimane (INFORT=1:12:14), FC Salento
(prestigio 62, due esoneri, 17° alla S.2), FC Zebre con una riserva (OVR 63, fiducia 30). Nuovo env della sonda: SAVE_END (carriera a fine corsa).

| Giro | Cosa | Correzione | Rosso |
|---|---|---|---|
| 1916 | la curva non contava i trofei vinti col club (campione di Liga e del mondo a 58, «Beniamino») | **SCELTA DI ANTONIO** (scheda 24/12 10:56 Roma, «+5 per ogni trofeo col club»): +5 per trofeo col club, Nazionale esclusa (src/18 curvaView) | `__CPM_NO_G1916` |
| 1917 | procuratore a un infortunato con 6 settimane da fare: «Ti vedo bene, e la squadra gira» | «Prima pensiamo a rimetterti in piedi…» (src/06 agentCheckinAsk) | `__CPM_NO_G1917` |
| 1918 | «lo shooting nella settimana del big match… arrivi alla gara con meno energia» a un infortunato | niente shooting da infortunato (src/18 sponsorShoot) | `__CPM_NO_G1918` |
| 1919 | esonero «sotto esame per 4 gare», verdetto «Media 6.9 nelle 19 / 20 / … / 23 gare dell'esame» finche' il riquadro restava in Home | il verdetto giudica le prime 4 gare (src/18 sackView) | `__CPM_NO_G1919` |

Effetto del 1916, misurato: su 57 carriere pro nelle fixture cambia fascia solo l'Argentina di prova (58 → 63, idolo); tre carriere
nuove di 3 stagioni (Zebre OVR 82, Capitale 78, Felsineo 74) erano gia' idoli senza trofei (82-87 → 87-107): nessuna cambia fascia.
Voce nuova (non toccata, taratura): in quelle tre carriere 97-106 gol in tre stagioni con OVR 74-82 e popolarita' 92-100: la curva si
satura coi gol prima dei trofei.

Prestito: nessuna offerta di prestito nella carriera della riserva (titolare e campione alla S.2); i testi del prestito sono gia' coperti
da mercato-1559 (giri 1559/1600). Retrocessione: la S.2 del Salento finisce 17ª ma la sonda si ferma prima del cambio di stagione: la
retrocessione raccontata e' gia' coperta da testi-1786.

Guardiano `npm run testi-1916` (fixture argentina-s5-1868.json, verde + rosso); testi-1874 ora arma `__CPM_NO_G1916` (misura la fascia
«Beniamino»). Verdi: testi-1916, testi-1874, testi-1868, testi-1665, testi-1831, giudizi-372, home-199, incongruenze-659, save-compat,
test:logic, career-invariants. Liberi 1920-1924 / PO-2147-2151.
