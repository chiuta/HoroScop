# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një efemeridë personale, e llogaritur lokalisht nga pozicione të përafërta planetare (formula keplerjane me saktësi të ulët): qielli i sotëm, krahasuar me qiellin në çastin e lindjes suaj.

**Drejtpërdrejt:** https://chiuta.github.io/HoroScop/

![Screenshot](screenshot.en.png)

## Çfarë është

Horoscop është një aplikacion me një skedar të vetëm HTML që llogarit në shfletues pozicionet e Diellit, të Hënës dhe të tetë planetëve (elemente orbitale keplerjane, formula me saktësi të ulët të llojit Schlyter / Meeus), i krahason me hartën natale të një profili dhe përpilon një «leximin» ditor. Aplikacioni thotë në tekst se astrologjia trajtohet në mënyrë simbolike dhe se nuk vlerëson rreziqe shëndetësore ose vdekshmërie.

## Veçoritë

- Profile të shumta (emër opsional, datë, orë dhe zonë kohore UTC±, vendlindje me gjerësi/gjatësi gjeografike për ascendentin): «Shto», «Ndrysho», «Dubliko», «Fshi».
- Leximi i ditës sipas seksioneve: Panoramë, Shpirti dhe marrëdhëniet, Puna dhe paratë, Trupi dhe energjia, Këshilla e ditës; «Kopjo leximin e sotëm».
- «Qielli i sotëm», «Java që vjen» (aspekti më i fortë për çdo ditë), elementet e sotme, retrogradimet, Hëna pa kurs (void of course), eklipset e mundshme, cazimi / combust.
- Harta natale, struktura e hartës, aspektet natale të rëndësishme, rozeta e aspekteve, një orrery natal 3D (rrotullohet duke e tërhequr).
- Kthimet diellore (nga lindja deri sot dhe një projeksion përpara), kthimet e Saturnit / Jupiterit / Hënës.
- Përputhshmëri e thjeshtuar (sinastri) mes dy profileve.
- «Muzika e sferave»: çdo planet natal bëhet ton («▶ Luaj hartën tënde» / «■ Ndalo»).
- «Portreti kozmik»: një video prej rreth 6 sekondash e gjeneruar lokalisht, e shkarkueshme si `portret-cosmic.webm`.
- Opsion për zodiakun sideral (Lahiri, i përafërt).
- «Llogarit qiellin për datën»: zgjedh një datë tjetër (1900–2100, ora 12:00 lokale) dhe të gjitha seksionet (qielli, aspektet, java, leximi, kopjimi) llogariten për atë ditë; «Sot» kthen te dita e sotme. Data e zgjedhur nuk ruhet mes sesioneve.
- Tema: automatike (sipas preferencës së sistemit), e errët ose e çelët; zgjedhja ruhet lokalisht.
- Një seksion «Si llogaritet kjo» me saktësinë e vlerësuar dhe kufijtë (shtëpitë astrologjike nuk llogariten, vetëm ascendenti).

## Veçori të reja (1.1.0)

Karta e palosshme **«Efemeridat lokale (FFF.ephem)»**, në fund të faqes, llogarit lokalisht (pa rrjet), për një vend dhe për datën e zgjedhur në aplikacion («Llogarit qiellin për datën»; si parazgjedhje sot):

