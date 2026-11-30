# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Naposledy aktualizováno:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Osobní efemerida počítaná lokálně z přibližných poloh planet (Keplerovy vzorce nízké přesnosti): dnešní obloha ve srovnání s oblohou v okamžiku vašeho narození.

**Živě:** https://chiuta.github.io/HoroScop/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Horoscop je aplikace v jediném souboru HTML, která v prohlížeči počítá polohy Slunce, Měsíce a osmi planet (Keplerovy dráhové elementy, vzorce nízké přesnosti typu Schlyter / Meeus), porovnává je s natální mapou profilu a sestavuje denní „výklad“. Aplikace v textu uvádí, že astrologie je pojímána symbolicky a že neodhaduje zdravotní rizika ani rizika úmrtnosti.

## Funkce

- Více profilů (volitelné jméno, datum, čas a časové pásmo UTC±, místo narození se zeměpisnou šířkou/délkou pro ascendent): „Přidat“, „Upravit“, „Duplikovat“, „Smazat“.
- Výklad dne po sekcích: Panorama, Duše a vztahy, Práce a peníze, Tělo a energie, Rada dne; „Kopírovat dnešní výklad“.
- „Dnešní obloha“, „Nadcházející týden“ (nejsilnější aspekt na každý den), dnešní elementy, retrográdní pohyby, Měsíc bez kurzu (void of course), možná zatmění, cazimi / spálený (combust).
- Natální mapa, struktura mapy, významné natální aspekty, růžice aspektů, 3D natální orrery (otáčí se tažením).
- Solární návraty (od narození do dneška a projekce dopředu), návraty Saturnu / Jupiteru / Měsíce.
- Zjednodušená kompatibilita (synastrie) mezi dvěma profily.
- „Hudba sfér“: každá natální planeta se stane tónem („▶ Přehrát vaši mapu“ / „■ Zastavit“).
- „Kosmický portrét“: video o délce asi 6 sekund generované lokálně, ke stažení jako `portret-cosmic.webm`.
- Volba siderického zvěrokruhu (Lahiri, přibližně).
- „Vypočítat oblohu pro datum“: zvolíte jiné datum (1900–2100, 12:00 místního času) a všechny sekce (obloha, aspekty, týden, výklad, kopírování) se vypočítají pro daný den; „Dnes“ vrátí zpět. Zvolené datum se mezi relacemi neuchovává.
- Motiv: automatický (podle systémového nastavení), tmavý nebo světlý; volba se uchovává lokálně.
- Sekce „Jak se to počítá“ s odhadovanou přesností a omezeními (astrologické domy se nepočítají, pouze ascendent).

## Nové funkce (1.1.0)

Sbalitelná karta **„Lokální efemeridy (FFF.ephem)“** ve spodní části stránky počítá lokálně (bez sítě) pro dané místo a pro datum zvolené v aplikaci („Vypočítat oblohu pro datum“; ve výchozím stavu dnes):

