# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Persona efemerido, komputita loke el proksimumaj planedaj pozicioj (keplerajn formulojn kun malalta precizeco): la hodiaŭa ĉielo, komparita kun la ĉielo en la momento de via naskiĝo.

**Rekte:** https://chiuta.github.io/HoroScop/

![Screenshot](screenshot.en.png)

## Kio ĝi estas

Horoscop estas aplikaĵo el unu HTML-dosiero, kiu en la retumilo komputas la poziciojn de la Suno, de la Luno kaj de la ok planedoj (keplerajn orbitelementojn, formulojn kun malalta precizeco de tipo Schlyter / Meeus), komparas ilin kun la nask-mapo de profilo kaj kunmetas tagan «legadon». La aplikaĵo deklaras en la teksto, ke astrologio estas traktata simbole kaj ke ĝi ne taksas sanajn aŭ mortecajn riskojn.

## Funkcioj

- Pluraj profiloj (laŭvola nomo, dato, horo kaj horzono UTC±, naskiĝloko kun latitudo/longitudo por la ascendanto): «Aldoni», «Redakti», «Duobligi», «Forigi».
- La taga legado laŭ sekcioj: Panoramo, Animo kaj rilatoj, Laboro kaj mono, Korpo kaj energio, Konsilo de la tago; «Kopii la hodiaŭan legadon».
- «La hodiaŭa ĉielo», «La venonta semajno» (la plej forta aspekto de ĉiu tago), la hodiaŭaj elementoj, retrogradoj, Luno sen kurso (void of course), eblaj eklipsoj, cazimi / combust.
- La nask-mapo, la strukturo de la mapo, gravaj naskaj aspektoj, la rozo de aspektoj, 3D nask-orerio (turneblas per ŝovado).
- Sunaj revenoj (de la naskiĝo ĝis hodiaŭ kaj projekcio antaŭen), revenoj de Saturno / Jupitero / Luno.
- Simpligita kongruo (sinastrio) inter du profiloj.
- «Muziko de la sferoj»: ĉiu naska planedo fariĝas tono («▶ Ludi vian mapon» / «■ Halti»).
- «Kosma portreto»: video de ĉirkaŭ 6 sekundoj generita loke, elŝutebla kiel `portret-cosmic.webm`.
- Opcio por la sidera zodiako (Lahiri, proksimuma).
- «Komputi la ĉielon por la dato»: vi elektas alian daton (1900–2100, 12:00 loka tempo) kaj ĉiuj sekcioj (la ĉielo, la aspektoj, la semajno, la legado, la kopiado) estas komputataj por tiu tago; «Hodiaŭ» revenigas. La elektita dato ne estas konservata inter seancoj.
- Etoso: aŭtomata (laŭ la sistema prefero), malhela aŭ hela; la elekto estas konservata loke.
- Sekcio «Kiel tio estas komputata» kun la taksita precizeco kaj la limoj (la astrologiaj domoj ne estas komputataj, nur la ascendanto).

## Novaj funkcioj (1.1.0)

La faldebla karto **«Lokaj efemeridoj (FFF.ephem)»**, ĉe la malsupro de la paĝo, komputas loke (sen reto), por loko kaj por la dato elektita en la aplikaĵo («Komputi la ĉielon por la dato»; implicite hodiaŭ):

