#!/usr/bin/env python3
# Scrive lotti/lotto-asia.json: 48 calciatori inventati per Giappone e Corea del Sud (12 fogli 2x2).
# Poi: node tools/ritratti/genera.mjs tools/ritratti/lotti/lotto-asia.json --execute
import json, pathlib
V = '''19|chiara|neri corti lisci con ciuffo sulla fronte|rasato|ovale|occhi sottili e naso piccolo
24|media dorata|neri corti ai lati e testurizzati sopra|rasato|quadrato|mascella larga
28|olivastra|neri medi mossi pettinati indietro|pizzetto corto|allungato|zigomi alti
33|abbronzata|neri rasati|barba di tre giorni|largo|collo robusto e naso largo
21|chiara|castano scuro tinti a ciuffo lungo|rasato|triangolare|mento sottile
26|media dorata|neri con riga laterale|rasato|tondo|guance piene
30|abbronzata|neri corti spettinati|baffi e pizzetto leggeri|ovale|naso dritto e sopracciglia folte
23|olivastra|neri lunghi raccolti dietro|rasato|allungato|occhi grandi a mandorla
20|media dorata|neri a caschetto corto con frangia|rasato|tondo|orecchie un po' sporgenti
27|chiara|neri rasati ai lati con cresta bassa|rasato|quadrato|palpebra liscia senza piega
31|abbronzata|neri cortissimi|barba corta rada sul mento|ovale|occhi infossati
35|olivastra|neri brizzolati corti|barba di tre giorni|allungato|lievi rughe sulla fronte
22|abbronzata|neri ricci per permanente, corti|rasato|ovale|labbra piene
25|chiara|neri medi con riga in mezzo|rasato|a cuore|sopracciglia dritte
29|media dorata|neri pettinati all'indietro|rasato|largo|naso ampio e zigomi larghi
32|olivastra|neri corti lisci|baffi sottili|triangolare|sguardo severo
18|chiara|neri corti a spazzola|rasato|tondo|viso da ragazzo, piccole lentiggini
24|abbronzata|biondo cenere tinti, radice nera, corti|rasato|quadrato|mento pronunciato
27|olivastra|neri mossi medi fino alle orecchie|barba rada|ovale|naso leggermente aquilino
30|media dorata|neri rasati quasi a zero|rasato|ovale|testa rotonda e orecchie piccole
21|olivastra|neri folti dritti verso l'alto|rasato|allungato|collo lungo
26|abbronzata|neri corti sfumati|pizzetto|largo|fronte bassa e sopracciglia folte
28|chiara|castano scuro mossi corti|rasato|quadrato|zigomi alti e occhi sottili
34|media dorata|neri radi sulle tempie, corti|barba corta|tondo|mascella piena'''.split('\n')
W = '''20|molto chiara|neri lisci con frangia pettinata in avanti|rasato|ovale|naso sottile e mento delicato
25|media dorata|neri corti con riga laterale netta|rasato|largo|zigomi larghi e occhi stretti
29|chiara|neri medi mossi divisi in mezzo|rasato|allungato|ponte del naso alto
32|abbronzata|neri cortissimi|barba di tre giorni|quadrato|mascella forte
22|media dorata|neri ricci per permanente|rasato|tondo|guance piene, palpebra singola
27|chiara|castano caldo tinti corti|rasato|quadrato|sopracciglia dritte e folte
24|abbronzata|neri rasati ai lati, lisci sopra|rasato|triangolare|naso piccolo
36|olivastra|neri brizzolati sulle tempie, corti|barba corta rada|largo|rughe leggere agli occhi
19|chiara|neri a scodella corta|rasato|ovale|palpebra singola e labbra sottili
26|olivastra|neri lunghi a mezza coda|pizzetto leggero|allungato|zigomi scavati
30|media dorata|neri pettinati di lato con volume|rasato|ovale|naso largo in punta
23|abbronzata|neri a spazzola|rasato|quadrato|orecchie sporgenti
21|media dorata|neri medi spettinati|rasato|a cuore|occhi grandi
28|chiara|neri corti sfumati alti|rasato|largo|viso piatto e mento largo
31|abbronzata|neri rasati a zero|baffi e barba corti|tondo|sopracciglia rade
33|chiara|neri corti ordinati|rasato|allungato|fronte alta
18|olivastra|neri folti corti|rasato|tondo|viso da ragazzo
25|chiara|grigio argento tinti corti, radice nera|rasato|triangolare|mento sottile e naso dritto
27|abbronzata|neri mossi corti|barba rada|quadrato|naso schiacciato da contrasti di gioco
29|olivastra|neri con ciuffo alzato|rasato|ovale|sopracciglia arcuate
22|chiara|neri lisci lunghi fino agli occhi aperti ai lati|rasato|allungato|collo sottile
24|media dorata|neri cortissimi a pelle sui lati|rasato|largo|collo taurino
30|chiara|castano scuro con riga laterale|barba di tre giorni|ovale|occhi sottili e sorriso accennato
34|abbronzata|neri stempiati corti|rasato|quadrato|zigomi alti'''.split('\n')
R = ("Crea un'unica immagine quadrata 1024×1024 divisa in una griglia 2×2 di quattro ritratti fotografici realistici, senza bordi né spazi tra i riquadri. Regole uguali per tutti e quattro i ritratti: persona adulta inventata, calciatore professionista, non somigliante a nessuna persona reale o famosa; inquadratura a mezzo busto, testa e spalle, viso centrato, sguardo in camera, espressione neutra o leggero sorriso; fondale bianco pieno e uniforme, nessuna ombra sullo sfondo; maglietta sportiva grigio chiaro identica per tutti, girocollo, senza loghi, numeri, scritte, stemmi o sponsor; luce morbida frontale da studio, stessa luce, stessa distanza e stessa altezza di camera nei quattro riquadri; stile fotografico naturale, pelle realistica, niente filtri, niente effetto illustrazione; nessun testo, cornice o filigrana. I quattro volti (alto sinistra, alto destra, basso sinistra, basso destra): ")
# secondo lotto (Antonio 1/1/2027 «procedi con tutte le nazionalità atipiche»): 24 andini e messicani, 24 marocchini ed egiziani
M = '''20|messicano|ambrata|neri corti lisci|rasato|tondo|tratti indigeni, zigomi larghi
24|messicano|bruna calda|neri corti con ciuffo folto|rasato|quadrato|naso aquilino e occhi scuri
27|messicano|ambrata|neri medi pettinati indietro|pizzetto|ovale|sopracciglia folte
31|messicano|bruna calda|neri rasati ai lati|baffi e barba corta|largo|mascella piena
22|messicano|ambrata scura|neri lisci con riga laterale|rasato|allungato|tratti indigeni, naso importante
29|messicano|bruna calda|neri cortissimi|barba di tre giorni|tondo|guance piene e collo robusto
34|messicano|ambrata|neri stempiati corti|baffi sottili|quadrato|rughe leggere agli occhi
19|peruviano|bruna calda|neri lisci con frangia|rasato|ovale|tratti andini, zigomi alti
23|peruviano|ambrata scura|neri corti a spazzola|rasato|largo|tratti andini, naso aquilino largo
26|peruviano|ambrata|neri mossi corti|barba rada|allungato|occhi infossati
30|peruviano|bruna calda|neri corti sfumati|rasato|quadrato|mento largo e labbra piene
33|peruviano|ambrata scura|neri brizzolati corti|barba di tre giorni|tondo|fronte bassa
21|peruviano|ambrata|neri medi lisci dietro le orecchie|rasato|triangolare|occhi leggermente a mandorla
25|boliviano|bruna calda|neri folti dritti|rasato|largo|tratti andini, guance arrossate dal sole
28|boliviano|ambrata scura|neri cortissimi|rasato|quadrato|tratti andini, zigomi larghi e naso largo
32|boliviano|bruna calda|neri corti con riga laterale|baffi radi|ovale|palpebre pesanti
20|boliviano|ambrata|neri corti ai lati, lunghi sopra|rasato|tondo|viso giovane e naso piccolo largo
24|boliviano|ambrata scura|neri lunghi raccolti dietro|rasato|allungato|tratti andini, naso aquilino
35|boliviano|bruna calda|neri rasati quasi a zero|pizzetto corto|largo|rughe sulla fronte
22|ecuadoriano|ambrata|neri corti testurizzati|rasato|ovale|tratti andini, sopracciglia dritte
27|ecuadoriano|bruna calda|neri ricci corti|barba corta|quadrato|tratti misti, naso largo
29|ecuadoriano|ambrata scura|neri lisci pettinati di lato|rasato|tondo|zigomi pieni
25|ecuadoriano|bruna calda|neri rasati ai lati con cresta bassa|rasato|triangolare|mento sottile
31|ecuadoriano|ambrata|neri medi mossi|barba di tre giorni|largo|collo robusto
19|marocchino|olivastra|neri ricci corti|rasato|ovale|ciglia lunghe e naso dritto
23|marocchino|bruna chiara|neri ricci alti, rasati ai lati|barba corta curata|allungato|naso aquilino
26|marocchino|olivastra chiara|castano scuro mossi corti|barba di tre giorni|quadrato|occhi nocciola
29|marocchino|bruna chiara|neri cortissimi|barba piena corta|tondo|sopracciglia folte
32|marocchino|olivastra|neri stempiati corti|barba piena|largo|fronte alta
21|marocchino|bruna|neri ricci fitti|rasato|triangolare|labbra piene
24|marocchino berbero|chiara dorata|castani mossi|barba rada|ovale|occhi chiari e zigomi alti
27|marocchino|bruna chiara|neri lunghi ricci raccolti dietro|barba corta|allungato|guance scavate
30|marocchino|olivastra|neri rasati a zero|barba piena scura|quadrato|mascella forte
34|marocchino|bruna chiara|neri brizzolati corti|barba brizzolata corta|ovale|rughe leggere agli occhi
20|marocchino|olivastra chiara|neri sfumati con ciuffo riccio|rasato|tondo|orecchie un po' sporgenti
25|marocchino|bruna|neri corti ordinati|pizzetto|largo|naso largo
20|egiziano|bruna chiara|neri ricci corti|rasato|ovale|occhi grandi scuri
24|egiziano|bruna|neri ricci folti medi|barba corta|allungato|naso dritto importante
28|egiziano|olivastra|neri cortissimi|barba di tre giorni|quadrato|mento pronunciato
31|egiziano|bruna chiara|neri corti pettinati indietro|barba piena curata|tondo|guance piene
22|egiziano nubiano|bruna scura|neri ricci fitti corti|rasato|ovale|tratti nubiani, labbra piene
26|egiziano|olivastra|neri mossi corti|baffi e barba corti|triangolare|sopracciglia unite quasi al centro
29|egiziano|bruna|neri sfumati alti|rasato|largo|naso largo e collo robusto
33|egiziano|bruna chiara|neri radi sulla fronte, corti|barba corta|allungato|occhiaie leggere
19|egiziano|olivastra|neri lisci corti con ciuffo|rasato|tondo|viso giovane
25|egiziano|bruna|neri rasati ai lati|pizzetto leggero|quadrato|zigomi alti
27|egiziano|olivastra chiara|castano scuro ricci corti|barba rada|ovale|occhi nocciola
35|egiziano|bruna chiara|neri rasati quasi a zero|barba corta brizzolata|largo|rughe sulla fronte'''.split('\n')
def volto(r, i, paese):
    e, c, h, b, v, t = r.split('|')
    return dict(id=f'ai-{1101+i:04d}', categoria='giocatore', eta=int(e), carnagione=c, capelli=h, barba=b, viso=v, tratto=t, paese=paese)