- **Slunce:** východ, průchod meridiánem (s maximální výškou), západ, délka dne a občanský, námořní a astronomický soumrak.
- **Měsíc:** fáze, osvětlení, stáří, vzdálenost, východ/západ a další čtyři fáze (nov, první čtvrť, úplněk, poslední čtvrť).
- **Polohy** Slunce, Měsíce a osmi planet (+ Pluto): ekliptikální délka se znamením, výška/azimut (s refrakcí), východ/západ, magnituda, elongace.
- **Sloupec „Δ“**: rozdíl v obloukových minutách mezi délkou z jednoduchého modelu aplikace (Keplerovy elementy, ten, který živí výklady) a délkou z `FFF.ephem`. Ve 4 zkušebních datech byly rozdíly: Slunce ≤ 0,5′, planety ≤ 8′ (největší: Pluto, Uran), Měsíc až ≈ 20′. Čísla ukazují, jak moc se jednoduchý model může mýlit; výklady a aspekty se **nezměnily**.
- **Naměřená přesnost** (2026-10-27): na 499 pseudonáhodných datech v letech 1900–2050 (pevné semínko), absolutní chyba zdánlivé ekliptikální délky k datu vůči JPL DE421 (`jplephem` + `de421`; světelný čas, aberace, precese-nutace IAU 2006/2000A), v obloukových minutách, průměr / maximum. **Jednoduchý model** (ten, který živí výklady): Slunce 0,22 / 0,88; Měsíc 8,5 / 22,3; Merkur 0,44 / 1,8; Venuše 0,44 / 2,6; Mars 0,56 / 3,1; Jupiter 0,49 / 1,8; Saturn 0,78 / 3,1; Uran 3,5 / 9,3; Neptun 0,50 / 1,7; Pluto 6,1 / 9,6. **`FFF.ephem`**: nejvýše 0,04′ (≈2,3″) pro Slunce a osm planet; pro Měsíc ≲ 0,3″ v průměru do roku 2025 a až 0,17′ (≈10″) v letech 2025–2050, odchylka odpovídající jiné extrapolaci ΔT pro budoucí data (zvlášť neověřeno). Použito bylo DE421, nikoli NASA JPL Horizons (z použitého prostředí nedostupný). Aplikace nepočítá astrologické domy (pouze ascendent, vlastním vzorcem, nikoli pomocí `FFF.ephem`). **Ascendent, naměřeno** na 600 kombinacích data a místa (1900–2050, zeměpisná šířka −65…65°, pevné semínko) vůči nezávislé referenci (zdánlivý hvězdný čas a skutečný sklon ekliptiky z ERFA, IAU 2006/2000A, plus geometrická definice řešená numericky): průměr 0,20′, 95. percentil 0,40′, maximum 1,92′ (≈0,03°; max. 0,49′ pod 45° šířky, 0,94′ při 45–60°, 1,92′ při 60–65°); zbytek je řádu nutace (vzorec používá střední hvězdný čas a střední sklon ekliptiky).
- Místo: šířka/délka, název ze seznamu měst aplikace, aktivní profil (místo narození) nebo **GPS s dvoukrokovým souhlasem** (potvrzení na stránce, poté jediný požadavek; neukládá se). Časové pásmo se vyplní podle prohlížeče a lze jej upravit (název IANA).
- Deklarovaná přesnost se zobrazuje na kartě (sekce „Přesnost“) a níže.

Karta je pouze v rumunštině (interpretační texty nejsou přeloženy; zbytek aplikace je dostupný v 8 jazycích) a při tisku se skrývá.

## Uživatelská příručka

1. Stiskněte „Přidat váš první profil“ (nebo „Přidat“).
2. Vyplňte datum narození; volitelně jméno, čas, časové pásmo UTC± (Rumunsko: +2 v zimě, +3 v létě) a zeměpisnou šířku/délku místa. Bez času nelze ascendent vypočítat.
3. Stiskněte „Uložit profil“ (nebo „Zrušit“).
4. Přečtěte si sekce dne; „↻ Aktualizovat nyní“ znovu vypočítá oblohu.
5. Chcete-li, zaškrtněte volbu siderického zvěrokruhu; v „Vypočítat oblohu pro datum“ si můžete prohlédnout oblohu v jiný den; v „Motiv“ vyberete vzhled.
6. Pro hudbu stiskněte „▶ Přehrát vaši mapu“; pro video „🎬 Vygenerovat portrét“, poté soubor stáhněte.
7. „Exportovat profily“ uloží profily do souboru; „Importovat profily“ je znovu načte; „Smazat vše“ je odstraní. Klávesa Escape zavře formulář profilu (pokud existují další profily).

## Soukromí a síť

- Lokálně: profily se uchovávají v `localStorage` (`horoscopFF_profiles_v1`, aktivní profil `horoscopFF_active_v1`, volba siderického zvěrokruhu `horoscopFF_sidereal_v1`, motiv `horoscopFF_theme_v1`). Pokud je úložiště nedostupné (soukromý režim), aplikace zobrazí upozornění a profily se bez exportu neuchovají.
- Síť: v ověřeném kódu nejsou žádná volání `fetch`, skripty ani externí zdroje; výpočty probíhají v prohlížeči.
- Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU); dlouhé interpretační texty zůstávají v rumunštině. Strojové překlady fr/it/es/pt/hu/de (rozhraní a sada) nebyly zkontrolovány rodilými mluvčími.

- 1.1.0: **geolokace** (`navigator.geolocation`) se používá, jen pokud stisknete „Použít moji polohu (GPS)“ na kartě efemerid a potvrdíte na stránce. Nejsou žádné nové síťové požadavky a nic nového se neukládá do `localStorage` (karta nemá trvalý stav). Sada `fff-kit` (`core`, `label`, `bundle`, `ephem`) přidává tlačítko transparentnosti a index `fff.horoscop.__keys` již existujících klíčů.
## Upozornění

