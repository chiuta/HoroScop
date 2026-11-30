# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.1.3 · **Ultimo nevipe:** 2026-11-22

**Statuso:** stabilo · **Offline:** pherdo (bi rețeakere cerimata)

Čhibá le interfețăkeri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh personalo efemeridă, kerdi ando than pal e sigurime thana le planetengere (formule Keplerutne le tikni sigurimasa): o nebo andădives, tǎrdo paš o nebo ando muntu kana ćiro biandimos.

**Živo:** https://chiuta.github.io/HoroScop/

![Fotografia le ekranosko](screenshot.en.png)

## So si

Horoscop si jekh aplikația ando jekh HTML-fișiero so ando brauzeri keren o than le Khamesko, le Čhonesko thaj le oxto planetengo (orbitale elemente Keplerutne, formule le tikni sigurimasa e tiposko Schlyter / Meeus), tǎrdel len paš o natalo hartă le jekhe profilosko thaj kerel jekh dźesutno „citimos”. E aplikația phenel ando teksto kă e astrologia si dikhli simbolikones thaj kă na pućhel o riski le sastimaskere ni le meribnaskere.

## Funcții

- Buteder profilură (pe lav, o data, o sato thaj e ora UTC± – sar kamel, o than le biandimaskero le latitudinasa/longitudinasa vaś o ascendenti): „Thov”, „Barjar”, „Duplikuinel”, „Śin”.
- O citimos le dźesesko pa sekții: Panorama, Duxo thaj relații, Buti thaj love, Trupo thaj energia, Șfato le dźesesko; „Kopiinel o citimos andădives”.
- „O nebo andădives”, „E kădeśi kurko” (o maj zuralo aspekto vaś jekh dźes), o elementură andădives, o retrogradură, o Čhon bi drom, e posibile eklipsură, cazimi / combust.
- O natalo hartă, e struktura le hartăkiri, e importanta natale aspektură, e rozeta le aspektengiri, jekh 3D natalo orerii (phirelpe tǎrdimasa).
- Solarură (katar o biandimos dži andădives thaj jekh proiecția angle), e retorna le Saturnoski / le Jupiteroski / le Čhonesko.
- Simplificimi kompatibilitatea (sinastria) maškar duj profilură.
- „Muzika le sferengiri”: sako natalo planeta ginol jekh tono („▶ Zumav ćiri harta” / „■ Atar”).
- „Kosmikano portreto”: jekh video pal 6 sekunde, kerdo ando than, so šaj tǎrdes sar `portret-cosmic.webm`.
- Opția vaś o siderikano zodiako (Lahiri, pal sigurime).
- „Keres o nebo pe jekh data”: ćhines aver data (1900–2100, o sato 12:00 le thaneskero) thaj sa e sekții (o nebo, o aspekturi, e kurko, o citimos, o kopiimos) si kerde vaś odova dźes; „Andădives” boldel pale. E ćhindi data na ćinol maškar e sesii.
- Tema: automatikano (pal e sistemosko ćhindipe), kalo vaj parnó; o ćhindipe ćinol ando than.
- Jekh sekția „Sar keres kada” le sigurimasa thaj le limitengiri (e astrologikane khera na keren pes, numa o ascendenti).

## Neve funcții (1.1.0)

E phukavni kartela **„Locale efemeride (FFF.ephem)”**, tele ando paģin, kerel ando than (bi rețea), vaś jekh than thaj vaś e data ćhindi ando aplikația („Keres o nebo pe jekh data”; andădives sar si ćhindo):

