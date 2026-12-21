# Horoscop · fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gezegenlerin yaklaşık konumlarından (düşük duyarlıklı Kepler formülleri) yerel olarak hesaplanan kişisel bir efemeris: bugünün gökyüzü, doğum anınızdaki gökyüzüyle karşılaştırılır.

**Canlı:** https://chiuta.github.io/HoroScop/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Horoscop, Güneş'in, Ay'ın ve sekiz gezegenin konumlarını tarayıcıda hesaplayan (Kepler yörünge elemanları, Schlyter / Meeus türü düşük duyarlıklı formüller), bunları bir profilin doğum haritasıyla karşılaştıran ve günlük bir "yorum" oluşturan tek HTML dosyalı bir uygulamadır. Uygulama metinde, astrolojinin sembolik olarak ele alındığını ve sağlık ya da ölüm risklerini tahmin etmediğini belirtir.

## Özellikler

- Birden çok profil (isteğe bağlı ad, tarih, saat ve UTC± saat dilimi, yükselen için enlem/boylamlı doğum yeri): "Ekle", "Düzenle", "Çoğalt", "Sil".
- Günün yorumu bölümlere ayrılmıştır: Panorama, Ruh ve ilişkiler, İş ve para, Beden ve enerji, Günün öğüdü; "Bugünün yorumunu kopyala".
- "Bugünün gökyüzü", "Önümüzdeki hafta" (her gün için en güçlü açı), bugünün elementleri, retrolar, rotasız Ay, olası tutulmalar, cazimi / yanık.
- Doğum haritası, haritanın yapısı, önemli doğum açıları, açı rozeti, 3B doğum orrery'si (sürükleyerek döndürülür).
- Güneş dönüşleri (doğumdan bugüne ve ileriye dönük bir projeksiyon), Satürn / Jüpiter / Ay dönüşleri.
- İki profil arasında basitleştirilmiş uyumluluk (sinastri).
- "Kürelerin müziği": her doğum gezegeni bir sese dönüşür ("▶ Haritanı çal" / "■ Durdur").
- "Kozmik portre": yerel olarak üretilen yaklaşık 6 saniyelik bir video, `portret-cosmic.webm` olarak indirilebilir.
- Sidereal (yıldız) zodyak seçeneği (Lahiri, yaklaşık).
- "Gökyüzünü tarih için hesapla": başka bir tarih seçersiniz (1900–2100, yerel saatle 12:00) ve tüm bölümler (gökyüzü, açılar, hafta, yorum, kopyalama) o gün için hesaplanır; "Bugün" geri döndürür. Seçilen tarih oturumlar arasında saklanmaz.
- Tema: otomatik (sistem tercihine göre), koyu veya açık; seçim yerel olarak saklanır.
- Tahmini doğruluğu ve sınırları içeren bir "Bu nasıl hesaplanıyor" bölümü (astrolojik evler hesaplanmaz, yalnızca yükselen).

## Yeni özellikler (1.1.0)

Sayfanın altındaki açılır kapanır **"Yerel efemerisler (FFF.ephem)"** kartı, bir yer ve uygulamada seçilen tarih için ("Gökyüzünü tarih için hesapla"; varsayılan olarak bugün) yerel olarak (ağsız) hesaplar:

- **Güneş:** doğuş, meridyen geçişi (azami yükseklikle), batış, gün uzunluğu ve sivil, deniz ve astronomik alacakaranlıklar.
- **Ay:** evre, aydınlanma, yaş, uzaklık, doğuş/batış ve sonraki dört evre (yeni ay, ilk dördün, dolunay, son dördün).
- Güneş'in, Ay'ın ve sekiz gezegenin (+ Plüton) **konumları**: burçlu ekliptik boylam, yükseklik/azimut (kırılmalı), doğuş/batış, parlaklık, elongasyon.
- **"Δ" sütunu**: uygulamanın basit modelindeki (yorumları besleyen Kepler elemanları) boylam ile `FFF.ephem` boylamı arasındaki fark, yay dakikası cinsinden. 4 test tarihinde farklar şöyleydi: Güneş ≤ 0,5′, gezegenler ≤ 8′ (en büyük: Plüton, Uranüs), Ay ≈ 20′'ye kadar. Rakamlar basit modelin ne kadar yanılabileceğini gösterir; yorumlar ve açılar **değiştirilmedi**.
- **Ölçülen doğruluk** (2026-10-27): 1900–2050 arasında 499 sahte rastgele tarihte (sabit tohum), tarihe göre görünür ekliptik boylamın JPL DE421'e (`jplephem` + `de421`; ışık gecikmesi, aberasyon, IAU 2006/2000A presesyon-nutasyon) göre mutlak hatası, yay dakikası cinsinden, ortalama / azami. **Basit model** (yorumları besleyen): Güneş 0,22 / 0,88; Ay 8,5 / 22,3; Merkür 0,44 / 1,8; Venüs 0,44 / 2,6; Mars 0,56 / 3,1; Jüpiter 0,49 / 1,8; Satürn 0,78 / 3,1; Uranüs 3,5 / 9,3; Neptün 0,50 / 1,7; Plüton 6,1 / 9,6. **`FFF.ephem`**: Güneş ve sekiz gezegen için en çok 0,04′ (≈2,3″); Ay için 2025'e kadar ortalama ≲ 0,3″ ve 2025–2050 arasında 0,17′'ye (≈10″) kadar; gelecek tarihler için farklı bir ΔT ekstrapolasyonuyla uyumlu bir fark (ayrıca doğrulanmadı). DE421 kullanıldı, NASA JPL Horizons değil (kullanılan ortamdan erişilemedi). Uygulama astrolojik evleri hesaplamaz (yalnızca yükseleni, `FFF.ephem` ile değil kendi formülüyle). **Yükselen, ölçülmüş:** tarih ve yerin 600 birleşiminde (1900–2050, enlem −65…65°, sabit tohum) bağımsız bir referansa (ERFA'dan görünür yıldız zamanı ve gerçek eğiklik, IAU 2006/2000A, ayrıca sayısal olarak çözülen geometrik tanım) karşı: ortalama 0,20′, 95. yüzdelik 0,40′, azami 1,92′ (≈0,03°; 45° enlemin altında azami 0,49′, 45–60°'de 0,94′, 60–65°'de 1,92′); kalıntı nutasyon mertebesindedir (formül ortalama yıldız zamanını ve ortalama eğikliği kullanır).
- Yer: enlem/boylam, uygulamanın şehir listesinden bir ad, etkin profil (doğum yeri) veya **iki adımlı onaylı GPS** (sayfa içi onay, ardından tek bir istek; saklanmaz). Saat dilimi tarayıcınınkiyle doldurulur ve düzenlenebilir (IANA adı).
- Beyan edilen doğruluk kartta ("Doğruluk" bölümü) ve aşağıda görünür.

Kart yalnızca Rumancadır (yorum metinleri çevrilmemiştir; uygulamanın geri kalanı 8 dilde kullanılabilir) ve yazdırırken gizlenir.

## Kullanım kılavuzu

1. "İlk profilini ekle" (veya "Ekle") düğmesine basın.
2. Doğum tarihini doldurun; isteğe bağlı olarak adı, saati, UTC± saat dilimini (Romanya: kışın +2, yazın +3) ve yerin enlem/boylamını girin. Saat olmadan yükselen hesaplanamaz.
3. "Profili kaydet" (veya "İptal") düğmesine basın.
4. Günün bölümlerini okuyun; "↻ Şimdi güncelle" gökyüzünü yeniden hesaplar.
5. İsterseniz sidereal zodyak seçeneğini işaretleyin; "Gökyüzünü tarih için hesapla" ile başka bir günün gökyüzünü görebilirsiniz; "Tema" ile görünümü seçersiniz.
6. Müzik için "▶ Haritanı çal" düğmesine basın; video için "🎬 Portreyi üret", ardından dosyayı indirin.
7. "Profilleri dışa aktar" profilleri bir dosyaya kaydeder; "Profilleri içe aktar" onları yeniden yükler; "Tümünü sil" onları kaldırır. Escape tuşu profil formunu kapatır (başka profiller varsa).

## Gizlilik ve ağ

- Yerel: profiller `localStorage` içinde saklanır (`horoscopFF_profiles_v1`, etkin profil `horoscopFF_active_v1`, sidereal seçeneği `horoscopFF_sidereal_v1`, tema `horoscopFF_theme_v1`). Depolama kullanılamıyorsa (gizli mod), uygulama bir uyarı gösterir ve profiller dışa aktarılmadan saklanmaz.
- Ağ: doğrulanan kodda `fetch` çağrısı, betik veya harici kaynak yoktur; hesaplamalar tarayıcıda yapılır.
- Arayüz 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU); uzun yorum metinleri Rumanca kalır. fr/it/es/pt/hu/de makine çevirileri (arayüz ve kit) anadili konuşanlarca denetlenmemiştir.

- 1.1.0: **konum belirleme** (`navigator.geolocation`) yalnızca efemeris kartında "Konumumu kullan (GPS)" düğmesine basar ve sayfada onaylarsanız kullanılır. Yeni ağ isteği yoktur ve `localStorage` içinde yeni bir şey saklanmaz (kartın kalıcı bir durumu yoktur). `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`) şeffaflık düğmesini ve zaten var olan anahtarların `fff.horoscop.__keys` dizinini ekler.
## Uyarı

