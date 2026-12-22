/* 第十二批：六科完整课程扩展、英语词汇与词块。 */
(function(){
 const makeLesson=(...args)=>{
  const [chapter,title,summary,concept,theory,formula,q,analysis,answer]=args;
  let mistakes,extension,rawQuiz;
  if(Array.isArray(args[9])){[mistakes,extension,rawQuiz]=args.slice(9,12);}
  else{mistakes=args[10];extension=args[11];rawQuiz=args[12];}
  const quiz=(Array.isArray(rawQuiz)?rawQuiz:[]).map(row=>Array.isArray(row)?{q:row[0],options:row[1],answer:row[2],explain:row[3]}:row);
  return {chapter,title,level:"核心进阶",summary,concept,theory,formula,example:{q,analysis,answer},mistakes,extension,quiz};
 };
 const additions=[
 ["语文","选择性必修中册",makeLesson("文学类文本阅读","文学类文本阅读：叙述视角、人物心理与标题作用","综合分析叙述人称、视角限制、人物心理变化和标题的结构与主题作用。","叙述视角决定读者获得信息的范围与方式；标题可能交代对象、概括情节、象征主题或构成线索。人物心理分析必须结合动作、语言、环境和叙述语气等文本证据。","答题时先判断叙述者与聚焦方式，再标出视角变化处；分析心理要写出“文本细节—心理状态—人物关系/情节作用”；分析标题需联系内容、结构和主题，不可只罗列术语。","叙述者/聚焦→信息范围→文本细节→人物心理→结构与主题","小说以第三人称叙述，前半段紧跟孩子的所见所闻，结尾转而交代多年后的结果。这种视角安排有何作用？","前半段限制信息，增强现场感和悬念；结尾补充时间距离与结果，使读者重新理解人物选择，并形成照应。","先指出视角限制，再结合前后信息差说明悬念、人物塑造或主题效果。",["把第三人称一概说成全知视角。","心理分析没有引用动作、语言等证据。","标题作用只写“点明中心”，不联系文本。"],"标题若有双关或象征义，应分别解释表层含义和深层含义，并用情节细节证明。",[
 ["第三人称叙述一定属于全知视角吗？",["一定是","不一定，还要看叙述掌握的信息范围","一定是第一人称","与视角无关"],1,"第三人称是人称形式，视角还取决于信息范围和聚焦方式。"],
 ["分析人物心理最可靠的依据是？",["读者猜测","人物动作、语言、神态及情境","人物姓名","作者籍贯"],1,"心理判断必须有文本细节支撑。"],
 ["标题兼具象征义时，答题应？",["只解释字面意思","联系具体情节解释表层和深层含义","只写修辞名称","不联系主题"],1,"双层含义需要分别解释并联系文本。"],
 ["限制性视角常带来的阅读效果是？",["信息全公开","形成信息差和悬念","取消人物塑造","使情节没有变化"],1,"读者只能随聚焦人物获得部分信息，容易形成悬念。"],
 ["分析标题的结构作用时，重点看？",["是否字数整齐","是否贯穿全文、照应情节或构成线索","是否押韵","是否有生僻字"],1,"结构作用要联系线索、照应和情节组织。"],
 ["人物前后态度变化，答题应先？",["只概括结局","找出变化前后的具体文本依据","直接评价人物","忽略叙述视角"],1,"先定位细节，再概括变化，最后说明原因与作用。"]
 ])],
 ["数学","选择性必修第三册",makeLesson("导数应用与函数综合","导数应用：单调性、极值与恒成立问题","利用导数研究函数单调性、极值和最值，并把含参数不等式转化为函数最值问题。","若f'(x)>0，函数在区间内递增；若f'(x)<0则递减。极值点需结合导数符号由正变负或由负变正判断。恒成立问题可转化为函数最小值或最大值的范围。","先确定定义域，求导并因式分解；求临界点，列表判断符号；含参数时先区分参数取值导致的临界点位置变化，再用最值条件建立参数范围。","f'(x)符号→单调区间→极值点→区间最值→参数范围","已知f(x)=x^3-3x，求其在[-2,2]上的最大值和最小值。","f'(x)=3x^2-3=3(x-1)(x+1)，临界点为±1。比较端点及临界点函数值：f(-2)=-2，f(-1)=2，f(1)=-2，f(2)=2。","最大值为2，最小值为-2。","区间最值必须比较端点与区间内极值点，不能只看导数为零处。",["把f'(x)=0的点直接认定为极值点。","闭区间最值漏掉端点。","恒成立不等式没有先转化为最值问题。"],"含参数时建议先画出参数变化导致的根的位置关系，再分段讨论，不要未经验证就套单一结论。",[
 ["函数在区间内递增的一个充分条件是？",["f'(x)<0","f'(x)>0","f(x)>0","f''(x)=0"],1,"导数在区间内恒正可说明函数递增。"],
 ["导数为零的点一定是极值点吗？",["一定是","不一定，需检查导数两侧符号","一定不是","只要函数连续即可"],1,"导数为零只是候选点，需检验符号变化。"],
 ["闭区间求最值通常要比较？",["只比较端点","端点与区间内全部临界点","只比较导数值","只比较函数零点"],1,"闭区间最值在端点或内部临界点处取得。"],
 ["若f'在临界点左正右负，则该点通常是？",["极小值点","极大值点","拐点必然成立","间断点"],1,"函数先增后减，对应极大值。"],
 ["f(x)≥a恒成立可优先转化为？",["f的最小值不小于a","f的最大值小于a","f'(x)=a","函数零点个数为零"],0,"恒成立下界问题可转化为全域最小值条件。"],
 ["含参数导数题的关键是？",["忽略参数","分析临界点与参数的关系并分类讨论","只代入一个数","直接画任意草图"],1,"参数会改变临界点和单调区间，需要分类讨论。"]
 ])],
 ["英语","选择性必修第四册",makeLesson("阅读理解策略","阅读理解：主旨概括、推断判断与词义猜测","训练从段落结构、指代关系、转折因果和上下文线索定位答案，避免脱离原文过度推断。","主旨题关注重复出现的核心概念、段首段尾和篇章转折；推断题只能推出原文支持的结论；词义猜测可利用定义、同位语、举例、转折和因果线索。","先读题干定位段落，再区分事实信息与作者态度；推断题寻找至少一处直接证据；词义题将候选词替换回原句，检查语义和逻辑是否通顺。","定位关键词→回到语境→识别逻辑关系→核对选项边界","短文：A school garden began as a small science project. Students measured rainfall, recorded plant growth and shared vegetables with nearby families. Later, teachers noticed that the garden also encouraged teamwork and gave students a practical reason to learn mathematics. 问：What is the main idea?","文章从科学记录扩展到合作与数学学习，中心是校园菜园带来的综合学习价值，而非单纯介绍种植方法。","校园菜园把科学观察、合作和数学学习联系起来，成为综合学习活动。","主旨题不能选择只覆盖一个细节的选项；推断题不能把可能性写成原文事实。",["把例子当作全文主旨。","推断超出原文证据。","猜词时只看单词熟悉的中文义，不看上下文。"],"遇到but、however、rather、therefore等逻辑标志时，重点检查作者观点是否发生转向。",[
 ["主旨题最应关注？",["某个孤立数字","全文反复出现的中心信息及结构","只看最后一个名词","只看选项最长的一项"],1,"主旨必须覆盖全文而非某个细节。"],
 ["推断题的正确原则是？",["凭常识自由发挥","结论必须能由原文证据支持","选最绝对的表述","忽略上下文"],1,"推断不能超出原文可支持的范围。"],
 ["but或however常提示？",["转折关系","时间单位","列举结束","拼写变化"],0,"转折词常标记观点或信息方向变化。"],
 ["猜测生词含义时，优先利用？",["单词长度","定义、例子、同位语和逻辑线索","文章字体","选项字母"],1,"上下文线索比孤立记忆更可靠。"],
 ["选项只概括文章某个例子，通常不适合作为？",["细节题答案","全文主旨","词义解释","指代对象"],1,"局部细节不能代表全文中心。"],
 ["做推断题时，若选项出现always、never等绝对词，应？",["无条件选择","回到原文核对是否有同等强度证据","直接排除所有选项","忽略语气"],1,"绝对化表达容易超出原文范围，需严格核实。"]
 ])],
 ["物理","选择性必修第二册",makeLesson("带电粒子磁场运动","带电粒子在匀强磁场中的圆周运动","掌握洛伦兹力提供向心力的条件，利用半径、周期和几何关系处理边界问题。","速度方向与磁场垂直时，洛伦兹力大小qvB且始终与速度垂直，不做功；由qvB=mv²/r得r=mv/(|q|B)，周期T=2πm/(|q|B)。","先判断带电粒子是否垂直进入磁场，再确定圆心方向和轨迹半径；处理边界时画圆心、半径和弦，结合几何关系求偏转角与运动时间。","|q|vB=mv²/r；r=mv/(|q|B)；T=2πm/(|q|B)","质量m、电荷量q的粒子以速度v垂直进入磁感应强度为B的匀强磁场，求轨迹半径。","洛伦兹力提供向心力，令|q|vB=mv²/r，解得r=mv/(|q|B)。","r=mv/(|q|B)。","半径使用电荷量绝对值；正负电荷决定偏转方向，不改变半径大小。",["误认为洛伦兹力改变速率。","把电荷正负号直接代入半径导致负半径。","边界题只画轨迹不标圆心和几何角。"],"若速度有平行磁场的分量，轨迹为螺旋线；圆周运动公式只适用于垂直分量对应的圆周半径。",[
 ["洛伦兹力对运动电荷通常？",["始终做正功","始终不做功","一定改变速率","与速度平行"],1,"洛伦兹力始终垂直速度，不改变速率。"],
 ["粒子垂直进入匀强磁场，轨迹半径为？",["|q|B/(mv)","mv/(|q|B)","mB/(|q|v)","|q|v/(mB)"],1,"由洛伦兹力提供向心力推导。"],
 ["正电荷与负电荷在相同条件下进入磁场，半径大小？",["一定不同","相同","负电荷半径为负","无法比较"],1,"半径由电荷量绝对值决定。"],
 ["增大粒子速度，其他条件不变，半径？",["减小","增大","不变","变为零"],1,"r与v成正比。"],
 ["周期T与速度大小的关系是？",["正比","反比","无关","平方正比"],2,"非相对论条件下T=2πm/(|q|B)，与速度无关。"],
 ["粒子速度有沿磁场方向分量时，轨迹可能为？",["直线","螺旋线","静止","抛物线必然成立"],1,"平行分量保持，垂直分量产生圆周运动，合成螺旋线。"]
 ])],
 ["化学","选择性必修1 化学反应原理",makeLesson("化学实验评价","化学实验方案评价：变量控制、现象判断与误差分析","从实验目的、变量控制、装置安全、现象证据和误差来源系统评价实验方案。","有效实验需明确自变量、因变量与控制变量；对照实验应尽量只改变一个关键条件。装置选择需考虑反应原理、气体性质、尾气处理和防倒吸；误差分析要区分系统误差与偶然误差。","审题先明确要证明的结论，再判断试剂是否能排除干扰；分析装置气密性、除杂顺序、量气或称量环节；最后写出观察指标及可能的误差方向。","实验目的→反应原理→变量控制→装置与安全→现象证据→误差方向","用排水法收集易溶于水的气体，能否准确测量其生成体积？说明理由。","气体若易溶于水，会在收集过程中溶解，测得体积偏小；应选择与气体不反应且溶解度较小的收集介质或其他测量方法。","不能准确测量；气体溶于水会导致收集量偏小。","现象支持结论前，要排除试剂自身颜色、溶解、挥发和副反应等干扰。",["未说明实验中控制了哪些变量。","把气泡、沉淀等现象直接等同于唯一结论。","误差分析只写“有误差”，不说明偏大或偏小的方向。"],"评价实验不只判断能否反应，还要看实验现象是否具有唯一性、测量过程是否损失待测物。",[
 ["对照实验设计最重要的是？",["同时改变多个条件","控制其他变量，只改变关键自变量","不设置对照","只观察颜色"],1,"控制变量有助于把结果归因于目标因素。"],
 ["易溶于水的气体用排水法收集，体积测量可能？",["偏大","偏小","一定准确","与溶解度无关"],1,"部分气体溶入水中，实际收集量偏小。"],
 ["实验结论需要重点排除？",["所有对照","干扰因素和副反应","实验记录","反应原理"],1,"排除干扰才能确保现象支持结论。"],
 ["量气装置读数前通常应注意？",["忽略液面差","使内外液面条件一致或进行液面差校正","只看颜色","加热到沸腾"],1,"压强不同会影响气体体积读数。"],
 ["尾气处理的主要考虑之一是？",["增加颜色","防止有害气体逸散并避免倒吸","提高气体密度","让反应停止"],1,"尾气装置需兼顾吸收效果和安全。"],
 ["误差分析写出方向应说明？",["只写“有误差”","哪一环节导致测量值偏大或偏小及原因","只写仪器名称","只写实验目的"],1,"明确误差传递方向，结论才有可检验性。"]
 ])],
 ["生物","必修2 遗传与进化",makeLesson("伴性遗传综合","伴性遗传：遗传系谱图与概率综合分析","利用性状分离、家系信息和性染色体传递规律判断遗传方式并计算后代概率。","伴X隐性遗传常见特点包括男性患者较多、交叉遗传、女性患者通常需获得两个致病等位基因；伴X显性遗传中，患者父亲的女儿均获得其X染色体。判断系谱图必须结合全部家系信息，不能仅凭男女比例。","先标记每代患者与性别，再尝试常染色体显隐性和伴性遗传模型；检查是否存在父传子、患者父亲与女儿的关系；最后用亲本基因型推导配子和子代概率。","系谱标注→遗传方式假设→排除矛盾→亲本基因型→配子组合→概率","某家系中患病父亲与正常母亲所生的儿子均正常，女儿均患病，最符合哪种遗传方式？","父亲把X染色体传给所有女儿，把Y染色体传给儿子；若女儿均患病而儿子不患病，符合伴X显性遗传的典型表现。","最符合伴X显性遗传。","结论需以题目给出的家系关系为依据，并注意母亲基因型可能影响子代概率。",["把父亲的X染色体传给儿子。","看到男性患者较多就直接判定伴X隐性遗传。","未写亲本基因型就直接给出概率。"],"若题目涉及不完全外显或新突变，需按题干补充条件处理，不应使用简单系谱口诀替代推理。",[
 ["父亲的X染色体通常传给？",["所有儿子","所有女儿","一半儿子","随机传给任意后代"],1,"父亲向女儿传X，向儿子传Y。"],
 ["伴X隐性遗传中，男性患者通常只需？",["一个致病等位基因位于X染色体上","两个X染色体","两个常染色体显性基因","Y染色体上的两个基因"],0,"男性通常为XY，X上隐性致病基因即可表现。"],
 ["判断遗传方式最可靠的方法是？",["只看患者性别","逐代检查所有家系关系是否符合遗传模型","只看一名患者","依据疾病名称猜测"],1,"完整家系信息能排除与检验遗传方式假设。"],
 ["伴X显性遗传的患者父亲，其女儿通常？",["均不获得致病X","均获得父亲的致病X","只有儿子获得","与父亲无关"],1,"父亲的X染色体传给所有女儿。"],
 ["遗传概率计算前应先确定？",["后代颜色","亲本基因型和配子类型","家系图大小","题目长度"],1,"基因型决定配子及子代组合。"],
 ["伴X遗传中父亲患病、儿子患病，能否据此认定父传子？",["能","不能，儿子的Y来自父亲，X来自母亲","一定是伴X显性","一定是常染色体"],1,"父亲不会把X染色体直接传给儿子。"]
 ])]
 ];
 globalThis.POCKET_PENDING_LESSON_EXPANSION_12=additions.map(([subject,bookName,lesson])=>({subject,bookName,lesson}));
 let addedLessons=0;
 const vocabRows=[
 ["afford","/əˈfɔːd/","v.","买得起；承担得起","afford to do sth.","Many families cannot afford a new car.","许多家庭买不起新车。","常接名词或不定式；常用于can/can't afford。","affordability n.","有能力或条件做某事"],
 ["analyse","/ˈænəlaɪz/","v.","分析；解析","analyse data","We need to analyse the results carefully.","我们需要仔细分析结果。","英式标准拼写analyse；美式拼写analyze。","analysis n.; analytical adj.; US analyze","分析数据"],
 ["announce","/əˈnaʊns/","v.","宣布；宣告","announce a decision","The school announced the results yesterday.","学校昨天公布了结果。","announce后可接名词，也可接that从句。","announcement n.; announcer n.","宣布一项决定"],
 ["anxiety","/æŋˈzaɪəti/","n.","焦虑；忧虑","feel anxiety about sth.","She felt anxiety before the examination.","考试前她感到焦虑。","常与about连用；形容词为anxious。","anxious adj.; anxiously adv."],
 ["apologise","/əˈpɒlədʒaɪz/","v.","道歉","apologise to sb. for sth.","He apologised to his teacher for being late.","他因迟到向老师道歉。","英式标准拼写apologise；美式拼写apologize。","apology n.; apologetic adj.; US apologize","因某事向某人道歉"],
 ["application","/ˌæplɪˈkeɪʃn/","n.","申请；应用；应用程序","make an application","Her application was accepted.","她的申请被接受了。","apply for表示申请；apply sth. to表示应用。","apply v.; applicant n.; applicable adj.","提交申请"],
 ["attract","/əˈtrækt/","v.","吸引；引起注意","attract attention","The colourful poster attracted many visitors.","这张色彩鲜艳的海报吸引了许多参观者。","attract attention表示引起注意；attract visitors表示吸引参观者。","attraction n.; attractive adj.; attractively adv.","引起注意"],
 ["aspect","/ˈæspekt/","n.","方面；层面","in many aspects","Cost is only one aspect of the problem.","成本只是这个问题的一个方面。","常用aspect of sth.。","—"],
 ["average","/ˈævərɪdʒ/","n./adj./v.","平均数；平均的；平均为","on average","On average, each student reads two books a month.","平均而言，每名学生每月读两本书。","on average表示平均而言；average也可作形容词和动词。","averagely adv.; average out phr.v.","平均而言"],
 ["assume","/əˈsjuːm/","v.","假定；承担；认为","assume that","We should not assume that everyone agrees.","我们不应假定所有人都赞同。","assume that表示假定；assume responsibility表示承担责任。","assumption n.; assumed adj."],
 ["aware","/əˈweə(r)/","adj.","意识到的；知道的","be aware of","Are you aware of the risks?","你意识到这些风险了吗？","be aware of sth.；aware后常接of。","awareness n.; unaware adj.","意识到；知道"],
 ["balance","/ˈbæləns/","n./v.","平衡；余额；使平衡","keep a balance","It is important to keep a balance between study and rest.","保持学习与休息之间的平衡很重要。","balance between A and B；balanced diet。","balanced adj.; imbalance n."],
 ["behaviour","/bɪˈheɪvjə(r)/","n.","行为；表现","behaviour pattern","The teacher praised his good behaviour.","老师表扬了他的良好表现。","英式标准拼写behaviour；美式拼写behavior；通常不可数。","behave v.; behavioural adj.; US behavioral","行为模式"],
 ["belong","/bɪˈlɒŋ/","v.","属于；应在某处","belong to","This book belongs to my sister.","这本书属于我姐姐。","belong to不用于进行时；不能用于被动语态表达所有权。","belonging n.; belongings n.pl.","属于"],
 ["beyond","/bɪˈjɒnd/","prep./adv.","在……之外；超过","beyond one's control","The problem is beyond my ability.","这个问题超出了我的能力范围。","可表示空间、时间、程度或能力范围。","—"],
 ["career","/kəˈrɪə(r)/","n.","职业；事业；生涯","career development","She plans to build a career in science.","她计划在科学领域发展事业。","区分career（职业生涯）与job（具体工作）。","—"],
 ["claim","/kleɪm/","v./n.","声称；宣称；主张","claim that","The company claims that the product is safe.","公司声称该产品是安全的。","claim不等于事实，阅读中要注意证据。","claimant n.; claimed adj."],
 ["combine","/kəmˈbaɪn/","v.","结合；联合","combine A with B","The course combines theory with practice.","这门课程把理论与实践结合起来。","combine A and/with B。","combination n.; combined adj."],
 ["comment","/ˈkɒment/","n./v.","评论；意见","comment on","The report comments on recent changes.","报告评论了近期的变化。","comment on sth.；make a comment。","commentary n.; commentator n.","对……发表评论"],
 ["complex","/ˈkɒmpleks/","adj.","复杂的；复合的","a complex problem","Climate change is a complex issue.","气候变化是一个复杂的问题。","比较级可用more complex。","complexity n.; complexly adv."],
 ["concentrate","/ˈkɒnsntreɪt/","v.","集中；专心；浓缩","concentrate on","Try to concentrate on the main idea.","尽量把注意力集中在中心思想上。","concentrate on doing sth.；名词concentration。","concentration n.; concentrated adj."],
 ["concept","/ˈkɒnsept/","n.","概念；观念","basic concept","Students should understand the basic concept first.","学生应先理解基本概念。","concept of sth.；与conception区分。","conceptual adj.; conception n.","基本概念"],
 ["confuse","/kənˈfjuːz/","v.","使困惑；混淆","confuse A with B","The two words are often confused.","这两个词经常被混淆。","confuse A with B；be confused about。","confusion n.; confused/confusing adj."],
 ["connect","/kəˈnekt/","v.","连接；联系","connect A with B","The bridge connects the two towns.","这座桥连接着两个城镇。","connect with/to；connection常用作名词。","connection n.; connected adj.","把A与B联系起来"],
 ["continue","/kənˈtɪnjuː/","v.","继续；持续","continue to do sth.","The rain continued throughout the night.","雨下了一整夜。","continue doing与continue to do通常都表示继续。","continuous adj.; continuation n.","继续做某事"],
 ["creative","/kriˈeɪtɪv/","adj.","有创造力的；创造性的","creative thinking","Children need time for creative activities.","孩子们需要时间进行创造性活动。","creative作形容词；creation指创造或作品。","create v.; creativity n.; creation n."],
 ["debate","/dɪˈbeɪt/","n./v.","辩论；讨论","debate about/over","The students debated the value of the new rule.","学生们就新规则的价值展开辩论。","debate可作名词或动词；debate whether。","debater n.; debatable adj."],
 ["deliver","/dɪˈlɪvə(r)/","v.","递送；发表；接生","deliver a speech","The speaker delivered a short speech.","演讲者发表了一段简短讲话。","deliver sth. to sb.；deliver a speech。","delivery n.; deliverer n.","发表演讲"],
 ["discover","/dɪˈskʌvə(r)/","v.","发现；发觉","discover that","Scientists discovered a new method.","科学家发现了一种新方法。","discover强调发现原本存在的事物；invent强调发明。","discovery n.; discoverer n."],
 ["enable","/ɪˈneɪbl/","v.","使能够；使成为可能","enable sb. to do sth.","The app enables students to review words anywhere.","这款应用让学生可以随时随地复习单词。","enable sb. to do sth.。","ability n.; unable adj."],
 ["encourage","/ɪnˈkʌrɪdʒ/","v.","鼓励；促进","encourage sb. to do sth.","Parents should encourage children to read.","父母应该鼓励孩子阅读。","encourage sb. to do；encourage doing。","encouragement n.; encouraging adj."],
 ["evidence","/ˈevɪdəns/","n.","证据；迹象","evidence of","There is little evidence to support the claim.","几乎没有证据支持这一说法。","通常作不可数名词；a piece of evidence。","evident adj.; evidently adv."],
 ["explore","/ɪkˈsplɔː(r)/","v.","探索；探究；考察","explore the possibility","The project explores ways to save energy.","这个项目探索节约能源的方法。","explore a topic/area/possibility。","exploration n.; explorer n."],
 ["identify","/aɪˈdentɪfaɪ/","v.","识别；确认；确定","identify the cause","The doctor identified the cause of the problem.","医生确定了问题的原因。","identify A as B；identify with表示认同。","identification n.; identity n."],
 ["independent","/ˌɪndɪˈpendənt/","adj.","独立的；自主的","be independent of","The research was carried out by an independent team.","这项研究由一个独立团队完成。","independent of；名词independence。","independence n.; independently adv."],
 ["manage","/ˈmænɪdʒ/","v.","设法做到；管理；经营","manage to do sth.","She managed to finish the report on time.","她设法按时完成了报告。","manage to do表示设法成功做到；manage doing不作同义替换。","management n.; manager n."],
 ["opportunity","/ˌɒpəˈtjuːnəti/","n.","机会；时机","an opportunity to do sth.","This is a good opportunity to practise speaking.","这是练习口语的好机会。","opportunity to do/of doing。","opportune adj."],
 ["pressure","/ˈpreʃə(r)/","n./v.","压力；施压","under pressure","Many students feel under pressure before exams.","许多学生考前感到有压力。","pressure作“压力”时常不可数；put pressure on。","press v.; pressured adj."],
 ["recognize","/ˈrekəɡnaɪz/","v.","认出；认识到；承认","recognize the importance of","We should recognize the importance of sleep.","我们应该认识到睡眠的重要性。","英式拼写为recognise；recognize that。","recognition n.; recognizable adj."],
 ["reflect","/rɪˈflekt/","v.","反映；反射；认真思考","reflect on","The poem reflects the writer's feelings.","这首诗反映了作者的情感。","reflect on sth.表示认真思考；reflect light表示反射光。","reflection n.; reflective adj."],
 ["replace","/rɪˈpleɪs/","v.","替换；取代；放回","replace A with B","You can replace the old battery with a new one.","你可以用新电池替换旧电池。","replace A with B；不能说replace by在主动结构中表达同一关系。","replacement n.; replaceable adj."],
 ["resource","/rɪˈzɔːs/","n.","资源；资料；办法","natural resources","Water is one of our most valuable natural resources.","水是我们最宝贵的自然资源之一。","常用resources表示资源；resourceful表示足智多谋。","resourceful adj."],
 ["responsible","/rɪˈspɒnsəbl/","adj.","负责的；有责任心的","be responsible for","Everyone is responsible for keeping the classroom clean.","每个人都有责任保持教室整洁。","be responsible for sth./doing sth.。","responsibility n.; responsibly adv."],
 ["solution","/səˈluːʃn/","n.","解决办法；溶液","a solution to","We need to find a solution to the problem.","我们需要找到解决这个问题的办法。","solution to sth.；化学语境中也表示溶液。","solve v.; solvable adj."],
 ["specific","/spəˈsɪfɪk/","adj.","具体的；特定的","specific information","Please give a specific example.","请给出一个具体例子。","specific to表示特有的；名词specifics常指详情。","specifically adv.; specification n."]
 ];
 const seen=new Set(VOCAB.map(x=>String(x.word).toLowerCase()));
 let addedWords=0;
 for(const row of vocabRows){
  const [word,phonetic,pos,meaning,collocation,example,translation,note,family,collocationTranslation]=row;
  const key=word.toLowerCase();if(seen.has(key))continue;
  const forms=family||"—";
  VOCAB.push({word,phonetic,pos,meaning,forms,family:forms==="—"?[]:forms.split(/;\s*/),collocations:[collocation],collocationTranslations:[collocationTranslation||"搭配释义待复核"],example,translation,note,scope:"2025版普通高中英语课标词汇表已核验词项"});
  seen.add(key);addedWords++;
 }
 const phraseRows=[
 ["be responsible for","对……负责；是……的原因","Each of us is responsible for protecting the environment.","我们每个人都有责任保护环境。","后接名词或动名词。"],
 ["be aware of","意识到；知道","We should be aware of the importance of saving water.","我们应该意识到节约用水的重要性。","aware为形容词，后接of。"],
 ["take responsibility for","为……承担责任","Everyone should take responsibility for their choices.","每个人都应该为自己的选择承担责任。","responsibility为名词，注意拼写。"],
 ["make an effort to do","努力做某事","She made an effort to understand the new idea.","她努力理解这个新观点。","make an effort to do sth.。"],
 ["have access to","有机会使用；可以接触","All students should have access to the library.","所有学生都应该有机会使用图书馆。","access通常为不可数名词。"],
 ["in comparison with","与……相比","In comparison with last year, sales have increased.","与去年相比，销售额有所增长。","comparison为名词。"],
 ["be likely to do","可能做某事","The plan is likely to succeed.","这个计划很可能成功。","likely既可作表语，也可作定语。"],
 ["play a role in","在……中发挥作用","Parents play an important role in children's education.","父母在孩子的教育中发挥重要作用。","role前可用important、key等修饰。"],
 ["pay attention to","注意；关注","Pay attention to the words in bold.","注意黑体标出的单词。","to为介词，后接名词或动名词。"],
 ["in the long run","从长远来看","Reading every day is helpful in the long run.","从长远来看，每天阅读是有帮助的。","常用于议论文结尾或论证。"],
 ["come to a conclusion","得出结论","We should examine the facts before coming to a conclusion.","得出结论前，我们应该检查事实。","conclusion前常用a；come to a conclusion that...。"],
 ["take measures to do","采取措施做某事","The city has taken measures to reduce pollution.","这座城市已采取措施减少污染。","measure作措施时常用复数measures。"],
 ["be concerned about","担心；关心","Many people are concerned about climate change.","许多人关心气候变化。","concerned可作形容词。"],
 ["contribute to","促成；有助于；向……投稿","Regular exercise contributes to good health.","定期锻炼有助于身体健康。","to是介词，后接名词或动名词。"],
 ["make a difference","产生影响；有作用","Small actions can make a difference.","小小的行动也能产生影响。","常用于强调行动价值。"],
 ["keep in mind","记住；牢记","Keep in mind that practice takes time.","记住，练习需要时间。","keep in mind后可接that从句。"],
 ["be equipped with","配备有；装备有","The laboratory is equipped with modern instruments.","实验室配备了现代化仪器。","被动结构be equipped with。"],
 ["in response to","回应；作为对……的回应","The school changed its plan in response to the students' needs.","学校回应学生的需求，调整了计划。","response为名词，动词为respond to。"]
 ];
 const phraseSeen=new Set(PHRASES.map(x=>String(x.phrase).toLowerCase()));
 let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){
  const key=phrase.toLowerCase();if(phraseSeen.has(key))continue;
  PHRASES.push({phrase,meaning,example,translation,note});phraseSeen.add(key);addedPhrases++;
 }
 globalThis.POCKET_EXPANSION_12_STATS={addedLessons,addedWords,addedPhrases};
})();