- **Suno:** sunleviĝo, meridiana trapaso (kun la maksimuma alteco), sunsubiro, la daŭro de la tago kaj la civilaj, maraj kaj astronomiaj krepuskoj.
- **Luno:** fazo, lumigiteco, aĝo, distanco, leviĝo/subiro kaj la sekvaj kvar fazoj (nova luno, unua kvarono, plena luno, lasta kvarono).
- **Pozicioj** de la Suno, de la Luno kaj de la ok planedoj (+ Plutono): ekliptika longitudo kun signo, alteco/azimuto (kun refrakto), leviĝo/subiro, magnitudo, elongacio.
- **La kolumno «Δ»:** la diferenco, en arkminutoj, inter la longitudo laŭ la simpla modelo de la aplikaĵo (keplerajn elementojn, tiun kiu nutras la legadojn) kaj tiu laŭ `FFF.ephem`. En 4 provaj datoj la diferencoj estis: Suno ≤ 0.5′, planedoj ≤ 8′ (la plej grandaj: Plutono, Urano), Luno ĝis ≈ 20′. La nombroj montras, kiom la simpla modelo povas erari; la legadoj kaj aspektoj **ne** estis ŝanĝitaj.
- **Mezurita precizeco** (2026-10-27): en 499 pseŭdohazardaj datoj en 1900–2050 (fiksa semo), absoluta eraro de la ŝajna ekliptika longitudo de dato kompare kun JPL DE421 (`jplephem` + `de421`; lumdaŭro, aberacio, prekeso-nutacio IAU 2006/2000A), en arkminutoj, meznombro / maksimumo. **Simpla modelo** (tiu kiu nutras la legadojn): Suno 0.22 / 0.88; Luno 8.5 / 22.3; Merkuro 0.44 / 1.8; Venuso 0.44 / 2.6; Marso 0.56 / 3.1; Jupitero 0.49 / 1.8; Saturno 0.78 / 3.1; Urano 3.5 / 9.3; Neptuno 0.50 / 1.7; Plutono 6.1 / 9.6. **`FFF.ephem`**: maksimume 0.04′ (≈2.3″) por la Suno kaj la ok planedoj; por la Luno ≲ 0.3″ averaĝe ĝis 2025 kaj ĝis 0.17′ (≈10″) en 2025–2050, diferenco kongrua kun alia ekstrapolo de ΔT por estontaj datoj (ne aparte kontrolita). Estis uzata DE421, ne NASA JPL Horizons (neatingebla el la uzita medio). La aplikaĵo ne komputas astrologiajn domojn (nur la ascendanton, per propra formulo, ne `FFF.ephem`). **Ascendanto, mezurita** en 600 kombinoj de dato kaj loko (1900–2050, latitudo −65…65°, fiksa semo) kompare kun sendependa referenco (ŝajna sidera tempo kaj vera oblikveco el ERFA, IAU 2006/2000A, plus la geometria difino solvita nombre): meznombro 0.20′, 95-a percentilo 0.40′, maks. 1.92′ (≈0.03°; maks. 0.49′ sub 45° da latitudo, 0.94′ ĉe 45–60°, 1.92′ ĉe 60–65°); la restaĵo estas de la ordo de la nutacio (la formulo uzas mezan sideran tempon kaj mezan oblikvecon).
- La loko: lat/lon, nomo el la urbolisto de la aplikaĵo, la aktiva profilo (naskiĝloko) aŭ **GPS kun duŝtupa konsento** (konfirmo en la paĝo, poste unu sola peto; ne konservata). La horzono estas plenigata per tiu de la retumilo kaj povas esti redaktata (IANA-nomo).
- La deklarita precizeco aperas en la karto (sekcio «Precizeco») kaj sube.

La karto estas nur en la rumana (la interpretaj tekstoj ne estas tradukitaj; la resto de la aplikaĵo disponeblas en 8 lingvoj) kaj estas kaŝita dum presado.

## Uzogvidilo