- **Khamo:** o ušćipe, o meridianoske parudipe (le maj bari ucipnasa), o ćhudipe, e lunga le dźesesko thaj e civilo, nautiko thaj astronomiko tunerik.
- **Čhon:** e fază, o ujipe, o phuripe, e dur, o ušćipe/ćhudipe thaj e uriden štar fazură (nevo čhon, e prima štarime, pherdo čhon, e posedno štarime).
- **Thana** le Khamesko, le Čhonesko thaj le oxto planetengo (+ Pluto): ekliptikano longitudina le sunesa, ucipe/azimuto (refrakciasa), ušćipe/ćhudipe, magnituda, elongația.
- **O stulpo „Δ”**: e diferența, ando minutură kurmo, maškar e longitudina le simplo modelostar le aplikațiakero (Keplerutne elemente, kodova so del e citimata) thaj kodoja katar `FFF.ephem`. Pe 4 testo datură e diferențe sas: Khamo ≤ 0,5′, planete ≤ 8′ (e maj bari: Pluto, Uran), Čhon dži ≈ 20′. E numere sikaven keci šaj ažutinel o simplo model; e citimata thaj o aspekturi **na** parudile.
- **Miśurdi sigurimata** (2026-10-27): pe 499 pseudo-bićindine datură ando 1900–2050 (fiksimi sămânța), e absoluto zumavipe le dikhle ekliptikane longitudinako pe data paš JPL DE421 (`jplephem` + `de421`; dźes-ujipe, aberația, precesia-nutația IAU 2006/2000A), ando minutură kurmo, e miśto / o maksimum. **Simplo model** (kodova so del e citimata): Khamo 0,22 / 0,88; Čhon 8,5 / 22,3; Merkur 0,44 / 1,8; Venus 0,44 / 2,6; Mars 0,56 / 3,1; Jupiter 0,49 / 1,8; Saturn 0,78 / 3,1; Uran 3,5 / 9,3; Neptun 0,50 / 1,7; Pluto 6,1 / 9,6. **`FFF.ephem`**: maj but 0,04′ (≈2,3″) vaś o Khamo thaj e oxto planete; vaś o Čhon ≲ 0,3″ pe miśto dži 2025 thaj dži 0,17′ (≈10″) ando 2025–2050, jekh diferența so si kongruento aver ΔT extrapolația vaś e datură andar o avutno (na ćerdi pe rig). Si lino DE421, na NASA JPL Horizons (na sas dikhlo andar o than kaj si ćerdo). E aplikația na kerel e astrologikane khera (numa o ascendenti, pe peskiri formula, na `FFF.ephem`). **O ascendenti, miśurdo** pe 600 kombinații data thaj than (1900–2050, latitudina −65…65°, fiksimi sămânța) paš jekh nezavisimo referința (dikhlo siderikano vrama thaj o čačo oblikvitate andar ERFA, IAU 2006/2000A, thaj e geometrikani definiția rezolvime numerikones): miśto 0,20′, e 95-to percentila 0,40′, maksimum 1,92′ (≈0,03°; maksimum 0,49′ tele 45° latitudina, 0,94′ ando 45–60°, 1,92′ ando 60–65°); o reziduo si le nutațiakero ordin (e formula lel o miśto siderikano vrama thaj e miśto oblikvitate).
- O than: lat/lon, jekh anav andar e lista le foruriengiri le aplikațiakiri, o activo profilo (o than le biandimaskero) vaj **GPS duje pașengere kontsentimasa** (konfirmația ando paģin, pale jekh cerimata; na ćinol). E ora le thaneskiri pherdel pes e brauzerosa thaj šaj parudel pes (IANA anav).
- E sigurimata phendi dikhel pes ando kartela (sekția „Sigurimata”) thaj tele.

E kartela si numa ando limba romana (o teksturi le citimatengere na si bolde; o aver aplikația si ando 8 čhiba) thaj garuvel pes kana ćhapel pes.

## Ghid le xasnaristiri