- **Dielli:** lindja, kalimi në meridian (me lartësinë maksimale), perëndimi, gjatësia e ditës dhe muzgjet civile, nautike dhe astronomike.
- **Hëna:** faza, ndriçimi, mosha, largësia, lindja/perëndimi dhe katër fazat e ardhshme (hëna e re, çereku i parë, hëna e plotë, çereku i fundit).
- **Pozicionet** e Diellit, të Hënës dhe të tetë planetëve (+ Plutoni): gjatësia eklipsike me shenjën, lartësia/azimuti (me refraksion), lindja/perëndimi, magnituda, elongacioni.
- **Kolona «Δ»:** diferenca, në minuta harku, mes gjatësisë nga modeli i thjeshtë i aplikacionit (elementet keplerjane, ai që ushqen leximet) dhe asaj nga `FFF.ephem`. Në 4 data provë diferencat ishin: Dielli ≤ 0.5′, planetët ≤ 8′ (më të mëdhenjtë: Plutoni, Urani), Hëna deri në ≈ 20′. Shifrat tregojnë se sa mund të gabojë modeli i thjeshtë; leximet dhe aspektet **nuk** u ndryshuan.
- **Saktësia e matur** (2026-10-27): në 499 data pseudo-të rastësishme në 1900–2050 (farë e fiksuar), gabimi absolut i gjatësisë eklipsike të dukshme të datës kundrejt JPL DE421 (`jplephem` + `de421`; vonesa e dritës, aberacioni, precesioni-nutacioni IAU 2006/2000A), në minuta harku, mesatare / maksimum. **Modeli i thjeshtë** (ai që ushqen leximet): Dielli 0.22 / 0.88; Hëna 8.5 / 22.3; Mërkuri 0.44 / 1.8; Venusi 0.44 / 2.6; Marsi 0.56 / 3.1; Jupiteri 0.49 / 1.8; Saturni 0.78 / 3.1; Urani 3.5 / 9.3; Neptuni 0.50 / 1.7; Plutoni 6.1 / 9.6. **`FFF.ephem`**: më së shumti 0.04′ (≈2.3″) për Diellin dhe tetë planetët; për Hënën ≲ 0.3″ mesatarisht deri në 2025 dhe deri në 0.17′ (≈10″) në 2025–2050, një hendek në përputhje me një ekstrapolim tjetër të ΔT për datat e ardhshme (nuk u verifikua veçmas). U përdor DE421, jo NASA JPL Horizons (i paarritshëm nga mjedisi i përdorur). Aplikacioni nuk llogarit shtëpitë astrologjike (vetëm ascendentin, me formulën e vet, jo `FFF.ephem`). **Ascendenti, i matur** në 600 kombinime date dhe vendi (1900–2050, gjerësia −65…65°, farë e fiksuar) kundrejt një reference të pavarur (koha sideraale e dukshme dhe animi i vërtetë nga ERFA, IAU 2006/2000A, plus përkufizimi gjeometrik i zgjidhur numerikisht): mesatarja 0.20′, përqindshi i 95-të 0.40′, maksimumi 1.92′ (≈0.03°; maksimumi 0.49′ nën 45° gjerësi, 0.94′ në 45–60°, 1.92′ në 60–65°); mbetja është e rendit të nutacionit (formula përdor kohën sideraale mesatare dhe animin mesatar).
- Vendi: gjerësia/gjatësia, një emër nga lista e qyteteve të aplikacionit, profili aktiv (vendlindja) ose **GPS me pëlqim në dy hapa** (konfirmim në faqe, pastaj një kërkesë e vetme; nuk ruhet). Zona kohore plotësohet me atë të shfletuesit dhe mund të ndryshohet (emër IANA).
- Saktësia e deklaruar shfaqet në kartë (seksioni «Saktësia») dhe më poshtë.

Karta është vetëm në rumanisht (tekstet e interpretimit nuk janë përkthyer; pjesa tjetër e aplikacionit është e disponueshme në 8 gjuhë) dhe fshihet gjatë printimit.

## Udhëzues përdorimi