1. Premu «Aldoni vian unuan profilon» (aŭ «Aldoni»).
2. Plenigu la naskiĝdaton; laŭvole la nomon, la horon, la horzonon UTC± (Rumanio: +2 vintre, +3 somere) kaj la latitudon/longitudon de la loko. Sen horo, la ascendanto ne povas esti komputita.
3. Premu «Konservi profilon» (aŭ «Nuligi»).
4. Legu la tagajn sekciojn; «↻ Ĝisdatigi nun» rekomputas la ĉielon.
5. Marku la opcion de sidera zodiako se vi volas; per «Komputi la ĉielon por la dato» vi povas vidi la ĉielon en alia tago; per «Etoso» vi elektas la aspekton.
6. Por muziko premu «▶ Ludi vian mapon»; por video «🎬 Generi la portreton», poste elŝutu la dosieron.
7. «Eksporti profilojn» konservas la profilojn en dosiero; «Importi profilojn» reŝargas ilin; «Forigi ĉion» forigas ilin. La klavo Escape fermas la profilan formularon (se ekzistas aliaj profiloj).

## Privateco kaj reto

- Loke: la profiloj estas konservataj en `localStorage` (`horoscopFF_profiles_v1`, la aktiva profilo `horoscopFF_active_v1`, la sidera opcio `horoscopFF_sidereal_v1`, la etoso `horoscopFF_theme_v1`). Se la stokado ne disponeblas (privata reĝimo), la aplikaĵo montras averton kaj la profiloj ne estas konservataj sen eksporto.
- Reto: en la kontrolita kodo ne ekzistas vokoj de `fetch`, skriptoj aŭ eksteraj rimedoj; la komputadoj okazas en la retumilo.
- La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU); la longaj interpretaj tekstoj restas en la rumana. La maŝinaj tradukoj fr/it/es/pt/hu/de (interfaco kaj ilaro) ne estas kontrolitaj de denaskaj parolantoj.

- 1.1.0: **geolokado** (`navigator.geolocation`) estas uzata nur se vi premas «Uzi mian lokon (GPS)» en la karto de efemeridoj kaj konfirmas en la paĝo. Ne ekzistas novaj retaj petoj kaj nenio nova estas konservata en `localStorage` (la karto ne havas daŭran staton). La ilaro `fff-kit` (`core`, `label`, `bundle`, `ephem`) aldonas la travideblan butonon kaj la indekson `fff.horoscop.__keys` de la jam ekzistantaj ŝlosiloj.
## Averto

Informa, simbola kaj distra enhavo; ĝi ne anstataŭas medicinan, juran aŭ financan konsilon. Astrologio ne havas scienan validigon: la planedaj pozicioj estas astronomiaj komputoj (malalta precizeco, formuloj de tipo Schlyter / Meeus), sed la interpretoj («legadoj») estas kultura tradicio, ne validigitaj prognozoj. La sama noto aperas en la piedlinio de la aplikaĵo.

## Limoj (la novaj funkcioj)

- **Lokaj efemeridoj — precizeco.** Kompare kun la referenca fizika modelo (JPL DE421/DE423), la ŝajnaj pozicioj de la Suno kaj de la planedoj diferencas ≤ 3″ (Neptuno ≤ 5″, Plutono ≤ 7″), tiuj de la Luno ≤ 1.5″; sunleviĝo/sunsubiro de la Suno ≤ 6 s, de la Luno ≤ 25 s; fazoj ≤ 30 s. Kompare kun pyephem 4.2.1 (testo en `tests/`): leviĝo/subiro ≤ 0.5 s, fazoj ≤ 6 s, alt/az ≤ 0.003°. La tempoj estas montrataj rondigitaj al minuto. **En la realo** sunleviĝo/sunsubiro diferencas je minutoj pro reala refrakto, reliefo kaj alteco (ne modelitaj), kaj ΔT estas necerta je proksimume ±1 s en 2027. Magnitudoj estas indikaj. Ne taŭga por navigado aŭ astrometriaj observoj.
- La resto de la aplikaĵo (legadoj, aspektoj, nask-mapoj) ankoraŭ uzas la simplan modelon kun malalta precizeco; la novaj efemeridoj ne anstataŭas ĝin. La astrologiaj domoj ne estas komputataj per `FFF.ephem`.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright el `/opt/node-tools`, loka Chromium, reto blokita; `tests/_lib.mjs` havas la komunajn helpilojn). La referencaj valoroj estas en `tests/ref-c3a.json`: la tempoj de leviĝo/subiro/trapaso (Suno, Luno; 5 lokoj × 4 datoj), 56 fazaj tempoj kaj 54 pozicioj alt/az, komputitaj sendepende per **pyephem 4.2.1** (uzita nur senrete por generi la nombrojn; ĝi ne estas parto de la aplikaĵo). Ĉiu testo havas sian sojlon skribitan en la kodo; la alirebleca testo (axe-core, `bypassCSP`) funkcias ankaŭ en malfermitaj dialogoj/paneloj, je 1280×800 kaj 360×740.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; en la kontrolita kodo ĝi ne bezonas interreton.

