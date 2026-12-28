const fs=require("node:fs");
const files=["curriculum.js","curriculum-extra.js","curriculum-enhance.js","curriculum-round9.js","vocabulary.js","vocabulary-extra.js","gaokao-core.js","gaokao-details-batch-01.js","gaokao-details-batch-02.js","gaokao-details-batch-03.js","gaokao-details-batch-04.js","gaokao-details-batch-05.js","gaokao-details-batch-06.js","gaokao-details-batch-07.js","gaokao-details-batch-08.js","gaokao-details-batch-09.js","gaokao-details-batch-10.js","gaokao-details-batch-11.js","gaokao-details-batch-12.js","phrases.js","study-expansion-10.js","study-expansion-11.js","study-expansion-12.js","study-expansion-13.js","study-expansion-14.js","study-expansion-15.js","study-expansion-16.js","study-expansion-17.js","study-expansion-18.js"];
const index=fs.readFileSync("index.html","utf8");
const inline=[...index.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(Boolean);
const app=inline.at(-1)||"";
const cut=app.indexOf("const $=id=>");
const errors=[];
if(cut<0)errors.push("找不到应用数据初始化边界");
let data;
try{data=new Function(files.map(f=>fs.readFileSync(f,"utf8")).join("\n")+"\n"+app.slice(0,cut)+"\nreturn {VOCAB,PHRASES,GAOKAO_CORE_WORDS};")();}
catch(e){errors.push("词库初始化失败："+e.message);}
if(data){
 const core=new Set((data.GAOKAO_CORE_WORDS||[]).map(x=>String(x[0]).trim().toLowerCase()));
 const all=new Set(),duplicates=[];
 for(const w of data.VOCAB||[]){const k=String(w.word||"").trim().toLowerCase();if(all.has(k))duplicates.push(k);all.add(k);}
 const missing=[...core].filter(w=>!all.has(w));
 if(core.size<3400)errors.push("高考核心词表数量异常："+core.size);
 if(duplicates.length)errors.push("合并词库存在重复单词："+[...new Set(duplicates)].slice(0,20).join(", "));
 if(missing.length)errors.push("高考核心词表存在未接入词条："+missing.slice(0,20).join(", "));
 const coreRows=(data.VOCAB||[]).filter(w=>w.source==="高考核心3500词表");
 const useful=v=>typeof v==="string"&&!!v.trim()&&!/^(—|-|待补充|待完善)$/.test(v.trim())&&!/^(按规则变化|根据规则变化)/.test(v.trim());
 const complete=coreRows.filter(w=>useful(w.forms)&&useful(w.example)&&useful(w.translation)&&(w.collocations||[]).length>0&&(w.collocationTranslations||[]).length===(w.collocations||[]).length&&(w.collocationTranslations||[]).every(x=>useful(x)&&!String(x).startsWith("高中英语常见搭配：")));
 const incomplete=coreRows.filter(w=>!complete.includes(w));
 console.log("词库质量审计：核心词 "+core.size+"；合并词汇 "+all.size+"；词组句型 "+(data.PHRASES||[]).length+"；重复词 "+duplicates.length+"；核心词缺漏 "+missing.length+"。");
 console.log("内容完善提醒：核心词中 "+complete.length+" 条通过词形、双语例句和搭配翻译完整性检查；"+incomplete.length+" 条仍待补充或校订。");
}
if(index.includes("\\${"))errors.push("词汇卡片存在被转义的模板插值，可能显示原始代码而非词条内容");
for(const token of ["function markWord(w,s)","function renderDueWords()","function reviewDueWord(word,remembered)","data.vocabSchedule","dueAt:Date.now()","没记住 · 明天再练","记住了 · 延长间隔"])if(!index.includes(token))errors.push("间隔复习功能缺少："+token);
if(!/function markWord\(w,s\)[\s\S]*?data\.vocabProgress\[w\]=s/.test(app))errors.push("词汇掌握状态没有通过显式操作设置");
if(!/function reviewDueWord\(word,remembered\)[\s\S]*?remembered\?"known":"review"/.test(app))errors.push("复习反馈未正确记录用户选择");
if(errors.length){console.error("学习系统校验失败：\n"+errors.join("\n"));process.exit(1);}
console.log("学习系统校验通过：词库去重、核心词覆盖、用户主动标记与到期复习入口均已检查。");
