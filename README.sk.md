# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Osobná efemerida počítaná lokálne z približných polôh planét (Keplerove vzorce s nízkou presnosťou): dnešná obloha porovnaná s oblohou v okamihu vášho narodenia.

**Online:** https://chiuta.github.io/HoroScop/

![Screenshot](screenshot.en.png)

## Čo to je

Horoscop je aplikácia v jedinom súbore HTML, ktorá v prehliadači počíta polohy Slnka, Mesiaca a ôsmich planét (Keplerove dráhové elementy, vzorce s nízkou presnosťou typu Schlyter / Meeus), porovnáva ich s natálnou mapou profilu a zostavuje denné „čítanie“. Aplikácia v texte uvádza, že astrológia sa berie symbolicky a že neodhaduje zdravotné riziká ani úmrtnosť.

## Funkcie

- Viac profilov (voliteľne meno, dátum, čas a časové pásmo UTC±, miesto narodenia so zemepisnou šírkou/dĺžkou pre ascendent): „Pridať“, „Upraviť“, „Duplikovať“, „Odstrániť“.
- Čítanie dňa po sekciách: Panoráma, Duša a vzťahy, Práca a peniaze, Telo a energia, Rada dňa; „Kopírovať dnešné čítanie“.
- „Dnešná obloha“, „Nasledujúci týždeň“ (najsilnejší aspekt na každý deň), dnešné elementy, retrográdne planéty, Mesiac bez kurzu (void of course), možné zatmenia, cazimi / spálenie (combust).
- Natálna mapa, štruktúra mapy, významné natálne aspekty, rozeta aspektov, 3D natálne orrery (otáča sa ťahaním).
- Solárne návraty (od narodenia po dnešok a projekcia dopredu), návraty Saturnu / Jupitera / Mesiaca.
- Zjednodušená kompatibilita (synastria) dvoch profilov.
- „Hudba sfér“: každá natálna planéta sa stane tónom („▶ Prehrať vašu mapu“ / „■ Zastaviť“).
- „Kozmický portrét“: približne 6-sekundové video generované lokálne, na stiahnutie ako `portret-cosmic.webm`.
- Možnosť sideralného zverokruhu (Lahiri, približne).
- „Vypočítať oblohu pre dátum“: vyberiete iný dátum (1900–2100, 12:00 miestneho času) a všetky sekcie (obloha, aspekty, týždeň, čítanie, kopírovanie) sa vypočítajú pre tento deň; „Dnes“ sa vráti späť. Vybraný dátum sa medzi reláciami neukladá.
- Téma: automatická (podľa nastavenia systému), tmavá alebo svetlá; voľba sa ukladá lokálne.
- Sekcia „Ako sa to počíta“ s odhadovanou presnosťou a obmedzeniami (astrologické domy sa nepočítajú, iba ascendent).

## Nové funkcie (1.1.0)

Zbaliteľná karta **„Lokálne efemeridy (FFF.ephem)“** v dolnej časti stránky počíta lokálne (bez siete), pre miesto a pre dátum zvolený v aplikácii („Vypočítať oblohu pre dátum“; predvolene dnes):

