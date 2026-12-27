# Jurnal de modificări — HoroScop

## 2.2.2 — 2026-12-27

- Repară: randarea cu mare trigon pe Nodul Nord; coordonatele la editarea profilului
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.2.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.2.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.1.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.1.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.1.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.1.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.1.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.0.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.0.2 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.0.2 — 2026-10-27 (anterior: 2.0.1)

Text în aplicație + documentație + test (formulele de calcul nu s-au schimbat).

- **Nota „Precizie” din aplicație** (`m2`, 8 limbi) înlocuită cu cifrele **măsurate** față de JPL DE421 (499 de date, 1900–2050): estimările vechi (Lună ±0,3°, planete ±0,03°…±0,15°) erau ușor depășite de eșantionul larg (Luna până la ≈22′ ≈ 0,37°; Venus/Marte/Saturn ≈3′; Uranus/Pluto ≈9–10′).
- **Ascendent măsurat**: 600 de combinații de dată și loc (lat. ±65°) față de o referință independentă (timp sideral aparent + oblicitate adevărată ERFA, definiția geometrică rezolvată numeric): medie 0,20′, p95 0,40′, maxim 1,92′ (≈0,03°; 0,49′ sub 45°). Adăugat la `m3` (verificarea independentă veche, pe 60 de cazuri, rămâne) și în README (8 limbi). Aplicația nu calculează case, deci „casele nemăsurate” s-a înlocuit cu precizarea că nu există.
- Test nou `tests/precizie-ascendent.test.mjs` + referința `tests/data/asc-ref.json`; generatorul în `tools/` (nu face parte din aplicație). Cârlig de test nou, fără efect asupra calculului: `window._hsTest.ascendantLon`.

Nu implementat:

- Comparație cu NASA JPL Horizons sau cu un program astrologic terț: fără acces; referința e DE421 / definiția standard a unghiurilor.
- Latitudini peste 65°: nemăsurate.
- Case astrologice: nu sunt calculate de aplicație; nimic de măsurat.
- Diferența Lunii în 2025–2050 (≈10″ cu `FFF.ephem`) atribuită extrapolării ΔT: încă neverificată separat.
- Traducerile notei în fr/it/es/pt/de/hu: traducere automată, neverificate de vorbitori nativi.

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)

Documentație: precizie măsurată (fără schimbări de calcul).

- README (8 limbi): punct nou „Precizie măsurată” cu erori medii/maxime ale modelului simplu și ale `FFF.ephem` față de JPL DE421 pe 499 de date 1900–2050; cifrele vechi „la 4 date de test” marcate ca orientative prin completarea de mai sus.
- „Stare” și „Offline”.

Nu implementat:

- Casele astrologice: nemăsurate („de verificat”).
- Comparație cu NASA JPL Horizons: inaccesibil din mediul meu; s-a folosit DE421.
- Diferența Lunii în 2025–2050 (până la ≈10″) atribuită provizoriu extrapolării ΔT: neverificată separat.
- Nicio schimbare în formulele de calcul sau în textele din aplicație.

Istoricul anterior (1.x–2.0.0) este în secțiunea „History” din README.md.
