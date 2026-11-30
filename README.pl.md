# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Osobista efemeryda obliczana lokalnie na podstawie przybliżonych pozycji planet (wzory keplerowskie o niskiej dokładności): dzisiejsze niebo na tle nieba z chwili Twoich narodzin.

**Na żywo:** https://chiuta.github.io/HoroScop/

![Zrzut ekranu](screenshot.en.png)

## Czym to jest

Horoscop to aplikacja w jednym pliku HTML, która w przeglądarce oblicza pozycje Słońca, Księżyca i ośmiu planet (elementy orbitalne Keplera, wzory o niskiej dokładności typu Schlyter / Meeus), porównuje je z mapą urodzeniową profilu i układa codzienną „interpretację”. Aplikacja zaznacza w tekście, że astrologia jest traktowana symbolicznie i że nie szacuje ryzyka zdrowotnego ani ryzyka śmiertelności.

## Funkcje

- Wiele profili (opcjonalne imię, data, godzina i strefa czasowa UTC±, miejsce urodzenia z szerokością/długością geograficzną dla ascendentu): „Dodaj”, „Edytuj”, „Duplikuj”, „Usuń”.
- Interpretacja dnia według sekcji: Panorama, Dusza i relacje, Praca i pieniądze, Ciało i energia, Rada dnia; „Kopiuj dzisiejszą interpretację”.
- „Dzisiejsze niebo”, „Nadchodzący tydzień” (najsilniejszy aspekt każdego dnia), dzisiejsze żywioły, retrogradacje, Księżyc bez kursu (void of course), możliwe zaćmienia, cazimi / spalony (combust).
- Mapa urodzeniowa, struktura mapy, istotne aspekty urodzeniowe, rozeta aspektów, trójwymiarowy orrery urodzeniowy (obracany przeciąganiem).
- Powroty słoneczne (od narodzin do dziś oraz projekcja w przód), powroty Saturna / Jowisza / Księżyca.
- Uproszczona zgodność (synastria) między dwoma profilami.
- „Muzyka sfer”: każda planeta urodzeniowa staje się tonem („▶ Odtwórz swoją mapę” / „■ Zatrzymaj”).
- „Portret kosmiczny”: film trwający około 6 sekund, generowany lokalnie, do pobrania jako `portret-cosmic.webm`.
- Opcja zodiaku syderycznego (Lahiri, przybliżona).
- „Oblicz niebo dla daty”: wybierasz inną datę (1900–2100, godzina 12:00 czasu lokalnego), a wszystkie sekcje (niebo, aspekty, tydzień, interpretacja, kopiowanie) są obliczane dla tego dnia; „Dziś” przywraca bieżący dzień. Wybrana data nie jest zachowywana między sesjami.
- Motyw: automatyczny (zgodnie z ustawieniem systemu), ciemny lub jasny; wybór jest zapamiętywany lokalnie.
- Sekcja „Jak to jest obliczane” z szacowaną dokładnością i ograniczeniami (domy astrologiczne nie są obliczane, tylko ascendent).

## Nowe funkcje (1.1.0)

Zwijana karta **„Lokalne efemerydy (FFF.ephem)”**, na dole strony, oblicza lokalnie (bez sieci), dla danego miejsca i dla daty wybranej w aplikacji („Oblicz niebo dla daty”; domyślnie dziś):