## Mezurita precizeco (2026-10-27)

La README nun dokumentas **mezuritajn** erarojn de la simpla modelo de la aplikaĵo kaj de `FFF.ephem` kompare kun JPL DE421 en 499 pseŭdohazardaj datoj en 1900–2050 (vidu la punkton «Mezurita precizeco»). La malnovaj ciferoj «En 4 provaj datoj» estis nur indikaj: la pli larĝa specimeno montras la Sunon ĝis 0.9′, plejparton de la planedoj ĝis ≈3′, Urano kaj Plutono ≈9–10′, la Luno ĝis ≈22′. NASA JPL Horizons ne estis atingebla el la uzita medio; estis uzata DE421.

## Licenco

MIT — vidu la dosieron `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Ĉiuj eksteraj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

Licenco: MIT (vidu la dosieron LICENSE). Kontakto: alexio@trom.tf

La sama deklaro aperas en la HTML-kapo kaj en la piedlinio de la aplikaĵo. La licenca teksto estas en la dosiero LICENSE.

## Historio / Ŝanĝprotokolo

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking.

### 1.3.5 — 2026-10-22
- La denaskaj dialogujoj confirm()/prompt() de la retumilo anstataŭigitaj per propraj dialogoj tradukitaj en la 8 lingvojn (forigo de profilo, forigo de ĉiuj datumoj (en du paŝoj), mana kopiado); sidera markobutono de 24 px; la etikedo «eyebrow» je 12 px.

### 1.3.4 — 2026-10-22
- Piedlinio: forigitaj duobligitaj linioj de licenco kaj malgarantio (en la rumana).

### 1.3.3 — 2026-10-22
- Korekto de traduko: la priskribo (kaj nomo) en la travidebla panelo nun sekvas la interfacan lingvon. La aria-label de la aspekta rozo estas tradukita, kaj la nur-anglaj piedliniaj linioj en la rumana interfaco nun estas rumanaj.

### 1.3.2 — 2026-10-22
- Korekto de traduko: la stato «neniu profilo konservita» nun ĝisdatiĝas tuj kiam la lingvo ŝanĝiĝas dum la profila formularo estas malfermita; la rumana README ne plu enhavas anglajn liniojn.

### 19 oktobro 2026 (v1.2.0)
- Nova: «↗ Via naskiĝa ĉielo, en TerRa» (nur kun horo kaj loko); averto pri historio; la loko rondigita al ~1 km; la nomo ne estas sendata.

### 1.1.0 — 2026-10-14
- Nova: la karto «Lokaj efemeridoj (FFF.ephem)» (leviĝo/subiro/trapaso, krepuskoj, lunaj fazoj, pozicioj alt/az, la kolumno Δ kompare kun la simpla modelo, GPS kun duŝtupa konsento, deklarita precizeco); la ilaro `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 kontroloj, inkluzive axe en la helaj kaj malhelaj etosoj, je 1280×800 kaj 360×740). Komparo antaŭ/post je 1280×800: la komenca paĝo estas pikselo post pikselo identa (la karto estas implicite fermita), do la ekrankopio ne ŝanĝiĝis.

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (la unua numerita versio; en la piedlinio, anstataŭ la malnova mencio «ĝisdatigita la 11-an de oktobro 2026»).