Informativní, symbolický a zábavní obsah; nenahrazuje lékařskou, právní ani finanční radu. Astrologie nemá vědecké ověření: polohy planet jsou astronomické výpočty (nízké přesnosti, vzorce typu Schlyter / Meeus), ale výklady („čtení“) jsou kulturní tradicí, nikoli ověřenými předpověďmi. Stejná poznámka se objevuje v patičce aplikace.

## Omezení (nové funkce)

- **Lokální efemeridy — přesnost.** Vůči referenčnímu fyzikálnímu modelu (JPL DE421/DE423) se zdánlivé polohy Slunce a planet liší o ≤ 3″ (Neptun ≤ 5″, Pluto ≤ 7″), polohy Měsíce o ≤ 1,5″; východ/západ Slunce ≤ 6 s, Měsíce ≤ 25 s; fáze ≤ 30 s. Vůči pyephem 4.2.1 (test v `tests/`): východ/západ ≤ 0,5 s, fáze ≤ 6 s, výška/azimut ≤ 0,003°. Časy se zobrazují zaokrouhlené na minutu. **Ve skutečnosti** se východ/západ liší o minuty kvůli skutečné refrakci, reliéfu a nadmořské výšce (nemodelováno) a ΔT je v roce 2027 nejisté zhruba o ±1 s. Magnitudy jsou orientační. Nehodí se pro navigaci ani astrometrická pozorování.
- Zbytek aplikace (výklady, aspekty, natální mapy) nadále používá jednoduchý model nízké přesnosti; nové efemeridy jej nenahrazují. Astrologické domy se pomocí `FFF.ephem` nepočítají.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokální Chromium, síť zablokována; `tests/_lib.mjs` obsahuje společné pomocné funkce). Referenční hodnoty jsou v `tests/ref-c3a.json`: časy východu/západu/průchodu (Slunce, Měsíc; 5 míst × 4 data), 56 časů fází a 54 poloh výška/azimut, nezávisle spočítaných pomocí **pyephem 4.2.1** (použit pouze offline k vygenerování čísel; není součástí aplikace). Každý test má svůj práh zapsaný v kódu; test přístupnosti (axe-core, `bypassCSP`) se spouští také v otevřených dialozích/panelech, při 1280×800 a 360×740.

## Lokální použití / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; v ověřeném kódu nepotřebuje internet.

## Naměřená přesnost (2026-10-27)

README nyní dokumentuje **naměřené** chyby jednoduchého modelu aplikace a `FFF.ephem` vůči JPL DE421 na 499 pseudonáhodných datech v letech 1900–2050 (viz odrážka „Naměřená přesnost“). Staré údaje „Ve 4 zkušebních datech“ byly pouze orientační: širší vzorek ukazuje Slunce až 0,9′, většinu planet až ≈3′, Uran a Pluto ≈9–10′, Měsíc až ≈22′. NASA JPL Horizons nebyl z použitého prostředí dosažitelný; bylo použito DE421.

## Licence

MIT — viz soubor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Případné knihovny třetích stran zahrnuté v souboru si ponechávají své vlastní licence.

Licence: MIT (viz soubor LICENSE). Kontakt: alexio@trom.tf

Stejné prohlášení se objevuje v záhlaví HTML a v patičce aplikace. Text licence je v souboru LICENSE.

## Historie / Seznam změn

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.3.5 — 2026-10-22
- Nativní okna prohlížeče confirm()/prompt() nahrazena vlastními dialogy přeloženými do 8 jazyků (smazání profilu, vymazání všech dat (ve dvou krocích), ruční kopírování); siderické zaškrtávací políčko o velikosti 24 px; štítek „eyebrow“ o velikosti 12 px.

### 1.3.4 — 2026-10-22
- Patička: odstraněny duplicitní řádky licence a prohlášení o vyloučení odpovědnosti (rumunsky).

### 1.3.3 — 2026-10-22
- Oprava překladu: popis (a název) v panelu transparentnosti nyní sledují jazyk rozhraní. Aria-label růžice aspektů je přeložen a řádky patičky pouze v angličtině v rumunském rozhraní jsou nyní rumunsky.

### 1.3.2 — 2026-10-22
- Oprava překladu: stav „není uložen žádný profil“ se nyní okamžitě aktualizuje, když se změní jazyk při otevřeném formuláři profilu; rumunské README již neobsahuje anglické řádky.

