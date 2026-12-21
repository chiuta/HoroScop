# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** raslı · **Oflayn:** tam (şebeke talapları yoq)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Şahsiy efemerida, yerli olaraq yaqınlaştırılğan sayyare mevkilerinden (aşağı aniqlıqlı Kepler formulaları) hesaplanğan: bugünki köklük, doğuvıñız anındaki köklük ile qıyaslanğan.

**Canlı:** https://chiuta.github.io/HoroScop/

![Screenshot](screenshot.en.png)

## Bu nedir

Horoscop – Küneşniñ, Ayñıñ ve sekiz sayyarenıñ mevkilerini brauzerde hesaplağan (Kepler orbital elementleri, Schlyter / Meeus türündeki aşağı aniqlıqlı formulalar), olarnı profilniñ natal haritası ile qıyaslağan ve künlik «oquv» tertipleğen bir HTML-dosyalı ilovedir. İlove metinde astrologiyanıñ simvolik olaraq qabul etilgenini ve sağlıq yaki ölüm tehlükelerini baalamağanını bildirir.

## İmkânlar

- Bir qaç profil (ihtiyariy ad, tarih, saat ve UTC± saat quşağı, ascendant içün enlem/boylamlı doğuv yeri): «Ekle», «Tüzet», «Kopiyala», «Sil».
- Künniñ oquvı bölümler boyunca: Panorama, Ruh ve munasebetler, Iş ve para, Beden ve enerji, Künniñ tavsiyesi; «Bugünki oquvnı kopiyala».
- «Bugünki köklük», «Kelecek afta» (her künniñ eñ küçlü aspekti), bugünki elementler, retrogradlar, Ayñıñ boş yolu (void of course), mümkün tutulmalar, cazimi / combust.
- Natal harita, haritanıñ qurulışı, ehemiyetli natal aspektler, aspekt rozetası, 3D natal orrery (sürüklep aylandırmaq mümkün).
- Küneş qaytışları (doğuvdan bugünge qadar ve ileriye proyeksiya), Saturn / Yupiter / Ay qaytışları.
- Eki profil arasında sadeleştirilgen uyuşuv (sinastriya).
- «Küreler musiqisi»: her natal sayyare bir ton olur («▶ Haritañıznı çal» / «■ Toqtat»).
- «Kosmik portret»: yerli olaraq yaratılğan, taqriben 6 saniyelik video, `portret-cosmic.webm` olaraq indirilir.
- Sideral zodiak imkânı (Lahiri, yaqınlaştırılğan).
- «Tarih içün köklükni hesapla»: başqa bir tarih saylaysıñız (1900–2100, yerli saat 12:00) ve cümle bölümler (köklük, aspektler, afta, oquv, kopiyalamaq) o kün içün hesaplanır; «Bugün» qaytarır. Saylanğan tarih seanslar arasında saqlanmay.
- Tema: avtomatik (sistema tercihine köre), qaranğı yaki yaruq; saylav yerli olaraq saqlanır.
- «Bu qadar hesaplana» bölümi, taxmin etilgen aniqlıq ve çeklerle (astrolojik evler hesaplanmay, yalıñız ascendant).

## Yañı imkânlar (1.1.0)

Sayfanıñ tübündeki yıyılıp açılğan **«Yerli efemeridler (FFF.ephem)»** kartı, yerli olaraq (şebekesiz), bir yer içün ve ilovede saylanğan tarih içün («Tarih içün köklükni hesapla»; ögbaşta bugün) hesaplay:

- **Küneş:** doğuv, meridian keçüvi (eñ yuqarı yüksekligi ile), batuv, künniñ uzunlığı ve medeniy, deñiz ve astronomik alacaqaranğılıqlar.
- **Ay:** faza, yaruqlanuv, yaş, mesafe, doğuv/batuv ve soñraki dört faza (yañı ay, birinci çeyrek, tolğan ay, soñki çeyrek).
- Küneş, Ay ve sekiz sayyare (+ Plutonnı) içün **mevkiler**: burç ile ekliptik boylam, yüksekilik/azimut (refraksiya ile), doğuv/batuv, yıldız büyüklügi, elongatsiya.
- **«Δ» sütunı**: ilovenıñ sade modelindeki (Kepler elementleri, oquvlarnı besleyen) boylam ile `FFF.ephem` boylamı arasındaki fark, yay daqiqalarında. 4 sına tarihinde farqlar şöyle edi: Küneş ≤ 0,5′, sayyareler ≤ 8′ (eñ büyügi: Pluton, Uran), Ay taqriben 20′ qadar. Sanlar sade modelniñ ne qadar yañılışabilecegini köstere; oquvlar ve aspektler **deñiştirilmedi**.
- **Ölçülgen aniqlıq** (2026-10-27): 1900–2050 yıllarındaki 499 yalançı tesadüfiy tarihte (sabit seed), tarih içün körünür ekliptik boylamnıñ JPL DE421 ile (`jplephem` + `de421`; yaruq keçüv vaqıtı, aberratsiya, IAU 2006/2000A pretsessiya-nutatsiya) mutlaq hatası, yay daqiqalarında, ortaça / azamiy. **Sade model** (oquvlarnı besleyen): Küneş 0,22 / 0,88; Ay 8,5 / 22,3; Merkuriy 0,44 / 1,8; Venera 0,44 / 2,6; Mars 0,56 / 3,1; Yupiter 0,49 / 1,8; Saturn 0,78 / 3,1; Uran 3,5 / 9,3; Neptun 0,50 / 1,7; Pluton 6,1 / 9,6. **`FFF.ephem`**: Küneş ve sekiz sayyare içün eñ çoq 0,04′ (≈2,3″); Ay içün 2025 yılına qadar ortaça ≲ 0,3″ ve 2025–2050 yıllarında 0,17′ (≈10″) qadar, kelecek tarihler içün ΔT ekstrapolyatsiyasınıñ başqalığına uyğun bir fark (ayrıca tekşerilmedi). DE421 qullanıldı, NASA JPL Horizons deñil (qullanılğan muhitten erişilmedi). İlove astrolojik evlerni hesaplamay (yalıñız ascendant, öz formulası ile, `FFF.ephem` ile deñil). **Ascendant, ölçülgen**: tarih ve yer 600 birleşimi boyunca (1900–2050, enlem −65…65°, sabit seed), müstaqil bir referansqa (körünür yıldız vaqıtı ve aqiqiy obliqlik ERFA'dan, IAU 2006/2000A, ve sayılar ile çezilgen geometrik tarif) qarşı: ortaça 0,20′, 95-nci persentil 0,40′, azamiy 1,92′ (≈0,03°; 45° enlemden aşağı azamiy 0,49′, 45–60° arasında 0,94′, 60–65° arasında 1,92′); qalğan hata nutatsiya mertebesinde (formula ortaça yıldız vaqıtını ve ortaça obliqlikni qullana).
- Yer: enlem/boylam, ilovenıñ şeer listesinden bir ad, faal profil (doğuv yeri) yaki **eki adımlı razılıq ile GPS** (sayfada tasdıq, soñra bir talap; saqlanmay). Saat quşağı brauzernikı ile toldurıla ve tüzetilip olur (IANA adı).
- Beyan etilgen aniqlıq kartta («Aniqlıq» bölümi) ve aşağıda körüne.

Kart yalıñız romen tilindedir (tefsir metinleri tercime etilmegen; ilovenıñ qalğanı 8 tilde mevcut) ve basqanda gizlene.

## Qullanıcı rehberi

1. «İlk profilinizni ekleñiz» (yaki «Ekle») basıñız.
2. Doğuv tarihini toldurıñız; ihtiyariy olaraq adnı, saatnı, UTC± saat quşağını (Romaniya: qışta +2, yazda +3) ve yerniñ enlem/boylamını. Saatsız ascendant hesaplanamaz.
3. «Profilni saqla» (yaki «Vazgeç») basıñız.
4. Künniñ bölümlerini oquñız; «↻ Şimdi yañart» köklükni qaytadan hesaplay.
5. İstesañız, sideral zodiak saylavını işaretleñiz; «Tarih içün köklükni hesapla» ile başqa künniñ köklügini körebilesiñiz; «Tema» ile körünişni saylaysıñız.
6. Musiqi içün «▶ Haritañıznı çal» basıñız; video içün «🎬 Portretni yarat», soñra dosyanı indiriñiz.
7. «Profillerni eksport et» profillerni dosyağa saqlay; «Profillerni import et» olarnı qaytadan yükley; «Cümlesini sil» olarnı çetleştire. Escape tuşı profil formasını yapa (başqa profiller bar ise).

## Mahremiyet ve şebeke

- Yerli: profiller `localStorage`'de saqlanır (`horoscopFF_profiles_v1`, faal profil `horoscopFF_active_v1`, sideral saylav `horoscopFF_sidereal_v1`, tema `horoscopFF_theme_v1`). Saqlama mümkün olmasa (hususiy rejim), ilove ihtar köstere ve profiller eksportsız saqlanmay.
- Şebeke: tekşerilgen kodda `fetch` çağırışları, skriptler yaki haricî resurslar yoq; hesaplar brauzerde yapılır.
- Arayüzde 8 til bar (RO, EN, FR, IT, ES, PT, DE, HU); uzun tefsir metinleri romen tilinde qala. fr/it/es/pt/hu/de maşina tercimeleri (arayüz ve kit) ana til sahipleri tarafından tekşerilmegen.

- 1.1.0: **geolokatsiya** (`navigator.geolocation`) yalıñız efemerid kartında «Yerimni qullan (GPS)» basqan ve sayfada tasdıqlağan halda qullanıla. Yañı şebeke talapları yoq ve `localStorage`'de yañı bir şey saqlanmay (kartnıñ daimiy vaziyeti yoq). `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`) şeffaflıq tuğmesini ve evelden bar açarlarnıñ `fff.horoscop.__keys` indeksini qoşa.
## İhtar

Maalümat, simvolik ve eglence mahiyetli mazmun; tıbbiy, qanuniy yaki maliy tavsiyeni deñiştirmey. Astrologiyanıñ ilmiy tasdığı yoq: sayyare mevkileri astronomik hesaplardır (aşağı aniqlıqlı, Schlyter / Meeus türündeki formulalar), amma tefsirler («oquvlar») medeniy an'anedir, tasdıqlanğan tahminler deñil. Aynı qayd ilovenıñ alt qısmında da bar.

## Çekler (yañı imkânlar)

- **Yerli efemeridler — aniqlıq.** Fizik referans modelge (JPL DE421/DE423) qarşı, Küneş ve sayyarelerniñ körünür mevkileri ≤ 3″ ile fark ete (Neptun ≤ 5″, Pluton ≤ 7″), Aynıñ ≤ 1,5″ ile; Küneşniñ doğuvı/batuvı ≤ 6 s, Aynıñ ≤ 25 s; fazalar ≤ 30 s. pyephem 4.2.1'ge qarşı (`tests/`'teki sına): doğuv/batuv ≤ 0,5 s, fazalar ≤ 6 s, alt/az ≤ 0,003°. Vaqıtlar daqiqağa qadar yuvarlaqlanıp köstere. **Aqiqatta** doğuv/batuv aqiqiy refraksiya, relyef ve yüksekilik sebebinden daqiqalar ile fark ete (modellenmegen), ve ΔT 2027'de taqriben ±1 s belgisizdir. Yıldız büyüklükleri işaretlidir. Navigatsiya yaki astrometrik közetüvler içün yaramay.
- İlovenıñ qalğanı (oquvlar, aspektler, natal haritalar) hâlâ sade aşağı aniqlıqlı modelni qullana; yañı efemeridler onı deñiştirmey. Astrolojik evler `FFF.ephem` ile hesaplanmay.