- **Słońce:** wschód, przejście przez południk (z maksymalną wysokością), zachód, długość dnia oraz zmierzch cywilny, żeglarski i astronomiczny.
- **Księżyc:** faza, oświetlenie, wiek, odległość, wschód/zachód i następne cztery fazy (nów, pierwsza kwadra, pełnia, ostatnia kwadra).
- **Pozycje** Słońca, Księżyca i ośmiu planet (+ Pluton): długość ekliptyczna ze znakiem, wysokość/azymut (z refrakcją), wschód/zachód, wielkość gwiazdowa, elongacja.
- **Kolumna „Δ”**: różnica, w minutach łuku, między długością z prostego modelu aplikacji (elementy Keplera, tego, który zasila interpretacje) a długością z `FFF.ephem`. Dla 4 dat testowych różnice wyniosły: Słońce ≤ 0,5′, planety ≤ 8′ (największe: Pluton, Uran), Księżyc do ≈ 20′. Liczby pokazują, jak bardzo prosty model może się mylić; interpretacje i aspekty **nie** zostały zmienione.
- **Zmierzona dokładność** (2026-10-27): na 499 pseudolosowych datach z lat 1900–2050 (stałe ziarno), błąd bezwzględny pozornej długości ekliptycznej na datę względem JPL DE421 (`jplephem` + `de421`; czas światła, aberracja, precesja-nutacja IAU 2006/2000A), w minutach łuku, średnia / maksimum. **Prosty model** (ten, który zasila interpretacje): Słońce 0,22 / 0,88; Księżyc 8,5 / 22,3; Merkury 0,44 / 1,8; Wenus 0,44 / 2,6; Mars 0,56 / 3,1; Jowisz 0,49 / 1,8; Saturn 0,78 / 3,1; Uran 3,5 / 9,3; Neptun 0,50 / 1,7; Pluton 6,1 / 9,6. **`FFF.ephem`**: co najwyżej 0,04′ (≈2,3″) dla Słońca i ośmiu planet; dla Księżyca ≲ 0,3″ średnio do 2025 roku i do 0,17′ (≈10″) w latach 2025–2050, rozbieżność zgodna z inną ekstrapolacją ΔT dla przyszłych dat (nie weryfikowano osobno). Użyto DE421, a nie NASA JPL Horizons (niedostępnego ze środowiska, z którego korzystano). Aplikacja nie oblicza domów astrologicznych (tylko ascendent, własnym wzorem, a nie przez `FFF.ephem`). **Ascendent, zmierzony** na 600 kombinacjach daty i miejsca (1900–2050, szerokość −65…65°, stałe ziarno) względem niezależnego wzorca (pozorny czas gwiazdowy i prawdziwe nachylenie ekliptyki z ERFA, IAU 2006/2000A, oraz definicja geometryczna rozwiązana numerycznie): średnia 0,20′, 95. percentyl 0,40′, maksimum 1,92′ (≈0,03°; maks. 0,49′ poniżej 45° szerokości, 0,94′ przy 45–60°, 1,92′ przy 60–65°); reszta jest rzędu nutacji (wzór używa średniego czasu gwiazdowego i średniego nachylenia ekliptyki).
- Miejsce: szerokość/długość, nazwa z listy miast aplikacji, aktywny profil (miejsce urodzenia) lub **GPS z dwuetapową zgodą** (potwierdzenie na stronie, następnie jedno żądanie; nie jest zapisywane). Strefa czasowa jest uzupełniana strefą przeglądarki i można ją edytować (nazwa IANA).
- Deklarowana dokładność pojawia się na karcie (sekcja „Dokładność”) oraz poniżej.

Karta jest tylko po rumuńsku (teksty interpretacji nie są przetłumaczone; reszta aplikacji jest dostępna w 8 językach) i jest ukrywana podczas drukowania.

## Instrukcja użytkownika

1. Naciśnij „Dodaj swój pierwszy profil” (lub „Dodaj”).
2. Wpisz datę urodzenia; opcjonalnie imię, godzinę, strefę czasową UTC± (Rumunia: +2 zimą, +3 latem) oraz szerokość/długość geograficzną miejsca. Bez godziny nie można obliczyć ascendentu.
3. Naciśnij „Zapisz profil” (lub „Anuluj”).
4. Przeczytaj sekcje dnia; „↻ Aktualizuj teraz” ponownie oblicza niebo.
5. Zaznacz opcję zodiaku syderycznego, jeśli chcesz; w „Oblicz niebo dla daty” możesz zobaczyć niebo innego dnia; w „Motyw” wybierasz wygląd.
6. Aby uruchomić muzykę, naciśnij „▶ Odtwórz swoją mapę”; aby uzyskać film, „🎬 Wygeneruj portret”, a następnie pobierz plik.
7. „Eksportuj profile” zapisuje profile do pliku; „Importuj profile” wczytuje je ponownie; „Usuń wszystko” je usuwa. Klawisz Escape zamyka formularz profilu (jeśli istnieją inne profile).

## Prywatność i sieć

- Lokalnie: profile są przechowywane w `localStorage` (`horoscopFF_profiles_v1`, aktywny profil `horoscopFF_active_v1`, opcja syderyczna `horoscopFF_sidereal_v1`, motyw `horoscopFF_theme_v1`). Jeśli pamięć jest niedostępna (tryb prywatny), aplikacja wyświetla ostrzeżenie, a profile nie są zachowywane bez eksportu.
- Sieć: w zweryfikowanym kodzie nie ma wywołań `fetch`, skryptów ani zasobów zewnętrznych; obliczenia są wykonywane w przeglądarce.
- Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU); długie teksty interpretacji pozostają po rumuńsku. Tłumaczenia maszynowe fr/it/es/pt/hu/de (interfejs i zestaw) nie zostały sprawdzone przez native speakerów.

- 1.1.0: **geolokalizacja** (`navigator.geolocation`) jest używana tylko wtedy, gdy naciśniesz „Użyj mojej lokalizacji (GPS)” na karcie efemeryd i potwierdzisz na stronie. Nie ma nowych żądań sieciowych i nic nowego nie jest zapisywane w `localStorage` (karta nie ma trwałego stanu). Zestaw `fff-kit` (`core`, `label`, `bundle`, `ephem`) dodaje przycisk przejrzystości i indeks `fff.horoscop.__keys` już istniejących kluczy.
## Ostrzeżenie