1. Shtyp «Shto profilin tënd të parë» (ose «Shto»).
2. Plotëso datën e lindjes; opsionalisht emrin, orën, zonën kohore UTC± (Rumania: +2 në dimër, +3 në verë) dhe gjerësinë/gjatësinë e vendit. Pa orë, ascendenti nuk mund të llogaritet.
3. Shtyp «Ruaj profilin» (ose «Anulo»).
4. Lexo seksionet e ditës; «↻ Përditëso tani» e rillogarit qiellin.
5. Shëno opsionin e zodiakut sideral nëse dëshiron; nga «Llogarit qiellin për datën» mund ta shohësh qiellin në një ditë tjetër; nga «Tema» zgjedh pamjen.
6. Për muzikë shtyp «▶ Luaj hartën tënde»; për video «🎬 Gjenero portretin», pastaj shkarko skedarin.
7. «Eksporto profilet» i ruan profilet në një skedar; «Importo profilet» i ngarkon përsëri; «Fshi të gjitha» i heq. Tasti Escape e mbyll formularin e profilit (nëse ka profile të tjera).

## Privatësia dhe rrjeti

- Lokale: profilet ruhen në `localStorage` (`horoscopFF_profiles_v1`, profili aktiv `horoscopFF_active_v1`, opsioni sideral `horoscopFF_sidereal_v1`, tema `horoscopFF_theme_v1`). Nëse ruajtja nuk është e disponueshme (modaliteti privat), aplikacioni shfaq një paralajmërim dhe profilet nuk ruhen pa një eksport.
- Rrjeti: në kodin e verifikuar nuk ka thirrje `fetch`, skripte ose burime të jashtme; llogaritjet bëhen në shfletues.
- Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU); tekstet e gjata të interpretimit mbeten në rumanisht. Përkthimet automatike fr/it/es/pt/hu/de (ndërfaqja dhe kiti) nuk janë kontrolluar nga folës amtarë.

- 1.1.0: **gjeolokalizimi** (`navigator.geolocation`) përdoret vetëm nëse shtyp «Përdor vendndodhjen time (GPS)» në kartën e efemeridave dhe konfirmon në faqe. Nuk ka kërkesa të reja rrjeti dhe asgjë e re nuk ruhet në `localStorage` (karta nuk ka gjendje të përhershme). Kiti `fff-kit` (`core`, `label`, `bundle`, `ephem`) shton butonin e transparencës dhe indeksin `fff.horoscop.__keys` të çelësave ekzistues.
## Paralajmërim

Përmbajtje informuese, simbolike dhe argëtuese; nuk zëvendëson këshillën mjekësore, juridike ose financiare. Astrologjia nuk ka vlerësim shkencor: pozicionet planetare janë llogaritje astronomike (formula me saktësi të ulët, të llojit Schlyter / Meeus), por interpretimet («leximet») janë traditë kulturore, jo parashikime të vlerësuara. I njëjti shënim shfaqet në fund të aplikacionit.

## Kufizimet (veçoritë e reja)

- **Efemeridat lokale — saktësia.** Kundrejt modelit fizik të referencës (JPL DE421/DE423), pozicionet e dukshme të Diellit dhe planetëve ndryshojnë ≤ 3″ (Neptuni ≤ 5″, Plutoni ≤ 7″), ato të Hënës ≤ 1.5″; lindja/perëndimi i Diellit ≤ 6 s, i Hënës ≤ 25 s; fazat ≤ 30 s. Kundrejt pyephem 4.2.1 (test në `tests/`): lindja/perëndimi ≤ 0.5 s, fazat ≤ 6 s, lart/az ≤ 0.003°. Kohët shfaqen të rrumbullakosura në minutë. **Në realitet** lindja/perëndimi ndryshojnë me minuta për shkak të refraksionit real, reliefit dhe lartësisë (të pamodeluara), dhe ΔT është e pasigurt me rreth ±1 s në 2027. Magnitudat janë orientuese. Nuk është i përshtatshëm për navigim ose vëzhgime astrometrike.
- Pjesa tjetër e aplikacionit (leximet, aspektet, hartat natale) përdor ende modelin e thjeshtë me saktësi të ulët; efemeridat e reja nuk e zëvendësojnë. Shtëpitë astrologjike nuk llogariten me `FFF.ephem`.

## Testet