## Sınamalar

`node tests/fff-r8.test.mjs` (`/opt/node-tools`'tan Playwright, yerli Chromium, şebeke bloklanğan; `tests/_lib.mjs`'de umumiy yardımcılar bar). Referans qıymetler `tests/ref-c3a.json`'dadır: doğuv/batuv/keçüv vaqıtları (Küneş, Ay; 5 yer × 4 tarih), 56 faza vaqtı ve 54 alt/az mevki, **pyephem 4.2.1** ile müstaqil olaraq hesaplanğan (yalıñız sanlarnı yaratmaq içün oflayn qullanıldı; ilovenıñ parçası deñil). Her sınavnıñ eşigi kodda yazılğan; qullanışlılıq sınavı (axe-core, `bypassCSP`) açıq dialoglarda/panellerde de, 1280×800 ve 360×740'ta da işley.

## Yerli / oflayn qullanuv

`index.html` dosyasını indiriñiz ve brauzerde açıñız; tekşerilgen kodda internetke ihtiyaç yoq.

## Ölçülgen aniqlıq (2026-10-27)

README şimdi ilovenıñ sade modeliniñ ve `FFF.ephem`'niñ JPL DE421'ge qarşı, 1900–2050 yıllarındaki 499 yalançı tesadüfiy tarihte **ölçülgen** hatalarını belgeley («Ölçülgen aniqlıq» maddesine baqıñız). Eski «4 sına tarihinde» sanları yalıñız işaretli edi: keñ nümüne Küneşniñ 0,9′ qadar, çoq sayyarelerniñ ≈3′ qadar, Uran ve Plutonnıñ ≈9–10′, Aynıñ ≈22′ qadar fark etkenini köstere. NASA JPL Horizons qullanılğan muhitten erişilmedi; DE421 qullanıldı.

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyağa kirgizilgen üçünci taraf kitaphaneleri öz lisenziyalarını saqlay.