Treść informacyjna, symboliczna i rozrywkowa; nie zastępuje porady medycznej, prawnej ani finansowej. Astrologia nie ma naukowego potwierdzenia: pozycje planet są obliczeniami astronomicznymi (o niskiej dokładności, wzory typu Schlyter / Meeus), ale interpretacje („odczyty”) są tradycją kulturową, a nie potwierdzonymi przepowiedniami. Ta sama uwaga pojawia się w stopce aplikacji.

## Ograniczenia (nowe funkcje)

- **Lokalne efemerydy — dokładność.** W porównaniu z fizycznym modelem odniesienia (JPL DE421/DE423) pozorne pozycje Słońca i planet różnią się o ≤ 3″ (Neptun ≤ 5″, Pluton ≤ 7″), pozycje Księżyca o ≤ 1,5″; wschód/zachód Słońca ≤ 6 s, Księżyca ≤ 25 s; fazy ≤ 30 s. W porównaniu z pyephem 4.2.1 (test w `tests/`): wschód/zachód ≤ 0,5 s, fazy ≤ 6 s, wys./azym. ≤ 0,003°. Czasy są wyświetlane zaokrąglone do minuty. **W rzeczywistości** wschód/zachód różnią się o minuty z powodu rzeczywistej refrakcji, ukształtowania terenu i wysokości (nie modelowanych), a ΔT jest niepewne o około ±1 s w 2027 roku. Wielkości gwiazdowe są orientacyjne. Nie nadaje się do nawigacji ani obserwacji astrometrycznych.
- Reszta aplikacji (interpretacje, aspekty, mapy urodzeniowe) nadal używa prostego modelu o niskiej dokładności; nowe efemerydy go nie zastępują. Domy astrologiczne nie są obliczane przy użyciu `FFF.ephem`.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokalny Chromium, sieć zablokowana; `tests/_lib.mjs` zawiera wspólne funkcje pomocnicze). Wartości odniesienia są w `tests/ref-c3a.json`: czasy wschodu/zachodu/przejścia (Słońce, Księżyc; 5 miejsc × 4 daty), 56 czasów faz i 54 pozycje wys./azym., obliczone niezależnie za pomocą **pyephem 4.2.1** (użyty tylko offline do wygenerowania liczb; nie jest częścią aplikacji). Każdy test ma swój próg zapisany w kodzie; test dostępności (axe-core, `bypassCSP`) jest uruchamiany także w otwartych oknach dialogowych/panelach, przy 1280×800 i 360×740.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; w zweryfikowanym kodzie nie potrzebuje internetu.

## Zmierzona dokładność (2026-10-27)

README dokumentuje teraz **zmierzone** błędy prostego modelu aplikacji i `FFF.ephem` względem JPL DE421 na 499 pseudolosowych datach z lat 1900–2050 (zob. punkt „Zmierzona dokładność”). Stare wartości „Dla 4 dat testowych” były tylko orientacyjne: szersza próba pokazuje Słońce do 0,9′, większość planet do ≈3′, Urana i Plutona ≈9–10′, Księżyc do ≈22′. NASA JPL Horizons nie był osiągalny ze środowiska, z którego korzystano; użyto DE421.

## Licencja

MIT — zob. plik `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Ewentualne biblioteki stron trzecich dołączone do pliku zachowują własne licencje.

Licencja: MIT (zob. plik LICENSE). Kontakt: alexio@trom.tf

To samo oświadczenie pojawia się w nagłówku HTML i w stopce aplikacji. Tekst licencji znajduje się w pliku LICENSE.

## Historia / Dziennik zmian

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.5 — 2026-10-22
- Natywne okna przeglądarki confirm()/prompt() zastąpiono własnymi oknami dialogowymi przetłumaczonymi na 8 języków (usuwanie profilu, czyszczenie wszystkich danych (dwuetapowe), ręczne kopiowanie); pole wyboru syderyczne o rozmiarze 24 px; etykieta „eyebrow” o rozmiarze 12 px.

### 1.3.4 — 2026-10-22
- Stopka: usunięto zduplikowane wiersze licencji i zastrzeżenia (po rumuńsku).

### 1.3.3 — 2026-10-22
- Poprawka tłumaczenia: opis (i nazwa) w panelu przejrzystości podążają teraz za językiem interfejsu. Aria-label rozety aspektów jest przetłumaczony, a wiersze stopki wyłącznie po angielsku w rumuńskim interfejsie są teraz po rumuńsku.

### 1.3.2 — 2026-10-22
- Poprawka tłumaczenia: status „nie zapisano żadnego profilu” aktualizuje się teraz natychmiast, gdy język zostanie zmieniony przy otwartym formularzu profilu; rumuńskie README nie zawiera już wierszy po angielsku.

### 19 października 2026 (v1.2.0)
- Nowość: „↗ Twoje niebo narodzin, w TerRa” (tylko z godziną i miejscem); ostrzeżenie dotyczące historii; miejsce zaokrąglone do ~1 km; imię nie jest wysyłane.

### 1.1.0 — 2026-10-14
- Nowość: karta „Lokalne efemerydy (FFF.ephem)” (wschód/zachód/przejście, zmierzchy, fazy Księżyca, pozycje wys./azym., kolumna Δ względem prostego modelu, GPS z dwuetapową zgodą, deklarowana dokładność); zestaw `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 sprawdzeń, w tym axe w jasnym i ciemnym motywie, przy 1280×800 i 360×740). Porównanie przed/po przy 1280×800: strona początkowa jest identyczna piksel w piksel (karta jest domyślnie zamknięta), więc zrzut ekranu się nie zmienił.

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; w stopce, w miejsce starej wzmianki „zaktualizowano 11 października 2026”).

