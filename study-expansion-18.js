/* 第十八批：六科专题补充、英语词汇与词块；全部按教材册次追加并去重。 */
(function(){
 const Q=(q,options,answer,explain)=>({q,options,answer,explain});
 const rows=[
 {subject:"语文",book:"选择性必修中册",lesson:{chapter:"文学类文本阅读",title:"小说叙事视角与人物塑造：限制性视角、细节和伏笔",level:"核心进阶",summary:"辨析叙事视角，结合细节描写、人物言行和伏笔照应分析人物形象及表达效果。",concept:"全知视角能展示多个角色和较广阔的信息；有限视角通常跟随某一人物，信息受其认知限制。人物塑造可通过语言、动作、心理、肖像、环境烘托和侧面描写完成。",theory:"先判断叙述者掌握的信息范围，再找人物在关键情境中的言行；细节分析要联系前后文，伏笔需指出前文暗示与后文照应的具体内容。",formula:"叙事视角→信息范围→人物言行细节→情节照应→主题效果",example:{q:"小说始终跟随主人公的观察，只写他看到和听到的内容。分析这种视角的作用。",analysis:"信息范围受主人公认知限制，读者与人物同步获取信息，容易形成悬念，也增强现场感。",answer:"采用有限视角，使叙述更贴近主人公的感受，限制读者掌握的信息，增强真实感与悬念。"},mistakes:["只写“生动形象”，不解释视角如何影响信息。","把人物性格标签当成文本证据。","将伏笔与普通细节混为一谈。"],extension:"答题时可将“视角特点”和“阅读效果”分开表述，再用具体叙事信息证明。",quiz:[Q("有限视角的典型特点是？",["叙述者知道所有人物的一切","信息受某一人物认知限制","没有叙述者","只能写景"],1,"有限视角通常依附某个人物的感知范围。"),Q("伏笔分析必须指出？",["作者籍贯","前文暗示与后文照应","段落字数","标点数量"],1,"伏笔需要前后文形成可验证的照应。"),Q("人物侧面描写可以通过？",["他人评价和环境反应","只列人物姓名","删除情节","只写天气"],0,"他人反应、环境烘托可从侧面表现人物。"),Q("分析细节描写应联系？",["上下文和人物处境","字体大小","书本价格","题目序号"],0,"细节意义取决于具体语境。"),Q("有限视角常带来的效果是？",["信息完全透明","增强悬念和代入感","取消人物心理","必然使用倒叙"],1,"读者随人物逐步获知信息，悬念和代入感可能增强。")]}},
 {subject:"数学",book:"选择性必修第二册",lesson:{chapter:"数列与数学归纳法",title:"数学归纳法：递推证明、归纳假设与严谨闭环",level:"高阶挑战",summary:"掌握数学归纳法的两个步骤，理解归纳假设的使用边界，避免只验证若干项就下结论。",concept:"证明对所有正整数n成立的命题，通常先验证起始值，再假设n=k时命题成立，并据此推出n=k+1时也成立。两个步骤缺一不可。",theory:"明确命题P(n)；验证起始情形；写出归纳假设；在推导中明确调用P(k)；完成P(k+1)并说明归纳结论。不能把待证结论直接当作已知。",formula:"P(1)成立；P(k)⇒P(k+1)；因此对所有n≥1，P(n)成立",example:{q:"用数学归纳法证明1+2+…+n=n(n+1)/2，归纳步骤的关键是什么？",analysis:"假设前k项和为k(k+1)/2，再加上第k+1项，化简为(k+1)(k+2)/2。",answer:"明确假设P(k)成立，并在加上k+1后推出P(k+1)，完成从k到k+1的逻辑递推。"},mistakes:["只验证n=1、2、3就认为证明完成。","归纳步骤没有使用归纳假设。","起始值与命题适用范围不一致。"],extension:"归纳法证明的是整数范围内的递推逻辑，不是经验归纳；书写时要把假设、推导和结论分段表达。",quiz:[Q("数学归纳法的第一步通常是？",["假设所有n成立","验证起始值","直接写结论","求导"],1,"必须先验证命题的起始情形。"),Q("归纳假设指？",["假设P(k)成立","假设P(k+1)成立","假设结论错误","假设变量为实数"],0,"归纳步骤以P(k)为条件推出下一项。"),Q("归纳步骤必须推出？",["P(k-1)","P(k+1)","P(0)","任意实数情形"],1,"核心是由k成立推出k+1成立。"),Q("只验证前五项能否证明对所有正整数成立？",["能","不能","只要数列递增就能","只要结果为整数就能"],1,"有限个例子不能替代一般证明。"),Q("归纳证明中最容易出现的逻辑错误是？",["写出起始值","把待证的P(k+1)当作已知","使用等式变形","说明归纳结论"],1,"不能循环论证，必须从归纳假设严格推出下一步。")]}},
 {subject:"英语",book:"选择性必修第四册",lesson:{chapter:"写作与语法综合",title:"非谓语动词作状语：逻辑主语、时态与语态",level:"核心进阶",summary:"根据主句主语判断非谓语动词的逻辑关系，区分主动、被动、先后和伴随。",concept:"现在分词通常表示主动或进行；过去分词通常表示被动或完成；不定式常表示目的或尚未发生的动作。非谓语作状语时，其逻辑主语通常与主句主语一致。",theory:"先找主句主语，再判断该主语与动作是主动还是被动；比较两个动作发生先后；若逻辑主语不一致，应使用独立主格等结构，不能悬垂修饰。",formula:"主动/进行：doing；被动/完成：done；目的/将来：to do；先于主句且主动：having done",example:{q:"改写：Because she was encouraged by her teacher, she entered the competition.（使用非谓语）",analysis:"主句主语she是encourage的承受者，因此用过去分词encouraged作原因状语。",answer:"Encouraged by her teacher, she entered the competition."},mistakes:["主句主语与分词逻辑主语不一致。","把被动关系误写成doing。","忽略动作先后，混用having done与doing。"],extension:"非谓语作状语常考原因、时间、条件、让步和伴随；先判断逻辑关系，再考虑句意和语序。",quiz:[Q("“Seen from the hill, the city looks beautiful.”中Seen表示？",["主动进行","被动关系","目的","将来"],1,"city是被看的对象，使用过去分词。"),Q("表示目的最常见的非谓语形式是？",["to do","being done","having done","done"],0,"不定式常作目的状语。"),Q("主句主语主动发出同时发生的动作，常用？",["doing","done","to have been done","being"],0,"主动且通常同时发生可用现在分词。"),Q("“Having finished the work, he went home.”表达？",["动作晚于回家","先完成工作再回家","被动关系","目的"],1,"having done强调分词动作先于谓语动作。"),Q("非谓语作状语时首先应检查？",["句子长度","逻辑主语和主动被动关系","标点颜色","名词数量"],1,"逻辑主语和语态是选择形式的关键。")]}},
 {subject:"物理",book:"选择性必修第二册",lesson:{chapter:"交变电流",title:"变压器与远距离输电：理想关系、损耗和效率",level:"核心进阶",summary:"掌握理想变压器电压、电流与匝数关系，分析输电功率、线路损耗和提高效率的方法。",concept:"理想变压器满足U₁/U₂=n₁/n₂，输入输出功率近似相等，因此I₁/I₂=n₂/n₁。输电线路损耗为P损=I²R，升高输电电压可在相同功率下减小电流。",theory:"先区分升压或降压变压器；用匝数比求电压，再由功率守恒求电流；远距离输电要区分发电端、输电线和用户端，线路损耗按电流平方计算。",formula:"U₁/U₂=n₁/n₂；P₁≈P₂；P损=I²R；P=UI",example:{q:"输送功率一定，输电电压提高为原来的10倍，线路电阻不变，线路损耗变为多少？",analysis:"P=UI，功率一定时电流变为原来的1/10；P损=I²R，因此损耗变为1/100。",answer:"变为原来的1/100。"},mistakes:["把电压比和电流比写成同方向。","忽略线路损耗与电流平方成正比。","将理想变压器关系直接用于直流电路。"],extension:"变压器依靠变化磁通量实现能量传递，稳定直流不能在副线圈持续产生感应电压。",quiz:[Q("理想变压器电压比等于？",["电流比","匝数比","电阻比","频率比"],1,"U₁/U₂=n₁/n₂。"),Q("理想变压器输入功率与输出功率关系？",["输入大于输出","近似相等","输出恒为零","与负载无关且不相等"],1,"理想模型忽略能量损耗。"),Q("线路损耗公式是？",["IR","I²R","U²R","P/U"],1,"焦耳热功率为I²R。"),Q("输送功率一定时升高电压会使电流？",["增大","减小","不变","变为零"],1,"由P=UI可知电压增大则电流减小。"),Q("普通变压器不能直接持续变换稳定直流的原因是？",["直流电压太高","磁通量不变化","线圈没有电阻","电流方向固定所以无磁场"],1,"稳定直流产生稳定磁通量，不会持续感应电压。")]}},
 {subject:"化学",book:"选择性必修1 化学反应原理",lesson:{chapter:"电化学基础",title:"电解池与电镀：电极判断、电子流向和产物分析",level:"核心进阶",summary:"根据外接电源判断阴阳极，掌握电子与离子移动方向，分析水溶液电解产物和电镀原理。",concept:"电解池中阳极接电源正极，发生氧化反应；阴极接负极，发生还原反应。电子经外电路移动，溶液中由离子定向移动导电。电镀时待镀件作阴极，镀层金属通常作阳极。",theory:"先标明电源正负极，再判断两极；比较离子放电条件；书写半反应并检查原子和电荷守恒；电镀时还要识别电解质中含有镀层金属离子。",formula:"阳极：氧化；阴极：还原；阴极得电子，阳极失电子",example:{q:"用铜作阳极、铁制品作阴极，以含Cu²⁺溶液电镀铁制品，阴极发生什么反应？",analysis:"铁制品接负极作阴极，Cu²⁺在阴极得到电子析出铜。",answer:"Cu²⁺+2e⁻→Cu，铜沉积在铁制品表面。"},mistakes:["把电解池阳极误认为负极。","把电子在电解质溶液中的移动写成直接穿过溶液。","电镀时把待镀件接成阳极。"],extension:"电解池的阳极一定发生氧化、阴极一定发生还原；电极材料是否参与反应取决于材料活泼性和电解条件。",quiz:[Q("电解池阳极发生？",["还原","氧化","中和","沉淀"],1,"阳极发生失电子的氧化反应。"),Q("电解池阴极连接电源？",["正极","负极","两极同时","不接电源"],1,"阴极接负极，发生还原。"),Q("电镀时待镀金属制品通常作？",["阳极","阴极","盐桥","电源"],1,"待镀件作阴极，金属离子在其表面还原析出。"),Q("电解质溶液导电依靠？",["电子在溶液中自由穿行","阴阳离子定向移动","原子整体移动","光子移动"],1,"溶液中由离子移动导电。"),Q("Cu²⁺得到电子生成Cu属于？",["氧化","还原","水解","取代"],1,"得到电子是还原反应。")]}},
 {subject:"生物",book:"选择性必修2 生物与环境",lesson:{chapter:"生态系统的稳定性",title:"生态系统稳定性：抵抗力、恢复力与负反馈调节",level:"核心进阶",summary:"区分抵抗力稳定性和恢复力稳定性，理解生物多样性、营养结构及负反馈对生态系统稳定的作用。",concept:"抵抗力稳定性指生态系统抵抗外界干扰并保持原状的能力；恢复力稳定性指受破坏后恢复到原状的能力。负反馈调节可使系统偏离后逐步回归相对稳定状态。",theory:"分析稳定性时先判断干扰发生后系统是否偏离，再判断抵抗变化的能力或恢复速度；营养结构复杂、生物种类较多通常有助于提高抵抗力，但不能简单认为任何情况下都越复杂越稳定。",formula:"干扰发生→系统偏离→负反馈调节→偏差减小→相对稳定",example:{q:"某草原遭受短期干旱后，降雨恢复，植被逐步恢复。主要体现哪种稳定性？",analysis:"系统先受到干扰而偏离原状态，随后逐步恢复，强调恢复能力。",answer:"恢复力稳定性。"},mistakes:["把抵抗力稳定性与恢复力稳定性混淆。","认为生态系统稳定意味着物种和数量完全不变。","忽略环境条件对稳定性的限制。"],extension:"生态系统稳定是动态平衡而非静止；人类活动改变关键物种或环境条件，可能打破原有反馈关系。",quiz:[Q("抵抗力稳定性强调？",["受干扰后恢复速度","抵抗外界干扰并保持原状","物种数量永远不变","能量不流动"],1,"抵抗力关注抵抗干扰的能力。"),Q("恢复力稳定性强调？",["受破坏后恢复原状的能力","完全不受干扰","食物链长度","光合作用速率"],0,"恢复力关注系统受损后的恢复能力。"),Q("负反馈调节通常使系统偏差？",["不断扩大","逐渐减小","完全消失且永不波动","与调节无关"],1,"负反馈能抑制偏离，维持相对稳定。"),Q("生态系统稳定通常属于？",["静态不变","动态平衡","没有能量流动","没有物质循环"],1,"生态系统在波动中维持相对稳定。"),Q("判断稳定性类型时，若题干强调“抵抗干旱影响”，更侧重？",["抵抗力稳定性","恢复力稳定性","遗传漂变","群落演替终点"],0,"抵抗干扰本身对应抵抗力稳定性。")]}}
 ];
 let addedLessons=0;
 for(const row of rows){
  const subject=CURRICULUM[row.subject];if(!subject)continue;
  const book=subject.books.find(b=>b.name===row.book);
  if(!book)throw new Error("第十八批找不到教材册次："+row.subject+" / "+row.book);
  if(book.lessons.some(x=>x.title===row.lesson.title))continue;
  book.lessons.push(row.lesson);addedLessons++;
 }
 const wordRows=[
 ["abandonment","n.","/əˈbændənmənt/","放弃；遗弃","The abandonment of the project caused concern.","项目的放弃引起了担忧。","abandon sth.；abandon doing sth.","abandon v.; abandoned adj."],
 ["absolute","adj.","/ˈæbsəluːt/","绝对的；完全的","There is no absolute answer to this question.","这个问题没有绝对的答案。","absolute confidence；absolute silence","absolutely adv.; absoluteness n."],
 ["absorb","v.","/əbˈzɔːb/","吸收；理解；使专注","Plants absorb water through their roots.","植物通过根部吸收水分。","absorb information；be absorbed in","absorption n.; absorbed adj."],
 ["abstract","adj./n.","/ˈæbstrækt/","抽象的；摘要","The students discussed an abstract idea.","学生们讨论了一个抽象的想法。","abstract thinking；an abstract of","abstractly adv.; abstraction n."],
 ["abundance","n.","/əˈbʌndəns/","大量；丰富","The region has an abundance of natural resources.","这个地区拥有丰富的自然资源。","an abundance of；in abundance","abundant adj.; abundantly adv."],
 ["abundant","adj.","/əˈbʌndənt/","丰富的；充裕的","The island is abundant in wildlife.","这座岛屿野生动物资源丰富。","be abundant in；abundant resources","abundance n.; abundantly adv."],
 ["academic","adj./n.","/ˌækəˈdemɪk/","学术的；大学教师","The report is based on academic research.","这份报告以学术研究为基础。","academic research；academic performance","academically adv.; academy n."],
 ["academy","n.","/əˈkædəmi/","学院；研究院","She hopes to study at a music academy.","她希望在音乐学院学习。","a military academy；academy award","academic adj."],
 ["accompany","v.","/əˈkʌmpəni/","陪伴；伴随；为……伴奏","A guide will accompany the visitors.","导游将陪同游客。","accompany sb. to；be accompanied by","accompaniment n.; accompanying adj."],
 ["accomplish","v.","/əˈkʌmplɪʃ/","完成；实现","We can accomplish the task together.","我们可以一起完成这项任务。","accomplish a goal；accomplish a task","accomplishment n.; accomplished adj."],
 ["accountable","adj.","/əˈkaʊntəbl/","负有责任的；可问责的","Public officials should be accountable for their actions.","公职人员应对自己的行为负责。","be accountable for；hold sb. accountable","account n./v.; accountability n."],
 ["accumulate","v.","/əˈkjuːmjəleɪt/","积累；积聚","Dust can accumulate in unused rooms.","灰尘会在闲置房间里积聚。","accumulate experience；accumulate wealth","accumulation n.; accumulated adj."],
 ["accumulation","n.","/əˌkjuːmjəˈleɪʃn/","积累；堆积物","The accumulation of knowledge takes time.","知识的积累需要时间。","the accumulation of；data accumulation","accumulate v.; cumulative adj."],
 ["accusation","n.","/ˌækjuˈzeɪʃn/","指控；谴责","He denied the accusation.","他否认了这项指控。","make an accusation；face an accusation","accuse v.; accused adj."],
 ["accurately","adv.","/ˈækjərətli/","准确地","The instrument measures temperature accurately.","这台仪器能准确测量温度。","describe accurately；measure accurately","accurate adj.; accuracy n."],
 ["acquisition","n.","/ˌækwɪˈzɪʃn/","获得；习得；收购","Language acquisition takes place over time.","语言习得是一个逐步发生的过程。","the acquisition of knowledge","acquire v.; acquired adj."],
 ["activate","v.","/ˈæktɪveɪt/","使活动；激活","The button activates the alarm.","这个按钮会启动警报。","activate a system；activate a process","active adj.; activation n."],
 ["adaptation","n.","/ˌædæpˈteɪʃn/","适应；改编作品","The film is an adaptation of a novel.","这部电影改编自一部小说。","adaptation to；a film adaptation","adapt v.; adaptable adj."],
 ["adequate","adj.","/ˈædɪkwət/","足够的；适当的","The school provides adequate support.","学校提供了适当的支持。","adequate for；adequate resources","adequately adv.; adequacy n."],
 ["administration","n.","/ədˌmɪnɪˈstreɪʃn/","管理；行政部门","The administration announced a new plan.","行政部门公布了一项新计划。","school administration；under the administration of","administer v.; administrative adj."],
 ["admission","n.","/ədˈmɪʃn/","准许进入；承认；入场费","Admission to the museum is free today.","今天博物馆免费入场。","gain admission；make an admission","admit v.; admissible adj."],
 ["adolescent","n./adj.","/ˌædəˈlesnt/","青少年；青春期的","Adolescents need support and understanding.","青少年需要支持和理解。","adolescent development；adolescent health","adolescence n."],
 ["advocate","v./n.","/ˈædvəkeɪt/","提倡；拥护者","Many scientists advocate protecting biodiversity.","许多科学家提倡保护生物多样性。","advocate doing sth.；an advocate for","advocacy n.; advocated adj."],
 ["aesthetic","adj.","/iːsˈθetɪk/","审美的；美学的","The building has both practical and aesthetic value.","这座建筑兼具实用价值和审美价值。","aesthetic value；aesthetic sense","aesthetically adv.; aesthetics n."],
 ["affection","n.","/əˈfekʃn/","喜爱；感情","The child showed great affection for her dog.","这个孩子非常喜欢她的狗。","affection for；with affection","affectionate adj.; affectionately adv."]
 ];
 const seenWords=new Set(VOCAB.map(x=>String(x.word).toLowerCase()));let addedWords=0;
 for(const [word,pos,phonetic,meaning,example,translation,collocation,forms] of wordRows){
  const key=word.toLowerCase();if(seenWords.has(key))continue;
  VOCAB.push({word,pos,phonetic,meaning,example,translation,collocations:[collocation],collocationTranslations:[collocation],note:"高中阅读与写作常见词；注意结合语境辨析词义。",forms,family:[]});
  seenWords.add(key);addedWords++;
 }
 const phraseRows=[
 ["be capable of doing","有能力做某事","She is capable of solving the problem.","她有能力解决这个问题。","of是介词，后接名词或动名词。"],
 ["be committed to doing","致力于做某事；承诺做某事","The team is committed to improving public services.","团队致力于改善公共服务。","to是介词，后接名词或动名词。"],
 ["be exposed to","接触；暴露于","Children should not be exposed to harmful information.","儿童不应接触有害信息。","常用于环境、风险和信息语境。"],
 ["be opposed to","反对；与……相对","Some residents are opposed to the plan.","一些居民反对这项计划。","to是介词，后接名词或动名词。"],
 ["come into effect","生效；开始实施","The new rule will come into effect next month.","新规定将于下个月生效。","effect为名词，注意与take effect近义。"],
 ["draw a conclusion from","从……得出结论","We should draw a conclusion from reliable evidence.","我们应该根据可靠证据得出结论。","conclusion前常用a；from引出依据。"],
 ["give rise to","引起；导致","The decision may give rise to new problems.","这个决定可能引发新问题。","后接名词，常用于正式写作。"],
 ["in the absence of","缺乏；在……不在时","In the absence of clear evidence, we should be careful.","缺乏明确证据时，我们应保持谨慎。","absence为名词，反义词presence。"],
 ["make an effort to do","努力做某事","We should make an effort to protect the environment.","我们应该努力保护环境。","effort可数，常用make an effort/efforts。"],
 ["with the exception of","除……之外","With the exception of one student, everyone agreed.","除一名学生外，大家都同意。","正式表达，后接名词或代词。"],
 ["be attributed to","归因于","The improvement can be attributed to careful planning.","这次改善可归因于周密计划。","被动结构，常用于分析原因。"],
 ["have an impact on","对……产生影响","Social media has an impact on the way people communicate.","社交媒体影响着人们的交流方式。","impact可作名词或动词。"]
 ];
 const seenPhrases=new Set(PHRASES.map(x=>String(x.phrase).toLowerCase()));let addedPhrases=0;
 for(const [phrase,meaning,example,translation,note] of phraseRows){const key=phrase.toLowerCase();if(seenPhrases.has(key))continue;PHRASES.push({phrase,meaning,example,translation,note});seenPhrases.add(key);addedPhrases++;}
 globalThis.POCKET_EXPANSION_18_STATS={addedLessons,addedWords,addedPhrases};
})();