Lisenziya: MIT (LICENSE dosyasına baqıñız). Alâqa: alexio@trom.tf

Aynı beyanat HTML başlığında ve ilovenıñ alt qısmında da bar. Lisenziya metni LICENSE dosyasındadır.

## Tarih / Deñişiklikler jurnalı

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: sezgi hedefleri ve eñ küçük metin ölçüsi.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: 600 000 iterasiyalı PBKDF2, clickjacking'ge qarşı qorçalav.

### 1.3.5 — 2026-10-22
- Brauzerniñ yerli confirm()/prompt() qutuları 8 tilge tercime etilgen öz dialoglar ile deñiştirildi (profilni silüv, cümle malümatnı temizlev (eki adım), qolnen kopiyalav); 24 px sideral checkbox; 12 px «eyebrow» yaftası.

### 1.3.4 — 2026-10-22
- Alt qısım: eki ketke çıqqan lisenziya ve ihtar satırları çetleştirildi (romenece).

### 1.3.3 — 2026-10-22
- Tercime tüzetmesi: şeffaflıq panelindeki tasvir (ve ad) şimdi arayüz tilini taqip ete. Aspekt rozetasınıñ aria-label'i tercime etildi, ve romen arayüzündeki yalıñız inglizce alt qısım satırları şimdi romenece.

### 1.3.2 — 2026-10-22
- Tercime tüzetmesi: profil forması açıq iken til deñiştirilgende «saqlanğan profil yoq» vaziyeti şimdi derhal yañarıla; romen README'sinde artıq inglizce satırlar yoq.

### 19 Oktyabr 2026 (v1.2.0)
- Yañı: «↗ Doğuv köklügiñiz, TerRa'da» (yalıñız saat ve yer ile); tarih ihtarı; yer ~1 km'ge qadar yuvarlaqlanğan; ad yibermey.