Runda 7:
- **Udokumentowana weryfikacja numeryczna** (wzorów nie zmieniono): Słońce 13.10.1992 0h TD → 199,902° wobec 199,906° (Meeus, *Astronomical Algorithms*, przykł. 25.a, metoda dokładna, wartość ponownie potwierdzona przez pymeeus); Księżyc 12.04.1992 0h TD → 133,221° wobec 133,163° (przykł. 47.a; różnica 0,06°); GMST 10.04.1987 0h UT zgadza się z przykładem 12.a Meeusa (197,6932°); równonoc 20.03.2026, 14:46 UTC → długość Słońca 0,004°. Ascendent porównano na 60 losowych kombinacjach (lata 1900–2099, szerokości ±70°, dowolna długość) z niezależną metodą numeryczną — maksymalna różnica poniżej 0,03°. Podsumowanie znajduje się w sekcji „Jak to jest obliczane”. Chwile są traktowane jako UTC (bez ΔT ≈ 1 minuta).
- Hash CSP przeliczony ponownie; axe-core = 0 naruszeń przy 1280 i 360 px.

Runda 6:
- Nowość: „Oblicz niebo dla daty” (1900–2100) i wybór motywu (automatyczny / ciemny / jasny, z jasną paletą i obsługą `prefers-color-scheme`). Teksty „dziś” dostosowują się, gdy wybrana jest inna data. Hash CSP przeliczony ponownie; zrzut ekranu odświeżony.
- Synastria: dopóki nie wybrano żadnego profilu, karta wyświetla teraz „Wybierz profil z listy, aby zobaczyć zgodność.”, zamiast pozostawać pusta.
- Dostępność: zawartość strony znajduje się teraz w `<main>` (wcześniej istniał on tylko wtedy, gdy mapa była widoczna); dwie przewijane listy powrotów słonecznych mają odrębne etykiety; axe-core = 0 naruszeń, z profilem i bez niego, przy 1280 i 360 px.
- Polityka CSP wiąże teraz skrypt za pomocą hasha (wcześniej `'unsafe-inline'`).
- Obliczenia astronomiczne są dynamiczne (bieżąca data); wzorów nie zmieniono.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Horoscop · fără frontiere to osobista efemeryda w jednym pliku w języku rumuńskim: oblicza pozycje planet w przeglądarce, porównuje dzisiejsze niebo z mapą urodzeniową i pokazuje codzienne interpretacje, aspekty, powroty słoneczne, synastrię, trójwymiarowy orrery urodzeniowy, muzykę z tonów planet oraz portret WebM do pobrania. Profile znajdują się w localStorage z eksportem/importem JSON. W kodzie nie znaleziono żądań sieciowych. Licencja: MIT (zob. plik LICENSE) (kontakt: alexio@trom.tf).

## Audyt

Audyt: 2026-10-10 (runda 2, 2026-10-11: slogan „porównane dokładnie” / „rzeczywiste pozycje” przeformułowano dla spójności z sekcją o metodologii — niska dokładność, znak może różnić się o dzień na granicach) — zweryfikowano: 0 błędów JS, brak żądań sieciowych (CSP `default-src 'none'; connect-src 'none'`), nazwa profilu nie powoduje XSS (testowano ze znacznikami w nazwie i miejscu). Poprawiono kontrast stopki, przewijaną listę powrotów słonecznych (teraz dostępną z klawiatury) i dodano powyższe ostrzeżenie.

Runda 3 (2026-10-11): wyraźne oświadczenie o licencji, które nie było zadeklarowane (nagłówek, stopka, README), oraz widoczna uwaga astrologiczna pod tytułem, w RO i EN.
