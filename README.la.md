# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.1.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene (nullae petitiones ad rete)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ephemeris personalis, localiter ex approximatis planetarum positionibus computata (formulis Keplerianis humilis praecisionis): caelum hodiernum cum caelo momenti natalis tui comparatum.

**In vivo:** https://chiuta.github.io/HoroScop/

![Imago tabulae](screenshot.en.png)

## Quid sit

Horoscop est applicatio in uno fasciculo HTML, quae in navigatro positiones Solis, Lunae et octo planetarum computat (elementa orbitalia Kepleriana, formulae humilis praecisionis generis Schlyter / Meeus), eas cum themate natali profili comparat et "lectionem" cotidianam componit. Applicatio in textu declarat astrologiam symbolice tractari neque pericula valetudinis aut mortalitatis aestimari.

## Facultates

- Profila plura (nomen optionale, dies, hora et zona horaria UTC±, locus natalis cum latitudine/longitudine pro ascendente): "Adde", "Muta", "Duplica", "Dele".
- Lectio diei per sectiones: Panorama, Anima et necessitudines, Opus et pecunia, Corpus et energia, Consilium diei; "Copia lectionem hodiernam".
- "Caelum hodiernum", "Hebdomas proxima" (aspectus fortissimus cotidie), elementa hodierna, retrogradationes, Luna vacua cursu, eclipses possibiles, cazimi / combust.
- Thema natale, structura thematis, aspectus natales significantes, rosa aspectuum, orrerium natale tridimensionale (versa trahendo).
- Reditus solares (a nativitate usque ad hodiernum diem et proiectio in futurum), reditus Saturni / Iovis / Lunae.
- Compatibilitas simplificata (synastria) inter duo profila.
- "Musica sphaerarum": quaeque planeta natalis fit sonus ("▶ Pete thema tuum" / "■ Siste").
- "Imago cosmica": video sex fere secundorum localiter generatum, quod sub nomine `portret-cosmic.webm` deponi potest.
- Optio zodiaci siderei (Lahiri, approximati).
- "Computa caelum pro die": alium diem eligis (1900–2100, hora 12:00 localis) et omnes sectiones (caelum, aspectus, hebdomas, lectio, copiatio) pro illo die computantur; "Hodie" redit. Dies electus inter sessiones non servatur.
- Thema: automaticum (secundum praeferentiam systematis), obscurum aut clarum; electio localiter servatur.
- Sectio "Quomodo hoc computetur" cum praecisione aestimata et limitibus (domus astrologicae non computantur, solum ascendens).

## Novae facultates (1.1.0)

Tabella plicabilis **"Ephemerides locales (FFF.ephem)"**, in imo paginae, localiter (sine rete) computat, pro loco et pro die in applicatione electo ("Computa caelum pro die"; hodie ex defectu):

