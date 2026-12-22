/* 第十七批：补充低覆盖教材单元与高中英语常见词汇。 */
(function(){
 const Q=(q,options,answer,explain)=>({q,options,answer,explain});
 const pending=[
 {subject:"语文",bookName:"选择性必修下册",lesson:{
  chapter:"古诗文鉴赏",title:"古诗文鉴赏：虚实结合、用典与情景关系",level:"核心进阶",
  summary:"分析诗歌中的虚写与实写、典故运用及景情关系，形成有文本证据的鉴赏答案。",
  concept:"实写通常描绘眼前所见所闻，虚写可表现想象、回忆、梦境或典故；虚实结合能拓展意境、丰富时空层次。情景关系可能是借景抒情、情景交融、以乐景写哀情等。",
  theory:"先区分诗句写的是眼前实景还是想象、回忆；再联系典故原意和作者处境；最后说明景物色彩、动静、远近与情感之间的关系，避免只贴“虚实结合”的标签。",
  formula:"鉴赏路径：意象与画面→虚实属性→表达手法→情感指向→文本依据",
  example:{q:"诗歌先写眼前江景，随后写想象中的故人归来，最后回到现实孤舟。分析虚实结合的作用。",analysis:"眼前江景和孤舟构成实写，想象故人归来属于虚写；虚写拓展情境并表达思念，回到孤舟又强化现实中的孤独。",answer:"虚实相生，拓展诗歌意境；借想象表达对故人的思念，并以现实孤舟收束，突出孤独之情。"},
  mistakes:["只指出虚写和实写，不说明情感作用。","把所有未发生的内容都简单判成想象，不结合诗句。","解释典故出处，却不联系作者现实处境。"],
  extension:"古诗鉴赏要把手法、画面和情感连成因果链。答案可按“写了什么—怎样写—产生何种效果—表达何种情感”组织。",
  quiz:[
   Q("诗歌中的虚写可能包括？",["眼前实景","回忆、想象或梦境","现场动作记录","纯粹标点"],1,"虚写常通过想象、回忆、梦境等拓展画面。"),
   Q("虚实结合的常见作用是？",["删除情感","拓展意境并丰富时空层次","使诗歌没有画面","只为增加字数"],1,"虚实相生可扩大表现空间并深化情感。"),
   Q("分析用典时，除典故出处外还要说明？",["字体","典故与作者处境、主旨的联系","诗歌页码","作者身高"],1,"用典鉴赏要联系现实映射和情感态度。"),
   Q("“以乐景写哀情”指？",["景物与情感完全无关","以明丽景物反衬或衬托哀伤情绪","只写快乐","不写景物"],1,"乐景与哀情形成反差，增强表达效果。"),
   Q("诗歌鉴赏答案最需要？",["堆砌术语","结合具体诗句说明手法和情感","只写作者生平","只抄题目"],1,"术语必须落实到文本细节和表达效果。")
  ]}},
 {subject:"数学",bookName:"必修第二册",lesson:{
  chapter:"平面向量",title:"平面向量综合：数量积、三角形面积与几何关系",level:"核心进阶",
  summary:"将向量数量积、模长、夹角与三角形面积结合，处理垂直、投影和几何最值问题。",
  concept:"向量数量积a·b=|a||b|cosθ；a·b=0可判断非零向量垂直。向量模长可由平方展开，三角形面积可由两边及夹角或坐标行列式求得。",
  theory:"选择合适的基底表示向量；利用数量积展开求夹角或垂直条件；求模长时先计算平方；面积问题注意使用两边夹角正弦，并核对夹角范围。",
  formula:"a·b=|a||b|cosθ；S△=1/2|a||b|sinθ",
  example:{q:"两向量模长分别为2和3，夹角为60°，求数量积。",analysis:"代入a·b=|a||b|cosθ=2×3×1/2。",answer:"数量积为3。"},
  mistakes:["把数量积当成向量，忽略其结果为实数。","误将cosθ写成sinθ。","求三角形面积时忘记乘1/2。"],
  extension:"若向量以坐标表示，a=(x₁,y₁)，b=(x₂,y₂)，则a·b=x₁x₂+y₁y₂，可将几何关系转化为代数条件。",
  quiz:[
   Q("两个非零向量垂直的充要条件是？",["数量积为1","数量积为0","模长相等","夹角为0°"],1,"垂直时cos90°=0，数量积为零。"),
   Q("模长2和3的向量夹角60°，数量积为？",["1","2","3","6"],2,"a·b=2×3×cos60°=3。"),
   Q("三角形面积由两边及夹角求得的公式是？",["ab cosθ","ab sinθ","1/2 ab sinθ","1/2(a+b)"],2,"三角形面积为两边乘夹角正弦的一半。"),
   Q("向量数量积的结果是？",["向量","实数","矩阵","坐标点"],1,"数量积是一个实数。"),
   Q("坐标向量a=(1,2)，b=(3,4)，数量积为？",["7","10","11","14"],2,"1×3+2×4=11。")
  ]}},
 {subject:"英语",bookName:"选择性必修第三册",lesson:{
  chapter:"阅读理解与语篇分析",title:"作者态度与篇章结构：转折、让步和观点辨析",level:"核心进阶",
  summary:"从语气词、评价性词汇、转折让步关系和段落功能判断作者态度及文章结构。",
  concept:"作者态度可能是支持、反对、质疑、谨慎、客观或讽刺。篇章结构通常通过主题句、论据、让步、反驳和结论组织；转折词常提示作者真正强调的内容。",
  theory:"先区分作者观点和被引用者观点；再标记however、although、nevertheless、in fact等逻辑词；通过评价性形容词和结论句判断立场，不能仅凭单个积极或消极词汇作判断。",
  formula:"态度判断：观点归属→评价词→逻辑转折→结论句→整体语气",
  example:{q:"文章写道：The idea sounds attractive. However, the evidence is far from convincing. 判断作者态度。",analysis:"第一句承认观点表面吸引人，however后提出证据不令人信服，重点落在后半句。",answer:"作者态度谨慎且持怀疑态度，并未真正支持该观点。"},
  mistakes:["把引用人物的观点当成作者态度。","忽略however之后的重点信息。","依据单个褒义词就判断作者赞同。"],
  extension:"语篇结构题可用“提出问题—呈现证据—让步—反驳—结论”概括段落功能，注意每段之间的逻辑承接。",
  quiz:[
   Q("however通常提示读者关注？",["转折后的重点","文章页码","作者姓名","时间单位"],0,"转折词之后常出现作者要强调的观点。"),
   Q("判断作者态度时应首先区分？",["文章字体","作者观点与引用观点","段落长度","选项顺序"],1,"引用观点不一定代表作者立场。"),
   Q("far from convincing表达的态度更接近？",["十分有说服力","远谈不上有说服力","完全无关","非常愉快"],1,"far from表示远非，语气是否定或质疑。"),
   Q("让步结构although...but/however常用于？",["完全取消主旨","承认部分情况后强调另一观点","只表示时间","列出地点"],1,"让步承认一部分，再转向重点观点。"),
   Q("作者态度判断最可靠的依据是？",["单个形容词","全文逻辑、评价词和结论","题目长度","选项位置"],1,"作者态度需结合整体语篇信息判断。")
  ]}},
 {subject:"物理",bookName:"必修第二册",lesson:{
  chapter:"平抛运动",title:"平抛运动综合：斜面、落点与临界条件",level:"核心进阶",
  summary:"将平抛运动的水平方向匀速、竖直方向自由落体与斜面几何关系结合，求落点、速度和时间。",
  concept:"平抛运动初速度沿水平方向，水平方向x=v₀t，竖直方向y=gt²/2。速度分量vx=v₀、vy=gt；落到斜面时需根据斜面倾角建立位移或速度方向关系。",
  theory:"先分解位移并确定运动时间，再将水平和竖直位移代入斜面几何关系；求速度时分别计算vx、vy，最后合成大小和方向；临界问题要判断是否先碰到边界或越过斜面端点。",
  formula:"x=v₀t；y=gt²/2；vx=v₀；vy=gt",
  example:{q:"平抛物体初速度为10 m/s，运动时间0.2 s，取g=10 m/s²，求水平位移和竖直位移。",analysis:"水平方向x=v₀t=10×0.2；竖直方向y=gt²/2=10×0.04/2。",answer:"水平位移2 m，竖直位移0.2 m。"},
  mistakes:["把水平位移和竖直位移都当作匀加速运动。","忘记竖直初速度为零。","斜面条件没有区分倾角和位移方向。"],
  extension:"如果物体落在斜面上，位移方向与斜面夹角关系可用tanα=y/x；注意坐标轴选取和角度定义。",
  quiz:[
   Q("平抛运动水平方向的运动性质是？",["匀速直线运动","匀加速直线运动","静止","匀速圆周运动"],0,"忽略空气阻力时水平分速度保持不变。"),
   Q("平抛运动竖直方向的初速度是？",["v₀","g","零","gt"],2,"初速度沿水平方向，竖直初速度为零。"),
   Q("竖直位移公式为？",["y=v₀t","y=gt²/2","y=gt","y=v₀²/2g"],1,"竖直方向是初速度为零的自由落体运动。"),
   Q("平抛0.2s，g=10m/s²，竖直位移为？",["0.1m","0.2m","1m","2m"],1,"y=10×0.2²/2=0.2m。"),
   Q("物体落在斜面上时，分析关键是？",["只看水平速度","建立水平和竖直位移与斜面几何关系","忽略运动时间","把斜面当水平面"],1,"落点条件需要同时满足运动规律和斜面几何约束。")
  ]}},
 {subject:"化学",bookName:"必修第二册",lesson:{
  chapter:"有机化学基础",title:"烃的结构与性质：烷烃、烯烃和加成反应",level:"核心进阶",
  summary:"比较烷烃和烯烃的结构差异，掌握取代、加成和燃烧反应，并利用结构判断反应类型。",
  concept:"烷烃含碳碳单键，属于饱和烃，常见反应有取代和燃烧；烯烃含碳碳双键，能发生加成反应并使溴水褪色。结构决定性质，反应类型需结合官能结构判断。",
  theory:"写出结构简式并检查碳原子价键；烷烃与卤素光照条件下可发生取代；烯烃的双键断开并与试剂结合属于加成；燃烧反应要配平碳、氢和氧原子。",
  formula:"CH₂=CH₂+Br₂→CH₂Br—CH₂Br；烷烃通式CₙH₂ₙ₊₂",
  example:{q:"乙烯使溴水褪色的反应类型是什么？",analysis:"乙烯分子中的碳碳双键打开，与溴原子结合，生成1,2-二溴乙烷。",answer:"加成反应。"},
  mistakes:["认为烷烃含有碳碳双键。","把乙烯与溴水反应误判为取代。","配平燃烧方程式时忽略氧原子守恒。"],
  extension:"检验烯烃常利用溴水或酸性高锰酸钾，但要考虑其他还原性物质也可能使试剂褪色，避免结论过度唯一化。",
  quiz:[
   Q("烷烃的分子通式是？",["CₙH₂ₙ","CₙH₂ₙ₊₂","CₙH₂ₙ₋₂","CₙHₙ"],1,"链状烷烃通式为CₙH₂ₙ₊₂。"),
   Q("乙烯含有的特征结构是？",["碳碳单键","碳碳双键","碳碳三键","羟基"],1,"乙烯分子中含有碳碳双键。"),
   Q("乙烯与溴发生的典型反应是？",["取代","加成","消去","聚合以外的氧化"],1,"双键打开并与溴结合，属于加成反应。"),
   Q("烷烃与氯气在光照下常发生？",["加成","取代","中和","水解"],1,"烷烃可与卤素在光照下发生取代反应。"),
   Q("判断有机反应类型时，应重点看？",["反应物颜色","官能结构变化和反应条件","容器大小","反应时间数字"],1,"结构变化和条件决定反应类型。")
  ]}},
 {subject:"生物",bookName:"选择性必修2 生物与环境",lesson:{
  chapter:"群落生态学",title:"群落结构：垂直分层、水平分布与种间关系",level:"核心进阶",
  summary:"从空间结构和种间关系分析群落特征，理解环境因素、生物因素和资源利用对群落结构的影响。",
  concept:"群落垂直结构表现为不同高度或水层的分层，水平结构表现为不同地段的分布差异。种间关系包括捕食、竞争、互利共生、寄生等。",
  theory:"分析分层先考虑光照、温度、食物和栖息空间差异；分析水平分布要考虑地形、土壤、水分和光照等条件；判断种间关系需看双方数量或生存状况的影响，不能只凭空间位置判断。",
  formula:"群落分析：空间结构→资源差异→种间关系→环境因子",
  example:{q:"森林中乔木、灌木和草本植物分布在不同高度，主要体现群落的哪种结构？",analysis:"不同植物利用不同高度的光照和空间，形成垂直方向上的分层。",answer:"垂直结构。"},
  mistakes:["把群落垂直结构与生态系统营养级混淆。","只看生物是否生活在一起，不分析相互作用判断种间关系。","忽略环境因素对群落水平分布的影响。"],
  extension:"群落空间结构有利于不同生物利用不同资源，但并非所有群落都具有明显的垂直分层。",
  quiz:[
   Q("森林乔木、灌木和草本分层属于？",["水平结构","垂直结构","食物网","能量金字塔"],1,"不同高度形成空间分层，属于垂直结构。"),
   Q("群落水平分布常受什么影响？",["地形、土壤和水分","生物颜色","题目长度","实验器材"],0,"环境因子会导致不同地段的生物分布差异。"),
   Q("两种生物争夺相同有限资源，属于？",["竞争","互利共生","寄生","捕食"],0,"争夺共同有限资源是竞争关系。"),
   Q("一种生物生活在另一种生物体表或体内并获利，常见关系为？",["寄生","互利共生","竞争","无关系"],0,"寄生是一方获利、另一方受损的种间关系。"),
   Q("群落分层有利于？",["减少所有资源","不同生物利用不同空间和资源","取消种间关系","使所有个体高度相同"],1,"空间分层可以提高资源利用的多样性。")
  ]}}
 ];
 globalThis.POCKET_PENDING_LESSON_EXPANSION_17=pending;
 const wordRows=[
 ["abandon","/əˈbændən/","v.","放弃；遗弃","abandon a plan","They abandoned the trip because of the storm.","由于暴风雨，他们放弃了这次旅行。","abandon后直接接名词或动名词；不接to do作宾语。","abandoned adj.; abandonment n.","放弃计划"],
 ["absence","/ˈæbsəns/","n.","缺席；缺乏","absence from school","His absence from school was explained by his parents.","他的父母解释了他缺课的原因。","absence from表示缺席；in the absence of表示缺乏。","absent adj.; absentee n.","缺课"],
 ["agriculture","/ˈæɡrɪkʌltʃə(r)/","n.","农业","agricultural development","Agriculture remains important to the local economy.","农业对当地经济仍然很重要。","agriculture为不可数名词；形容词agricultural。","agricultural adj.; agriculturist n.","农业发展"],
 ["among","/əˈmʌŋ/","prep.","在……之中；……之间","among the students","The teacher shared the books among the students.","老师把书分给了学生们。","among常用于三者或三者以上；也可用于明确群体内部。","—","在学生之中"],
 ["appear","/əˈpɪə(r)/","v.","出现；似乎；显得","appear to be","The solution appears to be simple.","这个解决办法似乎很简单。","appear可表示出现，也可表示似乎；appearance为名词。","appearance n.; apparent adj.; apparently adv.","似乎是"],
 ["approach","/əˈprəʊtʃ/","n./v.","方法；接近；着手处理","approach a problem","We need a new approach to the problem.","我们需要一种解决这个问题的新方法。","approach作动词时直接接宾语，不加to。","approachable adj.; approachability n.","解决问题的方法"],
 ["argument","/ˈɑːɡjumənt/","n.","论点；争论；论据","a strong argument","The writer presents a strong argument for protecting wildlife.","作者提出了保护野生动物的有力论据。","argument可指争论，也可指论证理由。","argue v.; argumentative adj.","有力论据"],
 ["arrive","/əˈraɪv/","v.","到达；抵达","arrive at/in","The train arrived at the station on time.","火车准时到达车站。","arrive at小地点，arrive in大地点；arrive home无介词。","arrival n.","准时到达"],
 ["ashamed","/əˈʃeɪmd/","adj.","惭愧的；羞愧的","be ashamed of","He was ashamed of his careless mistake.","他为自己的粗心错误感到惭愧。","be ashamed of sth.；be ashamed to do sth.。","shame n./v.; shameful adj.; shameless adj.","为……感到羞愧"],
 ["attempt","/əˈtempt/","n./v.","尝试；企图","attempt to do","She attempted to solve the problem in another way.","她尝试用另一种方法解决这个问题。","attempt to do表示尝试做；make an attempt to do。","attempted adj.","尝试做某事"],
 ["attract","/əˈtrækt/","v.","吸引；引起注意","attract attention","The exhibition attracted many visitors.","展览吸引了许多参观者。","attract attention表示引起注意；attraction为名词。","attraction n.; attractive adj.; attractively adv.","吸引注意"],
 ["available","/əˈveɪləbl/","adj.","可获得的；有空的","be available to","The information is available to all students.","所有学生都可以获得这些信息。","be available to sb.；available time表示可用时间。","availability n.; unavailable adj.","对……可获得"],
 ["background","/ˈbækɡraʊnd/","n.","背景；经历","background information","The article provides background information about the event.","这篇文章提供了有关该事件的背景信息。","background常用作可数或不可数语境词。","—","背景信息"],
 ["balance","/ˈbæləns/","n./v.","平衡；余额；使平衡","keep a balance","Students should keep a balance between study and rest.","学生应该保持学习与休息之间的平衡。","balance between A and B；balanced diet。","balanced adj.; imbalance n.","保持平衡"],
 ["benefit","/ˈbenɪfɪt/","n./v.","好处；使受益","benefit from","Students can benefit from regular reading.","学生可以从定期阅读中受益。","benefit from表示从……受益；be of benefit to。","beneficial adj.; beneficiary n.","从……受益"],
 ["believe","/bɪˈliːv/","v.","相信；认为","believe in","Many people believe in the value of education.","许多人相信教育的价值。","believe that表示相信某事；believe in强调信任或信念。","belief n.; believable adj.; unbelievable adj.","相信……的价值"],
 ["breathe","/briːð/","v.","呼吸","breathe deeply","Take a moment to breathe deeply and relax.","花一点时间深呼吸并放松。","动词breathe含有/ð/音；名词breath含有/θ/音。","breath n.; breathing n.","深呼吸"],
 ["careful","/ˈkeəfl/","adj.","小心的；仔细的","be careful with","Be careful with the glass equipment.","小心使用玻璃器材。","be careful about/with；副词carefully。","care n./v.; carefully adv.; careless adj.","小心使用"],
 ["celebrate","/ˈselɪbreɪt/","v.","庆祝；赞扬","celebrate a success","The team celebrated its success together.","团队一起庆祝了成功。","celebrate a festival/success；名词celebration。","celebration n.; celebratory adj.","庆祝成功"],
 ["central","/ˈsentrəl/","adj.","中心的；主要的","central role","Trust plays a central role in teamwork.","信任在团队合作中发挥核心作用。","central to表示对……至关重要。","centre n./v.; centrally adv.","核心作用"]
 ];
 const seen=new Set(VOCAB.map(x=>x.word.toLowerCase()));let addedWords=0;
 for(const row of wordRows){const [word,phonetic,pos,meaning,collocation,example,translation,note,family,collocationTranslation]=row;if(seen.has(word.toLowerCase()))continue;
  VOCAB.push({word,phonetic,pos,meaning,forms:family,family:family.split(/;\s*/),collocations:[collocation],collocationTranslations:[collocationTranslation],example,translation,note,scope:"高中常见词汇候选，待与课标词表最终逐项核对"});
  seen.add(word.toLowerCase());addedWords++;
 }
 const phraseRows=[
 ["approach a problem","处理问题","We should approach the problem step by step.","我们应该一步一步地处理这个问题。","approach作动词时直接接宾语。"],
 ["be available to","可供……使用；对……可获得","The service is available to all students.","这项服务向所有学生开放。","available为形容词。"],
 ["benefit from","从……中受益","Children benefit from regular exercise.","孩子们从规律锻炼中受益。","benefit为动词，后接from。"],
 ["be ashamed of","为……感到羞愧","She was ashamed of her rude words.","她为自己粗鲁的话感到羞愧。","ashamed为形容词，后接of。"],
 ["make an attempt to do","尝试做某事","He made an attempt to repair the computer.","他尝试修理电脑。","attempt可作名词，后接不定式。"],
 ["keep a balance between A and B","保持A与B之间的平衡","It is important to keep a balance between work and rest.","保持工作与休息之间的平衡很重要。","balance可作名词。"],
 ["be central to","对……至关重要","Communication is central to a successful team.","沟通对团队成功至关重要。","central为形容词。"],
 ["take a careful look at","仔细查看……","Take a careful look at the instructions before starting.","开始前仔细查看说明。","careful修饰名词look。"],
 ["celebrate a success","庆祝成功","The students celebrated their success together.","学生们一起庆祝了成功。","celebrate为动词。"],
 ["arrive at a conclusion","得出结论","We should examine all the evidence before arriving at a conclusion.","得出结论前，我们应该检查所有证据。","arrive at可表示到达或得出。"],
 ["appear to be","似乎是；看起来","The task appears to be easier than expected.","这项任务似乎比预期更容易。","appear to be后接名词或形容词。"],
 ["be absent from","缺席；不在","He was absent from class yesterday.","他昨天没来上课。","absent为形容词，后接from。"]
 ];
 const pseen=new Set(PHRASES.map(x=>x.phrase.toLowerCase()));let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){if(pseen.has(phrase.toLowerCase()))continue;PHRASES.push({phrase,meaning,example,translation,note});pseen.add(phrase.toLowerCase());addedPhrases++;}
 globalThis.POCKET_EXPANSION_17_STATS={addedLessons:pending.length,addedWords,addedPhrases};
})();