Bilgilendirici, sembolik ve eğlence amaçlı içerik; tıbbi, hukuki veya mali tavsiyenin yerini tutmaz. Astrolojinin bilimsel bir doğrulaması yoktur: gezegen konumları astronomik hesaplamalardır (düşük duyarlıklı, Schlyter / Meeus türü formüller), ancak yorumlar ("okumalar") kültürel bir gelenektir, doğrulanmış tahminler değildir. Aynı not uygulamanın alt bilgisinde de yer alır.

## Sınırlar (yeni özellikler)

- **Yerel efemerisler — doğruluk.** Başvuru fiziksel modeline (JPL DE421/DE423) göre Güneş ve gezegenlerin görünür konumları ≤ 3″ (Neptün ≤ 5″, Plüton ≤ 7″), Ay'ınkiler ≤ 1,5″ farklıdır; Güneş'in doğuş/batışı ≤ 6 sn, Ay'ınki ≤ 25 sn; evreler ≤ 30 sn. pyephem 4.2.1'e göre (`tests/` içindeki test): doğuş/batış ≤ 0,5 sn, evreler ≤ 6 sn, alt/az ≤ 0,003°. Saatler dakikaya yuvarlanarak gösterilir. **Gerçekte** doğuş/batış, gerçek kırılma, rölyef ve yükseklik yüzünden (modellenmemiştir) dakikalar kadar farklıdır ve ΔT 2027'de yaklaşık ±1 sn belirsizdir. Parlaklıklar yaklaşıktır. Seyrüsefer veya astrometrik gözlemler için uygun değildir.
- Uygulamanın geri kalanı (yorumlar, açılar, doğum haritaları) hâlâ basit düşük duyarlıklı modeli kullanır; yeni efemerisler onun yerini almaz. Astrolojik evler `FFF.ephem` ile hesaplanmaz.

## Testler

`node tests/fff-r8.test.mjs` (`/opt/node-tools` içindeki Playwright, yerel Chromium, ağ engelli; `tests/_lib.mjs` ortak yardımcıları içerir). Başvuru değerleri `tests/ref-c3a.json` içindedir: doğuş/batış/geçiş saatleri (Güneş, Ay; 5 yer × 4 tarih), 56 evre zamanı ve 54 alt/az konumu, **pyephem 4.2.1** ile bağımsız olarak hesaplanmıştır (yalnızca sayıları üretmek için çevrimdışı kullanıldı; uygulamanın parçası değildir). Her testin eşiği kodda yazılıdır; erişilebilirlik testi (axe-core, `bypassCSP`) açık diyalog/panellerde de, 1280×800 ve 360×740'ta çalışır.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirip bir tarayıcıda açın; doğrulanan kodda internete ihtiyaç duymaz.

## Ölçülen doğruluk (2026-10-27)

README artık uygulamanın basit modelinin ve `FFF.ephem`'in 1900–2050 arasında 499 sahte rastgele tarihte JPL DE421'e göre **ölçülen** hatalarını belgeler ("Ölçülen doğruluk" maddesine bakın). Eski "4 test tarihinde" rakamları yalnızca gösterge niteliğindeydi: daha geniş örnek Güneş için 0,9′'ye kadar, çoğu gezegen için ≈3′'ye kadar, Uranüs ve Plüton için ≈9–10′, Ay için ≈22′'ye kadar hata gösterir. NASA JPL Horizons kullanılan ortamdan erişilemedi; DE421 kullanıldı.

## Lisans

MIT — `LICENSE` dosyasına bakın. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyaya dahil edilen üçüncü taraf kütüphaneler kendi lisanslarını korur.

Lisans: MIT (LICENSE dosyasına bakın). İletişim: alexio@trom.tf

Aynı beyan HTML başlığında ve uygulamanın alt bilgisinde yer alır. Lisans metni LICENSE dosyasındadır.

## Geçmiş / Değişiklik günlüğü

### 1.3.7 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.3.6 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gaspına (clickjacking) karşı koruma.

### 1.3.5 — 2026-10-22
- Tarayıcının yerel confirm()/prompt() kutuları, 8 dile çevrilmiş kendi diyaloglarıyla değiştirildi (profil silme, tüm verileri temizleme (iki adımlı), elle kopyalama); 24 px'lik sidereal onay kutusu; 12 px'lik "eyebrow" etiketi.

### 1.3.4 — 2026-10-22
- Alt bilgi: yinelenen lisans ve sorumluluk reddi satırları kaldırıldı (Rumanca).

### 1.3.3 — 2026-10-22
- Çeviri düzeltmesi: şeffaflık panelindeki açıklama (ve ad) artık arayüz diline uyuyor. Açı rozetinin aria-label'ı çevrildi ve Rumanca arayüzdeki yalnızca İngilizce alt bilgi satırları artık Rumanca.

### 1.3.2 — 2026-10-22
- Çeviri düzeltmesi: profil formu açıkken dil değiştirildiğinde "kayıtlı profil yok" durumu artık hemen güncelleniyor; Rumanca README artık İngilizce satır içermiyor.