tutti = [volto(r, i, 'giapponese') for i, r in enumerate(V)] + [volto(r, i + 24, 'coreano') for i, r in enumerate(W)]
for i, r in enumerate(M):
    e, paese, resto = r.split('|', 2)
    tutti.append(volto(e + '|' + resto, i + 48, paese))
assert len(tutti) == 96
for nome, gruppo in (('lotto-asia', tutti[:48]), ('lotto-mondo', tutti[48:])):
    fogli = []
    for f in range(12):
        q = gruppo[f*4:f*4+4]
        d = ' '.join(f"{n+1}. Uomo {x['paese']} di {x['eta']} anni, carnagione {x['carnagione']}, capelli {x['capelli']}, {x['barba'] if x['barba']=='rasato' else 'barba: '+x['barba']}, viso {x['viso']}, {x['tratto']}." for n, x in enumerate(q))
        fogli.append(dict(numero=f+1, prompt=R + d + " I quattro volti devono essere chiaramente diversi per tratti del viso, naso, occhi, sopracciglia e forma della testa.", volti=q))
    p = pathlib.Path(__file__).parent / f'lotti/{nome}.json'
    p.write_text(json.dumps(dict(lotto=nome, modello='gpt-image-1-mini', qualita='medium', dimensione='1024x1024', fogli=fogli), ensure_ascii=False, indent=2) + '\n')
