// Antetul „Ce este / Ce nu este / Ce spun dovezile” și modulul educativ Efectul Barnum, în cele 8 limbi.
import {launch, check, summary, axeRun, hOverflow} from "./_lib.mjs";
const LANGS = ["ro", "en", "fr", "it", "es", "pt", "de", "hu"];
for (const lang of LANGS) {
  console.log("limba " + lang);
  const {browser, page, st} = await launch({locale: lang});
  await page.selectOption("#langSel", lang);
  const heads = await page.$$eval("#aboutCard h3", n => n.map(x => x.textContent.trim()));
  const paras = await page.$$eval("#aboutCard p", n => n.map(x => x.textContent.trim()));
  check(`${lang}: antet cu 3 titluri`, heads.length === 3 && heads.every(h => h && !/^ab_/.test(h)), heads);
  check(`${lang}: paragrafe complete (4)`, paras.length === 4 && paras.every(p => p.length > 20 && !/^ab_/.test(p)), paras.map(p => p.length));
  check(`${lang}: nivelul de dovezi 0 declarat`, /0/.test(paras[3]));
  await page.click("#barnumCard summary");
  check(`${lang}: 12 semne în listă`, (await page.$$eval("#bnSign option", o => o.length)) === 12);
  await page.selectOption("#bnSign", "4");
  await page.click("#bnShow");
  const sts = await page.$$eval("#bnText li", n => n.map(x => x.textContent.trim()));
  check(`${lang}: 7 afirmații, fără chei brute`, sts.length === 7 && sts.every(x => x.length > 20 && !/^bn_/.test(x)), sts);
  check(`${lang}: butonul de reveal blocat până la notare`, await page.$eval("#bnReveal", b => b.disabled));
  await page.check('input[name="bnRate"][value="4"]');
  check(`${lang}: reveal deblocat după notare`, !(await page.$eval("#bnReveal", b => b.disabled)));
  await page.click("#bnReveal");
  const out = await page.$eval("#bnOut", n => n.textContent);
  check(`${lang}: rezultat cu nota 4 și text fără chei`, /4/.test(out) && !/bn_[a-z0-9]+/.test(out));
  await page.selectOption("#bnOther", "9");
  const same = await page.$$eval("#bnOtherNote li", n => n.map(x => x.textContent.trim()));
  check(`${lang}: același text sub alt semn`, JSON.stringify(same) === JSON.stringify(sts));
  const stored = await page.evaluate(() => Object.keys(localStorage).filter(k => /barnum|bn_/i.test(k) || /barnum/i.test(localStorage.getItem(k) || "")));
  check(`${lang}: nimic salvat despre test`, stored.length === 0, stored);
  if (lang === "ro" || lang === "hu" || lang === "de") {
    const v = (await axeRun(page)) || [];
    check(`${lang}: axe 0 cu modulul deschis`, v.length === 0, v);
    check(`${lang}: fără depășire orizontală`, (await hOverflow(page)) <= 0);
  }
  check(`${lang}: 0 erori, 0 cereri de rețea, 0 încălcări CSP`, st.errs.length === 0 && st.net.length === 0 && (await page.evaluate(() => window.__csp.length)) === 0, {e: st.errs, n: st.net});
  await browser.close();
}
summary();