- **Sol:** ortus, transitus meridianus (cum altitudine maxima), occasus, longitudo diei et crepuscula civile, nauticum et astronomicum.
- **Luna:** phasis, illuminatio, aetas, distantia, ortus/occasus et quattuor phases proximae (nova luna, primum quadrans, plena luna, ultimum quadrans).
- **Positiones** Solis, Lunae et octo planetarum (+ Plutonis): longitudo ecliptica cum signo, altitudo/azimuth (cum refractione), ortus/occasus, magnitudo, elongatio.
- **Columna "Δ"**: differentia, in minutis arcus, inter longitudinem ex exemplari simplici applicationis (elementa Kepleriana, quod lectiones alit) et eam ex `FFF.ephem`. Quattuor diebus probationis differentiae fuerunt: Sol ≤ 0.5′, planetae ≤ 8′ (maximae: Pluto, Uranus), Luna usque ad ≈ 20′. Numeri ostendunt quantum exemplar simplex errare possit; lectiones et aspectus **non** mutati sunt.
- **Praecisio mensurata** (2026-10-27): in 499 diebus pseudo-fortuitis annorum 1900–2050 (semine fixo), error absolutus longitudinis eclipticae apparentis diei contra JPL DE421 (`jplephem` + `de421`; tempus lucis, aberratio, praecessio-nutatio IAU 2006/2000A), in minutis arcus, medius / maximus. **Exemplar simplex** (quod lectiones alit): Sol 0.22 / 0.88; Luna 8.5 / 22.3; Mercurius 0.44 / 1.8; Venus 0.44 / 2.6; Mars 0.56 / 3.1; Iuppiter 0.49 / 1.8; Saturnus 0.78 / 3.1; Uranus 3.5 / 9.3; Neptunus 0.50 / 1.7; Pluto 6.1 / 9.6. **`FFF.ephem`**: ad summum 0.04′ (≈2.3″) pro Sole et octo planetis; pro Luna ≲ 0.3″ in medio usque ad annum 2025 et usque ad 0.17′ (≈10″) annis 2025–2050, discrepantia congruens cum alia extrapolatione ΔT pro diebus futuris (non seorsim verificata). DE421 adhibitum est, non NASA JPL Horizons (ex ambitu adhibito inaccessibile). Applicatio domos astrologicas non computat (solum ascendentem, formula propria, non `FFF.ephem`). **Ascendens, mensuratus** in 600 combinationibus diei et loci (1900–2050, latitudo −65…65°, semine fixo) contra referentiam independentem (tempus sidereum apparens et obliquitas vera ex ERFA, IAU 2006/2000A, additaque definitio geometrica numerice soluta): medium 0.20′, percentile nonagesimum quintum 0.40′, maximum 1.92′ (≈0.03°; maximum 0.49′ infra latitudinem 45°, 0.94′ ad 45–60°, 1.92′ ad 60–65°); residuum est ordinis nutationis (formula tempore sidereo medio et obliquitate media utitur).
- Locus: lat/lon, nomen ex indice urbium applicationis, profilum activum (locus natalis) aut **GPS cum consensu duorum graduum** (confirmatio in pagina, deinde una petitio; non servatur). Zona horaria navigatri implentur et mutari potest (nomen IANA).
- Praecisio declarata in tabella ("Praecisio" sectio) et infra apparet.

Tabella solum lingua Romanica est (textus interpretationum non vertuntur; reliqua applicatio in 8 linguis praesto est), et in typis exprimendis celatur.

## Manuductio usoris

1. Preme "Adde primum profilum tuum" (aut "Adde").
2. Imple diem natalem; optione nomen, horam, zonam horariam UTC± (Romania: +2 hieme, +3 aestate) et latitudinem/longitudinem loci. Sine hora ascendens computari non potest.
3. Preme "Serva profilum" (aut "Omitte").
4. Lege sectiones diei; "↻ Renova nunc" caelum recomputat.
5. Si vis, optionem zodiaci siderei nota; ex "Computa caelum pro die" caelum alio die vides; ex "Thema" speciem eligis.
6. Pro musica preme "▶ Pete thema tuum"; pro video "🎬 Genera imaginem", deinde fasciculum depone.
7. "Exporta profila" profila in fasciculum servat; "Importa profila" ea reponit; "Dele omnia" ea tollit. Clavis Escape formam profili claudit (si alia profila exstant).

## Secretum et rete

- Localiter: profila in `localStorage` servantur (`horoscopFF_profiles_v1`, profilum activum `horoscopFF_active_v1`, optio sidereus `horoscopFF_sidereal_v1`, thema `horoscopFF_theme_v1`). Si repositorium non praesto est (modus privatus), applicatio admonitionem ostendit et profila sine exportatione non servantur.
- Rete: in codice verificato nullae sunt vocationes `fetch`, scripta aut res externae; calculi in navigatro fiunt.
- Interfacies 8 linguas habet (RO, EN, FR, IT, ES, PT, DE, HU); textus interpretationum longi Romanice manent. Versiones automaticae fr/it/es/pt/hu/de (interfacies et fasciculus instrumentorum) a nativis loquentibus non sunt examinatae.

- 1.1.0: **geolocatio** (`navigator.geolocation`) adhibetur solum si preme "Utere loco meo (GPS)" in tabella ephemeridum et in pagina confirmas. Nullae novae petitiones ad rete sunt neque quidquam novi in `localStorage` servatur (tabella statum permanentem non habet). Fasciculus instrumentorum `fff-kit` (`core`, `label`, `bundle`, `ephem`) botonem perspicuitatis et indicem `fff.horoscop.__keys` clavium iam exstantium addit.
## Monitum

