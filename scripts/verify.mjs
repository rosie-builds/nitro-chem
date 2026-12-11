import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://127.0.0.1:8099/nitro-chem";
const SHOTS = process.env.SHOTS || "screenshots";
fs.mkdirSync(SHOTS, { recursive: true });

const report = { pages: [], console: [], requests: [], flows: [] };

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--autoplay-policy=no-user-gesture-required"],
});

function watch(page, tag) {
  page.on("console", (msg) => {
    if (msg.type() === "error" || msg.type() === "warning") {
      report.console.push({ tag, type: msg.type(), text: msg.text().slice(0, 300) });
    }
  });
  page.on("pageerror", (err) => report.console.push({ tag, type: "pageerror", text: String(err).slice(0, 300) }));
  page.on("requestfailed", (req) =>
    report.requests.push({ tag, url: req.url().slice(0, 200), error: req.failure()?.errorText }),
  );
  page.on("response", (res) => {
    if (res.status() >= 400) report.requests.push({ tag, url: res.url().slice(0, 200), status: res.status() });
  });
}

async function setLang(page, lang) {
  await page.evaluate((l) => localStorage.setItem("nitrochem-lang", l), lang);
}

async function audit(page, tag, { shot } = {}) {
  const data = await page.evaluate(() => {
    const de = document.documentElement;
    const overflow = de.scrollWidth - de.clientWidth;
    const wide = [];
    document.querySelectorAll("body *").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > de.clientWidth + 2 || r.left < -2)) {
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" && cs.visibility !== "hidden" && cs.opacity !== "0") {
          wide.push({ sel: el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""), right: Math.round(r.right), left: Math.round(r.left) });
        }
      }
    });
    const broken = [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((i) => i.currentSrc || i.src);
    return {
      url: location.pathname,
      lang: de.lang,
      dir: de.dir,
      overflow,
      wide: wide.slice(0, 6),
      broken,
      title: document.title,
      h1: document.querySelector("h1")?.innerText?.slice(0, 120) ?? null,
    };
  });
  report.pages.push({ tag, ...data });
  if (shot) await page.screenshot({ path: path.join(SHOTS, shot), fullPage: false });
  return data;
}

/* ---------- desktop + mobile, both languages ---------- */
const WIDTHS = (process.env.WIDTHS || "1440,390").split(",").map(Number);
for (const width of WIDTHS) {
  const height = width === 1440 ? 900 : 844;
  for (const lang of ["ar", "en"]) {
    const page = await browser.newPage();
    watch(page, `${lang}-${width}`);
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
    await setLang(page, lang);
    await page.reload({ waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 900));
    await audit(page, `${lang}-${width}-home`, { shot: `${lang === "ar" ? "01" : "02"}-home-${width}-${lang}.png` });

    await page.goto(`${BASE}/courses/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 600));
    await audit(page, `${lang}-${width}-courses`, { shot: `${lang === "ar" ? "03" : "04"}-courses-${width}-${lang}.png` });

    await page.goto(`${BASE}/courses/equilibrium/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 500));
    await audit(page, `${lang}-${width}-chapter`, { shot: `${lang === "ar" ? "05" : "06"}-chapter-${width}-${lang}.png` });

    await page.goto(`${BASE}/courses/equilibrium/le-chatelier/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 700));
    await audit(page, `${lang}-${width}-lesson`, { shot: `${lang === "ar" ? "07" : "08"}-lesson-${width}-${lang}.png` });

    await page.goto(`${BASE}/pricing/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 500));
    const priceBefore = await page.$$eval(".plan .price b", (els) => els.map((e) => e.textContent));
    await page.click(".toggle button:nth-child(2)");
    await new Promise((r) => setTimeout(r, 400));
    const priceAfter = await page.$$eval(".plan .price b", (els) => els.map((e) => e.textContent));
    report.flows.push({ flow: "pricing-toggle", lang, width, priceBefore, priceAfter, changed: JSON.stringify(priceBefore) !== JSON.stringify(priceAfter) });
    await audit(page, `${lang}-${width}-pricing`, { shot: `${lang === "ar" ? "09" : "10"}-pricing-${width}-${lang}.png` });

    await page.goto(`${BASE}/about/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 500));
    await audit(page, `${lang}-${width}-about`, { shot: `${lang === "ar" ? "11" : "12"}-about-${width}-${lang}.png` });

    await page.goto(`${BASE}/contact/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 500));
    await audit(page, `${lang}-${width}-contact`, { shot: `${lang === "ar" ? "13" : "14"}-contact-${width}-${lang}.png` });

    await page.goto(`${BASE}/this-page-does-not-exist/`, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 400));
    await audit(page, `${lang}-${width}-404`, { shot: `${lang === "ar" ? "15" : "16"}-404-${width}-${lang}.png` });

    await page.close();
  }
}

