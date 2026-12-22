/* 第十五批：六科知识拓展、英语词汇与词组。 */
const POCKET_MORE_LESSONS_10 = [
{subject:"语文",book:"选择性必修下册",chapter:"古代诗文综合阅读",title:"文言文断句：语意层次、句式标志与虚词",level:"核心进阶",summary:"综合利用谓语、虚词、对话标志和对称结构判断停顿，避免只凭现代语感断句。",theory:"先通读全文确定人物和话题；再找“曰、云、谓”等引语标志，识别“者、也、矣、乎、焉”等语气词；结合主谓宾、并列、转折、因果和承接关系判断停顿。固定结构“者……也”“何……之有”可作句法线索。",formula:"语境→句意→句法→虚词→修辞结构→回读验证",q:"“人非生而知之者孰能无惑惑而不从师其为惑也终不解矣”如何断句？",analysis:"“者”后句意完整；“孰能无惑”是反问；后两句承接，末尾“矣”收束语气。",answer:"人非生而知之者，孰能无惑？惑而不从师，其为惑也，终不解矣。",mistakes:["见虚词就机械断开。","把主谓结构拆散。","不结合上下文判断人物和话题。"],extension:"断句常与翻译、文意理解联动；若两种断法都通顺，优先检查句法完整性和上下文照应。",quiz:[
["“者……也”最常见的句式功能？",["被动句","判断句","倒装句","省略句"],1,"“者……也”常构成判断句。"],
["文言断句第一步应当？",["按字数均分","通读全文理解大意","看到“而”就停顿","只找句末虚词"],1,"语境和句意是句法断句的基础。"],
["“孰能无惑”属于？",["陈述","反问","祈使","命令"],1,"“孰”表谁，构成反问。"],
["哪项不适合作为机械断句依据？",["谓语结构","对话标志","语意层次","每隔五字停顿"],3,"文言句子长短不一，不能按字数机械切分。"],
["断句后最重要的复核方式？",["只数句号","回读检查句意和句法","删去虚词","改写成白话照抄"],1,"回读能检查语意、句法和上下文照应。"],
["遇到“曰”字常需重点判断？",["颜色","引语起止","数量单位","韵脚"],1,"“曰”常提示对话或引用内容。"]
]},
{subject:"数学",book:"选择性必修第三册",chapter:"概率综合",title:"条件概率与贝叶斯公式：信息更新与反向推断",level:"高阶挑战",summary:"掌握条件概率、全概率公式和贝叶斯公式，理解基准率对判断的影响。",theory:"P(A|B)=P(AB)/P(B)。若A₁…Aₙ互斥且构成样本空间，P(B)=ΣP(Aᵢ)P(B|Aᵢ)。贝叶斯公式P(Aₖ|B)=P(Aₖ)P(B|Aₖ)/P(B)。注意P(A|B)与P(B|A)通常不同。",formula:"P(A|B)=P(AB)/P(B)；P(Aₖ|B)=P(Aₖ)P(B|Aₖ)/P(B)",q:"患病率1%，检测灵敏度99%，无病者假阳性率5%。检测阳性后真正患病的概率是多少？",analysis:"P(阳性)=0.01×0.99+0.99×0.05=0.0594；阳性且患病概率0.0099，后验概率=0.0099/0.0594=1/6。",answer:"约16.7%。低患病率下，假阳性人数会明显影响阳性结果的可信度。",mistakes:["把P(阳性|患病)误当成P(患病|阳性)。","忘记列全所有原因类别。","忽略基准概率。"],extension:"医学筛查、垃圾邮件识别和质量检测都涉及基准率；灵敏度高不代表阳性样本中真阳性比例一定高。",quiz:[
["P(A|B)的定义？",["P(A)/P(B)","P(AB)/P(B)","P(B)/P(A)","P(A)+P(B)"],1,"条件概率为交事件概率除以条件事件概率。"],
["A与B独立且概率非零，则？",["P(A|B)=P(A)","P(A|B)=P(B)","P(AB)=0","P(A∪B)=1"],0,"独立意味着B发生不改变A的概率。"],
["贝叶斯公式主要用于？",["由原因推结果","由结果更新原因概率","求数列通项","判断单调性"],1,"贝叶斯公式用于反向推断。"],
["全概率公式中的事件组应当？",["互斥且覆盖样本空间","两两相同","概率为零","只能两个事件"],0,"它们构成完备事件组。"],
["P(A|B)与P(B|A)？",["总相等","一般不相等","互为倒数","和为1"],1,"二者条件不同，不能混淆。"],
["若Q为已观察到的证据，贝叶斯更新需考虑？",["先验概率与似然","只看样本大小","只看结果名称","忽略其他可能原因"],0,"后验概率由先验概率和证据似然共同决定。"]
]},
{subject:"英语",book:"选择性必修第二册",chapter:"读后续写",title:"读后续写：情节链、人物弧光与语言衔接",level:"高阶挑战",summary:"从原文冲突和人物性格出发设计续写，保持人物、时态、视角和情节逻辑一致。",theory:"先读两段首句确定续写边界；梳理人物目标、冲突、关键物件和情绪变化；每段设置核心事件，按“行动—反应—细节—结果”展开；结尾回应主题或伏笔。时态、人称通常沿用原文。",formula:"承接伏笔→触发行动→冲突变化→情绪转折→主题回扣",q:"原文写主人公害怕公开演讲，续写却突然写他毫无准备地成为演讲冠军，问题是什么？",analysis:"人物转变缺少铺垫，情节与原文冲突脱节。应设置练习、他人支持或主动克服恐惧的过程。",answer:"人物弧光缺乏因果铺垫；应让行动和心理变化逐步发生，并回应原文冲突。",mistakes:["只追求反转，忽略人物动机。","突然更换时态、人称或叙述视角。","结尾强行升华，与前文事件无关。"],extension:"用动作、对话和感官细节表现情绪，少用连续抽象情绪词；每个新情节都应回答“为什么此时发生”。",quiz:[
["续写最重要的基础原则？",["另起故事","与原文人物和情节连贯","必须用生僻词","结尾一定反转"],1,"续写要承接原文，而不是另写故事。"],
["两段首句最直接的作用？",["限定续写方向和起点","要求改变时态","提供全部结局","可以忽略"],0,"首句是续写边界和情节组织依据。"],
["人物性格明显变化时应当？",["不作解释","安排可信事件和心理过程","直接跳到结局","删除原文冲突"],1,"人物弧光需要事件和心理变化支撑。"],
["伏笔的主要作用？",["制造无关细节","为后续情节提供依据","增加词数","替代主题"],1,"伏笔让后续发展自然可信。"],
["哪种表达更适合表现紧张？",["He was very nervous重复三次","His fingers trembled as he stepped forward.","He felt nervous and nervous.","Nervous was the room."],1,"动作细节能具体呈现情绪。"],
["续写结尾较好的处理方式？",["突然出现无关人物","回应前文冲突或主题","只写The end","加入无铺垫的奇迹"],1,"结尾应收束主线并回应前文。"]
]},
{subject:"物理",book:"选择性必修第二册",chapter:"电磁感应综合",title:"电磁感应：楞次定律、法拉第定律与能量转化",level:"高阶挑战",summary:"从磁通量变化判断感应电流方向，再用法拉第定律求感应电动势，并联系能量守恒。",theory:"磁通量Φ=BS cosθ（θ为磁场与面积法线夹角）。平均感应电动势E=n|ΔΦ|/Δt。先判断原磁场方向和磁通量变化趋势，再判断感应磁场方向，最后用右手定则确定电流方向。导体棒切割磁感线且满足垂直条件时E=BLv。",formula:"Φ=BS cosθ；E=n|ΔΦ|/Δt；E=BLv",q:"线圈磁通量在0.2 s内由0.04 Wb均匀减小到0.01 Wb，线圈匝数100，平均感应电动势多大？",analysis:"E=n|ΔΦ|/Δt=100×0.03/0.2=15 V。",answer:"15 V。",mistakes:["把磁场变化与磁通量变化混为一谈。","楞次定律只判断方向，不直接给大小。","忘记匝数或时间单位。"],extension:"闭合电路中I=E/R；维持导体棒匀速运动的外力做功转化为电能和焦耳热。",quiz:[
["磁通量表达式？",["BS sinθ","BS cosθ","B/S","S/B"],1,"θ为磁场与面积法线夹角。"],
["感应电动势大小与什么有关？",["磁通量变化率","磁通量绝对值","线圈质量","导线颜色"],0,"法拉第定律关注磁通量变化率。"],
["楞次定律中的阻碍指？",["阻碍磁通量变化趋势","阻止一切磁场","阻止线圈运动","电流永远为零"],0,"感应磁场反抗原磁通量变化，而非简单阻止运动。"],
["线圈匝数变为2倍，磁通量变化率不变，电动势？",["减半","不变","变为2倍","变为4倍"],2,"感应电动势与匝数成正比。"],
["电磁感应过程的能量来源通常是？",["凭空产生","外力做功或其他能量转化","质量减少","电荷消失"],1,"能量转化遵守能量守恒定律。"],
["磁通量不变时，线圈中是否产生感应电动势？",["一定产生","不会由磁通量变化引起","必然短路","只由线圈匝数决定"],1,"感应电动势由磁通量变化引起。"]
]},
{subject:"化学",book:"必修第二册",chapter:"化学反应限度",title:"化学平衡：平衡常数、浓度商与移动方向",level:"高阶挑战",summary:"利用浓度商Q与平衡常数K比较判断反应方向，理解温度对平衡常数的影响。",theory:"对aA+bB⇌cC+dD，K=c(C)^c·c(D)^d/[c(A)^a·c(B)^b]，纯固体和纯液体不写入。Q<K时正向进行，Q>K时逆向进行，Q=K时达到平衡。改变浓度通常改变Q而不改变K；改变温度会改变K。",formula:"Q<K：正向；Q>K：逆向；Q=K：平衡",q:"某可逆反应在一定温度下K=4，某时刻Q=1，体系将如何变化？",analysis:"Q<K，产物相对不足，反应向正反应方向进行，直至Q=K。",answer:"向正反应方向进行。",mistakes:["把催化剂当作改变K的因素。","将纯固体写入平衡常数表达式。","混淆Q和K的作用。"],extension:"催化剂同时改变正逆反应速率，缩短达到平衡的时间，但不改变平衡组成和K。",quiz:[
["化学平衡常数K只由什么决定？",["浓度","压强","温度","催化剂"],2,"一定反应的K只与温度有关。"],
["若Q<K，反应将？",["正向进行","逆向进行","立即停止","无法判断"],0,"正向反应使Q增大至K。"],
["平衡常数表达式中通常不写入？",["气体","溶液溶质","纯固体和纯液体","气态产物"],2,"纯固体和纯液体活度视为常数。"],
["加入催化剂通常会？",["改变K","改变平衡组成","加快达到平衡但不改变组成","只加快正反应"],2,"催化剂同时加快正逆反应。"],
["改变温度可能改变K，原因是？",["温度影响平衡状态","改变元素种类","改变原子核","质量消失"],0,"温度是影响平衡常数的因素。"],
["Q=K说明体系？",["正向停止而逆向继续","达到化学平衡","没有任何反应","反应物完全耗尽"],1,"正逆反应速率相等，体系处于动态平衡。"]
]},
{subject:"生物",book:"选择性必修1 稳态与调节",chapter:"内环境稳态",title:"体液调节：血糖平衡与负反馈",level:"高阶挑战",summary:"分析胰岛素、胰高血糖素对血糖的调节，理解负反馈和激素靶细胞特异性。",theory:"血糖升高时，胰岛β细胞分泌胰岛素增加，促进组织摄取、利用和储存葡萄糖；血糖降低时，胰岛α细胞分泌胰高血糖素增加，促进肝糖原分解等。激素需与靶细胞相应受体结合。",formula:"血糖↑→胰岛素↑→摄取/利用/合成糖原↑→血糖下降；血糖↓→胰高血糖素↑→肝糖原分解↑→血糖上升",q:"进食后血糖升高，哪种激素变化最直接有助于降低血糖？",analysis:"胰岛β细胞分泌胰岛素增加，促进细胞摄取和利用葡萄糖，并促进合成糖原。",answer:"胰岛素分泌增加。",mistakes:["认为胰高血糖素降低血糖。","把肝糖原和肌糖原作用混淆。","忽略激素需要与靶细胞受体结合。"],extension:"糖尿病可能与胰岛素分泌不足或组织细胞对胰岛素反应异常有关，血糖调节涉及多个器官和激素。",quiz:[
["降低血糖的主要激素？",["胰高血糖素","胰岛素","肾上腺素","甲状腺激素"],1,"胰岛素促进组织利用和储存葡萄糖。"],
["胰高血糖素主要由哪类细胞分泌？",["α细胞","β细胞","红细胞","神经元"],0,"胰岛α细胞分泌胰高血糖素。"],
["血糖升高后胰岛素增加属于？",["负反馈调节","正反馈无限放大","无反馈","遗传漂变"],0,"胰岛素使血糖回落，抑制原来的偏离。"],
["胰岛素发挥作用通常需要？",["靶细胞相应受体","细胞壁","叶绿体","抗体替代"],0,"激素通过与靶细胞受体结合传递信号。"],
["肌糖原分解是否直接用于维持血糖？",["通常不能直接释放葡萄糖入血","一定大量释放","永不分解","转化为胰岛素"],0,"骨骼肌不能像肝脏那样直接向血液释放大量葡萄糖。"],
["负反馈调节的主要意义？",["放大偏离","抑制偏离并维持稳态","停止所有代谢","改变遗传物质"],1,"负反馈有助于将生理指标维持在相对稳定范围。"]
]}
];
const POCKET_VOCAB_ROUND2 = [
["accurate","/ˈækjərət/","adj.","准确的；精确的","accuracy n. 准确性；accurately adv. 准确地","accurate information；be accurate in","Please make sure the figures are accurate.","请确保这些数字准确无误。","accurate强调结果正确；precise强调精密细致。"],
["achieve","/əˈtʃiːv/","v.","实现；达到；取得","achievement n. 成就；achievable adj. 可实现的","achieve a goal；achieve success","She worked hard to achieve her goal.","她努力实现自己的目标。","常接目标、结果或成就。"],
["adapt","/əˈdæpt/","v.","适应；改编","adaptation n. 适应；改编；adaptable adj. 适应性强的","adapt to change；adapt a novel","Children adapt quickly to new environments.","孩子们能很快适应新环境。","adapt to表示适应；adapt...for表示为某用途改编。"],
["adopt","/əˈdɒpt/","v.","采用；采纳；收养","adoption n. 采用；收养","adopt a method；adopt a child","The school adopted a new teaching method.","学校采用了一种新的教学方法。","adopt是采纳；adapt是适应。"],
["approach","/əˈprəʊtʃ/","n./v.","方法；途径；接近","approachable adj. 平易近人的","an approach to learning；approach a problem","We need a different approach to the problem.","我们需要用不同的方法解决这个问题。","名词后常接介词to。"],
["assume","/əˈsjuːm/","v.","假定；认为；承担","assumption n. 假设","assume that；make an assumption","Do not assume that everyone agrees with you.","不要想当然地认为每个人都同意你。","常引出未经证实的假设。"],
["available","/əˈveɪləbl/","adj.","可获得的；有空的","availability n. 可用性","be available to；be available for","The report is available online.","这份报告可以在线获取。","资源可用，也可表示人有空。"],
["benefit","/ˈbenɪfɪt/","n./v.","益处；使受益","beneficial adj. 有益的；beneficiary n. 受益者","benefit from；be beneficial to","Students benefit from regular practice.","学生能从定期练习中受益。","benefit from表示从……中受益。"],
["challenge","/ˈtʃælɪndʒ/","n./v.","挑战；质疑","challenging adj. 有挑战性的","face a challenge；challenge an idea","Learning a language can be challenging.","学习一门语言可能很有挑战性。","也可指对观点提出质疑。"],
["claim","/kleɪm/","v./n.","声称；主张；索赔","claimant n. 申请人","claim that；make a claim","The article claims that the plan will work.","文章声称这个计划会奏效。","需区分作者主张与已证实事实。"],
["complex","/ˈkɒmpleks/","adj.","复杂的；复合的","complexity n. 复杂性","a complex issue；complex system","Climate change is a complex issue.","气候变化是一个复杂的问题。","常指多个部分相互关联。"],
["conclude","/kənˈkluːd/","v.","得出结论；结束","conclusion n. 结论；conclusive adj. 确定性的","conclude that；in conclusion","The evidence led us to conclude that the theory was correct.","证据使我们得出该理论正确的结论。","conclude from表示从……得出结论。"],
["conduct","/kənˈdʌkt/","v./n.","实施；进行；行为","conductor n. 指挥；导体；conductive adj. 导电的","conduct research；conduct an experiment","The team conducted an experiment.","团队进行了一项实验。","动词重音在后，名词重音在前。"],
["confirm","/kənˈfɜːm/","v.","证实；确认","confirmation n. 证实","confirm a result；confirm that","Further tests confirmed the result.","进一步的测试证实了这一结果。","强调用证据或正式方式确认。"],
["consequence","/ˈkɒnsɪkwəns/","n.","结果；后果","consequent adj. 随之发生的；consequently adv. 因此","as a consequence；face the consequences","Every choice has consequences.","每个选择都有后果。","可指中性结果，也可指负面后果。"],
["consume","/kənˈsjuːm/","v.","消耗；消费；吃喝","consumer n. 消费者；consumption n. 消耗","consume energy；consume resources","Transport consumes a large amount of energy.","交通运输消耗大量能源。","可用于能源、时间和食物。"],
["contribute","/kənˈtrɪbjuːt/","v.","贡献；促成；投稿","contribution n. 贡献；contributor n. 贡献者","contribute to；make a contribution","Exercise contributes to better health.","运动有助于改善健康。","to是介词，后接名词或动名词。"],
["decline","/dɪˈklaɪn/","v./n.","下降；拒绝","declining adj. 下降的","a decline in；decline an invitation","The number of visitors declined last year.","去年游客数量下降了。","作“拒绝”时较正式。"],
["define","/dɪˈfaɪn/","v.","定义；界定；使明确","definition n. 定义；definite adj. 明确的","define a term；be defined as","The term is difficult to define precisely.","这个术语很难精确定义。","强调界定含义。"],
["efficient","/ɪˈfɪʃnt/","adj.","效率高的；有能力的","efficiency n. 效率；efficiently adv.","an efficient method；energy-efficient","This is a more efficient way to save time.","这是更有效率的节省时间的方法。","强调以较少资源获得较好结果。"],
["establish","/ɪˈstæblɪʃ/","v.","建立；确立；证实","establishment n. 建立","establish a system；establish that","The research established a clear link between the two factors.","研究证实了这两个因素之间的明确联系。","可表示建立机构，也可表示证实事实。"],
["evidence","/ˈevɪdəns/","n.","证据；迹象","evident adj. 明显的；evidently adv.","evidence of；provide evidence","There is little evidence to support the claim.","几乎没有证据支持这一说法。","通常作不可数名词，不说an evidence。"],
["factor","/ˈfæktə(r)/","n.","因素；要素","factorial adj. 阶乘的","a key factor；factor in","Cost is an important factor in the decision.","成本是这项决策中的一个重要因素。","factor in表示把某因素考虑在内。"],
["function","/ˈfʌŋkʃn/","n./v.","功能；作用；运转","functional adj. 功能性的","function as；perform a function","The heart functions as a pump.","心脏起到泵的作用。","function as表示充当；数学中也指函数。"],
["identify","/aɪˈdentɪfaɪ/","v.","识别；确认；找出","identification n. 识别；identity n. 身份","identify a problem；identify with","The first step is to identify the cause.","第一步是找出原因。","注意identify与identity词性不同。"],
["indicate","/ˈɪndɪkeɪt/","v.","表明；暗示；指出","indication n. 迹象；indicator n. 指示物","indicate that；an indicator of","The results indicate a steady improvement.","结果表明情况在稳步改善。","学术阅读中常表示证据显示。"],
["involve","/ɪnˈvɒlv/","v.","涉及；包含；使参与","involvement n. 参与；involved adj. 相关的","involve doing；be involved in","The project involves working with local communities.","这个项目需要与当地社区合作。","involve后接动名词。"],
["maintain","/meɪnˈteɪn/","v.","维持；保养；主张","maintenance n. 维护","maintain balance；maintain that","It is important to maintain a healthy balance.","保持健康的平衡很重要。","也可表示坚持某种观点。"],
["occur","/əˈkɜː(r)/","v.","发生；出现；被想到","occurrence n. 发生","occur to sb.；occur frequently","The idea occurred to me during the discussion.","我在讨论时想到了这个主意。","occur to sb.表示某人突然想到。"],
["policy","/ˈpɒləsi/","n.","政策；方针；保险单","policymaker n. 政策制定者","education policy；a policy on","The government introduced a new policy.","政府出台了一项新政策。","policy与politics不要混淆。"],
["require","/rɪˈkwaɪə(r)/","v.","需要；要求","requirement n. 要求","require sb. to do；require doing","The job requires careful attention.","这项工作需要认真细致。","require doing可表示某事需要被做。"],
["respond","/rɪˈspɒnd/","v.","回应；作出反应","response n. 回应；responsive adj. 反应积极的","respond to；in response to","The system responds quickly to changes.","这个系统对变化反应迅速。","respond to中的to是介词。"],
["significant","/sɪɡˈnɪfɪkənt/","adj.","重要的；显著的；有意义的","significance n. 重要性；significantly adv.","a significant change；be significant to","There was a significant increase in sales.","销售额出现了显著增长。","研究语境中也可指统计学显著。"],
["strategy","/ˈstrætədʒi/","n.","策略；战略","strategic adj. 战略性的","develop a strategy；learning strategy","A clear strategy can make learning more effective.","明确的策略能让学习更有效。","强调为目标制定整体计划。"],
["vary","/ˈveəri/","v.","变化；不同","various adj. 各种各样的；variety n. 多样性","vary from...to...；vary in","Prices vary from one shop to another.","不同商店的价格各不相同。","vary表示变化；various表示多种。"],
["whereas","/ˌweərˈæz/","conj.","然而；而；鉴于","—","A whereas B","Some people prefer working alone, whereas others enjoy teamwork.","有些人喜欢独自工作，而另一些人喜欢团队合作。","常用于对比两个事实。"]
];
for(const row of POCKET_VOCAB_ROUND2){const [word,phonetic,pos,meaning,forms,collocations,example,translation,note]=row;if(!VOCAB.some(x=>x.word.toLowerCase()===word.toLowerCase()))VOCAB.push({word,phonetic,pos,meaning,forms,family:[forms],collocations:collocations.split("；"),example,translation,note,collocationTranslations:[]});}
const POCKET_PHRASES_ROUND2=[
["be responsible for sth.","对……负责","Everyone is responsible for keeping the classroom clean.","每个人都有责任保持教室整洁。","responsible后接for。"],
["be aware of sth.","意识到；知道","We should be aware of the risks.","我们应该意识到这些风险。","aware是形容词，后接of。"],
["be likely to do sth.","很可能做某事","The plan is likely to succeed.","这个计划很可能成功。","也可用It is likely that...。"],
["be supposed to do sth.","应该做某事；按规定应当","Students are supposed to arrive on time.","学生应该准时到达。","常表示规则、期待或约定。"],
["make progress in sth.","在某方面取得进步","She has made great progress in English.","她的英语取得了很大进步。","progress通常为不可数名词。"],
["pay attention to sth.","注意；关注","Pay attention to the instructions.","注意这些说明。","to是介词，后接名词或动名词。"],
["put forward a suggestion","提出建议","He put forward a useful suggestion.","他提出了一条有用的建议。","也可表示提出观点或计划。"],
["carry out an experiment","进行实验","The students carried out an experiment in the lab.","学生们在实验室做了一项实验。","强调执行实验或任务。"],
["come up with an idea","想出一个主意","She came up with a creative idea.","她想出了一个有创意的主意。","后接想法、方案或答案。"],
["in terms of sth.","就……而言；从……角度","The city has improved in terms of public transport.","这座城市在公共交通方面有所改善。","用于限定讨论角度。"],
["as a result of sth.","由于；作为……的结果","The match was cancelled as a result of heavy rain.","由于大雨，比赛取消了。","后接名词或名词短语。"],
["there is no doubt that...","毫无疑问……","There is no doubt that practice improves skill.","毫无疑问，练习能提高技能。","that引导同位语从句。"],
["would rather do sth. than do sth.","宁愿做……也不愿做……","I would rather read than watch television.","我宁愿阅读也不愿看电视。","would rather后接动词原形。"],
["prevent sb. from doing sth.","阻止某人做某事","The rain prevented us from playing outside.","下雨使我们无法在户外玩耍。","from在被动语态中通常保留。"]
];
for(const row of POCKET_PHRASES_ROUND2){const [phrase,meaning,example,translation,note]=row;if(!PHRASES.some(x=>x.phrase.toLowerCase()===phrase.toLowerCase()))PHRASES.push({phrase,meaning,example,translation,note});}