- **Slnko:** východ, prechod poludníkom (s maximálnou výškou), západ, dĺžka dňa a občiansky, námorný a astronomický súmrak.
- **Mesiac:** fáza, osvetlenie, vek, vzdialenosť, východ/západ a ďalšie štyri fázy (nov, prvá štvrť, spln, posledná štvrť).
- **Polohy** Slnka, Mesiaca a ôsmich planét (+ Pluto): ekliptikálna dĺžka so znamením, výška/azimut (s refrakciou), východ/západ, magnitúda, elongácia.
- **Stĺpec „Δ“**: rozdiel v oblúkových minútach medzi dĺžkou z jednoduchého modelu aplikácie (Keplerove elementy, ten, ktorý napája čítania) a dĺžkou z `FFF.ephem`. Pri 4 testovacích dátumoch boli rozdiely: Slnko ≤ 0,5′, planéty ≤ 8′ (najväčšie: Pluto, Urán), Mesiac do ≈ 20′. Čísla ukazujú, ako veľmi sa môže jednoduchý model mýliť; čítania a aspekty sa **nezmenili**.
- **Nameraná presnosť** (2026-10-27): na 499 pseudonáhodných dátumoch v rokoch 1900–2050 (pevné semienko) absolútna chyba zdanlivej ekliptikálnej dĺžky k dátumu voči JPL DE421 (`jplephem` + `de421`; svetelný čas, aberácia, precesia-nutácia IAU 2006/2000A), v oblúkových minútach, priemer / maximum. **Jednoduchý model** (ten, ktorý napája čítania): Slnko 0,22 / 0,88; Mesiac 8,5 / 22,3; Merkúr 0,44 / 1,8; Venuša 0,44 / 2,6; Mars 0,56 / 3,1; Jupiter 0,49 / 1,8; Saturn 0,78 / 3,1; Urán 3,5 / 9,3; Neptún 0,50 / 1,7; Pluto 6,1 / 9,6. **`FFF.ephem`**: najviac 0,04′ (≈2,3″) pre Slnko a osem planét; pre Mesiac ≲ 0,3″ v priemere do roku 2025 a do 0,17′ (≈10″) v rokoch 2025–2050, rozdiel zodpovedajúci inej extrapolácii ΔT pre budúce dátumy (samostatne neoverené). Použil sa DE421, nie NASA JPL Horizons (z použitého prostredia nedostupný). Aplikácia nepočíta astrologické domy (iba ascendent, vlastným vzorcom, nie cez `FFF.ephem`). **Ascendent, nameraný** na 600 kombináciách dátumu a miesta (1900–2050, zemepisná šírka −65…65°, pevné semienko) voči nezávislej referencii (zdanlivý hviezdny čas a skutočná šikmosť z ERFA, IAU 2006/2000A, plus geometrická definícia riešená numericky): priemer 0,20′, 95. percentil 0,40′, maximum 1,92′ (≈0,03°; maximum 0,49′ pod 45° šírky, 0,94′ pri 45–60°, 1,92′ pri 60–65°); zvyšok je rádovo nutácia (vzorec používa stredný hviezdny čas a strednú šikmosť).
- Miesto: šírka/dĺžka, názov zo zoznamu miest aplikácie, aktívny profil (miesto narodenia) alebo **GPS s dvojstupňovým súhlasom** (potvrdenie na stránke, potom jedna požiadavka; neukladá sa). Časové pásmo sa vyplní podľa prehliadača a možno ho upraviť (názov IANA).
- Deklarovaná presnosť sa zobrazuje v karte (sekcia „Presnosť“) a nižšie.

Karta je iba v rumunčine (texty výkladov nie sú preložené; zvyšok aplikácie je dostupný v 8 jazykoch) a pri tlači sa skrýva.

## Používateľská príručka

1. Stlačte „Pridať prvý profil“ (alebo „Pridať“).
2. Vyplňte dátum narodenia; voliteľne meno, čas, časové pásmo UTC± (Rumunsko: +2 v zime, +3 v lete) a zemepisnú šírku/dĺžku miesta. Bez času sa ascendent nedá vypočítať.
3. Stlačte „Uložiť profil“ (alebo „Zrušiť“).
4. Prečítajte si sekcie dňa; „↻ Aktualizovať teraz“ prepočíta oblohu.
5. Ak chcete, zaškrtnite možnosť sideralného zverokruhu; cez „Vypočítať oblohu pre dátum“ môžete vidieť oblohu v iný deň; cez „Téma“ zvolíte vzhľad.
6. Pre hudbu stlačte „▶ Prehrať vašu mapu“; pre video „🎬 Vytvoriť portrét“, potom súbor stiahnite.
7. „Exportovať profily“ uloží profily do súboru; „Importovať profily“ ich znova načíta; „Odstrániť všetko“ ich odstráni. Kláves Escape zatvorí formulár profilu (ak existujú iné profily).

## Súkromie a sieť

- Lokálne: profily sa ukladajú v `localStorage` (`horoscopFF_profiles_v1`, aktívny profil `horoscopFF_active_v1`, sideralná možnosť `horoscopFF_sidereal_v1`, téma `horoscopFF_theme_v1`). Ak je úložisko nedostupné (súkromný režim), aplikácia zobrazí upozornenie a profily sa bez exportu neuchovajú.
- Sieť: v overenom kóde nie sú volania `fetch`, skripty ani externé zdroje; výpočty sa robia v prehliadači.
- Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU); dlhé texty výkladov zostávajú v rumunčine. Strojové preklady fr/it/es/pt/hu/de (rozhranie a sada) neskontrolovali rodení hovoriaci.

- 1.1.0: **geolokácia** (`navigator.geolocation`) sa používa, iba ak stlačíte „Použiť moju polohu (GPS)“ v karte efemeríd a potvrdíte na stránke. Nie sú žiadne nové sieťové požiadavky a do `localStorage` sa neukladá nič nové (karta nemá trvalý stav). Sada `fff-kit` (`core`, `label`, `bundle`, `ephem`) pridáva tlačidlo transparentnosti a index `fff.horoscop.__keys` už existujúcich kľúčov.
## Upozornenie

