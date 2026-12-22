/* 第十三批：六科专题补课、2025高中词表核验词和高频词块。 */
(function(){
 const L=(...args)=>{
  const [chapter,title,summary,concept,theory,formula,q,analysis,answer]=args;
  let mistakes,extension,rawQuiz;
  if(Array.isArray(args[9])){[mistakes,extension,rawQuiz]=args.slice(9,12);}
  else{mistakes=args[10];extension=args[11];rawQuiz=args[12];}
  const quiz=(Array.isArray(rawQuiz)?rawQuiz:[]).map(x=>Array.isArray(x)?{q:x[0],options:x[1],answer:x[2],explain:x[3]}:x);
  return {chapter,title,level:"核心进阶",summary,concept,theory,formula,example:{q,analysis,answer},mistakes,extension,quiz};
 };
 const rows=[
 ["语文","必修下册",L("语言文字运用","语言文字运用：句式选择、衔接连贯与标点表达","综合考查句式变换、语段衔接、标点功能和表达效果，提升在真实语境中准确表达的能力。","句式选择影响信息焦点和语气；衔接要关注话题一致、指代明确、逻辑顺序与关联词照应；标点不仅表示停顿，还能提示层次、语气和引用关系。","做语段衔接题先确定话题中心，再看代词指向、时间顺序、因果转折和前后照应；句式变换要保持原意，避免主语偷换或重点偏移；标点判断须结合句法结构，不能只凭停顿长短。","话题一致→指代明确→逻辑顺序→关联照应→语意通顺","将“因为材料不完整，所以目前无法得出确定结论”改为突出“目前无法得出确定结论”的句式，并说明表达效果。","可改为“目前无法得出确定结论，因为材料还不完整”。把结论置于句首，突出判断结果；原因后置，形成先结论后解释的表达顺序。","先确认句式变换不改变逻辑关系，再指出信息焦点如何变化。",["只调整词序，造成因果关系改变。","衔接题只看关联词，不核对指代对象。","标点题只凭朗读停顿，不分析句法层次。"],"语言题应回到完整语境中检验，避免把单句语法规则机械套用到语段。",[
 ["语段衔接最应优先考虑？",["字数相同","话题一致与逻辑顺序","句子长短一致","修辞越多越好"],1,"语段首先要保证话题连续、逻辑关系清晰。"],
 ["句式变换最基本的要求是？",["改变原意","保持原意并调整表达重点","删去所有关联词","改变陈述对象"],1,"变换句式要保持原意，改变的是结构或表达焦点。"],
 ["“因此”通常提示？",["转折","因果结果","并列","选择"],1,"“因此”常引出由前文原因或条件推出的结果。"],
 ["指代不明常见问题是？",["代词指向不清","句子太短","标点太少","词语都很熟悉"],0,"指代对象不明确会破坏语义衔接。"],
 ["标点使用判断应主要依据？",["朗读停顿长短","句法结构、语意层次和语气","字数是否相同","是否押韵"],1,"标点需要同时考虑结构、语意和语气。"]
 ])],
 ["数学","选择性必修第一册",L("圆锥曲线综合","圆锥曲线：弦长、中点弦与定点定值问题","综合运用直线与圆锥曲线联立、韦达定理、弦长公式和中点关系处理综合题。","直线与圆锥曲线联立后通常得到一元二次方程，两交点坐标可用根与系数关系表示；弦长可通过两点距离或斜率公式求得；中点弦常结合两根之和、两根之差消去交点坐标。","设直线方程并与曲线方程联立，先检查判别式保证有两个交点，再用韦达定理表达横坐标之和与积；求中点、弦长或定值时，优先利用对称关系化简，避免直接展开大量高次项。","联立方程→判别式→韦达关系→中点/弦长→参数化简","直线y=kx+m与圆x²+y²=r²相交于A、B两点，写出弦AB的长度表达式。","圆心到直线的距离d=|m|/√(k²+1)。弦长由直角三角形关系得到AB=2√(r²-d²)，需满足d<r。","AB=2√(r²-m²/(k²+1))，且|m|<r√(k²+1)。","先检查直线与曲线是否相交，再求弦长；不能漏掉判别式或距离条件。",["把切线情况也当成两个不同交点。","联立后忽略判别式。","弦长公式漏掉斜率或法向量带来的系数。"],"处理中点弦问题时可用点差法：分别代入两个交点坐标，再相减以消去二次项。",[
 ["直线与圆有两个不同交点的条件是？",["圆心到直线距离大于半径","距离小于半径","距离等于半径","距离为零才可以"],1,"两个不同交点要求圆心到直线距离小于半径。"],
 ["直线与圆锥曲线联立成一元二次方程后，判别式主要用于？",["判断交点个数","判断斜率是否为零","求圆心","判断函数奇偶性"],0,"判别式决定方程是否有两个不同实根。"],
 ["弦长问题常用的基本方法是？",["只求两个根的乘积","两点距离或圆心到弦的距离","只看曲线焦点","只用函数单调性"],1,"弦长可以通过端点距离或垂径关系求出。"],
 ["中点弦问题常用哪种技巧？",["点差法","配方法只能用于一元一次方程","忽略交点坐标","只令斜率为零"],0,"点差法可利用两交点关系消去二次项。"],
 ["求参数范围时，应先验证？",["方程是否有符合条件的实交点","参数一定为整数","直线必须过原点","曲线一定是圆"],0,"参数必须满足题目要求的交点存在性和几何条件。"]
 ])],
 ["英语","必修第三册",L("完形填空","完形填空：上下文复现、逻辑关系与词义辨析","通过语篇整体理解、词汇搭配、指代复现和逻辑关系确定空格答案，避免逐空孤立猜词。","完形填空考查语篇意义和词汇在语境中的恰当使用。线索包括同义复现、反义对照、因果、转折、递进、指代、固定搭配和情感态度。","先快速通读把握人物、事件和语气；再逐空判断词性与语义角色；遇到转折、因果标志要回看前后句；最后通读全文检查时态、人称、搭配和情感一致性。","全文主旨→空格语法角色→上下文线索→固定搭配→全文复核","短文：Mia was nervous before her first speech. Her teacher smiled and told her to take a deep breath. The advice helped her ____ calm and speak clearly. 选项：A remain B borrow C waste D hide。","helped her后接动词原形；remain calm表示保持冷静，符合上下文语义。","A remain。","先检查语法位置，再用前后语境验证，不要只凭某个单词熟悉度选择。",["忽略空格前后的词性要求。","只看相邻单词，忽略整段情节。","不检查固定搭配和逻辑连接。"],"若两个选项语法都通顺，回到全文判断哪一个更符合人物态度、事件发展和作者语气。",[
 ["完形填空最有效的第一步是？",["不读文章直接填","快速通读了解语篇大意","只看选项长度","先查每个单词"],1,"整体理解能为各空建立语境。"],
 ["however通常提示？",["因果","转折","举例","时间先后"],1,"however表示转折，后文常与前文形成对照。"],
 ["“helped her ____ calm”最合适的是？",["remain","remains","remained","remaining"],0,"help sb. do sth.中help后可接省略to的不定式。"],
 ["两个选项都符合语法时，应？",["随便选","结合上下文语义和全文逻辑比较","选字母靠前的","选最长的"],1,"完形填空不仅考语法，更考查语篇语义。"],
 ["做完全部空格后应？",["立即提交不再检查","通读全文检查搭配、时态和逻辑","只数答案字母","删去连接词"],1,"全文复核能发现局部正确但整体不连贯的答案。"]
 ])],
 ["物理","选择性必修第二册",L("电磁感应综合","电磁感应综合：动生电动势、能量与闭合电路","把导体切割磁感线、电路关系和能量转化结合起来，分析感应电流、安培力和外力做功。","导体棒垂直切割磁感线且速度与磁场、棒方向两两垂直时，动生电动势E=BLv；闭合电路电流I=E/R总；棒受到安培力F=BIL，常与外力平衡或形成减速过程。电磁感应中的机械能可转化为电能和焦耳热。","明确导体棒运动方向与磁场方向，先判断感应电流方向，再列E=BLv和闭合电路欧姆定律；根据安培力判断运动状态；最后用能量守恒核对外力功、动能变化和焦耳热。","E=BLv；I=E/R总；F=BIL；P电=I²R","长度L的导体棒以速度v垂直切割磁感应强度B的匀强磁场，回路总电阻为R，求感应电流大小。","棒产生动生电动势E=BLv，回路电流由闭合电路欧姆定律I=E/R得到。","I=BLv/R。","需明确R是回路总电阻；若电源或内阻也存在，必须纳入总电阻。",["把导体棒自身电阻当作回路全部电阻。","忽略安培力对运动的阻碍作用。","只列电路方程，不检查能量守恒。"],"若棒做变速运动，电动势和电流随速度改变，需结合牛顿第二定律建立动态方程。",[
 ["导体棒垂直切割磁感线产生的动生电动势是？",["BLv","B/Lv","Lv/B","Bv/L²"],0,"在相互垂直条件下E=BLv。"],
 ["回路电流应使用？",["I=ER","I=E/R总","I=R/E","I=E+R"],1,"电流等于电动势除以回路总电阻。"],
 ["导体棒受到的安培力方向通常？",["总是促进原运动","阻碍相对运动变化","始终向上","与电流无关"],1,"楞次定律体现感应效应阻碍引起它的变化。"],
 ["电磁感应中能量转化常见形式是？",["机械能转化为电能和内能","能量凭空产生","电能全部消失","动能不发生变化"],0,"外力做功可转化为电能及焦耳热。"],
 ["计算回路电流时遗漏导线或电阻会造成？",["总电阻判断错误","磁场方向改变","电荷量变成零","法拉第定律失效"],0,"应把回路中所有串联电阻纳入R总。"]
 ])],
 ["化学","选择性必修1 化学反应原理",L("速率平衡综合","化学反应原理综合：速率、平衡与转化率","综合判断浓度、温度、压强和催化剂对反应速率及平衡的影响，区分平衡移动与速率变化。","反应速率描述化学反应进行的快慢；平衡移动描述平衡组成的变化。催化剂通常改变反应速率，不改变平衡常数和最终平衡组成；温度会改变平衡常数，浓度与压强改变体系组成但不直接改变K。","先写出反应方程式并判断气体计量数变化；分析条件改变时速率和正逆反应速率的变化，再用勒夏特列原理判断平衡移动；计算转化率时统一物质的量或浓度基准。","转化率=已转化量/起始量×100%；K只随温度改变","可逆反应达到平衡后加入催化剂，平衡转化率是否改变？","催化剂同时加快正逆反应速率，使体系更快达到平衡，但不改变平衡常数，也不改变给定初始条件下的平衡组成。","平衡转化率不因加入催化剂而改变，但达到平衡所需时间缩短。","必须区分“达到平衡的快慢”和“平衡时的组成”。",["误认为催化剂使平衡向正反应方向移动。","把增大浓度与改变平衡常数混为一谈。","没有比较反应前后气体计量数便判断压强影响。"],"讨论温度影响时先判断反应吸热还是放热；讨论压强时先看气体物质的量是否发生变化。",[
 ["催化剂通常能改变？",["平衡常数","达到平衡的时间","平衡转化率","反应焓变"],1,"催化剂加快反应速率，但不改变平衡常数和平衡组成。"],
 ["平衡常数K主要受什么影响？",["温度","催化剂","容器颜色","搅拌方式"],0,"平衡常数只随温度改变。"],
 ["增加反应物浓度，通常首先改变？",["反应速率和反应商","平衡常数K","反应焓","元素种类"],0,"浓度变化会影响速率和反应商，从而可能引起平衡移动。"],
 ["压强对平衡的影响需要重点比较？",["溶液颜色","反应前后气体物质的量","固体颜色","催化剂质量"],1,"只有气体计量数变化时，压强变化才可能引起平衡移动。"],
 ["转化率的计算基准是？",["已转化量与起始量之比","平衡量与容器体积之比","生成物与催化剂之比","正反应速率与逆反应速率之比"],0,"转化率必须以反应物起始量为基准。"]
 ])],
 ["生物","选择性必修1 稳态与调节",L("实验设计与变量控制","实验设计：变量控制、对照设置与结果预测","以生物实验为情境，区分自变量、因变量和无关变量，设计对照并预测结果。","自变量是实验者主动改变的因素，因变量是观察或测量的结果，无关变量需保持一致。对照实验通过设置对照组建立比较基础；重复实验有助于减少偶然误差。","明确实验目的和假设，确定可操作的自变量及可测量因变量；列出温度、光照、材料状态等无关变量并控制一致；设置空白或条件对照；规定重复次数和记录方式；最后依据假设预测结果。","实验目的→变量识别→对照设置→重复与测量→结果预测","研究不同光照强度对幼苗光合速率的影响，除光照强度外还应控制哪些条件？","应保持幼苗种类与长势、温度、二氧化碳浓度、水分、测量时间和光源光谱等条件一致，并设置合理重复。","控制植物材料、温度、二氧化碳浓度、水分和测量条件一致，只改变光照强度。","实验设计要让组间差异尽量只来自自变量，避免多个变量同时改变。",["把因变量写成实验者主动改变的因素。","对照组缺少明确的实验条件。","未控制温度、材料状态等无关变量。"],"预测结果时要写出可测量的指标，并说明结果如何支持或不支持假设，不能只写“有影响”。",[
 ["实验者主动改变的因素是？",["自变量","因变量","无关变量","随机误差"],0,"自变量由实验者设置不同水平。"],
 ["实验中测量并记录的结果是？",["自变量","因变量","无关变量","控制变量"],1,"因变量是实验要观察的响应结果。"],
 ["设置对照组的主要目的是？",["增加题目难度","提供比较基础以判断自变量作用","让实验组不生长","代替重复实验"],1,"对照能帮助识别实验结果是否由目标变量引起。"],
 ["多个无关变量应如何处理？",["随意变化","尽量保持一致","全部不记录","只改变其中一半"],1,"控制无关变量可减少干扰。"],
 ["重复实验的一个主要作用是？",["确保结果永不变化","降低偶然误差并检验结果稳定性","改变自变量定义","取代对照组"],1,"重复实验有助于判断结果是否稳定可靠。"]
 ])]
 ];
 globalThis.POCKET_PENDING_LESSON_EXPANSION_13=rows;
 const vocab=[
 ["campus","/ˈkæmpəs/","n.","校园；校区","on campus","Students can borrow books from the library on campus.","学生可以在校园图书馆借书。","on campus表示在校园内；campus life表示校园生活。","campus life n.","在校园里"],
 ["category","/ˈkætəɡəri/","n.","类别；种类","fall into a category","The books fall into three main categories.","这些书分为三个主要类别。","category的复数为categories；常与of连用。","categorise v.; categorical adj.","归入某一类别"],
 ["characteristic","/ˌkærəktəˈrɪstɪk/","n./adj.","特征；典型的","a characteristic of","Curiosity is a characteristic of young children.","好奇心是幼儿的一个特点。","characteristic of表示……的特征；注意与character区分。","character n.; characterise v.","……的特征"],
 ["charity","/ˈtʃærəti/","n.","慈善；慈善机构","a charity event","The students organised a charity event for local children.","学生们为当地儿童组织了一场慈善活动。","可表示慈善事业或慈善机构；复数charities。","charitable adj.; charity worker n.","慈善活动"],
 ["collect","/kəˈlekt/","v.","收集；领取；接走","collect information","The team collected information from several sources.","团队从多个来源收集了信息。","collect information/data；注意名词collection。","collection n.; collector n.","收集信息"],
 ["complete","/kəmˈpliːt/","v./adj.","完成；完整的","complete a task","Please complete the form before Friday.","请在星期五之前填完表格。","complete作动词表示完成；形容词表示完整的。","completion n.; completely adv.","完成一项任务"],
 ["complicated","/ˈkɒmplɪkeɪtɪd/","adj.","复杂的；难懂的","a complicated process","The process is more complicated than it first appears.","这个过程比最初看起来更复杂。","complicated常描述问题、过程或关系；近义词complex。","complicate v.; complication n.","复杂的过程"],
 ["component","/kəmˈpəʊnənt/","n.","组成部分；部件","a key component of","Trust is a key component of a good relationship.","信任是良好关系的重要组成部分。","component常指构成整体的一个部分。","component-based adj.","……的关键组成部分"],
 ["condition","/kənˈdɪʃn/","n./v.","条件；状况；使适应","under certain conditions","Plants grow differently under different conditions.","植物在不同条件下生长情况不同。","condition可表示条件、状态；on condition that表示条件是。","conditional adj.; conditioner n.","在某些条件下"],
 ["cooperate","/kəʊˈɒpəreɪt/","v.","合作；协作","cooperate with","The two schools cooperate on a science project.","两所学校合作开展一个科学项目。","cooperate with sb.；cooperate on a project。","cooperation n.; cooperative adj.","与……合作"],
 ["crisis","/ˈkraɪsɪs/","n.","危机；危急关头","a serious crisis","The country faced a serious economic crisis.","这个国家面临一场严重的经济危机。","单数crisis，复数crises。","crisis-hit adj.","严重危机"],
 ["crucial","/ˈkruːʃl/","adj.","至关重要的；决定性的","be crucial to","Good communication is crucial to teamwork.","良好的沟通对团队合作至关重要。","be crucial to/for；to为介词时后接名词或动名词。","crucially adv.","对……至关重要"],
 ["dedicate","/ˈdedɪkeɪt/","v.","奉献；致力于；把……题献给","dedicate oneself to","She dedicated herself to helping disadvantaged children.","她致力于帮助处境不利的儿童。","dedicate oneself to中的to是介词，后接名词或动名词。","dedication n.; dedicated adj.","致力于做某事"],
 ["digital","/ˈdɪdʒɪtl/","adj.","数字的；数码的","digital technology","Digital technology has changed the way we learn.","数字技术改变了我们的学习方式。","digital device指数字设备；反义语境常见analogue。","digit n.; digitally adv.","数字技术"],
 ["disappear","/ˌdɪsəˈpɪə(r)/","v.","消失；不见","disappear from","The sun disappeared behind the clouds.","太阳消失在云层后面。","disappear是不及物动词；不能直接接宾语。","appearance n.; disappearance n.","从……消失"],
 ["display","/dɪˈspleɪ/","v./n.","展示；陈列；显示","display information","The screen displays the latest information.","屏幕显示最新信息。","display可作动词和名词；display sth. on the screen。","displayed adj.","显示信息"],
 ["expert","/ˈekspɜːt/","n./adj.","专家；熟练的","an expert in","She is an expert in environmental science.","她是环境科学方面的专家。","expert in/on sth.；expert at doing sth.。","expertise n.","某领域的专家"],
 ["initial","/ɪˈnɪʃl/","adj./n.","最初的；首字母","initial stage","The initial results were encouraging.","最初的结果令人鼓舞。","initially adv.表示起初；initials表示姓名首字母。","initially adv.; initiate v.","最初阶段"],
 ["insist","/ɪnˈsɪst/","v.","坚持；坚决要求","insist on doing","He insisted on checking the figures again.","他坚持要再次核对数字。","insist on doing；insist that后从句语气依语义和用法而定。","insistence n.; insistent adj.","坚持做某事"],
 ["inspire","/ɪnˈspaɪə(r)/","v.","鼓舞；激励；启发","inspire sb. to do","Her story inspired me to keep trying.","她的故事激励我继续努力。","inspire sb. to do sth.；inspire confidence表示增强信心。","inspiration n.; inspiring/inspired adj.","激励某人做某事"],
 ["introduce","/ˌɪntrəˈdjuːs/","v.","介绍；引进；提出","introduce sb. to","Let me introduce you to our new teacher.","让我把你介绍给我们的新老师。","introduce A to B；introduce a new rule表示引入新规则。","introduction n.; introductory adj.","把某人介绍给……"],
 ["local","/ˈləʊkl/","adj./n.","当地的；地方的；当地居民","local community","The project supports the local community.","这个项目支持当地社区。","local area表示当地地区；locals作名词可指当地居民。","locally adv.; locality n.","当地社区"],
 ["major","/ˈmeɪdʒə(r)/","adj./n./v.","主要的；重大的；专业；主修","a major problem","Lack of sleep can become a major problem for students.","睡眠不足可能成为学生面临的一个重大问题。","major in表示主修；major difference表示重大差异。","majority n.; majorly adv.","重大问题"]
 ];
 const seen=new Set(VOCAB.map(x=>x.word.toLowerCase()));let addedWords=0;
 for(const [word,phonetic,pos,meaning,collocation,example,translation,note,family,collocationTranslation] of vocab){
  if(seen.has(word.toLowerCase()))continue;
  const fam=family.split(/;\s*/);
  VOCAB.push({word,phonetic,pos,meaning,forms:family,family:fam,collocations:[collocation],collocationTranslations:[collocationTranslation],example,translation,note,scope:"2025版普通高中英语课程标准词汇表核验"});
  seen.add(word.toLowerCase());addedWords++;
 }
 const phraseRows=[
 ["be capable of doing sth.","有能力做某事","She is capable of solving the problem on her own.","她有能力独自解决这个问题。","capable是形容词，of为介词，后接名词或动名词。"],
 ["under certain conditions","在某些条件下","The reaction takes place only under certain conditions.","这种反应只在某些条件下发生。","conditions常用复数，表示具体条件。"],
 ["in good condition","状况良好","The old bridge is still in good condition.","这座旧桥状况仍然良好。","condition在此表示状态。"],
 ["take ... into consideration","把……考虑在内","We should take the cost into consideration.","我们应该把成本考虑在内。","consideration为名词；也可说take account of。"],
 ["in particular","尤其；特别","I like science, physics in particular.","我喜欢科学，尤其是物理。","常用于强调某一具体对象。"],
 ["make progress","取得进步","She has made great progress in spoken English.","她的英语口语取得了很大进步。","progress通常作不可数名词，不说a progress。"],
 ["have confidence in","对……有信心","You should have confidence in your own ability.","你应该对自己的能力有信心。","confidence为名词；形容词为confident。"],
 ["keep a record of","记录；保存……的记录","The students kept a record of daily temperatures.","学生们记录了每天的气温。","record可作名词或动词。"],
 ["as a result of","由于；作为……的结果","The match was cancelled as a result of heavy rain.","由于大雨，比赛取消了。","后接名词或名词短语；as a result后接结果句。"],
 ["be involved in","参与；涉及","Many students were involved in the volunteer work.","许多学生参与了志愿工作。","involved为过去分词形容词，后接in。"],
 ["attach importance to","重视","Schools should attach importance to students' mental development.","学校应重视学生的心理发展。","to是介词，后接名词或动名词。"],
 ["be in charge of","负责；主管","She is in charge of the school library.","她负责学校图书馆。","in charge of表示负责；in the charge of表示由……负责。"],
 ["compared with","与……相比","Compared with last term, his writing has improved.","与上学期相比，他的写作有了进步。","过去分词短语常作状语。"],
 ["make a contribution to","为……作出贡献","Everyone can make a contribution to the community.","每个人都能为社区作出贡献。","to为介词，后接名词或动名词。"],
 ["be dedicated to doing","致力于做某事","The team is dedicated to protecting local wildlife.","这个团队致力于保护当地野生动物。","to是介词，后接动名词。"]
 ];
 const phraseSeen=new Set(PHRASES.map(x=>x.phrase.toLowerCase()));let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){
  if(phraseSeen.has(phrase.toLowerCase()))continue;
  PHRASES.push({phrase,meaning,example,translation,note});phraseSeen.add(phrase.toLowerCase());addedPhrases++;
 }
 globalThis.POCKET_EXPANSION_13_STATS={addedLessons:rows.length,addedWords,addedPhrases};
})();
