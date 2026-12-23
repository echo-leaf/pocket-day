const fs=require("node:fs");
const index=fs.readFileSync("index.html","utf8");
const inline=[...index.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/g)].map(x=>x[1]).filter(Boolean);
const app=inline.at(-1)||"";
const count=(name)=>(app.match(new RegExp("function\\\\s+"+name+"\\\\s*\\\\(","g"))||[]).length;
const errors=[];
for(const name of ["openGenerateExam","generateExam","renderExamCenter","renderPublicExamResources"])if(count(name)!==1)errors.push(name+"定义次数应为1，实际"+count(name));
for(const token of ['id="examSearch"','id="examPaperList"','id="examCategory"','id="examProvince"','id="examSubjectFilter"','id="examYearFilter"','function setExamPage','function setExamCategory','EXAM_PAGE_SIZE=4','function collectExamSubjectiveBank','const selectedWritten=spreadExamPick','writtenCount','exam-answer-lines'])if(!index.includes(token))errors.push("试卷中心缺少关键功能："+token);
if(!/function renderExamTaking\\([\\s\\S]*?exam-textarea/.test(app))errors.push("考试答题界面未检测到主观题作答区域");
const files=["curriculum.js","curriculum-extra.js","curriculum-enhance.js","curriculum-round9.js","study-expansion-10.js","study-expansion-11.js","study-expansion-12.js","study-expansion-13.js","study-expansion-14.js","study-expansion-15.js","study-expansion-16.js","study-expansion-17.js","study-expansion-18.js","vocabulary.js","vocabulary-extra.js","gaokao-core.js","phrases.js"];
const cut=app.indexOf("const $=id=>");
if(cut<0)errors.push("找不到应用数据初始化边界");
let curriculum;
try{curriculum=new Function(files.map(f=>fs.readFileSync(f,"utf8")).join("\\n")+"\\n"+app.slice(0,cut)+"\\nreturn CURRICULUM;")();}catch(e){errors.push("课程数据初始化失败："+e.message);}
if(curriculum){
 const subjects=Object.keys(curriculum);
 if(subjects.length!==6)errors.push("学科数量不是6");
 for(const subject of subjects){
  let choice=0,written=0;
  for(const book of curriculum[subject].books||[])for(const lesson of book.lessons||[]){
   for(const q of lesson.quiz||[])if(q&&q.q&&Array.isArray(q.options)&&q.options.length>=2)choice++;
   if(lesson.example?.q&&lesson.example?.answer)written++;
  }
  if(choice<10)errors.push(subject+"可组选择题少于10道："+choice);
  if(written<5)errors.push(subject+"可组解答题素材少于5道："+written);
  console.log(subject+"组卷素材：选择题 "+choice+" 道；解答题素材 "+written+" 道");
 }
}
if(errors.length){console.error("试卷中心校验失败：\\n"+errors.join("\\n"));process.exit(1);}
console.log("试卷中心校验通过：组卷入口唯一、客观/主观题双题型、筛选分页和六科题库素材均已检查。");
