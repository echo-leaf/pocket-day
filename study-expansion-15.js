/* 第十五批：优先补齐课程数量偏少的教材册次，并增加高中常见词汇与词块。 */
(function(){
 const Q=(q,options,answer,explain)=>({q,options,answer,explain});
 const pending=[
 {subject:"语文",bookName:"选择性必修下册",lesson:{
  chapter:"文言文综合阅读",title:"文言实词推断：语境、结构与文化常识",level:"核心进阶",
  summary:"从上下文、句法位置、词语搭配和文化语境推断文言实词含义，避免机械套用单一义项。",
  concept:"文言实词常有多义、古今异义和词类活用现象。推断词义应结合上下文语意、句法结构、固定搭配、对称句式和文化背景，不能只按现代汉语常用义理解。",
  theory:"先确定词语在句中的语法成分，再联系前后句解释语境义；遇到对偶或排比，可用对应位置的已知词推断；遇到人物传记，结合人物身份、行为和事件发展排除不合语境的义项。",
  formula:"词义推断：句法位置→上下文语境→搭配关系→对称结构→文化背景",
  example:{q:"“左右欲刃相如”中的“刃”应如何解释？",analysis:"“刃”处在谓语位置，后接宾语“相如”，结合语境表示拿刀杀害，是名词作动词。",answer:"刃：名词作动词，用刀杀。"},
  mistakes:["只按现代汉语名词义解释“刃”。","忽略词语在句中的谓语位置。","把文化常识当成孤立知识，不联系上下文。"],
  extension:"答题时先写语境义，再说明活用或特殊用法；不需要堆砌与文本无关的古代制度背景。",
  quiz:[
   Q("推断文言实词含义时，最优先参考？",["现代汉语最常见义","上下文语境和句法位置","字形笔画","作者籍贯"],1,"实词义项必须符合具体语境和句法结构。"),
   Q("“左右欲刃相如”中的“刃”属于？",["名词作动词","形容词作名词","使动用法","意动用法"],0,"“刃”作谓语并带宾语，表示用刀杀。"),
   Q("对称句式在实词推断中的作用是？",["只增加文采","利用对应位置词义互相印证","说明两句完全同义","可以替代上下文"],1,"对称结构能够提供词义和句法上的互证线索。"),
   Q("遇到一词多义，正确做法是？",["固定使用第一个义项","结合本句语境筛选义项","只看现代词典首义","不解释词义"],1,"同一词语在不同语境中可能有不同含义。"),
   Q("文化常识用于文言阅读时应？",["脱离文本单独套用","结合人物身份、事件和上下文验证","替代句法分析","一律写入答案"],1,"文化背景只能辅助理解，仍须由文本语境验证。")
  ]}},
 {subject:"数学",bookName:"选择性必修第一册",lesson:{
  chapter:"空间向量与几何体",title:"空间向量与球：球面距离、截面与外接球",level:"核心进阶",
  summary:"利用球心到截面的距离、截面圆半径和空间向量关系，解决球的截面、表面积及外接球问题。",
  concept:"平面截球得到圆。若球半径为R，球心到截面距离为d，截面圆半径r满足R²=r²+d²。多面体外接球问题可通过对称性、垂直平分面或坐标法确定球心。",
  theory:"先确定球心与截面圆心的连线垂直于截面；建立直角三角形求R。外接球问题可选取对称顶点建立坐标，令球心到各顶点距离相等，列方程求球心与半径。",
  formula:"R²=r²+d²；球表面积S=4πR²；球体积V=4πR³/3",
  example:{q:"一个球的半径为5，截面圆半径为3，求球心到截面的距离。",analysis:"球心、截面圆心和截面圆上一点构成直角三角形，满足d²=R²-r²。",answer:"d=√(25-9)=4。"},
  mistakes:["把球心到截面的距离误当作球心到截面圆上一点的距离。","忘记球心到截面圆心的连线垂直于截面。","外接球问题只用图形直觉，不列等距离方程。"],
  extension:"正方体外接球半径等于体对角线的一半；一般多面体不能直接套用，应验证球心到所有顶点距离相等。",
  quiz:[
   Q("球被平面截得圆，球心到截面的距离与截面圆心连线？",["平行于截面","垂直于截面","必在截面内","与半径无关"],1,"球心到截面的垂线经过截面圆心。"),
   Q("球半径R、截面圆半径r、球心到截面距离d满足？",["R=r+d","R²=r²+d²","d²=R²+r²","R²=d²-r²"],1,"三者构成直角三角形。"),
   Q("球半径为5，截面圆半径为3，距离为？",["2","3","4","8"],2,"d=√(5²-3²)=4。"),
   Q("求多面体外接球球心时，关键条件是？",["球心位于任意顶点","球心到各顶点距离相等","球心一定在底面内","所有棱长相等"],1,"外接球球心到多面体所有顶点距离相等。"),
   Q("正方体外接球直径等于？",["棱长","面对角线","体对角线","体积"],2,"正方体外接球直径是连接相对顶点的体对角线。")
  ]}},
 {subject:"英语",bookName:"选择性必修第一册",lesson:{
  chapter:"阅读与表达",title:"读写整合：概括观点、组织证据与段落展开",level:"核心进阶",
  summary:"将阅读材料中的核心观点转化为写作内容，训练主题句、支持细节、逻辑衔接和简洁改写。",
  concept:"读写整合既要忠实理解原文，也要避免照抄。段落通常围绕一个中心观点展开，通过事实、例子、解释或对比形成支持；改写要保留原意并改变句式或表达。",
  theory:"先用一句话概括段落中心，再选取与观点直接相关的两项证据；使用for example、in addition、however、therefore等衔接逻辑；结尾回扣中心观点，避免引入材料没有支持的新结论。",
  formula:"观点段：主题句→证据/例子→解释→回扣观点",
  example:{q:"阅读材料指出：校园阅读能扩大词汇量，也能帮助学生理解不同文化。请用一句英文概括这两个益处。",analysis:"概括句需要保留语言学习和文化理解两个核心信息，不宜只写“阅读很有用”。",answer:"Reading at school can improve students’ vocabulary and help them understand different cultures."},
  mistakes:["只摘抄原文句子，没有概括。","例子与主题句没有逻辑联系。","使用连接词但没有真实的因果、转折或递进关系。"],
  extension:"写作时优先使用清楚、准确的表达。复杂句应服务于意义，不要为了展示词汇而牺牲语法准确性。",
  quiz:[
   Q("一个完整观点段通常首先需要？",["无关例子","明确主题句","复杂倒装","多个结尾"],1,"主题句说明段落中心。"),
   Q("however最常表达？",["递进","转折","举例","时间顺序"],1,"however表示转折或对照。"),
   Q("读写整合中的改写应做到？",["改变原文事实","保留原意并调整表达","逐字复制","删除核心信息"],1,"改写要忠实于原意，同时使用自己的表达。"),
   Q("支持观点的例子应？",["与主题无关","能够解释或证明主题句","越长越好","只写个人情绪"],1,"证据必须服务于段落中心。"),
   Q("概括双重益处时最应避免？",["覆盖两个核心点","加入原文未支持的结论","保持简洁","使用准确动词"],1,"概括不能超出原文信息范围。")
  ]}},
 {subject:"物理",bookName:"必修第二册",lesson:{
  chapter:"万有引力与航天",title:"天体运动综合：开普勒定律、轨道与卫星变轨",level:"核心进阶",
  summary:"综合运用开普勒定律、万有引力提供向心力和机械能变化，分析不同轨道卫星的周期、速度与变轨。",
  concept:"绕中心天体做近似圆周运动的卫星满足GMm/r²=mv²/r，因此v=√(GM/r)，周期T=2π√(r³/GM)。轨道半径越大，圆轨道速度越小、周期越长。",
  theory:"先区分中心天体质量M与卫星质量m；利用万有引力提供向心力推导速度和周期关系；变轨时通过发动机做功改变机械能，不能把瞬时速度变化和轨道半径变化混为一谈。",
  formula:"v=√(GM/r)；T=2π√(r³/GM)；T²∝r³",
  example:{q:"同一中心天体周围，两颗卫星圆轨道半径之比为1:4，周期之比是多少？",analysis:"根据开普勒第三定律T²∝r³，周期比为(1³:4³)开平方。",answer:"1:8。"},
  mistakes:["认为轨道半径越大，圆轨道速度越大。","把周期关系误写为T∝r。","认为卫星变轨只改变方向、不改变机械能。"],
  extension:"椭圆轨道问题要区分近地点和远地点速度；近地点速度较大，远地点速度较小，面积速度相同。",
  quiz:[
   Q("圆轨道卫星速度随轨道半径增大而？",["增大","减小","不变","变为零"],1,"v=√(GM/r)，半径越大，圆轨道速度越小。"),
   Q("开普勒第三定律对绕同一中心天体运行的卫星表示？",["T∝r","T²∝r³","T³∝r²","T与r无关"],1,"同一中心天体的轨道周期平方与轨道半长轴立方成正比。"),
   Q("轨道半径之比1:4，周期之比为？",["1:2","1:4","1:8","1:16"],2,"周期比为半径比的3/2次方，即1:8。"),
   Q("卫星在椭圆轨道近地点的速度通常？",["小于远地点","大于远地点","始终相同","为零"],1,"近地点速度较大，远地点速度较小。"),
   Q("卫星变轨时机械能变化通常与什么有关？",["发动机做功","卫星颜色","地面空气湿度","卫星名称"],0,"轨道改变需要能量变化，发动机可对卫星做功。")
  ]}},
 {subject:"化学",bookName:"必修第一册",lesson:{
  chapter:"金属及其化合物",title:"钠、铁及其化合物：性质比较与转化关系",level:"核心进阶",
  summary:"比较钠、铁及其典型化合物的化学性质，掌握常见价态变化、实验现象和转化关系。",
  concept:"钠具有强还原性，常温下可与水反应生成氢氧化钠和氢气；铁常见+2、+3价，Fe²⁺具有还原性，Fe³⁺具有氧化性。不同价态可通过氧化还原反应相互转化。",
  theory:"识别反应物状态和反应条件；钠与水反应注意浮、熔、游、响、红等现象；Fe²⁺可被氧化剂氧化为Fe³⁺，Fe³⁺可被较强还原剂还原为Fe²⁺；检验离子时选择具有明显且可靠现象的试剂。",
  formula:"2Na+2H₂O→2NaOH+H₂↑；Fe²⁺→Fe³⁺（氧化）；Fe³⁺→Fe²⁺（还原）",
  example:{q:"向含Fe³⁺的溶液中加入KSCN溶液，通常出现什么现象？",analysis:"Fe³⁺与SCN⁻形成显色配合物，可用于检验Fe³⁺。",answer:"溶液呈血红色。"},
  mistakes:["把Fe²⁺和Fe³⁺检验现象混淆。","钠与水反应写错化学计量数。","只记反应现象，不联系氧化还原本质。"],
  extension:"涉及Fe²⁺溶液保存时需考虑空气氧化；检验Fe³⁺可用KSCN，检验Fe²⁺常结合先后加入试剂与颜色变化综合判断。",
  quiz:[
   Q("钠与水反应的气体产物是？",["氧气","氢气","二氧化碳","氯气"],1,"钠与水反应生成氢氧化钠和氢气。"),
   Q("Fe³⁺与KSCN溶液混合，典型现象是？",["蓝色沉淀","血红色溶液","白色气体","无任何现象"],1,"Fe³⁺与SCN⁻形成血红色配合物。"),
   Q("Fe²⁺转化为Fe³⁺属于？",["氧化过程","还原过程","中和反应","沉淀反应"],0,"铁元素化合价升高，发生氧化。"),
   Q("钠保存时通常需隔绝？",["惰性气体","空气和水","干燥玻璃","氮元素"],1,"钠容易与空气中的氧气和水反应。"),
   Q("判断氧化还原反应的核心依据是？",["颜色变化","元素化合价变化","是否生成沉淀","反应容器形状"],1,"氧化还原反应伴随元素化合价变化。")
  ]}},
 {subject:"生物",bookName:"选择性必修2 生物与环境",lesson:{
  chapter:"生态系统",title:"生态系统信息传递、生态工程与环境保护",level:"核心进阶",
  summary:"理解生态系统中物理、化学和行为信息的传递，联系生态工程原理与环境保护实践。",
  concept:"信息传递包括物理信息、化学信息和行为信息，可调节生物种间关系并影响种群繁衍。生态工程强调整体、协调、循环和自生等基本原理，目标是在生态效益、经济效益和社会效益之间寻求协调。",
  theory:"判断信息类型时看信息载体：光、声、温度等属于物理信息；化学物质属于化学信息；求偶、警戒等动作属于行为信息。分析生态工程案例时先明确生态问题，再识别物质循环、能量多级利用和系统协调等原理。",
  formula:"生态工程分析：问题识别→系统组成→物质循环/能量利用→协调与自生→综合效益",
  example:{q:"雄鸟通过展示鲜艳羽毛吸引配偶，主要属于哪类信息？",analysis:"羽毛颜色和展示动作由视觉信号传递，其中展示动作体现行为信息，颜色也可作为物理信息。题目强调“展示行为”时按行为信息判断。",answer:"行为信息。"},
  mistakes:["把所有生物信号都归为化学信息。","生态工程只考虑经济产出，忽略生态系统整体协调。","把能量循环和物质循环混为一谈。"],
  extension:"生态系统中物质可以循环利用，能量沿食物链单向流动并逐级递减；生态工程设计必须尊重当地环境条件。",
  quiz:[
   Q("植物开花受日照长度影响，主要涉及？",["物理信息","化学信息","行为信息","遗传密码"],0,"光周期属于物理信息。"),
   Q("昆虫释放性外激素吸引同种个体，属于？",["物理信息","化学信息","行为信息","营养信息"],1,"外激素是化学物质，属于化学信息。"),
   Q("动物通过求偶动作传递信息，主要属于？",["行为信息","遗传信息","热量信息","物质循环"],0,"求偶动作属于行为信息。"),
   Q("生态系统中的能量流动特点是？",["循环往复","单向流动并逐级递减","可完全回收","不需要生产者"],1,"能量在食物链中单向流动且逐级递减。"),
   Q("生态工程设计应首先考虑？",["当地生态条件和整体协调","单一物种产量最大","完全取消分解者","只追求短期经济收益"],0,"生态工程要依据环境条件并兼顾综合效益。")
  ]}}
 ];
 globalThis.POCKET_PENDING_LESSON_EXPANSION_15=pending;
 const words=[
 ["aid","/eɪd/","n./v.","帮助；援助；辅助","first aid","The school provided first aid to the injured student.","学校向受伤的学生提供了急救。","first aid表示急救；aid可作名词或动词。","aider n.; aided adj.","急救"],
 ["aim","/eɪm/","n./v.","目标；目的；力求达到","aim to do sth.","The project aims to improve reading skills.","这个项目旨在提高阅读能力。","aim to do；aim at doing；aim for a goal。","aimless adj.; aimed adj.","旨在做某事"],
 ["altogether","/ˌɔːltəˈɡeðə(r)/","adv.","总共；完全；总之","altogether different","The two plans are altogether different.","这两个计划完全不同。","altogether表示总共或完全；不要与all together混淆。","—","完全不同"],
 ["ancient","/ˈeɪnʃənt/","adj.","古代的；古老的","ancient history","The museum displays objects from ancient history.","博物馆展出了古代历史文物。","ancient常用于历史、文明和遗址语境。","anciently adv.; antiquity n.","古代历史"],
 ["anxious","/ˈæŋkʃəs/","adj.","焦虑的；渴望的","be anxious about","Parents were anxious about their children's safety.","父母担心孩子们的安全。","be anxious about表示担心；be anxious to do表示急于做。","anxiety n.; anxiously adv.","为……担心"],
 ["arrange","/əˈreɪndʒ/","v.","安排；整理；排列","arrange to do sth.","We arranged to meet outside the library.","我们约好在图书馆外见面。","arrange for sb. to do；arrange sth. in order。","arrangement n.; arranged adj.","安排做某事"],
 ["article","/ˈɑːtɪkl/","n.","文章；物品；冠词","an article about","She wrote an article about local history.","她写了一篇关于当地历史的文章。","article可指文章、物品或语法中的冠词。","articulate v.; articulation n.","一篇关于……的文章"],
 ["background","/ˈbækɡraʊnd/","n.","背景；经历；底色","background information","Some background information is needed to understand the story.","理解这个故事需要一些背景信息。","background of；family/educational background。","—","背景信息"],
 ["battle","/ˈbætl/","n./v.","战斗；斗争；奋力争取","battle against","The town fought a long battle against pollution.","这座城镇为治理污染进行了长期斗争。","battle可指战争、竞争或艰难斗争。","battlefield n.; battler n.","与……斗争"],
 ["biology","/baɪˈɒlədʒi/","n.","生物学","biology class","We studied cell structure in biology class.","我们在生物课上学习了细胞结构。","biology为学科名词；注意biological的拼写。","biological adj.; biologist n.","生物课"],
 ["bitter","/ˈbɪtə(r)/","adj.","苦的；痛苦的；强烈的","a bitter experience","Losing the game was a bitter experience for the team.","输掉比赛对这个队来说是一次痛苦的经历。","bitter可描述味道、感情或激烈冲突。","bitterness n.; bitterly adv.","痛苦的经历"],
 ["blood","/blʌd/","n.","血液；血统","blood pressure","Regular exercise can help control blood pressure.","规律锻炼有助于控制血压。","blood通常不可数；a blood test表示一次血液检查。","bloody adj.; bloodless adj.","血压"],
 ["boil","/bɔɪl/","v./n.","沸腾；煮；沸点","boil water","Boil the water before drinking it.","饮用前先把水烧开。","boil为动词；boiling point表示沸点。","boiled adj.; boiling adj.","烧开水"],
 ["border","/ˈbɔːdə(r)/","n./v.","边界；边境；与……毗邻","border on","The region borders on two neighbouring countries.","这个地区与两个邻国接壤。","border on表示与……接壤或近乎某种状态。","borderline n./adj.","与……接壤"],
 ["branch","/brɑːntʃ/","n.","树枝；分支；分部","a branch of science","Biochemistry is a branch of biology.","生物化学是生物学的一个分支。","branch of可指学科分支、机构分部或树枝。","branch out phr.v.","……的一个分支"],
 ["charge","/tʃɑːdʒ/","n./v.","收费；负责；指控；充电","be in charge of","She is in charge of the school newspaper.","她负责校报。","charge sb. for sth.；charge a battery；in charge of负责。","charger n.; chargeable adj.","负责……"],
 ["civil","/ˈsɪvl/","adj.","公民的；民事的；文明的","civil society","Education plays an important role in civil society.","教育在公民社会中发挥重要作用。","civil与civilian、civic含义相关但用法不同。","civility n.; civilian n.","公民社会"],
 ["classical","/ˈklæsɪkl/","adj.","古典的；经典的","classical music","My grandfather enjoys listening to classical music.","我祖父喜欢听古典音乐。","classical常用于音乐、文学和艺术；classic可作名词或形容词。","classicism n.; classic adj./n.","古典音乐"],
 ["colleague","/ˈkɒliːɡ/","n.","同事；同僚","a close colleague","She discussed the plan with a colleague.","她和一位同事讨论了这个计划。","colleague指同事；不要误拼为college。","collegial adj.; collegiality n.","一位同事"],
 ["commercial","/kəˈmɜːʃl/","adj./n.","商业的；商业广告","commercial success","The film was a commercial success.","这部电影取得了商业成功。","commercial可作形容词和名词；commerce为商业活动。","commerce n.; commercially adv.","商业成功"],
 ["compare","/kəmˈpeə(r)/","v.","比较；把……比作","compare A with B","The report compares the results of two experiments.","报告比较了两项实验的结果。","compare A with B比较异同；compare A to B常表示比作。","comparison n.; comparative adj.","比较A和B"],
 ["comfortable","/ˈkʌmftəbl/","adj.","舒适的；自在的","feel comfortable","The new chairs make the classroom more comfortable.","新椅子让教室更舒适。","comfortable可描述环境和心理感受；比较级more comfortable。","comfort n./v.; comfortably adv.; discomfort n.","感到自在"],
 ["common","/ˈkɒmən/","adj./n.","常见的；共同的；公地","have sth. in common","The two stories have several features in common.","这两个故事有几个共同特点。","common表示常见或共同；common sense为常识。","commonly adv.; uncommon adj.","有共同之处"],
 ["curious","/ˈkjʊəriəs/","adj.","好奇的；奇特的","be curious about","Children are naturally curious about the world.","孩子们天生对世界充满好奇。","be curious about；be curious to know。","curiosity n.; curiously adv.","对……好奇"]
 ];
 const seen=new Set(VOCAB.map(x=>x.word.toLowerCase()));let addedWords=0;
 for(const row of words){const [word,phonetic,pos,meaning,collocation,example,translation,note,family,collocationTranslation]=row;if(seen.has(word.toLowerCase()))continue;
  VOCAB.push({word,phonetic,pos,meaning,forms:family,family:family.split(/;\s*/),collocations:[collocation],collocationTranslations:[collocationTranslation],example,translation,note,scope:"高中常见核心词汇补充，纳入3500词应用目标"});
  seen.add(word.toLowerCase());addedWords++;
 }
 const phraseRows=[
 ["provide first aid","提供急救","Teachers should know how to provide first aid.","教师应该懂得如何提供急救。","first aid通常作不可数名词。"],
 ["aim to do sth.","旨在做某事","The campaign aims to protect local wildlife.","这项活动旨在保护当地野生动物。","aim to do表示目的。"],
 ["be anxious about","为……担心","She was anxious about the final examination.","她为期末考试感到焦虑。","anxious为形容词，后接about。"],
 ["arrange for sb. to do sth.","安排某人做某事","The school arranged for a doctor to give a talk.","学校安排了一位医生来作报告。","arrange for后接名词或代词，再接不定式。"],
 ["in the background","在背景中；作为背景","Music was playing softly in the background.","背景中播放着轻柔的音乐。","常用于描述场景。"],
 ["a branch of","……的一个分支","Physics is a branch of natural science.","物理学是自然科学的一个分支。","branch of后接学科或组织。"],
 ["be in charge of","负责；主管","He is in charge of the science club.","他负责科学俱乐部。","注意与take charge of的区别。"],
 ["compare A with B","把A与B比较","The teacher compared the two answers.","老师比较了两个答案。","compare with强调比较异同。"],
 ["have sth. in common","有共同之处","The two students have a lot in common.","这两名学生有很多共同点。","common前可用much、a lot等修饰。"],
 ["be curious about","对……好奇","The children are curious about space.","孩子们对太空很好奇。","curious为形容词，后接about。"],
 ["border on","与……接壤；近乎","The country borders on the sea.","这个国家濒临大海。","具体含义依语境判断。"],
 ["take responsibility","承担责任","Everyone should take responsibility for their actions.","每个人都应该为自己的行为承担责任。","常用take responsibility for sth.。"],
 ["in common with","与……一样；和……有共同点","In common with many students, she enjoys reading.","和许多学生一样，她喜欢阅读。","用于引出共同特点。"],
 ["be comfortable with","对……感到自在；适应","He is comfortable with speaking in public.","他不怯于公开讲话。","with为介词，后接名词或动名词。"]
 ];
 const pseen=new Set(PHRASES.map(x=>x.phrase.toLowerCase()));let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){if(pseen.has(phrase.toLowerCase()))continue;PHRASES.push({phrase,meaning,example,translation,note});pseen.add(phrase.toLowerCase());addedPhrases++;}
 globalThis.POCKET_EXPANSION_15_STATS={addedLessons:pending.length,addedWords,addedPhrases};
})();