1. Ćhap „Thov ćiro prvo profilo” (vaj „Thov”).
2. Pherav e data le biandimaskiri; sar kames o anav, o sato, e ora UTC± (Romania: +2 ando ġiv, +3 ando ĺeto) thaj e lat/lon le thaneskiri. Bi sato o ascendenti na šaj kerdol.
3. Ćhap „Ćin o profilo” (vaj „Našav”).
4. Genaj e sekții le dźesesko; „↻ Nevo akana” kerel pale o nebo.
5. Markin e opția le siderikane zodiakoski sar kames; andar „Keres o nebo pe jekh data” šaj dikhes o nebo pe aver dźes; andar „Tema” ćhines e dikhipe.
6. Vaś muzika ćhap „▶ Zumav ćiri harta”; vaś video „🎬 Kerav o portreto”, pale tǎrde o fișiero.
7. „Eksportin profilură” ćinel e profilură ando fișiero; „Importin profilură” anel len pale; „Šin sa” šinel len. O taste Escape phandel e forma le profilosko (te si aver profilură).

## Privatimos thaj rețea

- Ando than: e profilură si ćine ando `localStorage` (`horoscopFF_profiles_v1`, o activo profilo `horoscopFF_active_v1`, e opția le siderikaneskiri `horoscopFF_sidereal_v1`, e tema `horoscopFF_theme_v1`). Te o ćindipe na dikhel pes (privato modo), e aplikația sikavel jekh averćiripe thaj e profilură na ćinen pes bi eksporto.
- Rețea: ando kontrolime kodo nane `fetch` zumaviba, scripturi vaj exteriore resursuri; e kalkulații keren pes ando brauzeri.
- E interfața si ando 8 čhiba (RO, EN, FR, IT, ES, PT, DE, HU); e lungo teksturi le citimatengere ačhon ando romano. E mašinake bolimata fr/it/es/pt/hu/de (interfața thaj kitul) na si kontrolime katar e nativone vorbitorura.

- 1.1.0: **e geolokația** (`navigator.geolocation`) xasnaril pes numa te ćhapes „Xasnarav miro than (GPS)” ando kartela le efemeridengiri thaj konfirmines ando paģin. Nane nevi rețeakiri cerimata thaj ništi nevo na ćinol ando `localStorage` (e kartela nane trajno stavo). O kit `fff-kit` (`core`, `label`, `bundle`, `ephem`) thovel o ćhapimos le transparența thaj o indekso `fff.horoscop.__keys` le ćhavengo si ćindje ćhaviengo.
## Averćiripe

Informativo, simbolikano thaj bavlimaskero mulatimos; na ćhidel e medikalo, ligalo vaj finansiaro rodimos. E astrologia nane sciențifikano verificimata: e thana le planetengere si astronomikane kalkulații (tikni sigurima, formule e tiposko Schlyter / Meeus), ali e interpretații (e „citimata”) si kulturalo tradiția, na verificime profeții. O ano averćiripe si ando piro le aplikațiakero.

## Limite (e neve funcții)

- **Locale efemeride — sigurimata.** Paš o referința fizikano model (JPL DE421/DE423), e dikhle thana le Khamesko thaj le planetengere parudon pa ≤ 3″ (Neptun ≤ 5″, Pluto ≤ 7″), e le Čhonesko pa ≤ 1,5″; o ušćipe/ćhudipe le Khamesko ≤ 6 s, le Čhonesko ≤ 25 s; e fazură ≤ 30 s. Paš pyephem 4.2.1 (test ando `tests/`): ušćipe/ćhudipe ≤ 0,5 s, fazură ≤ 6 s, alt/az ≤ 0,003°. E vrama sikavel pes ćhindo dži o minuto. **Ando čačipe** o ušćipe/ćhudipe parudon pa minutură pal e čači refrakcia, o relief thaj o ucipe (na modelime), thaj o ΔT si bi-sigurimata pa ±1 s ando 2027. E magnitude si sikavne. Na si lačhe vaś navigația vaj astrometrikane dikhipa.
- O aver aplikația (citimata, aspekturi, natale hartă) xasnarel dojekh o simplo model le tikni sigurimasa; e neve efemeride na ćhuden les. E astrologikane khera na keren pes e `FFF.ephem`.

## Testură