Raŭndo 7:
- **Dokumentita nombra kontrolo** (la formuloj ne estis modifitaj): la Suno la 13.10.1992 0h TD → 199.902° kontraŭ 199.906° (Meeus, *Astronomical Algorithms*, ekz. 25.a, preciza metodo, valoro rekonfirmita per pymeeus); la Luno la 12.04.1992 0h TD → 133.221° kontraŭ 133.163° (ekz. 47.a; diferenco 0.06°); GMST la 10.04.1987 0h UT kongruas kun la ekzemplo 12.a de Meeus (197.6932°); la ekvinoksio de 20.03.2026, 14:46 UTC → suna longitudo 0.004°. La ascendanto estis komparita je 60 hazardaj kombinoj (jaroj 1900–2099, latitudoj ±70°, ajna longitudo) kun sendependa nombra metodo — maksimuma diferenco sub 0.03°. La resumo aperas en la sekcio «Kiel tio estas komputata». La momentoj estas traktataj kiel UTC (sen ΔT ≈ 1 minuto).
- CSP-haŝo rekomputita; axe-core = 0 malobservoj je 1280 kaj 360 px.

Raŭndo 6:
- Nova: «Komputi la ĉielon por la dato» (1900–2100) kaj la elekto de etoso (aŭtomata / malhela / hela, kun hela paletro kaj subteno por `prefers-color-scheme`). La «hodiaŭ»-tekstoj adaptiĝas kiam alia dato estas elektita. CSP-haŝo rekomputita; ekrankopio refreŝigita.
- Sinastrio: dum neniu profilo estas elektita, la karto nun montras «Elektu profilon el la listo por vidi la kongruon.», anstataŭ resti malplena.
- Alirebleco: la paĝa enhavo nun estas en `<main>` (antaŭe ĝi ekzistis nur kiam la mapo estis videbla); la du rulumeblaj listoj de sunaj revenoj havas apartajn etikedojn; axe-core = 0 malobservoj, kun kaj sen profilo, je 1280 kaj 360 px.
- La CSP-politiko nun ligas la skripton per haŝo (antaŭe `'unsafe-inline'`).
- La astronomiaj komputoj estas dinamikaj (la aktuala dato); la formuloj ne estis modifitaj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Horoscop · fără frontiere estas unudosiera persona efemerido en la rumana: ĝi komputas planedajn poziciojn en la retumilo, komparas la hodiaŭan ĉielon kun nask-mapo, kaj montras tagajn legadojn, aspektojn, sunajn revenojn, sinastrion, 3D nask-oreron, muzikon el planedaj tonoj kaj elŝuteblan WebM-portreton. La profiloj vivas en localStorage kun JSON-eksporto/importo. Neniuj retaj petoj estis trovitaj en la kodo. Licenco: MIT (vidu la dosieron LICENSE) (kontakto: alexio@trom.tf).

## Revizio

Revizio: 2026-10-10 (raŭndo 2, 2026-10-11: la slogano «komparita ĝuste» / «realaj pozicioj» reformulita por kongruo kun la metodologia sekcio — malalta precizeco, la signo povas diferenci je unu tago ĉe la randoj) — kontrolite: 0 JS-eraroj, neniuj retaj petoj (CSP `default-src 'none'; connect-src 'none'`), la profilnomo ne produktas XSS (testite per marklingvo en la nomo kaj loko). Korektitaj: la kontrasto de la piedlinio, la rulumebla listo de sunaj revenoj (nun alirebla per klavaro) kaj aldonita la supra averto.

Raŭndo 3 (2026-10-11): eksplicita licenca deklaro, kiu ne estis deklarita (kapo, piedlinio, README), kaj videbla astrologia averta noto sub la titolo, en RO kaj EN.
