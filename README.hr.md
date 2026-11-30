# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilno · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Osobna efemerida, izračunata lokalno iz približnih položaja planeta (Keplerove formule niske preciznosti): današnje nebo, usporedno s nebom u trenutku vašeg rođenja.

**Uživo:** https://chiuta.github.io/HoroScop/

![Snimka zaslona](screenshot.en.png)

## Što je to

Horoscop je aplikacija u jednoj HTML datoteci koja u pregledniku izračunava položaje Sunca, Mjeseca i osam planeta (Keplerovi elementi staza, formule niske preciznosti tipa Schlyter / Meeus), uspoređuje ih s natalnom kartom profila i sastavlja dnevno „tumačenje”. Aplikacija u tekstu navodi da se astrologija promatra simbolički te da ne procjenjuje zdravstvene rizike ni rizike smrtnosti.

## Značajke

- Više profila (neobavezno ime, datum, vrijeme i vremenska zona UTC±, mjesto rođenja s geografskom širinom/dužinom za ascendent): „Dodaj”, „Uredi”, „Dupliciraj”, „Izbriši”.
- Dnevno tumačenje po odjeljcima: Panorama, Duša i odnosi, Posao i novac, Tijelo i energija, Savjet dana; „Kopiraj današnje tumačenje”.
- „Današnje nebo”, „Idući tjedan” (najjači aspekt po danu), današnji elementi, retrogradna gibanja, Mjesec bez smjera (void of course), moguće pomrčine, cazimi / izgorjelost (combust).
- Natalna karta, struktura karte, značajni natalni aspekti, rozeta aspekata, 3D natalni orrery (okreće se povlačenjem).
- Solarni povratci (od rođenja do danas i projekcija unaprijed), povratci Saturna / Jupitera / Mjeseca.
- Pojednostavljena usporedba kompatibilnosti (sinastrija) dvaju profila.
- „Glazba sfera”: svaki natalni planet postaje ton („▶ Reproduciraj svoju kartu” / „■ Zaustavi”).
- „Kozmički portret”: videozapis od oko 6 sekundi generiran lokalno, moguće ga je preuzeti kao `portret-cosmic.webm`.
- Mogućnost sideralnog zodijaka (Lahiri, približno).
- „Izračunaj nebo za datum”: odabirete drugi datum (1900.–2100., 12:00 po lokalnom vremenu) i svi se odjeljci (nebo, aspekti, tjedan, tumačenje, kopiranje) izračunavaju za taj dan; „Danas” vraća na današnji dan. Odabrani datum ne zadržava se između sesija.
- Tema: automatska (prema postavci sustava), tamna ili svijetla; izbor se čuva lokalno.
- Odjeljak „Kako se ovo računa” s procijenjenom točnošću i ograničenjima (astrološke kuće se ne izračunavaju, samo ascendent).

## Nove značajke (1.1.0)

Sklopivi okvir **„Lokalne efemeride (FFF.ephem)”**, na dnu stranice, lokalno (bez mreže) izračunava, za neko mjesto i za datum odabran u aplikaciji („Izračunaj nebo za datum”; prema zadanim postavkama danas):