Contentum informativum, symbolicum et oblectationis; consilium medicum, iuridicum aut financiale non substituit. Astrologia validationem scientificam non habet: positiones planetarum sunt calculi astronomici (humilis praecisionis, formulae generis Schlyter / Meeus), at interpretationes ("lectiones") sunt traditio culturalis, non praedictiones validatae. Eadem nota in pede applicationis apparet.

## Limites (novae facultates)

- **Ephemerides locales — praecisio.** Contra exemplar physicum referentiae (JPL DE421/DE423), positiones apparentes Solis et planetarum differunt ≤ 3″ (Neptunus ≤ 5″, Pluto ≤ 7″), Lunae ≤ 1.5″; ortus/occasus Solis ≤ 6 s, Lunae ≤ 25 s; phases ≤ 30 s. Contra pyephem 4.2.1 (probatio in `tests/`): ortus/occasus ≤ 0.5 s, phases ≤ 6 s, alt/az ≤ 0.003°. Tempora ad minutum rotundata ostenduntur. **In re vera** ortus/occasus differunt minutis propter refractionem veram, reliefum et altitudinem (non exemplata), et ΔT incertum est circiter ±1 s anno 2027. Magnitudines indicativae sunt. Non aptum ad navigationem aut observationes astrometricas.
- Reliqua applicatio (lectiones, aspectus, themata natalia) adhuc exemplari simplici humilis praecisionis utitur; novae ephemerides id non substituunt. Domus astrologicae cum `FFF.ephem` non computantur.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright ex `/opt/node-tools`, Chromium locale, rete obstructum; `tests/_lib.mjs` auxilia communia habet). Valores referentiae in `tests/ref-c3a.json` sunt: tempora ortus/occasus/transitus (Sol, Luna; 5 loca × 4 dies), 56 tempora phasium et 54 positiones alt/az, independenter computata cum **pyephem 4.2.1** (solum sine rete ad numeros generandos adhibito; pars applicationis non est). Quaeque probatio limen suum in codice scriptum habet; probatio accessibilitatis (axe-core, `bypassCSP`) etiam in dialogis/tabulis apertis, in 1280×800 et 360×740, peragitur.

## Usus localis / sine rete

Depone `index.html` et in navigatro aperi; in codice verificato interrete non eget.

## Praecisio mensurata (2026-10-27)

README nunc errores **mensuratos** exemplaris simplicis applicationis et `FFF.ephem` contra JPL DE421 in 499 diebus pseudo-fortuitis annorum 1900–2050 documentat (vide punctum "Praecisio mensurata"). Numeri veteres "In 4 diebus probationis" solum indicativi erant: exemplum latius Solem usque ad 0.9′, plerosque planetas usque ad ≈3′, Uranum et Plutonem ≈9–10′, Lunam usque ad ≈22′ ostendit. NASA JPL Horizons ex ambitu adhibito inaccessibile erat; DE421 adhibitum est.

## Licentia

MIT — vide fasciculum `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Bibliothecae tertiarum partium in fasciculo inclusae suas licentias servant.

Licentia: MIT (vide fasciculum LICENSE). Contactus: alexio@trom.tf

Eadem declaratio in capite HTML et in pede applicationis apparet. Textus licentiae in fasciculo LICENSE est.

## Historia / Acta mutationum

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo minima textus.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.3.5 — 2026-10-22
- Capsae confirm()/prompt() nativae navigatri dialogis propriis in 8 linguas versis substitutae (deletio profili, purgatio omnium datorum (duobus gradibus), copiatio manualis); capsula siderea 24 px; titulus "eyebrow" 12 px.

### 1.3.4 — 2026-10-22
- Pes paginae: lineae duplicatae licentiae et monitus remotae (Romanice).

### 1.3.3 — 2026-10-22
- Correctio translationis: descriptio (et nomen) in tabula perspicuitatis nunc linguam interfaciei sequuntur. Aria-label rosae aspectuum versum est, et lineae in pede solum Anglicae in interfacie Romanica nunc Romanicae sunt.

### 1.3.2 — 2026-10-22
- Correctio translationis: status "nullum profilum servatum" nunc statim renovatur cum lingua mutatur dum forma profili aperta est; README Romanicum iam lineas Anglicas non continet.

### 19 octobris 2026 (v1.2.0)
- Novum: "↗ Caelum natale tuum, in TerRa" (solum cum hora et loco); monitum historiae; locus ad ~1 km rotundatus; nomen non mittitur.

### 1.1.0 — 2026-10-14
- Novum: tabella "Ephemerides locales (FFF.ephem)" (ortus/occasus/transitus, crepuscula, phases Lunae, positiones alt/az, columna Δ contra exemplar simplex, GPS cum consensu duorum graduum, praecisio declarata); fasciculus instrumentorum `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 verificationes, inclusa axe in thematibus claro et obscuro, in 1280×800 et 360×740). Comparatio ante/post in 1280×800: pagina initialis pixel ad pixel identica est (tabella ex defectu clausa est), itaque imago tabulae non mutata est.

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur (prima versio numerata; in pede, loco antiquae mentionis "renovatum 11 octobris 2026").