### 19. října 2026 (v1.2.0)
- Nové: „↗ Vaše rodná obloha, v TerRa“ (pouze s časem a místem); upozornění na historii; místo zaokrouhleno na ~1 km; jméno se neodesílá.

### 1.1.0 — 2026-10-14
- Nové: karta „Lokální efemeridy (FFF.ephem)“ (východ/západ/průchod, soumrak, fáze Měsíce, polohy výška/azimut, sloupec Δ vůči jednoduchému modelu, GPS s dvoukrokovým souhlasem, deklarovaná přesnost); sada `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 kontrol, včetně axe ve světlém a tmavém motivu, při 1280×800 a 360×740). Srovnání před/po při 1280×800: úvodní stránka je pixel po pixelu shodná (karta je ve výchozím stavu zavřená), takže snímek obrazovky se nezměnil.

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v patičce, místo staré zmínky „aktualizováno 11. října 2026“).

Kolo 7:
- **Zdokumentované numerické ověření** (vzorce nebyly změněny): Slunce 13. 10. 1992 0h TD → 199,902° oproti 199,906° (Meeus, *Astronomical Algorithms*, př. 25.a, přesná metoda, hodnota znovu potvrzena pomocí pymeeus); Měsíc 12. 4. 1992 0h TD → 133,221° oproti 133,163° (př. 47.a; rozdíl 0,06°); GMST 10. 4. 1987 0h UT odpovídá Meeusovu příkladu 12.a (197,6932°); rovnodennost 20. 3. 2026, 14:46 UTC → sluneční délka 0,004°. Ascendent byl porovnán na 60 náhodných kombinacích (roky 1900–2099, šířky ±70°, libovolná délka) s nezávislou numerickou metodou — maximální rozdíl pod 0,03°. Shrnutí se objevuje v sekci „Jak se to počítá“. Okamžiky se pokládají za UTC (bez ΔT ≈ 1 minuta).
- Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px.

Kolo 6:
- Nové: „Vypočítat oblohu pro datum“ (1900–2100) a volba motivu (automatický / tmavý / světlý, se světlou paletou a podporou `prefers-color-scheme`). Texty „dnes“ se přizpůsobují, když je zvoleno jiné datum. Hash CSP přepočítán; snímek obrazovky obnoven.
- Synastrie: dokud není zvolen žádný profil, karta nyní zobrazuje „Vyberte profil ze seznamu, abyste viděli kompatibilitu.“, místo aby zůstala prázdná.
- Přístupnost: obsah stránky je nyní v `<main>` (dříve existoval jen tehdy, když byla mapa viditelná); dva rolovací seznamy solárních návratů mají odlišné popisky; axe-core = 0 porušení, s profilem i bez něj, při 1280 a 360 px.
- Politika CSP nyní váže skript pomocí hashe (dříve `'unsafe-inline'`).
- Astronomické výpočty jsou dynamické (aktuální datum); vzorce nebyly změněny.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Horoscop · fără frontiere je osobní efemerida v jediném souboru v rumunštině: v prohlížeči počítá polohy planet, porovnává dnešní oblohu s natální mapou a zobrazuje denní výklady, aspekty, solární návraty, synastrii, 3D natální orrery, hudbu z tónů planet a stažitelný portrét ve formátu WebM. Profily žijí v localStorage s exportem/importem JSON. V kódu nebyly nalezeny žádné síťové požadavky. Licence: MIT (viz soubor LICENSE) (kontakt: alexio@trom.tf).

## Audit

Audit: 2026-10-10 (kolo 2, 2026-10-11: slogan „srovnáno přesně“ / „skutečné polohy“ přeformulován pro soulad se sekcí o metodice — nízká přesnost, znamení se na hranicích může lišit o den) — ověřeno: 0 chyb JS, žádné síťové požadavky (CSP `default-src 'none'; connect-src 'none'`), jméno profilu nezpůsobuje XSS (testováno se značkami ve jménu a místě). Opraven kontrast patičky, rolovací seznam solárních návratů (nyní přístupný z klávesnice) a přidáno výše uvedené upozornění.

Kolo 3 (2026-10-11): výslovné prohlášení o licenci, které nebylo deklarováno (záhlaví, patička, README), a viditelná astrologická poznámka pod názvem, v RO a EN.
