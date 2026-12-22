const fs=require("node:fs");
const files=["curriculum.js","curriculum-extra.js","curriculum-enhance.js","curriculum-round9.js","vocabulary.js","vocabulary-extra.js","phrases.js","study-expansion-10.js","study-expansion-11.js","study-expansion-12.js","study-expansion-13.js"];
const index=fs.readFileSync("index.html","utf8");
const inline=[...index.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(Boolean);
const app=inline.at(-1);
if(!app)throw new Error("找不到应用主脚本");
const marker="const $=id=>";
const cut=app.indexOf(marker);
if(cut<0)throw new Error("找不到课程初始化边界");
const source=files.map(f=>fs.readFileSync(f,"utf8")).join("\n")+"\n"+app.slice(0,cut)+"\nreturn CURRICULUM;";
let curriculum;
try{curriculum=new Function(source)();}catch(e){console.error("课程初始化失败：",e);process.exit(1);}
const expected={
"语文":["必修上册","必修下册","选择性必修上册","选择性必修中册","选择性必修下册"],
"数学":["必修第一册","必修第二册","选择性必修第一册","选择性必修第二册","选择性必修第三册"],
"英语":["必修第一册","必修第二册","必修第三册","选择性必修第一册","选择性必修第二册","选择性必修第三册","选择性必修第四册"],
"物理":["必修第一册","必修第二册","必修第三册","选择性必修第一册","选择性必修第二册","选择性必修第三册"],
"化学":["必修第一册","必修第二册","选择性必修1 化学反应原理","选择性必修2 物质结构与性质","选择性必修3 有机化学基础"],
"生物":["必修1 分子与细胞","必修2 遗传与进化","选择性必修1 稳态与调节","选择性必修2 生物与环境","选择性必修3 生物技术与工程"]
};
let errors=[],total=0,summary={};
for(const [subject,books] of Object.entries(expected)){
 const actual=curriculum[subject]?.books||[];
 const names=actual.map(x=>x.name);
 if(JSON.stringify(names)!==JSON.stringify(books))errors.push(subject+"册次顺序或目录不匹配："+names.join(" / "));
 for(const b of actual){
  if(!b.lessons.length)errors.push(subject+"存在空册："+b.name);
  const seen=new Set();
  for(const l of b.lessons){
   total++;
   if(seen.has(l.title))errors.push(subject+"重复课程："+l.title);
   seen.add(l.title);
   if(!l.title||!l.summary||!l.concept||!l.theory||!l.example?.q||!l.example?.analysis||!l.example?.answer||!(Array.isArray(l.mistakes)||typeof l.mistakes==="string")||!l.extension||!Array.isArray(l.quiz)||l.quiz.length<1)errors.push(subject+"课程结构缺项："+l.title);
   for(const q of (l.quiz||[]))if(!q.q||!Array.isArray(q.options)||q.options.length<2||!Number.isInteger(q.answer)||!q.explain)errors.push(subject+"测验结构错误："+l.title);
  }
 }
 summary[subject]=actual.map(b=>({book:b.name,count:b.lessons.length}));
}
if(errors.length){console.error("课程校验失败：\n"+errors.join("\n"));process.exit(1);}
console.log("课程校验通过："+total+"节；六科册次顺序正确；无空册、无同册重复标题；例题解析和测验结构完整。");
console.log(JSON.stringify(summary,null,2));