`node tests/fff-r8.test.mjs` (Playwright nga `/opt/node-tools`, Chromium lokal, rrjeti i bllokuar; `tests/_lib.mjs` ka ndihmësit e përbashkët). Vlerat e referencës janë në `tests/ref-c3a.json`: kohët e lindjes/perëndimit/kalimit (Dielli, Hëna; 5 vende × 4 data), 56 kohë fazash dhe 54 pozicione lart/az, llogaritur në mënyrë të pavarur me **pyephem 4.2.1** (përdorur vetëm jashtë linje për të gjeneruar numrat; nuk është pjesë e aplikacionit). Çdo test ka pragun e vet të shkruar në kod; testi i aksesueshmërisë (axe-core, `bypassCSP`) ekzekutohet edhe në dialogët/panelet e hapura, në 1280×800 dhe 360×740.

## Përdorimi lokal / jashtë linje

Shkarko `index.html` dhe hapeni në një shfletues; në kodin e verifikuar nuk ka nevojë për internet.

## Saktësia e matur (2026-10-27)

README tani dokumenton gabimet **të matura** të modelit të thjeshtë të aplikacionit dhe të `FFF.ephem` kundrejt JPL DE421 në 499 data pseudo-të rastësishme në 1900–2050 (shih pikën «Saktësia e matur»). Shifrat e vjetra «Në 4 data provë» ishin vetëm orientuese: kampioni më i gjerë tregon Diellin deri në 0.9′, shumicën e planetëve deri në ≈3′, Uranin dhe Plutonin ≈9–10′, Hënën deri në ≈22′. NASA JPL Horizons nuk ishte i arritshëm nga mjedisi i përdorur; u përdor DE421.

## Licenca

MIT — shih skedarin `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Çdo bibliotekë e palës së tretë e përfshirë në skedar ruan licencat e veta.

Licenca: MIT (shih skedarin LICENSE). Kontakt: alexio@trom.tf

I njëjti deklarim shfaqet në kokën HTML dhe në fund të aplikacionit. Teksti i licencës është në skedarin LICENSE.

## Historiku / Ndryshimet

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.3.5 — 2026-10-22
- Kutitë native confirm()/prompt() të shfletuesit u zëvendësuan me dialogë të vetë, të përkthyer në 8 gjuhë (fshirja e profilit, pastrimi i të gjitha të dhënave (në dy hapa), kopjimi manual); kutia e zgjedhjes sideral prej 24 px; etiketa «eyebrow» në 12 px.

### 1.3.4 — 2026-10-22
- Fundi i faqes: u hoqën rreshtat e dyfishuar të licencës dhe të mohimit të përgjegjësisë (në rumanisht).

### 1.3.3 — 2026-10-22
- Korrigjim përkthimi: përshkrimi (dhe emri) në panelin e transparencës tani ndjekin gjuhën e ndërfaqes. Aria-label i rozetës së aspekteve është i përkthyer, dhe rreshtat vetëm në anglisht në fund të ndërfaqes rumune tani janë në rumanisht.

### 1.3.2 — 2026-10-22
- Korrigjim përkthimi: statusi «asnjë profil i ruajtur» tani përditësohet menjëherë kur ndryshohet gjuha ndërsa formulari i profilit është i hapur; README rumun nuk përmban më rreshta në anglisht.

### 19 tetor 2026 (v1.2.0)
- E re: «↗ Qielli yt i lindjes, në TerRa» (vetëm me orë dhe vend); një paralajmërim për historikun; vendi i rrumbullakosur në ~1 km; emri nuk dërgohet.

### 1.1.0 — 2026-10-14
- E re: karta «Efemeridat lokale (FFF.ephem)» (lindje/perëndim/kalim, muzgje, fazat e Hënës, pozicione lart/az, kolona Δ kundrejt modelit të thjeshtë, GPS me pëlqim në dy hapa, saktësia e deklaruar); kiti `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 kontrolle, përfshirë axe në temat e çelët dhe të errët, në 1280×800 dhe 360×740). Krahasim para/pas në 1280×800: faqja fillestare është piksel për piksel identike (karta është e mbyllur si parazgjedhje), kështu që pamja e ekranit nuk ndryshoi.

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar; në fund të faqes, në vend të përmendjes së vjetër «përditësuar më 11 tetor 2026»).