Circuitus 7:
- **Verificatio numerica documentata** (formulae non modificatae): Sol die 13.10.1992 0h TD → 199.902° contra 199.906° (Meeus, *Astronomical Algorithms*, ex. 25.a, methodus praecisa, valor per pymeeus reconfirmatus); Luna die 12.04.1992 0h TD → 133.221° contra 133.163° (ex. 47.a; differentia 0.06°); GMST die 10.04.1987 0h UT cum exemplo Meeus 12.a congruit (197.6932°); aequinoctium diei 20.03.2026, 14:46 UTC → longitudo solaris 0.004°. Ascendens in 60 combinationibus fortuitis (anni 1900–2099, latitudines ±70°, quaelibet longitudo) cum methodo numerica independenti comparatus est — differentia maxima infra 0.03°. Summarium in sectione "Quomodo hoc computetur" apparet. Momenta ut UTC tractantur (sine ΔT ≈ 1 minuto).
- Hash CSP recomputatum; axe-core = 0 violationes in 1280 et 360 px.

Circuitus 6:
- Novum: "Computa caelum pro die" (1900–2100) et electio thematis (automaticum / obscurum / clarum, cum palette clara et subsidio `prefers-color-scheme`). Textus "hodie" accommodantur cum alius dies eligitur. Hash CSP recomputatum; imago tabulae renovata.
- Synastria: dum nullum profilum electum est, tabella nunc ostendit "Elige profilum ex indice ut compatibilitatem videas.", loco vacua manendi.
- Accessibilitas: contentum paginae nunc in `<main>` est (antea solum exstabat cum thema visibile erat); duo indices volubiles reditum solarium etiquettas distinctas habent; axe-core = 0 violationes, cum profilo et sine eo, in 1280 et 360 px.
- Politica CSP nunc scriptum per hash ligat (antea `'unsafe-inline'`).
- Calculi astronomici dynamici sunt (dies currens); formulae non modificatae.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Horoscop · fără frontiere est ephemeris personalis in uno fasciculo, lingua Romanica: positiones planetarum in navigatro computat, caelum hodiernum cum themate natali comparat, et lectiones cotidianas, aspectus, reditus solares, synastriam, orrerium natale tridimensionale, musicam ex sonis planetarum et imaginem WebM deponendam ostendit. Profila in localStorage vivunt cum exportatione/importatione JSON. Nullae petitiones ad rete in codice inventae sunt. Licentia: MIT (vide fasciculum LICENSE) (contactus: alexio@trom.tf).

## Auditio

Auditio: 2026-10-10 (circuitus 2, 2026-10-11: sloganum "comparatum exacte" / "positiones verae" reformulatum ad congruentiam cum sectione methodologiae — humilis praecisio, signum una die differre potest in cuspidibus) — verificatum: 0 errores JS, nullae petitiones ad rete (CSP `default-src 'none'; connect-src 'none'`), nomen profili XSS non producit (probatum cum markup in nomine et loco). Correctus contrastus pedis, index volubilis reditum solarium (nunc clavibus accessibilis) et monitum supra additum.

Circuitus 3 (2026-10-11): declaratio licentiae explicita quae declarata non erat (caput, pes, README) et nota astrologica monitoria visibilis sub titulo, in RO et EN.
