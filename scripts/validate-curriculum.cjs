const fs=require("node:fs");
const files=["curriculum.js","curriculum-extra.js","curriculum-enhance.js","curriculum-round9.js","vocabulary.js","vocabulary-extra.js","gaokao-core.js","phrases.js","study-expansion-10.js","study-expansion-11.js","study-expansion-12.js","study-expansion-13.js","study-expansion-14.js","study-expansion-15.js","study-expansion-16.js","study-expansion-17.js","study-expansion-18.js"];
const index=fs.readFileSync("index.html","utf8");
const inline=[...index.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(Boolean);
const app=inline.at(-1);
if(!app)throw new Error("找不到应用主脚本");
const marker="const $=id=>";
const cut=app.indexOf(marker);
if(cut<0)throw new Error("找不到课程初始化边界");
const source=files.map(f=>fs.readFileSync(f,"utf8")).join("\n")+"\n"+app.slice(0,cut)+"\nreturn {CURRICULUM,VOCAB,PHRASES};";
let data;
try{data=new Function(source)();}catch(e){console.error("课程与词库初始化失败：",e);process.exit(1);}
const curriculum=data.CURRICULUM,vocab=data.VOCAB,phrases=data.PHRASES;
const expected={
"语文":["必修上册","必修下册","选择性必修上册","选择性必修中册","选择性必修下册"],
"数学":["必修第一册","必修第二册","选择性必修第一册","选择性必修第二册","选择性必修第三册"],
"英语":["必修第一册","必修第二册","必修第三册","选择性必修第一册","选择性必修第二册","选择性必修第三册","选择性必修第四册"],
"物理":["必修第一册","必修第二册","必修第三册","选择性必修第一册","选择性必修第二册","选择性必修第三册"],
"化学":["必修第一册","必修第二册","选择性必修1 化学反应原理","选择性必修2 物质结构与性质","选择性必修3 有机化学基础"],
"生物":["必修1 分子与细胞","必修2 遗传与进化","选择性必修1 稳态与调节","选择性必修2 生物与环境","选择性必修3 生物技术与工程"]
};
let errors=[],total=0,totalQuestions=0,totalExamples=0,summary={};
for(const [subject,books] of Object.entries(expected)){
 const actual=curriculum[subject]?.books||[];
 const names=actual.map(x=>x.name);
 if(JSON.stringify(names)!==JSON.stringify(books))errors.push(subject+"册次顺序或目录不匹配："+names.join(" / "));
 let subjectLessons=0,subjectQuestions=0;
 for(const b of actual){
  if(!b.lessons.length)errors.push(subject+"存在空册："+b.name);
  const seen=new Set();
  for(const l of b.lessons){
   total++;subjectLessons++;
   if(seen.has(l.title))errors.push(subject+"重复课程："+l.title);
   seen.add(l.title);
   if(!l.title||!l.summary||!l.concept||!l.theory||!l.example?.q||!l.example?.analysis||!l.example?.answer||!(Array.isArray(l.mistakes)||typeof l.mistakes==="string")||!l.extension||!Array.isArray(l.quiz)||l.quiz.length<1)errors.push(subject+"课程结构缺项："+l.title);
   if(l.example?.q&&l.example?.answer)totalExamples++;
   for(const q of (l.quiz||[])){
    totalQuestions++;subjectQuestions++;
    if(!q.q||!Array.isArray(q.options)||q.options.length<2||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length||!q.explain)errors.push(subject+"测验结构错误："+l.title);
   }
  }
 }
 summary[subject]={books:actual.length,lessons:subjectLessons,questions:subjectQuestions};
}
const vocabFields=["word","phonetic","pos","meaning","forms","example","translation","note"];
const vocabSeen=new Set();
for(const w of vocab){
 const core=w.source==="高考核心3500词表";
 const required=core?["word","phonetic","pos","meaning"]:vocabFields;
 const missing=required.filter(k=>w[k]===undefined||w[k]===null||w[k]==="");
 if(!Array.isArray(w.family)||!Array.isArray(w.collocations)||(!core&&w.collocations.length===0))missing.push("family/collocations");
 if(missing.length)errors.push("词汇字段缺失："+(w.word||"未知词")+"："+missing.join(","));
 const key=String(w.word||"").toLowerCase();
 if(vocabSeen.has(key))errors.push("重复单词："+key);
 vocabSeen.add(key);
}
const phraseSeen=new Set();
for(const p of phrases){
 const imported=p.source==="高考词表拓展";
 if(!p.phrase||!p.meaning||(!imported&&(!p.example||!p.translation))||!p.note)errors.push("词组字段缺失："+(p.phrase||"未知词组"));
 const key=String(p.phrase||"").toLowerCase();
 if(phraseSeen.has(key))errors.push("重复词组："+key);
 phraseSeen.add(key);
}
if(errors.length){console.error("数据校验失败：\n"+errors.join("\n"));process.exit(1);}
console.log("数据校验通过：课程 "+total+" 节；题目 "+totalQuestions+" 道；例题 "+totalExamples+" 道；独立词汇 "+vocabSeen.size+" 个；词组句型 "+phraseSeen.size+" 条。");
console.log("六科分布："+JSON.stringify(summary,null,2));