### 19 Ekim 2026 (v1.2.0)
- Yeni: "↗ Doğum gökyüzünüz, TerRa'da" (yalnızca saat ve yerle); bir geçmiş uyarısı; yer ~1 km'ye yuvarlanır; ad gönderilmez.

### 1.1.0 — 2026-10-14
- Yeni: "Yerel efemerisler (FFF.ephem)" kartı (doğuş/batış/geçiş, alacakaranlıklar, Ay evreleri, alt/az konumları, basit modele göre Δ sütunu, iki adımlı onaylı GPS, beyan edilen doğruluk); `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (açık ve koyu temada axe dahil 47 denetim, 1280×800 ve 360×740'ta). 1280×800'de önce/sonra karşılaştırması: başlangıç sayfası piksel piksel aynıdır (kart varsayılan olarak kapalıdır), bu yüzden ekran görüntüsü değişmedi.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (numaralandırılmış ilk sürüm; alt bilgide, eski "11 Ekim 2026'da güncellendi" ibaresinin yerine).

7. tur:
- **Belgelenmiş sayısal doğrulama** (formüller değiştirilmedi): 13.10.1992 0h TD'de Güneş → 199,902° karşısında 199,906° (Meeus, *Astronomical Algorithms*, örn. 25.a, kesin yöntem, değer pymeeus ile yeniden doğrulandı); 12.04.1992 0h TD'de Ay → 133,221° karşısında 133,163° (örn. 47.a; fark 0,06°); 10.04.1987 0h UT'de GMST, Meeus'un 12.a örneğiyle uyuşur (197,6932°); 20.03.2026, 14:46 UTC ekinoksu → güneş boylamı 0,004°. Yükselen, bağımsız bir sayısal yöntemle 60 rastgele birleşimde (1900–2099 yılları, ±70° enlemler, herhangi bir boylam) karşılaştırıldı — azami fark 0,03°'nin altında. Özet "Bu nasıl hesaplanıyor" bölümünde yer alır. Anlar UTC olarak ele alınır (ΔT ≈ 1 dakika olmadan).
- CSP özeti yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.

6. tur:
- Yeni: "Gökyüzünü tarih için hesapla" (1900–2100) ve tema seçimi (otomatik / koyu / açık, açık bir palet ve `prefers-color-scheme` desteğiyle). "Bugün" metinleri başka bir tarih seçildiğinde uyum sağlar. CSP özeti yeniden hesaplandı; ekran görüntüsü yenilendi.
- Sinastri: hiçbir profil seçilmediği sürece kart artık boş kalmak yerine "Uyumluluğu görmek için listeden bir profil seçin." gösterir.
- Erişilebilirlik: sayfa içeriği artık bir `<main>` içindedir (önceden yalnızca harita görünürken vardı); iki kaydırılabilir güneş dönüşü listesi ayrı etiketlere sahiptir; axe-core = profilli ve profilsiz, 1280 ve 360 px'te 0 ihlal.
- CSP politikası artık betiği özetle (hash) bağlar (önceden `'unsafe-inline'`).
- Astronomik hesaplamalar dinamiktir (geçerli tarih); formüller değiştirilmedi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Horoscop · fără frontiere, tek dosyalı, Rumanca bir kişisel efemeristir: gezegen konumlarını tarayıcıda hesaplar, bugünün gökyüzünü bir doğum haritasıyla karşılaştırır ve günlük yorumları, açıları, güneş dönüşlerini, sinastriyi, 3B bir doğum orrery'sini, gezegen sesli müziği ve indirilebilir bir WebM portresini gösterir. Profiller JSON dışa/içe aktarmayla localStorage içinde yaşar. Kodda ağ isteği bulunmadı. Lisans: MIT (LICENSE dosyasına bakın) (iletişim: alexio@trom.tf).

## Denetim

Denetim: 2026-10-10 (2. tur, 2026-10-11: "tam olarak karşılaştırıldı" / "gerçek konumlar" sloganı yöntem bölümüyle tutarlılık için yeniden ifade edildi — düşük duyarlık, burç sınırlarında bir gün farklı olabilir) — doğrulandı: 0 JS hatası, ağ isteği yok (CSP `default-src 'none'; connect-src 'none'`), profil adı XSS üretmiyor (addaki ve yerdeki biçimlendirmeyle test edildi). Alt bilgi kontrastı, güneş dönüşlerinin kaydırılabilir listesi (artık klavyeyle erişilebilir) düzeltildi ve yukarıdaki uyarı eklendi.

3. tur (2026-10-11): daha önce beyan edilmemiş açık bir lisans beyanı (başlık, alt bilgi, README) ve başlığın altında, RO ve EN olarak görünür bir astrolojik uyarı notu.