`node tests/fff-r8.test.mjs` (Playwright andar `/opt/node-tools`, locale Chromium, rețea phandli; `tests/_lib.mjs` si le kuntune ažutimaske funcții). E referința valori si ando `tests/ref-c3a.json`: e vrama le ušćipaskere/ćhudipaskere/parudipaskere (Khamo, Čhon; 5 thana × 4 data), 56 fazakere vrama thaj 54 alt/az thana, kerde nezavisimones e **pyephem 4.2.1** (xasnardo numa offline vaś te keren e numere; nane kotor le aplikațiakero). Sako test si leskoro prag ćhindo ando kodo; o test le atingimaskoro (axe-core, `bypassCSP`) kerel pes ando putardine dialogura/panelură, ando 1280×800 thaj 360×740.

## Locale / offline xasnaripe

Tǎrde `index.html` thaj putar les ando brauzeri; ando kontrolime kodo nane trubul le internetosko.

## Miśurdi sigurimata (2026-10-27)

O README akana dokumentil e **miśurde** zumavipa le simplo modeloskere le aplikațiakere thaj le `FFF.ephem` paš JPL DE421 pe 499 pseudo-bićindine datură ando 1900–2050 (dikh e punkto „Miśurdi sigurimata”). E phure numere „Pe 4 testo datură” sas numa sikavne: e maj bari proba sikavel o Khamo dži 0,9′, but planete dži ≈3′, Uran thaj Pluto ≈9–10′, o Čhon dži ≈22′. NASA JPL Horizons na sas dikhlo andar o than kaj si ćerdo; si lino DE421.

## Licența

MIT — dikh o fișiero `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Sa e libarii le trinde rigake ando fișiero ćinen pe peskire licențe.

Licența: MIT (dikh o fișiero LICENSE). Kontakto: alexio@trom.tf

O ano phenipe dikhel pes ando HTML-ova kefalo thaj ando piro le aplikațiakero. O teksto le licențakoro si ando fișiero LICENSE.

## Istoria / Lista le parudimatengiri

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: thana vaś o atingimos thaj e minimo mărimea le tekstosko.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600 000 iterații, arakhipe pal clickjacking.

### 1.3.5 — 2026-10-22
- E nativne brauzeroskere confirm()/prompt() kutiji si parudine le peskire dialogurenca bolde ando 8 čhiba (šindipe le profilosko, ćhudipe sa e datenge (ando duj pași), kopiimos peske); e sideriko checkbox le 24 px; e „eyebrow” etiketa le 12 px.

### 1.3.4 — 2026-10-22
- Piro: ladine e dublikate rigi le licențakere thaj le averćiripeskere (ando romano).

### 1.3.3 — 2026-10-22
- Lačharipe le bolimaskoro: e informația (thaj o anav) ando panelo le transparențakoro akana džan pal e čhib le interfațakiri. O aria-label le rozetakoro le aspektengoro si bolimo, thaj e anglikane rigi andar o piro ando romano interfața si akana ando romano.

### 1.3.2 — 2026-10-22
- Lačharipe le bolimaskoro: o statuso „nane ćino profilo” nevikerel pes odată kana parudel pes e čhib kana si putardi e forma le profilosko; o romano README na maj ćhalavel anglikane rigi.

### 19 oktombri 2026 (v1.2.0)
- Nevo: „↗ Ćiro biandimaskero nebo ando TerRa” (numa le sato thaj le than); jekh averćiripe pal e istoria; o than ćhindo dži ~1 km; o anav na bićhalel pes.

### 1.1.0 — 2026-10-14
- Nevo: e kartela „Locale efemeride (FFF.ephem)” (ušćipe/ćhudipe/parudipe, tunerik, fazură le Čhonesko, alt/az thana, o stulpo Δ paš o simplo model, GPS duje pașengere kontsentimasa, phendi sigurimata); o kit `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 kontrole, andre axe ando parno thaj kalo tema, ando 1280×800 thaj 360×740). Paš o angluno/palutno ando 1280×800: e angluni paģin si pixel-pixelosa jekh (e kartela si phandli andar o ćhindipe), de aja o fotografia na parudilo.