### 1.1.0 — 2026-10-14
- Yañı: «Yerli efemeridler (FFF.ephem)» kartı (doğuv/batuv/keçüv, alacaqaranğılıqlar, Ay fazaları, alt/az mevkiler, sade modelge qarşı Δ sütunı, eki adımlı razılıq ile GPS, beyan etilgen aniqlıq); `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (47 tekşerüv, açıq ve qaranğı temalarda axe ile, 1280×800 ve 360×740'ta). 1280×800'de evel/soñ qıyaslav: ilk sayfa piksel-piksel aynıdır (kart ögbaşta yapıq), şunıñ içün ekran körüntüsi deñişmedi.

- 1.0.0 — 2026-10-12: sürüm ve soñki yañartma tarihi ilovede köstere (ilk nomerli sürüm; alt qısımda, eski «11 Oktyabr 2026'da yañartıldı» qaydı yerine).

7-nci raund:
- **Belgelenip sayısal tekşerüv** (formulalar deñiştirilmedi): Küneş 13.10.1992 0h TD → 199,902° ve 199,906° (Meeus, *Astronomical Algorithms*, 25.a misali, aniq usul, qıymet pymeeus ile tekrar tasdıqlandı); Ay 12.04.1992 0h TD → 133,221° ve 133,163° (47.a misali; fark 0,06°); GMST 10.04.1987 0h UT Meeus 12.a misali ile (197,6932°) toğra kele; 20.03.2026 tarihli ekinoks, 14:46 UTC → Küneş boylamı 0,004°. Ascendant 60 tesadüfiy birleşimde (1900–2099 yılları, enlemler ±70°, her boylam) müstaqil sayı usulı ile qıyaslandı — azamiy fark 0,03°'den aşağı. Hulâsa «Bu qadar hesaplana» bölümünde körüne. Anlar UTC olaraq qabul etile (ΔT ≈ 1 daqiqasız).
- CSP hash qaytadan hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlâl.

6-ncı raund:
- Yañı: «Tarih içün köklükni hesapla» (1900–2100) ve tema saylavı (avtomatik / qaranğı / yaruq, yaruq palitra ve `prefers-color-scheme` destegi ile). «Bugün» metinleri başqa tarih saylanğanda uyğunlaşa. CSP hash qaytadan hesaplandı; ekran körüntüsi yañartıldı.
- Sinastriya: profil saylanmağan ekende, kart şimdi boş qalmaq yerine «Uyuşuvnı körmek içün listeden profil saylañız.» köstere.
- Qullanışlılıq: sayfa mazmunı şimdi `<main>`'de (evelki vaqıtta yalıñız harita körünür ekende bar edi); Küneş qaytışlarınıñ eki qaydırmalı listesi ayrı yaftalarğa saip; axe-core = profil ile ve profilsiz, 1280 ve 360 px'te 0 ihlâl.
- CSP siyasetı şimdi skriptni hash ile bağlay (evelden `'unsafe-inline'`).
- Astronomik hesaplar dinamikdir (şimdiki tarih); formulalar deñiştirilmedi.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alâqa: alexio@trom.tf

## Hulâsa

Horoscop · fără frontiere – romen tilindeki, bir dosyalı şahsiy efemeridadır: sayyare mevkilerini brauzerde hesaplay, bugünki köklükni natal harita ile qıyaslay ve künlik oquvlarnı, aspektlerni, Küneş qaytışlarını, sinastriyanı, 3D natal orreryni, sayyare tonlarından musiqini ve indirilgen WebM portretni köstere. Profiller JSON eksport/importı ile localStorage'de yaşay. Kodda şebeke talapları tapılmadı. Lisenziya: MIT (LICENSE dosyasına baqıñız) (alâqa: alexio@trom.tf).

## Denetleme

Denetleme: 2026-10-10 (2-nci raund, 2026-10-11: «tamamen aniq qıyaslanğan» / «aqiqiy mevkiler» şiarı metodologiya bölümi ile uyuşmaq içün başqadan yazıldı — aşağı aniqlıq, burç sıñırlarında bir künge fark etebile) — tekşerildi: 0 JS hatası, şebeke talapları yoq (CSP `default-src 'none'; connect-src 'none'`), profil adı XSS doğurmay (adda ve yerde markup ile sınaldı). Alt qısım qontrastı, Küneş qaytışlarınıñ qaydırmalı listesi (şimdi klaviatura ile erişilir) tüzetildi ve yuqarıdaki ihtar ilâve etildi.

3-nci raund (2026-10-11): evelden beyan etilmegen açıq lisenziya beyanatı (başlıq, alt qısım, README) ve başlıq astında RO ve EN'de körünür astrolojik ihtar qaydı.
