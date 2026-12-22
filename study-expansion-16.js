/* 第十六批：继续补低覆盖教材章节与高中常见词汇。 */
(function(){
 const Q=(q,options,answer,explain)=>({q,options,answer,explain});
 const pending=[
 {subject:"语文",bookName:"选择性必修上册",lesson:{
  chapter:"论述类文本阅读",title:"论证方法与逻辑推断：论据作用、隐含前提和结论边界",level:"核心进阶",
  summary:"辨析举例、引用、对比、类比等论证方法，识别论证中的隐含前提，并判断结论是否超出论据支持范围。",
  concept:"论证由论点、论据和论证方式构成。论证方法服务于论点；隐含前提是论证成立但未明说的条件；结论边界取决于论据的范围、代表性和推理强度。",
  theory:"分析论证先概括论点，再定位论据与推理关系；判断论证方法要写清具体材料如何支撑观点；识别隐含前提时检查论据到结论之间缺少的条件；评价结论要核对样本和适用范围。",
  formula:"论证分析：论点→论据→推理方式→隐含前提→结论边界",
  example:{q:"某调查发现一所学校的学生普遍喜欢阅读，作者据此断言“所有高中生都喜欢阅读”。该结论的问题是什么？",analysis:"调查样本来自单一学校，代表性不足，无法直接推广到所有高中生；结论范围超过论据支持范围。",answer:"以局部样本推断总体，存在样本代表性不足和过度概括的问题。"},
  mistakes:["只写“论据不充分”，不指出具体范围问题。","把引用论证和举例论证混为一谈。","忽略论证成立所需的隐含前提。"],
  extension:"评价论证时可以分别从论据真实性、相关性、代表性和推理有效性四个维度分析。",
  quiz:[
   Q("举例论证的核心作用是？",["提供具体事例支持观点","解释字词读音","改变文章人称","证明所有情况完全一致"],0,"具体事例可增强论点的可理解性和说服力。"),
   Q("引用权威研究数据通常属于？",["引用论证","类比论证","比喻论证","反证法"],0,"引用论证借助权威材料或文献增强论据力量。"),
   Q("用一所学校的调查推断全国学生，主要问题是？",["字数太少","样本代表性不足，结论过度推广","论点位置靠后","引用格式错误"],1,"局部样本不一定代表整体总体。"),
   Q("隐含前提指？",["文章标题","论证成立但未明说的条件","全部论据的总和","作者姓名"],1,"隐含前提是论据推出结论所依赖的未明说条件。"),
   Q("评价结论是否可靠，首先要检查？",["字体","论据范围与推理是否支持结论","段落数量","作者年龄"],1,"结论必须在论据范围和推理强度允许的边界内。")
  ]}},
 {subject:"数学",bookName:"必修第二册",lesson:{
  chapter:"空间几何体",title:"空间几何体：表面积、体积与截面综合",level:"核心进阶",
  summary:"综合计算柱体、锥体、台体和球的表面积与体积，并结合截面关系分析几何体变化。",
  concept:"柱体体积V=Sh，锥体体积V=Sh/3；球的表面积为4πR²，体积为4πR³/3。截面问题需分清截面形状、底面关系和垂直高度。",
  theory:"先识别几何体类型并画出必要截面；表面积需统计所有外露侧面和底面，不能重复计算内部截面；体积公式中的h是垂直高度，不是斜高；组合体可分割或补形计算。",
  formula:"柱体V=Sh；锥体V=Sh/3；球S=4πR²，V=4πR³/3",
  example:{q:"圆锥底面半径为3，高为4，求其体积。",analysis:"底面积S=π×3²=9π，体积V=Sh/3=9π×4/3。",answer:"12π。"},
  mistakes:["把圆锥母线长当作垂直高。","求表面积时漏算底面或重复计算内部面。","组合体直接套单一几何体公式。"],
  extension:"求旋转体表面积时要区分侧面积和总表面积；圆锥侧面积为πrl，其中l为母线长。",
  quiz:[
   Q("圆锥体积公式为？",["Sh","Sh/2","Sh/3","3Sh"],2,"圆锥体积等于同底等高柱体体积的三分之一。"),
   Q("圆锥体积公式中的h表示？",["母线长","垂直高度","底面半径","底面周长"],1,"体积公式使用垂直于底面的高度。"),
   Q("圆锥底面半径3、高4，体积为？",["9π","12π","18π","36π"],1,"V=πr²h/3=π×9×4/3=12π。"),
   Q("求组合体表面积时，内部接触面应？",["全部计入","不计入外表面积","计入两次","只算一半"],1,"外表面积只统计暴露在组合体外部的面。"),
   Q("球体积与半径关系为？",["与R²成正比","与R³成正比","与R成正比","与R无关"],1,"球体积V=4πR³/3。")
  ]}},
 {subject:"英语",bookName:"选择性必修第二册",lesson:{
  chapter:"复合句与语篇表达",title:"名词性从句与定语从句：结构辨析和语篇改写",level:"核心进阶",
  summary:"区分名词性从句和定语从句的句法功能，正确选择连接词，并将简单句改写为层次清晰的复合句。",
  concept:"名词性从句在句中充当主语、宾语、表语或同位语；定语从句修饰名词或代词。连接词既要看从句功能，也要看从句内部是否缺少主语、宾语、表语或状语。",
  theory:"先判断从句整体在主句中充当什么成分，再判断从句内部结构是否完整；名词性从句常用that、whether/if、what及连接副词；定语从句要先找先行词，再确定关系词在从句中的成分。",
  formula:"先看从句整体功能→再看从句内部成分→确定连接词/关系词",
  example:{q:"I don't know ______ he will attend the meeting. 应填什么？",analysis:"know后接宾语从句；从句结构完整，表达是否参加，应用whether或if。",answer:"whether / if。"},
  mistakes:["只看先行词，不分析关系词在从句中的成分。","把名词性从句的what和定语从句的which机械替换。","从句语序误用疑问句倒装。"],
  extension:"写作中可用定语从句补充人物或事物信息，用名词性从句表达观点和事实，避免多个短句之间关系松散。",
  quiz:[
   Q("名词性从句在句中可以充当？",["主语、宾语、表语或同位语","只能作定语","只能作状语","只能作补语"],0,"名词性从句整体相当于名词性成分。"),
   Q("I don't know ___ he will come. 从句结构完整，表达“是否”，可填？",["what","whether","who","which"],1,"宾语从句表示是否，常用whether或if。"),
   Q("定语从句的关系词选择首先要看？",["先行词长度","关系词在从句中充当的成分","主句时态","句子标点颜色"],1,"关系词既需指代先行词，也要在从句中承担句法成分。"),
   Q("名词性从句通常使用？",["疑问句倒装语序","陈述语序","祈使语序","感叹句语序"],1,"名词性从句内部使用陈述语序。"),
   Q("The book ___ I bought yesterday is useful. 空格在从句中作宾语，可用？",["who","which/that","where only","when only"],1,"先行词book指物，关系代词在从句中作宾语。")
  ]}},
 {subject:"物理",bookName:"必修第二册",lesson:{
  chapter:"圆周运动",title:"圆周运动临界条件：绳、杆与轨道模型",level:"核心进阶",
  summary:"利用向心力方程分析绳约束、杆约束和竖直圆轨道中的临界速度与支持力变化。",
  concept:"圆周运动的向心力由合力沿半径方向的分量提供。绳只能提供拉力不能提供推力；杆既可拉也可推。竖直圆周运动最高点的临界状态取决于约束条件。",
  theory:"选定研究对象并指向圆心建立径向方程；绳模型在最高点恰好不断裂时张力可为零；轻杆模型在最高点可出现支持或拉力方向改变；结合机械能守恒求不同位置速度。",
  formula:"ΣF向=mv²/r；绳模型最高点临界：mg=mv²/r",
  example:{q:"质量为m的小球用轻绳在竖直平面内做圆周运动，恰好能通过最高点时速度多大？",analysis:"最高点恰好通过时绳的拉力为零，重力提供向心力mg=mv²/r。",answer:"v=√(gr)。"},
  mistakes:["把绳和杆的约束能力当成相同。","在最高点漏掉重力或张力。","临界状态没有说明支持力或拉力为零的物理条件。"],
  extension:"若是轻杆连接，小球在最高点可以有小于√(gr)的速度，因为杆可以提供向上的支持力；需要根据杆力方向列式。",
  quiz:[
   Q("圆周运动向心力的来源是？",["一种独立的新力","合外力沿半径方向的分量","一定是重力","一定是弹力"],1,"向心力是效果力，由实际合力的径向分量提供。"),
   Q("绳约束最高点恰好通过的临界状态，绳张力为？",["最大","零","mg","2mg"],1,"临界时绳刚好不松弛，张力为零。"),
   Q("绳模型最高点临界速度满足？",["v=gr","v=√(gr)","v=√(g/r)","v=2gr"],1,"由mg=mv²/r得到v=√(gr)。"),
   Q("轻杆与轻绳的关键区别是？",["杆只能拉","绳可以推","杆可拉可推，绳只能拉","二者完全相同"],2,"刚性杆可提供推力或拉力，绳只能提供拉力。"),
   Q("列圆周运动方程时应先确定？",["圆心方向和研究对象","物体颜色","周期是否为整数","题目字数"],0,"明确研究对象和径向正方向后再列向心力方程。")
  ]}},
 {subject:"化学",bookName:"必修第一册",lesson:{
  chapter:"非金属及其化合物",title:"氯及其化合物：制备、性质与检验",level:"核心进阶",
  summary:"理解氯气的氧化性、与水和碱的反应，掌握实验室制备、净化、收集和尾气处理。",
  concept:"氯气具有强氧化性，能与金属和非金属反应；氯气与水反应生成盐酸和次氯酸，次氯酸具有漂白性和不稳定性；氯气与碱反应可用于制备含氯消毒剂。",
  theory:"实验室常用氧化剂与浓盐酸反应制氯气；气体需净化、干燥后收集，尾气用碱液吸收；检验氯气可观察其使湿润有色布条褪色等性质，但需注意干燥氯气不具相同漂白现象。",
  formula:"Cl₂+H₂O⇌HCl+HClO；Cl₂+2NaOH→NaCl+NaClO+H₂O",
  example:{q:"干燥氯气能否使干燥有色布条褪色？",analysis:"氯气本身通常不具有漂白性；氯气与水反应生成的次氯酸具有漂白性。",answer:"不能；需要水参与生成HClO后才表现出漂白性。"},
  mistakes:["把氯气本身的颜色与次氯酸的漂白性混淆。","忽略氯气有毒，实验尾气未处理。","把氯气与水的反应误写成完全不可逆。"],
  extension:"氯水成分复杂，久置后次氯酸分解，溶液性质会变化；相关实验需明确新制氯水还是久置氯水。",
  quiz:[
   Q("氯气与水反应生成的具有漂白性的物质是？",["HCl","HClO","NaCl","Cl⁻"],1,"次氯酸具有漂白性。"),
   Q("氯气与NaOH溶液反应的主要用途之一是？",["制取氢气","吸收尾气并生成含氯盐","生成金属钠","测定氧气体积"],1,"碱液可吸收氯气，减少有毒尾气逸散。"),
   Q("干燥氯气不能使干燥有色布条褪色，说明？",["氯气没有氧化性","漂白作用需要水参与生成HClO","氯气是无色气体","有色布条不能褪色"],1,"氯气与水反应生成的次氯酸才具有漂白性。"),
   Q("氯气实验尾气应？",["直接排入空气","用适当碱液吸收","直接点燃","通入食盐水后排放"],1,"氯气有毒，应对尾气进行吸收处理。"),
   Q("氯水久置后漂白性减弱的重要原因是？",["HClO分解","NaCl结晶","水变成氧气","氯元素消失"],0,"次氯酸不稳定，见光易分解。")
  ]}},
 {subject:"生物",bookName:"选择性必修2 生物与环境",lesson:{
  chapter:"种群生态学",title:"种群密度调查：样方法、标志重捕法与误差分析",level:"核心进阶",
  summary:"根据生物生活特点选择种群密度调查方法，理解样方法和标志重捕法的适用条件及误差方向。",
  concept:"样方法适用于植物或活动范围较小的动物；标志重捕法常用于活动能力强、活动范围大的动物。调查结果依赖样本代表性、标记保持和个体混合等假设。",
  theory:"样方法通过随机取样、多个样方计数并求平均估算种群密度；标志重捕法估算N≈M×n/m，其中M为初次捕获并标记数，n为再次捕获总数，m为再次捕获中带标记数。标记脱落会使m偏小，估算N偏大。",
  formula:"标志重捕：N≈M×n/m",
  example:{q:"初次捕获并标记40只，第二次捕获50只，其中有10只带标记，估算种群数量。",analysis:"代入N≈M×n/m=40×50/10。",answer:"约200只。"},
  mistakes:["样方没有随机设置。","把再次捕获总数与带标记数的位置写反。","忽略标记脱落、迁入迁出和捕捉影响。"],
  extension:"若标记个体更容易被再次捕获，m偏大，估算种群数量偏小；若标记脱落，m偏小，估算数量偏大。",
  quiz:[
   Q("调查草地中某种植物的种群密度，常用？",["样方法","标志重捕法","显微镜计数法","逐个捕捉"],0,"植物通常适合采用样方法。"),
   Q("调查活动能力强、活动范围大的动物，常用？",["样方法","标志重捕法","直接数叶片","测定土壤pH"],1,"标志重捕法常用于活动能力强的动物。"),
   Q("标志重捕法估算公式是？",["N≈M×n/m","N≈M×m/n","N=M+n+m","N=M×m×n"],0,"总体数量约等于初次标记数乘再次捕获总数除以再次捕获标记数。"),
   Q("标记脱落导致再次捕获的带标记数偏小，估算值会？",["偏小","偏大","不变","变为零"],1,"分母变小，估算种群数量偏大。"),
   Q("样方设置应尽量？",["只选植物最多处","随机并具有代表性","都选在道路边","只取一个样方"],1,"随机取样有助于减少选择偏差。")
  ]}}
 ];
 globalThis.POCKET_PENDING_LESSON_EXPANSION_16=pending;
 const wordRows=[
 ["abroad","/əˈbrɔːd/","adv.","在国外；到国外","study abroad","She hopes to study abroad next year.","她希望明年出国学习。","abroad是副词，前通常不加to或in。","overseas adv.; abroad adv.","出国学习"],
 ["absence","/ˈæbsəns/","n.","缺席；缺乏","in the absence of","In the absence of clear evidence, no decision was made.","由于缺乏明确证据，没有作出决定。","absence from表示缺席；in the absence of表示缺乏。","absent adj.; absentee n.","在缺乏……的情况下"],
 ["abandon","/əˈbændən/","v.","放弃；遗弃","abandon a plan","They had to abandon the plan because of the weather.","由于天气原因，他们不得不放弃计划。","abandon后直接接名词或动名词，不接不定式作宾语。","abandoned adj.; abandonment n.","放弃计划"],
 ["absorb","/əbˈzɔːb/","v.","吸收；理解；使全神贯注","absorb information","Plants absorb water through their roots.","植物通过根部吸收水分。","absorb可指吸收液体、能量或信息。","absorption n.; absorbent adj.","吸收信息"],
 ["ability","/əˈbɪləti/","n.","能力；才能","have the ability to do","She has the ability to solve difficult problems.","她有能力解决难题。","ability to do表示做某事的能力。","able adj.; unable adj.; ably adv.","有能力做某事"],
 ["abstract","/ˈæbstrækt/","adj./n.","抽象的；摘要","abstract idea","The article begins with an abstract idea and explains it with examples.","文章从一个抽象概念入手，并用例子加以解释。","abstract作形容词表示抽象的；作名词可表示摘要。","abstraction n.; abstractly adv.","抽象概念"],
 ["academic","/ˌækəˈdemɪk/","adj./n.","学术的；学业的；大学教师","academic research","The students took part in an academic research project.","学生们参加了一个学术研究项目。","academic success表示学业成功；academy为学院或学会。","academically adv.; academy n.","学术研究"],
 ["aboard","/əˈbɔːd/","adv./prep.","在船（飞机、车）上；上船","all aboard","The passengers were already aboard the train.","乘客们已经上了火车。","aboard表示在交通工具上；board可作登上。","boarding n.; board v./n.","在火车上"],
 ["accent","/ˈæksent/","n.","口音；重音；强调","a local accent","He speaks English with a slight local accent.","他说英语带有一点当地口音。","accent可指说话口音或单词重音。","accented adj.; accentuate v.","当地口音"],
 ["access","/ˈækses/","n./v.","接近；使用权；进入机会","have access to","All students have access to the school library.","所有学生都可以使用学校图书馆。","access作名词通常不可数；have access to。","accessible adj.; accessibility n.","有机会使用"],
 ["accompany","/əˈkʌmpəni/","v.","陪伴；伴随；为……伴奏","accompany sb. to","Her father accompanied her to the hospital.","她父亲陪她去了医院。","accompany是及物动词，不说accompany with sb.。","accompaniment n.; accompanying adj.","陪某人去……"],
 ["accurate","/ˈækjərət/","adj.","准确的；精确的","accurate information","The report provides accurate information about the survey.","报告提供了有关调查的准确信息。","accurate强调正确无误；accuracy为名词。","accuracy n.; accurately adv.; inaccurate adj.","准确信息"],
 ["accuse","/əˈkjuːz/","v.","指责；控告","accuse sb. of sth.","The article accused the company of ignoring safety rules.","文章指责这家公司忽视安全规则。","accuse sb. of sth./doing sth.。","accusation n.; accused n./adj.","指责某人……"],
 ["adapt","/əˈdæpt/","v.","适应；改编；改造","adapt to","It takes time to adapt to a new environment.","适应新环境需要时间。","adapt to sth.；adapt A for B表示为B改编A。","adaptation n.; adaptable adj.; adaptive adj.","适应……"],
 ["adopt","/əˈdɒpt/","v.","采用；采纳；收养","adopt a method","The school adopted a new way of teaching science.","学校采用了一种新的科学教学方法。","adopt表示采纳或收养；adapt表示适应或改编。","adoption n.; adopted adj.","采用一种方法"],
 ["agriculture","/ˈæɡrɪkʌltʃə(r)/","n.","农业","modern agriculture","Modern agriculture makes use of advanced technology.","现代农业利用先进技术。","agriculture为不可数名词；常见搭配agricultural development。","agricultural adj.; agriculturist n.","现代农业"],
 ["aircraft","/ˈeəkrɑːft/","n.","飞机；航空器","military aircraft","The aircraft landed safely despite the strong wind.","尽管风很大，飞机还是安全着陆了。","aircraft单复数同形。","aircraft industry n.","航空器"],
 ["alike","/əˈlaɪk/","adj./adv.","相像的；相似地","look alike","The two sisters look very much alike.","这姐妹俩长得非常相像。","alike通常作表语或副词；不直接置于名词前作定语。","likeness n.; unlike prep./adj.","看起来相像"],
 ["alternative","/ɔːlˈtɜːnətɪv/","n./adj.","可供选择的事物；替代的","an alternative to","Cycling is a healthy alternative to driving.","骑自行车是开车之外的一种健康替代方式。","alternative to中的to为介词，后接名词或动名词。","alternatively adv.; alternate v./adj.","……的替代选择"],
 ["among","/əˈmʌŋ/","prep.","在……之中；……之间","among the students","The teacher walked among the students.","老师在学生们中间走动。","among通常用于三者或三者以上；between也可用于多个明确对象两两关系。","—","在学生中间"]
 ];
 const seen=new Set(VOCAB.map(x=>x.word.toLowerCase()));let addedWords=0;
 for(const row of wordRows){const [word,phonetic,pos,meaning,collocation,example,translation,note,family,collocationTranslation]=row;if(seen.has(word.toLowerCase()))continue;
  VOCAB.push({word,phonetic,pos,meaning,forms:family,family:family.split(/;\s*/),collocations:[collocation],collocationTranslations:[collocationTranslation],example,translation,note,scope:"高中核心词汇补充候选，按课标范围维护"});
  seen.add(word.toLowerCase());addedWords++;
 }
 const phraseRows=[
 ["in the absence of","在缺乏……的情况下","In the absence of rain, the plants began to dry.","由于缺少雨水，植物开始干枯。","后接名词或名词短语。"],
 ["have the ability to do","有能力做某事","He has the ability to work under pressure.","他有能力在压力下工作。","ability to do表示做某事的能力。"],
 ["be accompanied by","由……陪同；伴随有","The children were accompanied by their parents.","孩子们由父母陪同。","被动结构be accompanied by。"],
 ["have access to","有机会使用；可以接触","Everyone should have access to clean water.","每个人都应该能获得干净的水。","access通常作不可数名词。"],
 ["adapt to","适应……","Animals must adapt to changes in their environment.","动物必须适应环境的变化。","to是介词，后接名词或动名词。"],
 ["adapt A for B","把A改编/改造为适合B","The story was adapted for young readers.","这个故事被改编成适合年轻读者阅读的版本。","adapt A for B表示为B调整A。"],
 ["adopt a policy","采取一项政策","The government adopted a new policy.","政府采取了一项新政策。","adopt表示正式采纳。"],
 ["be accused of","被指控……；被指责……","The company was accused of breaking the law.","这家公司被指控违法。","被动结构be accused of。"],
 ["be different from","与……不同","This method is different from the traditional one.","这种方法与传统方法不同。","different from为常见搭配。"],
 ["an alternative to","……的替代选择","Public transport is an alternative to private cars.","公共交通是私人汽车之外的一种替代选择。","to为介词。"],
 ["be familiar with","熟悉……","The students are familiar with the basic rules.","学生们熟悉基本规则。","主语通常是熟悉某物的人。"],
 ["be similar to","与……相似","The new model is similar to the old one.","新型号与旧型号相似。","similar to后接比较对象。"],
 ["be responsible for","对……负责；是……的原因","Heavy rain was responsible for the delay.","大雨是延误的原因。","responsible for sth./doing sth.。"],
 ["make a decision","作出决定","They made a decision after careful discussion.","他们经过认真讨论后作出了决定。","decision可与make、reach连用。"]
 ];
 const pseen=new Set(PHRASES.map(x=>x.phrase.toLowerCase()));let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){if(pseen.has(phrase.toLowerCase()))continue;PHRASES.push({phrase,meaning,example,translation,note});pseen.add(phrase.toLowerCase());addedPhrases++;}
 globalThis.POCKET_EXPANSION_16_STATS={addedLessons:pending.length,addedWords,addedPhrases};
})();