- **Sunce:** izlazak, meridijanski prolaz (s najvećom visinom), zalazak, duljina dana te građanski, nautički i astronomski sumrak.
- **Mjesec:** mijena, osvijetljenost, starost, udaljenost, izlazak/zalazak i sljedeće četiri mijene (mlađak, prva četvrt, uštap, posljednja četvrt).
- **Položaji** Sunca, Mjeseca i osam planeta (+ Pluton): ekliptička dužina sa znakom, visina/azimut (s refrakcijom), izlazak/zalazak, magnituda, elongacija.
- **Stupac „Δ”**: razlika, u kutnim minutama, između dužine iz jednostavnog modela aplikacije (Keplerovi elementi, onog koji hrani tumačenja) i one iz `FFF.ephem`. Na 4 ispitna datuma razlike su bile: Sunce ≤ 0,5′, planeti ≤ 8′ (najveće: Pluton, Uran), Mjesec do ≈ 20′. Brojke pokazuju koliko jednostavni model može griješiti; tumačenja i aspekti **nisu** mijenjani.
- **Izmjerena točnost** (27. 10. 2026.): na 499 pseudoslučajnih datuma u razdoblju 1900.–2050. (fiksno sjeme), apsolutna pogreška prividne ekliptičke dužine datuma prema JPL DE421 (`jplephem` + `de421`; vrijeme svjetlosti, aberacija, precesija-nutacija IAU 2006/2000A), u kutnim minutama, srednja vrijednost / najveća. **Jednostavni model** (onaj koji hrani tumačenja): Sunce 0,22 / 0,88; Mjesec 8,5 / 22,3; Merkur 0,44 / 1,8; Venera 0,44 / 2,6; Mars 0,56 / 3,1; Jupiter 0,49 / 1,8; Saturn 0,78 / 3,1; Uran 3,5 / 9,3; Neptun 0,50 / 1,7; Pluton 6,1 / 9,6. **`FFF.ephem`**: najviše 0,04′ (≈2,3″) za Sunce i osam planeta; za Mjesec ≲ 0,3″ u prosjeku do 2025. i do 0,17′ (≈10″) u razdoblju 2025.–2050., odstupanje u skladu s drukčijom ekstrapolacijom ΔT za buduće datume (nije posebno provjereno). Korišten je DE421, a ne NASA JPL Horizons (nedostupan iz korištenog okruženja). Aplikacija ne izračunava astrološke kuće (samo ascendent, vlastitom formulom, ne s `FFF.ephem`). **Ascendent, izmjereno** na 600 kombinacija datuma i mjesta (1900.–2050., geografska širina −65…65°, fiksno sjeme) prema neovisnoj referenci (prividno zvjezdano vrijeme i prava ekliptička kosina iz ERFA, IAU 2006/2000A, uz geometrijsku definiciju riješenu numerički): srednja vrijednost 0,20′, 95. percentil 0,40′, najveća 1,92′ (≈0,03°; najveća 0,49′ ispod 45° širine, 0,94′ na 45–60°, 1,92′ na 60–65°); ostatak je reda veličine nutacije (formula koristi srednje zvjezdano vrijeme i srednju kosinu ekliptike).
- Mjesto: širina/dužina, naziv s popisa gradova aplikacije, aktivni profil (mjesto rođenja) ili **GPS s dvostupanjskim pristankom** (potvrda na stranici, zatim jedan zahtjev; ne sprema se). Vremenska zona popunjava se prema pregledniku i može se uređivati (IANA naziv).
- Deklarirana točnost prikazana je u okviru (odjeljak „Točnost”) i u nastavku.

Okvir je samo na rumunjskom (tekstovi tumačenja nisu prevedeni; ostatak aplikacije dostupan je na 8 jezika), a skriven je pri ispisu.

## Korisnički vodič

1. Pritisnite „Dodaj svoj prvi profil” (ili „Dodaj”).
2. Unesite datum rođenja; neobavezno ime, vrijeme, vremensku zonu UTC± (Rumunjska: +2 zimi, +3 ljeti) i geografsku širinu/dužinu mjesta. Bez vremena ascendent se ne može izračunati.
3. Pritisnite „Spremi profil” (ili „Odustani”).
4. Pročitajte dnevne odjeljke; „↻ Ažuriraj sada” ponovno izračunava nebo.
5. Po želji označite mogućnost sideralnog zodijaka; u „Izračunaj nebo za datum” možete vidjeti nebo na neki drugi dan; u „Tema” birate izgled.
6. Za glazbu pritisnite „▶ Reproduciraj svoju kartu”; za videozapis „🎬 Generiraj portret”, zatim preuzmite datoteku.
7. „Izvezi profile” sprema profile u datoteku; „Uvezi profile” ih ponovno učitava; „Izbriši sve” ih uklanja. Tipka Escape zatvara obrazac profila (ako postoje drugi profili).

## Privatnost i mreža

- Lokalno: profili se čuvaju u `localStorage` (`horoscopFF_profiles_v1`, aktivni profil `horoscopFF_active_v1`, mogućnost sideralnog zodijaka `horoscopFF_sidereal_v1`, tema `horoscopFF_theme_v1`). Ako pohrana nije dostupna (privatni način rada), aplikacija prikazuje upozorenje, a profili se bez izvoza ne čuvaju.
- Mreža: u provjerenom kodu nema poziva `fetch`, skripti ni vanjskih resursa; izračuni se obavljaju u pregledniku.
- Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU); dugi tekstovi tumačenja ostaju na rumunjskom. Strojne prijevode fr/it/es/pt/hu/de (sučelje i komplet) nisu provjerili izvorni govornici.

- 1.1.0: **geolokacija** (`navigator.geolocation`) koristi se samo ako pritisnete „Koristi moju lokaciju (GPS)” u okviru efemerida i potvrdite na stranici. Nema novih mrežnih zahtjeva i ništa novo ne sprema se u `localStorage` (okvir nema trajno stanje). Komplet `fff-kit` (`core`, `label`, `bundle`, `ephem`) dodaje gumb za transparentnost i indeks `fff.horoscop.__keys` već postojećih ključeva.
## Upozorenje

