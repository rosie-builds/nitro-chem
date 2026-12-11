import puppeteer from "puppeteer-core";
const B = "https://rosie-builds.github.io/nitro-chem";
const out = { pages: [], console: [], flows: [] };
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const routes = ["/", "/courses/", "/courses/equilibrium/", "/courses/equilibrium/le-chatelier/", "/quiz/equilibrium/", "/pricing/", "/about/", "/contact/", "/nope/"];
for (const [w, h, lang] of [[1440, 900, "ar"], [1440, 900, "en"], [390, 844, "ar"]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h });
  p.on("console", (m) => { if (m.type() === "error") out.console.push({ w, lang, url: p.url(), text: m.text().slice(0, 200) }); });
  p.on("pageerror", (e) => out.console.push({ w, lang, url: p.url(), text: String(e).slice(0, 200) }));
  await p.goto(B + "/", { waitUntil: "networkidle0" });
  await p.evaluate((l) => localStorage.setItem("nitrochem-lang", l), lang);
  for (const r of routes) {
    await p.goto(B + r, { waitUntil: "networkidle0" });
    await new Promise((s) => setTimeout(s, 400));
    const d = await p.evaluate(() => {
      const de = document.documentElement;
      return { ov: de.scrollWidth - de.clientWidth, broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length, h1: document.querySelector("h1")?.innerText.slice(0, 60) ?? null, lang: de.lang, dir: de.dir };
    });
    out.pages.push({ w, lang, route: r, ...d });
  }
  if (lang === "ar") await p.screenshot({ path: `screenshots/live-${w}-ar.png` });
  await p.close();
}
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto(B + "/courses/", { waitUntil: "networkidle0" });
const chips = await p.$$(".filters .chip");
await chips[2].click();
await new Promise((s) => setTimeout(s, 400));
const filtered = await p.$$eval(".chapter-card", (e) => e.length);
await p.goto(B + "/courses/equilibrium/", { waitUntil: "networkidle0" });
const rows = await p.$$eval(".lesson-row", (e) => e.length);
await p.click(".lesson-row");
await p.waitForSelector(".player", { timeout: 15000 });
const title = await p.$eval(".player h1", (e) => e.textContent);
await p.goto(B + "/quiz/equilibrium/", { waitUntil: "networkidle0" });
const CORRECT = [1, 0, 2, 1, 1];
for (const idx of CORRECT) {
  await p.waitForSelector(".option");
  const o = await p.$$(".option");
  await o[idx].click();
  await new Promise((s) => setTimeout(s, 300));
  const btn = await p.$$(".quiz-foot .btn-primary");
  await btn[0].click();
  await new Promise((s) => setTimeout(s, 400));
}
await p.waitForSelector(".score-ring");
const score = await p.$eval(".score-inner b", (e) => e.textContent);
await p.goto(B + "/pricing/", { waitUntil: "networkidle0" });
const before = await p.$$eval(".plan .price b", (e) => e.map((x) => x.textContent));
await p.click(".toggle button:nth-child(2)");
await new Promise((s) => setTimeout(s, 400));
const after = await p.$$eval(".plan .price b", (e) => e.map((x) => x.textContent));
out.flows.push({ filtered, rows, title, score, before, after });
await p.screenshot({ path: "screenshots/live-pricing-1440-ar.png" });
await b.close();
console.log(JSON.stringify({ pages: out.pages.length, overflow: out.pages.filter((x) => x.ov > 1), broken: out.pages.filter((x) => x.broken), console: out.console, flows: out.flows }, null, 1));
