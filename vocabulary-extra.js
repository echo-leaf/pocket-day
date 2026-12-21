/* 拓展英语词汇库：词形、词族、常用搭配、双语例句。 */
const VOCAB_EXTRA = [
  {
    "word": "balance",
    "phonetic": "/ˈbæləns/",
    "pos": "n./v.",
    "meaning": "平衡；余额；使平衡",
    "forms": "balances · balanced · balancing；balanced adj.",
    "family": [
      "imbalance n. 不平衡",
      "balanced adj. 均衡的"
    ],
    "collocations": [
      "keep a balance",
      "work-life balance",
      "balance A with B"
    ],
    "example": "It is important to balance study and rest.",
    "translation": "平衡学习与休息很重要。",
    "note": "balance作动词常接A with B；keep a balance表示保持平衡。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "basic",
    "phonetic": "/ˈbeɪsɪk/",
    "pos": "adj.",
    "meaning": "基本的；基础的",
    "forms": "basically adv.；basics n. 基础知识",
    "family": [
      "base n./v. 基础；以……为基础",
      "basis n. 基础",
      "basically adv. 基本上"
    ],
    "collocations": [
      "basic skills",
      "basic knowledge",
      "the basics of"
    ],
    "example": "You should master the basic rules first.",
    "translation": "你应该先掌握基本规则。",
    "note": "basic强调基础；basis是名词，on the basis of表示以……为基础。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "benefit",
    "phonetic": "/ˈbenɪfɪt/",
    "pos": "n./v.",
    "meaning": "益处；福利；使受益",
    "forms": "benefits · benefited/benefitted · benefiting/benefitting；beneficial adj.",
    "family": [
      "beneficial adj. 有益的",
      "beneficiary n. 受益者",
      "benefit n. 益处"
    ],
    "collocations": [
      "benefit from",
      "be of benefit to",
      "for the benefit of"
    ],
    "example": "Students can benefit from regular reading.",
    "translation": "学生可以从定期阅读中受益。",
    "note": "benefit from表示从……中受益；be beneficial to表示对……有益。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "beyond",
    "phonetic": "/bɪˈjɒnd/",
    "pos": "prep./adv.",
    "meaning": "超过；在……那边；超出",
    "forms": "通常无词形变化",
    "family": [
      "beyond prep. 超出",
      "beyond belief 难以置信"
    ],
    "collocations": [
      "beyond one's control",
      "beyond doubt",
      "beyond the limits"
    ],
    "example": "The problem is beyond my ability.",
    "translation": "这个问题超出了我的能力范围。",
    "note": "beyond可表示空间、程度或能力上的超出。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "blame",
    "phonetic": "/bleɪm/",
    "pos": "n./v.",
    "meaning": "责备；责任",
    "forms": "blames · blamed · blaming；blameless adj.",
    "family": [
      "blameless adj. 无可指责的",
      "blameworthy adj. 应受责备的"
    ],
    "collocations": [
      "blame sb for sth",
      "blame sth on sb",
      "be to blame"
    ],
    "example": "Do not blame others for your mistakes.",
    "translation": "不要把自己的错误归咎于别人。",
    "note": "blame sb for sth；be to blame表示应负责任，主动形式表达被动含义。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "borrow",
    "phonetic": "/ˈbɒrəʊ/",
    "pos": "v.",
    "meaning": "借入；借用",
    "forms": "borrows · borrowed · borrowing",
    "family": [
      "borrower n. 借用者",
      "borrowed adj. 借来的"
    ],
    "collocations": [
      "borrow sth from sb",
      "borrow a book",
      "borrow money"
    ],
    "example": "I borrowed this book from the library.",
    "translation": "我从图书馆借了这本书。",
    "note": "borrow是借入，lend是借出；borrow from与lend to方向相反。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "breathe",
    "phonetic": "/briːð/",
    "pos": "v.",
    "meaning": "呼吸；低声说",
    "forms": "breath n. 呼吸；breathes · breathed · breathing",
    "family": [
      "breath n. 呼吸",
      "breathless adj. 气喘吁吁的",
      "breathing n. 呼吸"
    ],
    "collocations": [
      "breathe deeply",
      "hold one's breath",
      "out of breath"
    ],
    "example": "Take a moment to breathe deeply.",
    "translation": "花一点时间深呼吸。",
    "note": "breathe是动词，结尾读/ð/；breath是名词，结尾读/θ/。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "brief",
    "phonetic": "/briːf/",
    "pos": "adj./n./v.",
    "meaning": "简短的；摘要；向……简要介绍",
    "forms": "briefer · briefest；briefly adv.；briefing n.",
    "family": [
      "briefly adv. 简短地",
      "briefing n. 简报；情况介绍"
    ],
    "collocations": [
      "a brief introduction",
      "in brief",
      "brief sb on sth"
    ],
    "example": "Let me give you a brief introduction.",
    "translation": "让我给你作一个简短介绍。",
    "note": "in brief表示简言之；briefly是副词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "brilliant",
    "phonetic": "/ˈbrɪliənt/",
    "pos": "adj.",
    "meaning": "聪颖的；杰出的；明亮的",
    "forms": "brilliantly adv.；brilliance n.",
    "family": [
      "brilliance n. 才华；光辉",
      "brilliantly adv. 出色地"
    ],
    "collocations": [
      "a brilliant idea",
      "a brilliant student",
      "brilliant performance"
    ],
    "example": "She came up with a brilliant solution.",
    "translation": "她想出了一个绝妙的解决办法。",
    "note": "可形容才智、表现，也可形容光线明亮。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "broad",
    "phonetic": "/brɔːd/",
    "pos": "adj.",
    "meaning": "宽阔的；广泛的",
    "forms": "broader · broadest；broadly adv.；broaden v.",
    "family": [
      "broaden v. 拓宽",
      "breadth n. 宽度；广度"
    ],
    "collocations": [
      "a broad range of",
      "broad knowledge",
      "broad agreement"
    ],
    "example": "The course covers a broad range of topics.",
    "translation": "这门课程涵盖广泛的主题。",
    "note": "broad强调范围广；wide常强调物理宽度，但两者有交叉。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "budget",
    "phonetic": "/ˈbʌdʒɪt/",
    "pos": "n./v.",
    "meaning": "预算；编列预算",
    "forms": "budgets · budgeted · budgeting；budgetary adj.",
    "family": [
      "budgetary adj. 预算的",
      "budgeting n. 预算编制"
    ],
    "collocations": [
      "on a tight budget",
      "within budget",
      "budget for sth"
    ],
    "example": "We need to stay within our budget.",
    "translation": "我们需要把开支控制在预算之内。",
    "note": "within budget表示不超预算；budget for sth表示为某事预留预算。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "build",
    "phonetic": "/bɪld/",
    "pos": "v./n.",
    "meaning": "建造；建立；体格",
    "forms": "builds · built · built · building",
    "family": [
      "builder n. 建造者",
      "building n. 建筑物",
      "built-up adj. 建成的"
    ],
    "collocations": [
      "build a house",
      "build confidence",
      "build up experience"
    ],
    "example": "Reading helps build vocabulary.",
    "translation": "阅读有助于积累词汇。",
    "note": "build up常表示逐步积累或增强；过去式和过去分词均为built。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "business",
    "phonetic": "/ˈbɪznəs/",
    "pos": "n.",
    "meaning": "生意；商业；事务",
    "forms": "复数 businesses；businessman/businesswoman",
    "family": [
      "businesslike adj. 务实高效的",
      "businessperson n. 商人"
    ],
    "collocations": [
      "do business with",
      "business hours",
      "go into business"
    ],
    "example": "The two companies do business together.",
    "translation": "这两家公司有业务往来。",
    "note": "business作“生意”时常不可数；具体企业或事项可数。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "calculate",
    "phonetic": "/ˈkælkjuleɪt/",
    "pos": "v.",
    "meaning": "计算；估算；推测",
    "forms": "calculates · calculated · calculating；calculation n.",
    "family": [
      "calculation n. 计算",
      "calculator n. 计算器",
      "calculable adj. 可计算的"
    ],
    "collocations": [
      "calculate the cost",
      "calculate the result",
      "be calculated to do"
    ],
    "example": "Calculate the area before you buy the material.",
    "translation": "购买材料前先计算面积。",
    "note": "calculate强调通过计算得出；calculation为名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "calm",
    "phonetic": "/kɑːm/",
    "pos": "adj./n./v.",
    "meaning": "平静的；镇静；使平静",
    "forms": "calmer · calmest；calmly adv.；calmness n.",
    "family": [
      "calmly adv. 平静地",
      "calmness n. 镇静",
      "calming adj. 令人平静的"
    ],
    "collocations": [
      "keep calm",
      "calm down",
      "a calm sea"
    ],
    "example": "Try to stay calm during the exam.",
    "translation": "考试时尽量保持镇静。",
    "note": "calm down可作不及物或及物短语；calm的l不发音。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "campaign",
    "phonetic": "/kæmˈpeɪn/",
    "pos": "n./v.",
    "meaning": "运动；活动；发起活动",
    "forms": "campaigns · campaigned · campaigning",
    "family": [
      "campaigner n. 活动参与者",
      "campaigning n. 竞选/宣传活动"
    ],
    "collocations": [
      "launch a campaign",
      "campaign for",
      "an advertising campaign"
    ],
    "example": "They launched a campaign to protect the environment.",
    "translation": "他们发起了一场保护环境的活动。",
    "note": "campaign for表示支持并争取某事；campaign against表示反对某事。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "cancel",
    "phonetic": "/ˈkænsəl/",
    "pos": "v.",
    "meaning": "取消；撤销",
    "forms": "cancels · cancelled/canceled · cancelling/canceling；cancellation n.",
    "family": [
      "cancellation n. 取消",
      "cancelled adj. 已取消的"
    ],
    "collocations": [
      "cancel a meeting",
      "cancel an order",
      "flight cancellation"
    ],
    "example": "The match was cancelled because of the rain.",
    "translation": "比赛因下雨而取消。",
    "note": "英式拼写常双写l（cancelled），美式常写canceled。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "capable",
    "phonetic": "/ˈkeɪpəbəl/",
    "pos": "adj.",
    "meaning": "有能力的；能干的",
    "forms": "capably adv.；capability n.；incapable adj.",
    "family": [
      "capability n. 能力",
      "incapable adj. 无能力的",
      "capacity n. 容量；能力"
    ],
    "collocations": [
      "be capable of doing",
      "highly capable",
      "capable hands"
    ],
    "example": "She is capable of solving the problem.",
    "translation": "她有能力解决这个问题。",
    "note": "capable of后接名词或动名词；不要写成capable to do。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "capture",
    "phonetic": "/ˈkæptʃə/",
    "pos": "v./n.",
    "meaning": "捕获；夺取；记录；捕捉",
    "forms": "captures · captured · capturing；capture n.",
    "family": [
      "captured adj. 被捕获的",
      "captor n. 捕获者"
    ],
    "collocations": [
      "capture attention",
      "capture an image",
      "capture a city"
    ],
    "example": "The photograph captures a quiet moment.",
    "translation": "这张照片捕捉到了一个宁静的瞬间。",
    "note": "capture attention表示吸引注意；也可指用图像、文字记录瞬间。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "career",
    "phonetic": "/kəˈrɪə/",
    "pos": "n.",
    "meaning": "职业；事业；职业生涯",
    "forms": "复数 careers；career-related adj.",
    "family": [
      "careerist n. 事业心过强者",
      "career-related adj. 与职业有关的"
    ],
    "collocations": [
      "career development",
      "career path",
      "pursue a career"
    ],
    "example": "She wants to pursue a career in science.",
    "translation": "她想从事科学研究事业。",
    "note": "career强调长期职业发展；job通常指具体工作或职位。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "careful",
    "phonetic": "/ˈkeəfəl/",
    "pos": "adj.",
    "meaning": "小心的；仔细的",
    "forms": "carefully adv.；carefulness n.；careless adj.",
    "family": [
      "care n./v. 关心；照料",
      "careless adj. 粗心的",
      "carelessness n. 粗心"
    ],
    "collocations": [
      "be careful with",
      "be careful about",
      "take care of"
    ],
    "example": "Be careful when you cross the road.",
    "translation": "过马路时要小心。",
    "note": "careful about强调对某事谨慎；careful with强调使用或处理某物时小心。",
    "collocationTranslations": [
      "",
      "",
      "照顾；照料"
    ]
  },
  {
    "word": "cause",
    "phonetic": "/kɔːz/",
    "pos": "n./v.",
    "meaning": "原因；事业；导致",
    "forms": "causes · caused · causing；causation n.；causal adj.",
    "family": [
      "because conj. 因为",
      "causal adj. 因果关系的",
      "causality n. 因果关系"
    ],
    "collocations": [
      "cause damage",
      "cause of",
      "cause sb to do"
    ],
    "example": "Heavy rain caused serious flooding.",
    "translation": "暴雨造成了严重洪灾。",
    "note": "cause sb to do sth；cause是原因，result是结果，注意因果方向。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "celebrate",
    "phonetic": "/ˈselɪbreɪt/",
    "pos": "v.",
    "meaning": "庆祝；赞扬；纪念",
    "forms": "celebrates · celebrated · celebrating；celebration n.",
    "family": [
      "celebration n. 庆祝",
      "celebrated adj. 著名的",
      "celebratory adj. 庆祝的"
    ],
    "collocations": [
      "celebrate a birthday",
      "celebrate success",
      "in celebration of"
    ],
    "example": "We gathered to celebrate her success.",
    "translation": "我们聚在一起庆祝她的成功。",
    "note": "celebrate通常接节日、事件或成就；庆祝活动是celebration。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "central",
    "phonetic": "/ˈsentrəl/",
    "pos": "adj.",
    "meaning": "中心的；主要的；核心的",
    "forms": "centrally adv.；centralize v.；centralization n.",
    "family": [
      "center/centre n. 中心",
      "centralize v. 集中",
      "concentration n. 集中"
    ],
    "collocations": [
      "central role",
      "central idea",
      "in central London"
    ],
    "example": "Trust plays a central role in teamwork.",
    "translation": "信任在团队合作中起着核心作用。",
    "note": "central to表示对……至关重要；英式centre与美式center拼写不同。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "century",
    "phonetic": "/ˈsentʃəri/",
    "pos": "n.",
    "meaning": "世纪；一百年",
    "forms": "复数 centuries（辅音+y变ies）",
    "family": [
      "centennial adj./n. 百年的/百年纪念",
      "century n. 世纪"
    ],
    "collocations": [
      "in the 21st century",
      "the turn of the century",
      "centuries ago"
    ],
    "example": "Technology has changed rapidly in this century.",
    "translation": "本世纪科技发展迅速。",
    "note": "the 21st century指2001—2100年；世纪序数与年份计算要注意边界。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "certain",
    "phonetic": "/ˈsɜːtn/",
    "pos": "adj./pron.",
    "meaning": "确定的；某个；某些",
    "forms": "certainly adv.；certainty n.；uncertain adj.",
    "family": [
      "certainty n. 确定性",
      "uncertain adj. 不确定的",
      "certainly adv. 当然"
    ],
    "collocations": [
      "be certain of",
      "make certain",
      "a certain amount of"
    ],
    "example": "I am certain that he will come.",
    "translation": "我确信他会来。",
    "note": "be certain of/about sth；be certain that接从句；a certain表示某个或一定数量的。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "challenge",
    "phonetic": "/ˈtʃælɪndʒ/",
    "pos": "n./v.",
    "meaning": "挑战；质疑；向……挑战",
    "forms": "challenges · challenged · challenging；challenger n.",
    "family": [
      "challenging adj. 有挑战性的",
      "challenger n. 挑战者"
    ],
    "collocations": [
      "face a challenge",
      "meet the challenge",
      "challenge sb to do"
    ],
    "example": "Learning a new language can be challenging.",
    "translation": "学习一门新语言可能很有挑战性。",
    "note": "challenge作动词可表示质疑观点；challenging常表示困难但有价值。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "chance",
    "phonetic": "/tʃɑːns/",
    "pos": "n./v.",
    "meaning": "机会；可能性；偶然发生",
    "forms": "chances · chanced · chancing；chance adj. 偶然的",
    "family": [
      "chancy adj. 有风险的",
      "chance n. 机会/可能性"
    ],
    "collocations": [
      "have a chance to do",
      "by chance",
      "take a chance"
    ],
    "example": "There is a good chance of success.",
    "translation": "成功的可能性很大。",
    "note": "chance of doing或chance to do；by chance表示偶然。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "change",
    "phonetic": "/tʃeɪndʒ/",
    "pos": "n./v.",
    "meaning": "改变；变化；零钱",
    "forms": "changes · changed · changing；changeable adj.",
    "family": [
      "exchange v./n. 交换",
      "unchanged adj. 未改变的",
      "changeable adj. 易变的"
    ],
    "collocations": [
      "change one's mind",
      "make a change",
      "change into"
    ],
    "example": "A small habit can change your life.",
    "translation": "一个小习惯也能改变你的生活。",
    "note": "change into表示变成；change A for B表示用B替换A。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "character",
    "phonetic": "/ˈkærəktə/",
    "pos": "n.",
    "meaning": "性格；人物；字符；特点",
    "forms": "复数 characters；characteristic n./adj.",
    "family": [
      "characteristic n./adj. 特征/典型的",
      "characterize v. 以……为特征",
      "characterization n. 刻画"
    ],
    "collocations": [
      "main character",
      "strong character",
      "Chinese characters"
    ],
    "example": "The main character learns from his mistakes.",
    "translation": "主人公从自己的错误中吸取教训。",
    "note": "character可指文学人物、人的性格或文字字符；characteristic强调具体特征。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "damage",
    "phonetic": "/ˈdæmɪdʒ/",
    "pos": "n./v.",
    "meaning": "损害；损坏",
    "forms": "damages · damaged · damaging；damage通常作不可数名词",
    "family": [
      "damaged adj. 受损的",
      "damaging adj. 有害的"
    ],
    "collocations": [
      "cause damage to",
      "do damage to",
      "damage the environment"
    ],
    "example": "The storm caused serious damage to the village.",
    "translation": "暴风雨给这个村庄造成了严重损失。",
    "note": "damage通常指损害程度，不一定完全毁坏；damage to sth.表示对某物的损害。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "deal",
    "phonetic": "/diːl/",
    "pos": "v./n.",
    "meaning": "处理；对待；交易；协议",
    "forms": "deals · dealt · dealt · dealing；deal为不规则动词",
    "family": [
      "dealer n. 商人；经销商",
      "dealings n. 交易；往来"
    ],
    "collocations": [
      "deal with",
      "a great deal of",
      "make a deal"
    ],
    "example": "We must learn how to deal with pressure.",
    "translation": "我们必须学会如何应对压力。",
    "note": "deal with表示处理或应对；a great deal of修饰不可数名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "decision",
    "phonetic": "/dɪˈsɪʒən/",
    "pos": "n.",
    "meaning": "决定；决心；判决",
    "forms": "复数 decisions；decide v.；decisive adj.",
    "family": [
      "decide v. 决定",
      "decisive adj. 决定性的；果断的",
      "decision-maker n. 决策者"
    ],
    "collocations": [
      "make a decision",
      "reach a decision",
      "a difficult decision"
    ],
    "example": "It was not an easy decision to make.",
    "translation": "这不是一个容易作出的决定。",
    "note": "make a decision to do sth.表示决定做某事；decide to do sth.是常见动词结构。",
    "collocationTranslations": [
      "作出决定",
      "",
      ""
    ]
  },
  {
    "word": "deep",
    "phonetic": "/diːp/",
    "pos": "adj./adv.",
    "meaning": "深的；深刻的；深深地",
    "forms": "deeper · deepest；deeply adv.；depth n.",
    "family": [
      "depth n. 深度；深处",
      "deeply adv. 深深地",
      "deepen v. 加深"
    ],
    "collocations": [
      "deep water",
      "deep understanding",
      "think deeply"
    ],
    "example": "Reading can give us a deeper understanding of the world.",
    "translation": "阅读能让我们对世界有更深入的理解。",
    "note": "deep可指具体深度或抽象程度；deeply多用于情感、影响等抽象意义。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "degree",
    "phonetic": "/dɪˈɡriː/",
    "pos": "n.",
    "meaning": "程度；度数；学位",
    "forms": "复数 degrees",
    "family": [
      "degree n. 程度；学位",
      "to some degree 固定表达：在某种程度上"
    ],
    "collocations": [
      "to some degree",
      "a high degree of",
      "a university degree"
    ],
    "example": "The two ideas are similar to some degree.",
    "translation": "这两个想法在某种程度上相似。",
    "note": "degree可表示温度或角度单位，也可表示程度和学位；to some degree意为在某种程度上。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "demand",
    "phonetic": "/dɪˈmɑːnd/",
    "pos": "n./v.",
    "meaning": "要求；需求；需要",
    "forms": "demands · demanded · demanding；demanding adj. 要求高的",
    "family": [
      "demanding adj. 要求高的",
      "in demand 固定表达：需求量大"
    ],
    "collocations": [
      "demand that...",
      "meet the demand for",
      "in great demand"
    ],
    "example": "The job demands patience and careful planning.",
    "translation": "这份工作需要耐心和周密的计划。",
    "note": "demand作动词可接名词、to do或that从句；demand that从句常用(should) do。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "depend",
    "phonetic": "/dɪˈpend/",
    "pos": "v.",
    "meaning": "依靠；取决于；信赖",
    "forms": "depends · depended · depending；dependent adj.；dependence n.",
    "family": [
      "dependent adj. 依赖的",
      "independent adj. 独立的",
      "independence n. 独立"
    ],
    "collocations": [
      "depend on/upon",
      "It depends.",
      "be dependent on"
    ],
    "example": "Success often depends on how hard you work.",
    "translation": "成功往往取决于你有多努力。",
    "note": "depend on后接名词、代词或疑问词引导的从句；It depends.表示视情况而定。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "describe",
    "phonetic": "/dɪˈskraɪb/",
    "pos": "v.",
    "meaning": "描述；形容；描绘",
    "forms": "describes · described · describing；description n.",
    "family": [
      "description n. 描述",
      "descriptive adj. 描写性的"
    ],
    "collocations": [
      "describe...as...",
      "describe in detail",
      "give a description of"
    ],
    "example": "Can you describe what happened?",
    "translation": "你能描述一下发生了什么吗？",
    "note": "describe不能直接接双宾语；describe A as B表示把A描述为B。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "design",
    "phonetic": "/dɪˈzaɪn/",
    "pos": "n./v.",
    "meaning": "设计；图案；计划",
    "forms": "designs · designed · designing；designer n.",
    "family": [
      "designer n. 设计者",
      "designed adj. 有计划的"
    ],
    "collocations": [
      "design a system",
      "by design",
      "be designed to do"
    ],
    "example": "The course is designed to help students improve their writing.",
    "translation": "这门课程旨在帮助学生提高写作能力。",
    "note": "be designed to do表示目的是做某事；design作名词可指设计方案或图案。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "develop",
    "phonetic": "/dɪˈveləp/",
    "pos": "v.",
    "meaning": "发展；培养；形成；开发",
    "forms": "develops · developed · developing；development n.",
    "family": [
      "development n. 发展",
      "developing adj. 发展中的",
      "developed adj. 发达的"
    ],
    "collocations": [
      "develop a habit",
      "develop rapidly",
      "develop an interest in"
    ],
    "example": "She developed an interest in science at an early age.",
    "translation": "她很小的时候就对科学产生了兴趣。",
    "note": "develop既可表示逐步发展，也可表示培养能力、习惯或兴趣。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "difference",
    "phonetic": "/ˈdɪfrəns/",
    "pos": "n.",
    "meaning": "差异；不同；差别",
    "forms": "复数 differences；different adj.；differ v.",
    "family": [
      "different adj. 不同的",
      "differ v. 不同；有分歧",
      "differently adv. 不同地"
    ],
    "collocations": [
      "make a difference",
      "the difference between A and B",
      "be different from"
    ],
    "example": "Small actions can make a big difference.",
    "translation": "小小的行动也能产生很大的影响。",
    "note": "difference between A and B表示A与B之间的差异；be different from表示与……不同。",
    "collocationTranslations": [
      "",
      "",
      "与……不同"
    ]
  },
  {
    "word": "difficult",
    "phonetic": "/ˈdɪfɪkəlt/",
    "pos": "adj.",
    "meaning": "困难的；费力的；难相处的",
    "forms": "more difficult · most difficult；difficulty n.",
    "family": [
      "difficulty n. 困难",
      "difficultly adv.（少用）"
    ],
    "collocations": [
      "have difficulty doing sth.",
      "a difficult task",
      "find it difficult to do"
    ],
    "example": "I have difficulty understanding this sentence.",
    "translation": "我理解这个句子有困难。",
    "note": "have difficulty (in) doing sth.表示做某事有困难；difficulty作不可数名词时常用单数。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "direction",
    "phonetic": "/dəˈrekʃən/",
    "pos": "n.",
    "meaning": "方向；指导；说明",
    "forms": "复数 directions；direct v./adj.；directly adv.",
    "family": [
      "direct v. 指引；导演",
      "direct adj. 直接的",
      "director n. 导演；主管"
    ],
    "collocations": [
      "in the direction of",
      "give directions",
      "under the direction of"
    ],
    "example": "The sign points in the direction of the station.",
    "translation": "这个标志指向车站的方向。",
    "note": "directions常用复数表示路线说明或操作指示；direction也可表示发展方向。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "discover",
    "phonetic": "/dɪˈskʌvə/",
    "pos": "v.",
    "meaning": "发现；发觉；查明",
    "forms": "discovers · discovered · discovering；discovery n.",
    "family": [
      "discovery n. 发现",
      "discoverer n. 发现者"
    ],
    "collocations": [
      "discover a new species",
      "discover that...",
      "make a discovery"
    ],
    "example": "Scientists discovered a new way to store energy.",
    "translation": "科学家发现了一种储存能量的新方法。",
    "note": "discover强调发现原本存在但尚未被认识的事物；invent强调发明创造。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "discuss",
    "phonetic": "/dɪˈskʌs/",
    "pos": "v.",
    "meaning": "讨论；商量；论述",
    "forms": "discusses · discussed · discussing；discussion n.",
    "family": [
      "discussion n. 讨论",
      "discussant n. 讨论者（较少用）"
    ],
    "collocations": [
      "discuss a problem",
      "discuss with sb.",
      "under discussion"
    ],
    "example": "We need to discuss the plan before making a decision.",
    "translation": "我们需要在作出决定前讨论这个计划。",
    "note": "discuss是及物动词，后面直接接讨论的内容，不说discuss about sth.。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "disease",
    "phonetic": "/dɪˈziːz/",
    "pos": "n.",
    "meaning": "疾病；弊病；恶习",
    "forms": "复数 diseases；diseased adj. 患病的",
    "family": [
      "diseased adj. 患病的",
      "disease n. 疾病"
    ],
    "collocations": [
      "heart disease",
      "prevent disease",
      "spread of disease"
    ],
    "example": "Regular exercise can reduce the risk of heart disease.",
    "translation": "经常锻炼可以降低患心脏病的风险。",
    "note": "disease通常指具体疾病或病理状态；注意与表示不适的illness在语境上的区别。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "distance",
    "phonetic": "/ˈdɪstəns/",
    "pos": "n.",
    "meaning": "距离；远处；疏远",
    "forms": "复数 distances；distant adj.；distantly adv.",
    "family": [
      "distant adj. 遥远的；疏远的",
      "distance n. 距离"
    ],
    "collocations": [
      "at a distance",
      "in the distance",
      "keep one's distance"
    ],
    "example": "We could see the mountains in the distance.",
    "translation": "我们能看见远处的群山。",
    "note": "in the distance表示在远处；at a distance表示隔开一段距离。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "divide",
    "phonetic": "/dɪˈvaɪd/",
    "pos": "v.",
    "meaning": "分开；分配；除",
    "forms": "divides · divided · dividing；division n.",
    "family": [
      "division n. 分开；部门；除法",
      "divided adj. 分裂的"
    ],
    "collocations": [
      "divide...into...",
      "divide sth. between/among",
      "be divided by"
    ],
    "example": "The teacher divided the class into four groups.",
    "translation": "老师把全班分成了四个小组。",
    "note": "divide A into B表示把A分成B；数学中divide A by B表示A除以B。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "double",
    "phonetic": "/ˈdʌbəl/",
    "pos": "adj./v./n.",
    "meaning": "两倍的；双重的；加倍；双人份",
    "forms": "doubles · doubled · doubling；double作形容词比较级通常不用-er",
    "family": [
      "double adj. 两倍的",
      "doubled adj. 加倍的"
    ],
    "collocations": [
      "double the number",
      "in double",
      "double in size"
    ],
    "example": "The number of visitors doubled last year.",
    "translation": "去年游客数量翻了一倍。",
    "note": "double作动词表示变成两倍；double the number表示使数量加倍。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "doubt",
    "phonetic": "/daʊt/",
    "pos": "n./v.",
    "meaning": "怀疑；疑问；不确定",
    "forms": "doubts · doubted · doubting；doubtful adj.",
    "family": [
      "doubtful adj. 怀疑的",
      "undoubtedly adv. 毫无疑问地"
    ],
    "collocations": [
      "no doubt",
      "doubt whether/if",
      "without doubt"
    ],
    "example": "There is no doubt that practice improves performance.",
    "translation": "毫无疑问，练习能够提升表现。",
    "note": "There is no doubt that...表示毫无疑问；在否定句中常用doubt that，在肯定句中常用doubt whether/if。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "educate",
    "phonetic": "/ˈedʒukeɪt/",
    "pos": "v.",
    "meaning": "教育；培养；训练",
    "forms": "educates · educated · educating；education n.",
    "family": [
      "education n. 教育",
      "educator n. 教育工作者",
      "educational adj. 教育的"
    ],
    "collocations": [
      "educate sb. about",
      "be educated at",
      "educate the public"
    ],
    "example": "Schools should educate students to think independently.",
    "translation": "学校应该教育学生独立思考。",
    "note": "educate强调教育和培养；education为不可数名词，表示教育这一过程或领域。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "effect",
    "phonetic": "/ɪˈfekt/",
    "pos": "n.",
    "meaning": "影响；效果；作用",
    "forms": "复数 effects；effective adj.；effectively adv.",
    "family": [
      "effective adj. 有效的",
      "effectively adv. 有效地",
      "effectiveness n. 有效性"
    ],
    "collocations": [
      "have an effect on",
      "take effect",
      "side effect"
    ],
    "example": "Lack of sleep has a negative effect on memory.",
    "translation": "睡眠不足会对记忆产生负面影响。",
    "note": "effect通常作名词；affect通常作动词，表示影响。have an effect on表示对……有影响。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "effort",
    "phonetic": "/ˈefət/",
    "pos": "n.",
    "meaning": "努力；尝试；努力成果",
    "forms": "复数 efforts；effortless adj. 不费力的",
    "family": [
      "effortless adj. 不费力的",
      "effortlessly adv. 轻松地"
    ],
    "collocations": [
      "make an effort",
      "put effort into",
      "with great effort"
    ],
    "example": "Learning a language takes time and effort.",
    "translation": "学习一门语言需要时间和努力。",
    "note": "make an effort to do sth.表示努力做某事；effort既可指努力行为，也可指努力成果。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "elder",
    "phonetic": "/ˈeldə/",
    "pos": "adj./n.",
    "meaning": "年长的；长辈",
    "forms": "elder · eldest；elderly adj. 年长的",
    "family": [
      "elderly adj. 年长的",
      "eldership n. 长老身份（少用）"
    ],
    "collocations": [
      "elder brother/sister",
      "one's elders",
      "elderly people"
    ],
    "example": "My elder sister works in a hospital.",
    "translation": "我的姐姐在医院工作。",
    "note": "elder常用于家庭成员关系，通常不与than连用；表示年龄比较常用older than。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "elect",
    "phonetic": "/ɪˈlekt/",
    "pos": "v.",
    "meaning": "选举；推选；选择",
    "forms": "elects · elected · electing；election n.",
    "family": [
      "election n. 选举",
      "elector n. 选民",
      "elective adj. 选修的"
    ],
    "collocations": [
      "elect sb. president",
      "be elected to",
      "hold an election"
    ],
    "example": "She was elected president of the student union.",
    "translation": "她当选为学生会主席。",
    "note": "elect sb. + 职位表示选举某人担任某职；被动结构be elected常见于新闻和正式文本。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "emotion",
    "phonetic": "/ɪˈməʊʃən/",
    "pos": "n.",
    "meaning": "情感；情绪；激动",
    "forms": "复数 emotions；emotional adj.；emotionally adv.",
    "family": [
      "emotional adj. 情绪的；情感上的",
      "emotionally adv. 情绪上"
    ],
    "collocations": [
      "express emotion",
      "control one's emotions",
      "strong emotions"
    ],
    "example": "Music can express emotions that words cannot.",
    "translation": "音乐能够表达语言无法表达的情感。",
    "note": "emotion强调具体情感或情绪；emotional可表示情绪激动，也可表示情感丰富。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "encourage",
    "phonetic": "/ɪnˈkʌrɪdʒ/",
    "pos": "v.",
    "meaning": "鼓励；支持；促进",
    "forms": "encourages · encouraged · encouraging；encouragement n.",
    "family": [
      "encouragement n. 鼓励",
      "encouraging adj. 令人鼓舞的",
      "discourage v. 使泄气"
    ],
    "collocations": [
      "encourage sb. to do",
      "encourage the development of",
      "words of encouragement"
    ],
    "example": "My parents encourage me to try new things.",
    "translation": "父母鼓励我尝试新事物。",
    "note": "encourage sb. to do sth.表示鼓励某人做某事；encouraging描述事物令人鼓舞。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "energy",
    "phonetic": "/ˈenədʒi/",
    "pos": "n.",
    "meaning": "精力；能源；能量",
    "forms": "复数 energies（指多种精力或能源形式）；energetic adj.",
    "family": [
      "energetic adj. 精力充沛的",
      "energetically adv. 精力充沛地"
    ],
    "collocations": [
      "save energy",
      "renewable energy",
      "full of energy"
    ],
    "example": "Solar energy is becoming more widely used.",
    "translation": "太阳能正得到越来越广泛的应用。",
    "note": "energy可指物理学中的能量、日常精力或能源；物理语境中通常不可数。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "environment",
    "phonetic": "/ɪnˈvaɪrənmənt/",
    "pos": "n.",
    "meaning": "环境；周围状况",
    "forms": "复数 environments；environmental adj.",
    "family": [
      "environmental adj. 环境的",
      "environmentalist n. 环保人士"
    ],
    "collocations": [
      "protect the environment",
      "natural environment",
      "working environment"
    ],
    "example": "Everyone should do something to protect the environment.",
    "translation": "每个人都应该为保护环境做些事情。",
    "note": "environment通常作可数名词表示某种环境，也可泛指自然环境；environmental为形容词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "equal",
    "phonetic": "/ˈiːkwəl/",
    "pos": "adj./v./n.",
    "meaning": "相等的；平等的；等于；同等的人或物",
    "forms": "equals · equalled/equaled · equalling/equaling；equality n.",
    "family": [
      "equality n. 平等",
      "equally adv. 同样地",
      "unequal adj. 不平等的"
    ],
    "collocations": [
      "be equal to",
      "equal rights",
      "treat sb. equally"
    ],
    "example": "All students should have equal opportunities.",
    "translation": "所有学生都应该拥有平等的机会。",
    "note": "be equal to表示等于或胜任；equal作动词表示在数量、程度等方面与……相等。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "especially",
    "phonetic": "/ɪˈspeʃəli/",
    "pos": "adv.",
    "meaning": "尤其；特别；格外",
    "forms": "special adj.；specialist n.；specialize v.",
    "family": [
      "special adj. 特别的",
      "specialist n. 专家",
      "speciality/specialty n. 专长；特色"
    ],
    "collocations": [
      "especially important",
      "especially when",
      "especially for"
    ],
    "example": "The advice is especially useful for beginners.",
    "translation": "这条建议对初学者尤其有用。",
    "note": "especially用于突出某个对象或情况；specially常强调为了某一特定目的。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "face",
    "phonetic": "/feɪs/",
    "pos": "n./v.",
    "meaning": "脸；面对",
    "forms": "faces · faced · facing",
    "family": [
      "facial adj. 面部的"
    ],
    "collocations": [
      "face a problem",
      "face to face",
      "in the face of"
    ],
    "example": "We must face the problem together.",
    "translation": "我们必须一起面对这个问题。",
    "note": "face作动词表示勇敢面对；face to face表示面对面。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fail",
    "phonetic": "/feɪl/",
    "pos": "v.",
    "meaning": "失败；未能；不及格",
    "forms": "fails · failed · failing; failure n.",
    "family": [
      "failure n. 失败；失败者"
    ],
    "collocations": [
      "fail to do",
      "fail an exam",
      "without fail"
    ],
    "example": "He failed to keep his promise.",
    "translation": "他没能遵守诺言。",
    "note": "fail to do表示未能做某事；failure既可指失败，也可指失败的人或事。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fair",
    "phonetic": "/feə/",
    "pos": "adj./n.",
    "meaning": "公平的；合理的；集市",
    "forms": "fairer · fairest; fairly adv.; fairness n.",
    "family": [
      "fairly adv. 相当地；公平地"
    ],
    "collocations": [
      "a fair chance",
      "fair play",
      "be fair to"
    ],
    "example": "Everyone deserves a fair chance.",
    "translation": "每个人都应该得到公平的机会。",
    "note": "fair强调公平或合理；fairly也可表示相当地。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "faith",
    "phonetic": "/feɪθ/",
    "pos": "n.",
    "meaning": "信任；信念；信仰",
    "forms": "复数 faiths; faithful adj.; faithfully adv.",
    "family": [
      "faithful adj. 忠诚的；faithfully adv. 忠实地"
    ],
    "collocations": [
      "have faith in",
      "lose faith",
      "keep the faith"
    ],
    "example": "She has great faith in her students.",
    "translation": "她对自己的学生充满信心。",
    "note": "faith in sb./sth.表示对某人或某事有信心。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "familiar",
    "phonetic": "/fəˈmɪliə/",
    "pos": "adj.",
    "meaning": "熟悉的；常见的",
    "forms": "familiarity n.; familiarize v.",
    "family": [
      "familiarity n. 熟悉；unfamiliar adj. 不熟悉的"
    ],
    "collocations": [
      "be familiar with",
      "be familiar to",
      "familiarize oneself with"
    ],
    "example": "Are you familiar with this software?",
    "translation": "你熟悉这款软件吗？",
    "note": "be familiar with表示某人熟悉某物；be familiar to表示某物为某人所熟悉。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "famous",
    "phonetic": "/ˈfeɪməs/",
    "pos": "adj.",
    "meaning": "著名的；出名的",
    "forms": "more famous · most famous; fame n.",
    "family": [
      "fame n. 名声"
    ],
    "collocations": [
      "be famous for",
      "be famous as",
      "become famous"
    ],
    "example": "The town is famous for its old buildings.",
    "translation": "这座小镇以古老建筑而闻名。",
    "note": "for说明出名原因；as说明出名身份。",
    "collocationTranslations": [
      "因……而闻名",
      "",
      ""
    ]
  },
  {
    "word": "fancy",
    "phonetic": "/ˈfænsi/",
    "pos": "adj./v./n.",
    "meaning": "精致的；想要；幻想",
    "forms": "fancies · fancied · fancying",
    "family": [
      "fanciful adj. 想象的"
    ],
    "collocations": [
      "fancy doing sth.",
      "fancy clothes",
      "take a fancy to"
    ],
    "example": "Do you fancy going for a walk?",
    "translation": "你想去散散步吗？",
    "note": "fancy作动词表示想要时可接动名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "far",
    "phonetic": "/fɑː/",
    "pos": "adv./adj.",
    "meaning": "远；遥远的",
    "forms": "farther/further · farthest/furthest",
    "family": [
      "faraway adj. 遥远的"
    ],
    "collocations": [
      "far from",
      "so far",
      "as far as"
    ],
    "example": "The station is not far from here.",
    "translation": "车站离这里不远。",
    "note": "farther多指实际距离；further还可表示进一步。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fast",
    "phonetic": "/fɑːst/",
    "pos": "adj./adv.",
    "meaning": "快的；迅速地；牢固地",
    "forms": "faster · fastest",
    "family": [
      "fastness n. 坚固（少用）"
    ],
    "collocations": [
      "fast asleep",
      "run fast",
      "fast growth"
    ],
    "example": "Technology is developing fast.",
    "translation": "科技正在快速发展。",
    "note": "fast既可作形容词也可作副词；不要误用fastly。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fault",
    "phonetic": "/fɔːlt/",
    "pos": "n.",
    "meaning": "过错；缺点；故障",
    "forms": "faults; faulty adj.",
    "family": [
      "faulty adj. 有缺陷的"
    ],
    "collocations": [
      "be at fault",
      "find fault with",
      "it's my fault"
    ],
    "example": "It was my fault that we missed the bus.",
    "translation": "我们错过公交车是我的错。",
    "note": "find fault with表示挑剔；at fault表示有过错。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fear",
    "phonetic": "/fɪə/",
    "pos": "n./v.",
    "meaning": "害怕；恐惧；担心",
    "forms": "fears · feared · fearing; fearful adj.",
    "family": [
      "fearful adj. 害怕的；fearless adj. 无畏的"
    ],
    "collocations": [
      "fear doing sth.",
      "for fear of",
      "in fear"
    ],
    "example": "Many people fear making mistakes.",
    "translation": "许多人害怕犯错。",
    "note": "fear doing sth.表示害怕做某事；for fear of后接名词或动名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "feature",
    "phonetic": "/ˈfiːtʃə/",
    "pos": "n./v.",
    "meaning": "特征；特色；以……为特色",
    "forms": "features · featured · featuring",
    "family": [
      "featured adj. 重点介绍的"
    ],
    "collocations": [
      "main feature",
      "feature in",
      "feature article"
    ],
    "example": "One feature of the app is its simple design.",
    "translation": "这款应用的一个特点是设计简洁。",
    "note": "feature作动词可表示以某人或某物为特色。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "feed",
    "phonetic": "/fiːd/",
    "pos": "v./n.",
    "meaning": "喂养；为……提供食物；饲料",
    "forms": "feeds · fed · fed · feeding",
    "family": [
      "feeding n. 喂养"
    ],
    "collocations": [
      "feed on",
      "feed sb. with",
      "feed back"
    ],
    "example": "Cows feed on grass.",
    "translation": "奶牛以草为食。",
    "note": "feed on表示以……为食；feed...with...表示给……提供。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fellow",
    "phonetic": "/ˈfeləʊ/",
    "pos": "n./adj.",
    "meaning": "同伴；家伙；同类的",
    "forms": "复数 fellows",
    "family": [
      "fellowship n. 伙伴关系；奖学金"
    ],
    "collocations": [
      "fellow students",
      "a fellow worker",
      "fellow citizens"
    ],
    "example": "I discussed the idea with a fellow student.",
    "translation": "我和一位同学讨论了这个想法。",
    "note": "fellow常放在名词前表示同伴或同类的。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "figure",
    "phonetic": "/ˈfɪɡə/",
    "pos": "n./v.",
    "meaning": "数字；人物；身材；认为",
    "forms": "figures · figured · figuring",
    "family": [
      "figure out phr.v. 弄清楚"
    ],
    "collocations": [
      "figure out",
      "a public figure",
      "figure in"
    ],
    "example": "I can't figure out how this machine works.",
    "translation": "我弄不清这台机器是如何工作的。",
    "note": "figure out是高频短语，表示理解、弄清或计算出。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "file",
    "phonetic": "/faɪl/",
    "pos": "n./v.",
    "meaning": "文件；档案；提交",
    "forms": "files · filed · filing",
    "family": [
      "filing n. 归档"
    ],
    "collocations": [
      "a file of",
      "file a report",
      "keep on file"
    ],
    "example": "Please save the document as a PDF file.",
    "translation": "请把文档保存为PDF文件。",
    "note": "file可指计算机文件或纸质档案；file a report表示提交报告。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "final",
    "phonetic": "/ˈfaɪnəl/",
    "pos": "adj./n.",
    "meaning": "最后的；最终的；决赛",
    "forms": "finals; finally adv.; finalize v.",
    "family": [
      "finally adv. 最后；finalize v. 最终确定"
    ],
    "collocations": [
      "final decision",
      "in the final",
      "final result"
    ],
    "example": "We have reached a final decision.",
    "translation": "我们已经作出了最终决定。",
    "note": "final强调最后阶段或最终结果；finally常作句子副词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "finance",
    "phonetic": "/ˈfaɪnæns/",
    "pos": "n./v.",
    "meaning": "财政；金融；为……提供资金",
    "forms": "finances; financial adj.; financially adv.",
    "family": [
      "financial adj. 财政的；金融的"
    ],
    "collocations": [
      "personal finance",
      "finance a project",
      "financial support"
    ],
    "example": "The project is supported by public finance.",
    "translation": "这个项目由公共财政支持。",
    "note": "finance可作名词或动词；financial是常见派生形容词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fit",
    "phonetic": "/fɪt/",
    "pos": "v./adj./n.",
    "meaning": "适合；健康的；合身",
    "forms": "fits · fitted · fitted/fitting; fitness n.",
    "family": [
      "fitness n. 健康；适合"
    ],
    "collocations": [
      "fit in",
      "fit into",
      "be fit for",
      "keep fit"
    ],
    "example": "This jacket doesn't fit me.",
    "translation": "这件夹克不适合我。",
    "note": "fit作动词表示尺寸合适；fit in表示融入。",
    "collocationTranslations": [
      "",
      "",
      "",
      ""
    ]
  },
  {
    "word": "fix",
    "phonetic": "/fɪks/",
    "pos": "v.",
    "meaning": "修理；固定；确定；解决",
    "forms": "fixes · fixed · fixing",
    "family": [
      "fixed adj. 固定的；fixer n. 修理者"
    ],
    "collocations": [
      "fix a problem",
      "fix one's attention on",
      "fix a date"
    ],
    "example": "We need to fix the broken window.",
    "translation": "我们需要修好破损的窗户。",
    "note": "fix既可表示修理，也可表示安排日期或集中注意力。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "focus",
    "phonetic": "/ˈfəʊkəs/",
    "pos": "n./v.",
    "meaning": "焦点；集中；关注",
    "forms": "focuses · focused · focusing; plural focuses/foci",
    "family": [
      "focused adj. 专注的"
    ],
    "collocations": [
      "focus on",
      "bring into focus",
      "the focus of"
    ],
    "example": "Try to focus on one task at a time.",
    "translation": "尽量一次专注于一项任务。",
    "note": "focus on后接名词、代词或动名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "force",
    "phonetic": "/fɔːs/",
    "pos": "n./v.",
    "meaning": "力量；武力；迫使",
    "forms": "forces · forced · forcing",
    "family": [
      "forceful adj. 强有力的；forcefully adv."
    ],
    "collocations": [
      "force sb. to do",
      "by force",
      "come into force"
    ],
    "example": "The rules force companies to reduce waste.",
    "translation": "这些规定迫使企业减少浪费。",
    "note": "force sb. to do表示迫使某人做某事；被动结构为be forced to do。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "foreign",
    "phonetic": "/ˈfɒrən/",
    "pos": "adj.",
    "meaning": "外国的；陌生的",
    "forms": "foreigner n.",
    "family": [
      "foreigner n. 外国人"
    ],
    "collocations": [
      "foreign language",
      "foreign country",
      "be foreign to"
    ],
    "example": "Learning a foreign language takes practice.",
    "translation": "学习一门外语需要练习。",
    "note": "foreign是形容词；foreigner是名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "forest",
    "phonetic": "/ˈfɒrɪst/",
    "pos": "n.",
    "meaning": "森林",
    "forms": "forests; forested adj.",
    "family": [
      "forested adj. 森林覆盖的"
    ],
    "collocations": [
      "tropical forest",
      "forest fire",
      "protect forests"
    ],
    "example": "The forest is home to many wild animals.",
    "translation": "这片森林是许多野生动物的家园。",
    "note": "forest指较大面积的树林；注意与wood(s)的用法差异。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "form",
    "phonetic": "/fɔːm/",
    "pos": "n./v.",
    "meaning": "形式；表格；形成；组成",
    "forms": "forms · formed · forming; formation n.",
    "family": [
      "formal adj. 正式的；former adj. 以前的；formation n. 形成"
    ],
    "collocations": [
      "form a habit",
      "fill in a form",
      "take the form of"
    ],
    "example": "It takes time to form a good habit.",
    "translation": "养成一个好习惯需要时间。",
    "note": "form作动词可表示形成或组成；fill in/out a form表示填写表格。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "former",
    "phonetic": "/ˈfɔːmə/",
    "pos": "adj./n.",
    "meaning": "以前的；前者",
    "forms": "former · formerly adv.",
    "family": [
      "formerly adv. 以前"
    ],
    "collocations": [
      "the former...the latter",
      "a former student"
    ],
    "example": "Of the two plans, I prefer the former.",
    "translation": "这两个计划中，我更喜欢前者。",
    "note": "the former指前者，the latter指后者。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "fortunately",
    "phonetic": "/ˈfɔːtʃənətli/",
    "pos": "adv.",
    "meaning": "幸运地；幸亏",
    "forms": "fortunate adj.; fortune n.; unfortunate adj.",
    "family": [
      "fortune n. 运气；财富；unfortunately adv. 不幸地"
    ],
    "collocations": [
      "Fortunately for sb.",
      "be fortunate to do",
      "make a fortune"
    ],
    "example": "Fortunately, nobody was hurt in the accident.",
    "translation": "幸运的是，事故中没有人受伤。",
    "note": "fortunately常用于句首，修饰整个句子。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "forward",
    "phonetic": "/ˈfɔːwəd/",
    "pos": "adv./adj.",
    "meaning": "向前；前面的；转交",
    "forms": "forwards; forward v.",
    "family": [
      "forward-looking adj. 有远见的"
    ],
    "collocations": [
      "look forward to",
      "move forward",
      "put forward"
    ],
    "example": "I look forward to hearing from you.",
    "translation": "我期待收到你的来信。",
    "note": "look forward to中的to是介词，后接名词或动名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "found",
    "phonetic": "/faʊnd/",
    "pos": "v.",
    "meaning": "建立；创办",
    "forms": "founds · founded · founded · founding",
    "family": [
      "founder n. 创办者；foundation n. 基础；基金会"
    ],
    "collocations": [
      "found a company",
      "be founded in",
      "foundation of"
    ],
    "example": "The school was founded in 1950.",
    "translation": "这所学校创办于1950年。",
    "note": "found是建立；find的过去式和过去分词是found，注意区分。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "free",
    "phonetic": "/friː/",
    "pos": "adj./v./adv.",
    "meaning": "自由的；免费的；使摆脱",
    "forms": "freer · freest; frees · freed · freeing",
    "family": [
      "freedom n. 自由；freely adv. 自由地"
    ],
    "collocations": [
      "be free to do",
      "free of charge",
      "set sb. free"
    ],
    "example": "The museum is free to visit on Sundays.",
    "translation": "这家博物馆周日免费参观。",
    "note": "free of charge表示免费；be free to do表示可以自由做某事。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "freedom",
    "phonetic": "/ˈfriːdəm/",
    "pos": "n.",
    "meaning": "自由；自主权",
    "forms": "复数 freedoms",
    "family": [
      "free adj. 自由的；freely adv. 自由地"
    ],
    "collocations": [
      "freedom of speech",
      "freedom to do",
      "enjoy freedom"
    ],
    "example": "Freedom of speech is an important right.",
    "translation": "言论自由是一项重要权利。",
    "note": "freedom常与of或to do搭配。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "frequent",
    "phonetic": "/ˈfriːkwənt/",
    "pos": "adj.",
    "meaning": "频繁的；常见的",
    "forms": "more frequent · most frequent; frequently adv.; frequency n.",
    "family": [
      "frequently adv. 经常地；frequency n. 频率"
    ],
    "collocations": [
      "frequent visits",
      "frequent changes",
      "occur frequently"
    ],
    "example": "Frequent practice helps improve pronunciation.",
    "translation": "经常练习有助于改善发音。",
    "note": "frequent是形容词；frequently是副词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fresh",
    "phonetic": "/freʃ/",
    "pos": "adj.",
    "meaning": "新鲜的；清新的；新的",
    "forms": "fresher · freshest; freshly adv.",
    "family": [
      "freshness n. 新鲜；refresh v. 使恢复精神"
    ],
    "collocations": [
      "fresh air",
      "fresh water",
      "a fresh start"
    ],
    "example": "A short walk can give you a fresh start.",
    "translation": "短暂散步能让你重新振作。",
    "note": "fresh water表示淡水；fresh start表示新的开始。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "friendship",
    "phonetic": "/ˈfrendʃɪp/",
    "pos": "n.",
    "meaning": "友谊；友情",
    "forms": "复数 friendships; friend n.; friendly adj.",
    "family": [
      "friend n. 朋友；friendly adj. 友好的；friendship n. 友谊"
    ],
    "collocations": [
      "build a friendship",
      "close friendship",
      "friendship with"
    ],
    "example": "Their friendship has lasted for years.",
    "translation": "他们的友谊已经持续多年。",
    "note": "friendly虽以-ly结尾但通常是形容词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "frighten",
    "phonetic": "/ˈfraɪtn/",
    "pos": "v.",
    "meaning": "使害怕；使惊吓",
    "forms": "frightens · frightened · frightening",
    "family": [
      "fright n. 恐惧；frightened adj. 感到害怕的；frightening adj. 令人害怕的"
    ],
    "collocations": [
      "be frightened of",
      "frighten sb. into doing",
      "a frightening experience"
    ],
    "example": "The loud noise frightened the little child.",
    "translation": "巨大的声响吓到了那个小孩。",
    "note": "frightened描述人的感受；frightening描述令人害怕的事物。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "function",
    "phonetic": "/ˈfʌŋkʃən/",
    "pos": "n./v.",
    "meaning": "功能；作用；运转",
    "forms": "functions · functioned · functioning; functional adj.",
    "family": [
      "functional adj. 功能性的；functionality n. 功能性"
    ],
    "collocations": [
      "the function of",
      "function as",
      "perform a function"
    ],
    "example": "The heart functions as a pump.",
    "translation": "心脏起到泵的作用。",
    "note": "function as表示起……作用；function of表示……的功能。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "fund",
    "phonetic": "/fʌnd/",
    "pos": "n./v.",
    "meaning": "基金；资金；资助",
    "forms": "funds · funded · funding",
    "family": [
      "funding n. 资金；fundraiser n. 筹款者"
    ],
    "collocations": [
      "raise funds",
      "a fund for",
      "fund a project"
    ],
    "example": "The organization raises funds for education.",
    "translation": "这个组织为教育筹集资金。",
    "note": "fund可作名词或动词；funding常指资金支持。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "further",
    "phonetic": "/ˈfɜːðə/",
    "pos": "adj./adv./v.",
    "meaning": "进一步的；更远地；促进",
    "forms": "furthers · furthered · furthering",
    "family": [
      "furtherance n. 促进（正式）"
    ],
    "collocations": [
      "further information",
      "further study",
      "further one's career"
    ],
    "example": "Please contact us for further information.",
    "translation": "如需更多信息，请联系我们。",
    "note": "further可表示程度上的进一步；farther更常表示实际距离。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "gain",
    "phonetic": "/ɡeɪn/",
    "pos": "v./n.",
    "meaning": "获得；增加；收益",
    "forms": "gains · gained · gaining",
    "family": [
      "gainful adj. 有收益的"
    ],
    "collocations": [
      "gain experience",
      "gain weight",
      "make a gain"
    ],
    "example": "You can gain valuable experience from the project.",
    "translation": "你可以从这个项目中获得宝贵经验。",
    "note": "gain强调逐渐获得或增加；gain weight表示体重增加。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "general",
    "phonetic": "/ˈdʒenərəl/",
    "pos": "adj./n.",
    "meaning": "一般的；总体的；将军",
    "forms": "generally adv.; generalize v.; generalization n.",
    "family": [
      "generally adv. 通常；generalize v. 概括"
    ],
    "collocations": [
      "in general",
      "general idea",
      "generally speaking"
    ],
    "example": "In general, the plan seems reasonable.",
    "translation": "总的来说，这个计划似乎合理。",
    "note": "in general表示总体而言；generally speaking常作句首插入语。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "generation",
    "phonetic": "/ˌdʒenəˈreɪʃən/",
    "pos": "n.",
    "meaning": "一代人；产生；发电",
    "forms": "复数 generations; generate v.",
    "family": [
      "generate v. 产生；generational adj. 代际的"
    ],
    "collocations": [
      "the younger generation",
      "power generation",
      "generation gap"
    ],
    "example": "The younger generation has different interests.",
    "translation": "年轻一代有不同的兴趣。",
    "note": "generation gap表示代沟；power generation表示发电。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "generous",
    "phonetic": "/ˈdʒenərəs/",
    "pos": "adj.",
    "meaning": "慷慨的；大方的",
    "forms": "more generous · most generous; generosity n.",
    "family": [
      "generosity n. 慷慨；generously adv. 慷慨地"
    ],
    "collocations": [
      "be generous with",
      "be generous to",
      "a generous offer"
    ],
    "example": "She is generous with her time.",
    "translation": "她很愿意付出自己的时间。",
    "note": "be generous to sb.表示对某人慷慨；with后可接时间、金钱等。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "gentle",
    "phonetic": "/ˈdʒentl/",
    "pos": "adj.",
    "meaning": "温和的；轻柔的",
    "forms": "gentler · gentlest; gently adv.",
    "family": [
      "gentleness n. 温和；gently adv. 轻轻地"
    ],
    "collocations": [
      "a gentle voice",
      "gentle pressure",
      "treat sb. gently"
    ],
    "example": "He spoke in a gentle voice.",
    "translation": "他说话的声音很温和。",
    "note": "gentle描述态度、声音或动作温和。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "goal",
    "phonetic": "/ɡəʊl/",
    "pos": "n.",
    "meaning": "目标；球门；进球",
    "forms": "复数 goals",
    "family": [
      "goal-oriented adj. 目标导向的"
    ],
    "collocations": [
      "achieve a goal",
      "set a goal",
      "reach one's goal"
    ],
    "example": "Setting a clear goal can help you stay focused.",
    "translation": "设定明确目标能帮助你保持专注。",
    "note": "set a goal表示设定目标；achieve/reach a goal表示实现目标。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "grade",
    "phonetic": "/ɡreɪd/",
    "pos": "n./v.",
    "meaning": "年级；成绩；等级；评分",
    "forms": "grades · graded · grading",
    "family": [
      "grading n. 评分；grader n. 评分者"
    ],
    "collocations": [
      "get good grades",
      "grade students",
      "grade A"
    ],
    "example": "She got excellent grades in science.",
    "translation": "她的理科成绩非常优秀。",
    "note": "grade可指学校年级、成绩等级或评分。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "gradual",
    "phonetic": "/ˈɡrædʒuəl/",
    "pos": "adj.",
    "meaning": "逐渐的；渐进的",
    "forms": "more gradual · most gradual; gradually adv.",
    "family": [
      "gradually adv. 逐渐地"
    ],
    "collocations": [
      "a gradual change",
      "gradual improvement",
      "gradually increase"
    ],
    "example": "Learning takes gradual improvement over time.",
    "translation": "学习需要随着时间逐步进步。",
    "note": "gradual为形容词；gradually为副词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "graduate",
    "phonetic": "/ˈɡrædʒueɪt/",
    "pos": "v./n.",
    "meaning": "毕业；毕业生",
    "forms": "graduates · graduated · graduating; graduation n.",
    "family": [
      "graduation n. 毕业；graduate n. 毕业生"
    ],
    "collocations": [
      "graduate from",
      "graduate in",
      "a university graduate"
    ],
    "example": "He graduated from university last year.",
    "translation": "他去年大学毕业。",
    "note": "graduate from表示从某学校毕业；graduate in表示毕业于某专业。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "grant",
    "phonetic": "/ɡrɑːnt/",
    "pos": "v./n.",
    "meaning": "授予；批准；拨款",
    "forms": "grants · granted · granting",
    "family": [
      "granted conj. 诚然（固定用法）"
    ],
    "collocations": [
      "grant permission",
      "grant sb. sth.",
      "take it for granted"
    ],
    "example": "The university granted her a scholarship.",
    "translation": "大学授予了她一项奖学金。",
    "note": "grant sb. sth.表示授予某人某物；take...for granted表示想当然。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "grateful",
    "phonetic": "/ˈɡreɪtfəl/",
    "pos": "adj.",
    "meaning": "感激的；感谢的",
    "forms": "more grateful · most grateful; gratitude n.",
    "family": [
      "gratitude n. 感激；gratefully adv."
    ],
    "collocations": [
      "be grateful to sb. for sth.",
      "deeply grateful",
      "express gratitude"
    ],
    "example": "I'm grateful to you for your help.",
    "translation": "我很感激你给予的帮助。",
    "note": "常用结构be grateful to sb. for sth.。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "greatly",
    "phonetic": "/ˈɡreɪtli/",
    "pos": "adv.",
    "meaning": "非常；极大地",
    "forms": "great adj.; greatness n.",
    "family": [
      "great adj. 伟大的；greatness n. 伟大"
    ],
    "collocations": [
      "greatly improve",
      "be greatly affected",
      "vary greatly"
    ],
    "example": "Her confidence has greatly improved.",
    "translation": "她的自信心有了很大提升。",
    "note": "greatly修饰动词或过去分词，表示程度很大。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "growth",
    "phonetic": "/ɡrəʊθ/",
    "pos": "n.",
    "meaning": "成长；增长；生长",
    "forms": "grow · grew · grown; growing adj.",
    "family": [
      "grow v. 生长；grown-up n./adj. 成年人/成年的"
    ],
    "collocations": [
      "economic growth",
      "personal growth",
      "growth rate"
    ],
    "example": "Regular reading supports personal growth.",
    "translation": "经常阅读有助于个人成长。",
    "note": "growth既可指生物生长，也可指数量、经济或个人发展。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "habit",
    "phonetic": "/ˈhæbɪt/",
    "pos": "n.",
    "meaning": "习惯；习性",
    "forms": "habits; habitual adj.",
    "family": [
      "habitual adj. 习惯性的；habitually adv. 习惯地"
    ],
    "collocations": [
      "form a habit",
      "get into the habit of",
      "break a habit"
    ],
    "example": "Reading before bed has become a habit.",
    "translation": "睡前阅读已经成了一个习惯。",
    "note": "habit通常指长期形成的行为；get into the habit of后接名词或动名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "handle",
    "phonetic": "/ˈhændl/",
    "pos": "v./n.",
    "meaning": "处理；应付；把手",
    "forms": "handles · handled · handling",
    "family": [
      "handler n. 操作者；handling n. 处理"
    ],
    "collocations": [
      "handle a problem",
      "handle pressure",
      "door handle"
    ],
    "example": "She knows how to handle difficult situations.",
    "translation": "她知道如何处理困难的情况。",
    "note": "handle作动词表示处理或应付，语气较直接。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "harm",
    "phonetic": "/hɑːm/",
    "pos": "n./v.",
    "meaning": "伤害；损害",
    "forms": "harms · harmed · harming; harmful adj.",
    "family": [
      "harmful adj. 有害的；harmless adj. 无害的"
    ],
    "collocations": [
      "do harm to",
      "be harmful to",
      "without harm"
    ],
    "example": "Too much sugar can be harmful to your health.",
    "translation": "摄入过多糖分可能有害健康。",
    "note": "do harm to与be harmful to都表示对……有害。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "harmful",
    "phonetic": "/ˈhɑːmfəl/",
    "pos": "adj.",
    "meaning": "有害的",
    "forms": "more harmful · most harmful; harm n./v.",
    "family": [
      "harmless adj. 无害的；harmfully adv."
    ],
    "collocations": [
      "be harmful to",
      "harmful effects",
      "harmful substances"
    ],
    "example": "Smoking is harmful to the lungs.",
    "translation": "吸烟有害肺部健康。",
    "note": "形容词harmful常与介词to搭配。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "harvest",
    "phonetic": "/ˈhɑːvɪst/",
    "pos": "n./v.",
    "meaning": "收获；收割；成果",
    "forms": "harvests · harvested · harvesting",
    "family": [
      "harvester n. 收割机；harvestable adj."
    ],
    "collocations": [
      "the harvest season",
      "harvest crops",
      "a rich harvest"
    ],
    "example": "Farmers are busy harvesting rice in autumn.",
    "translation": "农民们秋天忙着收割水稻。",
    "note": "harvest既可指收割行为，也可指收获的成果。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "head",
    "phonetic": "/hed/",
    "pos": "n./v.",
    "meaning": "头；负责人；朝……前进",
    "forms": "heads · headed · heading",
    "family": [
      "heading n. 标题；headache n. 头痛"
    ],
    "collocations": [
      "head for",
      "head teacher",
      "head of a team"
    ],
    "example": "We headed for the station after lunch.",
    "translation": "午饭后我们朝车站走去。",
    "note": "head for表示朝某地前进；head作负责人时可作名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "health",
    "phonetic": "/helθ/",
    "pos": "n.",
    "meaning": "健康；卫生",
    "forms": "healthy adj.; unhealthy adj.; healthily adv.",
    "family": [
      "healthy adj. 健康的；healthcare n. 医疗保健"
    ],
    "collocations": [
      "in good health",
      "health care",
      "mental health"
    ],
    "example": "Regular exercise is good for your health.",
    "translation": "经常锻炼有益健康。",
    "note": "health是名词；healthy是形容词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "healthy",
    "phonetic": "/ˈhelθi/",
    "pos": "adj.",
    "meaning": "健康的；有益健康的",
    "forms": "healthier · healthiest; health n.",
    "family": [
      "healthily adv. 健康地；unhealthy adj. 不健康的"
    ],
    "collocations": [
      "a healthy diet",
      "stay healthy",
      "healthy lifestyle"
    ],
    "example": "A healthy lifestyle includes enough sleep.",
    "translation": "健康的生活方式包括充足的睡眠。",
    "note": "healthy可形容人、饮食、环境或发展状况。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "heat",
    "phonetic": "/hiːt/",
    "pos": "n./v.",
    "meaning": "热；热量；加热",
    "forms": "heats · heated · heating",
    "family": [
      "heater n. 加热器；heating n. 暖气"
    ],
    "collocations": [
      "heat up",
      "in the heat",
      "heat energy"
    ],
    "example": "Heat the water before adding the tea.",
    "translation": "加茶之前先把水加热。",
    "note": "heat up表示加热或升温；heat也可指激烈程度。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "heavily",
    "phonetic": "/ˈhevɪli/",
    "pos": "adv.",
    "meaning": "大量地；沉重地；猛烈地",
    "forms": "heavy adj.; heavier · heaviest",
    "family": [
      "heavy adj. 重的；heaviness n. 沉重"
    ],
    "collocations": [
      "rain heavily",
      "rely heavily on",
      "breathe heavily"
    ],
    "example": "It was raining heavily when we left.",
    "translation": "我们离开时正下着大雨。",
    "note": "heavily是副词，可修饰rain、depend、rely等动词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "height",
    "phonetic": "/haɪt/",
    "pos": "n.",
    "meaning": "高度；身高",
    "forms": "heights; high adj.; heighten v.",
    "family": [
      "high adj. 高的；heighten v. 加高；增强"
    ],
    "collocations": [
      "at a height of",
      "in height",
      "reach a height"
    ],
    "example": "The tree is about ten metres in height.",
    "translation": "这棵树大约有十米高。",
    "note": "height是名词；high是形容词或副词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "helpful",
    "phonetic": "/ˈhelpfəl/",
    "pos": "adj.",
    "meaning": "有帮助的；乐于助人的",
    "forms": "more helpful · most helpful; help n./v.",
    "family": [
      "helpless adj. 无助的；helpfully adv."
    ],
    "collocations": [
      "be helpful to",
      "helpful advice",
      "find sth. helpful"
    ],
    "example": "The examples are helpful to beginners.",
    "translation": "这些例子对初学者很有帮助。",
    "note": "be helpful to表示对……有帮助。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "hesitate",
    "phonetic": "/ˈhezɪteɪt/",
    "pos": "v.",
    "meaning": "犹豫；迟疑",
    "forms": "hesitates · hesitated · hesitating; hesitation n.",
    "family": [
      "hesitation n. 犹豫；hesitant adj. 犹豫的"
    ],
    "collocations": [
      "hesitate to do",
      "without hesitation",
      "hesitate about"
    ],
    "example": "Don't hesitate to ask if you need help.",
    "translation": "如果需要帮助，尽管开口问。",
    "note": "hesitate to do表示犹豫是否做某事；without hesitation表示毫不犹豫。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "hide",
    "phonetic": "/haɪd/",
    "pos": "v.",
    "meaning": "隐藏；躲藏",
    "forms": "hides · hid · hidden · hiding",
    "family": [
      "hidden adj. 隐藏的；hide-and-seek n. 捉迷藏"
    ],
    "collocations": [
      "hide from",
      "hide sth. away",
      "hide the truth"
    ],
    "example": "The cat hid under the sofa.",
    "translation": "猫躲在沙发下面。",
    "note": "过去式hid，过去分词hidden，注意不规则变化。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "highly",
    "phonetic": "/ˈhaɪli/",
    "pos": "adv.",
    "meaning": "高度地；非常；赞赏地",
    "forms": "high adj.; higher · highest",
    "family": [
      "height n. 高度；highly regarded adj. 备受尊敬的"
    ],
    "collocations": [
      "highly effective",
      "highly likely",
      "think highly of"
    ],
    "example": "The book is highly recommended by teachers.",
    "translation": "这本书受到老师们的高度推荐。",
    "note": "highly常表示程度或评价；high可表示具体高度。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "historical",
    "phonetic": "/hɪˈstɒrɪkəl/",
    "pos": "adj.",
    "meaning": "历史的；有关历史的",
    "forms": "history n.; historically adv.",
    "family": [
      "historian n. 历史学家；historic adj. 有历史意义的"
    ],
    "collocations": [
      "historical event",
      "historical research",
      "historical records"
    ],
    "example": "The museum keeps many historical documents.",
    "translation": "这座博物馆保存着许多历史文献。",
    "note": "historical表示与历史有关；historic强调具有重大历史意义。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "history",
    "phonetic": "/ˈhɪstəri/",
    "pos": "n.",
    "meaning": "历史；发展史；履历",
    "forms": "histories; historical adj.; historian n.",
    "family": [
      "historian n. 历史学家；historic adj. 有历史意义的"
    ],
    "collocations": [
      "make history",
      "a long history",
      "the history of"
    ],
    "example": "The city has a history of more than a thousand years.",
    "translation": "这座城市有一千多年的历史。",
    "note": "history可指过去发生的事情，也可指某事物的发展历程。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "honest",
    "phonetic": "/ˈɒnɪst/",
    "pos": "adj.",
    "meaning": "诚实的；正直的",
    "forms": "more honest · most honest; honesty n.",
    "family": [
      "honesty n. 诚实；honestly adv. 诚实地"
    ],
    "collocations": [
      "be honest with",
      "to be honest",
      "an honest mistake"
    ],
    "example": "To be honest, I don't agree with the plan.",
    "translation": "说实话，我不同意这个计划。",
    "note": "honest以元音音素开头，前面用an；honest中的h不发音。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "honour",
    "phonetic": "/ˈɒnə/",
    "pos": "n./v.",
    "meaning": "荣誉；尊敬；给予荣誉",
    "forms": "honours · honoured · honouring",
    "family": [
      "honourable adj. 可敬的；honorary adj. 荣誉的"
    ],
    "collocations": [
      "in honour of",
      "have the honour to",
      "honour a promise"
    ],
    "example": "The concert was held in honour of the volunteers.",
    "translation": "这场音乐会是为向志愿者致敬而举办的。",
    "note": "honour是英式拼写，美式常写honor。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "hopeful",
    "phonetic": "/ˈhəʊpfəl/",
    "pos": "adj.",
    "meaning": "有希望的；抱有希望的",
    "forms": "more hopeful · most hopeful; hope n./v.",
    "family": [
      "hopeless adj. 无望的；hopefully adv. 有希望地"
    ],
    "collocations": [
      "be hopeful about",
      "a hopeful sign",
      "remain hopeful"
    ],
    "example": "There are hopeful signs of improvement.",
    "translation": "出现了令人看到改善希望的迹象。",
    "note": "hopeful表示抱有希望；hopefully也常用作句子副词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "objective",
    "phonetic": "/əbˈdʒektɪv/",
    "pos": "n./adj.",
    "meaning": "目标；客观的",
    "forms": "object n. 物体；objectivity n. 客观性；objectively adv.",
    "family": [
      "object n. 物体；objectivity n. 客观性；objectively adv."
    ],
    "collocations": [
      "achieve an objective",
      "objective evidence"
    ],
    "example": "Our main objective is to improve the quality of education.",
    "translation": "我们的主要目标是提高教育质量。",
    "note": "objective作名词表示目标；作形容词表示客观的。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "observe",
    "phonetic": "/əbˈzɜːv/",
    "pos": "v.",
    "meaning": "观察；遵守；评论",
    "forms": "observation n. 观察；observer n. 观察者；observant adj. 善于观察的",
    "family": [
      "observation n. 观察；observer n. 观察者；observant adj. 善于观察的"
    ],
    "collocations": [
      "observe carefully",
      "observe a rule"
    ],
    "example": "Scientists observe the behaviour of animals in the wild.",
    "translation": "科学家观察野生动物的行为。",
    "note": "observe a rule表示遵守规则；observe sb. doing表示观察某人正在做。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "obtain",
    "phonetic": "/əbˈteɪn/",
    "pos": "v.",
    "meaning": "获得；得到",
    "forms": "obtainable adj. 可获得的；obtainment n. 获得",
    "family": [
      "obtainable adj. 可获得的；obtainment n. 获得"
    ],
    "collocations": [
      "obtain permission",
      "obtain information"
    ],
    "example": "You must obtain permission before entering the laboratory.",
    "translation": "进入实验室前必须获得许可。",
    "note": "obtain较正式，强调经过努力或程序获得。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "obvious",
    "phonetic": "/ˈɒbviəs/",
    "pos": "adj.",
    "meaning": "明显的；显而易见的",
    "forms": "obviously adv. 显然；obviousness n. 明显",
    "family": [
      "obviously adv. 显然；obviousness n. 明显"
    ],
    "collocations": [
      "it is obvious that",
      "obvious reason"
    ],
    "example": "It is obvious that regular practice improves performance.",
    "translation": "显然，定期练习能够提高表现。",
    "note": "常用It is obvious that...；obvious不等于certain。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "occasion",
    "phonetic": "/əˈkeɪʒən/",
    "pos": "n.",
    "meaning": "场合；时机；时刻",
    "forms": "occasional adj. 偶尔的；occasionally adv. 偶尔地",
    "family": [
      "occasional adj. 偶尔的；occasionally adv. 偶尔地"
    ],
    "collocations": [
      "on this occasion",
      "special occasion"
    ],
    "example": "We met on several occasions.",
    "translation": "我们见过好几次。",
    "note": "on occasion表示有时；on this occasion表示在这一次。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "occupy",
    "phonetic": "/ˈɒkjupaɪ/",
    "pos": "v.",
    "meaning": "占据；占用；使忙碌",
    "forms": "occupation n. 职业；occupant n. 居住者；occupied adj. 忙碌的",
    "family": [
      "occupation n. 职业；occupant n. 居住者；occupied adj. 忙碌的"
    ],
    "collocations": [
      "occupy space",
      "be occupied with"
    ],
    "example": "The desk occupies too much space in the small room.",
    "translation": "这张桌子占据了小房间太多空间。",
    "note": "be occupied with sth.表示忙于某事；occupation也表示职业。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "occur",
    "phonetic": "/əˈkɜː(r)/",
    "pos": "v.",
    "meaning": "发生；出现；想到",
    "forms": "occurrence n. 发生；recurring adj. 反复出现的",
    "family": [
      "occurrence n. 发生；recurring adj. 反复出现的"
    ],
    "collocations": [
      "occur to sb.",
      "occur frequently"
    ],
    "example": "The idea occurred to me during the discussion.",
    "translation": "这个想法是在讨论过程中突然出现在我脑海中的。",
    "note": "sth. occur to sb.表示某人突然想到某事。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "official",
    "phonetic": "/əˈfɪʃəl/",
    "pos": "adj./n.",
    "meaning": "官方的；正式的；官员",
    "forms": "officially adv. 官方地；office n. 办公室",
    "family": [
      "officially adv. 官方地；office n. 办公室"
    ],
    "collocations": [
      "official website",
      "official announcement"
    ],
    "example": "Please check the official website for the latest information.",
    "translation": "请查看官方网站获取最新信息。",
    "note": "official可作形容词或名词；officially表示官方地。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "operate",
    "phonetic": "/ˈɒpəreɪt/",
    "pos": "v.",
    "meaning": "操作；运转；经营；动手术",
    "forms": "operation n. 操作；operational adj. 运作中的；operator n. 操作员",
    "family": [
      "operation n. 操作；operational adj. 运作中的；operator n. 操作员"
    ],
    "collocations": [
      "operate a machine",
      "operate on a patient"
    ],
    "example": "Only trained staff may operate this equipment.",
    "translation": "只有受过培训的员工才能操作这台设备。",
    "note": "operate on sb.表示给某人做手术。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "operation",
    "phonetic": "/ˌɒpəˈreɪʃən/",
    "pos": "n.",
    "meaning": "操作；运作；手术；行动",
    "forms": "operate v. 操作；operator n. 操作员；operational adj.",
    "family": [
      "operate v. 操作；operator n. 操作员；operational adj."
    ],
    "collocations": [
      "in operation",
      "carry out an operation"
    ],
    "example": "The new system is now in operation.",
    "translation": "新系统现在已经投入运行。",
    "note": "in operation表示在运行；operation还可表示外科手术。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "opportunity",
    "phonetic": "/ˌɒpəˈtjuːnəti/",
    "pos": "n.",
    "meaning": "机会；时机",
    "forms": "opportune adj. 合适的；opportunely adv. 恰好地",
    "family": [
      "opportune adj. 合适的；opportunely adv. 恰好地"
    ],
    "collocations": [
      "opportunity to do",
      "take an opportunity"
    ],
    "example": "This course gives students an opportunity to practise speaking.",
    "translation": "这门课程给学生提供了练习口语的机会。",
    "note": "常用an opportunity to do sth.。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "oppose",
    "phonetic": "/əˈpəʊz/",
    "pos": "v.",
    "meaning": "反对；抵制",
    "forms": "opposition n. 反对；opposed adj. 反对的；opposing adj.",
    "family": [
      "opposition n. 反对；opposed adj. 反对的；opposing adj."
    ],
    "collocations": [
      "oppose a plan",
      "be opposed to"
    ],
    "example": "Many residents oppose the plan to cut down the trees.",
    "translation": "许多居民反对砍伐树木的计划。",
    "note": "oppose是及物动词；be opposed to中的to是介词，后接名词或doing。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "opposite",
    "phonetic": "/ˈɒpəzɪt/",
    "pos": "adj./n./prep.",
    "meaning": "相反的；对面的人或物；在……对面",
    "forms": "opposition n. 对立；oppositely adv.",
    "family": [
      "opposition n. 对立；oppositely adv."
    ],
    "collocations": [
      "opposite direction",
      "the opposite of",
      "opposite the station"
    ],
    "example": "The bank is opposite the railway station.",
    "translation": "银行在火车站对面。",
    "note": "opposite可作介词，后面直接接地点名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "ordinary",
    "phonetic": "/ˈɔːdənəri/",
    "pos": "adj.",
    "meaning": "普通的；平常的",
    "forms": "ordinarily adv. 通常；extraordinary adj. 非凡的",
    "family": [
      "ordinarily adv. 通常；extraordinary adj. 非凡的"
    ],
    "collocations": [
      "ordinary people",
      "ordinary life"
    ],
    "example": "An ordinary day can become special through small acts of kindness.",
    "translation": "平凡的一天也能因小小的善举而变得特别。",
    "note": "ordinary强调普通；normal强调符合常态或标准。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "organize",
    "phonetic": "/ˈɔːɡənaɪz/",
    "pos": "v.",
    "meaning": "组织；安排；整理",
    "forms": "organization n. 组织；organized adj. 有条理的；organizer n. 组织者",
    "family": [
      "organization n. 组织；organized adj. 有条理的；organizer n. 组织者"
    ],
    "collocations": [
      "organize an event",
      "organize information"
    ],
    "example": "We need to organize the information before writing the report.",
    "translation": "写报告前我们需要整理信息。",
    "note": "organize为美式拼写；英式常写organise。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "organization",
    "phonetic": "/ˌɔːɡənaɪˈzeɪʃən/",
    "pos": "n.",
    "meaning": "组织；机构；组织工作",
    "forms": "organize v. 组织；organizational adj. 组织的",
    "family": [
      "organize v. 组织；organizational adj. 组织的"
    ],
    "collocations": [
      "international organization",
      "non-profit organization"
    ],
    "example": "The organization provides free lessons for children.",
    "translation": "这个机构为儿童提供免费课程。",
    "note": "organization可指机构，也可指组织安排过程。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "origin",
    "phonetic": "/ˈɒrɪdʒɪn/",
    "pos": "n.",
    "meaning": "起源；来源；出身",
    "forms": "original adj. 原来的；originate v. 起源；originally adv.",
    "family": [
      "original adj. 原来的；originate v. 起源；originally adv."
    ],
    "collocations": [
      "the origin of",
      "country of origin"
    ],
    "example": "Researchers are studying the origin of the disease.",
    "translation": "研究人员正在研究这种疾病的起源。",
    "note": "origin强调来源或起点；original强调最初的或原创的。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "original",
    "phonetic": "/əˈrɪdʒənəl/",
    "pos": "adj./n.",
    "meaning": "原来的；原创的；原作",
    "forms": "origin n. 起源；originality n. 独创性；originally adv.",
    "family": [
      "origin n. 起源；originality n. 独创性；originally adv."
    ],
    "collocations": [
      "original idea",
      "original version"
    ],
    "example": "The museum displays the original painting.",
    "translation": "博物馆展出了那幅原作。",
    "note": "original可指原作、原创作品或最初版本。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "otherwise",
    "phonetic": "/ˈʌðəwaɪz/",
    "pos": "adv.",
    "meaning": "否则；除此之外；在其他方面",
    "forms": "other adj. 其他的；otherwise adv. 否则",
    "family": [
      "other adj. 其他的；otherwise adv. 否则"
    ],
    "collocations": [
      "or otherwise",
      "unless otherwise stated"
    ],
    "example": "Wear a coat; otherwise, you may feel cold.",
    "translation": "穿上外套，否则你可能会觉得冷。",
    "note": "otherwise常表示否则，连接前后因果关系。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "outcome",
    "phonetic": "/ˈaʊtkʌm/",
    "pos": "n.",
    "meaning": "结果；后果",
    "forms": "come v. 来；outgoing adj. 外向的",
    "family": [
      "come v. 来；outgoing adj. 外向的"
    ],
    "collocations": [
      "possible outcome",
      "learning outcomes"
    ],
    "example": "The outcome depends on how carefully we prepare.",
    "translation": "结果取决于我们准备得有多认真。",
    "note": "outcome强调最终结果；output通常指产出或输出量。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "outline",
    "phonetic": "/ˈaʊtlaɪn/",
    "pos": "n./v.",
    "meaning": "提纲；轮廓；概述",
    "forms": "outlined adj. 概述的；outlining n. 列提纲",
    "family": [
      "outlined adj. 概述的；outlining n. 列提纲"
    ],
    "collocations": [
      "outline a plan",
      "essay outline"
    ],
    "example": "Before writing, make an outline of your main points.",
    "translation": "写作前先列出主要观点的提纲。",
    "note": "outline作动词表示概述或列出轮廓。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "overcome",
    "phonetic": "/ˌəʊvəˈkʌm/",
    "pos": "v.",
    "meaning": "克服；战胜；受到强烈影响",
    "forms": "overcame 过去式；overcome 过去分词；overcoming 现在分词",
    "family": [
      "overcame 过去式；overcome 过去分词；overcoming 现在分词"
    ],
    "collocations": [
      "overcome difficulties",
      "overcome fear"
    ],
    "example": "She worked hard to overcome her fear of speaking in public.",
    "translation": "她努力克服了在公众面前讲话的恐惧。",
    "note": "不规则变化：overcome—overcame—overcome。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "overlook",
    "phonetic": "/ˌəʊvəˈlʊk/",
    "pos": "v.",
    "meaning": "忽视；俯瞰；宽恕",
    "forms": "overlooked adj. 被忽视的；overlooking part. 俯瞰",
    "family": [
      "overlooked adj. 被忽视的；overlooking part. 俯瞰"
    ],
    "collocations": [
      "overlook a mistake",
      "overlook the sea"
    ],
    "example": "The hotel room overlooks the sea.",
    "translation": "这间酒店客房可以俯瞰大海。",
    "note": "overlook既可表示忽视，也可表示从高处俯瞰。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "owe",
    "phonetic": "/əʊ/",
    "pos": "v.",
    "meaning": "欠；归功于",
    "forms": "owing adj. 欠着的；owing to prep. 由于",
    "family": [
      "owing adj. 欠着的；owing to prep. 由于"
    ],
    "collocations": [
      "owe sb. money",
      "owe ... to",
      "owing to"
    ],
    "example": "I owe my success to the support of my family.",
    "translation": "我的成功归功于家人的支持。",
    "note": "owe A to B表示把A归功于B；owing to表示由于。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "own",
    "phonetic": "/əʊn/",
    "pos": "adj./pron./v.",
    "meaning": "自己的；拥有；承认",
    "forms": "owner n. 所有者；ownership n. 所有权",
    "family": [
      "owner n. 所有者；ownership n. 所有权"
    ],
    "collocations": [
      "on one's own",
      "of one's own",
      "own a house"
    ],
    "example": "She runs her own small business.",
    "translation": "她经营着自己的小企业。",
    "note": "on one's own表示独自；of one's own表示属于自己的。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "pace",
    "phonetic": "/peɪs/",
    "pos": "n./v.",
    "meaning": "速度；步伐；调整速度",
    "forms": "pacemaker n. 起搏器/领跑者；pacing n. 节奏控制",
    "family": [
      "pacemaker n. 起搏器/领跑者；pacing n. 节奏控制"
    ],
    "collocations": [
      "at one's own pace",
      "keep pace with"
    ],
    "example": "You can learn at your own pace.",
    "translation": "你可以按照自己的节奏学习。",
    "note": "keep pace with表示跟上；pace oneself表示合理安排速度。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "package",
    "phonetic": "/ˈpækɪdʒ/",
    "pos": "n./v.",
    "meaning": "包裹；一揽子方案；包装",
    "forms": "pack v. 打包；packaging n. 包装",
    "family": [
      "pack v. 打包；packaging n. 包装"
    ],
    "collocations": [
      "package deal",
      "package a product"
    ],
    "example": "The company offers a package of online services.",
    "translation": "这家公司提供一揽子在线服务。",
    "note": "package可指实体包裹、组合方案或软件包。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "participate",
    "phonetic": "/pɑːˈtɪsɪpeɪt/",
    "pos": "v.",
    "meaning": "参加；参与",
    "forms": "participation n. 参与；participant n. 参与者",
    "family": [
      "participation n. 参与；participant n. 参与者"
    ],
    "collocations": [
      "participate in",
      "active participation"
    ],
    "example": "All students are encouraged to participate in class discussions.",
    "translation": "鼓励所有学生参与课堂讨论。",
    "note": "participate是不及物动词，通常与in连用。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "particular",
    "phonetic": "/pəˈtɪkjələ(r)/",
    "pos": "adj./n.",
    "meaning": "特别的；特定的；细节",
    "forms": "particularly adv. 尤其；particularity n. 特性",
    "family": [
      "particularly adv. 尤其；particularity n. 特性"
    ],
    "collocations": [
      "in particular",
      "be particular about"
    ],
    "example": "Is there any particular reason for your decision?",
    "translation": "你做这个决定有什么特别的原因吗？",
    "note": "in particular表示尤其；be particular about表示对……挑剔或讲究。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "passage",
    "phonetic": "/ˈpæsɪdʒ/",
    "pos": "n.",
    "meaning": "段落；通道；通过；旅程",
    "forms": "pass v. 通过；passageway n. 走廊；passenger n. 乘客",
    "family": [
      "pass v. 通过；passageway n. 走廊；passenger n. 乘客"
    ],
    "collocations": [
      "reading passage",
      "a passage of time"
    ],
    "example": "Read the passage and answer the questions.",
    "translation": "阅读这段文章并回答问题。",
    "note": "阅读题中的passage通常指文章或语篇。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "passenger",
    "phonetic": "/ˈpæsɪndʒə(r)/",
    "pos": "n.",
    "meaning": "乘客；旅客",
    "forms": "passage n. 通道；pass v. 通过",
    "family": [
      "passage n. 通道；pass v. 通过"
    ],
    "collocations": [
      "air passenger",
      "passenger train"
    ],
    "example": "Every passenger must wear a seat belt.",
    "translation": "每位乘客都必须系好安全带。",
    "note": "passenger指乘坐交通工具的人；driver指驾驶员。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "patience",
    "phonetic": "/ˈpeɪʃəns/",
    "pos": "n.",
    "meaning": "耐心；忍耐",
    "forms": "patient adj./n. 有耐心的/病人；patiently adv. 耐心地",
    "family": [
      "patient adj./n. 有耐心的/病人；patiently adv. 耐心地"
    ],
    "collocations": [
      "have patience",
      "lose patience",
      "with patience"
    ],
    "example": "Learning a new skill takes time and patience.",
    "translation": "学习一项新技能需要时间和耐心。",
    "note": "patience是不可数名词；patient作名词时表示病人。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "patient",
    "phonetic": "/ˈpeɪʃənt/",
    "pos": "adj./n.",
    "meaning": "有耐心的；病人",
    "forms": "patience n. 耐心；patiently adv. 耐心地；impatient adj.",
    "family": [
      "patience n. 耐心；patiently adv. 耐心地；impatient adj."
    ],
    "collocations": [
      "be patient with",
      "patient care"
    ],
    "example": "Please be patient with yourself when learning something new.",
    "translation": "学习新事物时请对自己耐心一些。",
    "note": "be patient with sb.表示对某人有耐心。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pattern",
    "phonetic": "/ˈpætən/",
    "pos": "n.",
    "meaning": "模式；图案；规律",
    "forms": "patterned adj. 有图案的；patterning n. 模式形成",
    "family": [
      "patterned adj. 有图案的；patterning n. 模式形成"
    ],
    "collocations": [
      "follow a pattern",
      "behaviour pattern"
    ],
    "example": "The data show a clear pattern.",
    "translation": "这些数据呈现出明显的规律。",
    "note": "pattern可指规律、行为模式或装饰图案。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "perform",
    "phonetic": "/pəˈfɔːm/",
    "pos": "v.",
    "meaning": "表演；执行；表现",
    "forms": "performance n. 表演；performer n. 表演者",
    "family": [
      "performance n. 表演；performer n. 表演者"
    ],
    "collocations": [
      "perform a task",
      "perform well",
      "perform an experiment"
    ],
    "example": "The students will perform a short play.",
    "translation": "学生们将表演一部短剧。",
    "note": "perform a task表示执行任务；perform an experiment表示做实验。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "performance",
    "phonetic": "/pəˈfɔːməns/",
    "pos": "n.",
    "meaning": "表现；表演；性能",
    "forms": "perform v. 表演；performer n. 表演者",
    "family": [
      "perform v. 表演；performer n. 表演者"
    ],
    "collocations": [
      "give a performance",
      "job performance"
    ],
    "example": "Regular feedback can improve performance.",
    "translation": "定期反馈能够改善表现。",
    "note": "performance可指个人表现、舞台表演或机器性能。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "period",
    "phonetic": "/ˈpɪəriəd/",
    "pos": "n.",
    "meaning": "时期；阶段；课时；句号",
    "forms": "periodic adj. 周期性的；periodically adv. 定期地",
    "family": [
      "periodic adj. 周期性的；periodically adv. 定期地"
    ],
    "collocations": [
      "a period of time",
      "during this period"
    ],
    "example": "The region experienced a period of rapid growth.",
    "translation": "这个地区经历了一段快速发展的时期。",
    "note": "period可指时间阶段、学校课时或标点句号。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "permanent",
    "phonetic": "/ˈpɜːmənənt/",
    "pos": "adj.",
    "meaning": "永久的；长期的",
    "forms": "permanently adv. 永久地；permanence n. 永久性；temporary adj.",
    "family": [
      "permanently adv. 永久地；permanence n. 永久性；temporary adj."
    ],
    "collocations": [
      "permanent job",
      "permanent change"
    ],
    "example": "The repair is intended to provide a permanent solution.",
    "translation": "这次维修旨在提供一个长期解决方案。",
    "note": "permanent与temporary相对。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "permit",
    "phonetic": "/pəˈmɪt/",
    "pos": "v./n.",
    "meaning": "允许；许可证",
    "forms": "permission n. 许可；permitted adj. 获准的；permissible adj.",
    "family": [
      "permission n. 许可；permitted adj. 获准的；permissible adj."
    ],
    "collocations": [
      "permit sb. to do",
      "weather permitting"
    ],
    "example": "The rules do not permit visitors to take photographs.",
    "translation": "规定不允许访客拍照。",
    "note": "permit sb. to do表示允许某人做某事。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "permission",
    "phonetic": "/pəˈmɪʃən/",
    "pos": "n.",
    "meaning": "许可；批准",
    "forms": "permit v. 允许；permissible adj. 可允许的",
    "family": [
      "permit v. 允许；permissible adj. 可允许的"
    ],
    "collocations": [
      "ask for permission",
      "with permission"
    ],
    "example": "You need permission to use this room.",
    "translation": "你需要获得许可才能使用这个房间。",
    "note": "permission通常不可数；ask permission to do表示请求许可。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "persuade",
    "phonetic": "/pəˈsweɪd/",
    "pos": "v.",
    "meaning": "说服；劝服",
    "forms": "persuasion n. 说服；persuasive adj. 有说服力的",
    "family": [
      "persuasion n. 说服；persuasive adj. 有说服力的"
    ],
    "collocations": [
      "persuade sb. to do",
      "persuade sb. into doing"
    ],
    "example": "She persuaded her friend to join the project.",
    "translation": "她说服朋友加入这个项目。",
    "note": "persuade强调成功说服；try to persuade不保证成功。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "phenomenon",
    "phonetic": "/fəˈnɒmɪnən/",
    "pos": "n.",
    "meaning": "现象；非凡的人或事",
    "forms": "phenomena 复数；phenomenal adj. 非凡的",
    "family": [
      "phenomena 复数；phenomenal adj. 非凡的"
    ],
    "collocations": [
      "natural phenomenon",
      "social phenomenon"
    ],
    "example": "Climate change is a complex global phenomenon.",
    "translation": "气候变化是一种复杂的全球现象。",
    "note": "phenomenon的常见复数是phenomena。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "physical",
    "phonetic": "/ˈfɪzɪkəl/",
    "pos": "adj.",
    "meaning": "身体的；物理的；客观存在的",
    "forms": "physically adv. 身体上；physics n. 物理学；physicist n. 物理学家",
    "family": [
      "physically adv. 身体上；physics n. 物理学；physicist n. 物理学家"
    ],
    "collocations": [
      "physical health",
      "physical activity"
    ],
    "example": "Regular physical activity is good for health.",
    "translation": "规律的身体活动有益健康。",
    "note": "physical可指身体层面、物理学或客观存在。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "physics",
    "phonetic": "/ˈfɪzɪks/",
    "pos": "n.",
    "meaning": "物理学",
    "forms": "physical adj. 物理的；physicist n. 物理学家",
    "family": [
      "physical adj. 物理的；physicist n. 物理学家"
    ],
    "collocations": [
      "study physics",
      "physics experiment"
    ],
    "example": "Physics helps us understand how the natural world works.",
    "translation": "物理学帮助我们理解自然界如何运作。",
    "note": "physics以-s结尾但学科名通常作单数。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "plain",
    "phonetic": "/pleɪn/",
    "pos": "adj./n.",
    "meaning": "清楚的；朴素的；平原",
    "forms": "plainly adv. 清楚地；plainness n. 朴素",
    "family": [
      "plainly adv. 清楚地；plainness n. 朴素"
    ],
    "collocations": [
      "plain language",
      "plain clothes"
    ],
    "example": "Please explain the rules in plain language.",
    "translation": "请用浅显的语言解释规则。",
    "note": "plain language表示通俗易懂的语言；plain还可指平原。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "plan",
    "phonetic": "/plæn/",
    "pos": "n./v.",
    "meaning": "计划；方案；打算",
    "forms": "planned adj. 计划好的；planning n. 规划；planner n.",
    "family": [
      "planned adj. 计划好的；planning n. 规划；planner n."
    ],
    "collocations": [
      "plan to do",
      "make a plan"
    ],
    "example": "We plan to visit the science museum next week.",
    "translation": "我们计划下周参观科学博物馆。",
    "note": "plan to do表示计划做某事。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pleasant",
    "phonetic": "/ˈplezənt/",
    "pos": "adj.",
    "meaning": "令人愉快的；友好的",
    "forms": "please v. 使高兴；pleasure n. 愉快；pleasantly adv.",
    "family": [
      "please v. 使高兴；pleasure n. 愉快；pleasantly adv."
    ],
    "collocations": [
      "pleasant weather",
      "pleasant experience"
    ],
    "example": "We had a pleasant conversation after class.",
    "translation": "下课后我们进行了一次愉快的交谈。",
    "note": "pleasant描述令人愉快；pleased描述人的感受。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pleased",
    "phonetic": "/pliːzd/",
    "pos": "adj.",
    "meaning": "高兴的；满意的",
    "forms": "please v. 使高兴；pleasure n. 愉快；pleasant adj.",
    "family": [
      "please v. 使高兴；pleasure n. 愉快；pleasant adj."
    ],
    "collocations": [
      "be pleased with",
      "be pleased to do"
    ],
    "example": "The teacher was pleased with the students' progress.",
    "translation": "老师对学生们的进步感到满意。",
    "note": "be pleased with表示对……满意。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "plenty",
    "phonetic": "/ˈplenti/",
    "pos": "pron./n.",
    "meaning": "大量；充足",
    "forms": "plentiful adj. 丰富的；plentifully adv.",
    "family": [
      "plentiful adj. 丰富的；plentifully adv."
    ],
    "collocations": [
      "plenty of",
      "plenty to do"
    ],
    "example": "There is plenty of time to finish the task.",
    "translation": "完成这项任务还有充足的时间。",
    "note": "plenty of可修饰可数复数或不可数名词。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "policy",
    "phonetic": "/ˈpɒləsi/",
    "pos": "n.",
    "meaning": "政策；方针；保险单",
    "forms": "policymaker n. 政策制定者；policy-making n. 政策制定",
    "family": [
      "policymaker n. 政策制定者；policy-making n. 政策制定"
    ],
    "collocations": [
      "government policy",
      "privacy policy"
    ],
    "example": "The school introduced a new policy on attendance.",
    "translation": "学校出台了一项新的出勤政策。",
    "note": "policy表示政策或原则；politics表示政治活动或政治学。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "political",
    "phonetic": "/pəˈlɪtɪkəl/",
    "pos": "adj.",
    "meaning": "政治的；政党的",
    "forms": "politics n. 政治；politician n. 政治家；politically adv.",
    "family": [
      "politics n. 政治；politician n. 政治家；politically adv."
    ],
    "collocations": [
      "political system",
      "political debate"
    ],
    "example": "The book examines the country's political system.",
    "translation": "这本书研究了该国的政治制度。",
    "note": "political是形容词；politics是名词。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "politician",
    "phonetic": "/ˌpɒləˈtɪʃən/",
    "pos": "n.",
    "meaning": "政治家；政客",
    "forms": "politics n. 政治；political adj. 政治的",
    "family": [
      "politics n. 政治；political adj. 政治的"
    ],
    "collocations": [
      "local politician",
      "elected politician"
    ],
    "example": "The politician answered questions from the public.",
    "translation": "这位政治家回答了公众提出的问题。",
    "note": "politician指从事政治活动的人，语境中可褒可贬。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "politics",
    "phonetic": "/ˈpɒlətɪks/",
    "pos": "n.",
    "meaning": "政治；政治学；政治观点",
    "forms": "political adj. 政治的；politician n. 政治家",
    "family": [
      "political adj. 政治的；politician n. 政治家"
    ],
    "collocations": [
      "international politics",
      "local politics"
    ],
    "example": "She is interested in international politics.",
    "translation": "她对国际政治感兴趣。",
    "note": "politics作学科名时通常作单数。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "popular",
    "phonetic": "/ˈpɒpjələ(r)/",
    "pos": "adj.",
    "meaning": "受欢迎的；流行的；大众的",
    "forms": "popularity n. 受欢迎；popularize v. 普及",
    "family": [
      "popularity n. 受欢迎；popularize v. 普及"
    ],
    "collocations": [
      "popular with",
      "popular among"
    ],
    "example": "The app is popular with young learners.",
    "translation": "这款应用很受年轻学习者欢迎。",
    "note": "popular with/among表示受某群体欢迎。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "population",
    "phonetic": "/ˌpɒpjuˈleɪʃən/",
    "pos": "n.",
    "meaning": "人口；种群",
    "forms": "populate v. 居住于；populous adj. 人口众多的",
    "family": [
      "populate v. 居住于；populous adj. 人口众多的"
    ],
    "collocations": [
      "world population",
      "population growth"
    ],
    "example": "The population of the city has grown rapidly.",
    "translation": "这座城市的人口增长很快。",
    "note": "the population作整体时谓语常用单数。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "positive",
    "phonetic": "/ˈpɒzətɪv/",
    "pos": "adj./n.",
    "meaning": "积极的；肯定的；正数；阳性",
    "forms": "positively adv. 积极地；positivity n. 积极性",
    "family": [
      "positively adv. 积极地；positivity n. 积极性"
    ],
    "collocations": [
      "positive attitude",
      "positive effect"
    ],
    "example": "Try to keep a positive attitude when facing difficulties.",
    "translation": "面对困难时尽量保持积极的态度。",
    "note": "positive还可表示正数或检测阳性。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "possess",
    "phonetic": "/pəˈzes/",
    "pos": "v.",
    "meaning": "拥有；具有",
    "forms": "possession n. 所有物；possessive adj. 所有格的",
    "family": [
      "possession n. 所有物；possessive adj. 所有格的"
    ],
    "collocations": [
      "possess a skill",
      "in possession of"
    ],
    "example": "The museum possesses a valuable collection of paintings.",
    "translation": "这家博物馆收藏着一批珍贵画作。",
    "note": "in possession of表示拥有；in the possession of表示由……拥有。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "possession",
    "phonetic": "/pəˈzeʃən/",
    "pos": "n.",
    "meaning": "拥有；所有物；财产",
    "forms": "possess v. 拥有；possessive adj. 所有格的",
    "family": [
      "possess v. 拥有；possessive adj. 所有格的"
    ],
    "collocations": [
      "personal possessions",
      "take possession of"
    ],
    "example": "Please keep your personal possessions safe.",
    "translation": "请保管好个人物品。",
    "note": "表示具体个人物品时常用复数possessions。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "potential",
    "phonetic": "/pəˈtenʃəl/",
    "pos": "adj./n.",
    "meaning": "潜在的；可能的；潜力",
    "forms": "potentially adv. 潜在地；potentiality n. 潜能",
    "family": [
      "potentially adv. 潜在地；potentiality n. 潜能"
    ],
    "collocations": [
      "potential risk",
      "reach one's potential"
    ],
    "example": "Every student has the potential to improve.",
    "translation": "每个学生都有进步的潜力。",
    "note": "potential作名词时常与reach/develop搭配。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "practical",
    "phonetic": "/ˈpræktɪkəl/",
    "pos": "adj.",
    "meaning": "实际的；实用的；实践的",
    "forms": "practically adv. 实际上；practice n./v. 练习；practicality n.",
    "family": [
      "practically adv. 实际上；practice n./v. 练习；practicality n."
    ],
    "collocations": [
      "practical advice",
      "practical skills"
    ],
    "example": "The course gives students practical skills.",
    "translation": "这门课程让学生掌握实用技能。",
    "note": "practical强调可操作或有用；practicable强调可行。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "practice",
    "phonetic": "/ˈpræktɪs/",
    "pos": "n./v.",
    "meaning": "练习；实践；惯例",
    "forms": "practise v. 英式动词拼写；practical adj. 实际的",
    "family": [
      "practise v. 英式动词拼写；practical adj. 实际的"
    ],
    "collocations": [
      "in practice",
      "practice doing",
      "put into practice"
    ],
    "example": "You need regular practice to improve your pronunciation.",
    "translation": "你需要定期练习来改善发音。",
    "note": "美式practice兼作名词和动词；英式名词practice、动词practise。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "precise",
    "phonetic": "/prɪˈsaɪs/",
    "pos": "adj.",
    "meaning": "精确的；准确的；明确的",
    "forms": "precision n. 精确；precisely adv. 精确地；imprecise adj.",
    "family": [
      "precision n. 精确；precisely adv. 精确地；imprecise adj."
    ],
    "collocations": [
      "precise measurement",
      "to be precise"
    ],
    "example": "Please give a precise description of the problem.",
    "translation": "请准确描述这个问题。",
    "note": "precise强调准确无误；accurate强调与事实或标准相符。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "predict",
    "phonetic": "/prɪˈdɪkt/",
    "pos": "v.",
    "meaning": "预测；预言",
    "forms": "prediction n. 预测；predictable adj. 可预测的",
    "family": [
      "prediction n. 预测；predictable adj. 可预测的"
    ],
    "collocations": [
      "predict the future",
      "predict that"
    ],
    "example": "It is difficult to predict the weather a month ahead.",
    "translation": "提前一个月预测天气很困难。",
    "note": "predict后可接名词或that从句。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "prediction",
    "phonetic": "/prɪˈdɪkʃən/",
    "pos": "n.",
    "meaning": "预测；预言",
    "forms": "predict v. 预测；predictable adj. 可预测的",
    "family": [
      "predict v. 预测；predictable adj. 可预测的"
    ],
    "collocations": [
      "make a prediction",
      "weather prediction"
    ],
    "example": "The prediction proved to be correct.",
    "translation": "这个预测被证明是正确的。",
    "note": "prediction表示预测结果或行为。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "prefer",
    "phonetic": "/prɪˈfɜː(r)/",
    "pos": "v.",
    "meaning": "更喜欢；宁愿",
    "forms": "preference n. 偏爱；preferable adj. 更可取的",
    "family": [
      "preference n. 偏爱；preferable adj. 更可取的"
    ],
    "collocations": [
      "prefer A to B",
      "prefer doing to doing"
    ],
    "example": "I prefer reading to watching television.",
    "translation": "我更喜欢阅读而不是看电视。",
    "note": "prefer A to B中的to是介词，后接名词或doing。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "preference",
    "phonetic": "/ˈprefərəns/",
    "pos": "n.",
    "meaning": "偏爱；优先选择",
    "forms": "prefer v. 更喜欢；preferable adj. 更可取的",
    "family": [
      "prefer v. 更喜欢；preferable adj. 更可取的"
    ],
    "collocations": [
      "have a preference for",
      "in preference to"
    ],
    "example": "Different learners have different preferences.",
    "translation": "不同学习者有不同的偏好。",
    "note": "preference for表示对……的偏爱。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "prepare",
    "phonetic": "/prɪˈpeə(r)/",
    "pos": "v.",
    "meaning": "准备；使做好准备",
    "forms": "preparation n. 准备；prepared adj. 有准备的",
    "family": [
      "preparation n. 准备；prepared adj. 有准备的"
    ],
    "collocations": [
      "prepare for",
      "prepare to do",
      "prepare sb. for"
    ],
    "example": "We are preparing for the final examination.",
    "translation": "我们正在为期末考试做准备。",
    "note": "prepare for sth.与prepare sth.用法不同。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "preparation",
    "phonetic": "/ˌprepəˈreɪʃən/",
    "pos": "n.",
    "meaning": "准备；预备；制剂",
    "forms": "prepare v. 准备；prepared adj. 有准备的",
    "family": [
      "prepare v. 准备；prepared adj. 有准备的"
    ],
    "collocations": [
      "in preparation for",
      "make preparations"
    ],
    "example": "Careful preparation is the key to a successful presentation.",
    "translation": "充分准备是成功演讲的关键。",
    "note": "preparation通常不可数；make preparations常用复数。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "preserve",
    "phonetic": "/prɪˈzɜːv/",
    "pos": "v.",
    "meaning": "保护；保存；维持",
    "forms": "preservation n. 保护；preservative n. 防腐剂",
    "family": [
      "preservation n. 保护；preservative n. 防腐剂"
    ],
    "collocations": [
      "preserve nature",
      "preserve food"
    ],
    "example": "We must preserve the natural environment for future generations.",
    "translation": "我们必须为子孙后代保护自然环境。",
    "note": "preserve强调防止损坏或消失。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "president",
    "phonetic": "/ˈprezɪdənt/",
    "pos": "n.",
    "meaning": "总统；主席；校长",
    "forms": "presidential adj. 总统的；presidency n. 总统职位",
    "family": [
      "presidential adj. 总统的；presidency n. 总统职位"
    ],
    "collocations": [
      "company president",
      "student union president"
    ],
    "example": "The president addressed the students at the ceremony.",
    "translation": "主席在仪式上向学生们发表讲话。",
    "note": "president可指总统、机构主席或大学校长。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pressure",
    "phonetic": "/ˈpreʃə(r)/",
    "pos": "n./v.",
    "meaning": "压力；压强；施压",
    "forms": "press v. 按压；pressured adj. 感到压力的",
    "family": [
      "press v. 按压；pressured adj. 感到压力的"
    ],
    "collocations": [
      "under pressure",
      "blood pressure",
      "put pressure on"
    ],
    "example": "Many students feel pressure before important exams.",
    "translation": "许多学生在重要考试前会感到压力。",
    "note": "pressure既可指心理压力，也可指物理压强。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "prevent",
    "phonetic": "/prɪˈvent/",
    "pos": "v.",
    "meaning": "阻止；预防",
    "forms": "prevention n. 预防；preventive adj. 预防性的；preventable adj.",
    "family": [
      "prevention n. 预防；preventive adj. 预防性的；preventable adj."
    ],
    "collocations": [
      "prevent sb. from doing",
      "prevent accidents"
    ],
    "example": "Wearing a seat belt can prevent serious injuries.",
    "translation": "系安全带可以防止严重受伤。",
    "note": "prevent sb. from doing表示阻止某人做某事。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "previous",
    "phonetic": "/ˈpriːviəs/",
    "pos": "adj.",
    "meaning": "以前的；先前的",
    "forms": "previously adv. 以前",
    "family": [
      "previously adv. 以前"
    ],
    "collocations": [
      "previous experience",
      "the previous day"
    ],
    "example": "Please read the previous chapter before class.",
    "translation": "请在上课前阅读上一章。",
    "note": "previous to较正式，后接名词或动名词。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "primary",
    "phonetic": "/ˈpraɪməri/",
    "pos": "adj./n.",
    "meaning": "主要的；初级的；小学教育",
    "forms": "primarily adv. 主要地；prime adj. 首要的",
    "family": [
      "primarily adv. 主要地；prime adj. 首要的"
    ],
    "collocations": [
      "primary school",
      "primary source",
      "primary purpose"
    ],
    "example": "Safety is our primary concern.",
    "translation": "安全是我们最主要的关切。",
    "note": "primary强调首要或初级；primary source指一手资料。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "principle",
    "phonetic": "/ˈprɪnsəpəl/",
    "pos": "n.",
    "meaning": "原则；原理；准则",
    "forms": "principled adj. 有原则的；principle-based adj.",
    "family": [
      "principled adj. 有原则的；principle-based adj."
    ],
    "collocations": [
      "basic principle",
      "in principle",
      "on principle"
    ],
    "example": "The experiment is based on a simple scientific principle.",
    "translation": "这个实验基于一个简单的科学原理。",
    "note": "principle是原则；principal是校长或主要的。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "principal",
    "phonetic": "/ˈprɪnsəpəl/",
    "pos": "adj./n.",
    "meaning": "主要的；校长；本金",
    "forms": "principally adv. 主要地；principle n. 原则",
    "family": [
      "principally adv. 主要地；principle n. 原则"
    ],
    "collocations": [
      "principal reason",
      "school principal"
    ],
    "example": "The principal reason for the change was safety.",
    "translation": "这次改变的主要原因是安全。",
    "note": "principal可作校长/本金或主要的；principle是原则。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "process",
    "phonetic": "/ˈprəʊses/",
    "pos": "n./v.",
    "meaning": "过程；步骤；处理",
    "forms": "processing n. 处理；processed adj. 加工过的；processor n. 处理器",
    "family": [
      "processing n. 处理；processed adj. 加工过的；processor n. 处理器"
    ],
    "collocations": [
      "in the process of",
      "process information"
    ],
    "example": "Learning is a gradual process.",
    "translation": "学习是一个循序渐进的过程。",
    "note": "process可指过程，也可作动词表示处理。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "produce",
    "phonetic": "/prəˈdjuːs/",
    "pos": "v./n.",
    "meaning": "生产；产生；农产品",
    "forms": "product n. 产品；production n. 生产；producer n. 生产者",
    "family": [
      "product n. 产品；production n. 生产；producer n. 生产者"
    ],
    "collocations": [
      "produce goods",
      "produce evidence",
      "fresh produce"
    ],
    "example": "The factory produces parts for electric vehicles.",
    "translation": "这家工厂生产电动汽车零部件。",
    "note": "produce作动词和名词时重音不同。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "product",
    "phonetic": "/ˈprɒdʌkt/",
    "pos": "n.",
    "meaning": "产品；乘积；成果",
    "forms": "produce v. 生产；production n. 生产；productive adj.",
    "family": [
      "produce v. 生产；production n. 生产；productive adj."
    ],
    "collocations": [
      "consumer product",
      "product design"
    ],
    "example": "The product is designed for everyday use.",
    "translation": "这款产品是为日常使用而设计的。",
    "note": "product可指商品、数学乘积或过程结果。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "production",
    "phonetic": "/prəˈdʌkʃən/",
    "pos": "n.",
    "meaning": "生产；产量；制作",
    "forms": "produce v. 生产；producer n. 生产者；productive adj.",
    "family": [
      "produce v. 生产；producer n. 生产者；productive adj."
    ],
    "collocations": [
      "mass production",
      "production line"
    ],
    "example": "The new factory will increase production.",
    "translation": "新工厂将提高产量。",
    "note": "production可指制造活动、产量或影视制作。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "productive",
    "phonetic": "/prəˈdʌktɪv/",
    "pos": "adj.",
    "meaning": "高效的；多产的；富有成效的",
    "forms": "productivity n. 生产力；produce v. 生产",
    "family": [
      "productivity n. 生产力；produce v. 生产"
    ],
    "collocations": [
      "productive day",
      "productive discussion"
    ],
    "example": "A short break can help you have a more productive study session.",
    "translation": "短暂休息有助于让学习时段更有效率。",
    "note": "productive强调产生良好成果；efficient强调投入产出比。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "professional",
    "phonetic": "/prəˈfeʃənəl/",
    "pos": "adj./n.",
    "meaning": "专业的；职业的；专业人员",
    "forms": "profession n. 职业；professionalism n. 专业素养",
    "family": [
      "profession n. 职业；professionalism n. 专业素养"
    ],
    "collocations": [
      "professional skills",
      "professional development"
    ],
    "example": "Teachers need strong professional skills.",
    "translation": "教师需要扎实的专业技能。",
    "note": "professional可指专业水平，也可指以某活动为职业的人。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "profession",
    "phonetic": "/prəˈfeʃən/",
    "pos": "n.",
    "meaning": "职业；行业；声明",
    "forms": "professional adj./n. 专业的/专业人员",
    "family": [
      "professional adj./n. 专业的/专业人员"
    ],
    "collocations": [
      "choose a profession",
      "medical profession"
    ],
    "example": "Teaching is a rewarding profession.",
    "translation": "教师是一项有意义的职业。",
    "note": "profession通常指需要专门训练或资格的职业。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "profit",
    "phonetic": "/ˈprɒfɪt/",
    "pos": "n./v.",
    "meaning": "利润；收益；获益",
    "forms": "profitable adj. 有利可图的；profitability n. 盈利能力",
    "family": [
      "profitable adj. 有利可图的；profitability n. 盈利能力"
    ],
    "collocations": [
      "make a profit",
      "profit from"
    ],
    "example": "The business made a small profit last year.",
    "translation": "这家企业去年获得了少量利润。",
    "note": "profit from表示从……获益。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "progress",
    "phonetic": "/ˈprəʊɡres/",
    "pos": "n./v.",
    "meaning": "进步；进展；前进",
    "forms": "progressive adj. 进步的；progression n. 进展",
    "family": [
      "progressive adj. 进步的；progression n. 进展"
    ],
    "collocations": [
      "make progress",
      "in progress"
    ],
    "example": "You have made great progress in pronunciation.",
    "translation": "你的发音取得了很大进步。",
    "note": "progress作名词通常不可数；作动词重音常在第二音节。",
    "collocationTranslations": [
      "取得进步",
      ""
    ]
  },
  {
    "word": "promote",
    "phonetic": "/prəˈməʊt/",
    "pos": "v.",
    "meaning": "促进；推广；晋升",
    "forms": "promotion n. 晋升/促销；promotional adj. 推广的",
    "family": [
      "promotion n. 晋升/促销；promotional adj. 推广的"
    ],
    "collocations": [
      "promote understanding",
      "promote a product"
    ],
    "example": "Reading can promote children's language development.",
    "translation": "阅读能够促进儿童的语言发展。",
    "note": "promote可表示促进、宣传推广或职位晋升。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "promotion",
    "phonetic": "/prəˈməʊʃən/",
    "pos": "n.",
    "meaning": "晋升；促销；推广",
    "forms": "promote v. 促进；promotional adj. 推广的",
    "family": [
      "promote v. 促进；promotional adj. 推广的"
    ],
    "collocations": [
      "job promotion",
      "sales promotion"
    ],
    "example": "She received a promotion after years of hard work.",
    "translation": "多年努力后，她获得了晋升。",
    "note": "promotion可指职位晋升、商品促销或活动推广。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "prompt",
    "phonetic": "/prɒmpt/",
    "pos": "v./adj./n.",
    "meaning": "促使；提示；迅速的；提示语",
    "forms": "promptly adv. 迅速地；promptness n. 及时",
    "family": [
      "promptly adv. 迅速地；promptness n. 及时"
    ],
    "collocations": [
      "prompt sb. to do",
      "prompt response"
    ],
    "example": "The question prompted him to think more deeply.",
    "translation": "这个问题促使他进行更深入的思考。",
    "note": "prompt sb. to do表示促使某人做某事。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pronounce",
    "phonetic": "/prəˈnaʊns/",
    "pos": "v.",
    "meaning": "发音；宣布",
    "forms": "pronunciation n. 发音；pronounced adj. 明显的；mispronounce v.",
    "family": [
      "pronunciation n. 发音；pronounced adj. 明显的；mispronounce v."
    ],
    "collocations": [
      "pronounce a word",
      "pronounce correctly"
    ],
    "example": "How do you pronounce this word?",
    "translation": "这个单词怎么发音？",
    "note": "pronunciation是名词，注意拼写不是pronounciation。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pronunciation",
    "phonetic": "/prəˌnʌnsiˈeɪʃən/",
    "pos": "n.",
    "meaning": "发音；读音方式",
    "forms": "pronounce v. 发音；mispronounce v. 发错音",
    "family": [
      "pronounce v. 发音；mispronounce v. 发错音"
    ],
    "collocations": [
      "correct pronunciation",
      "improve pronunciation"
    ],
    "example": "Listening and repeating can improve your pronunciation.",
    "translation": "听并跟读能够改善你的发音。",
    "note": "pronunciation是名词，注意拼写。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "proof",
    "phonetic": "/pruːf/",
    "pos": "n.",
    "meaning": "证据；证明；校样",
    "forms": "prove v. 证明；proofread v. 校对",
    "family": [
      "prove v. 证明；proofread v. 校对"
    ],
    "collocations": [
      "proof of",
      "provide proof"
    ],
    "example": "There is no proof that the story is true.",
    "translation": "没有证据证明这个故事是真的。",
    "note": "proof常作不可数名词。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "proper",
    "phonetic": "/ˈprɒpə(r)/",
    "pos": "adj.",
    "meaning": "合适的；恰当的；真正的",
    "forms": "properly adv. 恰当地；propriety n. 得体；improper adj.",
    "family": [
      "properly adv. 恰当地；propriety n. 得体；improper adj."
    ],
    "collocations": [
      "proper way",
      "proper use"
    ],
    "example": "Use the proper tool for the job.",
    "translation": "做这项工作要使用合适的工具。",
    "note": "proper强调符合规范；appropriate强调适合情境。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "properly",
    "phonetic": "/ˈprɒpəli/",
    "pos": "adv.",
    "meaning": "恰当地；正确地；彻底地",
    "forms": "proper adj. 合适的；improper adj. 不恰当的",
    "family": [
      "proper adj. 合适的；improper adj. 不恰当的"
    ],
    "collocations": [
      "work properly",
      "properly trained"
    ],
    "example": "Make sure the equipment is properly installed.",
    "translation": "确保设备安装正确。",
    "note": "properly修饰动词或形容词。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "property",
    "phonetic": "/ˈprɒpəti/",
    "pos": "n.",
    "meaning": "财产；所有权；性质；特性",
    "forms": "proprietor n. 所有者；proprietary adj. 专有的",
    "family": [
      "proprietor n. 所有者；proprietary adj. 专有的"
    ],
    "collocations": [
      "private property",
      "chemical properties"
    ],
    "example": "Water has unusual physical and chemical properties.",
    "translation": "水具有特殊的物理和化学性质。",
    "note": "property可指财产，也可指物质或数学对象的性质。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "proportion",
    "phonetic": "/prəˈpɔːʃən/",
    "pos": "n.",
    "meaning": "比例；部分；均衡",
    "forms": "proportional adj. 成比例的；proportionally adv.",
    "family": [
      "proportional adj. 成比例的；proportionally adv."
    ],
    "collocations": [
      "in proportion to",
      "a large proportion of"
    ],
    "example": "A large proportion of the students walk to school.",
    "translation": "很大一部分学生步行上学。",
    "note": "in proportion to表示与……成比例。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "propose",
    "phonetic": "/prəˈpəʊz/",
    "pos": "v.",
    "meaning": "提议；建议；求婚",
    "forms": "proposal n. 提议；proposed adj. 提议的",
    "family": [
      "proposal n. 提议；proposed adj. 提议的"
    ],
    "collocations": [
      "propose a plan",
      "propose doing",
      "propose that"
    ],
    "example": "They proposed building a new sports centre.",
    "translation": "他们提议建一座新的体育中心。",
    "note": "propose doing表示提议做某事。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "proposal",
    "phonetic": "/prəˈpəʊzəl/",
    "pos": "n.",
    "meaning": "提议；建议；方案",
    "forms": "propose v. 提议；proposed adj. 提议的",
    "family": [
      "propose v. 提议；proposed adj. 提议的"
    ],
    "collocations": [
      "make a proposal",
      "accept a proposal"
    ],
    "example": "The committee will discuss the proposal tomorrow.",
    "translation": "委员会明天将讨论这项提议。",
    "note": "proposal可指正式建议、项目方案或求婚。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "prospect",
    "phonetic": "/ˈprɒspekt/",
    "pos": "n.",
    "meaning": "前景；可能性；景象",
    "forms": "prospective adj. 未来的；prospector n.",
    "family": [
      "prospective adj. 未来的；prospector n."
    ],
    "collocations": [
      "future prospects",
      "job prospects"
    ],
    "example": "The job offers good prospects for career development.",
    "translation": "这份工作为职业发展提供了良好前景。",
    "note": "prospect常指未来可能性或前景。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "protect",
    "phonetic": "/prəˈtekt/",
    "pos": "v.",
    "meaning": "保护；防护；投保",
    "forms": "protection n. 保护；protective adj. 防护的；protector n.",
    "family": [
      "protection n. 保护；protective adj. 防护的；protector n."
    ],
    "collocations": [
      "protect sb. from",
      "protect the environment"
    ],
    "example": "Trees help protect the soil from being washed away.",
    "translation": "树木有助于防止土壤被冲走。",
    "note": "protect sb./sth. from/against表示保护……免受伤害。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "protection",
    "phonetic": "/prəˈtekʃən/",
    "pos": "n.",
    "meaning": "保护；防护；保护措施",
    "forms": "protect v. 保护；protective adj. 防护的",
    "family": [
      "protect v. 保护；protective adj. 防护的"
    ],
    "collocations": [
      "environmental protection",
      "data protection"
    ],
    "example": "Environmental protection requires long-term effort.",
    "translation": "环境保护需要长期努力。",
    "note": "protection通常不可数。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "prove",
    "phonetic": "/pruːv/",
    "pos": "v.",
    "meaning": "证明；证实；结果是",
    "forms": "proof n. 证据；proven adj. 已证实的；provable adj.",
    "family": [
      "proof n. 证据；proven adj. 已证实的；provable adj."
    ],
    "collocations": [
      "prove that",
      "prove to be"
    ],
    "example": "The experiment proved that the theory was correct.",
    "translation": "实验证明这个理论是正确的。",
    "note": "过去分词常见proved和proven。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "provide",
    "phonetic": "/prəˈvaɪd/",
    "pos": "v.",
    "meaning": "提供；供应；规定",
    "forms": "provider n. 提供者；provision n. 供应/条款",
    "family": [
      "provider n. 提供者；provision n. 供应/条款"
    ],
    "collocations": [
      "provide sb. with sth.",
      "provide sth. for sb."
    ],
    "example": "The school provides students with free learning materials.",
    "translation": "学校为学生提供免费的学习资料。",
    "note": "两种结构均表示向某人提供某物。",
    "collocationTranslations": [
      "向某人提供某物",
      ""
    ]
  },
  {
    "word": "publication",
    "phonetic": "/ˌpʌblɪˈkeɪʃən/",
    "pos": "n.",
    "meaning": "出版；出版物；公布",
    "forms": "publish v. 出版；publisher n. 出版商",
    "family": [
      "publish v. 出版；publisher n. 出版商"
    ],
    "collocations": [
      "academic publication",
      "publication date"
    ],
    "example": "The journal accepts articles for publication.",
    "translation": "这本期刊接受投稿发表的文章。",
    "note": "publication既指出版行为，也指出版物。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "publish",
    "phonetic": "/ˈpʌblɪʃ/",
    "pos": "v.",
    "meaning": "出版；发表；公布",
    "forms": "publisher n. 出版商；publication n. 出版物",
    "family": [
      "publisher n. 出版商；publication n. 出版物"
    ],
    "collocations": [
      "publish a book",
      "publish an article"
    ],
    "example": "The research team published its findings last month.",
    "translation": "研究团队上个月发表了研究成果。",
    "note": "publish可指出版书籍、发表文章或公布信息。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "publisher",
    "phonetic": "/ˈpʌblɪʃə(r)/",
    "pos": "n.",
    "meaning": "出版商；出版机构",
    "forms": "publish v. 出版；publication n. 出版物",
    "family": [
      "publish v. 出版；publication n. 出版物"
    ],
    "collocations": [
      "book publisher",
      "academic publisher"
    ],
    "example": "The publisher plans to release the book in spring.",
    "translation": "出版商计划在春季发行这本书。",
    "note": "publisher是出版者或出版机构；author是作者。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "purchase",
    "phonetic": "/ˈpɜːtʃəs/",
    "pos": "v./n.",
    "meaning": "购买；采购；购得物",
    "forms": "purchaser n. 购买者；purchasing n. 采购",
    "family": [
      "purchaser n. 购买者；purchasing n. 采购"
    ],
    "collocations": [
      "purchase a ticket",
      "make a purchase"
    ],
    "example": "You can purchase tickets online.",
    "translation": "你可以在线购票。",
    "note": "purchase比buy更正式。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "purpose",
    "phonetic": "/ˈpɜːpəs/",
    "pos": "n.",
    "meaning": "目的；用途；意图",
    "forms": "purposeful adj. 有目的的；purposely adv. 故意地",
    "family": [
      "purposeful adj. 有目的的；purposely adv. 故意地"
    ],
    "collocations": [
      "for the purpose of",
      "on purpose"
    ],
    "example": "The purpose of this exercise is to improve your listening.",
    "translation": "这项练习的目的是提高你的听力。",
    "note": "on purpose表示故意地；by accident表示偶然地。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pursue",
    "phonetic": "/pəˈsjuː/",
    "pos": "v.",
    "meaning": "追求；从事；追赶",
    "forms": "pursuit n. 追求；pursuer n. 追求者",
    "family": [
      "pursuit n. 追求；pursuer n. 追求者"
    ],
    "collocations": [
      "pursue a goal",
      "pursue a career"
    ],
    "example": "She decided to pursue a career in science.",
    "translation": "她决定从事科学事业。",
    "note": "pursue后直接接宾语。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "pursuit",
    "phonetic": "/pəˈsjuːt/",
    "pos": "n.",
    "meaning": "追求；从事；追赶",
    "forms": "pursue v. 追求；pursuer n. 追求者",
    "family": [
      "pursue v. 追求；pursuer n. 追求者"
    ],
    "collocations": [
      "in pursuit of",
      "academic pursuit"
    ],
    "example": "The pursuit of knowledge takes patience.",
    "translation": "追求知识需要耐心。",
    "note": "in pursuit of表示追求……。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "danger",
    "phonetic": "/ˈdeɪndʒə(r)/",
    "pos": "n.",
    "meaning": "危险；风险",
    "forms": "复数 dangers",
    "family": [
      "dangerous adj. 危险的",
      "dangerously adv. 危险地"
    ],
    "collocations": [
      "in danger",
      "out of danger",
      "a danger to"
    ],
    "example": "The animals are in danger of losing their habitat.",
    "translation": "这些动物正面临失去栖息地的危险。",
    "note": "in danger of后接名词或doing。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "dangerous",
    "phonetic": "/ˈdeɪndʒərəs/",
    "pos": "adj.",
    "meaning": "危险的",
    "forms": "more dangerous · most dangerous",
    "family": [
      "danger n. 危险",
      "dangerously adv. 危险地"
    ],
    "collocations": [
      "a dangerous road",
      "dangerous to do sth."
    ],
    "example": "It is dangerous to use a phone while driving.",
    "translation": "开车时使用手机很危险。",
    "note": "dangerous后可接不定式说明危险行为。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "data",
    "phonetic": "/ˈdeɪtə/",
    "pos": "n.",
    "meaning": "数据；资料",
    "forms": "常作复数概念；单数datum较正式",
    "family": [
      "database n. 数据库",
      "data-driven adj. 数据驱动的"
    ],
    "collocations": [
      "collect data",
      "analyse data",
      "data show that"
    ],
    "example": "The data show a clear change in temperature.",
    "translation": "这些数据显示温度发生了明显变化。",
    "note": "现代英语中data常作集合名词，动词单复数依语体而定。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "debate",
    "phonetic": "/dɪˈbeɪt/",
    "pos": "n./v.",
    "meaning": "辩论；讨论",
    "forms": "debates · debated · debating",
    "family": [
      "debater n. 辩论者",
      "debatable adj. 有争议的"
    ],
    "collocations": [
      "debate about/over",
      "a heated debate",
      "debate whether"
    ],
    "example": "Students debated whether homework should be reduced.",
    "translation": "学生们就是否应该减少作业展开了辩论。",
    "note": "debate可作名词或动词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "decade",
    "phonetic": "/ˈdekeɪd/",
    "pos": "n.",
    "meaning": "十年；十年期",
    "forms": "复数 decades",
    "family": [
      "decadal adj. 十年期的"
    ],
    "collocations": [
      "over the past decade",
      "a decade ago"
    ],
    "example": "Technology has changed greatly over the past decade.",
    "translation": "过去十年里，技术发生了巨大变化。",
    "note": "over the past decade常与现在完成时连用。",
    "collocationTranslations": [
      "",
      ""
    ]
  },
  {
    "word": "decide",
    "phonetic": "/dɪˈsaɪd/",
    "pos": "v.",
    "meaning": "决定；判定",
    "forms": "decides · decided · deciding",
    "family": [
      "decision n. 决定",
      "decisive adj. 决定性的"
    ],
    "collocations": [
      "decide to do",
      "decide on",
      "make a decision"
    ],
    "example": "She decided to study abroad.",
    "translation": "她决定出国留学。",
    "note": "decide后可接to do；decision常与make搭配。",
    "collocationTranslations": [
      "",
      "",
      "作出决定"
    ]
  },
  {
    "word": "declare",
    "phonetic": "/dɪˈkleə(r)/",
    "pos": "v.",
    "meaning": "宣布；声明；申报",
    "forms": "declares · declared · declaring",
    "family": [
      "declaration n. 宣言",
      "declarative adj. 陈述的"
    ],
    "collocations": [
      "declare that",
      "declare war on",
      "declare an interest"
    ],
    "example": "The school declared that the library would reopen.",
    "translation": "学校宣布图书馆将重新开放。",
    "note": "declare强调正式公开宣布。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "decrease",
    "phonetic": "/dɪˈkriːs/",
    "pos": "v./n.",
    "meaning": "减少；下降",
    "forms": "decreases · decreased · decreasing",
    "family": [
      "decreasing adj. 递减的"
    ],
    "collocations": [
      "decrease by",
      "decrease to",
      "a decrease in"
    ],
    "example": "The number of errors decreased by half.",
    "translation": "错误数量减少了一半。",
    "note": "decrease by表示减少的幅度；decrease to表示减少到的结果。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "eager",
    "phonetic": "/ˈiːɡə(r)/",
    "pos": "adj.",
    "meaning": "渴望的；热切的",
    "forms": "eagerer（少用）· most eager",
    "family": [
      "eagerness n. 渴望",
      "eagerly adv. 热切地"
    ],
    "collocations": [
      "be eager to do",
      "be eager for",
      "eager learner"
    ],
    "example": "She is eager to learn new skills.",
    "translation": "她渴望学习新技能。",
    "note": "be eager to do表示渴望做某事；be eager for后接名词。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "earn",
    "phonetic": "/ɜːn/",
    "pos": "v.",
    "meaning": "赚得；挣得；赢得",
    "forms": "earns · earned · earning",
    "family": [
      "earnings n. 收入",
      "earner n.挣钱者"
    ],
    "collocations": [
      "earn money",
      "earn a living",
      "earn respect"
    ],
    "example": "He works hard to earn a living.",
    "translation": "他努力工作以谋生。",
    "note": "earn强调通过劳动或表现获得；win常强调比赛或竞争中获胜。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "earthquake",
    "phonetic": "/ˈɜːθkweɪk/",
    "pos": "n.",
    "meaning": "地震",
    "forms": "复数 earthquakes",
    "family": [
      "earth n. 地球",
      "earthquake-resistant adj. 抗震的"
    ],
    "collocations": [
      "a strong earthquake",
      "earthquake damage",
      "earthquake zone"
    ],
    "example": "The earthquake damaged several roads.",
    "translation": "地震损坏了几条道路。",
    "note": "earthquake由earth和quake构成；可用于灾害主题写作。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "ease",
    "phonetic": "/iːz/",
    "pos": "n./v.",
    "meaning": "容易；舒适；减轻；缓解",
    "forms": "eases · eased · easing",
    "family": [
      "easy adj. 容易的",
      "easily adv. 容易地",
      "uneasy adj. 不安的"
    ],
    "collocations": [
      "with ease",
      "ease the pain",
      "put sb at ease"
    ],
    "example": "A short walk helped ease his stress.",
    "translation": "短暂散步帮助他缓解了压力。",
    "note": "ease作动词表示减轻；with ease表示轻松地。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "economic",
    "phonetic": "/ˌiːkəˈnɒmɪk/",
    "pos": "adj.",
    "meaning": "经济的；经济学的",
    "forms": "more economic · most economic",
    "family": [
      "economy n. 经济",
      "economics n. 经济学",
      "economical adj. 节约的"
    ],
    "collocations": [
      "economic growth",
      "economic development",
      "economic policy"
    ],
    "example": "The country is facing economic challenges.",
    "translation": "这个国家正面临经济挑战。",
    "note": "economic指与经济有关；economical强调节约、不浪费。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "economy",
    "phonetic": "/ɪˈkɒnəmi/",
    "pos": "n.",
    "meaning": "经济；节约",
    "forms": "复数 economies",
    "family": [
      "economic adj. 经济的",
      "economist n. 经济学家",
      "economical adj. 节约的"
    ],
    "collocations": [
      "the global economy",
      "a market economy",
      "boost the economy"
    ],
    "example": "Tourism plays an important role in the local economy.",
    "translation": "旅游业在当地经济中发挥重要作用。",
    "note": "economy作“经济”时是可数名词；作“节约”时可用不可数。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "effective",
    "phonetic": "/ɪˈfektɪv/",
    "pos": "adj.",
    "meaning": "有效的；生效的",
    "forms": "more effective · most effective",
    "family": [
      "effect n. 影响",
      "effectively adv. 有效地",
      "effectiveness n. 有效性"
    ],
    "collocations": [
      "an effective method",
      "be effective in",
      "take effective action"
    ],
    "example": "Regular practice is an effective way to improve pronunciation.",
    "translation": "定期练习是改善发音的有效方法。",
    "note": "effective表示能产生预期效果；efficient强调效率高、少浪费。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "elderly",
    "phonetic": "/ˈeldəli/",
    "pos": "adj.",
    "meaning": "年长的；上了年纪的",
    "forms": "无常用比较级",
    "family": [
      "elder adj./n. 年长的",
      "old adj. 年老的"
    ],
    "collocations": [
      "elderly people",
      "care for the elderly",
      "an elderly neighbour"
    ],
    "example": "The community provides meals for elderly people.",
    "translation": "社区为老年人提供餐食。",
    "note": "the elderly表示老年人这一群体；通常比old people更委婉。",
    "collocationTranslations": [
      "",
      "",
      ""
    ]
  },
  {
    "word": "enable",
    "phonetic": "/ɪˈneɪbəl/",
    "pos": "v.",
    "meaning": "使能够；使成为可能",
    "forms": "enables · enabled · enabling；enablement n.",
    "family": [
      "able adj. 能够的",
      "ability n. 能力"
    ],
    "collocations": [
      "enable sb. to do sth.",
      "enable access to",
      "be enabled by"
    ],
    "collocationTranslations": [
      "使某人能够做某事",
      "使能够访问……",
      "由……促成"
    ],
    "example": "The new app enables students to review words every day.",
    "translation": "这款新应用使学生能够每天复习单词。",
    "note": "enable强调提供条件或能力；allow强调允许。"
  },
  {
    "word": "end",
    "phonetic": "/end/",
    "pos": "n./v.",
    "meaning": "结束；末端；终止",
    "forms": "ends · ended · ending；endless adj.",
    "family": [
      "ending n. 结尾",
      "endless adj. 无尽的"
    ],
    "collocations": [
      "come to an end",
      "end up doing sth.",
      "put an end to"
    ],
    "collocationTranslations": [
      "结束；告终",
      "最终做了某事",
      "结束；终止"
    ],
    "example": "The meeting came to an end at noon.",
    "translation": "会议在中午结束。",
    "note": "come to an end强调结束；end up后常接doing。"
  },
  {
    "word": "engage",
    "phonetic": "/ɪnˈɡeɪdʒ/",
    "pos": "v.",
    "meaning": "参加；使参与；吸引；雇用",
    "forms": "engages · engaged · engaging；engagement n.",
    "family": [
      "engaged adj. 忙于的",
      "engagement n. 参与"
    ],
    "collocations": [
      "engage in sth.",
      "engage sb. in conversation",
      "be engaged in"
    ],
    "collocationTranslations": [
      "参加；从事某事",
      "与某人交谈",
      "忙于；从事"
    ],
    "example": "Students should engage in classroom discussions.",
    "translation": "学生应该参与课堂讨论。",
    "note": "engage in后接名词或动名词；be engaged in表示忙于。"
  },
  {
    "word": "engine",
    "phonetic": "/ˈendʒɪn/",
    "pos": "n.",
    "meaning": "发动机；引擎；火车头",
    "forms": "复数 engines",
    "family": [
      "engineer n. 工程师",
      "engineering n. 工程学"
    ],
    "collocations": [
      "a car engine",
      "engine failure",
      "steam engine"
    ],
    "collocationTranslations": [
      "汽车发动机",
      "发动机故障",
      "蒸汽机"
    ],
    "example": "The car engine stopped suddenly.",
    "translation": "汽车发动机突然熄火了。",
    "note": "engine通常指提供动力的机器；engineer指工程师。"
  },
  {
    "word": "enjoy",
    "phonetic": "/ɪnˈdʒɔɪ/",
    "pos": "v.",
    "meaning": "喜欢；享受",
    "forms": "enjoys · enjoyed · enjoying；enjoyable adj.",
    "family": [
      "enjoyment n. 享受",
      "enjoyable adj. 令人愉快的"
    ],
    "collocations": [
      "enjoy doing sth.",
      "enjoy oneself",
      "enjoy great success"
    ],
    "collocationTranslations": [
      "喜欢做某事",
      "玩得开心",
      "取得巨大成功"
    ],
    "example": "I enjoy reading English stories aloud.",
    "translation": "我喜欢大声朗读英语故事。",
    "note": "enjoy后接名词或doing，不接to do。"
  },
  {
    "word": "enormous",
    "phonetic": "/ɪˈnɔːməs/",
    "pos": "adj.",
    "meaning": "巨大的；庞大的",
    "forms": "more enormous · most enormous",
    "family": [
      "enormously adv. 极其",
      "enormity n. 巨大"
    ],
    "collocations": [
      "an enormous amount of",
      "enormous pressure",
      "enormous success"
    ],
    "collocationTranslations": [
      "大量的",
      "巨大的压力",
      "巨大的成功"
    ],
    "example": "The project requires an enormous amount of time.",
    "translation": "这个项目需要大量时间。",
    "note": "enormous强调规模或程度很大；amount后接不可数名词。"
  },
  {
    "word": "ensure",
    "phonetic": "/ɪnˈʃʊə(r)/",
    "pos": "v.",
    "meaning": "确保；保证",
    "forms": "ensures · ensured · ensuring",
    "family": [
      "sure adj. 确信的",
      "assure v. 向……保证"
    ],
    "collocations": [
      "ensure safety",
      "ensure that...",
      "ensure success"
    ],
    "collocationTranslations": [
      "确保安全",
      "确保……",
      "保证成功"
    ],
    "example": "Please check the details to ensure that everything is correct.",
    "translation": "请检查细节，确保一切正确。",
    "note": "ensure后可接名词或that从句；assure常接人作宾语。"
  },
  {
    "word": "enter",
    "phonetic": "/ˈentə(r)/",
    "pos": "v.",
    "meaning": "进入；参加；登记",
    "forms": "enters · entered · entering；entry n.",
    "family": [
      "entrance n. 入口",
      "entry n. 进入"
    ],
    "collocations": [
      "enter a room",
      "enter a competition",
      "enter into an agreement"
    ],
    "collocationTranslations": [
      "进入房间",
      "参加比赛",
      "达成协议"
    ],
    "example": "Please knock before you enter the room.",
    "translation": "进入房间前请先敲门。",
    "note": "enter是及物动词，表示进入某地时通常不加into。"
  },
  {
    "word": "entire",
    "phonetic": "/ɪnˈtaɪə(r)/",
    "pos": "adj.",
    "meaning": "全部的；整个的",
    "forms": "entirely adv. 完全地",
    "family": [
      "entirely adv. 完全地",
      "whole adj. 整个的"
    ],
    "collocations": [
      "the entire world",
      "an entire day",
      "entirely different"
    ],
    "collocationTranslations": [
      "全世界",
      "一整天",
      "完全不同"
    ],
    "example": "It took me the entire afternoon to finish the task.",
    "translation": "我花了整个下午才完成这项任务。",
    "note": "entire强调完整的整体；entirely是副词。"
  },
  {
    "word": "equipment",
    "phonetic": "/ɪˈkwɪpmənt/",
    "pos": "n.",
    "meaning": "设备；装备",
    "forms": "不可数名词；a piece of equipment",
    "family": [
      "equip v. 装备",
      "equipped adj. 配备的"
    ],
    "collocations": [
      "sports equipment",
      "laboratory equipment",
      "a piece of equipment"
    ],
    "collocationTranslations": [
      "体育器材",
      "实验室设备",
      "一件设备"
    ],
    "example": "The school bought new sports equipment.",
    "translation": "学校购买了新的体育器材。",
    "note": "equipment通常不可数，不说equipments。"
  },
  {
    "word": "escape",
    "phonetic": "/ɪˈskeɪp/",
    "pos": "v./n.",
    "meaning": "逃脱；逃避；逃跑",
    "forms": "escapes · escaped · escaping；escapee n.",
    "family": [
      "escapee n. 逃脱者"
    ],
    "collocations": [
      "escape from",
      "escape doing sth.",
      "have a narrow escape"
    ],
    "collocationTranslations": [
      "从……逃脱",
      "避免做某事",
      "九死一生；险些遇难"
    ],
    "example": "The bird escaped from its cage.",
    "translation": "那只鸟从笼子里逃了出来。",
    "note": "escape from后接地点或处境；escape doing表示逃过某事。"
  },
  {
    "word": "establish",
    "phonetic": "/ɪˈstæblɪʃ/",
    "pos": "v.",
    "meaning": "建立；确立；证实",
    "forms": "establishes · established · establishing；establishment n.",
    "family": [
      "establishment n. 建立",
      "established adj. 已确立的"
    ],
    "collocations": [
      "establish a school",
      "establish a connection",
      "establish the truth"
    ],
    "collocationTranslations": [
      "建立一所学校",
      "建立联系",
      "查明真相"
    ],
    "example": "The two countries established diplomatic relations.",
    "translation": "两国建立了外交关系。",
    "note": "establish强调正式建立或确立；set up也可表示建立。"
  },
  {
    "word": "estimate",
    "phonetic": "/ˈestɪmeɪt/",
    "pos": "v./n.",
    "meaning": "估计；估算；估价",
    "forms": "estimates · estimated · estimating；estimation n.",
    "family": [
      "estimation n. 估计",
      "overestimate v. 高估",
      "underestimate v. 低估"
    ],
    "collocations": [
      "estimate the cost",
      "be estimated to be",
      "a rough estimate"
    ],
    "collocationTranslations": [
      "估算成本",
      "据估计是",
      "粗略估计"
    ],
    "example": "Experts estimate that the work will take two weeks.",
    "translation": "专家估计这项工作需要两周。",
    "note": "estimate可作动词或名词；rough estimate表示粗略估计。"
  },
  {
    "word": "event",
    "phonetic": "/ɪˈvent/",
    "pos": "n.",
    "meaning": "事件；活动；比赛项目",
    "forms": "复数 events",
    "family": [
      "eventful adj. 多事的",
      "eventually adv. 最终"
    ],
    "collocations": [
      "in the event of",
      "a major event",
      "sports event"
    ],
    "collocationTranslations": [
      "如果发生……；万一",
      "重大事件",
      "体育赛事"
    ],
    "example": "The school will hold a sports event next Friday.",
    "translation": "学校将在下周五举行体育活动。",
    "note": "event可指重要事件或安排好的活动。"
  },
  {
    "word": "evidence",
    "phonetic": "/ˈevɪdəns/",
    "pos": "n.",
    "meaning": "证据；证明；迹象",
    "forms": "通常不可数；a piece of evidence",
    "family": [
      "evident adj. 明显的",
      "evidently adv. 显然"
    ],
    "collocations": [
      "evidence of",
      "provide evidence",
      "there is no evidence that"
    ],
    "collocationTranslations": [
      "……的证据",
      "提供证据",
      "没有证据表明……"
    ],
    "example": "There is strong evidence that exercise improves sleep.",
    "translation": "有充分证据表明运动能改善睡眠。",
    "note": "evidence通常不可数；不能说an evidence。"
  },
  {
    "word": "exact",
    "phonetic": "/ɪɡˈzækt/",
    "pos": "adj.",
    "meaning": "准确的；精确的；确切的",
    "forms": "exactly adv. 确切地；exactness n.",
    "family": [
      "exactly adv. 确切地",
      "inexact adj. 不精确的"
    ],
    "collocations": [
      "the exact time",
      "exact information",
      "to be exact"
    ],
    "collocationTranslations": [
      "确切时间",
      "准确的信息",
      "确切地说"
    ],
    "example": "Do you know the exact address of the museum?",
    "translation": "你知道博物馆的确切地址吗？",
    "note": "exact强调准确无误；exactly常用于强调“正是、恰好”。"
  },
  {
    "word": "examine",
    "phonetic": "/ɪɡˈzæmɪn/",
    "pos": "v.",
    "meaning": "检查；审查；考查；考试",
    "forms": "examines · examined · examining；examination n.",
    "family": [
      "examination n. 检查",
      "examiner n. 主考人"
    ],
    "collocations": [
      "examine a patient",
      "examine the evidence",
      "closely examine"
    ],
    "collocationTranslations": [
      "检查病人",
      "审查证据",
      "仔细检查"
    ],
    "example": "The doctor examined my eyes carefully.",
    "translation": "医生仔细检查了我的眼睛。",
    "note": "examine强调仔细检查或考查；exam是examination的常用简称。"
  },
  {
    "word": "example",
    "phonetic": "/ɪɡˈzɑːmpəl/",
    "pos": "n.",
    "meaning": "例子；榜样",
    "forms": "复数 examples",
    "family": [
      "exemplary adj. 可作榜样的",
      "exemplify v. 举例说明"
    ],
    "collocations": [
      "for example",
      "set an example",
      "follow one's example"
    ],
    "collocationTranslations": [
      "例如",
      "树立榜样",
      "以某人为榜样"
    ],
    "example": "My teacher set a good example for us.",
    "translation": "老师为我们树立了好榜样。",
    "note": "for example用于举例；such as后通常接名词或短语。"
  },
  {
    "word": "excellent",
    "phonetic": "/ˈeksələnt/",
    "pos": "adj.",
    "meaning": "优秀的；极好的",
    "forms": "more excellent（少用）",
    "family": [
      "excellence n. 卓越",
      "excel v. 胜过"
    ],
    "collocations": [
      "excellent performance",
      "excellent condition",
      "an excellent idea"
    ],
    "collocationTranslations": [
      "出色的表现",
      "状况极好",
      "绝妙的主意"
    ],
    "example": "She gave an excellent answer to the question.",
    "translation": "她对这个问题给出了极好的回答。",
    "note": "excellent是形容词；excellence是名词。"
  },
  {
    "word": "except",
    "phonetic": "/ɪkˈsept/",
    "pos": "prep./conj./v.",
    "meaning": "除……之外；不包括；反对",
    "forms": "excepts · excepted · excepting；exception n.",
    "family": [
      "exception n. 例外",
      "exceptional adj. 杰出的"
    ],
    "collocations": [
      "except for",
      "except that",
      "with the exception of"
    ],
    "collocationTranslations": [
      "除……之外（整体中有局部例外）",
      "只是；若不是",
      "除了……之外"
    ],
    "example": "Everyone was there except Tom.",
    "translation": "除了汤姆，大家都在那里。",
    "note": "except表示排除；besides表示除此之外还包括。"
  },
  {
    "word": "exchange",
    "phonetic": "/ɪksˈtʃeɪndʒ/",
    "pos": "n./v.",
    "meaning": "交换；交流；兑换",
    "forms": "exchanges · exchanged · exchanging",
    "family": [
      "exchangeable adj. 可交换的"
    ],
    "collocations": [
      "exchange A for B",
      "exchange ideas",
      "in exchange for"
    ],
    "collocationTranslations": [
      "用A换B",
      "交流想法",
      "作为交换"
    ],
    "example": "The students exchanged ideas about the book.",
    "translation": "学生们交流了对这本书的看法。",
    "note": "exchange A for B表示用A换B；exchange ideas表示交流想法。"
  },
  {
    "word": "excite",
    "phonetic": "/ɪkˈsaɪt/",
    "pos": "v.",
    "meaning": "使兴奋；使激动；引起",
    "forms": "excites · excited · exciting；excitement n.",
    "family": [
      "excited adj. 感到兴奋的",
      "exciting adj. 令人兴奋的",
      "excitement n. 兴奋"
    ],
    "collocations": [
      "excite interest",
      "be excited about",
      "an exciting game"
    ],
    "collocationTranslations": [
      "激起兴趣",
      "对……感到兴奋",
      "一场令人兴奋的比赛"
    ],
    "example": "The news excited great interest among students.",
    "translation": "这条消息引起了学生们极大的兴趣。",
    "note": "excited描述人的感受；exciting描述事物令人兴奋。"
  },
  {
    "word": "exercise",
    "phonetic": "/ˈeksəsaɪz/",
    "pos": "n./v.",
    "meaning": "锻炼；练习；运动；行使",
    "forms": "exercises · exercised · exercising",
    "family": [
      "exerciser n. 锻炼者",
      "exerciseable（少用）"
    ],
    "collocations": [
      "take exercise",
      "do exercise",
      "exercise one's right"
    ],
    "collocationTranslations": [
      "锻炼身体",
      "做练习；进行锻炼",
      "行使某人的权利"
    ],
    "example": "Regular exercise is good for your health.",
    "translation": "规律锻炼有益健康。",
    "note": "exercise作“锻炼”时常不可数；作“练习题”时可数。"
  },
  {
    "word": "exist",
    "phonetic": "/ɪɡˈzɪst/",
    "pos": "v.",
    "meaning": "存在；生存",
    "forms": "exists · existed · existing；existence n.",
    "family": [
      "existence n. 存在",
      "existing adj. 现存的"
    ],
    "collocations": [
      "exist in nature",
      "exist between",
      "come into existence"
    ],
    "collocationTranslations": [
      "存在于自然界",
      "存在于……之间",
      "产生；开始存在"
    ],
    "example": "Life cannot exist without water.",
    "translation": "没有水，生命就无法存在。",
    "note": "exist通常不用于进行时；不能说exist somebody。"
  },
  {
    "word": "expand",
    "phonetic": "/ɪkˈspænd/",
    "pos": "v.",
    "meaning": "扩大；扩展；膨胀",
    "forms": "expands · expanded · expanding；expansion n.",
    "family": [
      "expansion n. 扩大",
      "expansive adj. 广阔的"
    ],
    "collocations": [
      "expand a business",
      "expand on an idea",
      "expand rapidly"
    ],
    "collocationTranslations": [
      "扩大业务",
      "详细阐述一个想法",
      "迅速扩张"
    ],
    "example": "The company plans to expand its business overseas.",
    "translation": "这家公司计划把业务扩展到海外。",
    "note": "expand on/upon表示进一步阐述。"
  },
  {
    "word": "expect",
    "phonetic": "/ɪkˈspekt/",
    "pos": "v.",
    "meaning": "期待；预料；要求",
    "forms": "expects · expected · expecting；expectation n.",
    "family": [
      "expectation n. 期待",
      "unexpected adj. 意外的"
    ],
    "collocations": [
      "expect sb. to do sth.",
      "expect that...",
      "as expected"
    ],
    "collocationTranslations": [
      "期待某人做某事",
      "预料……",
      "正如所料"
    ],
    "example": "We expect everyone to arrive on time.",
    "translation": "我们希望每个人都准时到达。",
    "note": "expect sb. to do表示期待某人做某事；hope后通常不直接接宾语＋to do。"
  },
  {
    "word": "experience",
    "phonetic": "/ɪkˈspɪəriəns/",
    "pos": "n./v.",
    "meaning": "经验；经历；体验",
    "forms": "experiences · experienced · experiencing",
    "family": [
      "experienced adj. 有经验的",
      "inexperienced adj. 缺乏经验的"
    ],
    "collocations": [
      "work experience",
      "have experience in",
      "experience difficulties"
    ],
    "collocationTranslations": [
      "工作经验",
      "在……方面有经验",
      "经历困难"
    ],
    "example": "She has five years of teaching experience.",
    "translation": "她有五年的教学经验。",
    "note": "experience作“经验”通常不可数；作“经历”可数。"
  },
  {
    "word": "experiment",
    "phonetic": "/ɪkˈsperɪmənt/",
    "pos": "n./v.",
    "meaning": "实验；试验；尝试",
    "forms": "experiments · experimented · experimenting；experimental adj.",
    "family": [
      "experimenter n. 实验者",
      "experimental adj. 实验性的"
    ],
    "collocations": [
      "do an experiment",
      "experiment with",
      "laboratory experiment"
    ],
    "collocationTranslations": [
      "做实验",
      "用……做实验；尝试",
      "实验室实验"
    ],
    "example": "The students did an experiment in the laboratory.",
    "translation": "学生们在实验室做了一个实验。",
    "note": "do/conduct an experiment；experiment with表示试用或试验。"
  },
  {
    "word": "explain",
    "phonetic": "/ɪkˈspleɪn/",
    "pos": "v.",
    "meaning": "解释；说明",
    "forms": "explains · explained · explaining；explanation n.",
    "family": [
      "explanation n. 解释",
      "explanatory adj. 说明性的"
    ],
    "collocations": [
      "explain sth. to sb.",
      "explain why",
      "give an explanation"
    ],
    "collocationTranslations": [
      "向某人解释某事",
      "解释为什么",
      "作出解释"
    ],
    "example": "Could you explain the rule to me?",
    "translation": "你能向我解释一下这条规则吗？",
    "note": "explain sth. to sb.，不能说explain me the rule。"
  },
  {
    "word": "explore",
    "phonetic": "/ɪkˈsplɔː(r)/",
    "pos": "v.",
    "meaning": "探索；探究；考察",
    "forms": "explores · explored · exploring；exploration n.",
    "family": [
      "explorer n. 探险者",
      "exploration n. 探索"
    ],
    "collocations": [
      "explore space",
      "explore the possibility",
      "explore a city"
    ],
    "collocationTranslations": [
      "探索太空",
      "探讨可能性",
      "游览一座城市"
    ],
    "example": "Scientists are exploring new ways to protect the environment.",
    "translation": "科学家正在探索保护环境的新方法。",
    "note": "explore既可指实地探索，也可指研究某种可能性。"
  },
  {
    "word": "express",
    "phonetic": "/ɪkˈspres/",
    "pos": "v./adj.",
    "meaning": "表达；表示；特快的",
    "forms": "expresses · expressed · expressing；expression n.",
    "family": [
      "expression n. 表达",
      "expressive adj. 有表现力的"
    ],
    "collocations": [
      "express an opinion",
      "express concern",
      "express oneself"
    ],
    "collocationTranslations": [
      "表达观点",
      "表示担忧",
      "表达自己的想法"
    ],
    "example": "It is important to express your ideas clearly.",
    "translation": "清楚地表达自己的想法很重要。",
    "note": "express作动词表示表达；expression还可指表情或表达方式。"
  },
  {
    "word": "extra",
    "phonetic": "/ˈekstrə/",
    "pos": "adj./adv./n.",
    "meaning": "额外的；另外；额外之物",
    "forms": "比较级/最高级通常不用",
    "family": [
      "extraordinary adj. 非凡的",
      "extraordinarily adv. 非常"
    ],
    "collocations": [
      "extra time",
      "extra charge",
      "do extra work"
    ],
    "collocationTranslations": [
      "额外时间",
      "额外收费",
      "做额外工作"
    ],
    "example": "You may need extra time to finish the test.",
    "translation": "你可能需要额外时间完成测试。",
    "note": "extra常作形容词或副词；extraordinary意为非凡的。"
  },
  {
    "word": "fact",
    "phonetic": "/fækt/",
    "pos": "n.",
    "meaning": "事实；真相；实际情况",
    "forms": "复数 facts",
    "family": [
      "factual adj. 事实的",
      "factually adv. 事实上"
    ],
    "collocations": [
      "in fact",
      "the fact that",
      "face the facts"
    ],
    "collocationTranslations": [
      "事实上",
      "……这一事实",
      "面对现实"
    ],
    "example": "In fact, the task was easier than I expected.",
    "translation": "事实上，这项任务比我预想的容易。",
    "note": "in fact用于补充或纠正信息；the fact that引导同位语从句。"
  },
  {
    "word": "female",
    "phonetic": "/ˈfiːmeɪl/",
    "pos": "adj./n.",
    "meaning": "女性的；雌性的；女性",
    "forms": "复数 females",
    "family": [
      "femininity n. 女性特质（语境相关）"
    ],
    "collocations": [
      "female students",
      "female animals",
      "the female population"
    ],
    "collocationTranslations": [
      "女学生",
      "雌性动物",
      "女性人口"
    ],
    "example": "The study included both male and female students.",
    "translation": "这项研究包括男学生和女学生。",
    "note": "female可指人或动物的性别；作名词时表示女性或雌性。"
  },
  {
    "word": "festival",
    "phonetic": "/ˈfestɪvəl/",
    "pos": "n.",
    "meaning": "节日；庆典；艺术节",
    "forms": "复数 festivals",
    "family": [
      "festive adj. 节日的",
      "festivity n. 庆祝活动"
    ],
    "collocations": [
      "Spring Festival",
      "music festival",
      "festival atmosphere"
    ],
    "collocationTranslations": [
      "春节",
      "音乐节",
      "节日气氛"
    ],
    "example": "The town holds a music festival every summer.",
    "translation": "这个小镇每年夏天都会举办音乐节。",
    "note": "festival通常指有组织的节庆或文化活动。"
  },
  {
    "word": "field",
    "phonetic": "/fiːld/",
    "pos": "n.",
    "meaning": "田地；领域；场地",
    "forms": "复数 fields",
    "family": [
      "fieldwork n. 实地考察",
      "fieldworker n. 实地工作者"
    ],
    "collocations": [
      "in the field of",
      "field research",
      "a football field"
    ],
    "collocationTranslations": [
      "在……领域",
      "实地研究",
      "足球场"
    ],
    "example": "She is an expert in the field of biology.",
    "translation": "她是生物学领域的专家。",
    "note": "field可指学科领域、田野或运动场，依语境判断。"
  },
  {
    "word": "find",
    "phonetic": "/faɪnd/",
    "pos": "v.",
    "meaning": "找到；发现；认为",
    "forms": "finds · found · finding；finding n.",
    "family": [
      "finder n. 发现者",
      "finding n. 发现"
    ],
    "collocations": [
      "find out",
      "find it difficult to do",
      "find one's way"
    ],
    "collocationTranslations": [
      "查明；弄清楚",
      "发现做某事很困难",
      "找到路；认路"
    ],
    "example": "I found it difficult to understand the passage.",
    "translation": "我发现理解这篇文章很困难。",
    "note": "find过去式和过去分词均为found；find out强调查明信息。"
  },
  {
    "word": "fine",
    "phonetic": "/faɪn/",
    "pos": "adj./adv./n./v.",
    "meaning": "好的；晴朗的；细微的；罚款",
    "forms": "finer · finest；fines · fined · fining",
    "family": [
      "finely adv. 精细地",
      "fineness n. 精细"
    ],
    "collocations": [
      "fine weather",
      "be fine with",
      "pay a fine"
    ],
    "collocationTranslations": [
      "好天气",
      "对……没有意见",
      "交罚款"
    ],
    "example": "The weather will be fine tomorrow.",
    "translation": "明天天气会很好。",
    "note": "fine可表示身体状况良好，也可表示罚款；pay a fine是交罚款。"
  },
  {
    "word": "finish",
    "phonetic": "/ˈfɪnɪʃ/",
    "pos": "v./n.",
    "meaning": "完成；结束；终点",
    "forms": "finishes · finished · finishing",
    "family": [
      "finished adj. 完成的",
      "finishing n. 收尾"
    ],
    "collocations": [
      "finish doing sth.",
      "finish a task",
      "finish with"
    ],
    "collocationTranslations": [
      "做完某事",
      "完成任务",
      "结束使用；处理完"
    ],
    "example": "I finished writing the report last night.",
    "translation": "我昨晚写完了报告。",
    "note": "finish后接名词或doing，不接to do。"
  },
  {
    "word": "flight",
    "phonetic": "/flaɪt/",
    "pos": "n.",
    "meaning": "航班；飞行；楼梯的一段",
    "forms": "复数 flights",
    "family": [
      "fly v. 飞",
      "flying n./adj. 飞行"
    ],
    "collocations": [
      "book a flight",
      "flight delay",
      "take a flight"
    ],
    "collocationTranslations": [
      "预订航班",
      "航班延误",
      "乘坐航班"
    ],
    "example": "Our flight was delayed because of the weather.",
    "translation": "我们的航班因天气原因延误了。",
    "note": "flight可指航空旅行、飞行过程或一段楼梯。"
  },
  {
    "word": "follow",
    "phonetic": "/ˈfɒləʊ/",
    "pos": "v.",
    "meaning": "跟随；遵循；理解；接下来发生",
    "forms": "follows · followed · following",
    "family": [
      "follower n. 追随者",
      "following adj. 接下来的"
    ],
    "collocations": [
      "follow the rules",
      "follow one's advice",
      "as follows"
    ],
    "collocationTranslations": [
      "遵守规则",
      "听从某人的建议",
      "如下"
    ],
    "example": "Please follow the instructions carefully.",
    "translation": "请仔细遵循说明。",
    "note": "follow the rules表示遵守规则；as follows用于引出下文。"
  },
  {
    "word": "friendly",
    "phonetic": "/ˈfrendli/",
    "pos": "adj.",
    "meaning": "友好的；友善的",
    "forms": "friendlier · friendliest",
    "family": [
      "friend n. 朋友",
      "friendship n. 友谊",
      "unfriendly adj. 不友好的"
    ],
    "collocations": [
      "be friendly to sb.",
      "a friendly smile",
      "environmentally friendly"
    ],
    "collocationTranslations": [
      "对某人友好",
      "友好的微笑",
      "环保的"
    ],
    "example": "Our new neighbour is very friendly to everyone.",
    "translation": "我们的新邻居对每个人都很友好。",
    "note": "friendly虽以-ly结尾但通常是形容词；be friendly to sb.。"
  },
  {
    "word": "fruit",
    "phonetic": "/fruːt/",
    "pos": "n.",
    "meaning": "水果；果实；成果",
    "forms": "fruit通常作集合名词；fruits可指不同种类或成果",
    "family": [
      "fruitful adj. 富有成效的",
      "fruitlessly adv. 徒劳地"
    ],
    "collocations": [
      "fresh fruit",
      "fruit juice",
      "bear fruit"
    ],
    "collocationTranslations": [
      "新鲜水果",
      "果汁",
      "取得成果"
    ],
    "example": "Eating fresh fruit is part of a healthy diet.",
    "translation": "吃新鲜水果是健康饮食的一部分。",
    "note": "fruit泛指水果时常作不可数名词；bear fruit表示取得成果。"
  },
  {
    "word": "fuel",
    "phonetic": "/ˈfjuːəl/",
    "pos": "n./v.",
    "meaning": "燃料；给……提供燃料；刺激",
    "forms": "fuels · fuelled/fueled · fuelling/fueling",
    "family": [
      "fuel-efficient adj. 省燃料的"
    ],
    "collocations": [
      "fossil fuel",
      "fuel consumption",
      "fuel a fire"
    ],
    "collocationTranslations": [
      "化石燃料",
      "燃料消耗",
      "给火添燃料；加剧"
    ],
    "example": "Solar power can reduce the use of fossil fuels.",
    "translation": "太阳能可以减少化石燃料的使用。",
    "note": "fuel可作可数或不可数名词，具体看燃料种类或总称。"
  },
  {
    "word": "future",
    "phonetic": "/ˈfjuːtʃə(r)/",
    "pos": "n./adj.",
    "meaning": "未来；将来；未来的",
    "forms": "复数 futures（指期货或前景时）",
    "family": [
      "futuristic adj. 未来派的",
      "futurism n. 未来主义"
    ],
    "collocations": [
      "in the future",
      "future plans",
      "for future reference"
    ],
    "collocationTranslations": [
      "将来",
      "未来计划",
      "以备将来查阅"
    ],
    "example": "We should protect the environment for future generations.",
    "translation": "我们应该为子孙后代保护环境。",
    "note": "in the future指将来；in future常表示从今以后。"
  },
  {
    "word": "judge",
    "phonetic": "/dʒʌdʒ/",
    "pos": "v./n.",
    "meaning": "判断；审判；法官",
    "forms": "judges · judged · judging；judgement n. 判断；judge n. 法官",
    "family": [
      "judges · judged · judging",
      "judgement n. 判断",
      "judge n. 法官"
    ],
    "collocations": [
      "judge by",
      "judge fairly",
      "judge a competition"
    ],
    "collocationTranslations": [
      "根据……判断",
      "公正评判",
      "担任比赛评委"
    ],
    "example": "You should not judge people by appearance.",
    "translation": "你不应该以貌取人。",
    "note": "judge by表示根据……判断；judge作名词可指法官或评委。"
  },
  {
    "word": "justice",
    "phonetic": "/ˈdʒʌstɪs/",
    "pos": "n.",
    "meaning": "正义；公正；司法",
    "forms": "just adj. 公正的；justify v. 证明正当",
    "family": [
      "just adj. 公正的",
      "justify v. 证明正当"
    ],
    "collocations": [
      "do justice to",
      "bring sb. to justice",
      "social justice"
    ],
    "collocationTranslations": [
      "公平对待",
      "将某人绳之以法",
      "社会正义"
    ],
    "example": "Everyone deserves justice and respect.",
    "translation": "每个人都应得到公正和尊重。",
    "note": "justice通常作不可数名词。"
  },
  {
    "word": "justify",
    "phonetic": "/ˈdʒʌstɪfaɪ/",
    "pos": "v.",
    "meaning": "证明……有道理；为……辩护",
    "forms": "justifies · justified · justifying；justification n. 理由",
    "family": [
      "justifies · justified · justifying",
      "justification n. 理由"
    ],
    "collocations": [
      "justify a decision",
      "justify doing sth.",
      "fully justified"
    ],
    "collocationTranslations": [
      "证明决定合理",
      "证明做某事有理",
      "完全合理"
    ],
    "example": "Nothing can justify such behaviour.",
    "translation": "没有什么能为这种行为辩护。",
    "note": "justify后可接名词或动名词。"
  },
  {
    "word": "keen",
    "phonetic": "/kiːn/",
    "pos": "adj.",
    "meaning": "热衷的；渴望的；敏锐的",
    "forms": "keener · keenest；keenly adv. 强烈地；keenness n. 热切",
    "family": [
      "keener · keenest",
      "keenly adv. 强烈地",
      "keenness n. 热切"
    ],
    "collocations": [
      "be keen on",
      "be keen to do",
      "a keen interest in"
    ],
    "collocationTranslations": [
      "热衷于",
      "渴望做",
      "对……有浓厚兴趣"
    ],
    "example": "He is keen on learning languages.",
    "translation": "他热衷于学习语言。",
    "note": "be keen on后接名词或动名词。"
  },
  {
    "word": "label",
    "phonetic": "/ˈleɪbl/",
    "pos": "n./v.",
    "meaning": "标签；标记；把……称为",
    "forms": "labels · labelled/labeled · labelling/labeling",
    "family": [
      "labels · labelled/labeled · labelling/labeling"
    ],
    "collocations": [
      "attach a label",
      "label A as B",
      "warning label"
    ],
    "collocationTranslations": [
      "贴标签",
      "把A称为B",
      "警示标签"
    ],
    "example": "The bottle has a clear label.",
    "translation": "这个瓶子贴有清晰的标签。",
    "note": "label A as B表示把A称为B。"
  },
  {
    "word": "landscape",
    "phonetic": "/ˈlændskeɪp/",
    "pos": "n.",
    "meaning": "风景；地形；局面",
    "forms": "landscapes；landscaping n. 景观设计",
    "family": [
      "landscapes",
      "landscaping n. 景观设计"
    ],
    "collocations": [
      "natural landscape",
      "urban landscape",
      "a changing landscape"
    ],
    "collocationTranslations": [
      "自然景观",
      "城市景观",
      "不断变化的局面"
    ],
    "example": "The village is famous for its beautiful landscape.",
    "translation": "这个村庄以优美的风景闻名。",
    "note": "landscape也可指某领域的整体格局。"
  },
  {
    "word": "launch",
    "phonetic": "/lɔːntʃ/",
    "pos": "v./n.",
    "meaning": "发射；发起；推出",
    "forms": "launches · launched · launching",
    "family": [
      "launches · launched · launching"
    ],
    "collocations": [
      "launch a project",
      "launch a campaign",
      "product launch"
    ],
    "collocationTranslations": [
      "启动项目",
      "发起活动",
      "产品发布"
    ],
    "example": "The company will launch a new service next month.",
    "translation": "公司下个月将推出一项新服务。",
    "note": "launch可用于产品、活动、航天器等。"
  },
  {
    "word": "layer",
    "phonetic": "/ˈleɪə(r)/",
    "pos": "n./v.",
    "meaning": "层；层次；分层放置",
    "forms": "layers；layered adj. 分层的",
    "family": [
      "layers",
      "layered adj. 分层的"
    ],
    "collocations": [
      "a layer of",
      "the upper layer",
      "layer A over B"
    ],
    "collocationTranslations": [
      "一层",
      "上层",
      "把A覆盖在B上"
    ],
    "example": "A thin layer of snow covered the ground.",
    "translation": "地面覆盖着一层薄雪。",
    "note": "a layer of后接名词。"
  },
  {
    "word": "leadership",
    "phonetic": "/ˈliːdəʃɪp/",
    "pos": "n.",
    "meaning": "领导；领导能力；领导层",
    "forms": "lead v. 带领；leader n. 领导者",
    "family": [
      "lead v. 带领",
      "leader n. 领导者"
    ],
    "collocations": [
      "leadership skills",
      "under one's leadership",
      "take a leadership role"
    ],
    "collocationTranslations": [
      "领导技能",
      "在某人领导下",
      "承担领导角色"
    ],
    "example": "Good leadership helps a team work together.",
    "translation": "良好的领导力有助于团队协作。",
    "note": "leadership既指领导行为，也指领导能力。"
  },
  {
    "word": "legal",
    "phonetic": "/ˈliːɡl/",
    "pos": "adj.",
    "meaning": "法律的；合法的",
    "forms": "legally adv. 合法地；illegal adj. 非法的",
    "family": [
      "legally adv. 合法地",
      "illegal adj. 非法的"
    ],
    "collocations": [
      "legal advice",
      "legal action",
      "legal age"
    ],
    "collocationTranslations": [
      "法律建议",
      "法律行动",
      "法定年龄"
    ],
    "example": "You should seek legal advice before signing.",
    "translation": "签字前你应该寻求法律建议。",
    "note": "legal表示法律相关或合法；illegal表示非法。"
  },
  {
    "word": "leisure",
    "phonetic": "/ˈleʒə(r)/",
    "pos": "n.",
    "meaning": "闲暇；休闲",
    "forms": "leisurely adj./adv. 悠闲的（地）",
    "family": [
      "leisurely adj./adv. 悠闲的（地）"
    ],
    "collocations": [
      "leisure time",
      "leisure activities",
      "at one's leisure"
    ],
    "collocationTranslations": [
      "闲暇时间",
      "休闲活动",
      "有空时"
    ],
    "example": "Reading is one of my favourite leisure activities.",
    "translation": "阅读是我最喜欢的休闲活动之一。",
    "note": "leisure通常作不可数名词。"
  },
  {
    "word": "limit",
    "phonetic": "/ˈlɪmɪt/",
    "pos": "n./v.",
    "meaning": "限制；界限；限定",
    "forms": "limits · limited adj. 有限的；limitation n. 限制",
    "family": [
      "limits · limited adj. 有限的",
      "limitation n. 限制"
    ],
    "collocations": [
      "limit A to B",
      "within limits",
      "set a limit"
    ],
    "collocationTranslations": [
      "把A限制在B范围内",
      "在一定范围内",
      "设定限制"
    ],
    "example": "Try to limit the time you spend online.",
    "translation": "尽量限制你上网的时间。",
    "note": "limit A to B表示把A限制在B范围内。"
  },
  {
    "word": "link",
    "phonetic": "/lɪŋk/",
    "pos": "n./v.",
    "meaning": "联系；连接；链接",
    "forms": "links · linked · linking；linkage n. 联系",
    "family": [
      "links · linked · linking",
      "linkage n. 联系"
    ],
    "collocations": [
      "link A to B",
      "a link between",
      "be linked with"
    ],
    "collocationTranslations": [
      "把A与B联系起来",
      "……之间的联系",
      "与……有关联"
    ],
    "example": "Researchers found a link between sleep and memory.",
    "translation": "研究人员发现睡眠与记忆之间存在联系。",
    "note": "link A to B表示建立联系或连接。"
  },
  {
    "word": "liquid",
    "phonetic": "/ˈlɪkwɪd/",
    "pos": "n./adj.",
    "meaning": "液体；液态的",
    "forms": "liquids；liquidize v. 液化",
    "family": [
      "liquids",
      "liquidize v. 液化"
    ],
    "collocations": [
      "liquid form",
      "liquid medicine",
      "turn into liquid"
    ],
    "collocationTranslations": [
      "液态",
      "液体药物",
      "变成液体"
    ],
    "example": "Water is a liquid at room temperature.",
    "translation": "水在室温下是液体。",
    "note": "liquid可作名词，也可作形容词。"
  },
  {
    "word": "load",
    "phonetic": "/ləʊd/",
    "pos": "n./v.",
    "meaning": "负荷；装载；大量",
    "forms": "loads · loaded · loading",
    "family": [
      "loads · loaded · loading"
    ],
    "collocations": [
      "load A with B",
      "a heavy load",
      "load data"
    ],
    "collocationTranslations": [
      "用B装载A",
      "沉重负担",
      "加载数据"
    ],
    "example": "The truck was loaded with fresh vegetables.",
    "translation": "卡车装满了新鲜蔬菜。",
    "note": "load A with B与be loaded with常见。"
  },
  {
    "word": "locate",
    "phonetic": "/ləʊˈkeɪt/",
    "pos": "v.",
    "meaning": "找出位置；把……设在",
    "forms": "locates · located · locating；location n. 位置",
    "family": [
      "locates · located · locating",
      "location n. 位置"
    ],
    "collocations": [
      "locate a place",
      "be located in",
      "locate the source"
    ],
    "collocationTranslations": [
      "找到地点",
      "位于",
      "找到来源"
    ],
    "example": "The museum is located in the city centre.",
    "translation": "博物馆位于市中心。",
    "note": "be located in表示位于某地。"
  },
  {
    "word": "logical",
    "phonetic": "/ˈlɒdʒɪkl/",
    "pos": "adj.",
    "meaning": "合乎逻辑的；合理的",
    "forms": "logically adv. 合乎逻辑地；logic n. 逻辑",
    "family": [
      "logically adv. 合乎逻辑地",
      "logic n. 逻辑"
    ],
    "collocations": [
      "logical thinking",
      "logical conclusion",
      "it is logical to do"
    ],
    "collocationTranslations": [
      "逻辑思维",
      "合乎逻辑的结论",
      "做某事是合理的"
    ],
    "example": "Your conclusion is logical.",
    "translation": "你的结论合乎逻辑。",
    "note": "logic是名词，logical是形容词。"
  },
  {
    "word": "maintain",
    "phonetic": "/meɪnˈteɪn/",
    "pos": "v.",
    "meaning": "维持；保养；坚持认为",
    "forms": "maintains · maintained · maintaining；maintenance n. 维护",
    "family": [
      "maintains · maintained · maintaining",
      "maintenance n. 维护"
    ],
    "collocations": [
      "maintain balance",
      "maintain contact",
      "maintain that"
    ],
    "collocationTranslations": [
      "保持平衡",
      "保持联系",
      "坚持认为"
    ],
    "example": "It is important to maintain a healthy lifestyle.",
    "translation": "保持健康的生活方式很重要。",
    "note": "maintain that后可接观点或主张。"
  },
  {
    "word": "majority",
    "phonetic": "/məˈdʒɒrəti/",
    "pos": "n.",
    "meaning": "大多数；多数票",
    "forms": "major adj. 主要的；majority n. 大多数",
    "family": [
      "major adj. 主要的",
      "majority n. 大多数"
    ],
    "collocations": [
      "the majority of",
      "a majority vote",
      "majority opinion"
    ],
    "collocationTranslations": [
      "大多数",
      "多数票",
      "多数意见"
    ],
    "example": "The majority of students chose the science course.",
    "translation": "大多数学生选择了理科课程。",
    "note": "the majority of后接复数名词时谓语通常用复数。"
  },
  {
    "word": "manage",
    "phonetic": "/ˈmænɪdʒ/",
    "pos": "v.",
    "meaning": "管理；设法做到；经营",
    "forms": "manages · managed · managing；management n. 管理",
    "family": [
      "manages · managed · managing",
      "management n. 管理"
    ],
    "collocations": [
      "manage to do",
      "manage a team",
      "time management"
    ],
    "collocationTranslations": [
      "设法做到",
      "管理团队",
      "时间管理"
    ],
    "example": "She managed to finish the work on time.",
    "translation": "她设法按时完成了工作。",
    "note": "manage to do强调设法成功做到。"
  }
,
[
  {
    "word": "manner",
    "phonetic": "/ˈmænə(r)/",
    "pos": "n.",
    "meaning": "方式；态度；礼貌",
    "forms": "manners n. 礼貌；mannerly adj. 有礼貌的",
    "family": [
      "manners n. 礼貌",
      "mannerly adj. 有礼貌的"
    ],
    "collocations": [
      "in a ... manner",
      "good manners",
      "table manners"
    ],
    "collocationTranslations": [
      "以……方式",
      "有礼貌；良好的举止",
      "餐桌礼仪"
    ],
    "example": "He spoke in a calm manner.",
    "translation": "他以平静的方式讲话。",
    "note": "manner表示方式时常与形容词连用；manners常用复数表示礼貌。"
  },
  {
    "word": "manufacture",
    "phonetic": "/ˌmænjuˈfæktʃə(r)/",
    "pos": "v./n.",
    "meaning": "大量制造；生产；制造业",
    "forms": "manufacturer n. 制造商；manufacturing n. 制造业",
    "family": [
      "manufacturer n. 制造商",
      "manufacturing n. 制造业"
    ],
    "collocations": [
      "manufacture cars",
      "mass production",
      "manufacturing industry"
    ],
    "collocationTranslations": [
      "制造汽车",
      "大规模生产",
      "制造业"
    ],
    "example": "The factory manufactures electric cars.",
    "translation": "这家工厂生产电动汽车。",
    "note": "manufacture强调工业化生产；manufacturer指制造商。"
  },
  {
    "word": "mark",
    "phonetic": "/mɑːk/",
    "pos": "n./v.",
    "meaning": "标记；分数；做记号；纪念",
    "forms": "marks n. 分数；marked adj. 显著的；marker n. 标记物",
    "family": [
      "marks n. 分数",
      "marked adj. 显著的",
      "marker n. 标记物"
    ],
    "collocations": [
      "mark an answer",
      "get high marks",
      "mark the occasion"
    ],
    "collocationTranslations": [
      "标记答案",
      "取得高分",
      "纪念这一时刻"
    ],
    "example": "Please mark the correct answer.",
    "translation": "请标出正确答案。",
    "note": "mark作名词可表示分数或痕迹，作动词表示标记。"
  },
  {
    "word": "material",
    "phonetic": "/məˈtɪəriəl/",
    "pos": "n./adj.",
    "meaning": "材料；素材；物质的；重要的",
    "forms": "materials n. 材料；materially adv. 实质上",
    "family": [
      "materials n. 材料",
      "materially adv. 实质上"
    ],
    "collocations": [
      "raw materials",
      "study materials",
      "material evidence"
    ],
    "collocationTranslations": [
      "原材料",
      "学习资料",
      "重要证据；实质性证据"
    ],
    "example": "We need more study materials.",
    "translation": "我们需要更多学习资料。",
    "note": "material作名词常指材料或资料；作形容词可表示物质的或重要的。"
  },
  {
    "word": "measure",
    "phonetic": "/ˈmeʒə(r)/",
    "pos": "v./n.",
    "meaning": "测量；衡量；措施；计量单位",
    "forms": "measurement n. 测量；measurable adj. 可测量的",
    "family": [
      "measurement n. 测量",
      "measurable adj. 可测量的"
    ],
    "collocations": [
      "measure the length",
      "take measures to do",
      "a measure of success"
    ],
    "collocationTranslations": [
      "测量长度",
      "采取措施做某事",
      "衡量成功的标准"
    ],
    "example": "We must take measures to protect the river.",
    "translation": "我们必须采取措施保护这条河。",
    "note": "measure作“措施”时常用复数measures；measure up to表示达到标准。"
  },
  {
    "word": "mention",
    "phonetic": "/ˈmenʃn/",
    "pos": "v./n.",
    "meaning": "提到；提及；提及之事",
    "forms": "mentioned adj. 提到的；mentionable adj. 值得提及的",
    "family": [
      "mentioned adj. 提到的",
      "mentionable adj. 值得提及的"
    ],
    "collocations": [
      "mention a problem",
      "not to mention",
      "don't mention it"
    ],
    "collocationTranslations": [
      "提到一个问题",
      "更不用说",
      "不客气；别客气"
    ],
    "example": "She mentioned the plan at the meeting.",
    "translation": "她在会上提到了这个计划。",
    "note": "mention后可接名词、动名词或that从句；不说mention about。"
  },
  {
    "word": "method",
    "phonetic": "/ˈmeθəd/",
    "pos": "n.",
    "meaning": "方法；办法",
    "forms": "methodical adj. 有条理的；methodology n. 方法论",
    "family": [
      "methodical adj. 有条理的",
      "methodology n. 方法论"
    ],
    "collocations": [
      "a method of learning",
      "teaching methods",
      "by this method"
    ],
    "collocationTranslations": [
      "一种学习方法",
      "教学方法",
      "用这种方法"
    ],
    "example": "Reading aloud is an effective method of learning.",
    "translation": "朗读是一种有效的学习方法。",
    "note": "method of doing sth表示做某事的方法；way后常接to do或of doing。"
  },
  {
    "word": "military",
    "phonetic": "/ˈmɪlətri/",
    "pos": "adj./n.",
    "meaning": "军事的；军队",
    "forms": "militarily adv. 在军事上；militarism n. 军国主义",
    "family": [
      "militarily adv. 在军事上",
      "militarism n. 军国主义"
    ],
    "collocations": [
      "military service",
      "military training",
      "military forces"
    ],
    "collocationTranslations": [
      "兵役；服兵役",
      "军事训练",
      "军队"
    ],
    "example": "Military training requires discipline.",
    "translation": "军事训练需要纪律。",
    "note": "military通常作形容词；the military可表示军方或军队。"
  },
  {
    "word": "mind",
    "phonetic": "/maɪnd/",
    "pos": "n./v.",
    "meaning": "头脑；想法；介意；注意",
    "forms": "mindful adj. 留心的；mindless adj. 不动脑的；remind v. 提醒",
    "family": [
      "mindful adj. 留心的",
      "mindless adj. 不动脑的",
      "remind v. 提醒"
    ],
    "collocations": [
      "make up one's mind",
      "keep in mind",
      "mind doing sth"
    ],
    "collocationTranslations": [
      "下定决心",
      "记住；牢记",
      "介意做某事"
    ],
    "example": "Please keep in mind that practice matters.",
    "translation": "请记住，练习很重要。",
    "note": "mind doing表示介意做某事；would you mind后接动名词。"
  },
  {
    "word": "minor",
    "phonetic": "/ˈmaɪnə(r)/",
    "pos": "adj./n.",
    "meaning": "较小的；次要的；未成年人；辅修科目",
    "forms": "minority n. 少数；minimally adv. 最低限度地",
    "family": [
      "minority n. 少数",
      "minimally adv. 最低限度地"
    ],
    "collocations": [
      "a minor problem",
      "minor changes",
      "a minority of"
    ],
    "collocationTranslations": [
      "小问题",
      "小幅调整",
      "少数的……"
    ],
    "example": "There are only minor differences between them.",
    "translation": "它们之间只有细微差别。",
    "note": "minor与major相对；the minority表示少数群体。"
  },
  {
    "word": "mission",
    "phonetic": "/ˈmɪʃn/",
    "pos": "n.",
    "meaning": "任务；使命；代表团",
    "forms": "missionary n. 传教士；mission-driven adj. 以使命为导向的",
    "family": [
      "missionary n. 传教士",
      "mission-driven adj. 以使命为导向的"
    ],
    "collocations": [
      "a mission to do",
      "complete a mission",
      "mission statement"
    ],
    "collocationTranslations": [
      "做某事的任务",
      "完成任务",
      "使命宣言"
    ],
    "example": "Their mission is to help local children.",
    "translation": "他们的使命是帮助当地儿童。",
    "note": "mission可指重要任务、使命或外交代表团。"
  },
  {
    "word": "mistake",
    "phonetic": "/mɪˈsteɪk/",
    "pos": "n./v.",
    "meaning": "错误；误会；弄错",
    "forms": "mistaken adj. 错误的；mistakenly adv. 错误地",
    "family": [
      "mistaken adj. 错误的",
      "mistakenly adv. 错误地"
    ],
    "collocations": [
      "make a mistake",
      "by mistake",
      "mistake A for B"
    ],
    "collocationTranslations": [
      "犯错误",
      "错误地；无意中",
      "把A误认为B"
    ],
    "example": "I took your bag by mistake.",
    "translation": "我不小心拿错了你的包。",
    "note": "make a mistake in sth表示在某方面犯错；mistake A for B表示错把A当成B。"
  },
  {
    "word": "modern",
    "phonetic": "/ˈmɒdn/",
    "pos": "adj.",
    "meaning": "现代的；近代的；时髦的",
    "forms": "modernize v. 使现代化；modernization n. 现代化",
    "family": [
      "modernize v. 使现代化",
      "modernization n. 现代化"
    ],
    "collocations": [
      "modern society",
      "modern technology",
      "modern art"
    ],
    "collocationTranslations": [
      "现代社会",
      "现代科技",
      "现代艺术"
    ],
    "example": "Modern technology has changed our lives.",
    "translation": "现代科技改变了我们的生活。",
    "note": "modern强调与当代相联系；modernize表示使现代化。"
  },
  {
    "word": "monitor",
    "phonetic": "/ˈmɒnɪtə(r)/",
    "pos": "v./n.",
    "meaning": "监测；监控；显示器；班长",
    "forms": "monitoring n. 监测；monitored adj. 受监控的",
    "family": [
      "monitoring n. 监测",
      "monitored adj. 受监控的"
    ],
    "collocations": [
      "monitor progress",
      "monitor the situation",
      "computer monitor"
    ],
    "collocationTranslations": [
      "监测进展",
      "监控局势",
      "电脑显示器"
    ],
    "example": "Teachers monitor students' progress.",
    "translation": "老师们会关注学生的学习进展。",
    "note": "monitor作动词表示持续观察或监测。"
  },
  {
    "word": "moral",
    "phonetic": "/ˈmɒrəl/",
    "pos": "adj./n.",
    "meaning": "道德的；寓意；品行",
    "forms": "morality n. 道德；morally adv. 道德上",
    "family": [
      "morality n. 道德",
      "morally adv. 道德上"
    ],
    "collocations": [
      "moral values",
      "moral responsibility",
      "the moral of a story"
    ],
    "collocationTranslations": [
      "道德价值观",
      "道德责任",
      "故事的寓意"
    ],
    "example": "The story teaches an important moral lesson.",
    "translation": "这个故事传达了重要的道理。",
    "note": "moral指道德层面；morale表示士气，二者不要混淆。"
  },
  {
    "word": "moreover",
    "phonetic": "/mɔːrˈəʊvə(r)/",
    "pos": "adv.",
    "meaning": "此外；而且",
    "forms": "more adj./adv. 更多；over prep./adv. 在……上方",
    "family": [
      "more adj./adv. 更多",
      "over prep./adv. 在……上方"
    ],
    "collocations": [
      "moreover, ...",
      "what is more",
      "in addition"
    ],
    "collocationTranslations": [
      "此外；而且",
      "而且；更重要的是",
      "另外；此外"
    ],
    "example": "The plan is cheap; moreover, it is easy to use.",
    "translation": "这个方案成本低，而且容易使用。",
    "note": "moreover用于补充更有力的理由，通常连接两个句子。"
  },
  {
    "word": "movement",
    "phonetic": "/ˈmuːvmənt/",
    "pos": "n.",
    "meaning": "运动；移动；活动；乐章",
    "forms": "move v. 移动；mover n. 搬运者；moving adj. 感人的",
    "family": [
      "move v. 移动",
      "mover n. 搬运者",
      "moving adj. 感人的"
    ],
    "collocations": [
      "movement of people",
      "social movement",
      "freedom of movement"
    ],
    "collocationTranslations": [
      "人员流动",
      "社会运动",
      "行动自由"
    ],
    "example": "The movement spread across the country.",
    "translation": "这场运动传遍了全国。",
    "note": "movement可指物体移动，也可指社会或政治运动。"
  },
  {
    "word": "multiply",
    "phonetic": "/ˈmʌltɪplaɪ/",
    "pos": "v.",
    "meaning": "乘；成倍增加；繁殖",
    "forms": "multiplication n. 乘法；multiple adj./n. 多种的；倍数",
    "family": [
      "multiplication n. 乘法",
      "multiple adj./n. 多种的",
      "倍数"
    ],
    "collocations": [
      "multiply A by B",
      "multiply rapidly",
      "multiply the risk"
    ],
    "collocationTranslations": [
      "A乘以B",
      "迅速增加",
      "增加风险"
    ],
    "example": "Multiply six by four to get twenty-four.",
    "translation": "六乘以四等于二十四。",
    "note": "数学表达multiply A by B表示A乘以B；multiply也可表示数量激增。"
  },
  {
    "word": "mutual",
    "phonetic": "/ˈmjuːtʃuəl/",
    "pos": "adj.",
    "meaning": "相互的；共同的",
    "forms": "mutually adv. 相互地；mutuality n. 相互关系",
    "family": [
      "mutually adv. 相互地",
      "mutuality n. 相互关系"
    ],
    "collocations": [
      "mutual understanding",
      "mutual respect",
      "mutual benefit"
    ],
    "collocationTranslations": [
      "相互理解",
      "相互尊重",
      "互利"
    ],
    "example": "Trust is based on mutual respect.",
    "translation": "信任建立在相互尊重的基础上。",
    "note": "mutual通常描述双方或多方共同具有的关系。"
  },
  {
    "word": "mystery",
    "phonetic": "/ˈmɪstri/",
    "pos": "n.",
    "meaning": "谜；神秘；奥秘",
    "forms": "mysterious adj. 神秘的；mysteriously adv. 神秘地",
    "family": [
      "mysterious adj. 神秘的",
      "mysteriously adv. 神秘地"
    ],
    "collocations": [
      "solve a mystery",
      "remain a mystery",
      "mystery novel"
    ],
    "collocationTranslations": [
      "解开谜团",
      "仍然是个谜",
      "推理小说；悬疑小说"
    ],
    "example": "The cause of the problem remains a mystery.",
    "translation": "这个问题的原因仍然是个谜。",
    "note": "mystery可指难以解释的事情，也可指悬疑作品。"
  },
  {
    "word": "nation",
    "phonetic": "/ˈneɪʃn/",
    "pos": "n.",
    "meaning": "国家；民族",
    "forms": "national adj. 国家的；nationality n. 国籍；nationalize v. 国有化",
    "family": [
      "national adj. 国家的",
      "nationality n. 国籍",
      "nationalize v. 国有化"
    ],
    "collocations": [
      "a developing nation",
      "national identity",
      "the whole nation"
    ],
    "collocationTranslations": [
      "发展中国家",
      "民族/国家认同",
      "全国人民"
    ],
    "example": "The whole nation celebrated the victory.",
    "translation": "全国人民庆祝了这场胜利。",
    "note": "nation强调国家或民族整体；country更常指地理国家。"
  },
  {
    "word": "native",
    "phonetic": "/ˈneɪtɪv/",
    "pos": "adj./n.",
    "meaning": "本地的；土生土长的；母语者",
    "forms": "native speaker n. 母语者；natively adv. 天生地",
    "family": [
      "native speaker n. 母语者",
      "natively adv. 天生地"
    ],
    "collocations": [
      "native language",
      "native speaker",
      "be native to"
    ],
    "collocationTranslations": [
      "母语",
      "母语使用者",
      "原产于；源自"
    ],
    "example": "Chinese is her native language.",
    "translation": "中文是她的母语。",
    "note": "be native to表示原产于某地；native speaker表示母语使用者。"
  },
  {
    "word": "natural",
    "phonetic": "/ˈnætʃrəl/",
    "pos": "adj.",
    "meaning": "自然的；天生的；合理的",
    "forms": "naturally adv. 自然地；nature n. 自然；naturalist n. 博物学家",
    "family": [
      "naturally adv. 自然地",
      "nature n. 自然",
      "naturalist n. 博物学家"
    ],
    "collocations": [
      "natural resources",
      "natural environment",
      "it is natural to do"
    ],
    "collocationTranslations": [
      "自然资源",
      "自然环境",
      "做某事是很自然的"
    ],
    "example": "It is natural to feel nervous before an exam.",
    "translation": "考试前感到紧张是很自然的。",
    "note": "natural可指自然界的，也可指天生的或合乎常理的。"
  },
  {
    "word": "nearly",
    "phonetic": "/ˈnɪəli/",
    "pos": "adv.",
    "meaning": "几乎；差不多",
    "forms": "near adj./prep./adv. 接近；nearness n. 接近",
    "family": [
      "near adj./prep./adv. 接近",
      "nearness n. 接近"
    ],
    "collocations": [
      "nearly finished",
      "nearly impossible",
      "not nearly enough"
    ],
    "collocationTranslations": [
      "几乎完成",
      "几乎不可能",
      "远远不够"
    ],
    "example": "The work is nearly finished.",
    "translation": "工作快完成了。",
    "note": "nearly表示接近某个程度；not nearly表示远远不及。"
  },
  {
    "word": "necessary",
    "phonetic": "/ˈnesəsəri/",
    "pos": "adj.",
    "meaning": "必要的；必需的",
    "forms": "necessity n. 必要性；necessarily adv. 必然地；unnecessary adj. 不必要的",
    "family": [
      "necessity n. 必要性",
      "necessarily adv. 必然地",
      "unnecessary adj. 不必要的"
    ],
    "collocations": [
      "it is necessary to do",
      "if necessary",
      "make the necessary changes"
    ],
    "collocationTranslations": [
      "做某事是必要的",
      "如果有必要",
      "作出必要的修改"
    ],
    "example": "It is necessary to check your answers.",
    "translation": "检查答案是有必要的。",
    "note": "necessary常用于It is necessary for sb to do sth句型。"
  }
]
,
[
  {
    "word": "observe",
    "phonetic": "/əbˈzɜːv/",
    "pos": "v.",
    "meaning": "观察；遵守；评论",
    "forms": "observation n. 观察；observer n. 观察者；observant adj. 善于观察的",
    "family": [
      "observation n. 观察",
      "observer n. 观察者",
      "observant adj. 善于观察的"
    ],
    "collocations": [
      "observe a change",
      "observe the rules",
      "closely observe"
    ],
    "collocationTranslations": [
      "观察到变化",
      "遵守规则",
      "仔细观察"
    ],
    "example": "Scientists observed a change in the experiment.",
    "translation": "科学家观察到了实验中的变化。",
    "note": "observe既可表示观察，也可表示遵守规则或法律。"
  },
  {
    "word": "obtain",
    "phonetic": "/əbˈteɪn/",
    "pos": "v.",
    "meaning": "获得；得到",
    "forms": "obtainable adj. 可获得的；obtaining n. 获得",
    "family": [
      "obtainable adj. 可获得的",
      "obtaining n. 获得"
    ],
    "collocations": [
      "obtain permission",
      "obtain information",
      "obtain a degree"
    ],
    "collocationTranslations": [
      "获得许可",
      "获取信息",
      "取得学位"
    ],
    "example": "You must obtain permission before entering.",
    "translation": "进入前必须获得许可。",
    "note": "obtain较正式，强调通过努力或程序取得。"
  },
  {
    "word": "obvious",
    "phonetic": "/ˈɒbviəs/",
    "pos": "adj.",
    "meaning": "明显的；显而易见的",
    "forms": "obviously adv. 显然；obviousness n. 明显",
    "family": [
      "obviously adv. 显然",
      "obviousness n. 明显"
    ],
    "collocations": [
      "an obvious reason",
      "it is obvious that",
      "obvious mistake"
    ],
    "collocationTranslations": [
      "明显的原因",
      "显然……",
      "明显的错误"
    ],
    "example": "It is obvious that she is unhappy.",
    "translation": "显然她不开心。",
    "note": "It is obvious that...是常见表达；obvious不等于简单的simple。"
  },
  {
    "word": "occasion",
    "phonetic": "/əˈkeɪʒn/",
    "pos": "n.",
    "meaning": "场合；时机；时刻；理由",
    "forms": "occasional adj. 偶尔的；occasionally adv. 偶尔",
    "family": [
      "occasional adj. 偶尔的",
      "occasionally adv. 偶尔"
    ],
    "collocations": [
      "on this occasion",
      "special occasion",
      "on occasion"
    ],
    "collocationTranslations": [
      "这一次；在这种情况下",
      "特殊场合",
      "有时；偶尔"
    ],
    "example": "We met on a special occasion.",
    "translation": "我们在一个特殊场合相遇。",
    "note": "occasion常指特定场合；on occasion表示有时。"
  },
  {
    "word": "occupy",
    "phonetic": "/ˈɒkjupaɪ/",
    "pos": "v.",
    "meaning": "占据；占用；使忙碌",
    "forms": "occupation n. 职业；占领；occupied adj. 忙碌的；occupant n. 居住者",
    "family": [
      "occupation n. 职业",
      "占领",
      "occupied adj. 忙碌的"
    ],
    "collocations": [
      "occupy a seat",
      "be occupied with",
      "occupy one's time"
    ],
    "collocationTranslations": [
      "占一个座位",
      "忙于……",
      "占用某人的时间"
    ],
    "example": "The desk is occupied with books.",
    "translation": "桌子上堆满了书。",
    "note": "be occupied with sth表示忙于某事；occupation也表示职业。"
  },
  {
    "word": "occur",
    "phonetic": "/əˈkɜː(r)/",
    "pos": "v.",
    "meaning": "发生；出现；想到",
    "forms": "occurrence n. 发生的事；reoccur v. 再次发生",
    "family": [
      "occurrence n. 发生的事",
      "reoccur v. 再次发生"
    ],
    "collocations": [
      "occur to sb",
      "occur frequently",
      "an error occurs"
    ],
    "collocationTranslations": [
      "某人突然想到",
      "频繁发生",
      "出现错误"
    ],
    "example": "A good idea occurred to me.",
    "translation": "我突然想到一个好主意。",
    "note": "sth occur to sb表示某人突然想到某事；occur不用于被动语态表达发生。"
  },
  {
    "word": "ocean",
    "phonetic": "/ˈəʊʃn/",
    "pos": "n.",
    "meaning": "海洋；洋",
    "forms": "oceanic adj. 海洋的；oceanographer n. 海洋学家",
    "family": [
      "oceanic adj. 海洋的",
      "oceanographer n. 海洋学家"
    ],
    "collocations": [
      "ocean pollution",
      "across the ocean",
      "ocean currents"
    ],
    "collocationTranslations": [
      "海洋污染",
      "横渡海洋",
      "洋流"
    ],
    "example": "Ocean pollution threatens marine life.",
    "translation": "海洋污染威胁海洋生物。",
    "note": "ocean通常指大洋；sea多指海或近海。"
  },
  {
    "word": "offer",
    "phonetic": "/ˈɒfə(r)/",
    "pos": "v./n.",
    "meaning": "提供；主动提出；提议；报价",
    "forms": "offering n. 提供物；offerer n. 提供者",
    "family": [
      "offering n. 提供物",
      "offerer n. 提供者"
    ],
    "collocations": [
      "offer to help",
      "offer sb sth",
      "accept an offer"
    ],
    "collocationTranslations": [
      "主动提出帮忙",
      "给某人提供某物",
      "接受提议/录用"
    ],
    "example": "He offered to carry my bag.",
    "translation": "他主动提出帮我拿包。",
    "note": "offer to do sth表示主动提出做某事；offer sb sth也可说offer sth to sb。"
  },
  {
    "word": "officer",
    "phonetic": "/ˈɒfɪsə(r)/",
    "pos": "n.",
    "meaning": "官员；军官；警官；办事员",
    "forms": "office n. 办公室；official adj./n. 官方的；官员",
    "family": [
      "office n. 办公室",
      "official adj./n. 官方的",
      "官员"
    ],
    "collocations": [
      "police officer",
      "officer in charge",
      "senior officer"
    ],
    "collocationTranslations": [
      "警官",
      "主管人员",
      "高级官员/军官"
    ],
    "example": "The police officer asked a few questions.",
    "translation": "警官问了几个问题。",
    "note": "officer指具体职务人员；official既可作形容词也可作名词。"
  },
  {
    "word": "official",
    "phonetic": "/əˈfɪʃl/",
    "pos": "adj./n.",
    "meaning": "官方的；正式的；官员",
    "forms": "officially adv. 官方地；office n. 办公室；officialdom n. 官场",
    "family": [
      "officially adv. 官方地",
      "office n. 办公室",
      "officialdom n. 官场"
    ],
    "collocations": [
      "official language",
      "official announcement",
      "official website"
    ],
    "collocationTranslations": [
      "官方语言",
      "正式公告",
      "官方网站"
    ],
    "example": "The results will be announced on the official website.",
    "translation": "结果将在官方网站上公布。",
    "note": "official作形容词表示官方的；an official表示一名官员。"
  },
  {
    "word": "operate",
    "phonetic": "/ˈɒpəreɪt/",
    "pos": "v.",
    "meaning": "操作；运转；经营；做手术",
    "forms": "operation n. 操作；手术；operator n. 操作员；operational adj. 运作中的",
    "family": [
      "operation n. 操作",
      "手术",
      "operator n. 操作员"
    ],
    "collocations": [
      "operate a machine",
      "operate on sb",
      "operate efficiently"
    ],
    "collocationTranslations": [
      "操作机器",
      "给某人做手术",
      "高效运转"
    ],
    "example": "Only trained staff can operate the machine.",
    "translation": "只有受过训练的员工才能操作这台机器。",
    "note": "operate on sb表示给某人做手术；operate a machine表示操作机器。"
  },
  {
    "word": "opinion",
    "phonetic": "/əˈpɪnjən/",
    "pos": "n.",
    "meaning": "意见；看法；评价",
    "forms": "opinionated adj. 固执己见的；opinionatedly adv. 固执地",
    "family": [
      "opinionated adj. 固执己见的",
      "opinionatedly adv. 固执地"
    ],
    "collocations": [
      "in my opinion",
      "have an opinion about",
      "ask for an opinion"
    ],
    "collocationTranslations": [
      "在我看来",
      "对……有看法",
      "征求意见"
    ],
    "example": "In my opinion, the plan is practical.",
    "translation": "在我看来，这个计划切实可行。",
    "note": "表达观点常用in my opinion；ask for one's opinion表示征求某人意见。"
  },
  {
    "word": "opportunity",
    "phonetic": "/ˌɒpəˈtjuːnəti/",
    "pos": "n.",
    "meaning": "机会；时机",
    "forms": "opportune adj. 适当的；opportunely adv. 恰好地",
    "family": [
      "opportune adj. 适当的",
      "opportunely adv. 恰好地"
    ],
    "collocations": [
      "an opportunity to do",
      "miss an opportunity",
      "take the opportunity"
    ],
    "collocationTranslations": [
      "做某事的机会",
      "错过机会",
      "抓住机会"
    ],
    "example": "This is a good opportunity to learn.",
    "translation": "这是一个学习的好机会。",
    "note": "opportunity后常接to do sth；也可说an opportunity for sb。"
  },
  {
    "word": "oppose",
    "phonetic": "/əˈpəʊz/",
    "pos": "v.",
    "meaning": "反对；抵制；使对立",
    "forms": "opposition n. 反对；opposed adj. 反对的；opposing adj. 对立的",
    "family": [
      "opposition n. 反对",
      "opposed adj. 反对的",
      "opposing adj. 对立的"
    ],
    "collocations": [
      "oppose the plan",
      "be opposed to",
      "strongly oppose"
    ],
    "collocationTranslations": [
      "反对这个计划",
      "反对……",
      "强烈反对"
    ],
    "example": "Many residents oppose the new road.",
    "translation": "许多居民反对修建这条新道路。",
    "note": "oppose是及物动词；be opposed to中的to是介词，后接名词或动名词。"
  },
  {
    "word": "option",
    "phonetic": "/ˈɒpʃn/",
    "pos": "n.",
    "meaning": "选择；选项；选择权",
    "forms": "optional adj. 可选择的；optionally adv. 可选择地",
    "family": [
      "optional adj. 可选择的",
      "optionally adv. 可选择地"
    ],
    "collocations": [
      "have no option but to",
      "choose an option",
      "optional course"
    ],
    "collocationTranslations": [
      "除了……别无选择",
      "选择一个选项",
      "选修课"
    ],
    "example": "We had no option but to wait.",
    "translation": "我们除了等待别无选择。",
    "note": "have no option but to do表示除了做某事别无选择。"
  },
  {
    "word": "ordinary",
    "phonetic": "/ˈɔːdnri/",
    "pos": "adj.",
    "meaning": "普通的；平常的",
    "forms": "ordinarily adv. 通常；extraordinary adj. 非凡的",
    "family": [
      "ordinarily adv. 通常",
      "extraordinary adj. 非凡的"
    ],
    "collocations": [
      "ordinary people",
      "an ordinary day",
      "nothing out of the ordinary"
    ],
    "collocationTranslations": [
      "普通人",
      "平常的一天",
      "没有什么特别之处"
    ],
    "example": "It was just an ordinary day.",
    "translation": "那只是平常的一天。",
    "note": "ordinary强调普通；extraordinary表示非凡的、不同寻常的。"
  },
  {
    "word": "organize",
    "phonetic": "/ˈɔːɡənaɪz/",
    "pos": "v.",
    "meaning": "组织；安排；整理",
    "forms": "organization n. 组织；organizer n. 组织者；organized adj. 有条理的",
    "family": [
      "organization n. 组织",
      "organizer n. 组织者",
      "organized adj. 有条理的"
    ],
    "collocations": [
      "organize an event",
      "organize information",
      "well-organized"
    ],
    "collocationTranslations": [
      "组织活动",
      "整理信息",
      "有条理的"
    ],
    "example": "The students organized a charity event.",
    "translation": "学生们组织了一场慈善活动。",
    "note": "organize可表示组织活动，也可表示整理材料；英式拼写organise。"
  },
  {
    "word": "origin",
    "phonetic": "/ˈɒrɪdʒɪn/",
    "pos": "n.",
    "meaning": "起源；来源；出身",
    "forms": "original adj./n. 原来的；原作；originally adv. 最初；originate v. 起源",
    "family": [
      "original adj./n. 原来的",
      "原作",
      "originally adv. 最初"
    ],
    "collocations": [
      "the origin of",
      "of Chinese origin",
      "country of origin"
    ],
    "collocationTranslations": [
      "……的起源",
      "有中国血统/来源于中国",
      "原产国"
    ],
    "example": "No one knows the origin of the custom.",
    "translation": "没人知道这个习俗的起源。",
    "note": "origin强调起源或来源；original表示最初的或原创的。"
  },
  {
    "word": "original",
    "phonetic": "/əˈrɪdʒənl/",
    "pos": "adj./n.",
    "meaning": "原来的；原创的；原作",
    "forms": "originality n. 独创性；originally adv. 最初；originate v. 起源",
    "family": [
      "originality n. 独创性",
      "originally adv. 最初",
      "originate v. 起源"
    ],
    "collocations": [
      "original idea",
      "original version",
      "an original work"
    ],
    "collocationTranslations": [
      "原创想法",
      "原始版本",
      "原创作品"
    ],
    "example": "The original plan was much simpler.",
    "translation": "最初的计划简单得多。",
    "note": "original可指最初版本，也可指原创作品；originally表示起初。"
  },
  {
    "word": "otherwise",
    "phonetic": "/ˈʌðəwaɪz/",
    "pos": "adv./conj.",
    "meaning": "否则；除此以外；在其他方面",
    "forms": "other adj./pron. 其他的；otherwise adv. 否则",
    "family": [
      "other adj./pron. 其他的",
      "otherwise adv. 否则"
    ],
    "collocations": [
      "or otherwise",
      "unless otherwise stated",
      "think otherwise"
    ],
    "collocationTranslations": [
      "或其他情况",
      "除非另有说明",
      "持不同看法"
    ],
    "example": "Hurry up; otherwise, we will be late.",
    "translation": "快点，否则我们会迟到。",
    "note": "otherwise常表示否则，连接两个分句时前面常用分号或逗号加连词语境。"
  },
  {
    "word": "outcome",
    "phonetic": "/ˈaʊtkʌm/",
    "pos": "n.",
    "meaning": "结果；结局",
    "forms": "outcome-based adj. 以结果为导向的；come out phr. 出现；出版",
    "family": [
      "outcome-based adj. 以结果为导向的",
      "come out phr. 出现",
      "出版"
    ],
    "collocations": [
      "the outcome of",
      "a positive outcome",
      "expected outcome"
    ],
    "collocationTranslations": [
      "……的结果",
      "积极的结果",
      "预期结果"
    ],
    "example": "The outcome of the test was surprising.",
    "translation": "测试结果令人惊讶。",
    "note": "outcome强调行动或过程最终产生的结果。"
  },
  {
    "word": "outdoor",
    "phonetic": "/ˈaʊtdɔː(r)/",
    "pos": "adj.",
    "meaning": "户外的；露天的",
    "forms": "outdoors adv./n. 在户外；outdoor activity n. 户外活动",
    "family": [
      "outdoors adv./n. 在户外",
      "outdoor activity n. 户外活动"
    ],
    "collocations": [
      "outdoor activities",
      "outdoor sports",
      "outdoor equipment"
    ],
    "collocationTranslations": [
      "户外活动",
      "户外运动",
      "户外装备"
    ],
    "example": "Outdoor activities are good for health.",
    "translation": "户外活动有益健康。",
    "note": "outdoor作形容词修饰名词；outdoors作副词或名词。"
  },
  {
    "word": "overall",
    "phonetic": "/ˌəʊvərˈɔːl/",
    "pos": "adj./adv./n.",
    "meaning": "总体的；全面的；总的来说",
    "forms": "over adj./prep. 超过；all pron./det. 全部",
    "family": [
      "over adj./prep. 超过",
      "all pron./det. 全部"
    ],
    "collocations": [
      "overall performance",
      "overall effect",
      "overall, ..."
    ],
    "collocationTranslations": [
      "整体表现",
      "总体影响",
      "总的来说……"
    ],
    "example": "Overall, the project was successful.",
    "translation": "总的来说，这个项目很成功。",
    "note": "overall可作形容词、副词；overall assessment表示总体评价。"
  },
  {
    "word": "overcome",
    "phonetic": "/ˌəʊvəˈkʌm/",
    "pos": "v.",
    "meaning": "克服；战胜；受到……困扰",
    "forms": "overcame 过去式；overcome 过去分词；overcoming 现在分词",
    "family": [
      "overcame 过去式",
      "overcome 过去分词",
      "overcoming 现在分词"
    ],
    "collocations": [
      "overcome difficulties",
      "overcome fear",
      "be overcome with"
    ],
    "collocationTranslations": [
      "克服困难",
      "战胜恐惧",
      "因……而不能自持"
    ],
    "example": "She worked hard to overcome her fear.",
    "translation": "她努力克服自己的恐惧。",
    "note": "overcome是不规则动词：overcome—overcame—overcome。"
  },
  {
    "word": "own",
    "phonetic": "/əʊn/",
    "pos": "adj./pron./v.",
    "meaning": "自己的；拥有；承认",
    "forms": "owner n. 所有人；ownership n. 所有权；owning n. 拥有",
    "family": [
      "owner n. 所有人",
      "ownership n. 所有权",
      "owning n. 拥有"
    ],
    "collocations": [
      "on one's own",
      "of one's own",
      "own a business"
    ],
    "collocationTranslations": [
      "独自；靠自己",
      "属于自己的",
      "拥有一家企业"
    ],
    "example": "He learned to live on his own.",
    "translation": "他学会了独立生活。",
    "note": "on one's own表示独自；of one's own表示属于某人自己的。"
  }
]
,
[
  {
    "word": "participate",
    "phonetic": "/pɑːˈtɪsɪpeɪt/",
    "pos": "v.",
    "meaning": "参加；参与",
    "forms": "participation n. 参与；participant n. 参与者；participatory adj. 参与式的",
    "family": [
      "participation n. 参与",
      "participant n. 参与者",
      "participatory adj. 参与式的"
    ],
    "collocations": [
      "participate in an activity",
      "active participation",
      "participate fully"
    ],
    "collocationTranslations": [
      "参加一项活动",
      "积极参与",
      "充分参与"
    ],
    "example": "All students should participate in the discussion.",
    "translation": "所有学生都应该参与讨论。",
    "note": "participate是不及物动词，后接介词in。"
  },
  {
    "word": "particular",
    "phonetic": "/pəˈtɪkjələ(r)/",
    "pos": "adj./n.",
    "meaning": "特定的；特别的；详情",
    "forms": "particularly adv. 尤其；particularity n. 特性",
    "family": [
      "particularly adv. 尤其",
      "particularity n. 特性"
    ],
    "collocations": [
      "in particular",
      "a particular reason",
      "be particular about"
    ],
    "collocationTranslations": [
      "尤其；特别",
      "特定原因",
      "对……讲究；挑剔"
    ],
    "example": "I like fruit, apples in particular.",
    "translation": "我喜欢水果，尤其是苹果。",
    "note": "in particular表示尤其；be particular about表示对某事很讲究。"
  },
  {
    "word": "passage",
    "phonetic": "/ˈpæsɪdʒ/",
    "pos": "n.",
    "meaning": "段落；通道；经过；航程",
    "forms": "pass v. 经过；passageway n. 走廊；passing n. 经过",
    "family": [
      "pass v. 经过",
      "passageway n. 走廊",
      "passing n. 经过"
    ],
    "collocations": [
      "a passage from a book",
      "read the passage",
      "passage of time"
    ],
    "collocationTranslations": [
      "书中的一段文字",
      "阅读这段文章",
      "时间的流逝"
    ],
    "example": "Read the passage and answer the questions.",
    "translation": "阅读这段文章并回答问题。",
    "note": "passage在阅读题中常指文章段落或选文。"
  },
  {
    "word": "patient",
    "phonetic": "/ˈpeɪʃnt/",
    "pos": "adj./n.",
    "meaning": "有耐心的；病人",
    "forms": "patience n. 耐心；patiently adv. 耐心地；impatient adj. 不耐烦的",
    "family": [
      "patience n. 耐心",
      "patiently adv. 耐心地",
      "impatient adj. 不耐烦的"
    ],
    "collocations": [
      "be patient with",
      "a patient teacher",
      "lose patience"
    ],
    "collocationTranslations": [
      "对……有耐心",
      "有耐心的老师",
      "失去耐心"
    ],
    "example": "You should be patient with beginners.",
    "translation": "你应该对初学者有耐心。",
    "note": "patient作形容词表示有耐心的，作名词表示病人；patience为不可数名词。"
  },
  {
    "word": "pattern",
    "phonetic": "/ˈpætn/",
    "pos": "n.",
    "meaning": "模式；图案；方式",
    "forms": "patterned adj. 有图案的；patterning n. 模式形成",
    "family": [
      "patterned adj. 有图案的",
      "patterning n. 模式形成"
    ],
    "collocations": [
      "a pattern of behaviour",
      "follow a pattern",
      "recognize a pattern"
    ],
    "collocationTranslations": [
      "行为模式",
      "遵循一种模式",
      "识别规律"
    ],
    "example": "The data show a clear pattern.",
    "translation": "这些数据呈现出明显的规律。",
    "note": "pattern既可指视觉图案，也可指行为或数据规律。"
  },
  {
    "word": "perform",
    "phonetic": "/pəˈfɔːm/",
    "pos": "v.",
    "meaning": "表演；执行；表现；履行",
    "forms": "performance n. 表演；表现；performer n. 表演者；performing adj. 表演的",
    "family": [
      "performance n. 表演",
      "表现",
      "performer n. 表演者"
    ],
    "collocations": [
      "perform a task",
      "perform on stage",
      "perform well"
    ],
    "collocationTranslations": [
      "执行任务",
      "在舞台上表演",
      "表现出色"
    ],
    "example": "The team performed well under pressure.",
    "translation": "这支队伍在压力下表现出色。",
    "note": "perform a task表示执行任务；perform on stage表示登台表演。"
  },
  {
    "word": "perhaps",
    "phonetic": "/pəˈhæps/",
    "pos": "adv.",
    "meaning": "也许；可能",
    "forms": "perchance adv. 或许（较旧）；perhaps的近义表达maybe",
    "family": [
      "perchance adv. 或许（较旧）",
      "perhaps的近义表达maybe"
    ],
    "collocations": [
      "perhaps because",
      "perhaps later",
      "perhaps the best way"
    ],
    "collocationTranslations": [
      "也许是因为",
      "也许晚些时候",
      "或许是最好的办法"
    ],
    "example": "Perhaps we should try another way.",
    "translation": "也许我们应该试试另一种方法。",
    "note": "perhaps语气较委婉，常用于提出建议或表达不确定判断。"
  },
  {
    "word": "period",
    "phonetic": "/ˈpɪəriəd/",
    "pos": "n.",
    "meaning": "时期；阶段；课时；句号",
    "forms": "periodic adj. 周期的；periodically adv. 定期地；periodical n. 期刊",
    "family": [
      "periodic adj. 周期的",
      "periodically adv. 定期地",
      "periodical n. 期刊"
    ],
    "collocations": [
      "a period of time",
      "during this period",
      "historical period"
    ],
    "collocationTranslations": [
      "一段时间",
      "在此期间",
      "历史时期"
    ],
    "example": "The city changed greatly during this period.",
    "translation": "在这一时期，这座城市发生了巨大变化。",
    "note": "period可指时间段、学时或句号，需结合语境判断。"
  },
  {
    "word": "permit",
    "phonetic": "/pəˈmɪt/",
    "pos": "v./n.",
    "meaning": "允许；许可；许可证",
    "forms": "permission n. 允许；permitted adj. 获准的；permissible adj. 可允许的",
    "family": [
      "permission n. 允许",
      "permitted adj. 获准的",
      "permissible adj. 可允许的"
    ],
    "collocations": [
      "permit sb to do",
      "weather permitting",
      "obtain a permit"
    ],
    "collocationTranslations": [
      "允许某人做某事",
      "天气允许的话",
      "取得许可证"
    ],
    "example": "The rules do not permit students to use phones.",
    "translation": "规定不允许学生使用手机。",
    "note": "permit sb to do sth；permit doing sth。名词permit表示许可证。"
  },
  {
    "word": "persuade",
    "phonetic": "/pəˈsweɪd/",
    "pos": "v.",
    "meaning": "说服；劝服",
    "forms": "persuasion n. 说服；persuasive adj. 有说服力的；persuasively adv. 有说服力地",
    "family": [
      "persuasion n. 说服",
      "persuasive adj. 有说服力的",
      "persuasively adv. 有说服力地"
    ],
    "collocations": [
      "persuade sb to do",
      "persuade sb into doing",
      "persuade sb of sth"
    ],
    "collocationTranslations": [
      "说服某人做某事",
      "劝说某人做某事",
      "使某人相信某事"
    ],
    "example": "She persuaded me to join the club.",
    "translation": "她说服我加入了俱乐部。",
    "note": "persuade sb to do强调说服成功；try to persuade只表示努力劝说。"
  },
  {
    "word": "physical",
    "phonetic": "/ˈfɪzɪkl/",
    "pos": "adj.",
    "meaning": "身体的；物理的；客观存在的",
    "forms": "physically adv. 身体上；physics n. 物理学；physicist n. 物理学家",
    "family": [
      "physically adv. 身体上",
      "physics n. 物理学",
      "physicist n. 物理学家"
    ],
    "collocations": [
      "physical exercise",
      "physical health",
      "physical environment"
    ],
    "collocationTranslations": [
      "体育锻炼",
      "身体健康",
      "物理环境"
    ],
    "example": "Regular physical exercise is important.",
    "translation": "规律的体育锻炼很重要。",
    "note": "physical可表示身体方面或物理方面；physics是学科“物理学”。"
  },
  {
    "word": "physician",
    "phonetic": "/fɪˈzɪʃn/",
    "pos": "n.",
    "meaning": "内科医生；医师",
    "forms": "physician's adj. 医师的；physical adj. 身体的",
    "family": [
      "physician's adj. 医师的",
      "physical adj. 身体的"
    ],
    "collocations": [
      "consult a physician",
      "family physician",
      "qualified physician"
    ],
    "collocationTranslations": [
      "咨询医生",
      "家庭医生",
      "合格的医师"
    ],
    "example": "You should consult a physician if the pain continues.",
    "translation": "如果疼痛持续，你应该咨询医生。",
    "note": "physician较正式，常指医生；doctor是更常用的泛称。"
  },
  {
    "word": "plastic",
    "phonetic": "/ˈplæstɪk/",
    "pos": "n./adj.",
    "meaning": "塑料；塑料制的；可塑的",
    "forms": "plastics n. 塑料制品；plasticity n. 可塑性；plasticize v. 塑化",
    "family": [
      "plastics n. 塑料制品",
      "plasticity n. 可塑性",
      "plasticize v. 塑化"
    ],
    "collocations": [
      "plastic bags",
      "plastic pollution",
      "plastic surgery"
    ],
    "collocationTranslations": [
      "塑料袋",
      "塑料污染",
      "整形外科；整形手术"
    ],
    "example": "We should reduce the use of plastic bags.",
    "translation": "我们应该减少塑料袋的使用。",
    "note": "plastic作名词时常作不可数名词；plastics可指塑料材料或制品。"
  },
  {
    "word": "policy",
    "phonetic": "/ˈpɒləsi/",
    "pos": "n.",
    "meaning": "政策；方针；保险单",
    "forms": "policies n. 政策（复数）；policy-maker n. 政策制定者",
    "family": [
      "policies n. 政策（复数）",
      "policy-maker n. 政策制定者"
    ],
    "collocations": [
      "government policy",
      "education policy",
      "company policy"
    ],
    "collocationTranslations": [
      "政府政策",
      "教育政策",
      "公司规定"
    ],
    "example": "The new policy will take effect next month.",
    "translation": "新政策将于下个月生效。",
    "note": "policy强调原则或制度；politics表示政治，二者不要混淆。"
  },
  {
    "word": "political",
    "phonetic": "/pəˈlɪtɪkl/",
    "pos": "adj.",
    "meaning": "政治的；政党的",
    "forms": "politics n. 政治；politician n. 政治家；politically adv. 政治上",
    "family": [
      "politics n. 政治",
      "politician n. 政治家",
      "politically adv. 政治上"
    ],
    "collocations": [
      "political system",
      "political party",
      "political debate"
    ],
    "collocationTranslations": [
      "政治制度",
      "政党",
      "政治辩论"
    ],
    "example": "The country has a different political system.",
    "translation": "这个国家有不同的政治制度。",
    "note": "political是形容词；politics通常作单数名词表示政治。"
  },
  {
    "word": "popular",
    "phonetic": "/ˈpɒpjələ(r)/",
    "pos": "adj.",
    "meaning": "受欢迎的；流行的；大众的",
    "forms": "popularity n. 受欢迎；popularize v. 普及；popularly adv. 广泛地",
    "family": [
      "popularity n. 受欢迎",
      "popularize v. 普及",
      "popularly adv. 广泛地"
    ],
    "collocations": [
      "be popular with",
      "popular culture",
      "gain popularity"
    ],
    "collocationTranslations": [
      "受……欢迎",
      "流行文化",
      "获得人气"
    ],
    "example": "The song is popular with young people.",
    "translation": "这首歌受到年轻人的欢迎。",
    "note": "be popular with sb表示受某人欢迎；popular among也可表示在某群体中流行。"
  },
  {
    "word": "population",
    "phonetic": "/ˌpɒpjuˈleɪʃn/",
    "pos": "n.",
    "meaning": "人口；种群",
    "forms": "populate v. 居住于；populous adj. 人口稠密的；overpopulation n. 人口过剩",
    "family": [
      "populate v. 居住于",
      "populous adj. 人口稠密的",
      "overpopulation n. 人口过剩"
    ],
    "collocations": [
      "the population of",
      "a growing population",
      "population growth"
    ],
    "collocationTranslations": [
      "……的人口",
      "不断增长的人口",
      "人口增长"
    ],
    "example": "The population of the city is increasing.",
    "translation": "这座城市的人口正在增长。",
    "note": "population作整体人口时通常视为单数；表示人口数量用large/small。"
  },
  {
    "word": "positive",
    "phonetic": "/ˈpɒzətɪv/",
    "pos": "adj.",
    "meaning": "积极的；肯定的；正面的；阳性的",
    "forms": "positively adv. 积极地；positivity n. 积极性；positive-minded adj. 乐观的",
    "family": [
      "positively adv. 积极地",
      "positivity n. 积极性",
      "positive-minded adj. 乐观的"
    ],
    "collocations": [
      "a positive attitude",
      "positive effects",
      "be positive about"
    ],
    "collocationTranslations": [
      "积极的态度",
      "积极影响",
      "对……持乐观态度"
    ],
    "example": "Try to keep a positive attitude.",
    "translation": "尽量保持积极的态度。",
    "note": "positive与negative相对；positive result也可指检测呈阳性。"
  },
  {
    "word": "possess",
    "phonetic": "/pəˈzes/",
    "pos": "v.",
    "meaning": "拥有；具有；支配",
    "forms": "possession n. 拥有；财产；possessive adj. 占有欲强的；possessor n. 所有人",
    "family": [
      "possession n. 拥有",
      "财产",
      "possessive adj. 占有欲强的"
    ],
    "collocations": [
      "possess the ability",
      "be in possession of",
      "personal possessions"
    ],
    "collocationTranslations": [
      "具有这种能力",
      "拥有；持有",
      "个人财物"
    ],
    "example": "She possesses excellent communication skills.",
    "translation": "她具有出色的沟通能力。",
    "note": "possess较正式，表示拥有特质或财物；possession可指所有物。"
  },
  {
    "word": "potential",
    "phonetic": "/pəˈtenʃl/",
    "pos": "adj./n.",
    "meaning": "潜在的；可能的；潜力",
    "forms": "potentially adv. 潜在地；potentiality n. 潜能",
    "family": [
      "potentially adv. 潜在地",
      "potentiality n. 潜能"
    ],
    "collocations": [
      "potential danger",
      "reach one's potential",
      "potential customer"
    ],
    "collocationTranslations": [
      "潜在危险",
      "发挥某人的潜力",
      "潜在客户"
    ],
    "example": "Every child has the potential to learn.",
    "translation": "每个孩子都有学习的潜力。",
    "note": "potential可作形容词或名词；reach one's potential表示发挥潜能。"
  },
  {
    "word": "practical",
    "phonetic": "/ˈpræktɪkl/",
    "pos": "adj.",
    "meaning": "实际的；实用的；切实可行的",
    "forms": "practically adv. 实际上；practicality n. 实用性；practicable adj. 可行的",
    "family": [
      "practically adv. 实际上",
      "practicality n. 实用性",
      "practicable adj. 可行的"
    ],
    "collocations": [
      "practical experience",
      "practical advice",
      "a practical solution"
    ],
    "collocationTranslations": [
      "实践经验",
      "实用建议",
      "切实可行的解决办法"
    ],
    "example": "The course provides practical experience.",
    "translation": "这门课程提供实践经验。",
    "note": "practical强调实际应用；practice是名词“练习/实践”或动词“练习”。"
  },
  {
    "word": "predict",
    "phonetic": "/prɪˈdɪkt/",
    "pos": "v.",
    "meaning": "预测；预言",
    "forms": "prediction n. 预测；predictable adj. 可预见的；predictor n. 预测因素",
    "family": [
      "prediction n. 预测",
      "predictable adj. 可预见的",
      "predictor n. 预测因素"
    ],
    "collocations": [
      "predict the future",
      "predict that",
      "be difficult to predict"
    ],
    "collocationTranslations": [
      "预测未来",
      "预测……",
      "难以预测"
    ],
    "example": "It is difficult to predict the result.",
    "translation": "很难预测结果。",
    "note": "predict后可接名词或that从句；prediction是名词。"
  },
  {
    "word": "prefer",
    "phonetic": "/prɪˈfɜː(r)/",
    "pos": "v.",
    "meaning": "更喜欢；宁愿",
    "forms": "preference n. 偏爱；preferable adj. 更可取的；preferably adv. 最好",
    "family": [
      "preference n. 偏爱",
      "preferable adj. 更可取的",
      "preferably adv. 最好"
    ],
    "collocations": [
      "prefer A to B",
      "prefer to do",
      "would prefer to do"
    ],
    "collocationTranslations": [
      "比起B更喜欢A",
      "更喜欢做某事",
      "宁愿做某事"
    ],
    "example": "I prefer tea to coffee.",
    "translation": "比起咖啡，我更喜欢茶。",
    "note": "prefer A to B中的to是介词，后接名词或动名词；prefer to do rather than do。"
  },
  {
    "word": "prepare",
    "phonetic": "/prɪˈpeə(r)/",
    "pos": "v.",
    "meaning": "准备；预备；使有准备",
    "forms": "preparation n. 准备；prepared adj. 有准备的；preparatory adj. 预备的",
    "family": [
      "preparation n. 准备",
      "prepared adj. 有准备的",
      "preparatory adj. 预备的"
    ],
    "collocations": [
      "prepare for an exam",
      "prepare a meal",
      "be prepared to do"
    ],
    "collocationTranslations": [
      "为考试做准备",
      "准备一顿饭",
      "准备好做某事"
    ],
    "example": "We are preparing for the final exam.",
    "translation": "我们正在为期末考试做准备。",
    "note": "prepare for sth表示为某事做准备；prepare sth表示准备某物。"
  }
]
];
for (const item of VOCAB_EXTRA.flat()) { if (!VOCAB.some(existing => existing.word.toLowerCase() === item.word.toLowerCase())) VOCAB.push(item); }
