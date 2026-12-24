# Giro 1661: telefonate e messaggi contro i fatti (solo misura)

Ho controllato le righe con 📞, 📱 e 💬 delle due carriere del giro 1603 (11 stagioni), confrontando ognuna con lo stato del giocatore in quella settimana.

**Coerenti, nessuna modifica**
- «Il presidente ti convoca alle 22: il doppio del tuo stipendio»: se firmi, l'ingaggio passa davvero da 20.000 a 40.000 (S3W22).
- «Il procuratore aveva ragione: FC Merseyside presenta un'offerta ufficiale»: l'offerta si apre davvero (`setTransferOffer`, src/18). Se la finestra si chiude prima, esce la riga «sfumata».
- «Un tuo vecchio idolo ti chiama», poi «La chiacchierata è finita sui giornali», poi «Il progetto è sfumato»: le tre righe arrivano nell'ordine giusto.
- «Ti chiama X, tuo ex compagno»: il nome viene dalla rosa vera del club lasciato (giro «ex compagni veri», src/08).
- «Chiamata in prima squadra: panchina contro …» con «(prima convocazione)» compare una volta sola.

**Regola voluta, non toccata.** «Un tuo ex compagno ti scrive» può uscire anche senza un cambio di squadra, dalla terza stagione in poi (`_exClub154`). In quel caso l'ex compagno è uno che ha lasciato il club.

Il gioco non è stato toccato.