/* ---------- click-through flow (Arabic, 1440) ---------- */
const SKIP_FLOW = process.env.SKIP_FLOW === "1";
if (!SKIP_FLOW) {
  const page = await browser.newPage();
  watch(page, "flow");
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
  await setLang(page, "ar");
  await page.reload({ waitUntil: "networkidle0" });

  // nav to courses (via the header link, then confirm the catalogue rendered)
  const navLink = await page.$('.nav-links a[href*="/courses"]');
  if (navLink) await navLink.click();
  await page.waitForSelector(".filters .chip", { timeout: 15000 });
  report.flows.push({ flow: "nav-url", url: await page.evaluate(() => location.pathname) });

  // filter chip
  const chipCountBefore = await page.$$eval(".chapter-card", (e) => e.length);
  const chips = await page.$$(".filters .chip");
  report.flows.push({ flow: "chips-found", count: chips.length });
  await chips[2].click();
  await new Promise((r) => setTimeout(r, 500));
  const chipCountAfter = await page.$$eval(".chapter-card", (e) => e.length);

  // search
  const chips2 = await page.$$(".filters .chip");
  await chips2[0].click();
  await page.type(".search-box input", "لوشاتلييه");
  await new Promise((r) => setTimeout(r, 500));
  const searchCount = await page.$$eval(".chapter-card", (e) => e.length);
  const searchText = await page.$$eval(".chapter-card h3", (els) => els.map((e) => e.textContent));
  await page.screenshot({ path: path.join(SHOTS, "17-search-1440-ar.png") });

  // open the found chapter, then a lesson
  await page.click(".chapter-card");
  await page.waitForSelector(".lesson-row", { timeout: 15000 });
  const lessonRows = await page.$$eval(".lesson-row", (e) => e.length);
  await page.click(".lesson-row");
  await page.waitForSelector(".player", { timeout: 15000 });
  const lessonTitle = await page.$eval(".player h1", (e) => e.textContent);

  await page.screenshot({ path: path.join(SHOTS, "18-lesson-1440-ar.png") });

  // quiz flow: answer with the correct option each time (answers live in src/content)
  const CORRECT = [1, 0, 2, 1, 1];
  await page.goto(`${BASE}/quiz/equilibrium/`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".quiz-shell", { timeout: 15000 });
  const steps = [];
  for (let i = 0; i < CORRECT.length; i++) {
    await page.waitForSelector(".option", { timeout: 10000 });
    const opts = await page.$$(".option");
    await opts[CORRECT[i]].click();
    await new Promise((r) => setTimeout(r, 350));
    const explainVisible = await page.$(".explain");
    const explainKind = await page.$eval(".explain", (e) => e.getAttribute("data-kind")).catch(() => null);
    steps.push({ q: i + 1, explain: !!explainVisible, kind: explainKind });
    if (i === 1) await page.screenshot({ path: path.join(SHOTS, "19-quiz-question-1440-ar.png") });
    const btns = await page.$$(".quiz-foot .btn-primary");
    await btns[0].click();
    await new Promise((r) => setTimeout(r, 450));
  }
  await page.waitForSelector(".score-ring", { timeout: 10000 });
  const score = await page.$eval(".score-inner b", (e) => e.textContent);
  await page.screenshot({ path: path.join(SHOTS, "20-quiz-score-1440-ar.png") });

  report.flows.push({
    flow: "clickthrough",
    chipCountBefore,
    chipCountAfter,
    searchCount,
    searchText,
    lessonRows,
    lessonTitle,
    quizSteps: steps,
    quizScore: score,
  });

  await page.close();
}

await browser.close();

const problems = {
  overflow: report.pages.filter((p) => p.overflow > 1),
  brokenImages: report.pages.filter((p) => p.broken.length),
  consoleErrors: report.console.filter((c) => c.type === "error" || c.type === "pageerror"),
  failedRequests: report.requests,
};

fs.writeFileSync("/tmp/verify.json", JSON.stringify({ report, problems }, null, 2));
console.log("PAGES", report.pages.length);
console.log("OVERFLOW", JSON.stringify(problems.overflow.map((p) => ({ tag: p.tag, overflow: p.overflow, wide: p.wide }))));
console.log("BROKEN_IMAGES", JSON.stringify(problems.brokenImages));
console.log("CONSOLE_ERRORS", JSON.stringify(problems.consoleErrors));
console.log("FAILED_REQUESTS", JSON.stringify(problems.failedRequests));
console.log("FLOWS", JSON.stringify(report.flows, null, 1));
