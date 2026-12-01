import { readdir, readFile, writeFile } from "node:fs/promises";
const dir="artifacts/website-review/lighthouse";
const groups=new Map();
for(const file of await readdir(dir)){
 if(!/^(baseline|candidate)-.+-\d+\.json$/.test(file))continue;
 const report=JSON.parse(await readFile(dir+"/"+file,"utf8"));
 if(report.runtimeError)throw Error(file+": "+report.runtimeError.message);
 const key=file.replace(/-\d+\.json$/,"");
 const list=groups.get(key)||[];
 list.push({performance:report.categories.performance.score*100,accessibility:report.categories.accessibility.score*100,bestPractices:report.categories["best-practices"].score*100,seo:report.categories.seo.score*100,lcp:report.audits["largest-contentful-paint"].numericValue,cls:report.audits["cumulative-layout-shift"].numericValue,tbt:report.audits["total-blocking-time"].numericValue});
 groups.set(key,list);
}
const median=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)];
const summary=Object.fromEntries([...groups].map(([key,rows])=>[key,{runs:rows.length,...Object.fromEntries(Object.keys(rows[0]).map(k=>[k,median(rows.map(r=>r[k]))]))}]));
const failures=[];
for(const path of ["home","solutions","company","contact"])for(const target of ["baseline","candidate"]){
 const key=target+"-"+path,r=summary[key];
 if(!r||r.runs!==3){failures.push(key+": incomplete measurements");continue;}
 if(target==="candidate"&&(r.performance<90||r.accessibility<95||r.bestPractices<95||r.seo<95||r.lcp>2500||r.cls>0.1))failures.push(key+": one or more quality thresholds missed");
}
await writeFile(dir+"/summary.json",JSON.stringify({summary,failures,note:"Lab data only. TBT is not measured INP. Public baseline includes network latency."},null,2));
console.log(JSON.stringify({summary,failures},null,2));
if(failures.length)process.exitCode=1;
