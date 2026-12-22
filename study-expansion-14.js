/* 第十四批：薄弱册次补强、实验题和英语高频词表。 */
(function(){
 const lesson=(...args)=>{
  const [subject,bookName,chapter,title,summary,concept,theory,formula,q,analysis]=args;
  let answer,mistakes,extension,rawQuiz;
  if(Array.isArray(args[10])){
   answer=analysis;mistakes=args[10];extension=args[11];rawQuiz=args[12];
  }else{
   answer=args[10];mistakes=[args[11],...(Array.isArray(args[12])?args[12]:[])];extension=args[13];rawQuiz=args[14];
  }
  const quiz=(Array.isArray(rawQuiz)?rawQuiz:[]).map(x=>Array.isArray(x)?{q:x[0],options:x[1],answer:x[2],explain:x[3]}:x);
  return {subject,bookName,lesson:{chapter,title,level:"核心进阶",summary,concept,theory,formula,example:{q,analysis,answer},mistakes,extension,quiz}};
 };
 const lessons=[
 lesson("语文","必修下册","实用类文本阅读","实用类文本阅读：数据图表、事实核验与信息整合","训练从新闻、报告和图表中筛选事实，核对数据口径，并整合多则材料形成可靠结论。","实用类文本强调信息准确和现实指向。图表阅读要先辨认标题、单位、时间范围和样本来源；多材料整合要区分事实、观点、推测与建议。","阅读图表先读图名、坐标轴、单位和图例，再比较变化趋势与差异；核验信息时查找来源、时间、样本量和统计口径；整合材料时按共同主题分类，保留不同材料之间的互补或矛盾。","信息核验：来源→时间→样本→口径→结论","一份报告称“调查对象中80%支持增加体育课”，但没有说明样本来自哪些学校。评价该数据时应指出什么限制？","缺少样本来源和抽样方法，无法判断样本代表性；80%只能说明该调查样本中的比例，不能直接推广到所有学生。",["把样本比例直接当作总体比例。","只看柱形高度，不看纵轴是否从零开始。","将作者建议误读为已经证实的事实。"],"材料出现不同统计口径时，不能直接比较绝对数；必要时先换算比例，并说明样本和时间差异。",[
 ["阅读统计图表首先要核对？",["字体大小","标题、单位、时间和图例","作者年龄","页面颜色"],1,"图名、单位、时间范围和图例决定数据含义。"],
 ["调查样本缺少来源信息，主要影响？",["排版美观","样本代表性判断","标点使用","标题长度"],1,"没有样本来源和抽样方式，就难以判断调查能否推广。"],
 ["图表纵轴不从零开始可能造成？",["数据消失","视觉上夸大差异","单位自动改变","样本增加"],1,"截断坐标轴可能放大数值差异的视觉效果。"],
 ["多材料整合时应？",["把所有句子拼在一起","按共同主题分类并保留差异","只选择最长材料","忽略数据来源"],1,"整合要组织共同点、补充信息和不同观点。"],
 ["作者提出的建议应与什么区分？",["文本中的事实和数据","所有标题","标点符号","段落字数"],0,"建议属于观点或对策，不等于已证实的事实。"]
 ]),
 lesson("数学","选择性必修第一册","空间向量与空间角","空间向量：线面角、二面角与距离计算","利用方向向量和法向量，把空间角与距离问题转化为向量夹角和点到平面的距离。","直线的方向向量刻画直线方向，平面的法向量垂直于平面内任意方向向量。线面角是直线与其在平面内射影所成的锐角；二面角可通过两个半平面法向量夹角求解。","建立合适的空间直角坐标系，写出方向向量和法向量；线面角用方向向量与法向量夹角的正弦表示；二面角要结合半平面方向判断取锐角还是钝角；点到平面距离可用法向量投影计算。","sinθ=|a·n|/(|a||n|)；点面距d=|n·(P-P₀)|/|n|","直线方向向量a=(1,0,1)，平面法向量n=(0,1,0)，求直线与平面的夹角。","a·n=0，说明直线方向向量垂直于平面法向量，因此直线平行于该平面，线面角为0°。","0°。","注意题目求的是线面角，而不是直线与法向量的夹角。",["把线面角误认为方向向量与法向量的夹角。","法向量未化简，导致计算复杂。","二面角忽略半平面方向，误判锐角或钝角。"],"点面距可用法向量投影公式，也可在已知平面方程时使用点到平面距离公式，两种方法结果应一致。",[
 ["平面的法向量与平面内任意方向向量关系是？",["平行","垂直","夹角恒为45°","长度相等"],1,"法向量垂直于平面内所有方向。"],
 ["求直线与平面的夹角，若a为直线方向向量、n为平面法向量，常用？",["余弦值等于|a·n|/(|a||n|)","正弦值等于|a·n|/(|a||n|)","点积恒为1","只比较长度"],1,"线面角与方向向量、法向量夹角互余。"],
 ["若方向向量a与法向量n点积为0，则直线？",["垂直于平面","平行于平面或在平面内","必与平面相交成90°","必为平面法向量"],1,"a·n=0说明方向向量平行于平面。"],
 ["点到平面的距离常通过什么求？",["法向量投影","直线斜率","三角形周长","方向向量模长单独计算"],0,"点面距离是点到平面法向量方向上的投影长度。"],
 ["二面角判断锐钝角要考虑？",["只看法向量长度","两个半平面的方向","坐标轴颜色","顶点坐标是否为整数"],1,"二面角由半平面方向确定，不能只机械取向量夹角。"]
 ]),
 lesson("英语","必修第三册","语法填空","语法填空：谓语动词、非谓语与词形变化","综合判断谓语时态语态、非谓语形式和词性转换，建立从句结构与句子成分的分析习惯。","语法填空中的动词形式取决于句子是否已有谓语、主语与动词的逻辑关系、时间状语和语态；词形变化要看空格在句中充当的成分。","先找句子主干和谓语数量；若句子缺谓语，结合时间和主被动确定时态语态；若已有谓语，再判断非谓语的逻辑主语和时间关系；词形题则依据冠词、形容词修饰对象、介词后结构和并列关系判断。","缺谓语→时态/语态；已有谓语→非谓语；句子成分→词性变化","The museum ______ (build) in 1920 attracts thousands of visitors every year. 应填什么形式？","句子谓语是attracts，build不作谓语；museum与build为被动关系，过去分词作后置定语。","built。","先数谓语，再判断非谓语；不能看到过去时间就一律填过去式。",["未判断句子是否已有谓语。","忽略逻辑主语与主动被动关系。","词性变化只看词根，不分析句子成分。"],"遇到逗号后非谓语结构，要判断其逻辑主语是否与主句主语一致，避免悬垂分词。",[
 ["句子已经有谓语动词时，另一个动词常需考虑？",["非谓语形式","再加一个有限谓语","一定用过去式","一定用原形"],0,"一个简单句通常只有一个核心谓语，其余动词需用非谓语或从句结构。"],
 ["The book ______ (write) by the scientist is popular.应填？",["writing","written","writes","write"],1,"book与write是被动关系，过去分词作后置定语。"],
 ["介词后面的动词通常使用？",["动词原形","动名词","第三人称单数","过去式"],1,"介词后接名词性结构，动词通常用动名词。"],
 ["判断时态最重要的依据之一是？",["句子长度","时间状语及上下文时间关系","空格位置是否靠后","单词首字母"],1,"时态应结合时间标志和语篇语境判断。"],
 ["词形变化题应先判断？",["空格所需句子成分和词性","单词字母数量","句号个数","文章主题颜色"],0,"句子成分决定需要名词、形容词、副词或动词等形式。"]
 ]),
 lesson("物理","选择性必修第一册","机械波图像","机械波图像：振动图像、波形图与传播方向","区分质点振动图像与波形图，利用周期、波长、波速和传播方向分析波动问题。","振动图像表示某一质点位移随时间变化；波形图表示同一时刻各质点位移随位置变化。波速v=λ/T=λf；波传播方向与介质质点振动方向并不相同。","识别横轴是时间还是位置；从振动图读周期，从波形图读波长；用v=λf求波速；已知传播方向时，可结合相邻质点振动方向判断；遇到多解问题要考虑波传播的周期性和空间重复性。","v=λf=λ/T","某机械波波长为2 m，频率为5 Hz，求波速。","机械波波速v=λf=2×5。","10 m/s。","不要把振动图的横轴时间误当作波形图的空间位置。",["混淆振动图与波形图。","把质点振动速度当作波传播速度。","多解题只给一个结果，忽略周期或波长的重复性。"],"横波中质点只在平衡位置附近振动，波形向前传播；质点并不随波形整体向前移动。",[
 ["振动图像的横轴通常表示？",["位置","时间","质量","波长"],1,"振动图像表示某个质点位移随时间变化。"],
 ["波形图表示？",["某质点位移随时间变化","同一时刻各质点位移随位置变化","能量随质量变化","频率随温度变化"],1,"波形图是同一时刻沿传播方向的空间分布。"],
 ["波速公式为？",["v=λf","v=λ/f","v=f/λ","v=λT"],0,"波速等于波长乘频率。"],
 ["质点振动方向与波传播方向？",["总是相同","不能直接等同","总是相反","必互相垂直"],1,"波传播方向与介质质点振动方向是不同的概念。"],
 ["波形向前传播时，介质质点通常？",["随波形整体向前移动","在平衡位置附近振动","保持静止","只沿传播方向运动"],1,"波传播的是振动状态和能量，质点在平衡位置附近振动。"]
 ]),
 lesson("化学","必修第一册","气体实验装置","化学实验装置：气体制备、净化、收集与尾气处理","按反应原理和气体性质设计制备、除杂、干燥、收集和尾气吸收装置。","气体实验装置通常由发生、净化、干燥、收集和尾气处理部分组成。装置顺序取决于杂质性质、目标气体与试剂是否反应，以及气体密度和溶解性。","先选择适当反应制取目标气体；净化时先除去会干扰后续试剂的杂质，再干燥；收集方法依据气体密度和水溶性；有毒或有刺激性尾气需吸收，易溶气体吸收装置还要防倒吸。","装置顺序：发生→除杂→干燥→收集→尾气处理","实验室制取并收集氯化氢气体，为什么不能用排水法？","氯化氢极易溶于水，排水时会大量溶解，无法有效收集；应依据其密度和性质选择合适的排空气法，并处理尾气。","氯化氢极易溶于水，不能用排水法收集。","不能只按气体密度选收集法，还要考虑水溶性和气体与收集介质的反应。",["除杂顺序不合理导致除杂剂引入新杂质。","干燥剂与目标气体发生反应。","尾气吸收装置没有考虑倒吸风险。"],"装置连接前应检查气密性；加热前后需考虑安全，停止反应时通常避免液体倒吸进入热试管。",[
 ["气体制备装置首先需要确定？",["试管颜色","反应原理和反应物状态","实验员身高","题目长度"],1,"发生装置取决于反应物状态、反应条件和反应速率要求。"],
 ["收集气体的方法需考虑？",["密度和水溶性","气体名称第一个字母","发生装置大小","试剂价格"],0,"气体密度及在水中的溶解性决定收集方式。"],
 ["除杂装置的目标是？",["增加杂质","去除影响目标气体纯度的杂质","改变气体元素组成","让气体全部溶解"],1,"除杂应选择与目标气体不反应的试剂去除杂质。"],
 ["尾气处理主要为了？",["提高声音","防止有害气体逸散","改变反应颜色","增加气体质量"],1,"有毒或有害气体需进行吸收或其他处理。"],
 ["实验结束时防倒吸的关键是？",["任意拆除玻璃管","考虑压强变化和液体回流路径","继续加热所有仪器","关闭全部气路不检查"],1,"压强变化可能导致液体倒吸，装置和操作要预防。"]
 ]),
 lesson("生物","选择性必修3 生物技术与工程","微生物培养","微生物培养：无菌操作、菌落计数与条件优化","掌握微生物培养过程中的无菌操作、稀释涂布平板法和培养条件控制。","微生物培养需要适宜的营养、温度、pH和氧气条件；无菌操作用于防止杂菌污染。稀释涂布平板法可通过菌落计数估算样品中的活菌数量，但计数需选择菌落分布适宜的平板。","培养前对培养基和器具灭菌，接种过程在无菌条件下进行；梯度稀释后取定量样液涂布平板，培养后选择菌落数合适的平板计数，并结合稀释倍数和接种体积换算原样品浓度。","活菌数估算=菌落数×稀释倍数/接种体积","取0.1 mL稀释10⁻⁵倍的样液涂布平板，培养后计得菌落数为80，原样液每毫升约含多少活菌？","原样液浓度=80×10⁵/0.1=8×10⁷ CFU/mL。","约8×10⁷ CFU/mL。","换算时注意接种体积单位，并区分稀释倍数与稀释液浓度。",["未设置空白对照判断污染。","将死亡细胞也算作可形成菌落的活菌。","忽略涂布体积和稀释倍数。"],"菌落计数依赖一个菌落通常由一个活菌或一个菌团形成，因此结果是活菌数的估算值。",[
 ["无菌操作的主要目的？",["增加培养基颜色","防止杂菌污染","使细菌停止生长","改变菌种遗传物质"],1,"无菌操作可以降低环境微生物造成的污染。"],
 ["稀释涂布平板法常用于？",["估算样品中的活菌数","测量植物高度","检测光合作用速率","测量动物体温"],0,"菌落计数可估算样品中的活菌数量。"],
 ["菌落形成通常要求接种的是？",["能生长繁殖的活菌","所有死亡细胞","无机盐晶体","空气中的水滴"],0,"菌落通常由活菌或活菌团生长形成。"],
 ["空白对照有助于判断？",["培养皿品牌","是否存在操作或环境污染","细菌颜色是否鲜艳","菌种名称长度"],1,"未接种对照出现菌落提示培养基或操作可能受污染。"],
 ["换算活菌浓度时必须考虑？",["平板直径 alone","菌落数、稀释倍数和接种体积","培养皿颜色","显微镜品牌"],1,"这些数据共同决定原样品浓度估算。"]
 ])
 ];
 globalThis.POCKET_PENDING_LESSON_EXPANSION_14=lessons;
 const words=[
 ["adjust","/əˈdʒʌst/","v.","调整；适应","adjust to","It took him a few weeks to adjust to the new school.","他花了几周时间才适应新学校。","adjust to sth.；adjust a plan表示调整计划。","adjustment n.; adjustable adj.","适应……"],
 ["admire","/ədˈmaɪə(r)/","v.","钦佩；欣赏","admire sb. for sth.","I admire her courage and determination.","我钦佩她的勇气和决心。","admire sb. for sth.；admiration为名词。","admiration n.; admirable adj.","因某事钦佩某人"],
 ["advance","/ədˈvɑːns/","v./n.","前进；进步；提前","in advance","Please book your tickets in advance.","请提前预订车票。","in advance表示提前；advance knowledge表示推进知识。","advanced adj.; advancement n.","提前"],
 ["advantage","/ədˈvɑːntɪdʒ/","n.","优势；有利条件","take advantage of","You can take advantage of the free library service.","你可以利用免费的图书馆服务。","take advantage of可表示利用机会，也可能含占便宜之意。","advantageous adj.; disadvantage n.","利用……"],
 ["achievement","/əˈtʃiːvmənt/","n.","成就；成绩","a sense of achievement","Finishing the project gave the team a sense of achievement.","完成项目让团队有了成就感。","achievement为可数名词；动词为achieve。","achieve v.; achievable adj.","成就感"],
 ["advertise","/ˈædvətaɪz/","v.","做广告；宣传","advertise a product","The company advertised its new service online.","这家公司在网上宣传新服务。","advertise for表示登广告招聘或征求。","advertisement n.; advertising n.","宣传产品"],
 ["affect","/əˈfekt/","v.","影响；使感动","affect the result","Lack of sleep can affect your memory.","睡眠不足会影响你的记忆力。","affect为动词；effect通常作名词，表示影响或效果。","effect n.; effective adj.; affection n.","影响结果"],
 ["active","/ˈæktɪv/","adj.","积极的；活跃的；主动的","take an active part in","Students should take an active part in class discussions.","学生应积极参与课堂讨论。","active voice表示主动语态；keep active表示保持活跃。","activity n.; actively adv.; activate v.","积极参与"],
 ["activity","/ækˈtɪvəti/","n.","活动；活跃；活动力","outdoor activities","The school offers a range of outdoor activities.","学校提供多种户外活动。","activity可数；scientific activity可指科学活动。","active adj.; actively adv.","户外活动"],
 ["afterward","/ˈɑːftəwəd/","adv.","后来；之后","soon afterward","They had lunch and went for a walk afterward.","他们吃了午饭，之后出去散步。","afterward常用作时间副词；英式英语也常见afterwards。","afterwards adv.","不久之后"],
 ["addition","/əˈdɪʃn/","n.","增加；加法；附加物","in addition to","In addition to English, she studies French.","除了英语，她还学习法语。","in addition to后接名词或动名词；add为动词。","add v.; additional adj.; additionally adv.","除了……之外"],
 ["address","/əˈdres/","n./v.","地址；演讲；处理（问题）","address a problem","The report addresses several important problems.","这份报告处理了几个重要问题。","address可作名词“地址”，也可作动词“处理、向……讲话”。","addressed adj.; addressee n.","处理问题"],
 ["agreement","/əˈɡriːmənt/","n.","协议；同意；一致","reach an agreement","The two sides reached an agreement after discussion.","双方经过讨论达成协议。","agreement with sb.；agreement on/about sth.。","agree v.; agreeable adj.; disagreement n.","达成协议"],
 ["ambitious","/æmˈbɪʃəs/","adj.","有雄心的；有抱负的","an ambitious plan","The students set an ambitious goal for the year.","学生们为这一年设定了一个有挑战性的目标。","ambitious可描述人、目标或计划。","ambition n.; ambitiously adv.","雄心勃勃的计划"],
 ["amount","/əˈmaʊnt/","n./v.","数量；总计","a large amount of","A large amount of information is available online.","网上有大量信息。","amount常与不可数名词连用；the amount of作主语时谓语通常用单数。","amounted v.; amounting adj.","大量的……"],
 ["airline","/ˈeəlaɪn/","n.","航空公司","an international airline","She works for an international airline.","她在一家国际航空公司工作。","airline指航空公司；airport指机场。","airline industry n.","国际航空公司"],
 ["alarm","/əˈlɑːm/","n./v.","警报；惊恐；使惊恐","raise the alarm","The smoke alarm went off during the night.","夜间烟雾报警器响了。","alarm可指报警器或惊恐；alarm clock为闹钟。","alarmed adj.; alarming adj.","发出警报"],
 ["alert","/əˈlɜːt/","adj./n./v.","警觉的；警报；提醒","be alert to","Drivers must be alert to changes in road conditions.","驾驶员必须警惕道路状况的变化。","be alert to sth.；alert sb. to sth.表示提醒某人注意。","alertness n.; alerted adj.","警惕……"],
 ["anger","/ˈæŋɡə(r)/","n./v.","愤怒；使生气","in anger","He left the room in anger.","他愤怒地离开了房间。","anger通常作不可数名词；angry为形容词。","angry adj.; angrily adv.","愤怒地"],
 ["angle","/ˈæŋɡl/","n.","角；角度；观点","from a different angle","The problem can be viewed from a different angle.","这个问题可以从不同角度来看。","angle可指几何角，也可指观察问题的角度。","angular adj.","从不同角度"],
 ["annoy","/əˈnɔɪ/","v.","使恼怒；打扰","annoy sb.","The loud noise annoyed the neighbours.","噪声使邻居们很恼火。","annoy是动词；annoyed描述人的感受，annoying描述事物。","annoyance n.; annoyed/annoying adj.","使某人恼怒"],
 ["apartment","/əˈpɑːtmənt/","n.","公寓；套房","an apartment building","They rent a small apartment near the university.","他们在大学附近租了一套小公寓。","apartment在美式英语中常用；英式英语也可用flat。","apartment block n.","公寓楼"],
 ["artificial","/ˌɑːtɪˈfɪʃl/","adj.","人造的；人工的；不自然的","artificial intelligence","Artificial intelligence is used in many fields.","人工智能被应用于许多领域。","artificial与natural相对；artificial light表示人造光。","artificially adv.; artificiality n.","人工智能"],
 ["appetite","/ˈæpɪtaɪt/","n.","食欲；欲望；爱好","lose one's appetite","She lost her appetite because of the heat.","由于天气炎热，她没有了食欲。","appetite for sth.也可表示对某事的强烈兴趣。","appetising adj.; appetite-related adj.","失去食欲"],
 ["applaud","/əˈplɔːd/","v.","鼓掌；称赞","applaud sb. for sth.","The audience applauded the students for their performance.","观众为学生们的表演鼓掌。","applaud可接人或行为；名词applause通常不可数。","applause n.","为某人鼓掌"],
 ["assign","/əˈsaɪn/","v.","分配；布置；指派","assign sth. to sb.","The teacher assigned a project to each group.","老师给每个小组布置了一个项目。","assign sth. to sb.；assign sb. a task。","assignment n.; assigned adj.","给某人分配任务"],
 ["appropriate","/əˈprəʊpriət/","adj.","合适的；恰当的","appropriate for","Wear clothes appropriate for the weather.","穿适合天气的衣服。","appropriate for/to；副词appropriately。","appropriately adv.; appropriateness n.","适合……"],
 ["approve","/əˈpruːv/","v.","赞成；批准","approve of","Her parents do not approve of the plan.","她的父母不赞成这个计划。","approve of表示赞成；approve a plan表示批准计划。","approval n.; approved adj.","赞成……"],
 ["assumption","/əˈsʌmpʃn/","n.","假定；设想；承担","make an assumption","We should check the facts rather than make an assumption.","我们应该核查事实，而不是凭空假定。","assumption常与make、based on搭配。","assume v.; assumed adj.","作出假定"],
 ["attack","/əˈtæk/","n./v.","攻击；抨击；疾病发作","come under attack","The proposal came under attack from several experts.","这项提议受到几位专家的批评。","attack可指身体攻击、言语抨击或疾病发作。","attacker n.; attacking adj.","受到抨击"],
 ["audience","/ˈɔːdiəns/","n.","观众；听众；读者","a large audience","The speaker answered questions from the audience.","演讲者回答了听众的问题。","audience通常作集合名词；强调成员时可用audience members。","audience member n.","广大听众"]
 ];
 const seen=new Set(VOCAB.map(x=>x.word.toLowerCase()));let addedWords=0;
 for(const row of words){const w=row[0].toLowerCase();if(seen.has(w))continue;const [word,phonetic,pos,meaning,collocation,example,translation,note,family,collocationTranslation]=row;
  VOCAB.push({word,phonetic,pos,meaning,forms:family,family:family.split(/;\s*/),collocations:[collocation],collocationTranslations:[collocationTranslation],example,translation,note,scope:"2025版普通高中英语课程标准词汇表核验"});
  seen.add(w);addedWords++;
 }
 const phraseRows=[
 ["take an active part in","积极参加；主动参与","Students should take an active part in group activities.","学生应积极参加小组活动。","active为形容词，part前可用an active part。"],
 ["in advance","提前；预先","Please let us know in advance if you cannot attend.","如果你不能参加，请提前告知我们。","常用于时间安排。"],
 ["make an agreement","达成协议","The two groups made an agreement on the project.","两个小组就项目达成了协议。","agreement为可数名词时可与an连用。"],
 ["have an advantage over","比……有优势","The new method has an advantage over the old one.","这种新方法比旧方法有优势。","advantage over表示相对于……的优势。"],
 ["be affected by","受到……影响","The crops were affected by the lack of rain.","庄稼受到了缺雨的影响。","被动结构be affected by。"],
 ["in addition","此外；另外","The course is useful. In addition, it is free.","这门课程很有用，而且是免费的。","in addition常作句子连接语。"],
 ["in addition to","除了……之外","In addition to maths, he studies physics.","除了数学，他还学习物理。","to是介词，后接名词或动名词。"],
 ["be responsible to","对……负责（向……承担责任）","The manager is responsible to the director.","经理向主管负责。","responsible to强调责任对象；responsible for强调负责的事项。"],
 ["be suitable for","适合……","This book is suitable for senior high school students.","这本书适合高中生。","suitable for sb./sth.。"],
 ["be familiar with","熟悉……","Are you familiar with the new rules?","你熟悉新规则吗？","be familiar with表示某人熟悉某事。"],
 ["be familiar to","为……所熟悉","The song is familiar to many students.","这首歌为许多学生所熟悉。","be familiar to表示某物对某人而言熟悉。"],
 ["keep up with","跟上；不落后","It is important to keep up with changes in technology.","跟上技术变化很重要。","keep up with后接人、进度或变化。"],
 ["make use of","利用；使用","We should make full use of our time.","我们应该充分利用时间。","make full/good use of为常见表达。"],
 ["pay a visit to","拜访；参观","They paid a visit to the local museum.","他们参观了当地博物馆。","pay a visit to相当于visit。"],
 ["on the other hand","另一方面","The plan is expensive. On the other hand, it may save time.","这个计划成本高，但另一方面可能节省时间。","常与on the one hand搭配使用。"],
 ["in the face of","面对；在……面前","She remained calm in the face of difficulty.","面对困难，她仍然保持冷静。","后接名词短语。"],
 ["be proud of","为……感到自豪","The whole team is proud of its achievement.","整个团队为自己的成就感到自豪。","proud为形容词，后接of。"],
 ["take pride in","以……为自豪","He takes pride in doing his work well.","他以做好自己的工作为自豪。","pride为名词，常用take pride in。"]
 ];
 const phraseSeen=new Set(PHRASES.map(x=>x.phrase.toLowerCase()));let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){if(phraseSeen.has(phrase.toLowerCase()))continue;PHRASES.push({phrase,meaning,example,translation,note});phraseSeen.add(phrase.toLowerCase());addedPhrases++;}
 globalThis.POCKET_EXPANSION_14_STATS={addedLessons:lessons.length,addedWords,addedPhrases};
})();
