import { chromium, firefox, webkit } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
const base=process.env.REVIEW_URL || "http://127.0.0.1:3000";
const baseline=process.env.BASELINE_URL;
const dir="artifacts/website-review";
await mkdir(dir,{recursive:true});
const routes=["/","/solutions","/solutions/geomatch","/technology","/technology/route-prediction","/research","/laboratory","/company","/capabilities","/contact","/developers/docs","/models/uzuske","/technology/network-influence","/technology/conflict-simulation","/technology/agent-fabric","/technology/route-prediction/simulator","/laboratory/rpa","/rpa","/models","/models/local","/research/route-framework","/research/aircraft-prototype","/research/network-influence","/research/conflict-simulation","/capabilities/predictive-systems","/capabilities/applied-ai","/capabilities/data-systems","/capabilities/simulation","/capabilities/model-infrastructure","/developers","/developers/local","/developers/api","/developers/examples","/contact/sales"];
const widths=[320,375,390,768,1024,1280,1440,1920];
const failures=[], results=[], accessibility=[], baselineFailures=[];
for(const [engine,launcher] of Object.entries({chromium,firefox,webkit})){
 let browser;
 try{
  browser=await launcher.launch({headless:true});
  for(const width of engine==="chromium"?widths:[390,1440]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
   for(const path of (engine==="chromium"&&[390,1440].includes(width)?routes:routes.slice(0,12))){
    const key=engine+"-"+width+"-"+(path.slice(1).replaceAll("/","-")||"home");
    const page=await context.newPage();
    const errors=[]; const listener=e=>errors.push(e.message); page.on("pageerror",listener);
    try{
     const response=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:45000});
     await page.locator("#main").waitFor({timeout:15000});
     if(path==="/laboratory/rpa") await page.getByRole("button",{name:"Generate network ↗"}).waitFor({timeout:20000});
     if(path==="/rpa"||path==="/technology/route-prediction/simulator") await page.getByRole("button",{name:"Generate graph",exact:true}).waitFor({timeout:20000});
     await page.evaluate(()=>document.fonts.ready);
     const geometry=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,view:document.documentElement.clientWidth}));
     const headings=await page.locator("#main h1").count();
     const landmarks=await page.locator("main").count();
     const title=await page.title();
     const status=response?.status();
     results.push({engine,width,path,status,headings,landmarks,title,geometry,errors});
     if(!status||status>=400||headings!==1||landmarks!==1||!title||geometry.scroll>geometry.view+2||errors.length) failures.push({key,status,headings,geometry,errors});
     if(engine==="chromium"&&(path==="/"||[390,768,1440].includes(width))) await page.screenshot({path:dir+"/"+key+".png",fullPage:true,animations:"disabled"});
     if(engine==="chromium"&&[390,1440].includes(width)&&["/","/contact","/company","/solutions"].includes(path)){
      const scan=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      const violations=scan.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
      accessibility.push({key,violations});
      if(violations.some(v=>["critical","serious"].includes(v.impact))) failures.push({key,accessibility:violations});
     }
     if(path==="/"){
      const model=page.getByRole("complementary",{name:"Explore possible paths."});
      if(width>900){const layout=await page.locator(".reference-hero-grid").evaluate(el=>{const a=el.children[0].getBoundingClientRect(),b=el.children[1].getBoundingClientRect();return {a:a.right,b:b.left};});if(layout.a>layout.b+2)throw Error("Reference hero columns overlap");}
      await model.getByRole("button",{name:"Replay selected path"}).click();
      if(await model.locator(".instrument-path-reveal").count()!==1)throw Error("Path replay missing");
      const without=model.getByRole("button",{name:"Without observations",exact:true});
      await without.click();
      if(await without.getAttribute("aria-pressed")!=="true")throw Error("Observation scenario did not change");
      const segments=model.locator(".emil-segmented");
      if(await segments.getAttribute("data-active")!=="1")throw Error("Clipped active layer did not track selection");
      if(await segments.locator(".emil-segmented-layer").getAttribute("aria-hidden")!=="true")throw Error("Duplicate visual labels exposed to accessibility tree");
      if(await segments.locator(".emil-segmented-layer").evaluate(el=>getComputedStyle(el).transitionDuration)!=="0s")throw Error("Reduced motion must disable segment transition");
      const candidate=model.getByRole("button",{name:/^Candidate 2:/});
      await candidate.click();
      if(await candidate.getAttribute("aria-pressed")!=="true")throw Error("Route selection failed");
      await model.getByRole("button",{name:"With observations",exact:true}).click();
      if(await model.getByRole("button",{name:/^Candidate 1:/}).getAttribute("aria-pressed")!=="true")throw Error("Route selection did not reset on scenario change");
      if(width>900){
        const toggle=page.getByRole("button",{name:"Technology navigation",exact:true});
        await toggle.focus();await page.keyboard.press("Enter");
        await page.locator("#technology-navigation").waitFor({state:"visible"});
        await page.keyboard.press("Escape");
        await page.locator("#technology-navigation").waitFor({state:"hidden"});
        if(!await toggle.evaluate(el=>el===document.activeElement))throw Error("Disclosure focus was not restored");
        await toggle.click();await page.locator("#technology-navigation").waitFor({state:"visible"});
        await page.locator("#route-preview-title").click();
        await page.locator("#technology-navigation").waitFor({state:"hidden"});
      }
     }
     if(path==="/"&&width<=390){
      const menu=page.getByRole("button",{name:/menu/i});
      await menu.click(); await page.locator("#mobile-navigation").waitFor({state:"visible"});
      await page.keyboard.press("Escape"); await page.locator("#mobile-navigation").waitFor({state:"hidden"});
      if(await menu.getAttribute("aria-expanded")!=="false") throw Error("Menu remains expanded");
     }
     if(path==="/models/uzuske"||path==="/models/local"){
      const terminal=page.locator(".reference-terminal");
      if(!await terminal.locator(".terminal-body").innerText().then(t=>t.includes("Prediction complete.")))throw Error("Terminal output not immediately available");
      await terminal.getByRole("button",{name:"Copy example output"}).click();
      await terminal.locator(".terminal-status").waitFor({state:"visible"});
     }
     if(path==="/solutions/geomatch"){
      const zone=page.getByRole("button",{name:/^Zone 02,/});
      await zone.click();
      if(await zone.getAttribute("aria-pressed")!=="true")throw Error("GeoMatch zone selection failed");
      if(!await page.locator(".zone-result").innerText().then(t=>t.includes("56")))throw Error("GeoMatch illustrative score mismatch");
     }
     if(path==="/contact"||path==="/contact/sales"){
      await page.locator("#contact-name").fill("Synthetic Reviewer");
      await page.locator("#contact-email").fill("reviewer@example.invalid");
      await page.locator("#contact-engagement").selectOption("Research collaboration");
      await page.locator("#contact-message").fill("Synthetic test only; do not send.");
      if(!await page.locator("form").evaluate(form=>form.checkValidity())) throw Error("Contact form is invalid after valid test inputs");
      // Do not submit: avoid opening the user's mail application.
     }
    }catch(e){failures.push({key,error:String(e)});}
    finally{page.off("pageerror",listener); await page.close();}
   }
   await context.close();
  }
  if(engine==="chromium"&&baseline){
   for(const width of [390,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
    for(const path of routes){
     const key="baseline-"+width+"-"+(path.slice(1).replaceAll("/","-")||"home");
     try{const r=await page.goto(baseline+path,{waitUntil:"domcontentloaded",timeout:30000}); if(!r?.ok())throw Error("HTTP "+r?.status());await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:dir+"/"+key+".png",fullPage:true,animations:"disabled"});}
     catch(e){baselineFailures.push({key,error:String(e)});}
    }
    await page.close();
   }
  }
 }catch(e){failures.push({engine,error:String(e)});}
 finally{await browser?.close();}
}
await writeFile(dir+"/results.json",JSON.stringify({base,baseline,results,accessibility,failures,baselineFailures},null,2));
console.log(JSON.stringify({checks:results.length,accessibilityScans:accessibility.length,failures,baselineFailures},null,2));
if(failures.length||baselineFailures.length)process.exitCode=1;