Informatívny, symbolický a zábavný obsah; nenahrádza lekárske, právne ani finančné poradenstvo. Astrológia nemá vedecké potvrdenie: polohy planét sú astronomické výpočty (s nízkou presnosťou, vzorce typu Schlyter / Meeus), ale výklady („čítania“) sú kultúrna tradícia, nie overené predpovede. Rovnaká poznámka sa nachádza v pätičke aplikácie.

## Obmedzenia (nové funkcie)

- **Lokálne efemeridy — presnosť.** Voči referenčnému fyzikálnemu modelu (JPL DE421/DE423) sa zdanlivé polohy Slnka a planét líšia o ≤ 3″ (Neptún ≤ 5″, Pluto ≤ 7″), polohy Mesiaca o ≤ 1,5″; východ/západ Slnka ≤ 6 s, Mesiaca ≤ 25 s; fázy ≤ 30 s. Voči pyephem 4.2.1 (test v `tests/`): východ/západ ≤ 0,5 s, fázy ≤ 6 s, alt/az ≤ 0,003°. Časy sa zobrazujú zaokrúhlené na minútu. **V skutočnosti** sa východ/západ líšia o minúty kvôli skutočnej refrakcii, reliéfu a nadmorskej výške (nemodelované) a ΔT je neistá približne o ±1 s v roku 2027. Magnitúdy sú orientačné. Nevhodné na navigáciu ani astrometrické pozorovania.
- Zvyšok aplikácie (čítania, aspekty, natálne mapy) stále používa jednoduchý model s nízkou presnosťou; nové efemeridy ho nenahrádzajú. Astrologické domy sa nepočítajú pomocou `FFF.ephem`.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokálny Chromium, sieť zablokovaná; `tests/_lib.mjs` obsahuje spoločné pomocné funkcie). Referenčné hodnoty sú v `tests/ref-c3a.json`: časy východu/západu/prechodu (Slnko, Mesiac; 5 miest × 4 dátumy), 56 časov fáz a 54 polôh alt/az, vypočítané nezávisle pomocou **pyephem 4.2.1** (použité iba offline na vytvorenie čísel; nie je súčasťou aplikácie). Každý test má svoj prah zapísaný v kóde; test prístupnosti (axe-core, `bypassCSP`) beží aj v otvorených dialógoch/paneloch, pri 1280×800 a 360×740.

## Lokálne / offline použitie

Stiahnite `index.html` a otvorte ho v prehliadači; v overenom kóde nepotrebuje internet.

## Nameraná presnosť (2026-10-27)

README teraz dokumentuje **namerané** chyby jednoduchého modelu aplikácie a `FFF.ephem` voči JPL DE421 na 499 pseudonáhodných dátumoch v rokoch 1900–2050 (pozri odrážku „Nameraná presnosť“). Staré údaje „Pri 4 testovacích dátumoch“ boli iba orientačné: širšia vzorka ukazuje Slnko do 0,9′, väčšinu planét do ≈3′, Urán a Pluto ≈9–10′, Mesiac do ≈22′. NASA JPL Horizons nebol z použitého prostredia dostupný; použil sa DE421.

## Licencia

MIT — pozri súbor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Všetky knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie.

Licencia: MIT (pozri súbor LICENSE). Kontakt: alexio@trom.tf

Rovnaké vyhlásenie sa nachádza v hlavičke HTML a v pätičke aplikácie. Text licencie je v súbore LICENSE.

## História / Zoznam zmien

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.3.5 — 2026-10-22
- Natívne okná confirm()/prompt() prehliadača nahradené vlastnými dialógmi preloženými do 8 jazykov (odstránenie profilu, vymazanie všetkých údajov (dva kroky), manuálne kopírovanie); sideralný checkbox s veľkosťou 24 px; štítok „eyebrow“ s veľkosťou 12 px.

### 1.3.4 — 2026-10-22
- Pätička: odstránené zdvojené riadky o licencii a vylúčení zodpovednosti (v rumunčine).

### 1.3.3 — 2026-10-22
- Oprava prekladu: popis (a názov) v paneli transparentnosti teraz sledujú jazyk rozhrania. Aria-label rozety aspektov je preložený a riadky pätičky iba v angličtine v rumunskom rozhraní sú teraz po rumunsky.