- 1.0.0 — 2026-10-12: e versia thaj e data le ultimo nevipasko sikavel pes ando aplikația (e prima ginli versia; ando piro, ando than le phuri phenipe „nevo 11 oktombri 2026”).

Runda 7:
- **Dokumentimi numerikani verificația** (e formule na parudile): o Khamo 13.10.1992 0h TD → 199,902° paš 199,906° (Meeus, *Astronomical Algorithms*, ex. 25.a, e sigurimi metoda, e valoria pale konfirmimi prin pymeeus); o Čhon 12.04.1992 0h TD → 133,221° paš 133,163° (ex. 47.a; diferența 0,06°); GMST 10.04.1987 0h UT si jekh le Meeus-eskere misalosa 12.a (197,6932°); e ekvinokția 20.03.2026, 14:46 UTC → khamesko longitudina 0,004°. O ascendenti si tǎrdo paš 60 bićindine kombinații (berś 1900–2099, latitudine ±70°, sako longitudina) jekhe nezavisimone numerikane metodasa — e maj bari diferența tele 0,03°. O rezumato si ando sekția „Sar keres kada”. E vrama si dikhle sar UTC (bi ΔT ≈ 1 minuto).
- O CSP hash kerdo pale; axe-core = 0 phageripe ando 1280 thaj 360 px.

Runda 6:
- Nevo: „Keres o nebo pe jekh data” (1900–2100) thaj o ćhindipe le temaskoro (automatikano / kalo / parno, le parne paletasa thaj le sprijinosa vaś `prefers-color-scheme`). E teksturi „andădives” adaptinen pes kana si ćhindi aver data. O CSP hash kerdo pale; e fotografia le ekranosko nevi.
- Sinastria: sa na si ćhindo ni jekh profilo, e kartela akana sikavel „Ćhin jekh profilo andar e lista te dikhes e kompatibilitatea.”, ando than te ačhel xoli.
- Atingimos: o mulatimos le paģinako si akana ando `<main>` (angla sas numa kana sas e harta dikhli); e duj lista le solarengiri so phirel pes si le averne etikete; axe-core = 0 phageripa, e profilosa thaj bi lestar, ando 1280 thaj 360 px.
- E politika CSP phandel akana o skripto le hashosa (angla `'unsafe-inline'`).
- E astronomikane kalkulații si dinamikane (e akanutni data); e formule na parudile.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Horoscop · fără frontiere si jekh personalo efemeridă ando jekh fișiero ando romani čhib: kerel e thana le planetengere ando brauzeri, tǎrdel o nebo andădives paš jekh natalo hartă thaj sikavel dźesutne citimata, aspekturi, solarură, sinastria, jekh 3D natalo orerii, muzika le planetengere tonurenca thaj jekh tǎrdimasko WebM portreto. E profilură si ando localStorage JSON eksportosa/importosa. Ando kodo na sas arakhle rețeakere cerimata. Licența: MIT (dikh o fișiero LICENSE) (kontakto: alexio@trom.tf).

## Audit

Audit: 2026-10-10 (runda 2, 2026-10-11: o slogano „tǎrdo ekzakt” / „čače thana” nevo phenimo vaś te si kongruento e sekția le metodologiakiri — tikni sigurima, o znako šaj parudel pes jekhe dźesesa pe e ćhindo) — kontrolimo: 0 JS phageripa, nane rețeakere cerimata (CSP `default-src 'none'; connect-src 'none'`), o anav le profilosko na kerel XSS (testo markuposa ando anav thaj ando than). Lačharde o kontrasto le pirosko, e phirelpe lista le solarengiri (akana atingimi le tastaturaça) thaj thodo o averćiripe opral.

Runda 3 (2026-10-11): jekh sikavni deklarația le licențakiri so na sas angla (kefalo, piro, README) thaj jekh dikhli astrologikani nota averćiripeskiri tele o titlo, ando RO thaj EN.
