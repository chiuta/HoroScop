// HoroScop — importul de profiluri: plafon de dimensiune (2 MB) și de număr (500), fișier valid funcționează.
// Rulare: node tests/import-limits.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const KEY = "horoscopFF_profiles_v1";
const {browser, page, st} = await launch({w: 1280, h: 800});
const count = () => page.evaluate(k => JSON.parse(localStorage.getItem(k) || "[]").length, KEY);
const imp = async (name, buf) => { await page.setInputFiles("#importFile", {name, mimeType: "application/json", buffer: Buffer.from(buf)}); await page.waitForTimeout(400); };
const n0 = await count();
await imp("mare.json", JSON.stringify({pad: "x".repeat(3 * 1024 * 1024), profiles: []}));
check("fișier > 2 MB respins, niciun profil adăugat", (await count()) === n0 && /2048/.test(await page.evaluate(() => document.body.innerText)));
const many = Array.from({length: 600}, (_, i) => ({name: "P" + i, birthDate: "1990-01-" + String(1 + (i % 28)).padStart(2, "0"), birthTime: "12:00"}));
await imp("multe.json", JSON.stringify(many));
check("import limitat la 500 de profiluri", (await count()) - n0 === 500, (await count()) - n0);
const n1 = await count();
await imp("ok.json", JSON.stringify([{name: "Unic", birthDate: "1985-03-03"}]));
check("import normal: +1 profil", (await count()) - n1 === 1);
check("0 erori de consolă, 0 cereri de rețea", st.errs.length === 0 && st.net.length === 0, st);
await browser.close(); summary();
