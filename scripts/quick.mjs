import puppeteer from "puppeteer-core";
const B="http://127.0.0.1:8099/nitro-chem";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--disable-dev-shm-usage"]});
for (const [w,h,tag] of [[1440,900,"d"],[390,844,"m"]]) {
  const p=await b.newPage();
  await p.setViewport({width:w,height:h});
  await p.goto(B+"/",{waitUntil:"networkidle0"});
  await new Promise(r=>setTimeout(r,900));
  const info=await p.evaluate(()=>({ov:document.documentElement.scrollWidth-document.documentElement.clientWidth, h1:document.querySelector("h1")?.innerText.slice(0,80)}));
  console.log(tag, JSON.stringify(info));
  await p.screenshot({path:`/downloads/build/nitro-chem/screenshots/quick-${tag}.png`, fullPage:false});
  await p.goto(B+"/courses/equilibrium/",{waitUntil:"networkidle0"});
  await new Promise(r=>setTimeout(r,600));
  await p.screenshot({path:`/downloads/build/nitro-chem/screenshots/quick-${tag}-ch.png`});
  await p.close();
}
await b.close(); console.log("done");