### 1.3.2 — 2026-10-22
- Oprava prekladu: stav „žiadny uložený profil“ sa teraz okamžite aktualizuje pri zmene jazyka, keď je formulár profilu otvorený; rumunské README už neobsahuje anglické riadky.

### 19. október 2026 (v1.2.0)
- Nové: „↗ Vaša obloha narodenia, v TerRa“ (iba s časom a miestom); upozornenie na históriu; miesto zaokrúhlené na ~1 km; meno sa neodosiela.

### 1.1.0 — 2026-10-14
- Nové: karta „Lokálne efemeridy (FFF.ephem)“ (východ/západ/prechod, súmraky, fázy Mesiaca, polohy alt/az, stĺpec Δ voči jednoduchému modelu, GPS s dvojstupňovým súhlasom, deklarovaná presnosť); sada `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 kontrol, vrátane axe vo svetlej a tmavej téme, pri 1280×800 a 360×740). Porovnanie pred/po pri 1280×800: úvodná stránka je pixel po pixeli identická (karta je predvolene zatvorená), preto sa snímka obrazovky nezmenila.

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia; v pätičke, namiesto starej poznámky „aktualizované 11. októbra 2026“).

Kolo 7:
- **Zdokumentované numerické overenie** (vzorce sa nemenili): Slnko 13.10.1992 0h TD → 199,902° oproti 199,906° (Meeus, *Astronomical Algorithms*, príklad 25.a, presná metóda, hodnota znova potvrdená cez pymeeus); Mesiac 12.04.1992 0h TD → 133,221° oproti 133,163° (príklad 47.a; rozdiel 0,06°); GMST 10.04.1987 0h UT zodpovedá Meeusovmu príkladu 12.a (197,6932°); rovnodennosť 20.03.2026, 14:46 UTC → dĺžka Slnka 0,004°. Ascendent sa porovnal na 60 náhodných kombináciách (roky 1900–2099, šírky ±70°, ľubovoľná dĺžka) s nezávislou numerickou metódou — maximálny rozdiel menej ako 0,03°. Zhrnutie je v sekcii „Ako sa to počíta“. Okamihy sa berú ako UTC (bez ΔT ≈ 1 minúta).
- Hash CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px.

Kolo 6:
- Nové: „Vypočítať oblohu pre dátum“ (1900–2100) a voľba témy (automatická / tmavá / svetlá, so svetlou paletou a podporou `prefers-color-scheme`). Texty „dnes“ sa prispôsobujú, keď je zvolený iný dátum. Hash CSP prepočítaný; snímka obrazovky obnovená.
- Synastria: kým nie je zvolený žiadny profil, karta teraz zobrazuje „Vyberte profil zo zoznamu, aby ste videli kompatibilitu.“, namiesto toho, aby zostala prázdna.
- Prístupnosť: obsah stránky je teraz v `<main>` (predtým existoval iba vtedy, keď bola mapa viditeľná); dva posúvateľné zoznamy solárnych návratov majú odlišné štítky; axe-core = 0 porušení, s profilom aj bez neho, pri 1280 a 360 px.
- Politika CSP teraz viaže skript hashom (predtým `'unsafe-inline'`).
- Astronomické výpočty sú dynamické (aktuálny dátum); vzorce sa nemenili.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Horoscop · fără frontiere je osobná efemerida v jedinom súbore v rumunskom jazyku: počíta polohy planét v prehliadači, porovnáva dnešnú oblohu s natálnou mapou a zobrazuje denné čítania, aspekty, solárne návraty, synastriu, 3D natálne orrery, hudbu z tónov planét a sťahovateľný portrét vo formáte WebM. Profily sú uložené v localStorage s exportom/importom JSON. V kóde sa nenašli žiadne sieťové požiadavky. Licencia: MIT (pozri súbor LICENSE) (kontakt: alexio@trom.tf).

## Audit

Audit: 2026-10-10 (kolo 2, 2026-10-11: slogan „presne porovnané“ / „skutočné polohy“ preformulovaný v súlade so sekciou o metodike — nízka presnosť, znamenie sa na hraniciach môže líšiť o deň) — overené: 0 chýb JS, žiadne sieťové požiadavky (CSP `default-src 'none'; connect-src 'none'`), meno profilu nespôsobuje XSS (testované so značkovaním v mene a mieste). Opravený kontrast pätičky, posúvateľný zoznam solárnych návratov (teraz prístupný z klávesnice) a pridané upozornenie vyššie.

Kolo 3 (2026-10-11): výslovné vyhlásenie o licencii, ktoré nebolo deklarované (hlavička, pätička, README), a viditeľná astrologická poznámka pod názvom, v RO a EN.