Informativan, simboličan i zabavni sadržaj; ne zamjenjuje liječnički, pravni ni financijski savjet. Astrologija nema znanstvenu potvrdu: planetarni položaji astronomski su izračuni (niske preciznosti, formule tipa Schlyter / Meeus), no tumačenja („čitanja”) kulturna su tradicija, a ne potvrđena predviđanja. Ista se napomena nalazi u podnožju aplikacije.

## Ograničenja (nove značajke)

- **Lokalne efemeride — točnost.** U odnosu na referentni fizikalni model (JPL DE421/DE423), prividni položaji Sunca i planeta razlikuju se za ≤ 3″ (Neptun ≤ 5″, Pluton ≤ 7″), a Mjeseca za ≤ 1,5″; izlazak/zalazak Sunca ≤ 6 s, Mjeseca ≤ 25 s; mijene ≤ 30 s. U odnosu na pyephem 4.2.1 (test u `tests/`): izlazak/zalazak ≤ 0,5 s, mijene ≤ 6 s, vis/azim ≤ 0,003°. Vremena se prikazuju zaokružena na minutu. **U stvarnosti** se izlazak/zalazak razlikuju za nekoliko minuta zbog stvarne refrakcije, reljefa i nadmorske visine (nisu modelirani), a ΔT je nesiguran za oko ±1 s u 2027. Magnitude su okvirne. Nije prikladno za navigaciju ni astrometrijska opažanja.
- Ostatak aplikacije (tumačenja, aspekti, natalne karte) i dalje koristi jednostavni model niske preciznosti; nove efemeride ga ne zamjenjuju. Astrološke kuće ne izračunavaju se s `FFF.ephem`.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright iz `/opt/node-tools`, lokalni Chromium, mreža blokirana; `tests/_lib.mjs` sadrži zajedničke pomoćne funkcije). Referentne vrijednosti nalaze se u `tests/ref-c3a.json`: vremena izlaska/zalaska/prolaza (Sunce, Mjesec; 5 mjesta × 4 datuma), 56 vremena mijena i 54 položaja vis/azim, izračunatih neovisno pomoću **pyephem 4.2.1** (korišten samo izvan mreže za generiranje brojeva; nije dio aplikacije). Svaki test ima svoj prag zapisan u kodu; test pristupačnosti (axe-core, `bypassCSP`) izvodi se i u otvorenim dijalozima/pločama, na 1280×800 i 360×740.

## Lokalna upotreba / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; u provjerenom kodu ne treba internet.

## Izmjerena točnost (27. 10. 2026.)

README sada dokumentira **izmjerene** pogreške jednostavnog modela aplikacije i `FFF.ephem` u odnosu na JPL DE421 na 499 pseudoslučajnih datuma u razdoblju 1900.–2050. (vidi stavku „Izmjerena točnost”). Stare brojke „Na 4 ispitna datuma” bile su samo okvirne: širi uzorak pokazuje Sunce do 0,9′, većinu planeta do ≈3′, Uran i Pluton ≈9–10′, Mjesec do ≈22′. NASA JPL Horizons nije bio dostupan iz korištenog okruženja; korišten je DE421.

## Licenca

MIT — vidi datoteku `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Sve biblioteke trećih strana uključene u datoteku zadržavaju vlastite licence.

Licenca: MIT (vidi datoteku LICENSE). Kontakt: alexio@trom.tf

Ista se izjava nalazi u zaglavlju HTML-a i u podnožju aplikacije. Tekst licence nalazi se u datoteci LICENSE.

## Povijest / Popis promjena

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.3.5 — 2026-10-22
- Izvorni okviri preglednika confirm()/prompt() zamijenjeni vlastitim dijalozima prevedenima na 8 jezika (brisanje profila, brisanje svih podataka (u dva koraka), ručno kopiranje); sideralni potvrdni okvir od 24 px; oznaka „eyebrow” od 12 px.

### 1.3.4 — 2026-10-22
- Podnožje: uklonjeni dvostruki retci o licenci i izjavi o odricanju (rumunjski).

### 1.3.3 — 2026-10-22
- Ispravak prijevoda: opis (i naziv) u ploči transparentnosti sada slijede jezik sučelja. Aria-oznaka rozete aspekata je prevedena, a retci podnožja samo na engleskom u rumunjskom sučelju sada su na rumunjskom.

### 1.3.2 — 2026-10-22
- Ispravak prijevoda: status „nijedan profil nije spremljen” sada se odmah ažurira kada se jezik promijeni dok je obrazac profila otvoren; rumunjski README više ne sadrži retke na engleskom.

### 19. listopada 2026. (v1.2.0)
- Novo: „↗ Vaše rodno nebo, u TerRa” (samo s vremenom i mjestom); upozorenje o povijesti; mjesto zaokruženo na ~1 km; ime se ne šalje.

### 1.1.0 — 2026-10-14
- Novo: okvir „Lokalne efemeride (FFF.ephem)” (izlazak/zalazak/prolaz, sumraci, mijene Mjeseca, položaji vis/azim, stupac Δ prema jednostavnom modelu, GPS s dvostupanjskim pristankom, deklarirana točnost); komplet `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 provjera, uključujući axe u svijetloj i tamnoj temi, na 1280×800 i 360×740). Usporedba prije/poslije na 1280×800: početna stranica je piksel po piksel identična (okvir je prema zadanim postavkama zatvoren), pa se snimka zaslona nije promijenila.

- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazani su u aplikaciji (prva numerirana verzija; u podnožju, umjesto stare napomene „ažurirano 11. listopada 2026.”).

Runda 7:
- **Dokumentirana numerička provjera** (formule nisu mijenjane): Sunce 13. 10. 1992. u 0 h TD → 199,902° naspram 199,906° (Meeus, *Astronomical Algorithms*, prim. 25.a, precizna metoda, vrijednost ponovno potvrđena pomoću pymeeus); Mjesec 12. 4. 1992. u 0 h TD → 133,221° naspram 133,163° (prim. 47.a; razlika 0,06°); GMST 10. 4. 1987. u 0 h UT podudara se s Meeusovim primjerom 12.a (197,6932°); ekvinocij 20. 3. 2026., 14:46 UTC → solarna dužina 0,004°. Ascendent je uspoređen na 60 nasumičnih kombinacija (godine 1900.–2099., širine ±70°, bilo koja dužina) s neovisnom numeričkom metodom — najveća razlika manja od 0,03°. Sažetak se nalazi u odjeljku „Kako se ovo računa”. Trenuci se tretiraju kao UTC (bez ΔT ≈ 1 minuta).
- CSP hash ponovno izračunan; axe-core = 0 povreda na 1280 i 360 px.

Runda 6:
- Novo: „Izračunaj nebo za datum” (1900.–2100.) i odabir teme (automatska / tamna / svijetla, sa svijetlom paletom i podrškom za `prefers-color-scheme`). Tekstovi za „danas” prilagođavaju se kada se odabere drugi datum. CSP hash ponovno izračunan; snimka zaslona osvježena.
- Sinastrija: dok nije odabran nijedan profil, okvir sada prikazuje „Odaberite profil s popisa da biste vidjeli kompatibilnost.”, umjesto da ostane prazan.
- Pristupačnost: sadržaj stranice sada je u elementu `<main>` (prije je postojao samo kada je karta bila vidljiva); dva pomična popisa solarnih povrataka imaju različite oznake; axe-core = 0 povreda, s profilom i bez njega, na 1280 i 360 px.
- CSP politika sada veže skriptu hashom (prije `'unsafe-inline'`).
- Astronomski izračuni su dinamični (trenutni datum); formule nisu mijenjane.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Horoscop · fără frontiere osobna je efemerida u jednoj datoteci na rumunjskom jeziku: izračunava planetarne položaje u pregledniku, uspoređuje današnje nebo s natalnom kartom te prikazuje dnevna tumačenja, aspekte, solarne povratke, sinastriju, 3D natalni orrery, glazbu od tonova planeta i portret u WebM formatu koji se može preuzeti. Profili se nalaze u localStorage s JSON izvozom/uvozom. U kodu nisu pronađeni mrežni zahtjevi. Licenca: MIT (vidi datoteku LICENSE) (kontakt: alexio@trom.tf).

## Revizija

Revizija: 2026-10-10 (runda 2, 2026-10-11: slogan „uspoređeno točno” / „stvarni položaji” preformuliran radi usklađenosti s odjeljkom o metodologiji — niska preciznost, znak se na granicama može razlikovati za jedan dan) — provjereno: 0 JS pogrešaka, nema mrežnih zahtjeva (CSP `default-src 'none'; connect-src 'none'`), ime profila ne uzrokuje XSS (testirano s oznakama u imenu i mjestu). Ispravljen kontrast podnožja, pomični popis solarnih povrataka (sada dostupan tipkovnicom) i dodano gornje upozorenje.

Runda 3 (2026-10-11): izričita izjava o licenci koja nije bila deklarirana (zaglavlje, podnožje, README) i vidljiva astrološka napomena ispod naslova, na RO i EN.