/* 第三批英语词汇：补齐阅读、写作和学术语境中的常见核心词。 */
const POCKET_VOCAB_ROUND3 = [
["annual","/ˈænjuəl/","adj.","每年的；年度的","annually adv. 每年；anniversary n. 周年纪念","annual report；annual event","The school holds an annual science fair.","学校每年举办一次科学展。","annual强调每年发生一次或按年度统计。"],
["apparent","/əˈpærənt/","adj.","明显的；表面上的","apparently adv. 显然；表面上","it is apparent that；apparent difference","It soon became apparent that the plan needed changes.","很快就明显看出这个计划需要调整。","apparent可表示看起来明显，也可表示表面如此。"],
["appeal","/əˈpiːl/","n./v.","吸引力；呼吁；上诉","appealing adj. 有吸引力的","appeal to sb.；make an appeal","The idea appeals to many young people.","这个想法吸引了许多年轻人。","appeal to表示对某人有吸引力，也可表示诉诸。"],
["appreciate","/əˈpriːʃieɪt/","v.","欣赏；感激；理解","appreciation n. 欣赏；感激；appreciative adj. 感激的","appreciate doing；appreciate the value of","I would appreciate hearing your opinion.","如能听听你的意见，我将不胜感激。","appreciate后接名词或动名词，不接不定式。"],
["aspect","/ˈæspekt/","n.","方面；外观","—","in every aspect；a key aspect of","Safety is an important aspect of the design.","安全是这项设计的一个重要方面。","常用于说明问题的不同侧面。"],
["attempt","/əˈtempt/","n./v.","尝试；企图","attempted adj. 未遂的；尝试过的","attempt to do；make an attempt","She attempted to solve the problem in another way.","她尝试用另一种方法解决问题。","attempt to do表示试图做某事。"],
["attitude","/ˈætɪtjuːd/","n.","态度；看法","—","attitude to/towards；change one's attitude","A positive attitude can help us face difficulties.","积极的态度能帮助我们面对困难。","常与to或towards搭配。"],
["circumstance","/ˈsɜːkəmstəns/","n.","情况；环境；境况","circumstantial adj. 依情况而定的","under the circumstances；in any circumstances","Under the circumstances, we had to change our plan.","在这种情况下，我们不得不改变计划。","常用复数circumstances表示境况。"],
["community","/kəˈmjuːnəti/","n.","社区；群体；共同体","communal adj. 公共的；community-based adj. 以社区为基础的","local community；community service","The project benefits the local community.","这个项目使当地社区受益。","可指地理社区，也可指有共同特征的人群。"],
["competition","/ˌkɒmpəˈtɪʃn/","n.","竞争；比赛","compete v. 竞争；competitor n. 竞争者；competitive adj. 有竞争力的","face competition；enter a competition","Healthy competition can encourage improvement.","良性竞争能够促进进步。","competition既指竞争过程，也指比赛活动。"],
["confidence","/ˈkɒnfɪdəns/","n.","信心；信任","confident adj. 自信的；confidently adv. 自信地","have confidence in；build confidence","Practice helped her build confidence.","练习帮助她建立了信心。","confidence in表示对……有信心。"],
["conflict","/ˈkɒnflɪkt/","n./v.","冲突；矛盾；抵触","conflicting adj. 冲突的","conflict with；a conflict between","The two reports contain conflicting information.","这两份报告包含相互矛盾的信息。","名词重音通常在前，动词重音通常在后。"],
["constant","/ˈkɒnstənt/","adj./n.","持续的；恒定的；常数","constantly adv. 不断地；constancy n. 恒定","constant change；remain constant","The temperature remained constant throughout the test.","整个测试过程中温度保持恒定。","数学和科学语境中也表示常数。"],
["convenient","/kənˈviːniənt/","adj.","方便的；便利的","convenience n. 方便；inconvenient adj. 不方便的","be convenient for；at one's convenience","Online learning is convenient for many students.","在线学习对许多学生来说很方便。","通常说It is convenient for sb.，不说人本身is convenient。"],
["creative","/kriˈeɪtɪv/","adj.","有创造力的；创造性的","create v. 创造；creation n. 创造；creativity n. 创造力","creative thinking；a creative solution","Creative thinking helps us solve unfamiliar problems.","创造性思维能帮助我们解决陌生问题。","creative描述具有创造性的事物或人。"],
["critical","/ˈkrɪtɪkl/","adj.","批判性的；关键的；危急的","critic n. 评论家；criticize v. 批评；criticism n. 批评","critical thinking；be critical to","Critical thinking requires careful evaluation of evidence.","批判性思维需要认真评估证据。","critical不总是负面批评，也可表示关键的。"],
["despite","/dɪˈspaɪt/","prep.","尽管；虽然","—","despite the fact that；despite doing","Despite the rain, the event continued.","尽管下雨，活动仍继续进行。","介词，后接名词、代词或动名词，不直接接完整句。"],
["distinguish","/dɪˈstɪŋɡwɪʃ/","v.","区分；辨别；使有别于","distinction n. 区别；distinct adj. 明显不同的","distinguish A from B；distinguish between","It is important to distinguish facts from opinions.","区分事实与观点很重要。","常用distinguish A from B。"],
["emphasize","/ˈemfəsaɪz/","v.","强调；着重指出","emphasis n. 强调；emphatic adj. 强调的","emphasize the importance of；emphasize that","The teacher emphasized the importance of clear evidence.","老师强调了清晰证据的重要性。","emphasize后可接that从句。"],
["improve","/ɪmˈpruːv/","v.","改善；提高；改进","improvement n. 改进；improved adj. 改善的","improve skills；improve on","Regular feedback can improve writing skills.","定期反馈能够提高写作能力。","improve on表示在原有基础上改进。"],
["increase","/ɪnˈkriːs/","v./n.","增加；增长","increasing adj. 增长的；increasingly adv. 越来越","increase by；increase to；an increase in","The population increased by five percent.","人口增加了百分之五。","increase by表示增加幅度；increase to表示达到的数值。"],
["individual","/ˌɪndɪˈvɪdʒuəl/","n./adj.","个人；个体；单独的","individually adv. 单独地；individuality n. 个性","individual differences；each individual","The needs of each individual should be considered.","每个人的需求都应得到考虑。","可作名词，也可作形容词。"],
["influence","/ˈɪnfluəns/","n./v.","影响；影响力","influential adj. 有影响力的","have an influence on；influence a decision","Friends can influence the choices we make.","朋友会影响我们的选择。","influence作动词时直接接宾语，不加on。"],
["instead","/ɪnˈsted/","adv.","代替；反而","instead of prep. 代替；而不是","instead of doing；do sth. instead","We took the train instead of driving.","我们没有开车，而是乘坐火车。","instead单独使用；instead of后接名词或动名词。"],
["issue","/ˈɪʃuː/","n./v.","问题；议题；发行","—","address an issue；a serious issue","The report discusses an important social issue.","这份报告讨论了一个重要的社会议题。","issue常指需要讨论或处理的问题。"]
];
for(const row of POCKET_VOCAB_ROUND3){const [word,phonetic,pos,meaning,forms,collocations,example,translation,note]=row;if(!VOCAB.some(x=>x.word.toLowerCase()===word.toLowerCase()))VOCAB.push({word,phonetic,pos,meaning,forms,family:[forms],collocations:collocations.split("；"),example,translation,note,collocationTranslations:[]});}