Raundi 7:
- **Verifikim numerik i dokumentuar** (formulat nuk u modifikuan): Dielli më 13.10.1992 0h TD → 199.902° kundrejt 199.906° (Meeus, *Astronomical Algorithms*, shembulli 25.a, metoda e saktë, vlera u rikonfirmua përmes pymeeus); Hëna më 12.04.1992 0h TD → 133.221° kundrejt 133.163° (shembulli 47.a; diferenca 0.06°); GMST më 10.04.1987 0h UT përputhet me shembullin 12.a të Meeus (197.6932°); ekuinoksi i 20.03.2026, 14:46 UTC → gjatësia diellore 0.004°. Ascendenti u krahasua në 60 kombinime të rastësishme (vitet 1900–2099, gjerësitë ±70°, çdo gjatësi) me një metodë numerike të pavarur — diferenca maksimale nën 0.03°. Përmbledhja shfaqet në seksionin «Si llogaritet kjo». Çastet trajtohen si UTC (pa ΔT ≈ 1 minutë).
- Hash-i CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px.

Raundi 6:
- E re: «Llogarit qiellin për datën» (1900–2100) dhe zgjedhja e temës (automatike / e errët / e çelët, me paletë të çelët dhe mbështetje për `prefers-color-scheme`). Tekstet «sot» përshtaten kur zgjidhet një datë tjetër. Hash-i CSP u rillogarit; pamja e ekranit u rifreskua.
- Sinastria: për sa kohë nuk është zgjedhur asnjë profil, karta tani shfaq «Zgjidh një profil nga lista për të parë përputhshmërinë.», në vend që të mbetet bosh.
- Aksesueshmëria: përmbajtja e faqes tani është në një `<main>` (më parë ekzistonte vetëm kur hartat ishin të dukshme); dy listat e lëvizshme të kthimeve diellore kanë etiketa të dallueshme; axe-core = 0 shkelje, me dhe pa profil, në 1280 dhe 360 px.
- Politika CSP tani e lidh skriptin me hash (më parë `'unsafe-inline'`).
- Llogaritjet astronomike janë dinamike (data aktuale); formulat nuk u modifikuan.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Horoscop · fără frontiere është një efemeridë personale me një skedar të vetëm, në rumanisht: llogarit pozicionet planetare në shfletues, krahason qiellin e sotëm me një hartë natale dhe shfaq lexime ditore, aspekte, kthime diellore, sinastri, një orrery natal 3D, muzikë me tonet e planetëve dhe një portret WebM të shkarkueshëm. Profilet jetojnë në localStorage me eksport/import JSON. Në kod nuk u gjetën kërkesa rrjeti. Licenca: MIT (shih skedarin LICENSE) (kontakt: alexio@trom.tf).

## Auditimi

Auditimi: 2026-10-10 (raundi 2, 2026-10-11: slogani «krahasuar saktësisht» / «pozicione reale» u riformulua për përputhje me seksionin e metodologjisë — saktësi e ulët, shenja mund të ndryshojë me një ditë te kufijtë) — verifikuar: 0 gabime JS, asnjë kërkesë rrjeti (CSP `default-src 'none'; connect-src 'none'`), emri i profilit nuk prodhon XSS (testuar me shënjim në emër dhe vend). U korrigjuan kontrasti i fundit të faqes, lista e lëvizshme e kthimeve diellore (tani e aksesueshme me tastierë) dhe u shtua paralajmërimi më sipër.

Raundi 3 (2026-10-11): një deklaratë e shprehur e licencës që nuk ishte deklaruar (koka, fundi, README) dhe një shënim i dukshëm paralajmërues astrologjik nën titull, në RO dhe EN.
