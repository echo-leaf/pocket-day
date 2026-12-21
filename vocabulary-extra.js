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
      "保持平衡",
      "工作与生活的平衡",
      "使A与B保持平衡"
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
      "基本技能",
      "基础知识",
      "……的基础知识"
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
      "从……中受益",
      "对……有益",
      "为了……的利益"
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
      "超出某人的控制范围",
      "毫无疑问",
      "超出限制"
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
      "因某事责备某人",
      "把某事归咎于某人",
      "应受责备"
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
      "向某人借某物",
      "借一本书",
      "借钱"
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
      "深呼吸",
      "屏住呼吸",
      "气喘吁吁"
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
      "简短介绍",
      "简而言之",
      "向某人简要说明某事"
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
      "绝妙的主意",
      "聪明的学生",
      "出色的表现"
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
      "广泛的……",
      "广博的知识",
      "广泛共识"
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
      "预算紧张",
      "在预算范围内",
      "为某事编列预算"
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
      "建造房屋",
      "建立信心",
      "积累经验"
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
      "与……做生意",
      "营业时间",
      "创业；从商"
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
      "计算成本",
      "计算结果",
      "旨在做某事；预定做某事"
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
      "保持冷静",
      "冷静下来",
      "平静的海面"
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
      "发起一场活动",
      "为……而开展运动",
      "广告宣传活动"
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
      "取消会议",
      "取消订单",
      "航班取消"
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
      "有能力做某事",
      "能力很强",
      "能干的人手"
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
      "吸引注意力",
      "拍摄图像",
      "攻占一座城市"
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
      "职业发展",
      "职业道路",
      "追求一份事业"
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
      "照料；照顾",
      "小心处理……",
      "谨慎的态度"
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
      "造成损害",
      "……的原因",
      "使某人做某事"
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
      "庆祝生日",
      "庆祝成功",
      "为……举行庆祝活动"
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
      "核心作用",
      "中心思想",
      "在伦敦市中心"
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
      "在21世纪",
      "世纪之交",
      "几个世纪以前"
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
      "确信……",
      "确保；弄清楚",
      "一定数量的……"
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
      "面临挑战",
      "迎接挑战",
      "向某人挑战做某事"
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
      "有机会做某事",
      "偶然；碰巧",
      "冒险；碰运气"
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
      "改变主意",
      "作出改变",
      "变成；换成"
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
      "主要人物",
      "对……造成损害",
      "处理；应对"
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
      "对……造成损害",
      "严重损坏",
      "财产损失"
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
      "处理；应对",
      "与……打交道",
      "达成交易"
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
      "下定决心",
      "重要决定"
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
      "深水",
      "深入思考",
      "深深地影响"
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
      "在某种程度上",
      "获得学位",
      "摄氏度"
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
      "要求……",
      "需求量",
      "对……有很大需求"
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
      "依靠；取决于",
      "依赖某人",
      "视情况而定"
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
      "把……描述为……",
      "描述经历",
      "详细描述"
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
      "设计一个系统",
      "专为……设计",
      "设计方案"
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
      "养成习惯",
      "发展技能",
      "开发新产品"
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
      "产生影响；有作用",
      "区分A和B",
      "显著差异"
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
      "做某事有困难",
      "难以理解",
      "处境困难"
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
      "朝……方向",
      "给出指导",
      "使用说明"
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
      "发现一个新物种",
      "发现真相",
      "发现问题"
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
      "讨论一个问题",
      "与某人讨论",
      "讨论这个话题"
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
      "心脏病",
      "传染病",
      "疾病预防"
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
      "隔一段距离",
      "与……保持距离",
      "远距离教育"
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
      "把……分成……",
      "平均分配",
      "除以"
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
      "使数量翻倍",
      "双倍价格",
      "双重标准"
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
      "毫无疑问",
      "怀疑某事",
      "对……表示怀疑"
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
      "向某人普及……知识",
      "接受教育",
      "教育下一代"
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
      "对……产生影响",
      "产生效果",
      "副作用"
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
      "作出努力",
      "尽最大努力",
      "共同努力"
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
      "哥哥/姐姐",
      "年长的家庭成员",
      "尊敬长者"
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
      "选某人担任总统",
      "被选入……",
      "举行选举"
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
      "表达情感",
      "控制自己的情绪",
      "强烈的情绪"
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
      "鼓励某人做某事",
      "促进……的发展",
      "鼓励的话语"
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
      "节约能源",
      "可再生能源",
      "精力充沛"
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
      "保护环境",
      "自然环境",
      "工作环境"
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
      "等于；胜任",
      "平等权利",
      "平等对待某人"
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
      "尤其重要",
      "尤其是在……的时候",
      "尤其对……而言"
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
      "面对问题",
      "面对面",
      "面对；尽管"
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
      "未能做某事",
      "考试不及格",
      "一定；必定"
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
      "公平的机会",
      "公平竞争",
      "公平对待……"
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
      "信任；相信",
      "失去信心",
      "保持信念"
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
      "熟悉……",
      "为……所熟悉",
      "使自己熟悉……"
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
      "以……身份/作为……而出名",
      "变得出名",
      "著名人物"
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
      "想做某事",
      "华丽的衣服",
      "喜欢上；爱上"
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
      "远非；远离",
      "到目前为止",
      "就……而言；至于"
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
      "熟睡",
      "跑得快",
      "快速增长"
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
      "有过错；有责任",
      "挑剔；找茬",
      "是我的错"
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
      "害怕做某事",
      "唯恐；以免",
      "恐惧地"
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
      "主要特征",
      "在……中担任重要角色/出现",
      "专题报道"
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
      "以……为食",
      "给某人提供……",
      "反馈；回馈"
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
      "同学们",
      "同事；同伴",
      "同胞；同国人"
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
      "弄清楚；计算出",
      "公众人物",
      "参与；是……的一部分"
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
      "一列；一排",
      "提交报告",
      "存档"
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
      "最终决定",
      "在决赛中",
      "最终结果"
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
      "个人理财",
      "为项目提供资金",
      "财政支持"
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
      "适应；融入",
      "适合……；融入……",
      "适合……",
      "保持健康"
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
      "解决问题",
      "把注意力集中在……",
      "确定日期"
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
      "集中于；关注",
      "使……成为焦点",
      "……的重点"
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
      "迫使某人做某事",
      "用武力",
      "生效；开始实施"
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
      "外语",
      "外国",
      "对……陌生"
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
      "热带森林",
      "森林火灾",
      "保护森林"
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
      "养成习惯",
      "填写表格",
      "采取……形式"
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
      "前者……后者……",
      "以前的学生"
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
      "对某人来说幸运的是",
      "很幸运能做某事",
      "财富；发财"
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
      "期待；盼望",
      "向前移动；取得进展",
      "提出；提议"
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
      "创办一家公司",
      "成立于……",
      "……的基础；……的建立"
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
      "可以自由做某事",
      "免费",
      "释放某人"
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
      "言论自由",
      "做某事的自由",
      "享有自由"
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
      "频繁的拜访",
      "频繁的变化",
      "频繁发生"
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
      "新鲜空气",
      "淡水",
      "新的开始"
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
      "建立友谊",
      "亲密的友谊",
      "与……的友谊"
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
      "害怕……",
      "吓得某人做某事",
      "一次令人害怕的经历"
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
      "……的功能",
      "充当；起……作用",
      "发挥作用"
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
      "筹集资金",
      "用于……的基金",
      "资助一个项目"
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
      "更多信息",
      "进一步研究",
      "进一步发展某人的事业"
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
      "获得经验",
      "体重增加",
      "收益；获益"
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
      "总的来说",
      "总体概念",
      "一般而言"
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
      "年轻一代",
      "发电",
      "代沟"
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
      "在……方面慷慨",
      "对某人慷慨",
      "慷慨的提议"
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
      "温柔的声音",
      "轻柔的压力",
      "温柔地对待某人"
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
      "实现目标",
      "设定目标",
      "达到目标"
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
      "取得好成绩",
      "给学生评分",
      "A级；甲等"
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
      "逐渐的变化",
      "逐步改善",
      "逐渐增加"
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
      "从……毕业",
      "毕业于……专业",
      "大学毕业生"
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
      "给予许可",
      "授予某人某物",
      "认为……理所当然"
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
      "因某事而感谢某人",
      "深表感激",
      "表达感谢"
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
      "大大改善",
      "受到极大影响",
      "差异很大"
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
      "经济增长",
      "个人成长",
      "增长率"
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
      "养成习惯",
      "养成……的习惯",
      "改掉习惯"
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
      "处理问题",
      "应对压力",
      "门把手"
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
      "对……造成伤害",
      "对……有害",
      "没有受到伤害"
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
      "对……有害",
      "有害影响",
      "有害物质"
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
      "收获季节",
      "收割庄稼",
      "大丰收"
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
      "前往；朝……去",
      "校长；班主任",
      "团队负责人"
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
      "身体健康",
      "医疗保健",
      "心理健康"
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
      "健康饮食",
      "保持健康",
      "健康的生活方式"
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
      "加热；升温",
      "在……最热烈的时候/在……过程中",
      "热能"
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
      "雨下得很大",
      "严重依赖……",
      "呼吸急促"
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
      "在……高度",
      "身高；高度",
      "达到……高度"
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
      "对……有帮助",
      "有用的建议",
      "觉得某事有帮助"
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
      "犹豫做某事",
      "毫不犹豫",
      "对……犹豫不决"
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
      "躲避；隐瞒",
      "把某物藏起来",
      "隐瞒真相"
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
      "非常有效",
      "很可能",
      "高度评价"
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
      "历史事件",
      "历史研究",
      "历史记录"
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
      "创造历史",
      "悠久的历史",
      "……的历史"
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
      "对某人诚实",
      "说实话",
      "无心之失"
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
      "为了纪念……",
      "有幸做某事",
      "履行诺言"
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
      "对……抱有希望",
      "有希望的迹象",
      "仍然抱有希望"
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
      "实现目标",
      "客观证据"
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
      "仔细观察",
      "遵守规则"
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
      "获得许可",
      "获取信息"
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
      "显然……",
      "明显的原因"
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
      "在这次场合",
      "特殊场合"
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
      "占据空间",
      "忙于……"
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
      "某人突然想到",
      "频繁发生"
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
      "官方网站",
      "官方公告"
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
      "操作机器",
      "给病人做手术"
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
      "运转中；实施中",
      "实施手术；开展行动"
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
      "做某事的机会",
      "抓住机会"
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
      "反对一项计划",
      "反对……"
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
      "相反的方向",
      "……的反面",
      "在车站对面"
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
      "普通人",
      "平凡的生活"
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
      "组织一场活动",
      "整理信息"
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
      "国际组织",
      "非营利组织"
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
      "……的起源",
      "原产国；来源国"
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
      "原创想法",
      "原始版本"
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
      "或其他情况",
      "除非另有说明"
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
      "可能的结果",
      "学习成果"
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
      "概述一项计划",
      "文章提纲"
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
      "克服困难",
      "战胜恐惧"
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
      "忽视一个错误",
      "俯瞰大海"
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
      "欠某人钱",
      "把……归功于",
      "由于；因为"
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
      "独自；靠自己",
      "属于某人自己的",
      "拥有一栋房子"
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
      "按照自己的节奏",
      "跟上……的步伐"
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
      "一揽子交易；套餐",
      "包装产品"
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
      "参与；参加",
      "积极参与"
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
      "尤其；特别",
      "对……讲究；挑剔"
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
      "阅读文章；选文",
      "一段时间的流逝"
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
      "航空旅客",
      "客运列车"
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
      "有耐心",
      "失去耐心",
      "耐心地"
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
      "对……有耐心",
      "病人护理"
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
      "遵循一种模式",
      "行为模式"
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
      "执行任务",
      "表现良好",
      "进行实验"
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
      "进行表演",
      "工作表现"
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
      "一段时间",
      "在此期间"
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
      "长期工作；固定工作",
      "永久性的改变"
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
      "允许某人做某事",
      "如果天气允许"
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
      "请求许可",
      "经允许"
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
      "说服某人做某事",
      "劝说某人做某事"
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
      "自然现象",
      "社会现象"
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
      "身体健康",
      "体育活动；身体活动"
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
      "学习物理",
      "物理实验"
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
      "通俗易懂的语言",
      "便服；便装"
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
      "计划做某事",
      "制订计划"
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
      "宜人的天气",
      "愉快的经历"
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
      "对……感到满意",
      "很高兴做某事"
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
      "大量的；充足的",
      "有很多事可做"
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
      "政府政策",
      "隐私政策"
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
      "政治制度",
      "政治辩论"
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
      "地方政治家",
      "当选的政治家"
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
      "国际政治",
      "地方政治"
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
      "受……欢迎",
      "在……中流行"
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
      "世界人口",
      "人口增长"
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
      "积极的态度",
      "积极影响"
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
      "拥有一项技能",
      "拥有；持有"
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
      "个人财物",
      "取得对……的占有"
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
      "潜在风险",
      "发挥某人的潜力"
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
      "实用建议",
      "实践技能"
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
      "实际上；在实践中",
      "练习做某事",
      "付诸实践"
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
      "精确测量",
      "确切地说"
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
      "预测未来",
      "预测……"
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
      "作出预测",
      "天气预报"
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
      "比起B更喜欢A",
      "比起做B更喜欢做A"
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
      "偏爱……",
      "优先于……"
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
      "为……做准备",
      "准备做某事",
      "使某人为……做好准备"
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
      "为……做准备",
      "做好准备"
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
      "保护自然",
      "保存食物"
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
      "公司总裁",
      "学生会主席"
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
      "在压力之下",
      "血压",
      "给……施加压力"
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
      "阻止某人做某事",
      "预防事故"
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
      "以前的经验",
      "前一天"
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
      "小学；小学教育",
      "第一手资料；原始资料",
      "主要目的"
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
      "基本原则",
      "原则上；理论上",
      "按照原则"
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
      "主要原因",
      "中小学校长"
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
      "在……过程中",
      "处理信息"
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
      "生产商品",
      "提供证据",
      "新鲜农产品"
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
      "消费品",
      "产品设计"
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
      "大规模生产",
      "生产线"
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
      "高效的一天",
      "富有成效的讨论"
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
      "专业技能",
      "职业发展"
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
      "选择一种职业",
      "医疗行业"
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
      "获利；盈利",
      "从……中获益"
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
      "进行中"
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
      "促进理解",
      "推销产品"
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
      "职位晋升",
      "促销活动"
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
      "促使某人做某事",
      "迅速的回应"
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
      "读出一个单词；发音",
      "发音正确"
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
      "正确发音",
      "改善发音"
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
      "……的证据",
      "提供证据"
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
      "正确的方法",
      "正确使用"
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
      "正常工作；运转良好",
      "训练有素的"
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
      "私人财产",
      "化学性质"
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
      "与……成比例",
      "……中的很大一部分"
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
      "提出一项计划",
      "提议做某事",
      "建议……"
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
      "提出建议",
      "接受提议"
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
      "未来前景",
      "就业前景"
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
      "保护某人免受……",
      "保护环境"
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
      "环境保护",
      "数据保护"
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
      "证明……",
      "结果证明是……"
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
      "为某人提供某物"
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
      "学术出版物",
      "出版日期"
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
      "出版一本书",
      "发表一篇文章"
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
      "图书出版商",
      "学术出版机构"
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
      "买一张票",
      "进行购买"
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
      "为了……的目的",
      "故意；有意地"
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
      "追求一个目标",
      "追求一份事业"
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
      "追求；寻求",
      "学术研究；学术追求"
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
      "处于危险之中",
      "脱离危险",
      "对……构成危险"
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
      "危险的道路",
      "做某事很危险"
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
      "收集数据",
      "分析数据",
      "数据显示……"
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
      "就……展开辩论",
      "激烈的辩论",
      "讨论是否……"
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
      "在过去十年里",
      "十年前"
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
      "决定做某事",
      "决定；选定",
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
      "宣布……",
      "向……宣战",
      "申报利益关系"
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
      "减少了……",
      "减少到……",
      "……的减少"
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
      "渴望做某事",
      "渴望得到……",
      "求知欲强的学习者"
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
      "挣钱",
      "谋生",
      "赢得尊重"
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
      "强烈地震",
      "地震造成的破坏",
      "地震带"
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
      "轻而易举地",
      "缓解疼痛",
      "使某人放松"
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
      "经济增长",
      "经济发展",
      "经济政策"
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
      "全球经济",
      "市场经济",
      "提振经济"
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
      "有效的方法",
      "在……方面有效",
      "采取有效行动"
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
      "老年人",
      "照顾老年人",
      "一位年长的邻居"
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
  },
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
    "word": "quality",
    "phonetic": "/ˈkwɒləti/",
    "pos": "n.",
    "meaning": "质量；品质；特征",
    "forms": "qualitative adj. 定性的；qualify v. 使合格；qualified adj. 合格的",
    "family": [
      "qualitative adj. 定性的",
      "qualify v. 使合格",
      "qualified adj. 合格的"
    ],
    "collocations": [
      "high quality",
      "quality of life",
      "quality control"
    ],
    "collocationTranslations": [
      "高质量",
      "生活质量",
      "质量控制"
    ],
    "example": "The product is of high quality.",
    "translation": "这件产品质量很高。",
    "note": "quality可指产品品质，也可指人的特质；of high quality表示高质量的。"
  },
  {
    "word": "quantity",
    "phonetic": "/ˈkwɒntəti/",
    "pos": "n.",
    "meaning": "数量；大量",
    "forms": "quantitative adj. 定量的；quantify v. 量化；quantification n. 量化",
    "family": [
      "quantitative adj. 定量的",
      "quantify v. 量化",
      "quantification n. 量化"
    ],
    "collocations": [
      "a large quantity of",
      "quantity and quality",
      "in large quantities"
    ],
    "collocationTranslations": [
      "大量的",
      "数量与质量",
      "大量地"
    ],
    "example": "A large quantity of water is needed.",
    "translation": "需要大量的水。",
    "note": "quantity强调数量；a quantity of后可接可数或不可数名词。"
  },
  {
    "word": "quarter",
    "phonetic": "/ˈkwɔːtə(r)/",
    "pos": "n./v.",
    "meaning": "四分之一；季度；一刻钟；四分之一的部分",
    "forms": "quarterly adj./adv. 每季度的；quarterback n. 四分卫",
    "family": [
      "quarterly adj./adv. 每季度的",
      "quarterback n. 四分卫"
    ],
    "collocations": [
      "a quarter of",
      "the first quarter",
      "quarter past five"
    ],
    "collocationTranslations": [
      "四分之一",
      "第一季度",
      "五点一刻"
    ],
    "example": "A quarter of the students walk to school.",
    "translation": "四分之一的学生步行上学。",
    "note": "a quarter of表示四分之一；quarter past five表示五点十五分。"
  },
  {
    "word": "question",
    "phonetic": "/ˈkwestʃən/",
    "pos": "n./v.",
    "meaning": "问题；疑问；提问；质疑",
    "forms": "questioning n. 询问；questionnaire n. 问卷；questionable adj. 可疑的",
    "family": [
      "questioning n. 询问",
      "questionnaire n. 问卷",
      "questionable adj. 可疑的"
    ],
    "collocations": [
      "ask a question",
      "question whether",
      "out of the question"
    ],
    "collocationTranslations": [
      "提问",
      "怀疑是否……",
      "不可能；不予考虑"
    ],
    "example": "May I ask you a question?",
    "translation": "我可以问你一个问题吗？",
    "note": "question既可作名词也可作动词；out of the question表示不可能。"
  },
  {
    "word": "quick",
    "phonetic": "/kwɪk/",
    "pos": "adj./adv.",
    "meaning": "快的；迅速的；敏捷的",
    "forms": "quickly adv. 迅速地；quickness n. 迅速；quicken v. 加快",
    "family": [
      "quickly adv. 迅速地",
      "quickness n. 迅速",
      "quicken v. 加快"
    ],
    "collocations": [
      "a quick look",
      "quick response",
      "as quick as possible"
    ],
    "collocationTranslations": [
      "快速看一眼",
      "迅速回应",
      "尽可能快"
    ],
    "example": "Thank you for your quick response.",
    "translation": "感谢你迅速回复。",
    "note": "quick强调速度快；quickly是副词，修饰动词。"
  },
  {
    "word": "quiet",
    "phonetic": "/ˈkwaɪət/",
    "pos": "adj./n./v.",
    "meaning": "安静的；平静的；安静；使安静",
    "forms": "quietly adv. 安静地；quietness n. 安静；quieten v. 使安静",
    "family": [
      "quietly adv. 安静地",
      "quietness n. 安静",
      "quieten v. 使安静"
    ],
    "collocations": [
      "keep quiet",
      "a quiet place",
      "quiet down"
    ],
    "collocationTranslations": [
      "保持安静",
      "安静的地方",
      "安静下来"
    ],
    "example": "Please keep quiet in the library.",
    "translation": "请在图书馆保持安静。",
    "note": "quiet是形容词，quite是副词“相当”，注意拼写和发音区别。"
  },
  {
    "word": "quit",
    "phonetic": "/kwɪt/",
    "pos": "v.",
    "meaning": "停止；离开；辞职",
    "forms": "quits 现在时第三人称；quitting 现在分词；quit过去式/过去分词",
    "family": [
      "quits 现在时第三人称",
      "quitting 现在分词",
      "quit过去式/过去分词"
    ],
    "collocations": [
      "quit doing sth.",
      "quit a job",
      "quit smoking"
    ],
    "collocationTranslations": [
      "停止做某事",
      "辞去工作",
      "戒烟"
    ],
    "example": "He decided to quit smoking.",
    "translation": "他决定戒烟。",
    "note": "quit后接动名词；过去式和过去分词通常仍写quit。"
  },
  {
    "word": "quite",
    "phonetic": "/kwaɪt/",
    "pos": "adv.",
    "meaning": "相当；很；完全",
    "forms": "quite a few 相当多；quite a lot 相当多；quite right 完全正确",
    "family": [
      "quite a few 相当多",
      "quite a lot 相当多",
      "quite right 完全正确"
    ],
    "collocations": [
      "quite different",
      "quite a few",
      "not quite"
    ],
    "collocationTranslations": [
      "相当不同",
      "相当多",
      "不完全；还不够"
    ],
    "example": "The two answers are quite different.",
    "translation": "这两个答案相当不同。",
    "note": "quite可修饰形容词或副词；not quite表示不完全。"
  },
  {
    "word": "quote",
    "phonetic": "/kwəʊt/",
    "pos": "v./n.",
    "meaning": "引用；报价；引文；报价单",
    "forms": "quotation n. 引文；quoted adj. 引用的；quotable adj. 值得引用的",
    "family": [
      "quotation n. 引文",
      "quoted adj. 引用的",
      "quotable adj. 值得引用的"
    ],
    "collocations": [
      "quote a source",
      "quote a price",
      "a direct quote"
    ],
    "collocationTranslations": [
      "引用来源",
      "报出价格",
      "直接引语"
    ],
    "example": "Always quote your sources in an essay.",
    "translation": "写论文时一定要注明引用来源。",
    "note": "quote作动词表示引用或报价；quotation是名词“引文”。"
  },
  {
    "word": "race",
    "phonetic": "/reɪs/",
    "pos": "n./v.",
    "meaning": "比赛；种族；赛跑；疾驰",
    "forms": "racer n. 赛车手；racing n. 赛跑；racial adj. 种族的",
    "family": [
      "racer n. 赛车手",
      "racing n. 赛跑",
      "racial adj. 种族的"
    ],
    "collocations": [
      "a running race",
      "race against time",
      "win a race"
    ],
    "collocationTranslations": [
      "赛跑",
      "争分夺秒",
      "赢得比赛"
    ],
    "example": "We are racing against time to finish the work.",
    "translation": "我们正在争分夺秒地完成工作。",
    "note": "race against time表示争分夺秒；race也可指种族。"
  },
  {
    "word": "raise",
    "phonetic": "/reɪz/",
    "pos": "v./n.",
    "meaning": "举起；提高；筹集；养育；加薪",
    "forms": "raised adj. 提高的；raising n. 提高；raiseable adj. 可举起的",
    "family": [
      "raised adj. 提高的",
      "raising n. 提高",
      "raiseable adj. 可举起的"
    ],
    "collocations": [
      "raise money",
      "raise a question",
      "raise children"
    ],
    "collocationTranslations": [
      "筹钱",
      "提出问题",
      "养育孩子"
    ],
    "example": "The students raised money for the village school.",
    "translation": "学生们为村里的学校筹集了资金。",
    "note": "raise是及物动词，后面直接接宾语；rise是不及物动词。"
  },
  {
    "word": "range",
    "phonetic": "/reɪndʒ/",
    "pos": "n./v.",
    "meaning": "范围；山脉；一系列；排列；变化",
    "forms": "ranging adj. 变化的；ranger n. 护林员；range from...to... 从……到……变化",
    "family": [
      "ranging adj. 变化的",
      "ranger n. 护林员",
      "range from...to... 从……到……变化"
    ],
    "collocations": [
      "a wide range of",
      "range from A to B",
      "within range"
    ],
    "collocationTranslations": [
      "各种各样的；广泛的",
      "范围从A到B",
      "在范围之内"
    ],
    "example": "The shop offers a wide range of products.",
    "translation": "这家商店提供各种各样的产品。",
    "note": "a wide range of表示广泛的种类；range from A to B表示范围从A到B。"
  },
  {
    "word": "rapid",
    "phonetic": "/ˈræpɪd/",
    "pos": "adj.",
    "meaning": "迅速的；快速的",
    "forms": "rapidly adv. 迅速地；rapidity n. 迅速；rapid-fire adj. 连珠炮似的",
    "family": [
      "rapidly adv. 迅速地",
      "rapidity n. 迅速",
      "rapid-fire adj. 连珠炮似的"
    ],
    "collocations": [
      "rapid growth",
      "rapid change",
      "at a rapid pace"
    ],
    "collocationTranslations": [
      "快速增长",
      "迅速变化",
      "以很快的速度"
    ],
    "example": "The city has experienced rapid growth.",
    "translation": "这座城市经历了快速发展。",
    "note": "rapid常用于描述变化、增长或发展速度。"
  },
  {
    "word": "rare",
    "phonetic": "/reə(r)/",
    "pos": "adj.",
    "meaning": "稀少的；罕见的；珍贵的",
    "forms": "rarely adv. 很少；rarity n. 稀有；rarely-seen adj. 罕见的",
    "family": [
      "rarely adv. 很少",
      "rarity n. 稀有",
      "rarely-seen adj. 罕见的"
    ],
    "collocations": [
      "a rare species",
      "rarely seen",
      "rare opportunity"
    ],
    "collocationTranslations": [
      "稀有物种",
      "很少见到",
      "难得的机会"
    ],
    "example": "This bird is a rare species.",
    "translation": "这种鸟是一种稀有物种。",
    "note": "rarely是频度副词，表示很少，常位于实义动词之前。"
  },
  {
    "word": "rather",
    "phonetic": "/ˈrɑːðə(r)/",
    "pos": "adv.",
    "meaning": "相当；宁愿；而不是",
    "forms": "rather than 而不是；would rather 宁愿；rather adv. 相当",
    "family": [
      "rather than 而不是",
      "would rather 宁愿",
      "rather adv. 相当"
    ],
    "collocations": [
      "rather than",
      "would rather do",
      "rather difficult"
    ],
    "collocationTranslations": [
      "而不是",
      "宁愿做某事",
      "相当困难"
    ],
    "example": "I would rather stay at home tonight.",
    "translation": "今晚我宁愿待在家里。",
    "note": "would rather do than do表示宁愿做……而不愿做……。"
  },
  {
    "word": "reach",
    "phonetic": "/riːtʃ/",
    "pos": "v./n.",
    "meaning": "到达；达到；联系；范围",
    "forms": "reached 过去式/过去分词；reachable adj. 可到达的；reachability n. 可达性",
    "family": [
      "reached 过去式/过去分词",
      "reachable adj. 可到达的",
      "reachability n. 可达性"
    ],
    "collocations": [
      "reach a decision",
      "reach an agreement",
      "reach out to"
    ],
    "collocationTranslations": [
      "作出决定",
      "达成协议",
      "主动联系；伸出援手"
    ],
    "example": "We finally reached an agreement.",
    "translation": "我们终于达成了协议。",
    "note": "reach是及物动词，后面直接接地点，不说reach to a place。"
  },
  {
    "word": "react",
    "phonetic": "/riˈækt/",
    "pos": "v.",
    "meaning": "反应；回应；起化学反应",
    "forms": "reaction n. 反应；reactive adj. 反应性的；reactor n. 反应堆",
    "family": [
      "reaction n. 反应",
      "reactive adj. 反应性的",
      "reactor n. 反应堆"
    ],
    "collocations": [
      "react to sth.",
      "react quickly",
      "reaction to"
    ],
    "collocationTranslations": [
      "对某事作出反应",
      "迅速反应",
      "对……的反应"
    ],
    "example": "How did she react to the news?",
    "translation": "她对这个消息有什么反应？",
    "note": "react to表示对……作出反应；reaction是名词。"
  },
  {
    "word": "realize",
    "phonetic": "/ˈrɪəlaɪz/",
    "pos": "v.",
    "meaning": "意识到；实现；领悟",
    "forms": "realization n. 意识；实现；realizable adj. 可实现的；realized adj. 已实现的",
    "family": [
      "realization n. 意识",
      "实现",
      "realizable adj. 可实现的"
    ],
    "collocations": [
      "realize that",
      "realize a dream",
      "come to realize"
    ],
    "collocationTranslations": [
      "意识到……",
      "实现梦想",
      "逐渐意识到"
    ],
    "example": "I didn't realize that the shop was closed.",
    "translation": "我没意识到商店已经关门了。",
    "note": "realize that后接从句；realize a dream表示实现梦想。"
  },
  {
    "word": "reason",
    "phonetic": "/ˈriːzn/",
    "pos": "n./v.",
    "meaning": "原因；理由；理性；推理",
    "forms": "reasonable adj. 合理的；reasonably adv. 合理地；reasoning n. 推理",
    "family": [
      "reasonable adj. 合理的",
      "reasonably adv. 合理地",
      "reasoning n. 推理"
    ],
    "collocations": [
      "the reason for",
      "for some reason",
      "reason with sb."
    ],
    "collocationTranslations": [
      "……的原因",
      "由于某种原因",
      "与某人讲道理"
    ],
    "example": "There is no reason to worry.",
    "translation": "没有理由担心。",
    "note": "the reason for sth表示某事的原因；reason可作动词表示推理或劝说。"
  },
  {
    "word": "receive",
    "phonetic": "/rɪˈsiːv/",
    "pos": "v.",
    "meaning": "收到；接待；接收；受到",
    "forms": "receiver n. 接收者；receipt n. 收据；reception n. 接待",
    "family": [
      "receiver n. 接收者",
      "receipt n. 收据",
      "reception n. 接待"
    ],
    "collocations": [
      "receive a letter",
      "receive an award",
      "receive treatment"
    ],
    "collocationTranslations": [
      "收到一封信",
      "获得奖项",
      "接受治疗"
    ],
    "example": "She received a letter from her friend.",
    "translation": "她收到了朋友的一封信。",
    "note": "receive强调客观收到；accept强调主观接受。"
  },
  {
    "word": "recent",
    "phonetic": "/ˈriːsnt/",
    "pos": "adj.",
    "meaning": "最近的；近来的",
    "forms": "recently adv. 最近；recency n. 新近；recentness n. 新近性",
    "family": [
      "recently adv. 最近",
      "recency n. 新近",
      "recentness n. 新近性"
    ],
    "collocations": [
      "recent years",
      "recent research",
      "in recent times"
    ],
    "collocationTranslations": [
      "近年来",
      "最新研究",
      "近来；最近"
    ],
    "example": "Recent research supports this idea.",
    "translation": "最新研究支持这一观点。",
    "note": "recent通常修饰名词；recently常与现在完成时连用。"
  },
  {
    "word": "recognize",
    "phonetic": "/ˈrekəɡnaɪz/",
    "pos": "v.",
    "meaning": "认出；承认；认可；意识到",
    "forms": "recognition n. 认出；认可；recognizable adj. 可辨认的；recognized adj. 公认的",
    "family": [
      "recognition n. 认出",
      "认可",
      "recognizable adj. 可辨认的"
    ],
    "collocations": [
      "recognize sb. as",
      "recognize the importance of",
      "be widely recognized"
    ],
    "collocationTranslations": [
      "承认某人是……",
      "认识到……的重要性",
      "得到广泛认可"
    ],
    "example": "She is recognized as an excellent teacher.",
    "translation": "她被公认为一名优秀教师。",
    "note": "recognize可表示认出熟人，也可表示承认事实或认可贡献。"
  },
  {
    "word": "recommend",
    "phonetic": "/ˌrekəˈmend/",
    "pos": "v.",
    "meaning": "推荐；建议；劝告",
    "forms": "recommendation n. 推荐；recommended adj. 推荐的；recommendable adj. 值得推荐的",
    "family": [
      "recommendation n. 推荐",
      "recommended adj. 推荐的",
      "recommendable adj. 值得推荐的"
    ],
    "collocations": [
      "recommend sth. to sb.",
      "recommend doing sth.",
      "highly recommend"
    ],
    "collocationTranslations": [
      "向某人推荐某物",
      "建议做某事",
      "强烈推荐"
    ],
    "example": "I recommend reading this book.",
    "translation": "我建议读一读这本书。",
    "note": "recommend后可接动名词，不说recommend sb. to do sth.；可说recommend that sb. do。"
  },
  {
    "word": "record",
    "phonetic": "/ˈrekɔːd/",
    "pos": "n./v.",
    "meaning": "记录；唱片；纪录；录制",
    "forms": "recording n. 录音；recorder n. 记录器；recorded adj. 录制的",
    "family": [
      "recording n. 录音",
      "recorder n. 记录器",
      "recorded adj. 录制的"
    ],
    "collocations": [
      "keep a record of",
      "break a record",
      "record the results"
    ],
    "collocationTranslations": [
      "记录……",
      "打破纪录",
      "记录结果"
    ],
    "example": "The teacher keeps a record of our progress.",
    "translation": "老师记录我们的学习进度。",
    "note": "record作名词重音在第一音节，作动词重音在第二音节。"
  },
  {
    "word": "reduce",
    "phonetic": "/rɪˈdjuːs/",
    "pos": "v.",
    "meaning": "减少；降低；使沦为",
    "forms": "reduction n. 减少；reduced adj. 减少的；reducible adj. 可减少的",
    "family": [
      "reduction n. 减少",
      "reduced adj. 减少的",
      "reducible adj. 可减少的"
    ],
    "collocations": [
      "reduce costs",
      "reduce the risk of",
      "reduce by 20 percent"
    ],
    "collocationTranslations": [
      "降低成本",
      "降低……的风险",
      "减少百分之二十"
    ],
    "example": "We need to reduce plastic waste.",
    "translation": "我们需要减少塑料垃圾。",
    "note": "reduce by表示减少了多少；reduce to表示减少到多少。"
  },
  {
    "word": "safety",
    "phonetic": "/ˈseɪfti/",
    "pos": "n.",
    "meaning": "安全；安全性；安全措施",
    "forms": "safe adj. 安全的；safely adv. 安全地；safeguard n./v. 保障",
    "family": [
      "safe adj. 安全的",
      "safely adv. 安全地",
      "safeguard n./v. 保障"
    ],
    "collocations": [
      "road safety",
      "safety measures",
      "for safety reasons"
    ],
    "collocationTranslations": [
      "道路安全",
      "安全措施",
      "出于安全原因"
    ],
    "example": "Road safety is everyone's responsibility.",
    "translation": "道路安全是每个人的责任。",
    "note": "safety是名词，safe是形容词；safety measures表示安全措施。"
  },
  {
    "word": "salary",
    "phonetic": "/ˈsæləri/",
    "pos": "n.",
    "meaning": "薪水；薪资",
    "forms": "salaried adj. 领薪水的；salaryman n. 工薪族",
    "family": [
      "salaried adj. 领薪水的",
      "salaryman n. 工薪族"
    ],
    "collocations": [
      "annual salary",
      "earn a salary",
      "salary increase"
    ],
    "collocationTranslations": [
      "年薪",
      "领取薪水",
      "加薪"
    ],
    "example": "She earns a good annual salary.",
    "translation": "她的年薪不错。",
    "note": "salary通常指按月或按年领取的固定薪水；wage常指按小时或周计算的工资。"
  },
  {
    "word": "satisfy",
    "phonetic": "/ˈsætɪsfaɪ/",
    "pos": "v.",
    "meaning": "使满意；满足；符合",
    "forms": "satisfaction n. 满意；satisfactory adj. 令人满意的；satisfied adj. 满意的",
    "family": [
      "satisfaction n. 满意",
      "satisfactory adj. 令人满意的",
      "satisfied adj. 满意的"
    ],
    "collocations": [
      "satisfy a need",
      "be satisfied with",
      "satisfy the requirements"
    ],
    "collocationTranslations": [
      "满足需求",
      "对……感到满意",
      "符合要求"
    ],
    "example": "The result did not satisfy the customers.",
    "translation": "这个结果没有让顾客满意。",
    "note": "satisfy是动词；satisfied描述人的感受，satisfactory描述事物令人满意。"
  },
  {
    "word": "save",
    "phonetic": "/seɪv/",
    "pos": "v./n.",
    "meaning": "拯救；节省；储蓄；保存",
    "forms": "saving n. 储蓄；savings n. 存款；saved adj. 获救的",
    "family": [
      "saving n. 储蓄",
      "savings n. 存款",
      "saved adj. 获救的"
    ],
    "collocations": [
      "save money",
      "save time",
      "save one's life"
    ],
    "collocationTranslations": [
      "存钱",
      "节省时间",
      "挽救某人的生命"
    ],
    "example": "Taking the bus can save time.",
    "translation": "乘公交车可以节省时间。",
    "note": "save可表示节约、储蓄或拯救；save one's life表示救某人的命。"
  },
  {
    "word": "scale",
    "phonetic": "/skeɪl/",
    "pos": "n./v.",
    "meaning": "规模；比例尺；等级；攀登",
    "forms": "scalable adj. 可扩展的；scaling n. 缩放；scale up 扩大规模",
    "family": [
      "scalable adj. 可扩展的",
      "scaling n. 缩放",
      "scale up 扩大规模"
    ],
    "collocations": [
      "on a large scale",
      "scale model",
      "scale up production"
    ],
    "collocationTranslations": [
      "大规模地",
      "比例模型",
      "扩大生产规模"
    ],
    "example": "The project was carried out on a large scale.",
    "translation": "这个项目是大规模开展的。",
    "note": "on a large scale表示大规模地；scale model表示按比例缩小的模型。"
  },
  {
    "word": "scene",
    "phonetic": "/siːn/",
    "pos": "n.",
    "meaning": "场景；现场；景色；场面",
    "forms": "scenic adj. 风景优美的；scenery n. 风景；scene-setting n. 场景设置",
    "family": [
      "scenic adj. 风景优美的",
      "scenery n. 风景",
      "scene-setting n. 场景设置"
    ],
    "collocations": [
      "at the scene",
      "a beautiful scene",
      "scene of the accident"
    ],
    "collocationTranslations": [
      "在现场",
      "美丽的景色",
      "事故现场"
    ],
    "example": "The police arrived at the scene quickly.",
    "translation": "警察迅速赶到了现场。",
    "note": "scene可指具体场景或事件现场；scenery通常指自然风景，不可数。"
  },
  {
    "word": "schedule",
    "phonetic": "/ˈʃedjuːl/",
    "pos": "n./v.",
    "meaning": "日程安排；时间表；安排",
    "forms": "scheduled adj. 预定的；scheduler n. 调度员；scheduling n. 排期",
    "family": [
      "scheduled adj. 预定的",
      "scheduler n. 调度员",
      "scheduling n. 排期"
    ],
    "collocations": [
      "on schedule",
      "ahead of schedule",
      "schedule a meeting"
    ],
    "collocationTranslations": [
      "按计划；准时",
      "提前",
      "安排会议"
    ],
    "example": "The train arrived on schedule.",
    "translation": "火车准时到达。",
    "note": "on schedule表示按计划；ahead of schedule表示提前。"
  },
  {
    "word": "science",
    "phonetic": "/ˈsaɪəns/",
    "pos": "n.",
    "meaning": "科学；理科",
    "forms": "scientist n. 科学家；scientific adj. 科学的；scientifically adv. 科学地",
    "family": [
      "scientist n. 科学家",
      "scientific adj. 科学的",
      "scientifically adv. 科学地"
    ],
    "collocations": [
      "science fiction",
      "modern science",
      "science education"
    ],
    "collocationTranslations": [
      "科幻小说",
      "现代科学",
      "科学教育"
    ],
    "example": "Science helps us understand the world.",
    "translation": "科学帮助我们理解世界。",
    "note": "science通常不可数；science fiction常缩写为sci-fi。"
  },
  {
    "word": "scientific",
    "phonetic": "/ˌsaɪənˈtɪfɪk/",
    "pos": "adj.",
    "meaning": "科学的；系统的",
    "forms": "scientifically adv. 科学地；scientist n. 科学家；science n. 科学",
    "family": [
      "scientifically adv. 科学地",
      "scientist n. 科学家",
      "science n. 科学"
    ],
    "collocations": [
      "scientific research",
      "scientific method",
      "scientific evidence"
    ],
    "collocationTranslations": [
      "科学研究",
      "科学方法",
      "科学证据"
    ],
    "example": "The claim needs scientific evidence.",
    "translation": "这一说法需要科学证据。",
    "note": "scientific作形容词；scientifically作副词，修饰动词或形容词。"
  },
  {
    "word": "score",
    "phonetic": "/skɔː(r)/",
    "pos": "n./v.",
    "meaning": "分数；得分；比分；刻划",
    "forms": "scorer n. 得分者；scoring n. 得分；scoreless adj. 零分的",
    "family": [
      "scorer n. 得分者",
      "scoring n. 得分",
      "scoreless adj. 零分的"
    ],
    "collocations": [
      "get a high score",
      "score a goal",
      "keep score"
    ],
    "collocationTranslations": [
      "取得高分",
      "进球得分",
      "记分"
    ],
    "example": "Our team scored two goals.",
    "translation": "我们队进了两个球。",
    "note": "score作动词表示得分；score a goal表示进球。"
  },
  {
    "word": "search",
    "phonetic": "/sɜːtʃ/",
    "pos": "v./n.",
    "meaning": "搜索；搜查；寻找",
    "forms": "research n./v. 研究；researcher n. 研究人员；searchable adj. 可检索的",
    "family": [
      "research n./v. 研究",
      "researcher n. 研究人员",
      "searchable adj. 可检索的"
    ],
    "collocations": [
      "search for",
      "search a place",
      "in search of"
    ],
    "collocationTranslations": [
      "寻找",
      "搜查某个地方",
      "寻找；寻求"
    ],
    "example": "They searched for the missing child.",
    "translation": "他们寻找失踪的孩子。",
    "note": "search for强调寻找目标；search a place表示搜查某地。"
  },
  {
    "word": "season",
    "phonetic": "/ˈsiːzn/",
    "pos": "n./v.",
    "meaning": "季节；时期；给……调味",
    "forms": "seasonal adj. 季节性的；seasoning n. 调味料；seasoned adj. 经验丰富的",
    "family": [
      "seasonal adj. 季节性的",
      "seasoning n. 调味料",
      "seasoned adj. 经验丰富的"
    ],
    "collocations": [
      "rainy season",
      "holiday season",
      "in season"
    ],
    "collocationTranslations": [
      "雨季",
      "假日季",
      "当季；应季"
    ],
    "example": "Many birds migrate during the winter season.",
    "translation": "许多鸟在冬季迁徙。",
    "note": "season可指一年四季之一，也可指特定活动时期。"
  },
  {
    "word": "secure",
    "phonetic": "/sɪˈkjʊə(r)/",
    "pos": "adj./v.",
    "meaning": "安全的；稳固的；获得；保护",
    "forms": "security n. 安全；securely adv. 安全地；insecure adj. 不安全的",
    "family": [
      "security n. 安全",
      "securely adv. 安全地",
      "insecure adj. 不安全的"
    ],
    "collocations": [
      "secure a job",
      "secure the building",
      "a secure connection"
    ],
    "collocationTranslations": [
      "获得一份工作",
      "确保建筑物安全",
      "安全连接"
    ],
    "example": "We need to secure the doors before leaving.",
    "translation": "离开前我们需要锁好门。",
    "note": "secure作动词可表示获得或使安全；security是名词“安全”。"
  },
  {
    "word": "security",
    "phonetic": "/sɪˈkjʊərəti/",
    "pos": "n.",
    "meaning": "安全；保障；安保；证券",
    "forms": "secure adj./v. 安全的；security guard n. 保安；insecurity n. 不安全",
    "family": [
      "secure adj./v. 安全的",
      "security guard n. 保安",
      "insecurity n. 不安全"
    ],
    "collocations": [
      "national security",
      "security check",
      "financial security"
    ],
    "collocationTranslations": [
      "国家安全",
      "安全检查",
      "经济保障"
    ],
    "example": "Security checks are required at the entrance.",
    "translation": "入口处需要进行安全检查。",
    "note": "security可指安全状态、安保措施或经济保障。"
  },
  {
    "word": "seek",
    "phonetic": "/siːk/",
    "pos": "v.",
    "meaning": "寻找；寻求；试图",
    "forms": "sought 过去式/过去分词；seeker n. 寻求者；sought-after adj. 受欢迎的",
    "family": [
      "sought 过去式/过去分词",
      "seeker n. 寻求者",
      "sought-after adj. 受欢迎的"
    ],
    "collocations": [
      "seek advice",
      "seek help",
      "seek to do"
    ],
    "collocationTranslations": [
      "征求建议",
      "寻求帮助",
      "试图做某事"
    ],
    "example": "You should seek advice from a teacher.",
    "translation": "你应该向老师征求建议。",
    "note": "seek较正式，常用于seek help/advice；过去式和过去分词为sought。"
  },
  {
    "word": "select",
    "phonetic": "/sɪˈlekt/",
    "pos": "v./adj.",
    "meaning": "选择；挑选；精选的",
    "forms": "selection n. 选择；selective adj. 有选择性的；selectively adv. 有选择地",
    "family": [
      "selection n. 选择",
      "selective adj. 有选择性的",
      "selectively adv. 有选择地"
    ],
    "collocations": [
      "select a candidate",
      "carefully selected",
      "select from"
    ],
    "collocationTranslations": [
      "挑选一名候选人",
      "精心挑选的",
      "从……中选择"
    ],
    "example": "Please select one answer.",
    "translation": "请选择一个答案。",
    "note": "select较正式，强调经过考虑的挑选；selection是名词。"
  },
  {
    "word": "serious",
    "phonetic": "/ˈsɪəriəs/",
    "pos": "adj.",
    "meaning": "严肃的；严重的；认真的",
    "forms": "seriously adv. 严肃地；seriousness n. 严重性；认真",
    "family": [
      "seriously adv. 严肃地",
      "seriousness n. 严重性",
      "认真"
    ],
    "collocations": [
      "a serious problem",
      "take sth. seriously",
      "serious about"
    ],
    "collocationTranslations": [
      "严重的问题",
      "认真对待某事",
      "对……认真"
    ],
    "example": "We should take environmental problems seriously.",
    "translation": "我们应该认真对待环境问题。",
    "note": "take sth. seriously表示认真对待某事；serious about表示对某事认真。"
  },
  {
    "word": "serve",
    "phonetic": "/sɜːv/",
    "pos": "v.",
    "meaning": "服务；服役；供应；担任",
    "forms": "service n. 服务；servant n. 仆人；server n. 服务员/服务器；serving n. 一份",
    "family": [
      "service n. 服务",
      "servant n. 仆人",
      "server n. 服务员/服务器"
    ],
    "collocations": [
      "serve the public",
      "serve as",
      "serve a meal"
    ],
    "collocationTranslations": [
      "为公众服务",
      "担任；充当",
      "供应饭菜"
    ],
    "example": "The building serves as a library.",
    "translation": "这栋楼用作图书馆。",
    "note": "serve as表示担任或充当；serve sb.表示为某人服务。"
  },
  {
    "word": "service",
    "phonetic": "/ˈsɜːvɪs/",
    "pos": "n./v.",
    "meaning": "服务；公共事业；维修；服役",
    "forms": "serve v. 服务；servant n. 仆人；serviceable adj. 耐用的",
    "family": [
      "serve v. 服务",
      "servant n. 仆人",
      "serviceable adj. 耐用的"
    ],
    "collocations": [
      "customer service",
      "public service",
      "out of service"
    ],
    "collocationTranslations": [
      "客户服务",
      "公共服务",
      "停止服务；不能使用"
    ],
    "example": "Good customer service is important.",
    "translation": "良好的客户服务很重要。",
    "note": "service可指服务或公共事业；out of service表示暂停使用。"
  },
  {
    "word": "set",
    "phonetic": "/set/",
    "pos": "v./n.",
    "meaning": "放置；设定；一套；集合",
    "forms": "setting n. 环境；设置；settable adj. 可设置的；set-up n. 组织；安排",
    "family": [
      "setting n. 环境",
      "设置",
      "settable adj. 可设置的"
    ],
    "collocations": [
      "set a goal",
      "set an example",
      "set off"
    ],
    "collocationTranslations": [
      "设定目标",
      "树立榜样",
      "出发；引爆"
    ],
    "example": "She set a good example for the team.",
    "translation": "她为团队树立了好榜样。",
    "note": "set的过去式和过去分词均为set；set off可表示出发或引爆。"
  },
  {
    "word": "settle",
    "phonetic": "/ˈsetl/",
    "pos": "v.",
    "meaning": "解决；定居；安顿；结账",
    "forms": "settlement n. 定居点；解决；settler n. 定居者；settled adj. 稳定的",
    "family": [
      "settlement n. 定居点",
      "解决",
      "settler n. 定居者"
    ],
    "collocations": [
      "settle a problem",
      "settle down",
      "settle in"
    ],
    "collocationTranslations": [
      "解决问题",
      "安定下来",
      "适应新环境；安顿下来"
    ],
    "example": "They decided to settle in the countryside.",
    "translation": "他们决定在乡下定居。",
    "note": "settle down表示安定下来；settle in表示适应新环境。"
  },
  {
    "word": "several",
    "phonetic": "/ˈsevrəl/",
    "pos": "det./pron.",
    "meaning": "几个；数个；各自的",
    "forms": "severally adv. 分别地；severalty n. 分别所有",
    "family": [
      "severally adv. 分别地",
      "severalty n. 分别所有"
    ],
    "collocations": [
      "several times",
      "several reasons",
      "several of"
    ],
    "collocationTranslations": [
      "好几次",
      "几个原因",
      "……中的几个"
    ],
    "example": "I have visited the city several times.",
    "translation": "我去过这座城市好几次。",
    "note": "several修饰可数名词复数，表示数量不多的几个。"
  },
  {
    "word": "share",
    "phonetic": "/ʃeə(r)/",
    "pos": "v./n.",
    "meaning": "分享；分担；股份；份额",
    "forms": "shared adj. 共享的；sharing n. 分享；shareholder n. 股东",
    "family": [
      "shared adj. 共享的",
      "sharing n. 分享",
      "shareholder n. 股东"
    ],
    "collocations": [
      "share sth. with sb.",
      "share an opinion",
      "a fair share"
    ],
    "collocationTranslations": [
      "与某人分享某物",
      "持有相同观点",
      "公平的一份"
    ],
    "example": "Please share your ideas with the group.",
    "translation": "请与小组分享你的想法。",
    "note": "share sth. with sb.表示与某人分享某物；share也可指股份。"
  },
  {
    "word": "significant",
    "phonetic": "/sɪɡˈnɪfɪkənt/",
    "pos": "adj.",
    "meaning": "重要的；显著的；有意义的",
    "forms": "significance n. 重要性；significantly adv. 显著地；signify v. 表示",
    "family": [
      "significance n. 重要性",
      "significantly adv. 显著地",
      "signify v. 表示"
    ],
    "collocations": [
      "a significant change",
      "significant difference",
      "be significant to"
    ],
    "collocationTranslations": [
      "显著变化",
      "显著差异",
      "对……有重要意义"
    ],
    "example": "There has been a significant improvement.",
    "translation": "已经有了显著的改善。",
    "note": "significant强调重要或显著；significance是名词“重要性”。"
  },
  {
    "word": "similar",
    "phonetic": "/ˈsɪmələ(r)/",
    "pos": "adj.",
    "meaning": "相似的；类似的",
    "forms": "similarity n. 相似性；similarly adv. 同样地；dissimilar adj. 不同的",
    "family": [
      "similarity n. 相似性",
      "similarly adv. 同样地",
      "dissimilar adj. 不同的"
    ],
    "collocations": [
      "be similar to",
      "similar in size",
      "a similar situation"
    ],
    "collocationTranslations": [
      "与……相似",
      "大小相似",
      "类似的情况"
    ],
    "example": "My answer is similar to yours.",
    "translation": "我的答案和你的相似。",
    "note": "similar to表示与……相似；similarity表示相似之处。"
  },
  {
    "word": "task",
    "phonetic": "/tɑːsk/",
    "pos": "n./v.",
    "meaning": "任务；工作；交给任务",
    "forms": "task-based adj. 任务型的；tasking n. 任务分配",
    "family": [
      "task-based adj. 任务型的",
      "tasking n. 任务分配"
    ],
    "collocations": [
      "complete a task",
      "a difficult task",
      "task sb. with"
    ],
    "collocationTranslations": [
      "完成任务",
      "艰巨的任务",
      "委派某人做……"
    ],
    "example": "We must complete the task before Friday.",
    "translation": "我们必须在星期五前完成任务。",
    "note": "task作名词表示任务；task sb. with sth.表示给某人分配某项任务。"
  },
  {
    "word": "taste",
    "phonetic": "/teɪst/",
    "pos": "n./v.",
    "meaning": "味道；品尝；品味；尝起来",
    "forms": "tasty adj. 美味的；tasteful adj. 有品位的；tasteless adj. 无味的/不得体的",
    "family": [
      "tasty adj. 美味的",
      "tasteful adj. 有品位的",
      "tasteless adj. 无味的/不得体的"
    ],
    "collocations": [
      "taste good",
      "have a taste for",
      "a taste of"
    ],
    "collocationTranslations": [
      "尝起来很好",
      "喜欢；对……有兴趣",
      "尝一尝；体验一下"
    ],
    "example": "The soup tastes delicious.",
    "translation": "这汤尝起来很美味。",
    "note": "taste作系动词时后接形容词；taste good表示尝起来味道好。"
  },
  {
    "word": "teach",
    "phonetic": "/tiːtʃ/",
    "pos": "v.",
    "meaning": "教；讲授；教导",
    "forms": "teacher n. 教师；teaching n. 教学；taught 过去式/过去分词",
    "family": [
      "teacher n. 教师",
      "teaching n. 教学",
      "taught 过去式/过去分词"
    ],
    "collocations": [
      "teach sb. to do",
      "teach English",
      "teach a lesson"
    ],
    "collocationTranslations": [
      "教某人做某事",
      "教英语",
      "给某人一个教训；上课"
    ],
    "example": "My father taught me to ride a bike.",
    "translation": "我父亲教我骑自行车。",
    "note": "teach sb. to do表示教某人做某事；过去式和过去分词均为taught。"
  },
  {
    "word": "technology",
    "phonetic": "/tekˈnɒlədʒi/",
    "pos": "n.",
    "meaning": "技术；科技；工艺",
    "forms": "technological adj. 技术的；technologically adv. 技术上；technologist n. 技术专家",
    "family": [
      "technological adj. 技术的",
      "technologically adv. 技术上",
      "technologist n. 技术专家"
    ],
    "collocations": [
      "modern technology",
      "information technology",
      "technological progress"
    ],
    "collocationTranslations": [
      "现代科技",
      "信息技术",
      "技术进步"
    ],
    "example": "Technology has changed the way we communicate.",
    "translation": "科技改变了我们的交流方式。",
    "note": "technology通常不可数；information technology常缩写为IT。"
  },
  {
    "word": "temporary",
    "phonetic": "/ˈtemprəri/",
    "pos": "adj.",
    "meaning": "暂时的；临时的",
    "forms": "temporarily adv. 暂时地；temporary worker n. 临时工；temporariness n. 暂时性",
    "family": [
      "temporarily adv. 暂时地",
      "temporary worker n. 临时工",
      "temporariness n. 暂时性"
    ],
    "collocations": [
      "temporary job",
      "temporary solution",
      "temporarily closed"
    ],
    "collocationTranslations": [
      "临时工作",
      "临时解决办法",
      "暂时关闭"
    ],
    "example": "This is only a temporary solution.",
    "translation": "这只是一个临时解决办法。",
    "note": "temporary与permanent相对，表示暂时的而非永久的。"
  },
  {
    "word": "tend",
    "phonetic": "/tend/",
    "pos": "v.",
    "meaning": "往往会；倾向于；照料",
    "forms": "tendency n. 趋势；tendentious adj. 有倾向性的；tending n. 照料",
    "family": [
      "tendency n. 趋势",
      "tendentious adj. 有倾向性的",
      "tending n. 照料"
    ],
    "collocations": [
      "tend to do",
      "have a tendency to",
      "tend a garden"
    ],
    "collocationTranslations": [
      "往往会做某事",
      "有……的倾向",
      "照料花园"
    ],
    "example": "People tend to learn from mistakes.",
    "translation": "人们往往会从错误中学习。",
    "note": "tend to do表示往往会或倾向于做某事；tendency是名词。"
  },
  {
    "word": "term",
    "phonetic": "/tɜːm/",
    "pos": "n./v.",
    "meaning": "术语；学期；期限；把……称为",
    "forms": "terminal adj./n. 末端的；终点；terminology n. 术语；termly adv. 每学期",
    "family": [
      "terminal adj./n. 末端的",
      "终点",
      "terminology n. 术语"
    ],
    "collocations": [
      "in terms of",
      "school term",
      "long-term plan"
    ],
    "collocationTranslations": [
      "就……而言；从……角度",
      "学期",
      "长期计划"
    ],
    "example": "The school term begins in September.",
    "translation": "学校学期在九月开始。",
    "note": "in terms of表示就……而言；term也可指专业术语或合同期限。"
  },
  {
    "word": "theory",
    "phonetic": "/ˈθɪəri/",
    "pos": "n.",
    "meaning": "理论；学说；推测",
    "forms": "theoretical adj. 理论的；theoretically adv. 理论上；theorist n. 理论家",
    "family": [
      "theoretical adj. 理论的",
      "theoretically adv. 理论上",
      "theorist n. 理论家"
    ],
    "collocations": [
      "in theory",
      "theory and practice",
      "scientific theory"
    ],
    "collocationTranslations": [
      "理论上",
      "理论与实践",
      "科学理论"
    ],
    "example": "In theory, the plan should work.",
    "translation": "理论上，这个计划应该可行。",
    "note": "theory与practice相对；in theory表示理论上。"
  },
  {
    "word": "therefore",
    "phonetic": "/ˈðeəfɔː(r)/",
    "pos": "adv.",
    "meaning": "因此；所以",
    "forms": "therefore adv. 因此；thereby adv. 从而；therein adv. 在其中",
    "family": [
      "therefore adv. 因此",
      "thereby adv. 从而",
      "therein adv. 在其中"
    ],
    "collocations": [
      "and therefore",
      "therefore, ...",
      "therefore necessary"
    ],
    "collocationTranslations": [
      "并且因此",
      "因此……",
      "因此有必要"
    ],
    "example": "It was raining; therefore, we stayed inside.",
    "translation": "当时正在下雨，因此我们待在室内。",
    "note": "therefore是连接副词，连接两个独立分句时注意标点。"
  },
  {
    "word": "though",
    "phonetic": "/ðəʊ/",
    "pos": "conj./adv.",
    "meaning": "虽然；尽管；不过",
    "forms": "although conj. 虽然；even though 即使；though adv. 不过",
    "family": [
      "although conj. 虽然",
      "even though 即使",
      "though adv. 不过"
    ],
    "collocations": [
      "even though",
      "as though",
      "though it is difficult"
    ],
    "collocationTranslations": [
      "即使；尽管",
      "仿佛；好像",
      "虽然这很困难"
    ],
    "example": "Though it was late, they continued working.",
    "translation": "虽然很晚了，他们仍继续工作。",
    "note": "though可作连词或副词；even though语气比though更强。"
  },
  {
    "word": "threaten",
    "phonetic": "/ˈθretn/",
    "pos": "v.",
    "meaning": "威胁；恐吓；可能发生",
    "forms": "threat n. 威胁；threatening adj. 威胁性的；threatened adj. 受到威胁的",
    "family": [
      "threat n. 威胁",
      "threatening adj. 威胁性的",
      "threatened adj. 受到威胁的"
    ],
    "collocations": [
      "threaten to do",
      "threaten sb. with",
      "be threatened by"
    ],
    "collocationTranslations": [
      "威胁要做某事",
      "用……威胁某人",
      "受到……的威胁"
    ],
    "example": "The storm threatens to damage the crops.",
    "translation": "暴风雨可能会毁坏庄稼。",
    "note": "threaten to do表示威胁要做或有可能发生；threat是名词。"
  },
  {
    "word": "throughout",
    "phonetic": "/θruːˈaʊt/",
    "pos": "prep./adv.",
    "meaning": "遍及；贯穿；自始至终",
    "forms": "through prep./adv. 穿过；out adv. 向外；throughout prep. 遍及",
    "family": [
      "through prep./adv. 穿过",
      "out adv. 向外",
      "throughout prep. 遍及"
    ],
    "collocations": [
      "throughout the year",
      "throughout the world",
      "throughout history"
    ],
    "collocationTranslations": [
      "全年",
      "全世界",
      "纵观历史"
    ],
    "example": "The custom is popular throughout the country.",
    "translation": "这种习俗在全国各地都很流行。",
    "note": "throughout强调范围覆盖全部地区或整个时间段。"
  },
  {
    "word": "thus",
    "phonetic": "/ðʌs/",
    "pos": "adv.",
    "meaning": "因此；从而；如此",
    "forms": "thus far 到目前为止；thus adv. 因此；thereby adv. 从而",
    "family": [
      "thus far 到目前为止",
      "thus adv. 因此",
      "thereby adv. 从而"
    ],
    "collocations": [
      "and thus",
      "thus far",
      "thus leading to"
    ],
    "collocationTranslations": [
      "因此；从而",
      "到目前为止",
      "从而导致"
    ],
    "example": "The road was closed, thus causing delays.",
    "translation": "道路关闭，因此造成了延误。",
    "note": "thus较正式，常用于说明结果或推论。"
  },
  {
    "word": "title",
    "phonetic": "/ˈtaɪtl/",
    "pos": "n./v.",
    "meaning": "标题；名称；头衔；冠军",
    "forms": "titled adj. 有头衔的；titleholder n. 冠军；titular adj. 名义上的",
    "family": [
      "titled adj. 有头衔的",
      "titleholder n. 冠军",
      "titular adj. 名义上的"
    ],
    "collocations": [
      "the title of",
      "give a title to",
      "win the title"
    ],
    "collocationTranslations": [
      "……的标题/名称",
      "给……起标题",
      "赢得冠军"
    ],
    "example": "What is the title of the book?",
    "translation": "这本书的书名是什么？",
    "note": "title可指作品标题、职位头衔或比赛冠军。"
  },
  {
    "word": "topic",
    "phonetic": "/ˈtɒpɪk/",
    "pos": "n.",
    "meaning": "话题；主题；论题",
    "forms": "topical adj. 时下关注的；topically adv. 按主题地；topic-based adj. 主题式的",
    "family": [
      "topical adj. 时下关注的",
      "topically adv. 按主题地",
      "topic-based adj. 主题式的"
    ],
    "collocations": [
      "discuss a topic",
      "topic of conversation",
      "a controversial topic"
    ],
    "collocationTranslations": [
      "讨论一个话题",
      "谈话主题",
      "有争议的话题"
    ],
    "example": "Climate change is an important topic.",
    "translation": "气候变化是一个重要话题。",
    "note": "topic指讨论或写作的主题；subject还可表示学科。"
  },
  {
    "word": "total",
    "phonetic": "/ˈtəʊtl/",
    "pos": "adj./n./v.",
    "meaning": "总的；全部的；总数；合计",
    "forms": "totally adv. 完全地；totality n. 总体；total up phr. 合计",
    "family": [
      "totally adv. 完全地",
      "totality n. 总体",
      "total up phr. 合计"
    ],
    "collocations": [
      "in total",
      "a total of",
      "total cost"
    ],
    "collocationTranslations": [
      "总共",
      "总计……",
      "总成本"
    ],
    "example": "There were fifty people in total.",
    "translation": "总共有五十个人。",
    "note": "in total表示总共；a total of后接数量。"
  },
  {
    "word": "touch",
    "phonetic": "/tʌtʃ/",
    "pos": "v./n.",
    "meaning": "触摸；接触；感动；联系",
    "forms": "touching adj. 感人的；touched adj. 感动的；touchy adj. 易怒的",
    "family": [
      "touching adj. 感人的",
      "touched adj. 感动的",
      "touchy adj. 易怒的"
    ],
    "collocations": [
      "keep in touch with",
      "touch on",
      "be touched by"
    ],
    "collocationTranslations": [
      "与……保持联系",
      "简要提及",
      "被……感动"
    ],
    "example": "Please keep in touch with your classmates.",
    "translation": "请与你的同学保持联系。",
    "note": "keep in touch with表示与……保持联系；touch on表示简要谈及。"
  },
  {
    "word": "tradition",
    "phonetic": "/trəˈdɪʃn/",
    "pos": "n.",
    "meaning": "传统；惯例",
    "forms": "traditional adj. 传统的；traditionally adv. 传统上；traditionalist n. 传统主义者",
    "family": [
      "traditional adj. 传统的",
      "traditionally adv. 传统上",
      "traditionalist n. 传统主义者"
    ],
    "collocations": [
      "by tradition",
      "local tradition",
      "tradition of doing"
    ],
    "collocationTranslations": [
      "按照传统",
      "当地传统",
      "做某事的传统"
    ],
    "example": "It is a local tradition to celebrate the festival.",
    "translation": "庆祝这个节日是当地的传统。",
    "note": "tradition是名词；traditional是形容词。"
  },
  {
    "word": "traditional",
    "phonetic": "/trəˈdɪʃənl/",
    "pos": "adj.",
    "meaning": "传统的；惯例的",
    "forms": "traditionally adv. 传统上；tradition n. 传统；traditionalist n. 传统主义者",
    "family": [
      "traditionally adv. 传统上",
      "tradition n. 传统",
      "traditionalist n. 传统主义者"
    ],
    "collocations": [
      "traditional culture",
      "traditional method",
      "traditional music"
    ],
    "collocationTranslations": [
      "传统文化",
      "传统方法",
      "传统音乐"
    ],
    "example": "Traditional music is still popular here.",
    "translation": "传统音乐在这里仍然很受欢迎。",
    "note": "traditional修饰名词；traditionally常用于句首或动词前。"
  },
  {
    "word": "transfer",
    "phonetic": "/trænsˈfɜː(r)/",
    "pos": "v./n.",
    "meaning": "转移；转让；调动；换乘",
    "forms": "transferable adj. 可转让的；transference n. 转移；transferred adj. 已转移的",
    "family": [
      "transferable adj. 可转让的",
      "transference n. 转移",
      "transferred adj. 已转移的"
    ],
    "collocations": [
      "transfer money",
      "transfer to another school",
      "data transfer"
    ],
    "collocationTranslations": [
      "转账",
      "转学到另一所学校",
      "数据传输"
    ],
    "example": "She transferred to a new school last year.",
    "translation": "她去年转到了一所新学校。",
    "note": "transfer可指资金、数据或人员的转移；作动词重音在第二音节。"
  },
  {
    "word": "transform",
    "phonetic": "/trænsˈfɔːm/",
    "pos": "v.",
    "meaning": "改变；使改观；转换",
    "forms": "transformation n. 转变；transformative adj. 变革性的；transformed adj. 改变了的",
    "family": [
      "transformation n. 转变",
      "transformative adj. 变革性的",
      "transformed adj. 改变了的"
    ],
    "collocations": [
      "transform A into B",
      "transform one's life",
      "digital transformation"
    ],
    "collocationTranslations": [
      "把A转变为B",
      "改变某人的生活",
      "数字化转型"
    ],
    "example": "The internet has transformed the way we work.",
    "translation": "互联网改变了我们的工作方式。",
    "note": "transform A into B表示把A转变成B；transformation是名词。"
  },
  {
    "word": "translate",
    "phonetic": "/trænzˈleɪt/",
    "pos": "v.",
    "meaning": "翻译；转化；解释",
    "forms": "translation n. 翻译；translator n. 译者；translatable adj. 可翻译的",
    "family": [
      "translation n. 翻译",
      "translator n. 译者",
      "translatable adj. 可翻译的"
    ],
    "collocations": [
      "translate into Chinese",
      "translate a text",
      "be translated from"
    ],
    "collocationTranslations": [
      "翻译成中文",
      "翻译一篇文章",
      "由……翻译而来"
    ],
    "example": "Can you translate this sentence into English?",
    "translation": "你能把这个句子翻译成英语吗？",
    "note": "translate A into B表示把A翻译成B；translation是名词。"
  },
  {
    "word": "treat",
    "phonetic": "/triːt/",
    "pos": "v./n.",
    "meaning": "对待；治疗；款待；处理",
    "forms": "treatment n. 治疗；待遇；treated adj. 处理过的；treatable adj. 可治疗的",
    "family": [
      "treatment n. 治疗",
      "待遇",
      "treated adj. 处理过的"
    ],
    "collocations": [
      "treat sb. with respect",
      "treat a disease",
      "treat sb. to dinner"
    ],
    "collocationTranslations": [
      "尊重地对待某人",
      "治疗疾病",
      "请某人吃晚饭"
    ],
    "example": "Everyone should be treated with respect.",
    "translation": "每个人都应该受到尊重。",
    "note": "treat sb. with respect表示尊重地对待某人；treat sb. to sth.表示请某人吃/享用某物。"
  },
  {
    "word": "treatment",
    "phonetic": "/ˈtriːtmənt/",
    "pos": "n.",
    "meaning": "治疗；处理；对待；待遇",
    "forms": "treat v. 对待；treatable adj. 可治疗的；untreated adj. 未处理的",
    "family": [
      "treat v. 对待",
      "treatable adj. 可治疗的",
      "untreated adj. 未处理的"
    ],
    "collocations": [
      "medical treatment",
      "receive treatment",
      "treatment of animals"
    ],
    "collocationTranslations": [
      "医疗治疗",
      "接受治疗",
      "对动物的对待"
    ],
    "example": "The patient is receiving medical treatment.",
    "translation": "这名病人正在接受治疗。",
    "note": "treatment既可指医疗，也可指对人的待遇或对材料的处理。"
  },
  {
    "word": "trend",
    "phonetic": "/trend/",
    "pos": "n./v.",
    "meaning": "趋势；潮流；倾向",
    "forms": "trendy adj. 时髦的；trending adj. 流行的；trendsetter n. 潮流引领者",
    "family": [
      "trendy adj. 时髦的",
      "trending adj. 流行的",
      "trendsetter n. 潮流引领者"
    ],
    "collocations": [
      "a growing trend",
      "follow a trend",
      "current trend"
    ],
    "collocationTranslations": [
      "日益增长的趋势",
      "追随潮流",
      "当前趋势"
    ],
    "example": "Online learning has become a growing trend.",
    "translation": "在线学习已经成为一种日益增长的趋势。",
    "note": "trend常与current/growing/follow连用，表示发展方向或潮流。"
  },
  {
    "word": "understand",
    "phonetic": "/ˌʌndəˈstænd/",
    "pos": "v.",
    "meaning": "理解；明白；了解；认为",
    "forms": "understanding n. 理解；understood 过去式/过去分词；understandable adj. 可理解的",
    "family": [
      "understanding n. 理解",
      "understood 过去式/过去分词",
      "understandable adj. 可理解的"
    ],
    "collocations": [
      "understand the meaning",
      "make oneself understood",
      "come to understand"
    ],
    "collocationTranslations": [
      "理解含义",
      "使别人明白自己的意思",
      "逐渐理解"
    ],
    "example": "I didn't understand the question at first.",
    "translation": "起初我没有理解这个问题。",
    "note": "understand的过去式和过去分词均为understood；make oneself understood表示让别人理解自己。"
  },
  {
    "word": "undertake",
    "phonetic": "/ˌʌndəˈteɪk/",
    "pos": "v.",
    "meaning": "承担；着手做；承诺",
    "forms": "undertook 过去式；undertaken 过去分词；undertaking n. 任务；事业",
    "family": [
      "undertook 过去式",
      "undertaken 过去分词",
      "undertaking n. 任务"
    ],
    "collocations": [
      "undertake a task",
      "undertake research",
      "undertake to do"
    ],
    "collocationTranslations": [
      "承担任务",
      "开展研究",
      "承诺做某事"
    ],
    "example": "The team undertook a detailed study.",
    "translation": "团队开展了一项详细研究。",
    "note": "undertake较正式，表示承担责任或着手进行重要工作。"
  },
  {
    "word": "unemployment",
    "phonetic": "/ˌʌnɪmˈplɔɪmənt/",
    "pos": "n.",
    "meaning": "失业；失业人数",
    "forms": "unemployed adj. 失业的；employ v. 雇用；employment n. 就业",
    "family": [
      "unemployed adj. 失业的",
      "employ v. 雇用",
      "employment n. 就业"
    ],
    "collocations": [
      "unemployment rate",
      "reduce unemployment",
      "long-term unemployment"
    ],
    "collocationTranslations": [
      "失业率",
      "减少失业",
      "长期失业"
    ],
    "example": "The government is trying to reduce unemployment.",
    "translation": "政府正在努力减少失业。",
    "note": "unemployment通常不可数；unemployment rate表示失业率。"
  },
  {
    "word": "unique",
    "phonetic": "/juˈniːk/",
    "pos": "adj.",
    "meaning": "独特的；唯一的；独一无二的",
    "forms": "uniquely adv. 独特地；uniqueness n. 独特性；unique selling point n. 独特卖点",
    "family": [
      "uniquely adv. 独特地",
      "uniqueness n. 独特性",
      "unique selling point n. 独特卖点"
    ],
    "collocations": [
      "a unique opportunity",
      "unique feature",
      "be unique to"
    ],
    "collocationTranslations": [
      "难得的机会",
      "独特特征",
      "为……所特有"
    ],
    "example": "Each person has a unique way of learning.",
    "translation": "每个人都有独特的学习方式。",
    "note": "unique强调独一无二；be unique to表示为某地或某群体所特有。"
  },
  {
    "word": "unite",
    "phonetic": "/juˈnaɪt/",
    "pos": "v.",
    "meaning": "联合；团结；统一",
    "forms": "unity n. 团结；united adj. 联合的；unification n. 统一",
    "family": [
      "unity n. 团结",
      "united adj. 联合的",
      "unification n. 统一"
    ],
    "collocations": [
      "unite to do",
      "unite against",
      "united efforts"
    ],
    "collocationTranslations": [
      "联合起来做某事",
      "联合起来反对",
      "共同努力"
    ],
    "example": "The community united to help the family.",
    "translation": "社区团结起来帮助这个家庭。",
    "note": "unite表示使人或团体联合；unity是名词“团结”。"
  },
  {
    "word": "unity",
    "phonetic": "/ˈjuːnəti/",
    "pos": "n.",
    "meaning": "团结；统一；整体性",
    "forms": "unite v. 联合；united adj. 团结的；unit n. 单位",
    "family": [
      "unite v. 联合",
      "united adj. 团结的",
      "unit n. 单位"
    ],
    "collocations": [
      "national unity",
      "unity of purpose",
      "promote unity"
    ],
    "collocationTranslations": [
      "国家团结",
      "目标一致",
      "促进团结"
    ],
    "example": "The event helped promote unity.",
    "translation": "这次活动有助于促进团结。",
    "note": "unity强调团结或整体性；unit表示单位或单元。"
  },
  {
    "word": "universal",
    "phonetic": "/ˌjuːnɪˈvɜːsl/",
    "pos": "adj.",
    "meaning": "普遍的；全世界的；通用的",
    "forms": "universally adv. 普遍地；universe n. 宇宙；universality n. 普遍性",
    "family": [
      "universally adv. 普遍地",
      "universe n. 宇宙",
      "universality n. 普遍性"
    ],
    "collocations": [
      "universal truth",
      "universal access",
      "universal language"
    ],
    "collocationTranslations": [
      "普遍真理",
      "普遍可及；人人可用",
      "通用语言"
    ],
    "example": "The need for friendship is universal.",
    "translation": "对友谊的需求是普遍存在的。",
    "note": "universal表示普遍适用的；universe表示宇宙。"
  },
  {
    "word": "universe",
    "phonetic": "/ˈjuːnɪvɜːs/",
    "pos": "n.",
    "meaning": "宇宙；天地万物；领域",
    "forms": "universal adj. 普遍的；universally adv. 普遍地；universalism n. 普遍主义",
    "family": [
      "universal adj. 普遍的",
      "universally adv. 普遍地",
      "universalism n. 普遍主义"
    ],
    "collocations": [
      "the universe",
      "the universe of knowledge",
      "universe of possibilities"
    ],
    "collocationTranslations": [
      "宇宙",
      "知识领域",
      "各种可能性"
    ],
    "example": "Scientists study the origin of the universe.",
    "translation": "科学家研究宇宙的起源。",
    "note": "universe通常指宇宙，也可比喻某个广阔领域。"
  },
  {
    "word": "unless",
    "phonetic": "/ənˈles/",
    "pos": "conj.",
    "meaning": "除非；如果不",
    "forms": "if not 如果不；unless otherwise 除非另有说明；unless conj. 除非",
    "family": [
      "if not 如果不",
      "unless otherwise 除非另有说明",
      "unless conj. 除非"
    ],
    "collocations": [
      "unless necessary",
      "unless otherwise stated",
      "unless you agree"
    ],
    "collocationTranslations": [
      "除非有必要",
      "除非另有说明",
      "除非你同意"
    ],
    "example": "We will go unless it rains.",
    "translation": "除非下雨，否则我们会去。",
    "note": "unless引导条件状语从句，通常相当于if...not；从句常用一般现在时表将来。"
  },
  {
    "word": "unlike",
    "phonetic": "/ˌʌnˈlaɪk/",
    "pos": "prep./adj.",
    "meaning": "不像；与……不同；不同的",
    "forms": "likeness n. 相似；unlikeness n. 不相似；unlike prep. 不像",
    "family": [
      "likeness n. 相似",
      "unlikeness n. 不相似",
      "unlike prep. 不像"
    ],
    "collocations": [
      "unlike before",
      "unlike sb. to do",
      "be unlike"
    ],
    "collocationTranslations": [
      "与以前不同",
      "做某事不像某人的风格",
      "与……不同"
    ],
    "example": "Unlike his brother, he enjoys reading.",
    "translation": "与他的兄弟不同，他喜欢阅读。",
    "note": "unlike是介词，后接名词或代词；不等同于dislike（不喜欢）。"
  },
  {
    "word": "unlikely",
    "phonetic": "/ʌnˈlaɪkli/",
    "pos": "adj./adv.",
    "meaning": "不太可能的；未必会",
    "forms": "likely adj. 可能的；likelihood n. 可能性；unlikely adj. 不大可能的",
    "family": [
      "likely adj. 可能的",
      "likelihood n. 可能性",
      "unlikely adj. 不大可能的"
    ],
    "collocations": [
      "be unlikely to do",
      "highly unlikely",
      "an unlikely event"
    ],
    "collocationTranslations": [
      "不太可能做某事",
      "极不可能",
      "不太可能发生的事件"
    ],
    "example": "It is unlikely to snow here in summer.",
    "translation": "这里夏天不太可能下雪。",
    "note": "be unlikely to do表示不太可能做某事；likely的反义词是unlikely。"
  },
  {
    "word": "update",
    "phonetic": "/ˌʌpˈdeɪt/",
    "pos": "v./n.",
    "meaning": "更新；使现代化；最新消息",
    "forms": "updated adj. 更新的；updating n. 更新；up-to-date adj. 最新的",
    "family": [
      "updated adj. 更新的",
      "updating n. 更新",
      "up-to-date adj. 最新的"
    ],
    "collocations": [
      "update information",
      "keep sb. updated",
      "the latest update"
    ],
    "collocationTranslations": [
      "更新信息",
      "让某人了解最新情况",
      "最新更新"
    ],
    "example": "Please update your contact information.",
    "translation": "请更新你的联系信息。",
    "note": "update可作动词或名词；keep sb. updated表示让某人随时了解情况。"
  },
  {
    "word": "upon",
    "phonetic": "/əˈpɒn/",
    "pos": "prep.",
    "meaning": "在……之上；一……就",
    "forms": "on prep. 在……上；upon prep. 在……之上；upon doing 一……就",
    "family": [
      "on prep. 在……上",
      "upon prep. 在……之上",
      "upon doing 一……就"
    ],
    "collocations": [
      "once upon a time",
      "upon arrival",
      "depend upon"
    ],
    "collocationTranslations": [
      "从前",
      "一到达",
      "依靠；取决于"
    ],
    "example": "Upon arrival, please check in at the desk.",
    "translation": "到达后请在服务台办理登记。",
    "note": "upon较正式；upon doing相当于as soon as sb. does。"
  },
  {
    "word": "upper",
    "phonetic": "/ˈʌpə(r)/",
    "pos": "adj./n.",
    "meaning": "上面的；较高的；鞋帮",
    "forms": "uppermost adj. 最上面的；upper-class adj. 上层社会的；upper limit n. 上限",
    "family": [
      "uppermost adj. 最上面的",
      "upper-class adj. 上层社会的",
      "upper limit n. 上限"
    ],
    "collocations": [
      "upper floor",
      "upper body",
      "upper limit"
    ],
    "collocationTranslations": [
      "上层楼面",
      "上半身",
      "上限"
    ],
    "example": "The office is on the upper floor.",
    "translation": "办公室在楼上。",
    "note": "upper表示位置或等级较高；upper body表示上半身。"
  },
  {
    "word": "upset",
    "phonetic": "/ʌpˈset/",
    "pos": "adj./v./n.",
    "meaning": "难过的；烦恼的；使心烦；打乱",
    "forms": "upsetting adj. 令人难过的；upset 过去式/过去分词；upsettable adj. 易受影响的",
    "family": [
      "upsetting adj. 令人难过的",
      "upset 过去式/过去分词",
      "upsettable adj. 易受影响的"
    ],
    "collocations": [
      "be upset about",
      "upset the balance",
      "feel upset"
    ],
    "collocationTranslations": [
      "因……而难过",
      "打破平衡",
      "感到难过"
    ],
    "example": "She was upset about the result.",
    "translation": "她对结果感到难过。",
    "note": "upset可作形容词或动词；过去式和过去分词仍为upset。"
  },
  {
    "word": "urban",
    "phonetic": "/ˈɜːbən/",
    "pos": "adj.",
    "meaning": "城市的；都市的",
    "forms": "urbanization n. 城市化；urbanize v. 使城市化；urbanized adj. 城市化的",
    "family": [
      "urbanization n. 城市化",
      "urbanize v. 使城市化",
      "urbanized adj. 城市化的"
    ],
    "collocations": [
      "urban areas",
      "urban development",
      "urban life"
    ],
    "collocationTranslations": [
      "城市地区",
      "城市发展",
      "城市生活"
    ],
    "example": "Urban areas are growing rapidly.",
    "translation": "城市地区正在迅速扩张。",
    "note": "urban与rural（乡村的）相对。"
  },
  {
    "word": "urge",
    "phonetic": "/ɜːdʒ/",
    "pos": "v./n.",
    "meaning": "敦促；力劝；强烈愿望",
    "forms": "urgent adj. 紧急的；urgently adv. 紧急地；urgency n. 紧迫性",
    "family": [
      "urgent adj. 紧急的",
      "urgently adv. 紧急地",
      "urgency n. 紧迫性"
    ],
    "collocations": [
      "urge sb. to do",
      "feel the urge to",
      "urge that"
    ],
    "collocationTranslations": [
      "敦促某人做某事",
      "有做某事的强烈愿望",
      "强烈要求……"
    ],
    "example": "Doctors urge people to exercise regularly.",
    "translation": "医生敦促人们定期锻炼。",
    "note": "urge sb. to do表示敦促某人做某事；urge that后常用虚拟语气。"
  },
  {
    "word": "urgent",
    "phonetic": "/ˈɜːdʒənt/",
    "pos": "adj.",
    "meaning": "紧急的；急迫的",
    "forms": "urgently adv. 紧急地；urgency n. 紧迫性；urge v. 敦促",
    "family": [
      "urgently adv. 紧急地",
      "urgency n. 紧迫性",
      "urge v. 敦促"
    ],
    "collocations": [
      "urgent need",
      "urgent action",
      "an urgent message"
    ],
    "collocationTranslations": [
      "迫切需要",
      "紧急行动",
      "紧急消息"
    ],
    "example": "The problem requires urgent attention.",
    "translation": "这个问题需要紧急处理。",
    "note": "urgent表示事情紧迫；urgently是副词。"
  },
  {
    "word": "usage",
    "phonetic": "/ˈjuːsɪdʒ/",
    "pos": "n.",
    "meaning": "用法；使用；使用量",
    "forms": "use v./n. 使用；user n. 使用者；usable adj. 可用的",
    "family": [
      "use v./n. 使用",
      "user n. 使用者",
      "usable adj. 可用的"
    ],
    "collocations": [
      "common usage",
      "language usage",
      "usage of energy"
    ],
    "collocationTranslations": [
      "常见用法",
      "语言用法",
      "能源使用量"
    ],
    "example": "This dictionary explains common usage.",
    "translation": "这本词典解释常见用法。",
    "note": "usage强调使用方式或使用量；use是更广泛的使用。"
  },
  {
    "word": "useful",
    "phonetic": "/ˈjuːsfl/",
    "pos": "adj.",
    "meaning": "有用的；实用的",
    "forms": "usefully adv. 有用地；usefulness n. 有用性；useless adj. 无用的",
    "family": [
      "usefully adv. 有用地",
      "usefulness n. 有用性",
      "useless adj. 无用的"
    ],
    "collocations": [
      "be useful for",
      "useful information",
      "find sth. useful"
    ],
    "collocationTranslations": [
      "对……有用",
      "有用的信息",
      "觉得某物有用"
    ],
    "example": "The website provides useful information.",
    "translation": "这个网站提供有用的信息。",
    "note": "be useful for表示对某用途有用；useful的反义词是useless。"
  },
  {
    "word": "user",
    "phonetic": "/ˈjuːzə(r)/",
    "pos": "n.",
    "meaning": "使用者；用户",
    "forms": "use v./n. 使用；useful adj. 有用的；user-friendly adj. 用户友好的",
    "family": [
      "use v./n. 使用",
      "useful adj. 有用的",
      "user-friendly adj. 用户友好的"
    ],
    "collocations": [
      "user guide",
      "user account",
      "user-friendly design"
    ],
    "collocationTranslations": [
      "用户指南",
      "用户账户",
      "用户友好的设计"
    ],
    "example": "The app has a simple user-friendly design.",
    "translation": "这款应用采用了简单易用的设计。",
    "note": "user指使用产品或服务的人；user-friendly表示易于使用。"
  },
  {
    "word": "usual",
    "phonetic": "/ˈjuːʒuəl/",
    "pos": "adj./n.",
    "meaning": "通常的；惯常的；常态",
    "forms": "usually adv. 通常；unusual adj. 不寻常的；usualness n. 通常性",
    "family": [
      "usually adv. 通常",
      "unusual adj. 不寻常的",
      "usualness n. 通常性"
    ],
    "collocations": [
      "as usual",
      "usual practice",
      "than usual"
    ],
    "collocationTranslations": [
      "像往常一样",
      "惯常做法",
      "比平时……"
    ],
    "example": "He arrived late as usual.",
    "translation": "他像往常一样迟到了。",
    "note": "as usual表示像往常一样；usually是频度副词。"
  },
  {
    "word": "value",
    "phonetic": "/ˈvæljuː/",
    "pos": "n./v.",
    "meaning": "价值；重要性；重视；估价",
    "forms": "valuable adj. 有价值的；invaluable adj. 极有价值的；valuation n. 估价",
    "family": [
      "valuable adj. 有价值的",
      "invaluable adj. 极有价值的",
      "valuation n. 估价"
    ],
    "collocations": [
      "the value of",
      "place value on",
      "good value for money"
    ],
    "collocationTranslations": [
      "……的价值",
      "重视……",
      "物有所值"
    ],
    "example": "We should recognize the value of teamwork.",
    "translation": "我们应该认识到团队合作的价值。",
    "note": "value既可作名词也可作动词；place value on表示重视。"
  },
  {
    "word": "variety",
    "phonetic": "/vəˈraɪəti/",
    "pos": "n.",
    "meaning": "多样化；种类；变化",
    "forms": "various adj. 各种各样的；vary v. 变化；varied adj. 多样的",
    "family": [
      "various adj. 各种各样的",
      "vary v. 变化",
      "varied adj. 多样的"
    ],
    "collocations": [
      "a variety of",
      "variety show",
      "variety of choices"
    ],
    "collocationTranslations": [
      "各种各样的",
      "综艺节目",
      "多种选择"
    ],
    "example": "The shop sells a variety of books.",
    "translation": "这家商店出售各种各样的书。",
    "note": "a variety of后接可数名词复数；variety强调多样性。"
  },
  {
    "word": "various",
    "phonetic": "/ˈveəriəs/",
    "pos": "adj.",
    "meaning": "各种各样的；不同的",
    "forms": "variety n. 种类；variously adv. 以不同方式；variousness n. 多样性",
    "family": [
      "variety n. 种类",
      "variously adv. 以不同方式",
      "variousness n. 多样性"
    ],
    "collocations": [
      "various reasons",
      "various kinds of",
      "for various purposes"
    ],
    "collocationTranslations": [
      "各种原因",
      "各种各样的",
      "出于不同目的"
    ],
    "example": "People learn in various ways.",
    "translation": "人们通过各种方式学习。",
    "note": "various后接名词复数；various kinds of表示各种类型的。"
  },
  {
    "word": "wealth",
    "phonetic": "/welθ/",
    "pos": "n.",
    "meaning": "财富；富裕；大量",
    "forms": "wealthy adj. 富有的；wealthiness n. 富裕；wealth creation 财富创造",
    "family": [
      "wealthy adj. 富有的",
      "wealthiness n. 富裕",
      "wealth creation 财富创造"
    ],
    "collocations": [
      "create wealth",
      "great wealth",
      "wealth of experience"
    ],
    "collocationTranslations": [
      "创造财富",
      "巨额财富",
      "丰富的经验"
    ],
    "example": "The country has a wealth of natural resources.",
    "translation": "这个国家拥有丰富的自然资源。",
    "note": "wealth通常不可数；a wealth of表示大量的或丰富的。"
  },
  {
    "word": "wealthy",
    "phonetic": "/ˈwelθi/",
    "pos": "adj.",
    "meaning": "富有的；富裕的",
    "forms": "wealth n. 财富；wealthily adv. 富裕地；wealthiness n. 富裕",
    "family": [
      "wealth n. 财富",
      "wealthily adv. 富裕地",
      "wealthiness n. 富裕"
    ],
    "collocations": [
      "a wealthy family",
      "wealthy countries",
      "become wealthy"
    ],
    "collocationTranslations": [
      "富裕的家庭",
      "富裕国家",
      "变得富有"
    ],
    "example": "He comes from a wealthy family.",
    "translation": "他来自一个富裕的家庭。",
    "note": "wealthy是形容词；wealth是名词。"
  },
  {
    "word": "weather",
    "phonetic": "/ˈweðə(r)/",
    "pos": "n./v.",
    "meaning": "天气；气象；经受风雨",
    "forms": "weather forecast 天气预报；weathering n. 风化；weatherproof adj. 防风雨的",
    "family": [
      "weather forecast 天气预报",
      "weathering n. 风化",
      "weatherproof adj. 防风雨的"
    ],
    "collocations": [
      "weather forecast",
      "bad weather",
      "weather conditions"
    ],
    "collocationTranslations": [
      "天气预报",
      "恶劣天气",
      "天气状况"
    ],
    "example": "The weather forecast says it will rain.",
    "translation": "天气预报说会下雨。",
    "note": "weather作名词通常不可数；表示天气好坏常用fine/bad weather。"
  },
  {
    "word": "website",
    "phonetic": "/ˈwebsaɪt/",
    "pos": "n.",
    "meaning": "网站；网址",
    "forms": "webpage n. 网页；webmaster n. 网站管理员；web-based adj. 基于网络的",
    "family": [
      "webpage n. 网页",
      "webmaster n. 网站管理员",
      "web-based adj. 基于网络的"
    ],
    "collocations": [
      "official website",
      "visit a website",
      "website address"
    ],
    "collocationTranslations": [
      "官方网站",
      "访问网站",
      "网站地址"
    ],
    "example": "You can find the information on our website.",
    "translation": "你可以在我们的网站上找到这些信息。",
    "note": "website指网站整体；webpage指网站中的一个网页。"
  },
  {
    "word": "whereas",
    "phonetic": "/ˌweərˈæz/",
    "pos": "conj.",
    "meaning": "然而；但是；鉴于",
    "forms": "while conj. 而；whereby adv. 凭借；whereas conj. 然而",
    "family": [
      "while conj. 而",
      "whereby adv. 凭借",
      "whereas conj. 然而"
    ],
    "collocations": [
      "whereas others",
      "whereas in fact",
      "A whereas B"
    ],
    "collocationTranslations": [
      "而其他人……",
      "然而事实上",
      "A……而B……"
    ],
    "example": "Some people enjoy city life, whereas others prefer the countryside.",
    "translation": "有些人喜欢城市生活，而另一些人更喜欢乡村。",
    "note": "whereas用于对比两个事实或观点，语气较正式。"
  },
  {
    "word": "whether",
    "phonetic": "/ˈweðə(r)/",
    "pos": "conj.",
    "meaning": "是否；不管；无论",
    "forms": "whether...or... 无论……还是……；whether or not 是否；whether conj. 是否",
    "family": [
      "whether...or... 无论……还是……",
      "whether or not 是否",
      "whether conj. 是否"
    ],
    "collocations": [
      "whether or not",
      "whether to do",
      "whether...or..."
    ],
    "collocationTranslations": [
      "是否",
      "是否做某事",
      "无论……还是……"
    ],
    "example": "I don't know whether he will come.",
    "translation": "我不知道他是否会来。",
    "note": "whether可引导宾语从句或主语从句；whether to do表示是否做某事。"
  },
  {
    "word": "whole",
    "phonetic": "/həʊl/",
    "pos": "adj./n.",
    "meaning": "全部的；整体；完整的",
    "forms": "wholly adv. 完全地；wholeness n. 完整；wholehearted adj. 全心全意的",
    "family": [
      "wholly adv. 完全地",
      "wholeness n. 完整",
      "wholehearted adj. 全心全意的"
    ],
    "collocations": [
      "the whole world",
      "on the whole",
      "a whole day"
    ],
    "collocationTranslations": [
      "全世界",
      "总的来说",
      "一整天"
    ],
    "example": "The whole class took part in the activity.",
    "translation": "全班都参加了这项活动。",
    "note": "the whole修饰单数名词；on the whole表示总体而言。"
  },
  {
    "word": "widely",
    "phonetic": "/ˈwaɪdli/",
    "pos": "adv.",
    "meaning": "广泛地；普遍地；大幅度地",
    "forms": "wide adj./adv. 宽的；width n. 宽度；widen v. 加宽",
    "family": [
      "wide adj./adv. 宽的",
      "width n. 宽度",
      "widen v. 加宽"
    ],
    "collocations": [
      "widely used",
      "widely known",
      "widely accepted"
    ],
    "collocationTranslations": [
      "广泛使用的",
      "广为人知的",
      "被广泛接受的"
    ],
    "example": "English is widely used around the world.",
    "translation": "英语在世界各地被广泛使用。",
    "note": "widely是副词，常修饰used/known/accepted等过去分词。"
  },
  {
    "word": "willing",
    "phonetic": "/ˈwɪlɪŋ/",
    "pos": "adj.",
    "meaning": "愿意的；乐意的；自愿的",
    "forms": "willingly adv. 乐意地；willingness n. 意愿；unwilling adj. 不愿意的",
    "family": [
      "willingly adv. 乐意地",
      "willingness n. 意愿",
      "unwilling adj. 不愿意的"
    ],
    "collocations": [
      "be willing to do",
      "willing participant",
      "show willingness"
    ],
    "collocationTranslations": [
      "愿意做某事",
      "自愿参与者",
      "表现出意愿"
    ],
    "example": "She is willing to help others.",
    "translation": "她愿意帮助别人。",
    "note": "be willing to do表示愿意做某事；unwilling表示不愿意。"
  },
  {
    "word": "within",
    "phonetic": "/wɪˈðɪn/",
    "pos": "prep./adv.",
    "meaning": "在……之内；不超过；在内部",
    "forms": "within reach 够得着；within limits 在合理范围内；within oneself 在能力范围内",
    "family": [
      "within reach 够得着",
      "within limits 在合理范围内",
      "within oneself 在能力范围内"
    ],
    "collocations": [
      "within a week",
      "within reach",
      "within limits"
    ],
    "collocationTranslations": [
      "一周之内",
      "够得着；在可达到范围内",
      "在合理范围内"
    ],
    "example": "Please reply within three days.",
    "translation": "请在三天内回复。",
    "note": "within强调在某个范围或期限之内；与without（没有）区分。"
  },
  {
    "word": "wonder",
    "phonetic": "/ˈwʌndə(r)/",
    "pos": "v./n.",
    "meaning": "想知道；感到惊讶；奇迹",
    "forms": "wonderful adj. 精彩的；wonderfully adv. 精彩地；wondering adj. 好奇的",
    "family": [
      "wonderful adj. 精彩的",
      "wonderfully adv. 精彩地",
      "wondering adj. 好奇的"
    ],
    "collocations": [
      "wonder why",
      "no wonder",
      "wonder about"
    ],
    "collocationTranslations": [
      "想知道为什么",
      "难怪；不足为奇",
      "对……感到好奇"
    ],
    "example": "I wonder why he left early.",
    "translation": "我想知道他为什么早早离开。",
    "note": "I wonder后常接疑问词引导的宾语从句；no wonder表示难怪。"
  },
  {
    "word": "wonderful",
    "phonetic": "/ˈwʌndəfl/",
    "pos": "adj.",
    "meaning": "精彩的；令人惊叹的；极好的",
    "forms": "wonder n./v. 惊奇；wonderfully adv. 精彩地；wonderfulness n. 美妙",
    "family": [
      "wonder n./v. 惊奇",
      "wonderfully adv. 精彩地",
      "wonderfulness n. 美妙"
    ],
    "collocations": [
      "a wonderful idea",
      "wonderful experience",
      "wonderful opportunity"
    ],
    "collocationTranslations": [
      "绝妙的主意",
      "美好的经历",
      "极好的机会"
    ],
    "example": "We had a wonderful time together.",
    "translation": "我们一起度过了美好的时光。",
    "note": "wonderful是形容词，常用于表达积极评价。"
  },
  {
    "word": "work",
    "phonetic": "/wɜːk/",
    "pos": "n./v.",
    "meaning": "工作；劳动；作品；起作用",
    "forms": "worker n. 工人；working adj. 工作的；workplace n. 工作场所；workable adj. 可行的",
    "family": [
      "worker n. 工人",
      "working adj. 工作的",
      "workplace n. 工作场所"
    ],
    "collocations": [
      "work hard",
      "work on a project",
      "work out a solution"
    ],
    "collocationTranslations": [
      "努力工作",
      "从事一个项目",
      "想出解决办法"
    ],
    "example": "We need to work out a better solution.",
    "translation": "我们需要想出一个更好的解决办法。",
    "note": "work既可作名词也可作动词；work out可表示解决、计算或锻炼。"
  },
  {
    "word": "worker",
    "phonetic": "/ˈwɜːkə(r)/",
    "pos": "n.",
    "meaning": "工人；工作者；员工",
    "forms": "work v./n. 工作；workforce n. 劳动力；workplace n. 工作场所",
    "family": [
      "work v./n. 工作",
      "workforce n. 劳动力",
      "workplace n. 工作场所"
    ],
    "collocations": [
      "office worker",
      "factory worker",
      "social worker"
    ],
    "collocationTranslations": [
      "办公室职员",
      "工厂工人",
      "社会工作者"
    ],
    "example": "The factory employs hundreds of workers.",
    "translation": "这家工厂雇用了数百名工人。",
    "note": "worker指从事某种工作的人；social worker表示社会工作者。"
  },
  {
    "word": "worldwide",
    "phonetic": "/ˌwɜːldˈwaɪd/",
    "pos": "adj./adv.",
    "meaning": "全世界的；遍及全球地",
    "forms": "world n. 世界；wide adj. 广泛的；worldwide adv. 在全世界",
    "family": [
      "world n. 世界",
      "wide adj. 广泛的",
      "worldwide adv. 在全世界"
    ],
    "collocations": [
      "worldwide attention",
      "worldwide market",
      "be known worldwide"
    ],
    "collocationTranslations": [
      "全球关注",
      "全球市场",
      "闻名世界"
    ],
    "example": "The news attracted worldwide attention.",
    "translation": "这条新闻引起了全球关注。",
    "note": "worldwide可作形容词或副词，表示遍及全世界。"
  },
  {
    "word": "worth",
    "phonetic": "/wɜːθ/",
    "pos": "adj./n./prep.",
    "meaning": "值得；价值；值……钱",
    "forms": "worthy adj. 值得尊敬的；worthwhile adj. 值得做的；worthless adj. 无价值的",
    "family": [
      "worthy adj. 值得尊敬的",
      "worthwhile adj. 值得做的",
      "worthless adj. 无价值的"
    ],
    "collocations": [
      "be worth doing",
      "be worth the money",
      "worth a try"
    ],
    "collocationTranslations": [
      "值得做某事",
      "物有所值",
      "值得一试"
    ],
    "example": "The book is worth reading.",
    "translation": "这本书值得一读。",
    "note": "be worth doing中worth后接动名词主动形式表示被动意义。"
  },
  {
    "word": "worthy",
    "phonetic": "/ˈwɜːði/",
    "pos": "adj.",
    "meaning": "值得的；值得尊敬的；配得上的",
    "forms": "worth n./adj. 价值；worthiness n. 价值；worthily adv. 值得地",
    "family": [
      "worth n./adj. 价值",
      "worthiness n. 价值",
      "worthily adv. 值得地"
    ],
    "collocations": [
      "be worthy of",
      "a worthy cause",
      "worthy of attention"
    ],
    "collocationTranslations": [
      "值得……",
      "值得支持的事业",
      "值得关注"
    ],
    "example": "Her work is worthy of praise.",
    "translation": "她的工作值得称赞。",
    "note": "be worthy of sth表示值得……；worthy与worth的结构不同。"
  },
  {
    "word": "write",
    "phonetic": "/raɪt/",
    "pos": "v.",
    "meaning": "写；写作；书写",
    "forms": "writer n. 作家；writing n. 写作；written adj. 书面的；wrote 过去式",
    "family": [
      "writer n. 作家",
      "writing n. 写作",
      "written adj. 书面的"
    ],
    "collocations": [
      "write a letter",
      "write down",
      "write about"
    ],
    "collocationTranslations": [
      "写一封信",
      "写下；记下",
      "写关于……的内容"
    ],
    "example": "Please write down the new words.",
    "translation": "请把这些新单词写下来。",
    "note": "write的过去式是wrote，过去分词是written；write down表示写下。"
  },
  {
    "word": "writer",
    "phonetic": "/ˈraɪtə(r)/",
    "pos": "n.",
    "meaning": "作家；作者；撰稿人",
    "forms": "write v. 写；writing n. 写作；written adj. 书面的",
    "family": [
      "write v. 写",
      "writing n. 写作",
      "written adj. 书面的"
    ],
    "collocations": [
      "a famous writer",
      "science writer",
      "screenwriter n. 编剧"
    ],
    "collocationTranslations": [
      "著名作家",
      "科学类作者",
      "编剧"
    ],
    "example": "The writer is working on a new novel.",
    "translation": "这位作家正在创作一部新小说。",
    "note": "writer可指书籍作者、记者或各类撰稿人。"
  },
  {
    "word": "writing",
    "phonetic": "/ˈraɪtɪŋ/",
    "pos": "n.",
    "meaning": "写作；书写；著作",
    "forms": "write v. 写；writer n. 作家；written adj. 书面的",
    "family": [
      "write v. 写",
      "writer n. 作家",
      "written adj. 书面的"
    ],
    "collocations": [
      "creative writing",
      "writing skills",
      "in writing"
    ],
    "collocationTranslations": [
      "创意写作",
      "写作技巧",
      "以书面形式"
    ],
    "example": "Writing regularly can improve your English.",
    "translation": "经常写作可以提高你的英语水平。",
    "note": "writing既可指写作活动，也可指书面作品；in writing表示以书面形式。"
  },
  {
    "word": "wrong",
    "phonetic": "/rɒŋ/",
    "pos": "adj./adv./n.",
    "meaning": "错误的；不正确地；不公正",
    "forms": "wrongly adv. 错误地；wrongdoing n. 不法行为；wrongful adj. 不正当的",
    "family": [
      "wrongly adv. 错误地",
      "wrongdoing n. 不法行为",
      "wrongful adj. 不正当的"
    ],
    "collocations": [
      "get sth. wrong",
      "go wrong",
      "wrong answer"
    ],
    "collocationTranslations": [
      "把某事弄错",
      "出错；发生故障",
      "错误答案"
    ],
    "example": "I got the answer wrong.",
    "translation": "我把答案弄错了。",
    "note": "wrong可作形容词、副词或名词；get sth. wrong表示把某事弄错。"
  },
  {
    "word": "youth",
    "phonetic": "/juːθ/",
    "pos": "n.",
    "meaning": "青年；青春；年轻人",
    "forms": "youthful adj. 年轻的；youthfully adv. 年轻地；youthfulness n. 青春",
    "family": [
      "youthful adj. 年轻的",
      "youthfully adv. 年轻地",
      "youthfulness n. 青春"
    ],
    "collocations": [
      "youth culture",
      "in one's youth",
      "youth employment"
    ],
    "collocationTranslations": [
      "青年文化",
      "在某人的青年时期",
      "青年就业"
    ],
    "example": "The festival celebrates youth culture.",
    "translation": "这个节日庆祝青年文化。",
    "note": "youth可指青年时期或年轻人群体；作集合概念时常用单数。"
  },
  {
    "word": "zone",
    "phonetic": "/zəʊn/",
    "pos": "n./v.",
    "meaning": "区域；地带；分区",
    "forms": "zonal adj. 区域的；zone out phr. 走神；time zone n. 时区",
    "family": [
      "zonal adj. 区域的",
      "zone out phr. 走神",
      "time zone n. 时区"
    ],
    "collocations": [
      "time zone",
      "danger zone",
      "in the zone"
    ],
    "collocationTranslations": [
      "时区",
      "危险区域",
      "状态极佳；全神贯注"
    ],
    "example": "Japan is in a different time zone from China.",
    "translation": "日本和中国处于不同的时区。",
    "note": "zone可指地理区域或功能区；time zone表示时区。"
  },
  {
    "word": "zero",
    "phonetic": "/ˈzɪərəʊ/",
    "pos": "num./n./v.",
    "meaning": "零；零度；归零",
    "forms": "zero-based adj. 从零开始的；zero out phr. 归零；zero-sum adj. 零和的",
    "family": [
      "zero-based adj. 从零开始的",
      "zero out phr. 归零",
      "zero-sum adj. 零和的"
    ],
    "collocations": [
      "zero tolerance",
      "below zero",
      "zero in on"
    ],
    "collocationTranslations": [
      "零容忍",
      "零度以下",
      "把注意力集中于"
    ],
    "example": "The temperature fell below zero.",
    "translation": "气温降到了零度以下。",
    "note": "zero既可作数字也可作名词；zero in on表示集中注意力于。"
  },
  {
    "word": "welfare",
    "phonetic": "/ˈwelfeə(r)/",
    "pos": "n.",
    "meaning": "福利；幸福；社会保障",
    "forms": "welfare state 福利国家；welfare worker 社会福利工作者；well-being n. 幸福",
    "family": [
      "welfare state 福利国家",
      "welfare worker 社会福利工作者",
      "well-being n. 幸福"
    ],
    "collocations": [
      "social welfare",
      "child welfare",
      "welfare system"
    ],
    "collocationTranslations": [
      "社会福利",
      "儿童福利",
      "福利制度"
    ],
    "example": "The policy aims to improve social welfare.",
    "translation": "这项政策旨在改善社会福利。",
    "note": "welfare指个人幸福或社会福利保障；well-being也表示身心健康和幸福。"
  },
  {
    "word": "qualify",
    "phonetic": "/ˈkwɒlɪfaɪ/",
    "pos": "v.",
    "meaning": "使合格；取得资格；符合条件",
    "forms": "qualification n. 资格；qualified adj. 合格的；qualifier n. 资格赛/限定词",
    "family": [
      "qualification n. 资格",
      "qualified adj. 合格的",
      "qualifier n. 资格赛/限定词"
    ],
    "collocations": [
      "qualify for",
      "be qualified to do",
      "qualify as"
    ],
    "collocationTranslations": [
      "取得……资格",
      "有资格做某事",
      "取得……身份/资格"
    ],
    "example": "She qualified for the final competition.",
    "translation": "她获得了参加决赛的资格。",
    "note": "qualify for表示取得参加某事的资格；be qualified to do表示有资格做某事。"
  },
  {
    "word": "qualification",
    "phonetic": "/ˌkwɒlɪfɪˈkeɪʃn/",
    "pos": "n.",
    "meaning": "资格；学历；条件",
    "forms": "qualify v. 使合格；qualified adj. 合格的；qualifying adj. 资格性的",
    "family": [
      "qualify v. 使合格",
      "qualified adj. 合格的",
      "qualifying adj. 资格性的"
    ],
    "collocations": [
      "academic qualifications",
      "professional qualification",
      "meet the qualifications"
    ],
    "collocationTranslations": [
      "学历；学术资历",
      "职业资格",
      "符合资格条件"
    ],
    "example": "The job requires professional qualifications.",
    "translation": "这份工作需要职业资格。",
    "note": "qualification常指学历、证书或任职资格。"
  },
  {
    "word": "queue",
    "phonetic": "/kjuː/",
    "pos": "n./v.",
    "meaning": "队伍；排队；排队等候",
    "forms": "queueing n. 排队；queued adj. 排队的；queue up 排队",
    "family": [
      "queueing n. 排队",
      "queued adj. 排队的",
      "queue up 排队"
    ],
    "collocations": [
      "queue for tickets",
      "join the queue",
      "queue up"
    ],
    "collocationTranslations": [
      "排队买票",
      "加入队伍",
      "排队"
    ],
    "example": "People queued for hours to enter the museum.",
    "translation": "人们排了好几个小时的队才进入博物馆。",
    "note": "queue作名词指队伍；queue up表示排队。"
  },
  {
    "word": "quotation",
    "phonetic": "/kwəʊˈteɪʃn/",
    "pos": "n.",
    "meaning": "引文；报价；引用",
    "forms": "quote v./n. 引用；quotation marks 引号；quoted adj. 引用的",
    "family": [
      "quote v./n. 引用",
      "quotation marks 引号",
      "quoted adj. 引用的"
    ],
    "collocations": [
      "quotation marks",
      "a direct quotation",
      "price quotation"
    ],
    "collocationTranslations": [
      "引号",
      "直接引语",
      "报价"
    ],
    "example": "Put quotation marks around the exact words.",
    "translation": "在原话两边加上引号。",
    "note": "quotation可指引文或报价；quotation marks表示引号。"
  },
  {
    "word": "reaction",
    "phonetic": "/riˈækʃn/",
    "pos": "n.",
    "meaning": "反应；回应；化学反应",
    "forms": "react v. 反应；reactive adj. 反应性的；reactionary adj./n. 反动的/保守派",
    "family": [
      "react v. 反应",
      "reactive adj. 反应性的",
      "reactionary adj./n. 反动的/保守派"
    ],
    "collocations": [
      "reaction to",
      "chemical reaction",
      "have a reaction"
    ],
    "collocationTranslations": [
      "对……的反应",
      "化学反应",
      "产生反应"
    ],
    "example": "What was his reaction to the news?",
    "translation": "他对这个消息有什么反应？",
    "note": "reaction to表示对……的反应；chemical reaction表示化学反应。"
  },
  {
    "word": "reality",
    "phonetic": "/riˈæləti/",
    "pos": "n.",
    "meaning": "现实；事实；真实情况",
    "forms": "real adj. 真实的；realize v. 意识到；realistic adj. 现实的",
    "family": [
      "real adj. 真实的",
      "realize v. 意识到",
      "realistic adj. 现实的"
    ],
    "collocations": [
      "in reality",
      "face reality",
      "virtual reality"
    ],
    "collocationTranslations": [
      "事实上；实际上",
      "面对现实",
      "虚拟现实"
    ],
    "example": "In reality, the task was much harder.",
    "translation": "实际上，这项任务难得多。",
    "note": "in reality常用于指出真实情况与想象不同。"
  },
  {
    "word": "reasonable",
    "phonetic": "/ˈriːznəbl/",
    "pos": "adj.",
    "meaning": "合理的；有道理的；适度的",
    "forms": "reason n./v. 原因；推理；reasonably adv. 合理地；unreasonable adj. 不合理的",
    "family": [
      "reason n./v. 原因",
      "推理",
      "reasonably adv. 合理地"
    ],
    "collocations": [
      "a reasonable price",
      "reasonable doubt",
      "be reasonable"
    ],
    "collocationTranslations": [
      "合理的价格",
      "合理怀疑",
      "讲道理；合理"
    ],
    "example": "The hotel offers rooms at a reasonable price.",
    "translation": "这家酒店以合理的价格提供客房。",
    "note": "reasonable可指价格适中，也可指观点或要求合理。"
  },
  {
    "word": "recover",
    "phonetic": "/rɪˈkʌvə(r)/",
    "pos": "v.",
    "meaning": "恢复；康复；重新获得；找回",
    "forms": "recovery n. 恢复；recoverable adj. 可恢复的；recovered adj. 康复的",
    "family": [
      "recovery n. 恢复",
      "recoverable adj. 可恢复的",
      "recovered adj. 康复的"
    ],
    "collocations": [
      "recover from illness",
      "recover one's strength",
      "recover lost data"
    ],
    "collocationTranslations": [
      "从疾病中康复",
      "恢复体力",
      "恢复丢失的数据"
    ],
    "example": "It took him weeks to recover from the illness.",
    "translation": "他花了几周才从疾病中康复。",
    "note": "recover from表示从疾病或困难中恢复；recover sth表示重新获得某物。"
  },
  {
    "word": "recovery",
    "phonetic": "/rɪˈkʌvəri/",
    "pos": "n.",
    "meaning": "恢复；康复；复苏",
    "forms": "recover v. 恢复；recovered adj. 康复的；recovery room n. 恢复室",
    "family": [
      "recover v. 恢复",
      "recovered adj. 康复的",
      "recovery room n. 恢复室"
    ],
    "collocations": [
      "economic recovery",
      "make a full recovery",
      "recovery from"
    ],
    "collocationTranslations": [
      "经济复苏",
      "完全康复",
      "从……中恢复"
    ],
    "example": "The patient is making a good recovery.",
    "translation": "病人正在顺利康复。",
    "note": "recovery可指健康恢复，也可指经济复苏。"
  },
  {
    "word": "reflect",
    "phonetic": "/rɪˈflekt/",
    "pos": "v.",
    "meaning": "反映；反射；认真思考",
    "forms": "reflection n. 反映；反思；reflective adj. 反思的；reflected adj. 反射的",
    "family": [
      "reflection n. 反映",
      "反思",
      "reflective adj. 反思的"
    ],
    "collocations": [
      "reflect on",
      "reflect light",
      "reflect the situation"
    ],
    "collocationTranslations": [
      "认真思考；反省",
      "反射光线",
      "反映情况"
    ],
    "example": "Take time to reflect on your mistakes.",
    "translation": "花点时间反思自己的错误。",
    "note": "reflect on表示认真思考；reflect light表示反射光线。"
  },
  {
    "word": "reflection",
    "phonetic": "/rɪˈflekʃn/",
    "pos": "n.",
    "meaning": "反映；倒影；反思；思考",
    "forms": "reflect v. 反映；reflective adj. 反思的；self-reflection n. 自我反思",
    "family": [
      "reflect v. 反映",
      "reflective adj. 反思的",
      "self-reflection n. 自我反思"
    ],
    "collocations": [
      "on reflection",
      "a reflection of",
      "self-reflection"
    ],
    "collocationTranslations": [
      "经过考虑后",
      "……的反映/体现",
      "自我反思"
    ],
    "example": "On reflection, I decided to accept the offer.",
    "translation": "经过考虑后，我决定接受这个提议。",
    "note": "on reflection表示经过考虑后；reflection也可指镜中的倒影。"
  },
  {
    "word": "refuse",
    "phonetic": "/rɪˈfjuːz/",
    "pos": "v.",
    "meaning": "拒绝；回绝；废弃物",
    "forms": "refusal n. 拒绝；refusing adj. 拒绝的；refuse n. 垃圾（另一读音）",
    "family": [
      "refusal n. 拒绝",
      "refusing adj. 拒绝的",
      "refuse n. 垃圾（另一读音）"
    ],
    "collocations": [
      "refuse to do",
      "refuse an offer",
      "refuse permission"
    ],
    "collocationTranslations": [
      "拒绝做某事",
      "拒绝提议",
      "拒绝许可"
    ],
    "example": "He refused to answer the question.",
    "translation": "他拒绝回答这个问题。",
    "note": "refuse to do表示拒绝做某事；refusal是名词。"
  },
  {
    "word": "regard",
    "phonetic": "/rɪˈɡɑːd/",
    "pos": "v./n.",
    "meaning": "认为；看待；尊重；问候",
    "forms": "regarding prep. 关于；regardless adv. 不管；regardful adj. 留意的",
    "family": [
      "regarding prep. 关于",
      "regardless adv. 不管",
      "regardful adj. 留意的"
    ],
    "collocations": [
      "regard A as B",
      "with regard to",
      "in this regard"
    ],
    "collocationTranslations": [
      "把A看作B",
      "关于；至于",
      "在这方面"
    ],
    "example": "Many people regard her as a leader.",
    "translation": "许多人把她看作一位领导者。",
    "note": "regard A as B表示把A看作B；with regard to表示关于。"
  },
  {
    "word": "regular",
    "phonetic": "/ˈreɡjələ(r)/",
    "pos": "adj./n.",
    "meaning": "有规律的；定期的；常规的；常客",
    "forms": "regularly adv. 定期地；regularity n. 规律性；irregular adj. 不规则的",
    "family": [
      "regularly adv. 定期地",
      "regularity n. 规律性",
      "irregular adj. 不规则的"
    ],
    "collocations": [
      "regular exercise",
      "on a regular basis",
      "regular customer"
    ],
    "collocationTranslations": [
      "定期锻炼",
      "定期地",
      "常客"
    ],
    "example": "Regular exercise is good for your health.",
    "translation": "定期锻炼有益健康。",
    "note": "regular可表示定期或有规律；on a regular basis表示定期地。"
  },
  {
    "word": "relate",
    "phonetic": "/rɪˈleɪt/",
    "pos": "v.",
    "meaning": "联系；讲述；理解；有关联",
    "forms": "relation n. 关系；related adj. 有关的；relationship n. 关系；relatively adv. 相对地",
    "family": [
      "relation n. 关系",
      "related adj. 有关的",
      "relationship n. 关系"
    ],
    "collocations": [
      "relate to",
      "relate A to B",
      "be related to"
    ],
    "collocationTranslations": [
      "与……有关；理解",
      "把A与B联系起来",
      "与……有关"
    ],
    "example": "The story relates to real events.",
    "translation": "这个故事与真实事件有关。",
    "note": "relate to可表示与……有关或理解某人；be related to表示与……有关。"
  },
  {
    "word": "relationship",
    "phonetic": "/rɪˈleɪʃnʃɪp/",
    "pos": "n.",
    "meaning": "关系；联系；人际关系",
    "forms": "relation n. 关系；relate v. 联系；related adj. 有关的",
    "family": [
      "relation n. 关系",
      "relate v. 联系",
      "related adj. 有关的"
    ],
    "collocations": [
      "build a relationship",
      "a close relationship",
      "relationship between A and B"
    ],
    "collocationTranslations": [
      "建立关系",
      "亲密关系",
      "A与B之间的关系"
    ],
    "example": "Trust is important in a close relationship.",
    "translation": "信任在亲密关系中很重要。",
    "note": "relationship常指人与人之间的关系，也可指事物之间的联系。"
  },
  {
    "word": "release",
    "phonetic": "/rɪˈliːs/",
    "pos": "v./n.",
    "meaning": "释放；放出；发布；发行",
    "forms": "released adj. 已发布的；releasee n. 被释放者；release date 发行日期",
    "family": [
      "released adj. 已发布的",
      "releasee n. 被释放者",
      "release date 发行日期"
    ],
    "collocations": [
      "release a statement",
      "release from prison",
      "release a new product"
    ],
    "collocationTranslations": [
      "发布声明",
      "从监狱释放",
      "推出新产品"
    ],
    "example": "The company will release a new phone soon.",
    "translation": "这家公司很快将推出一款新手机。",
    "note": "release可指释放人员、发布消息或发行产品。"
  },
  {
    "word": "remain",
    "phonetic": "/rɪˈmeɪn/",
    "pos": "v.",
    "meaning": "仍然；保持；剩余；留下",
    "forms": "remaining adj. 剩余的；remainder n. 剩余部分；remains n. 遗迹/遗体",
    "family": [
      "remaining adj. 剩余的",
      "remainder n. 剩余部分",
      "remains n. 遗迹/遗体"
    ],
    "collocations": [
      "remain calm",
      "remain unchanged",
      "the remaining time"
    ],
    "collocationTranslations": [
      "保持冷静",
      "仍然不变",
      "剩余时间"
    ],
    "example": "Please remain calm during the emergency.",
    "translation": "紧急情况下请保持冷静。",
    "note": "remain可作系动词，后接形容词；remaining表示剩余的。"
  },
  {
    "word": "remind",
    "phonetic": "/rɪˈmaɪnd/",
    "pos": "v.",
    "meaning": "提醒；使想起",
    "forms": "reminder n. 提醒物；reminded adj. 被提醒的；reminding adj. 提醒的",
    "family": [
      "reminder n. 提醒物",
      "reminded adj. 被提醒的",
      "reminding adj. 提醒的"
    ],
    "collocations": [
      "remind sb. to do",
      "remind sb. of",
      "remind sb. that"
    ],
    "collocationTranslations": [
      "提醒某人做某事",
      "使某人想起……",
      "提醒某人……"
    ],
    "example": "Please remind me to call my mother.",
    "translation": "请提醒我给妈妈打电话。",
    "note": "remind sb. to do表示提醒某人做某事；remind sb. of sth表示使某人想起某事。"
  },
  {
    "word": "remove",
    "phonetic": "/rɪˈmuːv/",
    "pos": "v.",
    "meaning": "移除；去掉；搬走；开除",
    "forms": "removal n. 移除；removable adj. 可移动的；removed adj. 隔开的",
    "family": [
      "removal n. 移除",
      "removable adj. 可移动的",
      "removed adj. 隔开的"
    ],
    "collocations": [
      "remove a file",
      "remove from",
      "remove the cover"
    ],
    "collocationTranslations": [
      "删除文件",
      "从……移除",
      "取下盖子"
    ],
    "example": "Please remove your shoes before entering.",
    "translation": "进入前请脱鞋。",
    "note": "remove表示把某物从某处移走；remove A from B表示把A从B中移除。"
  },
  {
    "word": "replace",
    "phonetic": "/rɪˈpleɪs/",
    "pos": "v.",
    "meaning": "代替；替换；放回",
    "forms": "replacement n. 替换物；replaceable adj. 可替换的；replaced adj. 被替换的",
    "family": [
      "replacement n. 替换物",
      "replaceable adj. 可替换的",
      "replaced adj. 被替换的"
    ],
    "collocations": [
      "replace A with B",
      "replace a battery",
      "replace the old system"
    ],
    "collocationTranslations": [
      "用B替换A",
      "更换电池",
      "替换旧系统"
    ],
    "example": "We need to replace the broken screen.",
    "translation": "我们需要更换坏掉的屏幕。",
    "note": "replace A with B表示用B替换A；不说replace A by B。"
  },
  {
    "word": "represent",
    "phonetic": "/ˌreprɪˈzent/",
    "pos": "v.",
    "meaning": "代表；象征；表现；描绘",
    "forms": "representative n./adj. 代表；representation n. 代表；representational adj. 具象的",
    "family": [
      "representative n./adj. 代表",
      "representation n. 代表",
      "representational adj. 具象的"
    ],
    "collocations": [
      "represent a country",
      "represent an idea",
      "be represented by"
    ],
    "collocationTranslations": [
      "代表一个国家",
      "体现一种观点",
      "由……代表"
    ],
    "example": "She will represent our school in the competition.",
    "translation": "她将代表我们学校参加比赛。",
    "note": "represent可指代表某人或机构，也可表示象征或体现。"
  },
  {
    "word": "request",
    "phonetic": "/rɪˈkwest/",
    "pos": "n./v.",
    "meaning": "请求；要求；请求得到",
    "forms": "requester n. 请求者；requested adj. 被要求的；request for 请求",
    "family": [
      "requester n. 请求者",
      "requested adj. 被要求的",
      "request for 请求"
    ],
    "collocations": [
      "make a request",
      "request sb. to do",
      "at sb.'s request"
    ],
    "collocationTranslations": [
      "提出请求",
      "请求某人做某事",
      "应某人的要求"
    ],
    "example": "The teacher made a request for silence.",
    "translation": "老师要求保持安静。",
    "note": "request可作名词或动词；at sb.'s request表示应某人的要求。"
  },
  {
    "word": "require",
    "phonetic": "/rɪˈkwaɪə(r)/",
    "pos": "v.",
    "meaning": "需要；要求；规定",
    "forms": "requirement n. 要求；required adj. 必需的；requirement-based adj. 基于要求的",
    "family": [
      "requirement n. 要求",
      "required adj. 必需的",
      "requirement-based adj. 基于要求的"
    ],
    "collocations": [
      "require sb. to do",
      "require attention",
      "be required to do"
    ],
    "collocationTranslations": [
      "要求某人做某事",
      "需要注意",
      "被要求做某事"
    ],
    "example": "The job requires you to speak English.",
    "translation": "这份工作要求你会说英语。",
    "note": "require后可接名词、动名词或宾语加to do；requirement是名词。"
  },
  {
    "word": "research",
    "phonetic": "/rɪˈsɜːtʃ/",
    "pos": "n./v.",
    "meaning": "研究；调查；探究",
    "forms": "researcher n. 研究人员；research-based adj. 基于研究的；researching n. 研究",
    "family": [
      "researcher n. 研究人员",
      "research-based adj. 基于研究的",
      "researching n. 研究"
    ],
    "collocations": [
      "conduct research",
      "research into",
      "research findings"
    ],
    "collocationTranslations": [
      "开展研究",
      "研究……",
      "研究成果"
    ],
    "example": "The team conducted research into climate change.",
    "translation": "团队开展了关于气候变化的研究。",
    "note": "research作名词通常不可数；conduct research表示开展研究。"
  },
  {
    "word": "resource",
    "phonetic": "/rɪˈsɔːs/",
    "pos": "n.",
    "meaning": "资源；资料；办法",
    "forms": "resourceful adj. 足智多谋的；resourcefully adv. 机智地；resourcing n. 资源配置",
    "family": [
      "resourceful adj. 足智多谋的",
      "resourcefully adv. 机智地",
      "resourcing n. 资源配置"
    ],
    "collocations": [
      "natural resources",
      "learning resources",
      "resource management"
    ],
    "collocationTranslations": [
      "自然资源",
      "学习资源",
      "资源管理"
    ],
    "example": "Water is one of our most important natural resources.",
    "translation": "水是我们最重要的自然资源之一。",
    "note": "resource可指自然资源、学习资料或解决问题的手段。"
  },
  {
    "word": "respond",
    "phonetic": "/rɪˈspɒnd/",
    "pos": "v.",
    "meaning": "回应；回答；作出反应",
    "forms": "response n. 回应；respondent n. 回答者；responsive adj. 反应积极的",
    "family": [
      "response n. 回应",
      "respondent n. 回答者",
      "responsive adj. 反应积极的"
    ],
    "collocations": [
      "respond to a question",
      "respond quickly",
      "respond with"
    ],
    "collocationTranslations": [
      "回答问题",
      "迅速回应",
      "以……回应"
    ],
    "example": "She responded to the email immediately.",
    "translation": "她立即回复了邮件。",
    "note": "respond是不及物动词，后接to；response是名词。"
  },
  {
    "word": "response",
    "phonetic": "/rɪˈspɒns/",
    "pos": "n.",
    "meaning": "回应；答复；反应",
    "forms": "respond v. 回应；responsive adj. 反应积极的；respondent n. 回答者",
    "family": [
      "respond v. 回应",
      "responsive adj. 反应积极的",
      "respondent n. 回答者"
    ],
    "collocations": [
      "in response to",
      "a positive response",
      "response to treatment"
    ],
    "collocationTranslations": [
      "作为对……的回应",
      "积极回应",
      "对治疗的反应"
    ],
    "example": "The school acted in response to students' concerns.",
    "translation": "学校针对学生的担忧采取了行动。",
    "note": "response to表示对……的回应；in response to表示作为对……的回应。"
  },
  {
    "word": "responsibility",
    "phonetic": "/rɪˌspɒnsəˈbɪləti/",
    "pos": "n.",
    "meaning": "责任；职责；责任心",
    "forms": "responsible adj. 负责的；responsibly adv. 负责地；irresponsible adj. 不负责任的",
    "family": [
      "responsible adj. 负责的",
      "responsibly adv. 负责地",
      "irresponsible adj. 不负责任的"
    ],
    "collocations": [
      "take responsibility for",
      "a sense of responsibility",
      "be a responsibility"
    ],
    "collocationTranslations": [
      "对……承担责任",
      "责任感",
      "是一项职责"
    ],
    "example": "Everyone should take responsibility for their actions.",
    "translation": "每个人都应该为自己的行为负责。",
    "note": "take responsibility for表示对……负责；responsibility通常不可数或作可数职责。"
  },
  {
    "word": "responsible",
    "phonetic": "/rɪˈspɒnsəbl/",
    "pos": "adj.",
    "meaning": "负责的；有责任的；可靠的",
    "forms": "responsibility n. 责任；responsibly adv. 负责地；irresponsible adj. 不负责任的",
    "family": [
      "responsibility n. 责任",
      "responsibly adv. 负责地",
      "irresponsible adj. 不负责任的"
    ],
    "collocations": [
      "be responsible for",
      "a responsible person",
      "socially responsible"
    ],
    "collocationTranslations": [
      "对……负责",
      "有责任心的人",
      "承担社会责任的"
    ],
    "example": "Parents are responsible for their children.",
    "translation": "父母对自己的孩子负有责任。",
    "note": "be responsible for表示对……负责或是……的原因。"
  },
  {
    "word": "result",
    "phonetic": "/rɪˈzʌlt/",
    "pos": "n./v.",
    "meaning": "结果；成绩；导致；产生",
    "forms": "resulting adj. 因此产生的；resultant adj. 作为结果的；resultant n. 合力",
    "family": [
      "resulting adj. 因此产生的",
      "resultant adj. 作为结果的",
      "resultant n. 合力"
    ],
    "collocations": [
      "as a result",
      "result in",
      "result from"
    ],
    "collocationTranslations": [
      "因此；结果",
      "导致；造成",
      "由……引起"
    ],
    "example": "The heavy rain resulted in flooding.",
    "translation": "大雨导致了洪水。",
    "note": "result in表示导致；result from表示由……引起；as a result表示因此。"
  },
  {
    "word": "review",
    "phonetic": "/rɪˈvjuː/",
    "pos": "n./v.",
    "meaning": "复习；回顾；评论；审查",
    "forms": "reviewer n. 评论者；reviewing n. 复习；reviewable adj. 可复审的",
    "family": [
      "reviewer n. 评论者",
      "reviewing n. 复习",
      "reviewable adj. 可复审的"
    ],
    "collocations": [
      "review for an exam",
      "a book review",
      "under review"
    ],
    "collocationTranslations": [
      "为考试复习",
      "书评",
      "在审查中"
    ],
    "example": "I need to review the lesson before the test.",
    "translation": "考试前我需要复习这一课。",
    "note": "review可表示复习、回顾或评论；a review of表示对……的评论/回顾。"
  },
  {
    "word": "revise",
    "phonetic": "/rɪˈvaɪz/",
    "pos": "v.",
    "meaning": "修改；修订；复习",
    "forms": "revision n. 修改；复习；revised adj. 修订后的；revisable adj. 可修订的",
    "family": [
      "revision n. 修改",
      "复习",
      "revised adj. 修订后的"
    ],
    "collocations": [
      "revise a plan",
      "revise for an exam",
      "revise a draft"
    ],
    "collocationTranslations": [
      "修改计划",
      "为考试复习",
      "修改草稿"
    ],
    "example": "You should revise your notes regularly.",
    "translation": "你应该定期复习笔记。",
    "note": "英式英语中revise常表示复习；美式英语常用review。"
  },
  {
    "word": "reward",
    "phonetic": "/rɪˈwɔːd/",
    "pos": "n./v.",
    "meaning": "奖励；回报；报酬",
    "forms": "rewarding adj. 有意义的；rewarded adj. 得到奖励的；rewardingly adv. 有回报地",
    "family": [
      "rewarding adj. 有意义的",
      "rewarded adj. 得到奖励的",
      "rewardingly adv. 有回报地"
    ],
    "collocations": [
      "a reward for",
      "reward sb. with",
      "rewarding experience"
    ],
    "collocationTranslations": [
      "对……的奖励",
      "用……奖励某人",
      "有意义的经历"
    ],
    "example": "Hard work brings its own rewards.",
    "translation": "努力本身就会带来回报。",
    "note": "reward sb. with sth表示用某物奖励某人；rewarding形容事情有收获。"
  },
  {
    "word": "risk",
    "phonetic": "/rɪsk/",
    "pos": "n./v.",
    "meaning": "风险；危险；冒险",
    "forms": "risky adj. 有风险的；riskily adv. 冒险地；risk-taker n. 冒险者",
    "family": [
      "risky adj. 有风险的",
      "riskily adv. 冒险地",
      "risk-taker n. 冒险者"
    ],
    "collocations": [
      "at risk",
      "take a risk",
      "risk doing sth."
    ],
    "collocationTranslations": [
      "处于危险中",
      "冒险",
      "冒险做某事"
    ],
    "example": "You should not risk losing all your savings.",
    "translation": "你不应该冒着失去全部积蓄的风险。",
    "note": "risk doing sth后接动名词；at risk表示处于危险中。"
  },
  {
    "word": "role",
    "phonetic": "/rəʊl/",
    "pos": "n.",
    "meaning": "角色；作用；职责",
    "forms": "role-play n./v. 角色扮演；role model n. 榜样；role-playing adj. 角色扮演的",
    "family": [
      "role-play n./v. 角色扮演",
      "role model n. 榜样",
      "role-playing adj. 角色扮演的"
    ],
    "collocations": [
      "play a role in",
      "the role of",
      "a leading role"
    ],
    "collocationTranslations": [
      "在……中发挥作用",
      "……的角色",
      "主导角色"
    ],
    "example": "Education plays an important role in society.",
    "translation": "教育在社会中发挥重要作用。",
    "note": "play a role in表示在……中发挥作用；role model表示榜样。"
  },
  {
    "word": "routine",
    "phonetic": "/ruːˈtiːn/",
    "pos": "n./adj.",
    "meaning": "常规；惯例；日常的",
    "forms": "routinely adv. 例行地；routine-based adj. 按常规的；daily routine 日常安排",
    "family": [
      "routinely adv. 例行地",
      "routine-based adj. 按常规的",
      "daily routine 日常安排"
    ],
    "collocations": [
      "daily routine",
      "follow a routine",
      "routine check"
    ],
    "collocationTranslations": [
      "日常安排",
      "遵循惯例",
      "例行检查"
    ],
    "example": "Exercise is part of my daily routine.",
    "translation": "锻炼是我日常生活的一部分。",
    "note": "routine可作名词或形容词；daily routine表示日常安排。"
  },
  {
    "word": "rule",
    "phonetic": "/ruːl/",
    "pos": "n./v.",
    "meaning": "规则；规定；统治；裁定",
    "forms": "ruler n. 统治者；尺子；ruling n. 裁决；ruling adj. 统治的",
    "family": [
      "ruler n. 统治者",
      "尺子",
      "ruling n. 裁决"
    ],
    "collocations": [
      "follow the rules",
      "break a rule",
      "rule out"
    ],
    "collocationTranslations": [
      "遵守规则",
      "违反规则",
      "排除；不予考虑"
    ],
    "example": "All students must follow the school rules.",
    "translation": "所有学生都必须遵守校规。",
    "note": "rule可指规则或统治；rule out表示排除某种可能。"
  },
  {
    "word": "rural",
    "phonetic": "/ˈrʊərəl/",
    "pos": "adj.",
    "meaning": "农村的；乡村的",
    "forms": "rurally adv. 在农村；rurality n. 乡村特征；rural area 农村地区",
    "family": [
      "rurally adv. 在农村",
      "rurality n. 乡村特征",
      "rural area 农村地区"
    ],
    "collocations": [
      "rural areas",
      "rural development",
      "rural life"
    ],
    "collocationTranslations": [
      "农村地区",
      "农村发展",
      "乡村生活"
    ],
    "example": "Many people are moving from rural areas to cities.",
    "translation": "许多人正从农村地区迁往城市。",
    "note": "rural与urban（城市的）相对。"
  },
  {
    "word": "rush",
    "phonetic": "/rʌʃ/",
    "pos": "v./n.",
    "meaning": "冲；奔；匆忙；繁忙时段",
    "forms": "rushed adj. 匆忙的；rushing n. 冲刺；rush hour 高峰时段",
    "family": [
      "rushed adj. 匆忙的",
      "rushing n. 冲刺",
      "rush hour 高峰时段"
    ],
    "collocations": [
      "rush to do",
      "in a rush",
      "rush hour"
    ],
    "collocationTranslations": [
      "赶紧做某事",
      "匆忙；急急忙忙",
      "交通高峰时段"
    ],
    "example": "Don't rush to make a decision.",
    "translation": "不要急着作决定。",
    "note": "rush to do表示急于做某事；in a rush表示匆忙。"
  },
  {
    "word": "sample",
    "phonetic": "/ˈsɑːmpl/",
    "pos": "n./v.",
    "meaning": "样本；样品；抽样；品尝",
    "forms": "sampling n. 抽样；sampled adj. 抽样的；sampler n. 取样器",
    "family": [
      "sampling n. 抽样",
      "sampled adj. 抽样的",
      "sampler n. 取样器"
    ],
    "collocations": [
      "a sample of",
      "take a sample",
      "sample survey"
    ],
    "collocationTranslations": [
      "……的样本",
      "取样",
      "抽样调查"
    ],
    "example": "The scientist tested a sample of the water.",
    "translation": "科学家检测了一份水样。",
    "note": "sample可作名词或动词；a sample of表示……的样本。"
  },
  {
    "word": "sensitive",
    "phonetic": "/ˈsensətɪv/",
    "pos": "adj.",
    "meaning": "敏感的；灵敏的；易受影响的",
    "forms": "sensitivity n. 敏感性；sensitively adv. 敏感地；insensitive adj. 不敏感的",
    "family": [
      "sensitivity n. 敏感性",
      "sensitively adv. 敏感地",
      "insensitive adj. 不敏感的"
    ],
    "collocations": [
      "be sensitive to",
      "sensitive information",
      "highly sensitive"
    ],
    "collocationTranslations": [
      "对……敏感",
      "敏感信息",
      "高度敏感的"
    ],
    "example": "Some people are sensitive to cold weather.",
    "translation": "有些人对寒冷天气很敏感。",
    "note": "be sensitive to表示对……敏感；sensitive information表示敏感信息。"
  },
  {
    "word": "separate",
    "phonetic": "/ˈsepərət/",
    "pos": "adj./v.",
    "meaning": "分开的；独立的；分离；分开",
    "forms": "separately adv. 分别地；separation n. 分离；separable adj. 可分开的",
    "family": [
      "separately adv. 分别地",
      "separation n. 分离",
      "separable adj. 可分开的"
    ],
    "collocations": [
      "separate A from B",
      "separate rooms",
      "keep separate"
    ],
    "collocationTranslations": [
      "把A与B分开",
      "独立房间",
      "分开存放"
    ],
    "example": "Please separate the white clothes from the dark ones.",
    "translation": "请把白色衣服和深色衣服分开。",
    "note": "separate A from B表示把A与B分开；separate可作形容词或动词。"
  },
  {
    "word": "series",
    "phonetic": "/ˈsɪəriːz/",
    "pos": "n.",
    "meaning": "系列；连续；丛书；剧集",
    "forms": "serial adj. 连续的；serially adv. 连续地；series of 一系列",
    "family": [
      "serial adj. 连续的",
      "serially adv. 连续地",
      "series of 一系列"
    ],
    "collocations": [
      "a series of events",
      "TV series",
      "in a series"
    ],
    "collocationTranslations": [
      "一系列事件",
      "电视剧集",
      "连续地；按顺序"
    ],
    "example": "The school organized a series of activities.",
    "translation": "学校组织了一系列活动。",
    "note": "series单复数同形；a series of后接复数名词。"
  },
  {
    "word": "settlement",
    "phonetic": "/ˈsetlmənt/",
    "pos": "n.",
    "meaning": "解决；定居点；协议；殖民地",
    "forms": "settle v. 解决；settler n. 定居者；settled adj. 稳定的",
    "family": [
      "settle v. 解决",
      "settler n. 定居者",
      "settled adj. 稳定的"
    ],
    "collocations": [
      "reach a settlement",
      "a small settlement",
      "settlement agreement"
    ],
    "collocationTranslations": [
      "达成和解",
      "一个小型定居点",
      "和解协议"
    ],
    "example": "The two sides reached a settlement.",
    "translation": "双方达成了和解。",
    "note": "settlement可指争端解决、协议或定居点。"
  },
  {
    "word": "shelter",
    "phonetic": "/ˈʃeltə(r)/",
    "pos": "n./v.",
    "meaning": "庇护所；避难；保护；躲避",
    "forms": "sheltered adj. 受保护的；sheltering adj. 遮蔽的；shelterless adj. 无家可归的",
    "family": [
      "sheltered adj. 受保护的",
      "sheltering adj. 遮蔽的",
      "shelterless adj. 无家可归的"
    ],
    "collocations": [
      "seek shelter",
      "take shelter from",
      "homeless shelter"
    ],
    "collocationTranslations": [
      "寻求庇护",
      "躲避……",
      "无家可归者收容所"
    ],
    "example": "They took shelter from the rain.",
    "translation": "他们躲雨去了。",
    "note": "take shelter from表示躲避风雨或危险；shelter也可作动词。"
  },
  {
    "word": "sign",
    "phonetic": "/saɪn/",
    "pos": "n./v.",
    "meaning": "标志；迹象；签名；签署",
    "forms": "signal n./v. 信号；signature n. 签名；signing n. 签署",
    "family": [
      "signal n./v. 信号",
      "signature n. 签名",
      "signing n. 签署"
    ],
    "collocations": [
      "sign a contract",
      "a sign of",
      "sign up for"
    ],
    "collocationTranslations": [
      "签合同",
      "……的迹象",
      "报名参加"
    ],
    "example": "She signed up for an English course.",
    "translation": "她报名参加了一门英语课程。",
    "note": "sign up for表示报名参加；sign a contract表示签署合同。"
  },
  {
    "word": "signal",
    "phonetic": "/ˈsɪɡnəl/",
    "pos": "n./v./adj.",
    "meaning": "信号；暗号；示意；显著的",
    "forms": "signaling n. 信号传递；signalled 过去式（英式）；signaler n. 信号员",
    "family": [
      "signaling n. 信号传递",
      "signalled 过去式（英式）",
      "signaler n. 信号员"
    ],
    "collocations": [
      "send a signal",
      "traffic signal",
      "signal to sb."
    ],
    "collocationTranslations": [
      "发送信号",
      "交通信号灯",
      "向某人示意"
    ],
    "example": "The driver ignored the traffic signal.",
    "translation": "司机没有理会交通信号灯。",
    "note": "signal可作名词、动词或形容词；traffic signal表示交通信号灯。"
  },
  {
    "word": "similarity",
    "phonetic": "/ˌsɪməˈlærəti/",
    "pos": "n.",
    "meaning": "相似；相似之处；类似性",
    "forms": "similar adj. 相似的；similarly adv. 同样地；dissimilarity n. 不同点",
    "family": [
      "similar adj. 相似的",
      "similarly adv. 同样地",
      "dissimilarity n. 不同点"
    ],
    "collocations": [
      "similarity between A and B",
      "share similarities",
      "a striking similarity"
    ],
    "collocationTranslations": [
      "A与B之间的相似之处",
      "有相似之处",
      "惊人的相似"
    ],
    "example": "There are many similarities between the two stories.",
    "translation": "这两个故事有许多相似之处。",
    "note": "similarity between表示两者之间的相似之处；similar是形容词。"
  },
  {
    "word": "simply",
    "phonetic": "/ˈsɪmpli/",
    "pos": "adv.",
    "meaning": "简单地；仅仅；简直",
    "forms": "simple adj. 简单的；simplicity n. 简单；simplify v. 简化",
    "family": [
      "simple adj. 简单的",
      "simplicity n. 简单",
      "simplify v. 简化"
    ],
    "collocations": [
      "put simply",
      "simply because",
      "simply put"
    ],
    "collocationTranslations": [
      "简单来说",
      "仅仅因为",
      "简而言之"
    ],
    "example": "Put simply, we need more time.",
    "translation": "简单来说，我们需要更多时间。",
    "note": "simply可表示简单地或仅仅；put simply表示简单来说。"
  },
  {
    "word": "situation",
    "phonetic": "/ˌsɪtʃuˈeɪʃn/",
    "pos": "n.",
    "meaning": "情况；形势；处境；位置",
    "forms": "situational adj. 情境的；situate v. 使位于；situated adj. 位于……的",
    "family": [
      "situational adj. 情境的",
      "situate v. 使位于",
      "situated adj. 位于……的"
    ],
    "collocations": [
      "in this situation",
      "a difficult situation",
      "under the situation"
    ],
    "collocationTranslations": [
      "在这种情况下",
      "困难的处境",
      "在当前形势下"
    ],
    "example": "We must stay calm in this situation.",
    "translation": "在这种情况下我们必须保持冷静。",
    "note": "in this situation表示在这种情况下；situation常指具体处境。"
  },
  {
    "word": "skill",
    "phonetic": "/skɪl/",
    "pos": "n.",
    "meaning": "技能；技巧；熟练",
    "forms": "skilled adj. 熟练的；skillful adj. 灵巧的；skillfully adv. 熟练地",
    "family": [
      "skilled adj. 熟练的",
      "skillful adj. 灵巧的",
      "skillfully adv. 熟练地"
    ],
    "collocations": [
      "develop a skill",
      "communication skills",
      "a skilled worker"
    ],
    "collocationTranslations": [
      "培养一项技能",
      "沟通技巧",
      "熟练工人"
    ],
    "example": "Good communication skills are important.",
    "translation": "良好的沟通技巧很重要。",
    "note": "skill常用复数skills表示综合技能；skilled表示熟练的。"
  },
  {
    "word": "society",
    "phonetic": "/səˈsaɪəti/",
    "pos": "n.",
    "meaning": "社会；社团；协会",
    "forms": "social adj. 社会的；socially adv. 社会上；sociable adj. 善于交际的",
    "family": [
      "social adj. 社会的",
      "socially adv. 社会上",
      "sociable adj. 善于交际的"
    ],
    "collocations": [
      "modern society",
      "society as a whole",
      "social problems"
    ],
    "collocationTranslations": [
      "现代社会",
      "整个社会",
      "社会问题"
    ],
    "example": "Technology plays an important role in modern society.",
    "translation": "科技在现代社会中发挥着重要作用。",
    "note": "society可指社会整体或协会；social是形容词。"
  },
  {
    "word": "solution",
    "phonetic": "/səˈluːʃn/",
    "pos": "n.",
    "meaning": "解决办法；答案；溶液",
    "forms": "solve v. 解决；solvable adj. 可解决的；solution-based adj. 以解决方案为基础的",
    "family": [
      "solve v. 解决",
      "solvable adj. 可解决的",
      "solution-based adj. 以解决方案为基础的"
    ],
    "collocations": [
      "find a solution to",
      "a practical solution",
      "solution to a problem"
    ],
    "collocationTranslations": [
      "找到……的解决办法",
      "切实可行的解决方案",
      "问题的解决办法"
    ],
    "example": "We need to find a solution to this problem.",
    "translation": "我们需要找到这个问题的解决办法。",
    "note": "solution to表示……的解决办法；solve是动词。"
  },
  {
    "word": "typically",
    "phonetic": "/ˈtɪpɪkli/",
    "pos": "adv.",
    "meaning": "通常；典型地；一般地",
    "forms": "typical adj. 典型的；type n. 类型；typicality n. 典型性",
    "family": [
      "typical adj. 典型的",
      "type n. 类型",
      "typicality n. 典型性"
    ],
    "collocations": [
      "typically found",
      "typically used",
      "as is typically the case"
    ],
    "collocationTranslations": [
      "通常可以发现",
      "通常使用",
      "正如通常的情况"
    ],
    "example": "This bird is typically found in wetlands.",
    "translation": "这种鸟通常生活在湿地。",
    "note": "typically是副词，表示通常或具有典型特征地。"
  },
  {
    "word": "ultimately",
    "phonetic": "/ˈʌltɪmətli/",
    "pos": "adv.",
    "meaning": "最终；根本上；归根结底",
    "forms": "ultimate adj. 最终的；ultimatum n. 最后通牒；ultimately adv. 最终",
    "family": [
      "ultimate adj. 最终的",
      "ultimatum n. 最后通牒",
      "ultimately adv. 最终"
    ],
    "collocations": [
      "ultimately lead to",
      "ultimately responsible",
      "ultimately successful"
    ],
    "collocationTranslations": [
      "最终导致",
      "负有最终责任",
      "最终成功"
    ],
    "example": "Hard work will ultimately bring results.",
    "translation": "努力最终会带来成果。",
    "note": "ultimately常用于总结最终结果或根本原因。"
  },
  {
    "word": "unable",
    "phonetic": "/ʌnˈeɪbl/",
    "pos": "adj.",
    "meaning": "不能的；不会的；无法做到的",
    "forms": "able adj. 能够的；ability n. 能力；inability n. 无能力",
    "family": [
      "able adj. 能够的",
      "ability n. 能力",
      "inability n. 无能力"
    ],
    "collocations": [
      "be unable to do",
      "unable to attend",
      "remain unable"
    ],
    "collocationTranslations": [
      "无法做某事",
      "无法出席",
      "仍然不能"
    ],
    "example": "I was unable to attend the meeting.",
    "translation": "我无法参加这次会议。",
    "note": "be unable to do表示不能做某事；unable是able的反义词。"
  },
  {
    "word": "unaware",
    "phonetic": "/ˌʌnəˈweə(r)/",
    "pos": "adj.",
    "meaning": "不知道的；未察觉的",
    "forms": "aware adj. 意识到的；awareness n. 意识；unawareness n. 未察觉",
    "family": [
      "aware adj. 意识到的",
      "awareness n. 意识",
      "unawareness n. 未察觉"
    ],
    "collocations": [
      "be unaware of",
      "remain unaware",
      "unaware that"
    ],
    "collocationTranslations": [
      "没有意识到……",
      "仍未察觉",
      "不知道……"
    ],
    "example": "He was unaware of the danger.",
    "translation": "他没有意识到危险。",
    "note": "be unaware of表示没有意识到某事；aware的反义词是unaware。"
  },
  {
    "word": "uncertain",
    "phonetic": "/ʌnˈsɜːtn/",
    "pos": "adj.",
    "meaning": "不确定的；没有把握的；易变的",
    "forms": "uncertainty n. 不确定性；certain adj. 确定的；certainly adv. 当然",
    "family": [
      "uncertainty n. 不确定性",
      "certain adj. 确定的",
      "certainly adv. 当然"
    ],
    "collocations": [
      "be uncertain about",
      "uncertain future",
      "remain uncertain"
    ],
    "collocationTranslations": [
      "对……不确定",
      "不确定的未来",
      "仍不确定"
    ],
    "example": "The result is still uncertain.",
    "translation": "结果仍不确定。",
    "note": "be uncertain about表示对某事没有把握；certain的反义词是uncertain。"
  },
  {
    "word": "uncertainty",
    "phonetic": "/ʌnˈsɜːtnti/",
    "pos": "n.",
    "meaning": "不确定；疑惑；不确定因素",
    "forms": "uncertain adj. 不确定的；certain adj. 确定的；certainty n. 确定性",
    "family": [
      "uncertain adj. 不确定的",
      "certain adj. 确定的",
      "certainty n. 确定性"
    ],
    "collocations": [
      "face uncertainty",
      "a sense of uncertainty",
      "reduce uncertainty"
    ],
    "collocationTranslations": [
      "面对不确定性",
      "不确定感",
      "减少不确定性"
    ],
    "example": "People often feel stress in times of uncertainty.",
    "translation": "在不确定时期，人们常常会感到压力。",
    "note": "uncertainty是名词，可指状态或具体的不确定因素。"
  },
  {
    "word": "uncover",
    "phonetic": "/ʌnˈkʌvə(r)/",
    "pos": "v.",
    "meaning": "揭露；发现；揭开",
    "forms": "uncovered adj. 被揭开的；uncovering n. 揭露；cover v./n. 覆盖",
    "family": [
      "uncovered adj. 被揭开的",
      "uncovering n. 揭露",
      "cover v./n. 覆盖"
    ],
    "collocations": [
      "uncover the truth",
      "uncover a problem",
      "uncover evidence"
    ],
    "collocationTranslations": [
      "揭露真相",
      "发现问题",
      "发现证据"
    ],
    "example": "The investigation uncovered new evidence.",
    "translation": "调查发现了新的证据。",
    "note": "uncover强调揭开原本隐藏的事物或事实。"
  },
  {
    "word": "undergo",
    "phonetic": "/ˌʌndəˈɡəʊ/",
    "pos": "v.",
    "meaning": "经历；经受；接受（变化或治疗）",
    "forms": "underwent 过去式；undergone 过去分词；undergoing 现在分词",
    "family": [
      "underwent 过去式",
      "undergone 过去分词",
      "undergoing 现在分词"
    ],
    "collocations": [
      "undergo treatment",
      "undergo changes",
      "undergo training"
    ],
    "collocationTranslations": [
      "接受治疗",
      "经历变化",
      "接受培训"
    ],
    "example": "The building will undergo major repairs.",
    "translation": "这栋建筑将进行大规模维修。",
    "note": "undergo是不规则动词：undergo—underwent—undergone。"
  },
  {
    "word": "underline",
    "phonetic": "/ˌʌndəˈlaɪn/",
    "pos": "v./n.",
    "meaning": "在……下画线；强调；下划线",
    "forms": "underlined adj. 加下划线的；underlining n. 下划线；underline v. 强调",
    "family": [
      "underlined adj. 加下划线的",
      "underlining n. 下划线",
      "underline v. 强调"
    ],
    "collocations": [
      "underline a word",
      "underline the importance of",
      "double underline"
    ],
    "collocationTranslations": [
      "给一个单词画下划线",
      "强调……的重要性",
      "双下划线"
    ],
    "example": "The report underlines the need for action.",
    "translation": "这份报告强调了采取行动的必要性。",
    "note": "underline既可指画线，也可比喻强调某事的重要性。"
  },
  {
    "word": "uniform",
    "phonetic": "/ˈjuːnɪfɔːm/",
    "pos": "n./adj.",
    "meaning": "制服；统一的；一致的",
    "forms": "uniformity n. 一致性；uniformly adv. 一致地；uniformed adj. 穿制服的",
    "family": [
      "uniformity n. 一致性",
      "uniformly adv. 一致地",
      "uniformed adj. 穿制服的"
    ],
    "collocations": [
      "school uniform",
      "uniform standards",
      "wear a uniform"
    ],
    "collocationTranslations": [
      "校服",
      "统一标准",
      "穿制服"
    ],
    "example": "Students must wear a school uniform.",
    "translation": "学生必须穿校服。",
    "note": "uniform作名词表示制服，作形容词表示一致的或统一的。"
  },
  {
    "word": "union",
    "phonetic": "/ˈjuːniən/",
    "pos": "n.",
    "meaning": "联盟；联合；工会；协会",
    "forms": "unite v. 联合；unity n. 团结；unionist n. 工会会员",
    "family": [
      "unite v. 联合",
      "unity n. 团结",
      "unionist n. 工会会员"
    ],
    "collocations": [
      "trade union",
      "European Union",
      "form a union"
    ],
    "collocationTranslations": [
      "工会",
      "欧盟",
      "组成联盟"
    ],
    "example": "The workers joined a trade union.",
    "translation": "工人们加入了工会。",
    "note": "union可指工会、联盟或联合体；trade union表示工会。"
  },
  {
    "word": "university",
    "phonetic": "/ˌjuːnɪˈvɜːsəti/",
    "pos": "n.",
    "meaning": "大学；综合性大学",
    "forms": "university-level adj. 大学水平的；university student 大学生；university education 大学教育",
    "family": [
      "university-level adj. 大学水平的",
      "university student 大学生",
      "university education 大学教育"
    ],
    "collocations": [
      "go to university",
      "university degree",
      "university campus"
    ],
    "collocationTranslations": [
      "上大学",
      "大学学位",
      "大学校园"
    ],
    "example": "She hopes to go to university next year.",
    "translation": "她希望明年上大学。",
    "note": "go to university表示上大学；英式英语通常不加冠词。"
  },
  {
    "word": "unknown",
    "phonetic": "/ˌʌnˈnəʊn/",
    "pos": "adj./n.",
    "meaning": "未知的；不知名的；未知事物",
    "forms": "unknown adj. 未知的；known adj. 已知的；unknown quantity 未知数",
    "family": [
      "unknown adj. 未知的",
      "known adj. 已知的",
      "unknown quantity 未知数"
    ],
    "collocations": [
      "remain unknown",
      "for unknown reasons",
      "an unknown person"
    ],
    "collocationTranslations": [
      "仍然未知",
      "由于未知原因",
      "不知名的人"
    ],
    "example": "The cause of the fire remains unknown.",
    "translation": "火灾原因仍然未知。",
    "note": "unknown可作形容词或名词；for unknown reasons表示由于未知原因。"
  },
  {
    "word": "unlimited",
    "phonetic": "/ʌnˈlɪmɪtɪd/",
    "pos": "adj.",
    "meaning": "无限的；不受限制的",
    "forms": "limit n./v. 限制；limitation n. 限制；limitless adj. 无限的",
    "family": [
      "limit n./v. 限制",
      "limitation n. 限制",
      "limitless adj. 无限的"
    ],
    "collocations": [
      "unlimited access",
      "unlimited opportunities",
      "unlimited data"
    ],
    "collocationTranslations": [
      "无限制访问",
      "无限的机会",
      "不限量流量"
    ],
    "example": "The plan offers unlimited data.",
    "translation": "这个套餐提供不限量流量。",
    "note": "unlimited表示不受限制；limit是名词或动词“限制”。"
  },
  {
    "word": "unlock",
    "phonetic": "/ʌnˈlɒk/",
    "pos": "v.",
    "meaning": "开锁；解锁；释放潜力",
    "forms": "locked adj. 上锁的；unlocking n. 解锁；lock v./n. 锁",
    "family": [
      "locked adj. 上锁的",
      "unlocking n. 解锁",
      "lock v./n. 锁"
    ],
    "collocations": [
      "unlock a door",
      "unlock a phone",
      "unlock one's potential"
    ],
    "collocationTranslations": [
      "打开门锁",
      "解锁手机",
      "释放某人的潜力"
    ],
    "example": "This course can help unlock your potential.",
    "translation": "这门课程可以帮助你释放潜力。",
    "note": "unlock既可指打开锁，也可比喻释放潜能或机会。"
  },
  {
    "word": "unnecessary",
    "phonetic": "/ʌnˈnesəsəri/",
    "pos": "adj.",
    "meaning": "不必要的；多余的",
    "forms": "necessary adj. 必要的；necessity n. 必要性；unnecessarily adv. 不必要地",
    "family": [
      "necessary adj. 必要的",
      "necessity n. 必要性",
      "unnecessarily adv. 不必要地"
    ],
    "collocations": [
      "unnecessary risk",
      "avoid unnecessary costs",
      "unnecessary details"
    ],
    "collocationTranslations": [
      "不必要的风险",
      "避免不必要的成本",
      "多余的细节"
    ],
    "example": "We should avoid unnecessary waste.",
    "translation": "我们应该避免不必要的浪费。",
    "note": "unnecessary是necessary的反义词；unnecessarily是副词。"
  },
  {
    "word": "unpleasant",
    "phonetic": "/ʌnˈpleznt/",
    "pos": "adj.",
    "meaning": "令人不快的；讨厌的；不舒服的",
    "forms": "pleasant adj. 令人愉快的；unpleasantly adv. 令人不快地；unpleasantness n. 不愉快",
    "family": [
      "pleasant adj. 令人愉快的",
      "unpleasantly adv. 令人不快地",
      "unpleasantness n. 不愉快"
    ],
    "collocations": [
      "an unpleasant experience",
      "unpleasant weather",
      "unpleasant smell"
    ],
    "collocationTranslations": [
      "不愉快的经历",
      "恶劣天气",
      "难闻的气味"
    ],
    "example": "It was an unpleasant experience.",
    "translation": "那是一次不愉快的经历。",
    "note": "unpleasant是pleasant的反义词，可描述经历、天气或气味。"
  },
  {
    "word": "unusual",
    "phonetic": "/ʌnˈjuːʒuəl/",
    "pos": "adj.",
    "meaning": "不寻常的；罕见的；特别的",
    "forms": "usually adv. 通常；unusually adv. 异常地；unusualness n. 不寻常",
    "family": [
      "usually adv. 通常",
      "unusually adv. 异常地",
      "unusualness n. 不寻常"
    ],
    "collocations": [
      "unusual behaviour",
      "unusual situation",
      "it is unusual for sb. to do"
    ],
    "collocationTranslations": [
      "异常行为",
      "不寻常的情况",
      "某人做某事很不寻常"
    ],
    "example": "It is unusual for him to be late.",
    "translation": "他迟到是很不寻常的。",
    "note": "unusual与usual相反；it is unusual for sb. to do表示某人做某事很不寻常。"
  },
  {
    "word": "utility",
    "phonetic": "/juːˈtɪləti/",
    "pos": "n.",
    "meaning": "效用；实用性；公用事业",
    "forms": "utilize v. 利用；useful adj. 有用的；utility-based adj. 基于效用的",
    "family": [
      "utilize v. 利用",
      "useful adj. 有用的",
      "utility-based adj. 基于效用的"
    ],
    "collocations": [
      "public utilities",
      "utility bill",
      "utility of a method"
    ],
    "collocationTranslations": [
      "公共事业设施",
      "水电燃气账单",
      "一种方法的效用"
    ],
    "example": "The utility of the tool is easy to see.",
    "translation": "这个工具的实用价值显而易见。",
    "note": "utility可指实用价值，也可指水电等公共事业服务。"
  },
  {
    "word": "utilize",
    "phonetic": "/ˈjuːtəlaɪz/",
    "pos": "v.",
    "meaning": "利用；使用；运用",
    "forms": "utilization n. 利用；utilizable adj. 可利用的；utility n. 效用",
    "family": [
      "utilization n. 利用",
      "utilizable adj. 可利用的",
      "utility n. 效用"
    ],
    "collocations": [
      "utilize resources",
      "utilize technology",
      "fully utilize"
    ],
    "collocationTranslations": [
      "利用资源",
      "运用技术",
      "充分利用"
    ],
    "example": "We should utilize our time wisely.",
    "translation": "我们应该明智地利用时间。",
    "note": "utilize较正式，常与resources、technology等搭配。"
  },
  {
    "word": "valid",
    "phonetic": "/ˈvælɪd/",
    "pos": "adj.",
    "meaning": "有效的；合理的；有根据的",
    "forms": "validity n. 有效性；validate v. 证实；invalid adj. 无效的",
    "family": [
      "validity n. 有效性",
      "validate v. 证实",
      "invalid adj. 无效的"
    ],
    "collocations": [
      "a valid reason",
      "valid until",
      "legally valid"
    ],
    "collocationTranslations": [
      "合理的理由",
      "有效期至",
      "具有法律效力"
    ],
    "example": "You need a valid ticket to enter.",
    "translation": "你需要有效门票才能进入。",
    "note": "valid可表示证件有效或观点合理；invalid表示无效的。"
  },
  {
    "word": "validity",
    "phonetic": "/vəˈlɪdəti/",
    "pos": "n.",
    "meaning": "有效性；合理性；合法性",
    "forms": "valid adj. 有效的；validate v. 验证；invalid adj. 无效的",
    "family": [
      "valid adj. 有效的",
      "validate v. 验证",
      "invalid adj. 无效的"
    ],
    "collocations": [
      "the validity of",
      "check the validity",
      "legal validity"
    ],
    "collocationTranslations": [
      "……的有效性",
      "检查有效性",
      "法律效力"
    ],
    "example": "The study questioned the validity of the results.",
    "translation": "这项研究质疑了结果的有效性。",
    "note": "validity是名词，常与of连用；valid是形容词。"
  },
  {
    "word": "vary",
    "phonetic": "/ˈveəri/",
    "pos": "v.",
    "meaning": "变化；不同；使多样化",
    "forms": "various adj. 各种各样的；variety n. 多样性；variation n. 变化",
    "family": [
      "various adj. 各种各样的",
      "variety n. 多样性",
      "variation n. 变化"
    ],
    "collocations": [
      "vary from...to...",
      "vary greatly",
      "vary according to"
    ],
    "collocationTranslations": [
      "从……到……不等",
      "差异很大",
      "根据……而变化"
    ],
    "example": "Prices vary from shop to shop.",
    "translation": "不同商店的价格各不相同。",
    "note": "vary from A to B表示从A到B不等；vary according to表示随……而变化。"
  },
  {
    "word": "variation",
    "phonetic": "/ˌveəriˈeɪʃn/",
    "pos": "n.",
    "meaning": "变化；变体；变奏；差异",
    "forms": "vary v. 变化；various adj. 各种各样的；variable n./adj. 变量的/可变的",
    "family": [
      "vary v. 变化",
      "various adj. 各种各样的",
      "variable n./adj. 变量的/可变的"
    ],
    "collocations": [
      "a variation of",
      "seasonal variation",
      "slight variation"
    ],
    "collocationTranslations": [
      "……的变体",
      "季节性变化",
      "细微差异"
    ],
    "example": "There is a slight variation in temperature.",
    "translation": "温度有轻微变化。",
    "note": "variation可指数量变化、形式变体或差异。"
  },
  {
    "word": "variable",
    "phonetic": "/ˈveəriəbl/",
    "pos": "n./adj.",
    "meaning": "变量；可变的；易变的",
    "forms": "vary v. 变化；variation n. 变化；variability n. 可变性",
    "family": [
      "vary v. 变化",
      "variation n. 变化",
      "variability n. 可变性"
    ],
    "collocations": [
      "independent variable",
      "dependent variable",
      "variable costs"
    ],
    "collocationTranslations": [
      "自变量",
      "因变量",
      "可变成本"
    ],
    "example": "Time is the independent variable in this experiment.",
    "translation": "在这个实验中，时间是自变量。",
    "note": "variable在数学和科学中常表示变量；independent variable是自变量。"
  },
  {
    "word": "vehicle",
    "phonetic": "/ˈviːəkl/",
    "pos": "n.",
    "meaning": "车辆；交通工具；媒介",
    "forms": "vehicular adj. 车辆的；vehicle-related adj. 与车辆有关的；vehicle emissions 车辆排放",
    "family": [
      "vehicular adj. 车辆的",
      "vehicle-related adj. 与车辆有关的",
      "vehicle emissions 车辆排放"
    ],
    "collocations": [
      "electric vehicle",
      "public vehicle",
      "vehicle emissions"
    ],
    "collocationTranslations": [
      "电动汽车",
      "公共交通工具",
      "车辆排放"
    ],
    "example": "Electric vehicles are becoming more popular.",
    "translation": "电动汽车正变得越来越受欢迎。",
    "note": "vehicle是车辆的统称；electric vehicle常缩写为EV。"
  },
  {
    "word": "version",
    "phonetic": "/ˈvɜːʃn/",
    "pos": "n.",
    "meaning": "版本；说法；译本",
    "forms": "versioning n. 版本管理；version control 版本控制；reversion n. 恢复",
    "family": [
      "versioning n. 版本管理",
      "version control 版本控制",
      "reversion n. 恢复"
    ],
    "collocations": [
      "the latest version",
      "a different version",
      "version of a story"
    ],
    "collocationTranslations": [
      "最新版本",
      "不同版本",
      "一个故事的不同说法"
    ],
    "example": "Please download the latest version of the app.",
    "translation": "请下载这个应用的最新版本。",
    "note": "version可指软件版本、译本或对事件的不同说法。"
  },
  {
    "word": "victim",
    "phonetic": "/ˈvɪktɪm/",
    "pos": "n.",
    "meaning": "受害者；牺牲品；受骗者",
    "forms": "victimize v. 使受害；victimization n. 受害；victimless adj. 无受害者的",
    "family": [
      "victimize v. 使受害",
      "victimization n. 受害",
      "victimless adj. 无受害者的"
    ],
    "collocations": [
      "victim of a crime",
      "innocent victim",
      "fall victim to"
    ],
    "collocationTranslations": [
      "犯罪受害者",
      "无辜受害者",
      "成为……的受害者"
    ],
    "example": "The victim received help from the community.",
    "translation": "受害者得到了社区的帮助。",
    "note": "victim of表示……的受害者；fall victim to表示成为某种情况的受害者。"
  },
  {
    "word": "victory",
    "phonetic": "/ˈvɪktəri/",
    "pos": "n.",
    "meaning": "胜利；成功",
    "forms": "victorious adj. 获胜的；victor n. 胜利者；victoriously adv. 获胜地",
    "family": [
      "victorious adj. 获胜的",
      "victor n. 胜利者",
      "victoriously adv. 获胜地"
    ],
    "collocations": [
      "a great victory",
      "win a victory",
      "victory over"
    ],
    "collocationTranslations": [
      "一场重大胜利",
      "取得胜利",
      "战胜……"
    ],
    "example": "The team celebrated its victory.",
    "translation": "球队庆祝了胜利。",
    "note": "victory是名词；victorious是形容词“获胜的”。"
  },
  {
    "word": "view",
    "phonetic": "/vjuː/",
    "pos": "n./v.",
    "meaning": "观点；景色；看法；观看",
    "forms": "viewer n. 观看者；viewpoint n. 观点；viewed adj. 被看作的",
    "family": [
      "viewer n. 观看者",
      "viewpoint n. 观点",
      "viewed adj. 被看作的"
    ],
    "collocations": [
      "in my view",
      "take a view of",
      "view sth. as"
    ],
    "collocationTranslations": [
      "在我看来",
      "观看；看待",
      "把某事看作"
    ],
    "example": "In my view, education should be accessible to all.",
    "translation": "在我看来，教育应该向所有人开放。",
    "note": "in my view表示在我看来；view sth. as表示把某事看作。"
  },
  {
    "word": "viewer",
    "phonetic": "/ˈvjuːə(r)/",
    "pos": "n.",
    "meaning": "观看者；观众；查看器",
    "forms": "view v./n. 观看；viewership n. 观众人数；viewing n. 观看",
    "family": [
      "view v./n. 观看",
      "viewership n. 观众人数",
      "viewing n. 观看"
    ],
    "collocations": [
      "TV viewers",
      "online viewer",
      "image viewer"
    ],
    "collocationTranslations": [
      "电视观众",
      "在线观看者",
      "图片查看器"
    ],
    "example": "Millions of viewers watched the final.",
    "translation": "数百万观众观看了决赛。",
    "note": "viewer指观看节目、视频或图像的人，也可指查看软件。"
  },
  {
    "word": "viewpoint",
    "phonetic": "/ˈvjuːpɔɪnt/",
    "pos": "n.",
    "meaning": "观点；看法；角度",
    "forms": "view n./v. 观点；point n. 点；viewpoint-based adj. 基于观点的",
    "family": [
      "view n./v. 观点",
      "point n. 点",
      "viewpoint-based adj. 基于观点的"
    ],
    "collocations": [
      "from a different viewpoint",
      "personal viewpoint",
      "change one's viewpoint"
    ],
    "collocationTranslations": [
      "从不同角度",
      "个人观点",
      "改变某人的看法"
    ],
    "example": "Try to see the issue from another viewpoint.",
    "translation": "试着从另一个角度看待这个问题。",
    "note": "viewpoint强调观察或思考问题的角度。"
  },
  {
    "word": "violence",
    "phonetic": "/ˈvaɪələns/",
    "pos": "n.",
    "meaning": "暴力；暴行；猛烈",
    "forms": "violent adj. 暴力的；violently adv. 猛烈地；non-violent adj. 非暴力的",
    "family": [
      "violent adj. 暴力的",
      "violently adv. 猛烈地",
      "non-violent adj. 非暴力的"
    ],
    "collocations": [
      "domestic violence",
      "use violence",
      "violence against women"
    ],
    "collocationTranslations": [
      "家庭暴力",
      "使用暴力",
      "针对女性的暴力"
    ],
    "example": "The campaign aims to prevent domestic violence.",
    "translation": "这项活动旨在预防家庭暴力。",
    "note": "violence通常不可数；violent是形容词“暴力的”。"
  },
  {
    "word": "violent",
    "phonetic": "/ˈvaɪələnt/",
    "pos": "adj.",
    "meaning": "暴力的；猛烈的；激烈的",
    "forms": "violence n. 暴力；violently adv. 猛烈地；non-violent adj. 非暴力的",
    "family": [
      "violence n. 暴力",
      "violently adv. 猛烈地",
      "non-violent adj. 非暴力的"
    ],
    "collocations": [
      "violent storm",
      "violent crime",
      "violent reaction"
    ],
    "collocationTranslations": [
      "猛烈的风暴",
      "暴力犯罪",
      "强烈反应"
    ],
    "example": "The region was hit by a violent storm.",
    "translation": "该地区遭到猛烈风暴袭击。",
    "note": "violent可描述暴力行为，也可描述天气或情绪的猛烈程度。"
  },
  {
    "word": "virtually",
    "phonetic": "/ˈvɜːtʃuəli/",
    "pos": "adv.",
    "meaning": "几乎；实际上；虚拟地",
    "forms": "virtual adj. 虚拟的；virtue n. 美德；virtuality n. 虚拟性",
    "family": [
      "virtual adj. 虚拟的",
      "virtue n. 美德",
      "virtuality n. 虚拟性"
    ],
    "collocations": [
      "virtually impossible",
      "virtually identical",
      "virtually every"
    ],
    "collocationTranslations": [
      "几乎不可能",
      "几乎完全相同",
      "几乎每一个"
    ],
    "example": "The two designs are virtually identical.",
    "translation": "这两个设计几乎完全相同。",
    "note": "virtually常表示几乎或实际上；virtual表示虚拟的。"
  },
  {
    "word": "visible",
    "phonetic": "/ˈvɪzəbl/",
    "pos": "adj.",
    "meaning": "看得见的；明显的；可见的",
    "forms": "visibility n. 能见度；visibly adv. 明显地；invisible adj. 看不见的",
    "family": [
      "visibility n. 能见度",
      "visibly adv. 明显地",
      "invisible adj. 看不见的"
    ],
    "collocations": [
      "clearly visible",
      "visible to the naked eye",
      "become visible"
    ],
    "collocationTranslations": [
      "清晰可见",
      "肉眼可见",
      "变得可见"
    ],
    "example": "The stars are visible tonight.",
    "translation": "今晚能看见星星。",
    "note": "visible to表示对……可见；invisible是反义词。"
  },
  {
    "word": "vision",
    "phonetic": "/ˈvɪʒn/",
    "pos": "n.",
    "meaning": "视力；视野；远见；想象",
    "forms": "visual adj. 视觉的；visionary adj./n. 有远见的；visually adv. 视觉上",
    "family": [
      "visual adj. 视觉的",
      "visionary adj./n. 有远见的",
      "visually adv. 视觉上"
    ],
    "collocations": [
      "a clear vision",
      "vision of the future",
      "vision problems"
    ],
    "collocationTranslations": [
      "清晰的视力/愿景",
      "对未来的构想",
      "视力问题"
    ],
    "example": "The leader has a clear vision for the future.",
    "translation": "这位领导者对未来有清晰的愿景。",
    "note": "vision既可指视力，也可指对未来的规划和远见。"
  },
  {
    "word": "visual",
    "phonetic": "/ˈvɪʒuəl/",
    "pos": "adj./n.",
    "meaning": "视觉的；图像的；视觉资料",
    "forms": "visually adv. 视觉上；visualize v. 使形象化；visualization n. 可视化",
    "family": [
      "visually adv. 视觉上",
      "visualize v. 使形象化",
      "visualization n. 可视化"
    ],
    "collocations": [
      "visual effect",
      "visual information",
      "visual aid"
    ],
    "collocationTranslations": [
      "视觉效果",
      "视觉信息",
      "直观教具"
    ],
    "example": "The presentation uses visual aids.",
    "translation": "这个演示使用了视觉辅助材料。",
    "note": "visual作形容词表示视觉的；visual aid表示直观教具。"
  },
  {
    "word": "volunteer",
    "phonetic": "/ˌvɒlənˈtɪə(r)/",
    "pos": "n./v.",
    "meaning": "志愿者；自愿做；主动提出",
    "forms": "voluntary adj. 自愿的；volunteerism n. 志愿服务精神；volunteering n. 志愿服务",
    "family": [
      "voluntary adj. 自愿的",
      "volunteerism n. 志愿服务精神",
      "volunteering n. 志愿服务"
    ],
    "collocations": [
      "volunteer to do",
      "volunteer work",
      "as a volunteer"
    ],
    "collocationTranslations": [
      "自愿做某事",
      "志愿工作",
      "作为志愿者"
    ],
    "example": "Many students volunteer to help elderly people.",
    "translation": "许多学生自愿帮助老年人。",
    "note": "volunteer可作名词或动词；volunteer to do表示自愿做某事。"
  },
  {
    "word": "voluntary",
    "phonetic": "/ˈvɒləntri/",
    "pos": "adj.",
    "meaning": "自愿的；志愿的；非强制的",
    "forms": "voluntarily adv. 自愿地；volunteer n./v. 志愿者；voluntarism n. 志愿主义",
    "family": [
      "voluntarily adv. 自愿地",
      "volunteer n./v. 志愿者",
      "voluntarism n. 志愿主义"
    ],
    "collocations": [
      "voluntary work",
      "voluntary service",
      "voluntary agreement"
    ],
    "collocationTranslations": [
      "志愿工作",
      "志愿服务",
      "自愿协议"
    ],
    "example": "The service is voluntary.",
    "translation": "这项服务是自愿参加的。",
    "note": "voluntary表示自愿的；voluntarily是副词。"
  },
  {
    "word": "vote",
    "phonetic": "/vəʊt/",
    "pos": "n./v.",
    "meaning": "投票；选举；表决",
    "forms": "voter n. 选民；voting n. 投票；voteable adj. 可表决的",
    "family": [
      "voter n. 选民",
      "voting n. 投票",
      "voteable adj. 可表决的"
    ],
    "collocations": [
      "vote for",
      "vote against",
      "cast a vote"
    ],
    "collocationTranslations": [
      "投票支持",
      "投票反对",
      "投票"
    ],
    "example": "Everyone has the right to vote.",
    "translation": "每个人都有投票的权利。",
    "note": "vote for表示投票支持；vote against表示投票反对。"
  },
  {
    "word": "voter",
    "phonetic": "/ˈvəʊtə(r)/",
    "pos": "n.",
    "meaning": "选民；投票者",
    "forms": "vote n./v. 投票；voting n. 投票；voter registration 选民登记",
    "family": [
      "vote n./v. 投票",
      "voting n. 投票",
      "voter registration 选民登记"
    ],
    "collocations": [
      "eligible voter",
      "voter turnout",
      "register as a voter"
    ],
    "collocationTranslations": [
      "有投票资格的选民",
      "选民投票率",
      "登记成为选民"
    ],
    "example": "Voter turnout was high.",
    "translation": "选民投票率很高。",
    "note": "voter turnout表示选民投票率；voter是vote的名词形式。"
  },
  {
    "word": "voting",
    "phonetic": "/ˈvəʊtɪŋ/",
    "pos": "n./adj.",
    "meaning": "投票；表决；投票的",
    "forms": "vote v./n. 投票；voter n. 选民；voting system 投票制度",
    "family": [
      "vote v./n. 投票",
      "voter n. 选民",
      "voting system 投票制度"
    ],
    "collocations": [
      "voting system",
      "voting rights",
      "voting process"
    ],
    "collocationTranslations": [
      "投票制度",
      "投票权",
      "投票过程"
    ],
    "example": "The voting process was fair and transparent.",
    "translation": "投票过程公平且透明。",
    "note": "voting可作名词或形容词；voting rights表示投票权。"
  },
  {
    "word": "warmth",
    "phonetic": "/wɔːmθ/",
    "pos": "n.",
    "meaning": "温暖；热情；暖和",
    "forms": "warm adj./v. 温暖的；warmly adv. 热情地；warmth n. 温暖",
    "family": [
      "warm adj./v. 温暖的",
      "warmly adv. 热情地",
      "warmth n. 温暖"
    ],
    "collocations": [
      "the warmth of the sun",
      "warmth and kindness",
      "provide warmth"
    ],
    "collocationTranslations": [
      "阳光的温暖",
      "热情与善意",
      "提供温暖"
    ],
    "example": "I was touched by her warmth and kindness.",
    "translation": "她的热情与善意让我很感动。",
    "note": "warmth既可指温度上的温暖，也可指待人的热情。"
  },
  {
    "word": "warn",
    "phonetic": "/wɔːn/",
    "pos": "v.",
    "meaning": "警告；提醒；预先通知",
    "forms": "warning n. 警告；warned adj. 受到警告的；warningly adv. 警告地",
    "family": [
      "warning n. 警告",
      "warned adj. 受到警告的",
      "warningly adv. 警告地"
    ],
    "collocations": [
      "warn sb. about",
      "warn sb. not to do",
      "warn of danger"
    ],
    "collocationTranslations": [
      "提醒某人注意……",
      "警告某人不要做某事",
      "警告有危险"
    ],
    "example": "The teacher warned us not to be late.",
    "translation": "老师提醒我们不要迟到。",
    "note": "warn sb. not to do表示警告某人不要做某事；warning是名词。"
  },
  {
    "word": "warning",
    "phonetic": "/ˈwɔːnɪŋ/",
    "pos": "n./adj.",
    "meaning": "警告；警示；预警的",
    "forms": "warn v. 警告；warningly adv. 警告地；warning sign 警示标志",
    "family": [
      "warn v. 警告",
      "warningly adv. 警告地",
      "warning sign 警示标志"
    ],
    "collocations": [
      "give a warning",
      "warning sign",
      "without warning"
    ],
    "collocationTranslations": [
      "发出警告",
      "警示标志",
      "毫无预兆地"
    ],
    "example": "The weather service issued a storm warning.",
    "translation": "气象部门发布了风暴预警。",
    "note": "warning可作名词或形容词；without warning表示毫无预兆地。"
  },
  {
    "word": "waste",
    "phonetic": "/weɪst/",
    "pos": "n./v./adj.",
    "meaning": "浪费；废物；废弃的；浪费掉",
    "forms": "wasteful adj. 浪费的；wasted adj. 被浪费的；wastage n. 损耗",
    "family": [
      "wasteful adj. 浪费的",
      "wasted adj. 被浪费的",
      "wastage n. 损耗"
    ],
    "collocations": [
      "waste time",
      "reduce waste",
      "a waste of money"
    ],
    "collocationTranslations": [
      "浪费时间",
      "减少废弃物",
      "浪费钱"
    ],
    "example": "Don't waste your time on meaningless things.",
    "translation": "不要把时间浪费在无意义的事情上。",
    "note": "waste time表示浪费时间；a waste of表示……的浪费。"
  },
  {
    "word": "wasteful",
    "phonetic": "/ˈweɪstfl/",
    "pos": "adj.",
    "meaning": "浪费的；挥霍的",
    "forms": "waste v./n. 浪费；wastefully adv. 浪费地；wastefulness n. 浪费行为",
    "family": [
      "waste v./n. 浪费",
      "wastefully adv. 浪费地",
      "wastefulness n. 浪费行为"
    ],
    "collocations": [
      "wasteful use of",
      "wasteful spending",
      "a wasteful habit"
    ],
    "collocationTranslations": [
      "对……的浪费使用",
      "铺张浪费的开支",
      "浪费的习惯"
    ],
    "example": "Leaving the lights on is wasteful.",
    "translation": "一直开着灯是一种浪费。",
    "note": "wasteful描述造成不必要浪费的行为或方式。"
  },
  {
    "word": "weak",
    "phonetic": "/wiːk/",
    "pos": "adj.",
    "meaning": "虚弱的；薄弱的；不牢固的；差的",
    "forms": "weakness n. 弱点；weaken v. 削弱；weakly adv. 虚弱地",
    "family": [
      "weakness n. 弱点",
      "weaken v. 削弱",
      "weakly adv. 虚弱地"
    ],
    "collocations": [
      "weak point",
      "weak signal",
      "feel weak"
    ],
    "collocationTranslations": [
      "弱点",
      "信号弱",
      "感到虚弱"
    ],
    "example": "The argument has a weak point.",
    "translation": "这个论点有一个薄弱之处。",
    "note": "weak可指身体虚弱、力量不足或论据薄弱。"
  },
  {
    "word": "weakness",
    "phonetic": "/ˈwiːknəs/",
    "pos": "n.",
    "meaning": "弱点；缺点；虚弱；软弱",
    "forms": "weak adj. 虚弱的；weaken v. 削弱；weakly adv. 虚弱地",
    "family": [
      "weak adj. 虚弱的",
      "weaken v. 削弱",
      "weakly adv. 虚弱地"
    ],
    "collocations": [
      "a weakness for",
      "show weakness",
      "overcome a weakness"
    ],
    "collocationTranslations": [
      "特别喜欢……；对……没有抵抗力",
      "表现出软弱",
      "克服一个弱点"
    ],
    "example": "Everyone has strengths and weaknesses.",
    "translation": "每个人都有优点和缺点。",
    "note": "weakness可指身体虚弱、性格弱点或某方面的缺点。"
  },
  {
    "word": "subject",
    "phonetic": "/ˈsʌbdʒɪkt/",
    "pos": "n./adj./v.",
    "meaning": "主题；学科；对象；受……支配的",
    "forms": "subjective adj. 主观的；subject matter n. 主题；subjected adj. 遭受的",
    "family": [
      "subjective adj. 主观的",
      "subject matter n. 主题",
      "subjected adj. 遭受的"
    ],
    "collocations": [
      "school subject",
      "subject to",
      "the subject of"
    ],
    "collocationTranslations": [
      "学校科目",
      "受……支配；取决于",
      "……的主题"
    ],
    "example": "English is my favourite school subject.",
    "translation": "英语是我最喜欢的学校科目。",
    "note": "subject可指学科、主题或对象；be subject to表示受……影响或支配。"
  },
  {
    "word": "succeed",
    "phonetic": "/səkˈsiːd/",
    "pos": "v.",
    "meaning": "成功；继承；接替",
    "forms": "success n. 成功；successful adj. 成功的；successfully adv. 成功地",
    "family": [
      "success n. 成功",
      "successful adj. 成功的",
      "successfully adv. 成功地"
    ],
    "collocations": [
      "succeed in doing",
      "succeed as",
      "succeed to the throne"
    ],
    "collocationTranslations": [
      "成功做成某事",
      "作为……而成功",
      "继承王位"
    ],
    "example": "She succeeded in passing the exam.",
    "translation": "她成功通过了考试。",
    "note": "succeed in doing表示成功做成某事；succeed后接in，不接to表示成功。"
  },
  {
    "word": "success",
    "phonetic": "/səkˈses/",
    "pos": "n.",
    "meaning": "成功；成就；成功的人或事",
    "forms": "successful adj. 成功的；successfully adv. 成功地；succeed v. 成功",
    "family": [
      "successful adj. 成功的",
      "successfully adv. 成功地",
      "succeed v. 成功"
    ],
    "collocations": [
      "achieve success",
      "a great success",
      "success in life"
    ],
    "collocationTranslations": [
      "取得成功",
      "非常成功的人/事",
      "人生成功"
    ],
    "example": "Hard work is the key to success.",
    "translation": "努力是成功的关键。",
    "note": "success通常不可数，表示成功；a success可指成功的人或事。"
  },
  {
    "word": "successful",
    "phonetic": "/səkˈsesfl/",
    "pos": "adj.",
    "meaning": "成功的；达到目的的",
    "forms": "success n. 成功；successfully adv. 成功地；succeed v. 成功",
    "family": [
      "success n. 成功",
      "successfully adv. 成功地",
      "succeed v. 成功"
    ],
    "collocations": [
      "a successful business",
      "be successful in",
      "successful attempt"
    ],
    "collocationTranslations": [
      "成功的企业",
      "在……方面成功",
      "成功的尝试"
    ],
    "example": "The experiment was successful.",
    "translation": "实验成功了。",
    "note": "be successful in表示在某方面成功；successful是形容词。"
  },
  {
    "word": "successfully",
    "phonetic": "/səkˈsesfəli/",
    "pos": "adv.",
    "meaning": "成功地；顺利地",
    "forms": "success n. 成功；successful adj. 成功的；succeed v. 成功",
    "family": [
      "success n. 成功",
      "successful adj. 成功的",
      "succeed v. 成功"
    ],
    "collocations": [
      "complete successfully",
      "successfully solve",
      "launch successfully"
    ],
    "collocationTranslations": [
      "成功完成",
      "成功解决",
      "成功发射/推出"
    ],
    "example": "The team successfully completed the project.",
    "translation": "团队成功完成了这个项目。",
    "note": "successfully是副词，修饰动词，表示顺利完成。"
  },
  {
    "word": "suffer",
    "phonetic": "/ˈsʌfə(r)/",
    "pos": "v.",
    "meaning": "遭受；受苦；患病；变差",
    "forms": "suffering n. 痛苦；sufferer n. 患者；suffered adj. 遭受的",
    "family": [
      "suffering n. 痛苦",
      "sufferer n. 患者",
      "suffered adj. 遭受的"
    ],
    "collocations": [
      "suffer from",
      "suffer a loss",
      "suffer greatly"
    ],
    "collocationTranslations": [
      "患有；遭受",
      "遭受损失",
      "遭受巨大痛苦"
    ],
    "example": "Many people suffer from lack of sleep.",
    "translation": "许多人因睡眠不足而受苦。",
    "note": "suffer from常接疾病或问题；suffer a loss表示遭受损失。"
  },
  {
    "word": "sufficient",
    "phonetic": "/səˈfɪʃnt/",
    "pos": "adj.",
    "meaning": "足够的；充分的",
    "forms": "sufficiently adv. 足够地；sufficiency n. 充足；insufficient adj. 不足的",
    "family": [
      "sufficiently adv. 足够地",
      "sufficiency n. 充足",
      "insufficient adj. 不足的"
    ],
    "collocations": [
      "sufficient evidence",
      "be sufficient for",
      "sufficient to do"
    ],
    "collocationTranslations": [
      "充分的证据",
      "足以满足……",
      "足以做某事"
    ],
    "example": "There is sufficient evidence to support the claim.",
    "translation": "有充分的证据支持这一说法。",
    "note": "sufficient to do表示足以做某事；insufficient表示不足的。"
  },
  {
    "word": "suggest",
    "phonetic": "/səˈdʒest/",
    "pos": "v.",
    "meaning": "建议；提议；暗示；表明",
    "forms": "suggestion n. 建议；suggestive adj. 暗示的；suggested adj. 建议的",
    "family": [
      "suggestion n. 建议",
      "suggestive adj. 暗示的",
      "suggested adj. 建议的"
    ],
    "collocations": [
      "suggest doing",
      "suggest that",
      "suggest an idea"
    ],
    "collocationTranslations": [
      "建议做某事",
      "建议/暗示……",
      "提出一个想法"
    ],
    "example": "I suggest taking a short break.",
    "translation": "我建议短暂休息一下。",
    "note": "suggest后接动名词或that从句；不能说suggest sb. to do。"
  },
  {
    "word": "suggestion",
    "phonetic": "/səˈdʒestʃən/",
    "pos": "n.",
    "meaning": "建议；提议；暗示",
    "forms": "suggest v. 建议；suggestive adj. 暗示的；suggestible adj. 易受暗示的",
    "family": [
      "suggest v. 建议",
      "suggestive adj. 暗示的",
      "suggestible adj. 易受暗示的"
    ],
    "collocations": [
      "make a suggestion",
      "a useful suggestion",
      "suggestion box"
    ],
    "collocationTranslations": [
      "提出建议",
      "有用的建议",
      "意见箱"
    ],
    "example": "Thank you for your helpful suggestion.",
    "translation": "谢谢你提出的有用建议。",
    "note": "suggestion是可数名词；make a suggestion表示提出建议。"
  },
  {
    "word": "suitable",
    "phonetic": "/ˈsuːtəbl/",
    "pos": "adj.",
    "meaning": "合适的；适宜的；适当的",
    "forms": "suit v. 适合；suitability n. 适合性；unsuitable adj. 不合适的",
    "family": [
      "suit v. 适合",
      "suitability n. 适合性",
      "unsuitable adj. 不合适的"
    ],
    "collocations": [
      "be suitable for",
      "a suitable candidate",
      "suitable to do"
    ],
    "collocationTranslations": [
      "适合……",
      "合适的候选人",
      "适合做某事"
    ],
    "example": "This book is suitable for beginners.",
    "translation": "这本书适合初学者。",
    "note": "be suitable for表示适合某人或某用途；suit是动词。"
  },
  {
    "word": "supply",
    "phonetic": "/səˈplaɪ/",
    "pos": "n./v.",
    "meaning": "供应；供给；补给；供应量",
    "forms": "supplier n. 供应商；supplied adj. 提供的；supply chain n. 供应链",
    "family": [
      "supplier n. 供应商",
      "supplied adj. 提供的",
      "supply chain n. 供应链"
    ],
    "collocations": [
      "supply sb. with sth.",
      "a supply of",
      "electricity supply"
    ],
    "collocationTranslations": [
      "向某人提供某物",
      "一批；大量的",
      "电力供应"
    ],
    "example": "The farm supplies the town with fresh vegetables.",
    "translation": "这个农场向镇上供应新鲜蔬菜。",
    "note": "supply sb. with sth.表示向某人提供某物；supply也可作名词。"
  },
  {
    "word": "support",
    "phonetic": "/səˈpɔːt/",
    "pos": "v./n.",
    "meaning": "支持；支撑；援助；证据",
    "forms": "supporter n. 支持者；supportive adj. 支持的；supporting adj. 辅助的",
    "family": [
      "supporter n. 支持者",
      "supportive adj. 支持的",
      "supporting adj. 辅助的"
    ],
    "collocations": [
      "support an idea",
      "give support to",
      "emotional support"
    ],
    "collocationTranslations": [
      "支持一种观点",
      "给予支持",
      "情感支持"
    ],
    "example": "Her family supported her decision.",
    "translation": "她的家人支持她的决定。",
    "note": "support既可表示支持观点，也可表示支撑物或援助。"
  },
  {
    "word": "suppose",
    "phonetic": "/səˈpəʊz/",
    "pos": "v.",
    "meaning": "认为；猜想；假定；应该",
    "forms": "supposed adj. 预期的；supposedly adv. 据说；supposition n. 假设",
    "family": [
      "supposed adj. 预期的",
      "supposedly adv. 据说",
      "supposition n. 假设"
    ],
    "collocations": [
      "be supposed to do",
      "suppose that",
      "let's suppose"
    ],
    "collocationTranslations": [
      "应该做某事；被期望做某事",
      "认为……",
      "假设……"
    ],
    "example": "Students are supposed to arrive on time.",
    "translation": "学生应该准时到达。",
    "note": "be supposed to do表示按规定或期望应该做某事。"
  },
  {
    "word": "surface",
    "phonetic": "/ˈsɜːfɪs/",
    "pos": "n./v./adj.",
    "meaning": "表面；外观；浮出水面；表层的",
    "forms": "surface-level adj. 表面的；surface area n. 表面积；resurface v. 重新出现",
    "family": [
      "surface-level adj. 表面的",
      "surface area n. 表面积",
      "resurface v. 重新出现"
    ],
    "collocations": [
      "on the surface",
      "surface water",
      "surface of the earth"
    ],
    "collocationTranslations": [
      "表面上",
      "地表水",
      "地球表面"
    ],
    "example": "The surface of the lake was calm.",
    "translation": "湖面很平静。",
    "note": "surface可指物体表面或地表；on the surface表示表面上。"
  },
  {
    "word": "survey",
    "phonetic": "/ˈsɜːveɪ/",
    "pos": "n./v.",
    "meaning": "调查；测量；概述；问卷",
    "forms": "surveyor n. 测量员；surveying n. 测量；surveyed adj. 接受调查的",
    "family": [
      "surveyor n. 测量员",
      "surveying n. 测量",
      "surveyed adj. 接受调查的"
    ],
    "collocations": [
      "conduct a survey",
      "survey results",
      "a survey of"
    ],
    "collocationTranslations": [
      "开展调查",
      "调查结果",
      "对……的调查"
    ],
    "example": "The survey included 1,000 people.",
    "translation": "这项调查包括一千人。",
    "note": "survey作名词重音在第一音节，作动词重音在第二音节。"
  },
  {
    "word": "survive",
    "phonetic": "/səˈvaɪv/",
    "pos": "v.",
    "meaning": "生存；幸存；挺过；比……活得久",
    "forms": "survival n. 生存；survivor n. 幸存者；survivable adj. 可存活的",
    "family": [
      "survival n. 生存",
      "survivor n. 幸存者",
      "survivable adj. 可存活的"
    ],
    "collocations": [
      "survive a disaster",
      "survive on",
      "barely survive"
    ],
    "collocationTranslations": [
      "在灾难中幸存",
      "靠……生存",
      "勉强活下来"
    ],
    "example": "Few plants can survive in this desert.",
    "translation": "很少有植物能在这片沙漠中生存。",
    "note": "survive可表示幸存或艰难维持；survive on表示靠……生存。"
  },
  {
    "word": "survival",
    "phonetic": "/səˈvaɪvl/",
    "pos": "n.",
    "meaning": "生存；幸存；存活能力",
    "forms": "survive v. 生存；survivor n. 幸存者；survivalist n. 生存主义者",
    "family": [
      "survive v. 生存",
      "survivor n. 幸存者",
      "survivalist n. 生存主义者"
    ],
    "collocations": [
      "survival skills",
      "survival rate",
      "for survival"
    ],
    "collocationTranslations": [
      "生存技能",
      "存活率",
      "为了生存"
    ],
    "example": "The course teaches basic survival skills.",
    "translation": "这门课程教授基本的生存技能。",
    "note": "survival既可指生存状态，也可指生存能力。"
  },
  {
    "word": "suspect",
    "phonetic": "/səˈspekt/",
    "pos": "v./n./adj.",
    "meaning": "怀疑；嫌疑人；不可信的",
    "forms": "suspicion n. 怀疑；suspicious adj. 可疑的；suspected adj. 被怀疑的",
    "family": [
      "suspicion n. 怀疑",
      "suspicious adj. 可疑的",
      "suspected adj. 被怀疑的"
    ],
    "collocations": [
      "suspect sb. of",
      "a murder suspect",
      "suspect that"
    ],
    "collocationTranslations": [
      "怀疑某人……",
      "谋杀案嫌疑人",
      "怀疑/猜想……"
    ],
    "example": "Police suspect him of stealing the car.",
    "translation": "警方怀疑他偷了这辆车。",
    "note": "suspect sb. of doing表示怀疑某人做了某事；作名词时指嫌疑人。"
  },
  {
    "word": "symbol",
    "phonetic": "/ˈsɪmbl/",
    "pos": "n.",
    "meaning": "象征；符号；标志",
    "forms": "symbolic adj. 象征性的；symbolize v. 象征；symbolically adv. 象征性地",
    "family": [
      "symbolic adj. 象征性的",
      "symbolize v. 象征",
      "symbolically adv. 象征性地"
    ],
    "collocations": [
      "a symbol of",
      "chemical symbol",
      "national symbol"
    ],
    "collocationTranslations": [
      "……的象征",
      "化学符号",
      "国家象征"
    ],
    "example": "The dove is a symbol of peace.",
    "translation": "鸽子是和平的象征。",
    "note": "symbol of表示……的象征；chemical symbol表示化学元素符号。"
  },
  {
    "word": "system",
    "phonetic": "/ˈsɪstəm/",
    "pos": "n.",
    "meaning": "系统；制度；体系；方法",
    "forms": "systematic adj. 系统的；systematically adv. 系统地；systematize v. 使系统化",
    "family": [
      "systematic adj. 系统的",
      "systematically adv. 系统地",
      "systematize v. 使系统化"
    ],
    "collocations": [
      "a system of",
      "education system",
      "operating system"
    ],
    "collocationTranslations": [
      "一套……体系",
      "教育制度",
      "操作系统"
    ],
    "example": "The school has a new education system.",
    "translation": "这所学校有一套新的教育制度。",
    "note": "system可指设备系统、制度或方法；operating system常缩写为OS。"
  },
  {
    "word": "target",
    "phonetic": "/ˈtɑːɡɪt/",
    "pos": "n./v.",
    "meaning": "目标；对象；把……作为目标",
    "forms": "targeted adj. 有针对性的；targeting n. 定向；target audience 目标受众",
    "family": [
      "targeted adj. 有针对性的",
      "targeting n. 定向",
      "target audience 目标受众"
    ],
    "collocations": [
      "achieve a target",
      "target audience",
      "meet the target"
    ],
    "collocationTranslations": [
      "达到目标",
      "目标受众",
      "完成指标"
    ],
    "example": "The company reached its sales target.",
    "translation": "公司达到了销售目标。",
    "note": "target可作名词或动词；target audience表示目标受众。"
  },
  {
    "word": "technical",
    "phonetic": "/ˈteknɪkl/",
    "pos": "adj.",
    "meaning": "技术的；专业的；工艺的",
    "forms": "technically adv. 技术上；technician n. 技术员；technique n. 技术",
    "family": [
      "technically adv. 技术上",
      "technician n. 技术员",
      "technique n. 技术"
    ],
    "collocations": [
      "technical support",
      "technical skills",
      "technical problem"
    ],
    "collocationTranslations": [
      "技术支持",
      "专业技能",
      "技术问题"
    ],
    "example": "Contact technical support if the app fails.",
    "translation": "如果应用出故障，请联系技术支持。",
    "note": "technical强调技术或专业方面；technician指技术人员。"
  },
  {
    "word": "technique",
    "phonetic": "/tekˈniːk/",
    "pos": "n.",
    "meaning": "技巧；技术；方法",
    "forms": "technical adj. 技术的；technician n. 技术员；technically adv. 技术上",
    "family": [
      "technical adj. 技术的",
      "technician n. 技术员",
      "technically adv. 技术上"
    ],
    "collocations": [
      "learning technique",
      "teaching technique",
      "master a technique"
    ],
    "collocationTranslations": [
      "学习技巧",
      "教学方法",
      "掌握一项技巧"
    ],
    "example": "Practice is the best way to master a technique.",
    "translation": "练习是掌握一项技巧的最佳方式。",
    "note": "technique强调完成任务的方法或技巧；technology更偏技术体系。"
  },
  {
    "word": "temperature",
    "phonetic": "/ˈtemprətʃə(r)/",
    "pos": "n.",
    "meaning": "温度；气温；体温",
    "forms": "temperate adj. 温和的；temperature-controlled adj. 温控的；thermometer n. 温度计",
    "family": [
      "temperate adj. 温和的",
      "temperature-controlled adj. 温控的",
      "thermometer n. 温度计"
    ],
    "collocations": [
      "room temperature",
      "body temperature",
      "temperature rise"
    ],
    "collocationTranslations": [
      "室温",
      "体温",
      "温度上升"
    ],
    "example": "Store the medicine at room temperature.",
    "translation": "请将药品存放在室温下。",
    "note": "temperature表示温度；room temperature表示室温。"
  },
  {
    "word": "tendency",
    "phonetic": "/ˈtendənsi/",
    "pos": "n.",
    "meaning": "倾向；趋势；习性",
    "forms": "tend v. 倾向于；tendentious adj. 有倾向性的；tendency-based adj. 基于趋势的",
    "family": [
      "tend v. 倾向于",
      "tendentious adj. 有倾向性的",
      "tendency-based adj. 基于趋势的"
    ],
    "collocations": [
      "have a tendency to",
      "a growing tendency",
      "natural tendency"
    ],
    "collocationTranslations": [
      "有……的倾向",
      "日益增长的趋势",
      "自然倾向"
    ],
    "example": "He has a tendency to worry too much.",
    "translation": "他容易过度担心。",
    "note": "have a tendency to do表示有做某事的倾向。"
  },
  {
    "word": "widespread",
    "phonetic": "/ˈwaɪdspred/",
    "pos": "adj.",
    "meaning": "广泛的；普遍的；分布广的",
    "forms": "spread v. 传播；widely adv. 广泛地；widespreadly adv. 广泛地",
    "family": [
      "spread v. 传播",
      "widely adv. 广泛地",
      "widespreadly adv. 广泛地"
    ],
    "collocations": [
      "widespread use",
      "widespread support",
      "widespread damage"
    ],
    "collocationTranslations": [
      "广泛使用",
      "广泛支持",
      "大范围破坏"
    ],
    "example": "The disease caused widespread concern.",
    "translation": "这种疾病引起了广泛关注。",
    "note": "widespread强调分布或影响范围广，常修饰use、support、damage等。"
  },
  {
    "word": "withdraw",
    "phonetic": "/wɪðˈdrɔː/",
    "pos": "v.",
    "meaning": "撤回；撤退；提取；退出",
    "forms": "withdrew 过去式；withdrawn 过去分词；withdrawal n. 撤回；提取",
    "family": [
      "withdrew 过去式",
      "withdrawn 过去分词",
      "withdrawal n. 撤回"
    ],
    "collocations": [
      "withdraw money",
      "withdraw from a competition",
      "withdraw an offer"
    ],
    "collocationTranslations": [
      "取钱",
      "退出比赛",
      "撤回提议"
    ],
    "example": "He decided to withdraw from the competition.",
    "translation": "他决定退出比赛。",
    "note": "withdraw是不规则动词：withdraw— withdrew—withdrawn；withdraw from表示退出。"
  },
  {
    "word": "withdrawal",
    "phonetic": "/wɪðˈdrɔːəl/",
    "pos": "n.",
    "meaning": "撤回；退出；取款；戒断",
    "forms": "withdraw v. 撤回；withdrawn adj. 内向的；withdrawable adj. 可提取的",
    "family": [
      "withdraw v. 撤回",
      "withdrawn adj. 内向的",
      "withdrawable adj. 可提取的"
    ],
    "collocations": [
      "withdrawal symptoms",
      "withdrawal from",
      "cash withdrawal"
    ],
    "collocationTranslations": [
      "戒断症状",
      "退出……",
      "现金取款"
    ],
    "example": "The bank allows cash withdrawal at any time.",
    "translation": "这家银行允许随时提取现金。",
    "note": "withdrawal可指退出、取款或戒断反应，需结合语境。"
  },
  {
    "word": "witness",
    "phonetic": "/ˈwɪtnəs/",
    "pos": "n./v.",
    "meaning": "目击者；证人；目睹；见证",
    "forms": "witnessed adj. 目睹的；witnessing n. 见证；eyewitness n. 目击者",
    "family": [
      "witnessed adj. 目睹的",
      "witnessing n. 见证",
      "eyewitness n. 目击者"
    ],
    "collocations": [
      "witness an event",
      "a key witness",
      "bear witness to"
    ],
    "collocationTranslations": [
      "目睹一件事",
      "关键证人",
      "为……作证；见证"
    ],
    "example": "She witnessed the accident.",
    "translation": "她目睹了这场事故。",
    "note": "witness既可作名词也可作动词；bear witness to表示见证或证明。"
  },
  {
    "word": "workforce",
    "phonetic": "/ˈwɜːkfɔːs/",
    "pos": "n.",
    "meaning": "劳动力；员工总数；劳动人口",
    "forms": "work n./v. 工作；worker n. 工人；workplace n. 工作场所",
    "family": [
      "work n./v. 工作",
      "worker n. 工人",
      "workplace n. 工作场所"
    ],
    "collocations": [
      "skilled workforce",
      "workforce development",
      "the entire workforce"
    ],
    "collocationTranslations": [
      "熟练劳动力",
      "劳动力发展",
      "全体员工"
    ],
    "example": "The company is training its workforce.",
    "translation": "公司正在培训员工。",
    "note": "workforce通常指一个组织或地区的全体劳动者。"
  },
  {
    "word": "workshop",
    "phonetic": "/ˈwɜːkʃɒp/",
    "pos": "n.",
    "meaning": "车间；研讨会；工作坊",
    "forms": "workshop-based adj. 以工作坊为基础的；workshop leader 工作坊主持人",
    "family": [
      "workshop-based adj. 以工作坊为基础的",
      "workshop leader 工作坊主持人"
    ],
    "collocations": [
      "attend a workshop",
      "writing workshop",
      "workshop discussion"
    ],
    "collocationTranslations": [
      "参加研讨会",
      "写作工作坊",
      "工作坊讨论"
    ],
    "example": "I attended a workshop on creative writing.",
    "translation": "我参加了一场关于创意写作的工作坊。",
    "note": "workshop可指实际生产车间，也可指互动式研讨会。"
  },
  {
    "word": "worthwhile",
    "phonetic": "/ˌwɜːθˈwaɪl/",
    "pos": "adj.",
    "meaning": "值得花时间/精力的；有意义的",
    "forms": "worth adj./n. 值得；worthy adj. 值得尊敬的；worthwhile activity 有意义的活动",
    "family": [
      "worth adj./n. 值得",
      "worthy adj. 值得尊敬的",
      "worthwhile activity 有意义的活动"
    ],
    "collocations": [
      "a worthwhile experience",
      "be worthwhile doing",
      "a worthwhile goal"
    ],
    "collocationTranslations": [
      "有意义的经历",
      "值得做某事",
      "值得追求的目标"
    ],
    "example": "Volunteering is a worthwhile experience.",
    "translation": "做志愿者是一段有意义的经历。",
    "note": "worthwhile表示值得投入时间或精力；可用It is worthwhile to do/doing。"
  },
  {
    "word": "wrap",
    "phonetic": "/ræp/",
    "pos": "v./n.",
    "meaning": "包裹；包扎；结束；包装材料",
    "forms": "wrapped adj. 包好的；wrapper n. 包装纸；wrapping n. 包装",
    "family": [
      "wrapped adj. 包好的",
      "wrapper n. 包装纸",
      "wrapping n. 包装"
    ],
    "collocations": [
      "wrap up a meeting",
      "wrap a gift",
      "be wrapped in"
    ],
    "collocationTranslations": [
      "结束会议",
      "包装礼物",
      "被包裹在……中"
    ],
    "example": "She wrapped the gift in colourful paper.",
    "translation": "她用彩纸包装了礼物。",
    "note": "wrap up可表示结束或总结；wrap sth. in表示用……包裹某物。"
  },
  {
    "word": "worry",
    "phonetic": "/ˈwʌri/",
    "pos": "v./n.",
    "meaning": "担心；使担忧；烦恼",
    "forms": "worried adj. 担心的；worrying adj. 令人担忧的；worryingly adv. 令人担忧地",
    "family": [
      "worried adj. 担心的",
      "worrying adj. 令人担忧的",
      "worryingly adv. 令人担忧地"
    ],
    "collocations": [
      "worry about",
      "be worried about",
      "cause worry"
    ],
    "collocationTranslations": [
      "担心……",
      "为……担心",
      "引起担忧"
    ],
    "example": "Don't worry about making mistakes.",
    "translation": "不要担心犯错。",
    "note": "worry about表示担心某事；be worried about表示处于担心状态。"
  },
  {
    "word": "worship",
    "phonetic": "/ˈwɜːʃɪp/",
    "pos": "n./v.",
    "meaning": "崇拜；敬奉；礼拜",
    "forms": "worshipper n. 崇拜者；worshipful adj. 崇敬的；worshipping n. 崇拜",
    "family": [
      "worshipper n. 崇拜者",
      "worshipful adj. 崇敬的",
      "worshipping n. 崇拜"
    ],
    "collocations": [
      "worship a god",
      "worship service",
      "hero worship"
    ],
    "collocationTranslations": [
      "敬奉神明",
      "礼拜仪式",
      "英雄崇拜"
    ],
    "example": "The building is used for worship.",
    "translation": "这座建筑用于礼拜。",
    "note": "worship可指宗教敬拜，也可指对人物的过度崇拜。"
  },
  {
    "word": "wound",
    "phonetic": "/wuːnd/",
    "pos": "n./v.",
    "meaning": "伤口；创伤；使受伤",
    "forms": "wounded adj. 受伤的；wounding adj. 伤人的；wound过去式/过去分词（wind的另一读音时注意区分）",
    "family": [
      "wounded adj. 受伤的",
      "wounding adj. 伤人的",
      "wound过去式/过去分词（wind的另一读音时注意区分）"
    ],
    "collocations": [
      "a serious wound",
      "wound one's pride",
      "be wounded in"
    ],
    "collocationTranslations": [
      "严重伤口",
      "伤害某人的自尊",
      "在……部位受伤"
    ],
    "example": "The soldier was wounded in the leg.",
    "translation": "这名士兵腿部受了伤。",
    "note": "wound作名词表示伤口，作动词表示使受伤；与wind的过去式拼写相同但读音不同。"
  },
  {
    "word": "yell",
    "phonetic": "/jel/",
    "pos": "v./n.",
    "meaning": "大喊；叫喊；喊声",
    "forms": "yelling n. 喊叫；yelled 过去式/过去分词；yeller n. 喊叫者",
    "family": [
      "yelling n. 喊叫",
      "yelled 过去式/过去分词",
      "yeller n. 喊叫者"
    ],
    "collocations": [
      "yell at sb.",
      "yell for help",
      "yell with excitement"
    ],
    "collocationTranslations": [
      "对某人大喊",
      "大声呼救",
      "兴奋地大叫"
    ],
    "example": "He yelled for help when he fell.",
    "translation": "他摔倒时大声呼救。",
    "note": "yell通常指声音很大的喊叫；yell at sb.常带有生气或责备意味。"
  },
  {
    "word": "yesterday",
    "phonetic": "/ˈjestədeɪ/",
    "pos": "adv./n.",
    "meaning": "昨天；不久前；往昔",
    "forms": "yesteryear n. 往昔；yesterday's adj. 昨天的；the day before yesterday 前天",
    "family": [
      "yesteryear n. 往昔",
      "yesterday's adj. 昨天的",
      "the day before yesterday 前天"
    ],
    "collocations": [
      "yesterday morning",
      "the day before yesterday",
      "as recently as yesterday"
    ],
    "collocationTranslations": [
      "昨天早上",
      "前天",
      "就在昨天"
    ],
    "example": "I saw her yesterday morning.",
    "translation": "我昨天早上见过她。",
    "note": "yesterday通常与一般过去时连用；the day before yesterday表示前天。"
  },
  {
    "word": "yet",
    "phonetic": "/jet/",
    "pos": "adv./conj.",
    "meaning": "还；尚；然而；到目前为止",
    "forms": "not yet 还没有；yet another 又一个；as yet 迄今为止",
    "family": [
      "not yet 还没有",
      "yet another 又一个",
      "as yet 迄今为止"
    ],
    "collocations": [
      "not yet",
      "have yet to do",
      "and yet"
    ],
    "collocationTranslations": [
      "还没有",
      "尚未做某事",
      "然而；可是"
    ],
    "example": "The train has not arrived yet.",
    "translation": "火车还没有到。",
    "note": "yet常用于疑问句和否定句；have yet to do表示尚未做某事。"
  },
  {
    "word": "yield",
    "phonetic": "/jiːld/",
    "pos": "v./n.",
    "meaning": "产生；屈服；让步；产量",
    "forms": "yielded 过去式/过去分词；yielding adj. 易屈服的；high-yield adj. 高产的",
    "family": [
      "yielded 过去式/过去分词",
      "yielding adj. 易屈服的",
      "high-yield adj. 高产的"
    ],
    "collocations": [
      "yield results",
      "yield to pressure",
      "crop yield"
    ],
    "collocationTranslations": [
      "产生结果",
      "屈服于压力",
      "农作物产量"
    ],
    "example": "The new method yielded good results.",
    "translation": "这种新方法取得了良好效果。",
    "note": "yield可表示产生结果、屈服或产量；yield to表示向……让步。"
  },
  {
    "word": "youngster",
    "phonetic": "/ˈjʌŋstə(r)/",
    "pos": "n.",
    "meaning": "年轻人；少年；儿童",
    "forms": "young adj. 年轻的；youngster n. 年轻人；youngish adj. 稍年轻的",
    "family": [
      "young adj. 年轻的",
      "youngster n. 年轻人",
      "youngish adj. 稍年轻的"
    ],
    "collocations": [
      "youngsters today",
      "a group of youngsters",
      "help youngsters"
    ],
    "collocationTranslations": [
      "如今的年轻人",
      "一群年轻人",
      "帮助青少年"
    ],
    "example": "The programme is designed for young people and youngsters.",
    "translation": "这个项目是为年轻人和青少年设计的。",
    "note": "youngster通常指儿童或年轻人，语气较口语。"
  },
  {
    "word": "yourself",
    "phonetic": "/jɔːˈself/",
    "pos": "pron.",
    "meaning": "你自己；亲自；独自",
    "forms": "yourselves pron. 你们自己；self-esteem n. 自尊；self-confidence n. 自信",
    "family": [
      "yourselves pron. 你们自己",
      "self-esteem n. 自尊",
      "self-confidence n. 自信"
    ],
    "collocations": [
      "by yourself",
      "help yourself",
      "be yourself"
    ],
    "collocationTranslations": [
      "独自；靠自己",
      "请自便；请随意",
      "做你自己"
    ],
    "example": "You should try to solve the problem yourself.",
    "translation": "你应该自己试着解决这个问题。",
    "note": "yourself用于单数；by yourself表示独自，help yourself表示请自便。"
  },
  {
    "word": "yourselves",
    "phonetic": "/jɔːˈselvz/",
    "pos": "pron.",
    "meaning": "你们自己；亲自",
    "forms": "yourself pron. 你自己；self-confidence n. 自信；self-respect n. 自尊",
    "family": [
      "yourself pron. 你自己",
      "self-confidence n. 自信",
      "self-respect n. 自尊"
    ],
    "collocations": [
      "by yourselves",
      "help yourselves",
      "enjoy yourselves"
    ],
    "collocationTranslations": [
      "你们独自；靠你们自己",
      "请随意；请自便",
      "玩得开心"
    ],
    "example": "Please make yourselves at home.",
    "translation": "请不要拘束。",
    "note": "yourselves是you的反身代词复数形式；enjoy yourselves表示玩得开心。"
  },
  {
    "word": "yearly",
    "phonetic": "/ˈjɪəli/",
    "pos": "adj./adv.",
    "meaning": "每年的；一年一次地",
    "forms": "year n. 年；annually adv. 每年；year-round adj./adv. 全年的",
    "family": [
      "year n. 年",
      "annually adv. 每年",
      "year-round adj./adv. 全年的"
    ],
    "collocations": [
      "yearly report",
      "yearly income",
      "once yearly"
    ],
    "collocationTranslations": [
      "年度报告",
      "年收入",
      "每年一次"
    ],
    "example": "The company publishes a yearly report.",
    "translation": "公司每年发布一份年度报告。",
    "note": "yearly可作形容词或副词；annually也表示每年。"
  },
  {
    "word": "youthful",
    "phonetic": "/ˈjuːθfl/",
    "pos": "adj.",
    "meaning": "年轻的；有朝气的；青春的",
    "forms": "youth n. 青年；youthfully adv. 年轻地；youthfulness n. 青春活力",
    "family": [
      "youth n. 青年",
      "youthfully adv. 年轻地",
      "youthfulness n. 青春活力"
    ],
    "collocations": [
      "youthful energy",
      "a youthful appearance",
      "youthful enthusiasm"
    ],
    "collocationTranslations": [
      "青春活力",
      "年轻的外表",
      "年轻人的热情"
    ],
    "example": "She has a youthful energy.",
    "translation": "她充满青春活力。",
    "note": "youthful强调年轻、有朝气；youth是名词。"
  },
  {
    "word": "x-ray",
    "phonetic": "/ˈeks reɪ/",
    "pos": "n./v.",
    "meaning": "X射线；X光片；用X光检查",
    "forms": "X-rayed adj. 经X光检查的；X-raying n. X光检查；radiography n. 放射摄影",
    "family": [
      "X-rayed adj. 经X光检查的",
      "X-raying n. X光检查",
      "radiography n. 放射摄影"
    ],
    "collocations": [
      "X-ray image",
      "chest X-ray",
      "have an X-ray"
    ],
    "collocationTranslations": [
      "X光图像",
      "胸部X光检查",
      "做X光检查"
    ],
    "example": "The doctor ordered a chest X-ray.",
    "translation": "医生安排了一次胸部X光检查。",
    "note": "X-ray可指射线、影像或检查；have an X-ray表示做X光检查。"
  },
  {
    "word": "xenon",
    "phonetic": "/ˈzenɒn/",
    "pos": "n.",
    "meaning": "氙（化学元素）",
    "forms": "xenon gas 氙气；xenon lamp 氙灯；xenon-based adj. 基于氙的",
    "family": [
      "xenon gas 氙气",
      "xenon lamp 氙灯",
      "xenon-based adj. 基于氙的"
    ],
    "collocations": [
      "xenon gas",
      "xenon lamp",
      "xenon headlights"
    ],
    "collocationTranslations": [
      "氙气",
      "氙灯",
      "氙气车灯"
    ],
    "example": "Xenon is a noble gas.",
    "translation": "氙是一种稀有气体。",
    "note": "xenon是化学元素氙，元素符号为Xe。"
  },
  {
    "word": "yawn",
    "phonetic": "/jɔːn/",
    "pos": "v./n.",
    "meaning": "打哈欠；哈欠",
    "forms": "yawning adj. 打哈欠的；yawned 过去式/过去分词；yawner n. 打哈欠的人",
    "family": [
      "yawning adj. 打哈欠的",
      "yawned 过去式/过去分词",
      "yawner n. 打哈欠的人"
    ],
    "collocations": [
      "give a yawn",
      "yawn widely",
      "can't stop yawning"
    ],
    "collocationTranslations": [
      "打一个哈欠",
      "大大地打哈欠",
      "忍不住打哈欠"
    ],
    "example": "He began to yawn during the lecture.",
    "translation": "他在讲座期间开始打哈欠。",
    "note": "yawn既可作动词也可作名词；give a yawn表示打一个哈欠。"
  },
  {
    "word": "yard",
    "phonetic": "/jɑːd/",
    "pos": "n.",
    "meaning": "院子；场地；码（长度单位）",
    "forms": "yardage n. 码数；yardstick n. 码尺；backyard n. 后院",
    "family": [
      "yardage n. 码数",
      "yardstick n. 码尺",
      "backyard n. 后院"
    ],
    "collocations": [
      "in the yard",
      "back yard",
      "a yard long"
    ],
    "collocationTranslations": [
      "在院子里",
      "后院",
      "一 yard长"
    ],
    "example": "The children are playing in the yard.",
    "translation": "孩子们正在院子里玩。",
    "note": "yard可指院子或长度单位码，1 yard约等于0.9144米。"
  },
  {
    "word": "yarn",
    "phonetic": "/jɑːn/",
    "pos": "n.",
    "meaning": "纱线；毛线；故事（口语）",
    "forms": "yarn-dyed adj. 色织的；yarn-based adj. 纱线制的；yarn spinning 纺纱",
    "family": [
      "yarn-dyed adj. 色织的",
      "yarn-based adj. 纱线制的",
      "yarn spinning 纺纱"
    ],
    "collocations": [
      "a ball of yarn",
      "wool yarn",
      "spin a yarn"
    ],
    "collocationTranslations": [
      "一团毛线",
      "羊毛纱线",
      "讲故事；编故事"
    ],
    "example": "She bought a ball of wool yarn.",
    "translation": "她买了一团羊毛线。",
    "note": "yarn可指纱线，也可在口语中指故事；spin a yarn表示讲故事。"
  },
{
  "word": "eager",
  "phonetic": "/ˈiːɡə(r)/",
  "pos": "adj.",
  "meaning": "热切的；渴望的",
  "forms": "eagerly adv. 热切地；eagerness n. 渴望",
  "family": [
    "eagerly adv. 热切地；eagerness n. 渴望"
  ],
  "collocations": [
    "be eager to do",
    "be eager for",
    "an eager learner"
  ],
  "example": "She is eager to learn new skills.",
  "translation": "她渴望学习新技能。",
  "note": "be eager to do sth.表示迫切想做某事。",
  "collocationTranslations": [
    "渴望做某事",
    "渴望得到……",
    "积极好学的人"
  ]
},
{
  "word": "earn",
  "phonetic": "/ɜːn/",
  "pos": "v.",
  "meaning": "挣得；赢得；获得",
  "forms": "earns · earned · earning；earnings n. 收入",
  "family": [
    "earns · earned · earning；earnings n. 收入"
  ],
  "collocations": [
    "earn money",
    "earn a living",
    "earn respect"
  ],
  "example": "He works hard to earn a living.",
  "translation": "他努力工作以谋生。",
  "note": "earn强调通过劳动或行为获得；earn respect表示赢得尊重。",
  "collocationTranslations": [
    "挣钱",
    "谋生",
    "赢得尊重"
  ]
},
{
  "word": "effort",
  "phonetic": "/ˈefət/",
  "pos": "n.",
  "meaning": "努力；费力的事",
  "forms": "effortless adj. 不费力的；effortlessly adv. 轻松地",
  "family": [
    "effortless adj. 不费力的；effortlessly adv. 轻松地"
  ],
  "collocations": [
    "make an effort",
    "put effort into",
    "with little effort"
  ],
  "example": "Learning a language takes time and effort.",
  "translation": "学习一门语言需要时间和努力。",
  "note": "effort通常作可数或不可数名词；make an effort to do表示努力做。",
  "collocationTranslations": [
    "作出努力",
    "把精力投入……",
    "毫不费力地"
  ]
},
{
  "word": "elderly",
  "phonetic": "/ˈeldəli/",
  "pos": "adj.",
  "meaning": "年长的；上了年纪的",
  "forms": "elder n./adj. 长者；年长的；elderly people 老年人",
  "family": [
    "elder n./adj. 长者；年长的；elderly people 老年人"
  ],
  "collocations": [
    "elderly people",
    "an elderly woman",
    "care for the elderly"
  ],
  "example": "The bus offers special seats for elderly passengers.",
  "translation": "这辆公交车为年长乘客提供专座。",
  "note": "elderly比old更委婉，常用于描述老年人。",
  "collocationTranslations": [
    "老年人",
    "一位年长的女士",
    "照顾老年人"
  ]
},
{
  "word": "elect",
  "phonetic": "/ɪˈlekt/",
  "pos": "v.",
  "meaning": "选举；选择",
  "forms": "election n. 选举；electoral adj. 选举的；elected adj. 当选的",
  "family": [
    "election n. 选举；electoral adj. 选举的；elected adj. 当选的"
  ],
  "collocations": [
    "elect a president",
    "be elected",
    "election campaign"
  ],
  "example": "The committee elected her chairperson.",
  "translation": "委员会选举她担任主席。",
  "note": "elect通常指通过投票选出；be elected as/to表示当选。",
  "collocationTranslations": [
    "选举总统",
    "当选",
    "竞选活动"
  ]
},
{
  "word": "element",
  "phonetic": "/ˈelɪmənt/",
  "pos": "n.",
  "meaning": "元素；要素；成分",
  "forms": "elemental adj. 基本的；elementary adj. 基础的",
  "family": [
    "elemental adj. 基本的；elementary adj. 基础的"
  ],
  "collocations": [
    "chemical element",
    "key element",
    "elements of success"
  ],
  "example": "Trust is an important element of friendship.",
  "translation": "信任是友谊的重要组成部分。",
  "note": "element可指化学元素，也可指构成整体的基本要素。",
  "collocationTranslations": [
    "化学元素",
    "关键要素",
    "成功的基本因素"
  ]
},
{
  "word": "eliminate",
  "phonetic": "/ɪˈlɪmɪneɪt/",
  "pos": "v.",
  "meaning": "消除；排除；淘汰",
  "forms": "elimination n. 消除；淘汰；eliminator n. 淘汰者/装置",
  "family": [
    "elimination n. 消除；淘汰；eliminator n. 淘汰者/装置"
  ],
  "collocations": [
    "eliminate errors",
    "eliminate the risk",
    "be eliminated"
  ],
  "example": "We need to eliminate unnecessary steps.",
  "translation": "我们需要删去不必要的步骤。",
  "note": "eliminate常用于问题、风险、错误或竞赛淘汰语境。",
  "collocationTranslations": [
    "消除错误",
    "消除风险",
    "被淘汰"
  ]
},
{
  "word": "emerge",
  "phonetic": "/ɪˈmɜːdʒ/",
  "pos": "v.",
  "meaning": "出现；显现；浮现",
  "forms": "emergence n. 出现；emerging adj. 新兴的",
  "family": [
    "emergence n. 出现；emerging adj. 新兴的"
  ],
  "collocations": [
    "emerge from",
    "emerge as",
    "new problems emerge"
  ],
  "example": "New evidence emerged during the investigation.",
  "translation": "调查过程中出现了新的证据。",
  "note": "emerge是不及物动词，常与from或as搭配。",
  "collocationTranslations": [
    "从……中出现",
    "作为……出现",
    "新问题出现"
  ]
},
{
  "word": "emotion",
  "phonetic": "/ɪˈməʊʃn/",
  "pos": "n.",
  "meaning": "情感；情绪",
  "forms": "emotional adj. 情绪的；emotionally adv. 情绪上",
  "family": [
    "emotional adj. 情绪的；emotionally adv. 情绪上"
  ],
  "collocations": [
    "strong emotion",
    "control one's emotions",
    "emotional support"
  ],
  "example": "Music can express emotion without words.",
  "translation": "音乐可以不借助语言表达情感。",
  "note": "emotion偏向具体情感；emotion常用复数表示多种情绪。",
  "collocationTranslations": [
    "强烈的情感",
    "控制自己的情绪",
    "情感支持"
  ]
},
{
  "word": "encourage",
  "phonetic": "/ɪnˈkʌrɪdʒ/",
  "pos": "v.",
  "meaning": "鼓励；支持；促进",
  "forms": "encouragement n. 鼓励；encouraging adj. 令人鼓舞的",
  "family": [
    "encouragement n. 鼓励；encouraging adj. 令人鼓舞的"
  ],
  "collocations": [
    "encourage sb. to do",
    "encourage the use of",
    "feel encouraged"
  ],
  "example": "My parents encourage me to read every day.",
  "translation": "父母鼓励我每天阅读。",
  "note": "encourage sb. to do sth.；其反义词discourage表示劝阻。",
  "collocationTranslations": [
    "鼓励某人做某事",
    "鼓励使用……",
    "受到鼓舞"
  ]
},
{
  "word": "engage",
  "phonetic": "/ɪnˈɡeɪdʒ/",
  "pos": "v.",
  "meaning": "参加；从事；吸引；雇用",
  "forms": "engagement n. 参与；订婚；engaged adj. 忙于的",
  "family": [
    "engagement n. 参与；订婚；engaged adj. 忙于的"
  ],
  "collocations": [
    "engage in",
    "be engaged in",
    "engage the audience"
  ],
  "example": "Students should engage in class discussions.",
  "translation": "学生应该参与课堂讨论。",
  "note": "engage in sth.表示参加或从事；be engaged to sb.表示与某人订婚。",
  "collocationTranslations": [
    "参与……",
    "忙于……",
    "吸引观众"
  ]
},
{
  "word": "enhance",
  "phonetic": "/ɪnˈhɑːns/",
  "pos": "v.",
  "meaning": "提高；增强；改善",
  "forms": "enhancement n. 提高；enhanced adj. 增强的",
  "family": [
    "enhancement n. 提高；enhanced adj. 增强的"
  ],
  "collocations": [
    "enhance skills",
    "enhance efficiency",
    "enhance the quality of"
  ],
  "example": "Regular practice can enhance your speaking skills.",
  "translation": "经常练习可以提高你的口语能力。",
  "note": "enhance多用于能力、质量、效果或价值的提升。",
  "collocationTranslations": [
    "提高技能",
    "提高效率",
    "提升……的质量"
  ]
},
{
  "word": "enormous",
  "phonetic": "/ɪˈnɔːməs/",
  "pos": "adj.",
  "meaning": "巨大的；极大的",
  "forms": "enormously adv. 极其；enormity n. 巨大",
  "family": [
    "enormously adv. 极其；enormity n. 巨大"
  ],
  "collocations": [
    "enormous amount",
    "enormous pressure",
    "enormous success"
  ],
  "example": "The project requires an enormous amount of time.",
  "translation": "这个项目需要大量时间。",
  "note": "enormous强调规模或程度很大，常修饰amount、pressure等。",
  "collocationTranslations": [
    "大量",
    "巨大的压力",
    "巨大的成功"
  ]
},
{
  "word": "ensure",
  "phonetic": "/ɪnˈʃʊə(r)/",
  "pos": "v.",
  "meaning": "确保；保证",
  "forms": "ensured · ensuring；ensurement较少用",
  "family": [
    "ensured · ensuring；ensurement较少用"
  ],
  "collocations": [
    "ensure safety",
    "ensure that",
    "ensure success"
  ],
  "example": "Please ensure that all doors are closed.",
  "translation": "请确保所有门都关好了。",
  "note": "ensure后可接名词或that从句；不要与insure（投保）混淆。",
  "collocationTranslations": [
    "确保安全",
    "确保……",
    "保证成功"
  ]
},
{
  "word": "establish",
  "phonetic": "/ɪˈstæblɪʃ/",
  "pos": "v.",
  "meaning": "建立；确立；证实",
  "forms": "establishment n. 建立；established adj. 已确立的",
  "family": [
    "establishment n. 建立；established adj. 已确立的"
  ],
  "collocations": [
    "establish a company",
    "establish a relationship",
    "establish the facts"
  ],
  "example": "The two countries established diplomatic relations.",
  "translation": "两国建立了外交关系。",
  "note": "establish可表示建立制度、关系，也可表示证实事实。",
  "collocationTranslations": [
    "创办公司",
    "建立关系",
    "查明事实"
  ]
},
{
  "word": "evaluate",
  "phonetic": "/ɪˈvæljueɪt/",
  "pos": "v.",
  "meaning": "评价；评估",
  "forms": "evaluation n. 评价；evaluator n. 评价者",
  "family": [
    "evaluation n. 评价；evaluator n. 评价者"
  ],
  "collocations": [
    "evaluate performance",
    "evaluate the results",
    "evaluate carefully"
  ],
  "example": "We need to evaluate the results carefully.",
  "translation": "我们需要仔细评估结果。",
  "note": "evaluate强调依据标准作判断；evaluation为名词。",
  "collocationTranslations": [
    "评估表现",
    "评估结果",
    "仔细评价"
  ]
},
{
  "word": "evidence",
  "phonetic": "/ˈevɪdəns/",
  "pos": "n.",
  "meaning": "证据；证明；迹象",
  "forms": "evident adj. 明显的；evidently adv. 显然",
  "family": [
    "evident adj. 明显的；evidently adv. 显然"
  ],
  "collocations": [
    "strong evidence",
    "evidence of",
    "provide evidence"
  ],
  "example": "There is no evidence that he broke the rule.",
  "translation": "没有证据表明他违反了规定。",
  "note": "evidence通常作不可数名词；表示一条证据可说a piece of evidence。",
  "collocationTranslations": [
    "有力证据",
    "……的迹象",
    "提供证据"
  ]
},
{
  "word": "expand",
  "phonetic": "/ɪkˈspænd/",
  "pos": "v.",
  "meaning": "扩大；扩展；膨胀",
  "forms": "expansion n. 扩大；expanded adj. 扩展的",
  "family": [
    "expansion n. 扩大；expanded adj. 扩展的"
  ],
  "collocations": [
    "expand a business",
    "expand rapidly",
    "expand on an idea"
  ],
  "example": "The company plans to expand its business overseas.",
  "translation": "这家公司计划将业务扩展到海外。",
  "note": "expand可指规模扩大，也可指详细阐述；expand on表示进一步说明。",
  "collocationTranslations": [
    "扩大业务",
    "迅速扩张",
    "进一步阐述一个想法"
  ]
},
{
  "word": "experiment",
  "phonetic": "/ɪkˈsperɪmənt/",
  "pos": "n./v.",
  "meaning": "实验；试验；尝试",
  "forms": "experimental adj. 实验的；experimentally adv. 通过实验",
  "family": [
    "experimental adj. 实验的；experimentally adv. 通过实验"
  ],
  "collocations": [
    "do an experiment",
    "carry out an experiment",
    "experiment with"
  ],
  "example": "The students carried out an experiment in the lab.",
  "translation": "学生们在实验室里做了一项实验。",
  "note": "experiment作名词常与do/carry out搭配；作动词常用experiment with。",
  "collocationTranslations": [
    "做实验",
    "进行实验",
    "用……做试验"
  ]
},
{
  "word": "explore",
  "phonetic": "/ɪkˈsplɔː(r)/",
  "pos": "v.",
  "meaning": "探索；探究；考察",
  "forms": "exploration n. 探索；explorer n. 探险者；exploratory adj. 探索性的",
  "family": [
    "exploration n. 探索；explorer n. 探险者；exploratory adj. 探索性的"
  ],
  "collocations": [
    "explore space",
    "explore a problem",
    "explore the possibility"
  ],
  "example": "Scientists are exploring new ways to store energy.",
  "translation": "科学家正在探索储存能源的新方法。",
  "note": "explore既可指实地探索，也可指研究问题或可能性。",
  "collocationTranslations": [
    "探索太空",
    "探究问题",
    "探索这种可能性"
  ]
},
{
  "word": "factor",
  "phonetic": "/ˈfæktə(r)/",
  "pos": "n.",
  "meaning": "因素；要素；系数",
  "forms": "factorial adj./n. 阶乘的/阶乘；factorization n. 因式分解",
  "family": [
    "factorial adj./n. 阶乘的/阶乘；factorization n. 因式分解"
  ],
  "collocations": [
    "key factor",
    "factor in",
    "a major factor"
  ],
  "example": "Cost is an important factor in our decision.",
  "translation": "成本是我们作出决定时的重要因素。",
  "note": "factor in表示把某因素考虑在内；数学中factor也可指因子。",
  "collocationTranslations": [
    "关键因素",
    "把……考虑进去",
    "主要因素"
  ]
},
{
  "word": "feature",
  "phonetic": "/ˈfiːtʃə(r)/",
  "pos": "n./v.",
  "meaning": "特征；特点；以……为特色",
  "forms": "featured adj. 作为特色的；featureless adj. 无特色的",
  "family": [
    "featured adj. 作为特色的；featureless adj. 无特色的"
  ],
  "collocations": [
    "main feature",
    "special feature",
    "feature in"
  ],
  "example": "The phone has several useful features.",
  "translation": "这部手机有几个实用功能。",
  "note": "feature作动词可表示以……为特色或由……主演。",
  "collocationTranslations": [
    "主要特征",
    "特殊功能",
    "在……中担任重要角色"
  ]
},
{
  "word": "flexible",
  "phonetic": "/ˈfleksəbl/",
  "pos": "adj.",
  "meaning": "灵活的；柔韧的；可变通的",
  "forms": "flexibility n. 灵活性；flexibly adv. 灵活地；inflexible adj. 不灵活的",
  "family": [
    "flexibility n. 灵活性；flexibly adv. 灵活地；inflexible adj. 不灵活的"
  ],
  "collocations": [
    "flexible schedule",
    "flexible approach",
    "be flexible about"
  ],
  "example": "A flexible schedule helps students manage their time.",
  "translation": "灵活的时间安排有助于学生管理时间。",
  "note": "flexible可描述时间、方法，也可描述材料的柔韧性。",
  "collocationTranslations": [
    "灵活的日程",
    "灵活的方法",
    "对……灵活处理"
  ]
},
{
  "word": "focus",
  "phonetic": "/ˈfəʊkəs/",
  "pos": "n./v.",
  "meaning": "焦点；重点；集中注意力",
  "forms": "focuses · focused/focussed · focusing/focussing；focused adj. 专注的",
  "family": [
    "focuses · focused/focussed · focusing/focussing；focused adj. 专注的"
  ],
  "collocations": [
    "focus on",
    "the focus of",
    "bring sth into focus"
  ],
  "example": "Try to focus on one task at a time.",
  "translation": "尽量一次专注于一项任务。",
  "note": "focus on后接名词或动名词；注意名词复数为focuses。",
  "collocationTranslations": [
    "专注于……",
    "……的重点",
    "使……清晰"
  ]
},
{
  "word": "frequent",
  "phonetic": "/ˈfriːkwənt/",
  "pos": "adj.",
  "meaning": "频繁的；经常发生的",
  "forms": "frequently adv. 经常地；frequency n. 频率",
  "family": [
    "frequently adv. 经常地；frequency n. 频率"
  ],
  "collocations": [
    "frequent visits",
    "frequent changes",
    "a frequent visitor"
  ],
  "example": "Frequent practice improves pronunciation.",
  "translation": "经常练习能改善发音。",
  "note": "frequent作形容词，frequently作副词；frequency也可表示物理频率。",
  "collocationTranslations": [
    "频繁拜访",
    "频繁变化",
    "常客"
  ]
},
{
  "word": "function",
  "phonetic": "/ˈfʌŋkʃn/",
  "pos": "n./v.",
  "meaning": "功能；作用；运转；起作用",
  "forms": "functional adj. 功能性的；functionality n. 功能；functioning n. 运作",
  "family": [
    "functional adj. 功能性的；functionality n. 功能；functioning n. 运作"
  ],
  "collocations": [
    "main function",
    "function as",
    "perform a function"
  ],
  "example": "The heart functions as a pump.",
  "translation": "心脏起到泵的作用。",
  "note": "function as表示起……作用；数学中function指函数。",
  "collocationTranslations": [
    "主要功能",
    "充当……",
    "发挥作用"
  ]
},
{
  "word": "fundamental",
  "phonetic": "/ˌfʌndəˈmentl/",
  "pos": "adj./n.",
  "meaning": "基本的；根本的；基本原理",
  "forms": "fundamentally adv. 根本上；fundamentals n. 基本原理",
  "family": [
    "fundamentally adv. 根本上；fundamentals n. 基本原理"
  ],
  "collocations": [
    "fundamental principle",
    "fundamental change",
    "the fundamentals of"
  ],
  "example": "Trust is fundamental to a good relationship.",
  "translation": "信任是良好关系的基础。",
  "note": "fundamental强调构成基础或本质的重要性。",
  "collocationTranslations": [
    "基本原理",
    "根本变化",
    "……的基本知识"
  ]
},
{
  "word": "gain",
  "phonetic": "/ɡeɪn/",
  "pos": "v./n.",
  "meaning": "获得；增加；收益",
  "forms": "gains · gained · gaining；gainful adj. 有收益的",
  "family": [
    "gains · gained · gaining；gainful adj. 有收益的"
  ],
  "collocations": [
    "gain experience",
    "gain weight",
    "gain access to"
  ],
  "example": "You can gain valuable experience from volunteering.",
  "translation": "你可以从志愿活动中获得宝贵经验。",
  "note": "gain常指逐渐获得；gain access to表示获得使用或进入的机会。",
  "collocationTranslations": [
    "获得经验",
    "体重增加",
    "获得……的使用权"
  ]
},
{
  "word": "generate",
  "phonetic": "/ˈdʒenəreɪt/",
  "pos": "v.",
  "meaning": "产生；引起；发电",
  "forms": "generation n. 产生；一代；generator n. 发电机；generative adj. 生成的",
  "family": [
    "generation n. 产生；一代；generator n. 发电机；generative adj. 生成的"
  ],
  "collocations": [
    "generate electricity",
    "generate ideas",
    "generate income"
  ],
  "example": "Wind turbines generate electricity.",
  "translation": "风力涡轮机发电。",
  "note": "generate常用于能量、想法、收入或结果的产生。",
  "collocationTranslations": [
    "发电",
    "产生想法",
    "创造收入"
  ]
},
{
  "word": "enrich",
  "phonetic": "/ɪnˈrɪtʃ/",
  "pos": "v.",
  "meaning": "使丰富；充实；使富有",
  "forms": "enrichment n. 丰富；enriched adj. 丰富的",
  "family": [
    "enrichment n. 丰富；enriched adj. 丰富的"
  ],
  "collocations": [
    "enrich the experience",
    "enrich the soil",
    "be enriched by"
  ],
  "example": "Reading can enrich your knowledge and imagination.",
  "translation": "阅读能够丰富你的知识和想象力。",
  "note": "enrich强调使内容、经验或资源更加丰富。",
  "collocationTranslations": [
    "丰富这段经历",
    "改良土壤",
    "因……而丰富"
  ]
},
{
  "word": "enterprise",
  "phonetic": "/ˈentəpraɪz/",
  "pos": "n.",
  "meaning": "企业；事业；进取心",
  "forms": "enterprising adj. 有事业心的；entrepreneur n. 企业家",
  "family": [
    "enterprising adj. 有事业心的；entrepreneur n. 企业家"
  ],
  "collocations": [
    "business enterprise",
    "private enterprise",
    "show enterprise"
  ],
  "example": "The new enterprise created many jobs.",
  "translation": "这家新企业创造了许多就业岗位。",
  "note": "enterprise可指企业，也可指富有创造力和主动性的事业。",
  "collocationTranslations": [
    "商业企业",
    "私营企业",
    "表现出进取心"
  ]
},
{
  "word": "enthusiasm",
  "phonetic": "/ɪnˈθjuːziæzəm/",
  "pos": "n.",
  "meaning": "热情；热忱",
  "forms": "enthusiastic adj. 热情的；enthusiastically adv. 热情地",
  "family": [
    "enthusiastic adj. 热情的；enthusiastically adv. 热情地"
  ],
  "collocations": [
    "with enthusiasm",
    "enthusiasm for",
    "show enthusiasm"
  ],
  "example": "Her enthusiasm for science inspired her classmates.",
  "translation": "她对科学的热情激励了同学们。",
  "note": "enthusiasm for sth.表示对某事的热情。",
  "collocationTranslations": [
    "满怀热情",
    "对……的热情",
    "表现出热情"
  ]
},
{
  "word": "equivalent",
  "phonetic": "/ɪˈkwɪvələnt/",
  "pos": "adj./n.",
  "meaning": "相等的；等价物；对应物",
  "forms": "equivalence n. 等价；equivalently adv. 等价地",
  "family": [
    "equivalence n. 等价；equivalently adv. 等价地"
  ],
  "collocations": [
    "be equivalent to",
    "the equivalent of",
    "equivalent value"
  ],
  "example": "One kilometre is equivalent to one thousand metres.",
  "translation": "一公里等于一千米。",
  "note": "be equivalent to中的to是介词，后接名词或动名词。",
  "collocationTranslations": [
    "相当于……",
    "……的等价物",
    "等价值"
  ]
},
{
  "word": "era",
  "phonetic": "/ˈɪərə/",
  "pos": "n.",
  "meaning": "时代；年代；纪元",
  "forms": "historical era 历史时代；new era 新时代",
  "family": [
    "historical era 历史时代；new era 新时代"
  ],
  "collocations": [
    "the digital era",
    "a new era",
    "in the modern era"
  ],
  "example": "We live in the digital era.",
  "translation": "我们生活在数字时代。",
  "note": "era强调具有共同特征的一段历史时期。",
  "collocationTranslations": [
    "数字时代",
    "一个新时代",
    "在现代"
  ]
},
{
  "word": "essential",
  "phonetic": "/ɪˈsenʃl/",
  "pos": "adj./n.",
  "meaning": "必要的；本质的；必需品",
  "forms": "essentially adv. 本质上；essence n. 本质",
  "family": [
    "essentially adv. 本质上；essence n. 本质"
  ],
  "collocations": [
    "be essential to",
    "essential skills",
    "the essentials"
  ],
  "example": "Sleep is essential to good health.",
  "translation": "睡眠对身体健康至关重要。",
  "note": "be essential to表示对……必不可少；essential可作名词表示必需品。",
  "collocationTranslations": [
    "对……至关重要",
    "基本技能",
    "必需品"
  ]
},
{
  "word": "ethical",
  "phonetic": "/ˈeθɪkl/",
  "pos": "adj.",
  "meaning": "伦理的；道德的",
  "forms": "ethics n. 伦理学；ethically adv. 合乎道德地",
  "family": [
    "ethics n. 伦理学；ethically adv. 合乎道德地"
  ],
  "collocations": [
    "ethical issue",
    "ethical standards",
    "ethical decision"
  ],
  "example": "Scientists must consider ethical issues.",
  "translation": "科学家必须考虑伦理问题。",
  "note": "ethical常用于科技、医学、商业等领域的伦理讨论。",
  "collocationTranslations": [
    "伦理问题",
    "道德标准",
    "合乎伦理的决定"
  ]
},
{
  "word": "eventually",
  "phonetic": "/ɪˈventʃuəli/",
  "pos": "adv.",
  "meaning": "最终；终于",
  "forms": "eventual adj. 最终的；eventuality n. 可能发生的情况",
  "family": [
    "eventual adj. 最终的；eventuality n. 可能发生的情况"
  ],
  "collocations": [
    "eventually succeed",
    "eventually become",
    "eventually reach"
  ],
  "example": "After several attempts, she eventually succeeded.",
  "translation": "经过几次尝试，她最终成功了。",
  "note": "eventually强调经过一段过程后最终发生，不等于possibly。",
  "collocationTranslations": [
    "最终成功",
    "最终成为",
    "最终到达"
  ]
},
{
  "word": "exceed",
  "phonetic": "/ɪkˈsiːd/",
  "pos": "v.",
  "meaning": "超过；超出",
  "forms": "exceeded · exceeding；excess n. 过量；excessive adj. 过度的",
  "family": [
    "exceeded · exceeding；excess n. 过量；excessive adj. 过度的"
  ],
  "collocations": [
    "exceed the limit",
    "exceed expectations",
    "not exceed"
  ],
  "example": "The cost must not exceed the budget.",
  "translation": "费用不得超过预算。",
  "note": "exceed是及物动词，后直接接被超过的数量或标准。",
  "collocationTranslations": [
    "超过限度",
    "超出预期",
    "不得超过"
  ]
},
{
  "word": "exception",
  "phonetic": "/ɪkˈsepʃn/",
  "pos": "n.",
  "meaning": "例外；除外",
  "forms": "exceptional adj. 杰出的；exceptionally adv. 特别地",
  "family": [
    "exceptional adj. 杰出的；exceptionally adv. 特别地"
  ],
  "collocations": [
    "with the exception of",
    "make an exception",
    "without exception"
  ],
  "example": "Everyone passed the test, with one exception.",
  "translation": "除一人外，所有人都通过了测试。",
  "note": "make an exception表示破例；exception to表示……的例外。",
  "collocationTranslations": [
    "除……之外",
    "破例",
    "无一例外"
  ]
},
{
  "word": "exclusive",
  "phonetic": "/ɪkˈskluːsɪv/",
  "pos": "adj.",
  "meaning": "独有的；排他的；专用的",
  "forms": "exclusively adv. 专门地；exclusivity n. 独占性",
  "family": [
    "exclusively adv. 专门地；exclusivity n. 独占性"
  ],
  "collocations": [
    "exclusive right",
    "exclusive interview",
    "exclusive access"
  ],
  "example": "The magazine published an exclusive interview.",
  "translation": "这本杂志刊登了一篇独家专访。",
  "note": "exclusive常指仅供某人或某机构使用，不对外开放。",
  "collocationTranslations": [
    "专有权",
    "独家采访",
    "专用访问权限"
  ]
},
{
  "word": "expense",
  "phonetic": "/ɪkˈspens/",
  "pos": "n.",
  "meaning": "费用；开支；代价",
  "forms": "expensive adj. 昂贵的；inexpensive adj. 不贵的",
  "family": [
    "expensive adj. 昂贵的；inexpensive adj. 不贵的"
  ],
  "collocations": [
    "at the expense of",
    "cover the expenses",
    "travel expenses"
  ],
  "example": "We should reduce unnecessary expenses.",
  "translation": "我们应该减少不必要的开支。",
  "note": "at the expense of表示以牺牲……为代价。",
  "collocationTranslations": [
    "以牺牲……为代价",
    "支付费用",
    "差旅费"
  ]
},
{
  "word": "expose",
  "phonetic": "/ɪkˈspəʊz/",
  "pos": "v.",
  "meaning": "暴露；揭露；使接触",
  "forms": "exposure n. 暴露；exposed adj. 暴露的",
  "family": [
    "exposure n. 暴露；exposed adj. 暴露的"
  ],
  "collocations": [
    "expose sb. to",
    "expose the truth",
    "be exposed to"
  ],
  "example": "Children should not be exposed to harmful content.",
  "translation": "儿童不应接触有害内容。",
  "note": "expose sb. to sth.表示使某人接触某物；被动形式be exposed to常见。",
  "collocationTranslations": [
    "使某人接触……",
    "揭露真相",
    "接触到……"
  ]
},
{
  "word": "exposure",
  "phonetic": "/ɪkˈspəʊʒə(r)/",
  "pos": "n.",
  "meaning": "暴露；接触；曝光",
  "forms": "expose v. 暴露；exposed adj. 暴露的",
  "family": [
    "expose v. 暴露；exposed adj. 暴露的"
  ],
  "collocations": [
    "exposure to sunlight",
    "media exposure",
    "long-term exposure"
  ],
  "example": "Long-term exposure to noise can affect sleep.",
  "translation": "长期暴露在噪声中会影响睡眠。",
  "note": "exposure to后接接触对象；可指物理暴露或媒体曝光。",
  "collocationTranslations": [
    "日晒",
    "媒体曝光",
    "长期接触"
  ]
},
{
  "word": "extend",
  "phonetic": "/ɪkˈstend/",
  "pos": "v.",
  "meaning": "延伸；延长；扩大；提供",
  "forms": "extension n. 延伸；延期；extensive adj. 广泛的",
  "family": [
    "extension n. 延伸；延期；extensive adj. 广泛的"
  ],
  "collocations": [
    "extend a deadline",
    "extend an invitation",
    "extend to"
  ],
  "example": "The school decided to extend the deadline.",
  "translation": "学校决定延长截止日期。",
  "note": "extend可表示时间延长、范围扩大，也可表示正式提供。",
  "collocationTranslations": [
    "延长截止日期",
    "发出邀请",
    "延伸到……"
  ]
},
{
  "word": "extension",
  "phonetic": "/ɪkˈstenʃn/",
  "pos": "n.",
  "meaning": "延长；扩展；延期；分机",
  "forms": "extend v. 延长；extensive adj. 广泛的",
  "family": [
    "extend v. 延长；extensive adj. 广泛的"
  ],
  "collocations": [
    "deadline extension",
    "phone extension",
    "file extension"
  ],
  "example": "We asked for a two-day extension.",
  "translation": "我们申请延期两天。",
  "note": "extension也可指电话分机、文件扩展名，需结合语境。",
  "collocationTranslations": [
    "截止日期延期",
    "电话分机",
    "文件扩展名"
  ]
},
{
  "word": "extraordinary",
  "phonetic": "/ɪkˈstrɔːdnri/",
  "pos": "adj.",
  "meaning": "非凡的；特别的；意想不到的",
  "forms": "extraordinarily adv. 非常地；extraordinary event 非凡事件",
  "family": [
    "extraordinarily adv. 非常地；extraordinary event 非凡事件"
  ],
  "collocations": [
    "extraordinary ability",
    "extraordinary effort",
    "extraordinary circumstances"
  ],
  "example": "She showed extraordinary courage.",
  "translation": "她表现出了非凡的勇气。",
  "note": "extraordinary强调超出寻常，常用于能力、表现或事件。",
  "collocationTranslations": [
    "非凡的能力",
    "格外努力",
    "特殊情况"
  ]
},
{
  "word": "extreme",
  "phonetic": "/ɪkˈstriːm/",
  "pos": "adj./n.",
  "meaning": "极端的；极度的；极端",
  "forms": "extremely adv. 极其；extremity n. 极端",
  "family": [
    "extremely adv. 极其；extremity n. 极端"
  ],
  "collocations": [
    "extreme weather",
    "to an extreme",
    "extreme measures"
  ],
  "example": "The region is facing extreme weather.",
  "translation": "这个地区正面临极端天气。",
  "note": "extreme既可作形容词也可作名词；extremely用于程度强调。",
  "collocationTranslations": [
    "极端天气",
    "达到极端程度",
    "极端措施"
  ]
},
{
  "word": "facility",
  "phonetic": "/fəˈsɪləti/",
  "pos": "n.",
  "meaning": "设施；设备；便利条件；才能",
  "forms": "facilities n. 设施；facilitate v. 促进；facilitation n. 便利",
  "family": [
    "facilities n. 设施；facilitate v. 促进；facilitation n. 便利"
  ],
  "collocations": [
    "sports facilities",
    "public facilities",
    "research facility"
  ],
  "example": "The school has excellent sports facilities.",
  "translation": "这所学校拥有完善的体育设施。",
  "note": "facility作设施时常用复数facilities；也可指某种能力或便利。",
  "collocationTranslations": [
    "体育设施",
    "公共设施",
    "研究设施"
  ]
},
{
  "word": "failure",
  "phonetic": "/ˈfeɪljə(r)/",
  "pos": "n.",
  "meaning": "失败；故障；失败的人或事",
  "forms": "fail v. 失败；failed adj. 失败的；failing n. 缺点",
  "family": [
    "fail v. 失败；failed adj. 失败的；failing n. 缺点"
  ],
  "collocations": [
    "failure to do",
    "learn from failure",
    "power failure"
  ],
  "example": "Failure can teach us valuable lessons.",
  "translation": "失败能教会我们宝贵的经验。",
  "note": "failure to do表示未能做某事；power failure表示停电。",
  "collocationTranslations": [
    "未能做某事",
    "从失败中学习",
    "停电"
  ]
},
{
  "word": "financial",
  "phonetic": "/faɪˈnænʃl/",
  "pos": "adj.",
  "meaning": "财政的；金融的；财务的",
  "forms": "finance n./v. 金融；financially adv. 财务上；financier n. 金融家",
  "family": [
    "finance n./v. 金融；financially adv. 财务上；financier n. 金融家"
  ],
  "collocations": [
    "financial support",
    "financial problem",
    "financial market"
  ],
  "example": "The project needs financial support.",
  "translation": "这个项目需要资金支持。",
  "note": "financial描述资金、财务或金融相关事项。",
  "collocationTranslations": [
    "资金支持",
    "财务问题",
    "金融市场"
  ]
},
{
  "word": "generous",
  "phonetic": "/ˈdʒenərəs/",
  "pos": "adj.",
  "meaning": "慷慨的；大方的；丰富的",
  "forms": "generosity n. 慷慨；generously adv. 慷慨地",
  "family": [
    "generosity n. 慷慨；generously adv. 慷慨地"
  ],
  "collocations": [
    "be generous to",
    "a generous offer",
    "generous with time"
  ],
  "example": "She is generous with her time.",
  "translation": "她很愿意花时间帮助别人。",
  "note": "be generous to sb.表示对某人慷慨；generous with sth.表示在某方面大方。",
  "collocationTranslations": [
    "对某人慷慨",
    "慷慨的提议",
    "在时间上不吝啬"
  ]
},
{
  "word": "gradually",
  "phonetic": "/ˈɡrædʒuəli/",
  "pos": "adv.",
  "meaning": "逐渐地；逐步地",
  "forms": "gradual adj. 逐渐的；gradualness n. 渐进性",
  "family": [
    "gradual adj. 逐渐的；gradualness n. 渐进性"
  ],
  "collocations": [
    "gradually increase",
    "change gradually",
    "gradually become"
  ],
  "example": "The weather gradually became warmer.",
  "translation": "天气逐渐变暖。",
  "note": "gradually强调变化分阶段发生，常修饰increase、change、become。",
  "collocationTranslations": [
    "逐渐增加",
    "逐渐改变",
    "逐渐变成"
  ]
},
{
  "word": "guarantee",
  "phonetic": "/ˌɡærənˈtiː/",
  "pos": "v./n.",
  "meaning": "保证；担保；保修；保证书",
  "forms": "guaranteed adj. 有保证的；guarantor n. 担保人",
  "family": [
    "guaranteed adj. 有保证的；guarantor n. 担保人"
  ],
  "collocations": [
    "guarantee that",
    "guarantee sb. sth.",
    "money-back guarantee"
  ],
  "example": "Hard work does not guarantee success.",
  "translation": "努力并不保证一定成功。",
  "note": "guarantee可接that从句，也可表示商品保修或承诺。",
  "collocationTranslations": [
    "保证……",
    "向某人保证某事",
    "退款保证"
  ]
},
{
  "word": "guideline",
  "phonetic": "/ˈɡaɪdlaɪn/",
  "pos": "n.",
  "meaning": "指导方针；准则；参考标准",
  "forms": "guidance n. 指导；guide v./n. 指导；指南",
  "family": [
    "guidance n. 指导；guide v./n. 指导；指南"
  ],
  "collocations": [
    "follow guidelines",
    "safety guidelines",
    "general guideline"
  ],
  "example": "Please follow the safety guidelines.",
  "translation": "请遵守安全指南。",
  "note": "guideline通常提供建议或标准，不一定是法律强制规定。",
  "collocationTranslations": [
    "遵循指导方针",
    "安全指南",
    "一般准则"
  ]
},
{
  "word": "genuine",
  "phonetic": "/ˈdʒenjuɪn/",
  "pos": "adj.",
  "meaning": "真实的；真诚的；真正的",
  "forms": "genuinely adv. 真诚地；genuineness n. 真实性",
  "family": [
    "genuinely adv. 真诚地；genuineness n. 真实性"
  ],
  "collocations": [
    "genuine interest",
    "genuine leather",
    "a genuine smile"
  ],
  "example": "She showed a genuine interest in the project.",
  "translation": "她对这个项目表现出了真诚的兴趣。",
  "note": "genuine强调真实而非伪装，也可表示真正的某种材料。",
  "collocationTranslations": [
    "真正的兴趣",
    "真皮",
    "真诚的微笑"
  ]
},
{
  "word": "gesture",
  "phonetic": "/ˈdʒestʃə(r)/",
  "pos": "n./v.",
  "meaning": "手势；姿态；示意",
  "forms": "gestural adj. 手势的；gesture language 手势语言",
  "family": [
    "gestural adj. 手势的；gesture language 手势语言"
  ],
  "collocations": [
    "make a gesture",
    "a friendly gesture",
    "gesture towards"
  ],
  "example": "He made a gesture to show where to go.",
  "translation": "他做了个手势指示该往哪里走。",
  "note": "gesture既可指身体动作，也可指象征性的善意举动。",
  "collocationTranslations": [
    "做手势",
    "友好的表示",
    "朝……示意"
  ]
},
{
  "word": "global",
  "phonetic": "/ˈɡləʊbl/",
  "pos": "adj.",
  "meaning": "全球的；整体的；全局的",
  "forms": "globally adv. 全球地；globalization n. 全球化",
  "family": [
    "globally adv. 全球地；globalization n. 全球化"
  ],
  "collocations": [
    "global issue",
    "global economy",
    "global warming"
  ],
  "example": "Climate change is a global issue.",
  "translation": "气候变化是一个全球性问题。",
  "note": "global常用于环境、经济和社会议题。",
  "collocationTranslations": [
    "全球性问题",
    "全球经济",
    "全球变暖"
  ]
},
{
  "word": "hardly",
  "phonetic": "/ˈhɑːdli/",
  "pos": "adv.",
  "meaning": "几乎不；几乎没有；刚刚",
  "forms": "hard adj./adv. 努力的；hardness n. 硬度",
  "family": [
    "hard adj./adv. 努力的；hardness n. 硬度"
  ],
  "collocations": [
    "hardly ever",
    "hardly any",
    "can hardly wait"
  ],
  "example": "There was hardly any food left.",
  "translation": "几乎没有剩下食物。",
  "note": "hardly是否定意义副词，不能与not重复使用；hardly...when表示一……就……。",
  "collocationTranslations": [
    "几乎从不",
    "几乎没有",
    "迫不及待"
  ]
},
{
  "word": "highlight",
  "phonetic": "/ˈhaɪlaɪt/",
  "pos": "v./n.",
  "meaning": "突出；强调；亮点；最精彩部分",
  "forms": "highlighted adj. 突出的；highlighting n. 强调",
  "family": [
    "highlighted adj. 突出的；highlighting n. 强调"
  ],
  "collocations": [
    "highlight the difference",
    "key highlight",
    "highlight a problem"
  ],
  "example": "The report highlights the need for better training.",
  "translation": "报告强调了改进培训的必要性。",
  "note": "highlight可作动词强调重点，也可作名词表示亮点。",
  "collocationTranslations": [
    "突出差异",
    "关键亮点",
    "强调一个问题"
  ]
},
{
  "word": "honor",
  "phonetic": "/ˈɒnə(r)/",
  "pos": "n./v.",
  "meaning": "荣誉；尊敬；给予荣誉",
  "forms": "honorable adj. 可敬的；honorary adj. 名誉的；honored adj. 荣幸的",
  "family": [
    "honorable adj. 可敬的；honorary adj. 名誉的；honored adj. 荣幸的"
  ],
  "collocations": [
    "in honor of",
    "have the honor to",
    "honor a promise"
  ],
  "example": "The event was held in honor of the volunteers.",
  "translation": "这场活动是为了向志愿者致敬而举办的。",
  "note": "honor既可指荣誉，也可作动词表示履行承诺或尊重。",
  "collocationTranslations": [
    "为了纪念/向……致敬",
    "有幸做某事",
    "履行承诺"
  ]
},
{
  "word": "household",
  "phonetic": "/ˈhaʊshəʊld/",
  "pos": "n./adj.",
  "meaning": "家庭；一家人；家庭的",
  "forms": "household name 家喻户晓的人/事物；householder n. 户主",
  "family": [
    "household name 家喻户晓的人/事物；householder n. 户主"
  ],
  "collocations": [
    "household chores",
    "household income",
    "household goods"
  ],
  "example": "Everyone should share household chores.",
  "translation": "每个人都应该分担家务。",
  "note": "household强调共同生活的家庭成员或家庭相关事务。",
  "collocationTranslations": [
    "家务",
    "家庭收入",
    "家庭用品"
  ]
},
{
  "word": "humanity",
  "phonetic": "/hjuːˈmænəti/",
  "pos": "n.",
  "meaning": "人类；人性；人道",
  "forms": "human adj./n. 人的；humanitarian adj./n. 人道主义的/者",
  "family": [
    "human adj./n. 人的；humanitarian adj./n. 人道主义的/者"
  ],
  "collocations": [
    "the future of humanity",
    "show humanity",
    "humanity and nature"
  ],
  "example": "Science should serve humanity.",
  "translation": "科学应当服务于人类。",
  "note": "humanity可表示全人类，也可表示仁爱、人性。",
  "collocationTranslations": [
    "人类的未来",
    "表现出人道精神",
    "人类与自然"
  ]
},
{
  "word": "hypothesis",
  "phonetic": "/haɪˈpɒθəsɪs/",
  "pos": "n.",
  "meaning": "假设；假说",
  "forms": "hypotheses n. 复数；hypothetical adj. 假设的",
  "family": [
    "hypotheses n. 复数；hypothetical adj. 假设的"
  ],
  "collocations": [
    "form a hypothesis",
    "test a hypothesis",
    "working hypothesis"
  ],
  "example": "The experiment was designed to test the hypothesis.",
  "translation": "这项实验旨在检验这一假设。",
  "note": "hypothesis复数为hypotheses；科学假说需要通过证据检验。",
  "collocationTranslations": [
    "提出假设",
    "检验假说",
    "工作假说"
  ]
},
{
  "word": "identify",
  "phonetic": "/aɪˈdentɪfaɪ/",
  "pos": "v.",
  "meaning": "识别；确认；确定；认出",
  "forms": "identification n. 识别；identity n. 身份；identifiable adj. 可识别的",
  "family": [
    "identification n. 识别；identity n. 身份；identifiable adj. 可识别的"
  ],
  "collocations": [
    "identify the cause",
    "identify with",
    "identify a person"
  ],
  "example": "The police identified the source of the problem.",
  "translation": "警方查明了问题的根源。",
  "note": "identify A as B表示确认A是B；identify with表示认同。",
  "collocationTranslations": [
    "找出原因",
    "认同……",
    "确认某人的身份"
  ]
},
{
  "word": "identity",
  "phonetic": "/aɪˈdentəti/",
  "pos": "n.",
  "meaning": "身份；特征；同一性",
  "forms": "identify v. 识别；identical adj. 完全相同的；identification n. 身份确认",
  "family": [
    "identify v. 识别；identical adj. 完全相同的；identification n. 身份确认"
  ],
  "collocations": [
    "identity card",
    "cultural identity",
    "confirm one's identity"
  ],
  "example": "You need an identity card to enter the building.",
  "translation": "你需要身份证才能进入这栋大楼。",
  "note": "identity可指个人身份、文化认同或数学中的恒等关系。",
  "collocationTranslations": [
    "身份证",
    "文化认同",
    "确认身份"
  ]
},
{
  "word": "ignore",
  "phonetic": "/ɪɡˈnɔː(r)/",
  "pos": "v.",
  "meaning": "忽视；不理会；不予理睬",
  "forms": "ignorance n. 无知；ignorant adj. 无知的；ignored adj. 被忽视的",
  "family": [
    "ignorance n. 无知；ignorant adj. 无知的；ignored adj. 被忽视的"
  ],
  "collocations": [
    "ignore the warning",
    "ignore a fact",
    "be ignored"
  ],
  "example": "We should not ignore the evidence.",
  "translation": "我们不应该忽视证据。",
  "note": "ignore强调有意不理会；ignorant表示不了解，不等同于ignore。",
  "collocationTranslations": [
    "忽视警告",
    "忽略事实",
    "被忽视"
  ]
},
{
  "word": "illustrate",
  "phonetic": "/ˈɪləstreɪt/",
  "pos": "v.",
  "meaning": "说明；阐明；举例说明；加插图",
  "forms": "illustration n. 说明；插图；illustrative adj. 说明性的",
  "family": [
    "illustration n. 说明；插图；illustrative adj. 说明性的"
  ],
  "collocations": [
    "illustrate a point",
    "illustrate with examples",
    "be illustrated by"
  ],
  "example": "The teacher used a diagram to illustrate the process.",
  "translation": "老师用示意图说明了这一过程。",
  "note": "illustrate可通过例子、图表或插图使观点更清楚。",
  "collocationTranslations": [
    "说明一个观点",
    "用例子说明",
    "由……说明"
  ]
},
{
  "word": "imagination",
  "phonetic": "/ɪˌmædʒɪˈneɪʃn/",
  "pos": "n.",
  "meaning": "想象力；想象",
  "forms": "imagine v. 想象；imaginative adj. 富有想象力的；imaginary adj. 想象中的",
  "family": [
    "imagine v. 想象；imaginative adj. 富有想象力的；imaginary adj. 想象中的"
  ],
  "collocations": [
    "use one's imagination",
    "beyond imagination",
    "have a vivid imagination"
  ],
  "example": "Stories can develop children's imagination.",
  "translation": "故事能够培养孩子的想象力。",
  "note": "imagination是想象能力；imaginary表示并非真实存在的。",
  "collocationTranslations": [
    "发挥想象力",
    "难以想象",
    "有丰富的想象力"
  ]
},
{
  "word": "immediate",
  "phonetic": "/ɪˈmiːdiət/",
  "pos": "adj.",
  "meaning": "立即的；当前的；直接的",
  "forms": "immediately adv. 立即；immediacy n. 即时性",
  "family": [
    "immediately adv. 立即；immediacy n. 即时性"
  ],
  "collocations": [
    "immediate action",
    "immediate effect",
    "immediate family"
  ],
  "example": "The problem requires immediate attention.",
  "translation": "这个问题需要立即处理。",
  "note": "immediate可表示时间上的立即，也可表示关系上的直接。",
  "collocationTranslations": [
    "立即采取行动",
    "立竿见影的效果",
    "直系亲属"
  ]
},
{
  "word": "impact",
  "phonetic": "/ˈɪmpækt/",
  "pos": "n./v.",
  "meaning": "影响；冲击；产生影响",
  "forms": "impactful adj. 有影响力的；impacted adj. 受影响的",
  "family": [
    "impactful adj. 有影响力的；impacted adj. 受影响的"
  ],
  "collocations": [
    "have an impact on",
    "major impact",
    "impact on the environment"
  ],
  "example": "Technology has a major impact on education.",
  "translation": "技术对教育产生了重大影响。",
  "note": "名词常用have an impact on；动词impact on也可表示影响。",
  "collocationTranslations": [
    "对……有影响",
    "重大影响",
    "对环境产生影响"
  ]
},
{
  "word": "implement",
  "phonetic": "/ˈɪmplɪment/",
  "pos": "v./n.",
  "meaning": "实施；执行；工具；器具",
  "forms": "implementation n. 实施；implementer n. 执行者；implemented adj. 已实施的",
  "family": [
    "implementation n. 实施；implementer n. 执行者；implemented adj. 已实施的"
  ],
  "collocations": [
    "implement a plan",
    "implement a policy",
    "effective implementation"
  ],
  "example": "The school will implement a new learning plan.",
  "translation": "学校将实施一项新的学习计划。",
  "note": "implement作动词表示实施；作名词时表示工具或器具。",
  "collocationTranslations": [
    "实施计划",
    "执行政策",
    "有效实施"
  ]
},
{
  "word": "imply",
  "phonetic": "/ɪmˈplaɪ/",
  "pos": "v.",
  "meaning": "暗示；意味着；含有……的意思",
  "forms": "implication n. 含义；暗示；implied adj. 暗含的；implicit adj. 含蓄的",
  "family": [
    "implication n. 含义；暗示；implied adj. 暗含的；implicit adj. 含蓄的"
  ],
  "collocations": [
    "imply that",
    "strongly imply",
    "what does it imply"
  ],
  "example": "His silence seemed to imply agreement.",
  "translation": "他的沉默似乎意味着同意。",
  "note": "imply表示暗示，infer表示听者或读者推断，二者方向不同。",
  "collocationTranslations": [
    "暗示……",
    "强烈暗示",
    "这意味着什么"
  ]
},
{
  "word": "income",
  "phonetic": "/ˈɪnkʌm/",
  "pos": "n.",
  "meaning": "收入；所得",
  "forms": "income tax 所得税；income-producing adj. 产生收入的",
  "family": [
    "income tax 所得税；income-producing adj. 产生收入的"
  ],
  "collocations": [
    "annual income",
    "household income",
    "income from work"
  ],
  "example": "Her annual income is enough to support the family.",
  "translation": "她的年收入足以养家。",
  "note": "income通常作不可数名词；区分income（收入）与outcome（结果）。",
  "collocationTranslations": [
    "年收入",
    "家庭收入",
    "工作所得"
  ]
},
{
  "word": "indeed",
  "phonetic": "/ɪnˈdiːd/",
  "pos": "adv.",
  "meaning": "确实；实际上；甚至",
  "forms": "indeed强调副词；indeed so 确实如此",
  "family": [
    "indeed强调副词；indeed so 确实如此"
  ],
  "collocations": [
    "very indeed",
    "indeed a challenge",
    "yes, indeed"
  ],
  "example": "The task is difficult, indeed almost impossible.",
  "translation": "这项任务很困难，甚至几乎不可能完成。",
  "note": "indeed可加强语气，也可用于补充或确认前述内容。",
  "collocationTranslations": [
    "确实非常……",
    "确实是一项挑战",
    "是的，确实如此"
  ]
},
{
  "word": "headline",
  "phonetic": "/ˈhedlaɪn/",
  "pos": "n.",
  "meaning": "标题；新闻提要；头条",
  "forms": "headline news 头条新闻；headline writer 标题撰稿人",
  "family": [
    "headline news 头条新闻；headline writer 标题撰稿人"
  ],
  "collocations": [
    "news headline",
    "make headlines",
    "headline story"
  ],
  "example": "The story made headlines around the world.",
  "translation": "这则报道成为全球头条。",
  "note": "make headlines表示成为新闻焦点。",
  "collocationTranslations": [
    "新闻标题",
    "成为头条新闻",
    "头条报道"
  ]
},
{
  "word": "heal",
  "phonetic": "/hiːl/",
  "pos": "v.",
  "meaning": "治愈；康复；愈合",
  "forms": "healing n. 康复；healer n. 治疗者；healthy adj. 健康的",
  "family": [
    "healing n. 康复；healer n. 治疗者；healthy adj. 健康的"
  ],
  "collocations": [
    "heal a wound",
    "heal from",
    "time to heal"
  ],
  "example": "It takes time to heal after an injury.",
  "translation": "受伤后需要时间恢复。",
  "note": "heal强调伤口或身心恢复；区分heal（治愈）与heel（脚后跟）。",
  "collocationTranslations": [
    "治愈伤口",
    "从……中恢复",
    "愈合所需时间"
  ]
},
{
  "word": "hence",
  "phonetic": "/hens/",
  "pos": "adv.",
  "meaning": "因此；从此以后；今后",
  "forms": "henceforth adv. 从今以后；hence the name 因此得名",
  "family": [
    "henceforth adv. 从今以后；hence the name 因此得名"
  ],
  "collocations": [
    "hence the result",
    "two years hence",
    "henceforth"
  ],
  "example": "The road was closed, hence the delay.",
  "translation": "道路封闭，因此出现了延误。",
  "note": "hence常用于较正式的因果表达，也可表示从现在起经过一段时间。",
  "collocationTranslations": [
    "因此得到结果",
    "两年后",
    "从今以后"
  ]
},
{
  "word": "honesty",
  "phonetic": "/ˈɒnəsti/",
  "pos": "n.",
  "meaning": "诚实；正直",
  "forms": "honest adj. 诚实的；honestly adv. 诚实地；dishonest adj. 不诚实的",
  "family": [
    "honest adj. 诚实的；honestly adv. 诚实地；dishonest adj. 不诚实的"
  ],
  "collocations": [
    "honesty is the best policy",
    "value honesty",
    "complete honesty"
  ],
  "example": "Honesty is important in every relationship.",
  "translation": "诚实在每一段关系中都很重要。",
  "note": "honesty通常作不可数名词，表示诚实这一品质。",
  "collocationTranslations": [
    "诚实为上策",
    "重视诚实",
    "完全坦诚"
  ]
},
{
  "word": "horizon",
  "phonetic": "/həˈraɪzn/",
  "pos": "n.",
  "meaning": "地平线；眼界；范围",
  "forms": "horizontal adj. 水平的；horizontally adv. 水平地",
  "family": [
    "horizontal adj. 水平的；horizontally adv. 水平地"
  ],
  "collocations": [
    "on the horizon",
    "broaden one's horizons",
    "beyond the horizon"
  ],
  "example": "Travel can broaden your horizons.",
  "translation": "旅行能够开阔你的眼界。",
  "note": "on the horizon可比喻即将出现；broaden horizons表示开阔眼界。",
  "collocationTranslations": [
    "即将出现",
    "开阔眼界",
    "地平线之外"
  ]
},
{
  "word": "hostile",
  "phonetic": "/ˈhɒstaɪl/",
  "pos": "adj.",
  "meaning": "敌对的；不友善的；不利的",
  "forms": "hostility n. 敌意；hostilely adv. 怀有敌意地",
  "family": [
    "hostility n. 敌意；hostilely adv. 怀有敌意地"
  ],
  "collocations": [
    "hostile attitude",
    "hostile environment",
    "be hostile to"
  ],
  "example": "The team faced a hostile environment.",
  "translation": "这个团队面临着不利的环境。",
  "note": "be hostile to sb./sth.表示对……怀有敌意或不友好。",
  "collocationTranslations": [
    "敌对态度",
    "恶劣环境",
    "对……有敌意"
  ]
},
{
  "word": "humble",
  "phonetic": "/ˈhʌmbl/",
  "pos": "adj./v.",
  "meaning": "谦逊的；卑微的；使谦卑",
  "forms": "humility n. 谦逊；humbly adv. 谦逊地；humbled adj. 感到谦卑的",
  "family": [
    "humility n. 谦逊；humbly adv. 谦逊地；humbled adj. 感到谦卑的"
  ],
  "collocations": [
    "remain humble",
    "a humble beginning",
    "humble oneself"
  ],
  "example": "Despite his success, he remains humble.",
  "translation": "尽管取得了成功，他仍然保持谦逊。",
  "note": "humble强调不自夸；作动词时可表示使某人认识到自身局限。",
  "collocationTranslations": [
    "保持谦逊",
    "卑微的起点",
    "放低姿态"
  ]
},
{
  "word": "immigrant",
  "phonetic": "/ˈɪmɪɡrənt/",
  "pos": "n.",
  "meaning": "移民；移入某国的人",
  "forms": "immigrate v. 移居；immigration n. 移民；emigrant n. 移出者",
  "family": [
    "immigrate v. 移居；immigration n. 移民；emigrant n. 移出者"
  ],
  "collocations": [
    "immigrant family",
    "immigrant community",
    "new immigrant"
  ],
  "example": "The city has a large immigrant community.",
  "translation": "这座城市有一个规模较大的移民群体。",
  "note": "immigrant强调进入某国的人；emigrant强调离开原居国的人。",
  "collocationTranslations": [
    "移民家庭",
    "移民社区",
    "新移民"
  ]
},
{
  "word": "impatient",
  "phonetic": "/ɪmˈpeɪʃnt/",
  "pos": "adj.",
  "meaning": "不耐烦的；急切的",
  "forms": "impatience n. 不耐烦；impatiently adv. 不耐烦地；patient adj. 耐心的",
  "family": [
    "impatience n. 不耐烦；impatiently adv. 不耐烦地；patient adj. 耐心的"
  ],
  "collocations": [
    "be impatient with",
    "grow impatient",
    "impatient to do"
  ],
  "example": "He became impatient with the long wait.",
  "translation": "漫长的等待让他变得不耐烦。",
  "note": "be impatient with表示对某人或某事不耐烦；be impatient to do表示急于做。",
  "collocationTranslations": [
    "对……不耐烦",
    "变得不耐烦",
    "急于做某事"
  ]
},
{
  "word": "impose",
  "phonetic": "/ɪmˈpəʊz/",
  "pos": "v.",
  "meaning": "强加；征收；施加",
  "forms": "imposition n. 强加；imposed adj. 强加的",
  "family": [
    "imposition n. 强加；imposed adj. 强加的"
  ],
  "collocations": [
    "impose a tax",
    "impose restrictions",
    "impose sth on sb"
  ],
  "example": "The government imposed new safety rules.",
  "translation": "政府实施了新的安全规定。",
  "note": "impose A on B表示把A强加于B；也可指征税或施加限制。",
  "collocationTranslations": [
    "征税",
    "施加限制",
    "把某事强加给某人"
  ]
},
{
  "word": "impression",
  "phonetic": "/ɪmˈpreʃn/",
  "pos": "n.",
  "meaning": "印象；感想；压痕",
  "forms": "impress v. 给……留下印象；impressive adj. 令人印象深刻的；impressionist n. 印象派画家",
  "family": [
    "impress v. 给……留下印象；impressive adj. 令人印象深刻的；impressionist n. 印象派画家"
  ],
  "collocations": [
    "make an impression",
    "first impression",
    "give the impression that"
  ],
  "example": "Her first impression of the city was positive.",
  "translation": "她对这座城市的第一印象很好。",
  "note": "make a good impression表示留下好印象；impression常与first连用。",
  "collocationTranslations": [
    "留下印象",
    "第一印象",
    "给人一种……的感觉"
  ]
},
{
  "word": "impressive",
  "phonetic": "/ɪmˈpresɪv/",
  "pos": "adj.",
  "meaning": "令人印象深刻的；令人赞叹的",
  "forms": "impress v. 使印象深刻；impression n. 印象；impressively adv. 出色地",
  "family": [
    "impress v. 使印象深刻；impression n. 印象；impressively adv. 出色地"
  ],
  "collocations": [
    "impressive achievement",
    "impressive performance",
    "highly impressive"
  ],
  "example": "The student made impressive progress.",
  "translation": "这名学生取得了令人瞩目的进步。",
  "note": "impressive描述事物给人留下强烈而积极的印象。",
  "collocationTranslations": [
    "令人瞩目的成就",
    "出色的表现",
    "非常令人赞叹"
  ]
},
{
  "word": "independent",
  "phonetic": "/ˌɪndɪˈpendənt/",
  "pos": "adj.",
  "meaning": "独立的；自主的；无关联的",
  "forms": "independence n. 独立；independently adv. 独立地；dependent adj. 依赖的",
  "family": [
    "independence n. 独立；independently adv. 独立地；dependent adj. 依赖的"
  ],
  "collocations": [
    "be independent of",
    "independent study",
    "remain independent"
  ],
  "example": "Young people should learn to think independently.",
  "translation": "年轻人应该学会独立思考。",
  "note": "independent of表示不依赖或不受……影响；数学中也可指独立事件。",
  "collocationTranslations": [
    "独立于……",
    "自主学习",
    "保持独立"
  ]
},
{
  "word": "index",
  "phonetic": "/ˈɪndeks/",
  "pos": "n./v.",
  "meaning": "索引；指数；指标；编入索引",
  "forms": "indexes/indices n. 复数；indexing n. 编索引",
  "family": [
    "indexes/indices n. 复数；indexing n. 编索引"
  ],
  "collocations": [
    "index finger",
    "price index",
    "index of a book"
  ],
  "example": "Use the index to find the topic quickly.",
  "translation": "利用索引可以快速找到这个主题。",
  "note": "index的复数可为indexes或indices；数学和经济学中常指指数或指标。",
  "collocationTranslations": [
    "食指",
    "价格指数",
    "书籍索引"
  ]
},
{
  "word": "industrial",
  "phonetic": "/ɪnˈdʌstriəl/",
  "pos": "adj.",
  "meaning": "工业的；产业的",
  "forms": "industry n. 工业；industrialize v. 使工业化；industrialization n. 工业化",
  "family": [
    "industry n. 工业；industrialize v. 使工业化；industrialization n. 工业化"
  ],
  "collocations": [
    "industrial development",
    "industrial waste",
    "industrial production"
  ],
  "example": "The area is known for industrial production.",
  "translation": "这个地区以工业生产闻名。",
  "note": "industrial描述与工业或产业有关的事物。",
  "collocationTranslations": [
    "工业发展",
    "工业废物",
    "工业生产"
  ]
},
{
  "word": "industry",
  "phonetic": "/ˈɪndəstri/",
  "pos": "n.",
  "meaning": "工业；行业；勤奋",
  "forms": "industrial adj. 工业的；industrious adj. 勤奋的；industrialize v. 工业化",
  "family": [
    "industrial adj. 工业的；industrious adj. 勤奋的；industrialize v. 工业化"
  ],
  "collocations": [
    "tourism industry",
    "heavy industry",
    "show industry"
  ],
  "example": "The tourism industry creates many jobs.",
  "translation": "旅游业创造了许多就业岗位。",
  "note": "industry可指行业，也可指勤奋；heavy industry表示重工业。",
  "collocationTranslations": [
    "旅游业",
    "重工业",
    "表现出勤奋"
  ]
},
{
  "word": "inevitable",
  "phonetic": "/ɪnˈevɪtəbl/",
  "pos": "adj.",
  "meaning": "不可避免的；必然发生的",
  "forms": "inevitably adv. 不可避免地；avoid v. 避免",
  "family": [
    "inevitably adv. 不可避免地；avoid v. 避免"
  ],
  "collocations": [
    "inevitable result",
    "almost inevitable",
    "seem inevitable"
  ],
  "example": "Some changes are inevitable.",
  "translation": "有些变化是不可避免的。",
  "note": "inevitable表示无法避免，不等于可能发生。",
  "collocationTranslations": [
    "必然结果",
    "几乎不可避免",
    "似乎不可避免"
  ]
},
{
  "word": "infection",
  "phonetic": "/ɪnˈfekʃn/",
  "pos": "n.",
  "meaning": "感染；传染；影响",
  "forms": "infect v. 感染；infectious adj. 传染性的；infected adj. 受感染的",
  "family": [
    "infect v. 感染；infectious adj. 传染性的；infected adj. 受感染的"
  ],
  "collocations": [
    "viral infection",
    "prevent infection",
    "infection control"
  ],
  "example": "Hand washing helps prevent infection.",
  "translation": "洗手有助于预防感染。",
  "note": "infection可指疾病感染，也可比喻情绪或观念的传播。",
  "collocationTranslations": [
    "病毒感染",
    "预防感染",
    "感染控制"
  ]
},
{
  "word": "inflation",
  "phonetic": "/ɪnˈfleɪʃn/",
  "pos": "n.",
  "meaning": "通货膨胀；膨胀",
  "forms": "inflate v. 使膨胀；inflationary adj. 通货膨胀的；deflation n. 通货紧缩",
  "family": [
    "inflate v. 使膨胀；inflationary adj. 通货膨胀的；deflation n. 通货紧缩"
  ],
  "collocations": [
    "high inflation",
    "inflation rate",
    "control inflation"
  ],
  "example": "High inflation reduces the purchasing power of money.",
  "translation": "高通胀会降低货币的购买力。",
  "note": "经济学中inflation指总体价格水平持续上涨。",
  "collocationTranslations": [
    "高通货膨胀",
    "通胀率",
    "控制通胀"
  ]
},
{
  "word": "ingredient",
  "phonetic": "/ɪnˈɡriːdiənt/",
  "pos": "n.",
  "meaning": "成分；原料；要素",
  "forms": "ingredient list 成分表；key ingredient 关键因素",
  "family": [
    "ingredient list 成分表；key ingredient 关键因素"
  ],
  "collocations": [
    "main ingredient",
    "fresh ingredients",
    "secret ingredient"
  ],
  "example": "Fresh ingredients make the dish taste better.",
  "translation": "新鲜食材能让这道菜味道更好。",
  "note": "ingredient既可指食物原料，也可比喻构成某事物的要素。",
  "collocationTranslations": [
    "主要原料",
    "新鲜食材",
    "关键要素"
  ]
},
{
  "word": "judgment",
  "phonetic": "/ˈdʒʌdʒmənt/",
  "pos": "n.",
  "meaning": "判断；判决；意见",
  "forms": "judge v./n. 判断；judgeable adj. 可判断的；judicial adj. 司法的",
  "family": [
    "judge v./n. 判断；judgeable adj. 可判断的；judicial adj. 司法的"
  ],
  "collocations": [
    "make a judgment",
    "in one's judgment",
    "judgment call"
  ],
  "example": "You should not make a judgment too quickly.",
  "translation": "你不应该过早作出判断。",
  "note": "judgment可指个人判断或法律判决；英式拼写也常见judgement。",
  "collocationTranslations": [
    "作出判断",
    "依某人看来",
    "需要临场判断的决定"
  ]
},
{
  "word": "judicial",
  "phonetic": "/dʒuːˈdɪʃl/",
  "pos": "adj.",
  "meaning": "司法的；法庭的",
  "forms": "judiciary n. 司法机构；judicially adv. 司法上",
  "family": [
    "judiciary n. 司法机构；judicially adv. 司法上"
  ],
  "collocations": [
    "judicial system",
    "judicial decision",
    "judicial review"
  ],
  "example": "The judicial system must protect individual rights.",
  "translation": "司法制度必须保护个人权利。",
  "note": "judicial与法律审判有关；区分judicious（明智的）。",
  "collocationTranslations": [
    "司法制度",
    "司法判决",
    "司法审查"
  ]
},
{
  "word": "junior",
  "phonetic": "/ˈdʒuːniə(r)/",
  "pos": "adj./n.",
  "meaning": "年少的；资历较浅的；低年级学生",
  "forms": "juniority n. 资历较浅；senior adj./n. 年长的/资深者",
  "family": [
    "juniority n. 资历较浅；senior adj./n. 年长的/资深者"
  ],
  "collocations": [
    "junior student",
    "junior to",
    "junior position"
  ],
  "example": "She is two years junior to me.",
  "translation": "她比我小两岁。",
  "note": "junior to表示比……资历浅或年纪小，比较对象后接to。",
  "collocationTranslations": [
    "低年级学生",
    "比……资历浅",
    "初级职位"
  ]
},
{
  "word": "knowledge",
  "phonetic": "/ˈnɒlɪdʒ/",
  "pos": "n.",
  "meaning": "知识；学问；了解",
  "forms": "knowledgeable adj. 知识渊博的；know v. 知道；known adj. 已知的",
  "family": [
    "knowledgeable adj. 知识渊博的；know v. 知道；known adj. 已知的"
  ],
  "collocations": [
    "gain knowledge",
    "knowledge of",
    "to the best of one's knowledge"
  ],
  "example": "Reading helps us gain knowledge.",
  "translation": "阅读帮助我们获取知识。",
  "note": "knowledge通常作不可数名词；a good knowledge of表示对……有充分了解。",
  "collocationTranslations": [
    "获取知识",
    "对……的了解",
    "据某人所知"
  ]
},
{
  "word": "laboratory",
  "phonetic": "/ləˈbɒrətri/",
  "pos": "n.",
  "meaning": "实验室；研究室",
  "forms": "lab n. 实验室；laboratory-based adj. 基于实验室的",
  "family": [
    "lab n. 实验室；laboratory-based adj. 基于实验室的"
  ],
  "collocations": [
    "in the laboratory",
    "laboratory equipment",
    "lab experiment"
  ],
  "example": "The samples were tested in the laboratory.",
  "translation": "这些样本在实验室里接受了检测。",
  "note": "laboratory常缩写为lab；实验报告需区分观察结果与推断。",
  "collocationTranslations": [
    "在实验室里",
    "实验室设备",
    "实验室实验"
  ]
},
{
  "word": "lack",
  "phonetic": "/læk/",
  "pos": "n./v.",
  "meaning": "缺乏；不足；没有",
  "forms": "lacking adj. 缺乏的；lack of 缺少；lacking in 缺乏",
  "family": [
    "lacking adj. 缺乏的；lack of 缺少；lacking in 缺乏"
  ],
  "collocations": [
    "lack confidence",
    "a lack of",
    "for lack of"
  ],
  "example": "The plan failed because of a lack of support.",
  "translation": "由于缺乏支持，这项计划失败了。",
  "note": "lack作名词常用a lack of；作动词可直接接宾语。",
  "collocationTranslations": [
    "缺乏信心",
    "缺乏……",
    "因为缺少……"
  ]
},
{
  "word": "largely",
  "phonetic": "/ˈlɑːdʒli/",
  "pos": "adv.",
  "meaning": "主要地；大部分；在很大程度上",
  "forms": "large adj. 大的；largeness n. 大小；largely based on 主要基于",
  "family": [
    "large adj. 大的；largeness n. 大小；largely based on 主要基于"
  ],
  "collocations": [
    "largely because",
    "largely depend on",
    "largely unchanged"
  ],
  "example": "The result was largely due to careful planning.",
  "translation": "结果在很大程度上归功于周密计划。",
  "note": "largely常修饰原因、程度或组成比例，不表示完全。",
  "collocationTranslations": [
    "主要因为",
    "主要取决于",
    "基本未变"
  ]
},
{
  "word": "latest",
  "phonetic": "/ˈleɪtɪst/",
  "pos": "adj./n.",
  "meaning": "最新的；最近的；最新消息",
  "forms": "late adj./adv. 迟的；lately adv. 最近；later adv. 后来",
  "family": [
    "late adj./adv. 迟的；lately adv. 最近；later adv. 后来"
  ],
  "collocations": [
    "the latest news",
    "latest version",
    "at the latest"
  ],
  "example": "Have you read the latest report?",
  "translation": "你看过最新的报告了吗？",
  "note": "latest是late的最高级；lately表示最近，不能互换。",
  "collocationTranslations": [
    "最新消息",
    "最新版本",
    "最迟"
  ]
},
{
  "word": "length",
  "phonetic": "/leŋθ/",
  "pos": "n.",
  "meaning": "长度；时间长短；篇幅",
  "forms": "lengthen v. 加长；lengthy adj. 冗长的；long adj. 长的",
  "family": [
    "lengthen v. 加长；lengthy adj. 冗长的；long adj. 长的"
  ],
  "collocations": [
    "the length of",
    "at length",
    "in length"
  ],
  "example": "The length of the bridge is two kilometres.",
  "translation": "这座桥长两公里。",
  "note": "at length可表示详细地或终于；length是long的名词形式。",
  "collocationTranslations": [
    "……的长度",
    "详细地/终于",
    "长度为"
  ]
},
{
  "word": "liberal",
  "phonetic": "/ˈlɪbərəl/",
  "pos": "adj.",
  "meaning": "开明的；宽松的；丰富的",
  "forms": "liberally adv. 宽大地；liberalism n. 自由主义；liberality n. 慷慨",
  "family": [
    "liberally adv. 宽大地；liberalism n. 自由主义；liberality n. 慷慨"
  ],
  "collocations": [
    "liberal education",
    "liberal use of",
    "liberal attitude"
  ],
  "example": "The course encourages liberal thinking.",
  "translation": "这门课程鼓励开放包容的思考。",
  "note": "liberal含义随语境变化，可指教育、人生态度或政策较宽松。",
  "collocationTranslations": [
    "通识教育",
    "大量使用……",
    "开明的态度"
  ]
},
{
  "word": "license",
  "phonetic": "/ˈlaɪsns/",
  "pos": "n./v.",
  "meaning": "许可证；执照；许可",
  "forms": "licensed adj. 获许可的；licensing n. 授权；licence英式拼写（名词）",
  "family": [
    "licensed adj. 获许可的；licensing n. 授权；licence英式拼写（名词）"
  ],
  "collocations": [
    "driving license",
    "license sb. to do",
    "business license"
  ],
  "example": "You need a license to drive a car.",
  "translation": "开车需要驾驶执照。",
  "note": "美式英语license可作名词和动词；英式英语名词常写licence。",
  "collocationTranslations": [
    "驾驶执照",
    "授权某人做某事",
    "营业执照"
  ]
},
{
  "word": "margin",
  "phonetic": "/ˈmɑːdʒɪn/",
  "pos": "n.",
  "meaning": "边缘；页边空白；差额；余地",
  "forms": "marginal adj. 边缘的；marginally adv. 略微地；marginalize v. 边缘化",
  "family": [
    "marginal adj. 边缘的；marginally adv. 略微地；marginalize v. 边缘化"
  ],
  "collocations": [
    "profit margin",
    "wide margin",
    "in the margin"
  ],
  "example": "The team won by a narrow margin.",
  "translation": "这支队伍以微弱优势获胜。",
  "note": "margin可指利润率、差距、页边空白或安全余量。",
  "collocationTranslations": [
    "利润率",
    "较大差距",
    "在页边空白处"
  ]
},
{
  "word": "meanwhile",
  "phonetic": "/ˈmiːnwaɪl/",
  "pos": "adv./n.",
  "meaning": "与此同时；在此期间",
  "forms": "meanwhile表示时间衔接；in the meantime 同义表达",
  "family": [
    "meanwhile表示时间衔接；in the meantime 同义表达"
  ],
  "collocations": [
    "meanwhile",
    "in the meantime",
    "meanwhile, back at home"
  ],
  "example": "I prepared dinner; meanwhile, he set the table.",
  "translation": "我准备晚餐，与此同时他摆好了餐具。",
  "note": "meanwhile常作连接性副词，连接两个同时发生的情况。",
  "collocationTranslations": [
    "与此同时",
    "在此期间",
    "与此同时，在家里"
  ]
},
{
  "word": "mechanism",
  "phonetic": "/ˈmekənɪzəm/",
  "pos": "n.",
  "meaning": "机制；结构；机械装置",
  "forms": "mechanical adj. 机械的；mechanically adv. 机械地；mechanize v. 使机械化",
  "family": [
    "mechanical adj. 机械的；mechanically adv. 机械地；mechanize v. 使机械化"
  ],
  "collocations": [
    "the mechanism of",
    "control mechanism",
    "safety mechanism"
  ],
  "example": "Scientists are studying the mechanism of memory.",
  "translation": "科学家正在研究记忆的机制。",
  "note": "mechanism既可指生物或社会运行机制，也可指机器结构。",
  "collocationTranslations": [
    "……的机制",
    "控制机制",
    "安全装置"
  ]
},
{
  "word": "media",
  "phonetic": "/ˈmiːdiə/",
  "pos": "n.",
  "meaning": "媒体；传播媒介；medium的复数",
  "forms": "medium n. 媒介；mediate v. 调解；mediator n. 调解人",
  "family": [
    "medium n. 媒介；mediate v. 调解；mediator n. 调解人"
  ],
  "collocations": [
    "social media",
    "mass media",
    "media coverage"
  ],
  "example": "Social media can spread information quickly.",
  "translation": "社交媒体能够快速传播信息。",
  "note": "media传统上是medium的复数，但现代英语中常作为集合名词使用。",
  "collocationTranslations": [
    "社交媒体",
    "大众媒体",
    "媒体报道"
  ]
},
{
  "word": "mental",
  "phonetic": "/ˈmentl/",
  "pos": "adj.",
  "meaning": "精神的；心理的；智力的",
  "forms": "mentally adv. 精神上；mentality n. 心态；mental health 心理健康",
  "family": [
    "mentally adv. 精神上；mentality n. 心态；mental health 心理健康"
  ],
  "collocations": [
    "mental health",
    "mental effort",
    "mental ability"
  ],
  "example": "Exercise can improve both physical and mental health.",
  "translation": "锻炼能够改善身体和心理健康。",
  "note": "mental描述心理或智力方面；与physical（身体的）相对。",
  "collocationTranslations": [
    "心理健康",
    "脑力劳动",
    "智力能力"
  ]
},
{
  "word": "migrate",
  "phonetic": "/maɪˈɡreɪt/",
  "pos": "v.",
  "meaning": "迁徙；移居；迁移",
  "forms": "migration n. 迁徙；migrant n. 移民；migratory adj. 迁徙的",
  "family": [
    "migration n. 迁徙；migrant n. 移民；migratory adj. 迁徙的"
  ],
  "collocations": [
    "migrate to",
    "migrate from",
    "birds migrate"
  ],
  "example": "Many birds migrate south in winter.",
  "translation": "许多鸟在冬天向南迁徙。",
  "note": "migrate可指动物季节性迁徙、人类移居或数据系统迁移。",
  "collocationTranslations": [
    "迁往……",
    "从……迁出",
    "鸟类迁徙"
  ]
},
{
  "word": "minority",
  "phonetic": "/maɪˈnɒrəti/",
  "pos": "n.",
  "meaning": "少数；少数群体；少数民族",
  "forms": "minor adj. 较小的；minority-owned adj. 少数群体拥有的；majority n. 多数",
  "family": [
    "minor adj. 较小的；minority-owned adj. 少数群体拥有的；majority n. 多数"
  ],
  "collocations": [
    "minority group",
    "the minority",
    "minority language"
  ],
  "example": "Only a small minority disagreed with the plan.",
  "translation": "只有一小部分人不同意这项计划。",
  "note": "a minority of后接名词；谓语单复数需结合后面名词和语义。",
  "collocationTranslations": [
    "少数群体",
    "少数派",
    "少数民族语言"
  ]
},
{
  "word": "mixture",
  "phonetic": "/ˈmɪkstʃə(r)/",
  "pos": "n.",
  "meaning": "混合物；混合；结合",
  "forms": "mix v./n. 混合；mixed adj. 混合的；mixing n. 混合",
  "family": [
    "mix v./n. 混合；mixed adj. 混合的；mixing n. 混合"
  ],
  "collocations": [
    "a mixture of",
    "mixture of gases",
    "stir the mixture"
  ],
  "example": "Air is a mixture of different gases.",
  "translation": "空气是多种气体的混合物。",
  "note": "mixture强调不同成分混合在一起；化学中要区分混合物与纯净物。",
  "collocationTranslations": [
    "……的混合物",
    "气体混合物",
    "搅拌混合物"
  ]
},
{
  "word": "narrow",
  "phonetic": "/ˈnærəʊ/",
  "pos": "adj./v.",
  "meaning": "狭窄的；有限的；缩小",
  "forms": "narrowly adv. 勉强地；narrowness n. 狭窄；narrow-minded adj. 心胸狭窄的",
  "family": [
    "narrowly adv. 勉强地；narrowness n. 狭窄；narrow-minded adj. 心胸狭窄的"
  ],
  "collocations": [
    "narrow road",
    "narrow the gap",
    "a narrow escape"
  ],
  "example": "The two sides tried to narrow their differences.",
  "translation": "双方试图缩小分歧。",
  "note": "narrow既可描述宽度，也可表示范围有限或差距缩小。",
  "collocationTranslations": [
    "狭窄的道路",
    "缩小差距",
    "死里逃生"
  ]
},
{
  "word": "neglect",
  "phonetic": "/nɪˈɡlekt/",
  "pos": "v./n.",
  "meaning": "忽视；疏于照顾；疏忽",
  "forms": "neglectful adj. 疏忽的；neglected adj. 被忽视的；neglectfully adv. 疏忽地",
  "family": [
    "neglectful adj. 疏忽的；neglected adj. 被忽视的；neglectfully adv. 疏忽地"
  ],
  "collocations": [
    "neglect one's duty",
    "neglect to do",
    "child neglect"
  ],
  "example": "Do not neglect your health.",
  "translation": "不要忽视自己的健康。",
  "note": "neglect可接名词或to do，表示疏于做某事；名词可指疏忽或忽视。",
  "collocationTranslations": [
    "玩忽职守",
    "疏于做某事",
    "儿童疏忽照料"
  ]
},
{
  "word": "negotiate",
  "phonetic": "/nɪˈɡəʊʃieɪt/",
  "pos": "v.",
  "meaning": "谈判；协商；顺利通过",
  "forms": "negotiation n. 谈判；negotiator n. 谈判者；negotiable adj. 可协商的",
  "family": [
    "negotiation n. 谈判；negotiator n. 谈判者；negotiable adj. 可协商的"
  ],
  "collocations": [
    "negotiate with",
    "negotiate a deal",
    "negotiate terms"
  ],
  "example": "The two companies negotiated a new agreement.",
  "translation": "两家公司协商达成了一项新协议。",
  "note": "negotiate with sb.表示与某人谈判；negotiate sth.表示协商某事。",
  "collocationTranslations": [
    "与……谈判",
    "协商一项协议",
    "协商条件"
  ]
},
{
  "word": "nevertheless",
  "phonetic": "/ˌnevəðəˈles/",
  "pos": "adv.",
  "meaning": "然而；尽管如此",
  "forms": "never the less（词源拆分记忆）；nonetheless同义",
  "family": [
    "never the less（词源拆分记忆）；nonetheless同义"
  ],
  "collocations": [
    "nevertheless important",
    "but nevertheless",
    "nevertheless remain"
  ],
  "example": "The task was difficult; nevertheless, we completed it.",
  "translation": "任务很困难，尽管如此，我们还是完成了。",
  "note": "nevertheless常作连接副词，表示让步转折，语气较正式。",
  "collocationTranslations": [
    "仍然重要",
    "但是尽管如此",
    "仍然保持"
  ]
},
{
  "word": "numerous",
  "phonetic": "/ˈnjuːmərəs/",
  "pos": "adj.",
  "meaning": "众多的；许多的",
  "forms": "numerously adv. 数量众多地；numerousness n. 数量多",
  "family": [
    "numerously adv. 数量众多地；numerousness n. 数量多"
  ],
  "collocations": [
    "numerous examples",
    "numerous reasons",
    "numerous occasions"
  ],
  "example": "The report gives numerous examples.",
  "translation": "这份报告列举了许多例子。",
  "note": "numerous修饰可数名词复数，语气较正式。",
  "collocationTranslations": [
    "许多例子",
    "众多原因",
    "许多场合"
  ]
},
{
  "word": "perceive",
  "phonetic": "/pəˈsiːv/",
  "pos": "v.",
  "meaning": "察觉；感知；认为；理解",
  "forms": "perception n. 感知；perceptive adj. 感知敏锐的；perceptibly adv. 可察觉地",
  "family": [
    "perception n. 感知；perceptive adj. 感知敏锐的；perceptibly adv. 可察觉地"
  ],
  "collocations": [
    "perceive a change",
    "be perceived as",
    "perceive that"
  ],
  "example": "People may perceive the same event differently.",
  "translation": "人们对同一事件的感知可能不同。",
  "note": "perceive可表示感官察觉，也可表示形成某种看法。",
  "collocationTranslations": [
    "察觉变化",
    "被认为是……",
    "意识到……"
  ]
},
{
  "word": "perspective",
  "phonetic": "/pəˈspektɪv/",
  "pos": "n.",
  "meaning": "观点；视角；透视法",
  "forms": "perspectival adj. 视角的；perspectively adv. 从视角上",
  "family": [
    "perspectival adj. 视角的；perspectively adv. 从视角上"
  ],
  "collocations": [
    "from a perspective",
    "different perspectives",
    "gain perspective"
  ],
  "example": "Try to see the issue from another perspective.",
  "translation": "试着从另一个角度看待这个问题。",
  "note": "from one's perspective表示从某人的角度来看。",
  "collocationTranslations": [
    "从某个角度",
    "不同的观点",
    "获得更全面的认识"
  ]
},
{
  "word": "priority",
  "phonetic": "/praɪˈɒrəti/",
  "pos": "n.",
  "meaning": "优先事项；优先权；重点",
  "forms": "prior adj. 先前的；prioritize v. 优先处理；prioritization n. 优先排序",
  "family": [
    "prior adj. 先前的；prioritize v. 优先处理；prioritization n. 优先排序"
  ],
  "collocations": [
    "top priority",
    "give priority to",
    "set priorities"
  ],
  "example": "Safety should be our top priority.",
  "translation": "安全应当是我们的首要任务。",
  "note": "priority常与top、high连用；give priority to后接名词或动名词。",
  "collocationTranslations": [
    "首要任务",
    "优先考虑……",
    "确定优先事项"
  ]
},
{
  "word": "refer",
  "phonetic": "/rɪˈfɜː(r)/",
  "pos": "v.",
  "meaning": "提及；参考；指的是；提交",
  "forms": "reference n. 参考；referable adj. 可归因的；referral n. 转介",
  "family": [
    "reference n. 参考；referable adj. 可归因的；referral n. 转介"
  ],
  "collocations": [
    "refer to",
    "refer to a dictionary",
    "refer sb. to"
  ],
  "example": "Please refer to the instructions before starting.",
  "translation": "开始前请参考说明。",
  "note": "refer to可表示提及、参考或指代；refer to A as B表示称A为B。",
  "collocationTranslations": [
    "提及/参考……",
    "查阅词典",
    "把某人转交给……"
  ]
},
{
  "word": "region",
  "phonetic": "/ˈriːdʒən/",
  "pos": "n.",
  "meaning": "地区；区域；领域",
  "forms": "regional adj. 地区的；regionally adv. 在地区范围内",
  "family": [
    "regional adj. 地区的；regionally adv. 在地区范围内"
  ],
  "collocations": [
    "rural region",
    "region of the brain",
    "in this region"
  ],
  "example": "The region is famous for its forests.",
  "translation": "这个地区以森林闻名。",
  "note": "region可指地理区域，也可指身体或知识领域中的区域。",
  "collocationTranslations": [
    "农村地区",
    "大脑区域",
    "在这个地区"
  ]
},
{
  "word": "regulate",
  "phonetic": "/ˈreɡjuleɪt/",
  "pos": "v.",
  "meaning": "调节；管理；控制；制定规则",
  "forms": "regulation n. 规则；regulatory adj. 监管的；regulator n. 调节器",
  "family": [
    "regulation n. 规则；regulatory adj. 监管的；regulator n. 调节器"
  ],
  "collocations": [
    "regulate temperature",
    "regulate the market",
    "strictly regulated"
  ],
  "example": "The body regulates its temperature automatically.",
  "translation": "人体会自动调节体温。",
  "note": "regulate强调通过规则或机制进行调节；regulation可指法规。",
  "collocationTranslations": [
    "调节温度",
    "监管市场",
    "受到严格监管"
  ]
},
{
  "word": "reject",
  "phonetic": "/rɪˈdʒekt/",
  "pos": "v.",
  "meaning": "拒绝；驳回；排斥",
  "forms": "rejection n. 拒绝；rejected adj. 被拒绝的；rejectable adj. 可拒绝的",
  "family": [
    "rejection n. 拒绝；rejected adj. 被拒绝的；rejectable adj. 可拒绝的"
  ],
  "collocations": [
    "reject an offer",
    "reject a proposal",
    "reject the idea"
  ],
  "example": "The committee rejected the proposal.",
  "translation": "委员会否决了这项提议。",
  "note": "reject强调明确拒绝或否决；名词rejection。",
  "collocationTranslations": [
    "拒绝提议",
    "否决方案",
    "不接受这个想法"
  ]
},
{
  "word": "relevant",
  "phonetic": "/ˈreləvənt/",
  "pos": "adj.",
  "meaning": "相关的；切题的；有意义的",
  "forms": "relevance n. 相关性；irrelevant adj. 不相关的；relevantly adv. 相关地",
  "family": [
    "relevance n. 相关性；irrelevant adj. 不相关的；relevantly adv. 相关地"
  ],
  "collocations": [
    "relevant information",
    "be relevant to",
    "highly relevant"
  ],
  "example": "Please include only relevant information.",
  "translation": "请只提供相关信息。",
  "note": "be relevant to表示与……有关；其反义词为irrelevant。",
  "collocationTranslations": [
    "相关信息",
    "与……有关",
    "高度相关"
  ]
},
{
  "word": "rely",
  "phonetic": "/rɪˈlaɪ/",
  "pos": "v.",
  "meaning": "依靠；依赖；信赖",
  "forms": "reliable adj. 可靠的；reliability n. 可靠性；reliance n. 依赖",
  "family": [
    "reliable adj. 可靠的；reliability n. 可靠性；reliance n. 依赖"
  ],
  "collocations": [
    "rely on",
    "rely on evidence",
    "rely heavily on"
  ],
  "example": "You can rely on her advice.",
  "translation": "你可以相信她的建议。",
  "note": "rely on/upon表示依靠或信赖；形容词reliable表示可靠的。",
  "collocationTranslations": [
    "依靠……",
    "依据证据",
    "高度依赖"
  ]
},
{
  "word": "reserve",
  "phonetic": "/rɪˈzɜːv/",
  "pos": "v./n.",
  "meaning": "预订；保留；储备；自然保护区",
  "forms": "reservation n. 预订；reserved adj. 预留的；reservoir n. 水库",
  "family": [
    "reservation n. 预订；reserved adj. 预留的；reservoir n. 水库"
  ],
  "collocations": [
    "reserve a seat",
    "reserve the right",
    "nature reserve"
  ],
  "example": "We reserved a table for six.",
  "translation": "我们预订了一张六人桌。",
  "note": "reserve可指预订或保留；reservation也可表示保留意见。",
  "collocationTranslations": [
    "预订座位",
    "保留权利",
    "自然保护区"
  ]
},
{
  "word": "resolve",
  "phonetic": "/rɪˈzɒlv/",
  "pos": "v./n.",
  "meaning": "解决；决心；分辨；解析",
  "forms": "resolution n. 解决；决心；分辨率；resolute adj. 坚决的",
  "family": [
    "resolution n. 解决；决心；分辨率；resolute adj. 坚决的"
  ],
  "collocations": [
    "resolve a problem",
    "resolve to do",
    "conflict resolution"
  ],
  "example": "They worked together to resolve the problem.",
  "translation": "他们共同努力解决了这个问题。",
  "note": "resolve to do表示下定决心做某事；resolution也可指屏幕分辨率。",
  "collocationTranslations": [
    "解决问题",
    "决心做某事",
    "冲突解决"
  ]
},
{
  "word": "reveal",
  "phonetic": "/rɪˈviːl/",
  "pos": "v.",
  "meaning": "揭示；透露；显示",
  "forms": "revelation n. 揭示；revealing adj. 揭示真相的；revealed adj. 被揭示的",
  "family": [
    "revelation n. 揭示；revealing adj. 揭示真相的；revealed adj. 被揭示的"
  ],
  "collocations": [
    "reveal the truth",
    "reveal that",
    "be revealed to"
  ],
  "example": "The study revealed an unexpected result.",
  "translation": "这项研究揭示了一个意想不到的结果。",
  "note": "reveal可接名词或that从句，强调使原本未知的信息显现。",
  "collocationTranslations": [
    "揭示真相",
    "表明……",
    "向……揭示"
  ]
},
{
  "word": "proceed",
  "phonetic": "/prəˈsiːd/",
  "pos": "v.",
  "meaning": "继续进行；接着做；前进",
  "forms": "procedure n. 程序；proceeding n. 进程；proceeds n. 收入",
  "family": [
    "procedure n. 程序；proceeding n. 进程；proceeds n. 收入"
  ],
  "collocations": [
    "proceed with",
    "proceed to do",
    "proceed as planned"
  ],
  "example": "After checking the details, we can proceed with the plan.",
  "translation": "核对细节后，我们可以继续执行计划。",
  "note": "proceed with sth.表示继续进行某事；proceed to do表示接着做下一件事。",
  "collocationTranslations": [
    "继续进行……",
    "接着做某事",
    "按计划进行"
  ]
},
{
  "word": "rank",
  "phonetic": "/ræŋk/",
  "pos": "n./v.",
  "meaning": "等级；排名；把……分等级",
  "forms": "ranking n. 排名；ranked adj. 排名的；high-ranking adj. 高级别的",
  "family": [
    "ranking n. 排名；ranked adj. 排名的；high-ranking adj. 高级别的"
  ],
  "collocations": [
    "rank first",
    "rank among",
    "rank A above B"
  ],
  "example": "The university ranks among the best in the region.",
  "translation": "这所大学跻身该地区最优秀的大学之列。",
  "note": "rank可作名词或动词；rank among表示名列……之中。",
  "collocationTranslations": [
    "排名第一",
    "位列……之中",
    "把A看得比B重要"
  ]
},
{
  "word": "rate",
  "phonetic": "/reɪt/",
  "pos": "n./v.",
  "meaning": "比率；速度；评价；估价",
  "forms": "rating n. 评级；rated adj. 被评定的；rateable adj. 可估价的",
  "family": [
    "rating n. 评级；rated adj. 被评定的；rateable adj. 可估价的"
  ],
  "collocations": [
    "at a rate of",
    "birth rate",
    "rate highly"
  ],
  "example": "The population is growing at a rate of two percent a year.",
  "translation": "人口正以每年百分之二的速度增长。",
  "note": "rate常指比率或速度；at a rate of后接具体数值。",
  "collocationTranslations": [
    "以……的速度",
    "出生率",
    "高度评价"
  ]
},
{
  "word": "recall",
  "phonetic": "/rɪˈkɔːl/",
  "pos": "v./n.",
  "meaning": "回想；记起；召回；撤回",
  "forms": "recallable adj. 可召回的；recollection n. 回忆；memory n. 记忆",
  "family": [
    "recallable adj. 可召回的；recollection n. 回忆；memory n. 记忆"
  ],
  "collocations": [
    "recall a name",
    "recall that",
    "beyond recall"
  ],
  "example": "I can still recall my first day at school.",
  "translation": "我仍然记得上学的第一天。",
  "note": "recall可接名词或that从句；也可指产品召回。",
  "collocationTranslations": [
    "想起一个名字",
    "记得……",
    "无法挽回"
  ]
},
{
  "word": "relax",
  "phonetic": "/rɪˈlæks/",
  "pos": "v.",
  "meaning": "放松；使轻松；放宽",
  "forms": "relaxed adj. 放松的；relaxing adj. 令人放松的；relaxation n. 放松",
  "family": [
    "relaxed adj. 放松的；relaxing adj. 令人放松的；relaxation n. 放松"
  ],
  "collocations": [
    "relax after work",
    "relax the rules",
    "feel relaxed"
  ],
  "example": "Listening to music helps me relax.",
  "translation": "听音乐有助于让我放松。",
  "note": "relaxed描述人的状态；relaxing描述事物令人放松。",
  "collocationTranslations": [
    "下班后放松",
    "放宽规则",
    "感到放松"
  ]
},
{
  "word": "remark",
  "phonetic": "/rɪˈmɑːk/",
  "pos": "n./v.",
  "meaning": "评论；谈论；注意到",
  "forms": "remarkable adj. 非凡的；remarkably adv. 显著地；remarkably enough 令人惊讶的是",
  "family": [
    "remarkable adj. 非凡的；remarkably adv. 显著地；remarkably enough 令人惊讶的是"
  ],
  "collocations": [
    "make a remark",
    "remark on",
    "remark that"
  ],
  "example": "She made a useful remark about the report.",
  "translation": "她对这份报告提出了一条有用的评论。",
  "note": "remark on/upon表示评论某事；remarkable表示非凡的。",
  "collocationTranslations": [
    "发表评论",
    "评论……",
    "指出……"
  ]
},
{
  "word": "remote",
  "phonetic": "/rɪˈməʊt/",
  "pos": "adj.",
  "meaning": "遥远的；偏僻的；远程的；关系疏远的",
  "forms": "remotely adv. 远程地；remoteness n. 偏远；remote control 遥控器",
  "family": [
    "remotely adv. 远程地；remoteness n. 偏远；remote control 遥控器"
  ],
  "collocations": [
    "remote area",
    "remote access",
    "remote possibility"
  ],
  "example": "The village is in a remote mountain area.",
  "translation": "这个村庄位于偏远的山区。",
  "note": "remote可指地理偏远，也可指远程办公、访问或控制。",
  "collocationTranslations": [
    "偏远地区",
    "远程访问",
    "可能性很小"
  ]
},
{
  "word": "repair",
  "phonetic": "/rɪˈpeə(r)/",
  "pos": "v./n.",
  "meaning": "修理；修复；补救",
  "forms": "repairable adj. 可修理的；repairman n. 修理工；repair work 修理工作",
  "family": [
    "repairable adj. 可修理的；repairman n. 修理工；repair work 修理工作"
  ],
  "collocations": [
    "repair a machine",
    "in need of repair",
    "repair the damage"
  ],
  "example": "They repaired the bridge after the storm.",
  "translation": "暴风雨过后，他们修复了这座桥。",
  "note": "repair通常指修复损坏的物品或关系；区别prepare（准备）。",
  "collocationTranslations": [
    "修理机器",
    "需要修理",
    "弥补损害"
  ]
},
{
  "word": "respect",
  "phonetic": "/rɪˈspekt/",
  "pos": "n./v.",
  "meaning": "尊重；尊敬；方面；遵守",
  "forms": "respectful adj. 尊重人的；respectable adj. 体面的；respectively adv. 分别地",
  "family": [
    "respectful adj. 尊重人的；respectable adj. 体面的；respectively adv. 分别地"
  ],
  "collocations": [
    "show respect for",
    "with respect to",
    "respect the rules"
  ],
  "example": "We should respect different opinions.",
  "translation": "我们应该尊重不同的观点。",
  "note": "respect作名词时常与for连用；with respect to表示关于。",
  "collocationTranslations": [
    "尊重……",
    "关于……",
    "遵守规则"
  ]
},
{
  "word": "retire",
  "phonetic": "/rɪˈtaɪə(r)/",
  "pos": "v.",
  "meaning": "退休；退役；退出；就寝",
  "forms": "retirement n. 退休；retired adj. 退休的；retiree n. 退休人员",
  "family": [
    "retirement n. 退休；retired adj. 退休的；retiree n. 退休人员"
  ],
  "collocations": [
    "retire from",
    "retire at the age of",
    "early retirement"
  ],
  "example": "My grandfather retired at the age of sixty.",
  "translation": "我的祖父在六十岁时退休。",
  "note": "retire from表示从某职业或岗位退休；retirement常作不可数名词。",
  "collocationTranslations": [
    "从……退休",
    "在……岁退休",
    "提前退休"
  ]
},
{
  "word": "return",
  "phonetic": "/rɪˈtɜːn/",
  "pos": "v./n.",
  "meaning": "返回；归还；回报；收益",
  "forms": "returnable adj. 可退还的；returning adj. 返回的；return trip 往返旅程",
  "family": [
    "returnable adj. 可退还的；returning adj. 返回的；return trip 往返旅程"
  ],
  "collocations": [
    "return to",
    "return sth to sb",
    "in return"
  ],
  "example": "Please return the book to the library.",
  "translation": "请把这本书还给图书馆。",
  "note": "return to表示返回某地；return sth. to sb.表示把某物归还给某人。",
  "collocationTranslations": [
    "返回……",
    "把某物归还给某人",
    "作为回报"
  ]
},
{
  "word": "section",
  "phonetic": "/ˈsekʃn/",
  "pos": "n.",
  "meaning": "部分；部门；章节；剖面",
  "forms": "sectional adj. 部分的；sectioned adj. 分段的；cross-section n. 横截面",
  "family": [
    "sectional adj. 部分的；sectioned adj. 分段的；cross-section n. 横截面"
  ],
  "collocations": [
    "a section of",
    "the sales section",
    "section heading"
  ],
  "example": "Read this section before answering the questions.",
  "translation": "回答问题前先阅读这一部分。",
  "note": "section指整体中的一部分，也可指组织部门或书籍章节。",
  "collocationTranslations": [
    "一部分……",
    "销售部门",
    "章节标题"
  ]
},
{
  "word": "source",
  "phonetic": "/sɔːs/",
  "pos": "n./v.",
  "meaning": "来源；源头；提供来源",
  "forms": "source material 来源材料；resource n. 资源；source-based adj. 基于来源的",
  "family": [
    "source material 来源材料；resource n. 资源；source-based adj. 基于来源的"
  ],
  "collocations": [
    "source of information",
    "reliable source",
    "from a source"
  ],
  "example": "Always check whether the information comes from a reliable source.",
  "translation": "一定要核实信息是否来自可靠来源。",
  "note": "source of表示……的来源；学术写作中需区分一手与二手资料。",
  "collocationTranslations": [
    "信息来源",
    "可靠来源",
    "来自某个来源"
  ]
},
{
  "word": "specific",
  "phonetic": "/spəˈsɪfɪk/",
  "pos": "adj.",
  "meaning": "具体的；特定的；明确的",
  "forms": "specifically adv. 具体地；specification n. 规格；specify v. 明确说明",
  "family": [
    "specifically adv. 具体地；specification n. 规格；specify v. 明确说明"
  ],
  "collocations": [
    "specific purpose",
    "be specific about",
    "specific information"
  ],
  "example": "Could you give me a specific example?",
  "translation": "你能给我一个具体的例子吗？",
  "note": "specific强调明确、具体；be specific about表示明确说明某方面。",
  "collocationTranslations": [
    "特定目的",
    "具体说明……",
    "具体信息"
  ]
},
{
  "word": "standard",
  "phonetic": "/ˈstændəd/",
  "pos": "n./adj.",
  "meaning": "标准；水平；规范的；普通的",
  "forms": "standardize v. 使标准化；standardized adj. 标准化的；standardization n. 标准化",
  "family": [
    "standardize v. 使标准化；standardized adj. 标准化的；standardization n. 标准化"
  ],
  "collocations": [
    "meet the standard",
    "high standard",
    "standard procedure"
  ],
  "example": "The product must meet safety standards.",
  "translation": "该产品必须符合安全标准。",
  "note": "standard可作名词或形容词；meet standards表示达到标准。",
  "collocationTranslations": [
    "达到标准",
    "高标准",
    "标准程序"
  ]
},
{
  "word": "strategy",
  "phonetic": "/ˈstrætədʒi/",
  "pos": "n.",
  "meaning": "策略；战略；行动计划",
  "forms": "strategic adj. 战略性的；strategically adv. 战略上；strategist n. 战略家",
  "family": [
    "strategic adj. 战略性的；strategically adv. 战略上；strategist n. 战略家"
  ],
  "collocations": [
    "learning strategy",
    "long-term strategy",
    "strategy for doing"
  ],
  "example": "A clear learning strategy can save time.",
  "translation": "清晰的学习策略能够节省时间。",
  "note": "strategy强调实现目标的整体方案；区别单一步骤或技巧。",
  "collocationTranslations": [
    "学习策略",
    "长期战略",
    "做某事的策略"
  ]
},
{
  "word": "structure",
  "phonetic": "/ˈstrʌktʃə(r)/",
  "pos": "n./v.",
  "meaning": "结构；构造；组织；安排",
  "forms": "structural adj. 结构的；structured adj. 有组织的；restructure v. 重组",
  "family": [
    "structural adj. 结构的；structured adj. 有组织的；restructure v. 重组"
  ],
  "collocations": [
    "sentence structure",
    "social structure",
    "structure an essay"
  ],
  "example": "The essay has a clear structure.",
  "translation": "这篇文章结构清晰。",
  "note": "structure既可指事物构造，也可作动词表示组织安排内容。",
  "collocationTranslations": [
    "句子结构",
    "社会结构",
    "安排文章结构"
  ]
},
{
  "word": "threat",
  "phonetic": "/θret/",
  "pos": "n.",
  "meaning": "威胁；恐吓；构成威胁的人或事物",
  "forms": "threaten v. 威胁；threatening adj. 危险的；threatened adj. 受到威胁的",
  "family": [
    "threaten v. 威胁；threatening adj. 危险的；threatened adj. 受到威胁的"
  ],
  "collocations": [
    "pose a threat to",
    "under threat",
    "threat of war"
  ],
  "example": "Climate change poses a serious threat to wildlife.",
  "translation": "气候变化对野生动物构成严重威胁。",
  "note": "pose a threat to表示对……构成威胁；threaten可作动词。",
  "collocationTranslations": [
    "对……构成威胁",
    "受到威胁",
    "战争威胁"
  ]
},
{
  "word": "typical",
  "phonetic": "/ˈtɪpɪkl/",
  "pos": "adj.",
  "meaning": "典型的；有代表性的；一贯的",
  "forms": "typically adv. 通常；typicality n. 典型性；atypical adj. 非典型的",
  "family": [
    "typically adv. 通常；typicality n. 典型性；atypical adj. 非典型的"
  ],
  "collocations": [
    "typical example",
    "be typical of",
    "typical feature"
  ],
  "example": "This is a typical example of the problem.",
  "translation": "这是该问题的一个典型例子。",
  "note": "be typical of表示是……的典型特征；typically常表示通常情况下。",
  "collocationTranslations": [
    "典型例子",
    "是……的典型",
    "典型特征"
  ]
},

  {
    "word": "adapt",
    "phonetic": "/əˈdæpt/",
    "pos": "v.",
    "meaning": "适应；改编；调整",
    "forms": "adaptation n. 适应；adaptable adj. 适应性强的",
    "family": [
      "adaptation n. 适应；adaptable adj. 适应性强的"
    ],
    "collocations": [
      "adapt to change"
    ],
    "example": "We must adapt to a changing environment.",
    "translation": "我们必须适应不断变化的环境。",
    "note": "adapt to后接名词或动名词。",
    "collocationTranslations": [
      "适应变化"
    ]
  },
  {
    "word": "adequate",
    "phonetic": "/ˈædɪkwət/",
    "pos": "adj.",
    "meaning": "足够的；适当的",
    "forms": "adequately adv. 充分地；inadequate adj. 不足的",
    "family": [
      "adequately adv. 充分地；inadequate adj. 不足的"
    ],
    "collocations": [
      "adequate preparation"
    ],
    "example": "Adequate preparation can reduce stress.",
    "translation": "充分的准备能够减轻压力。",
    "note": "adequate表示数量或质量达到要求。",
    "collocationTranslations": [
      "充分的准备"
    ]
  },
  {
    "word": "allocate",
    "phonetic": "/ˈæləkeɪt/",
    "pos": "v.",
    "meaning": "分配；拨给",
    "forms": "allocation n. 分配；allocated adj. 已分配的",
    "family": [
      "allocation n. 分配；allocated adj. 已分配的"
    ],
    "collocations": [
      "allocate resources"
    ],
    "example": "The school allocated more time to reading.",
    "translation": "学校分配了更多时间用于阅读。",
    "note": "allocate A to B表示把A分配给B。",
    "collocationTranslations": [
      "分配资源"
    ]
  },
  {
    "word": "alternative",
    "phonetic": "/ɔːlˈtɜːnətɪv/",
    "pos": "n./adj.",
    "meaning": "可供选择的事物；替代的",
    "forms": "alternatively adv. 或者；alternate v. 交替",
    "family": [
      "alternatively adv. 或者；alternate v. 交替"
    ],
    "collocations": [
      "an alternative solution"
    ],
    "example": "We need an alternative solution to the problem.",
    "translation": "我们需要一个替代方案来解决这个问题。",
    "note": "alternative常与to搭配。",
    "collocationTranslations": [
      "替代方案"
    ]
  },
  {
    "word": "approach",
    "phonetic": "/əˈprəʊtʃ/",
    "pos": "n./v.",
    "meaning": "方法；途径；接近；处理",
    "forms": "approachable adj. 平易近人的",
    "family": [
      "approachable adj. 平易近人的"
    ],
    "collocations": [
      "an approach to learning"
    ],
    "example": "This approach helps students solve complex problems.",
    "translation": "这种方法有助于学生解决复杂问题。",
    "note": "approach作名词常接to；作动词时不接to。",
    "collocationTranslations": [
      "学习方法"
    ]
  },
  {
    "word": "assess",
    "phonetic": "/əˈses/",
    "pos": "v.",
    "meaning": "评估；评价；估算",
    "forms": "assessment n. 评估；assessor n. 评估者",
    "family": [
      "assessment n. 评估；assessor n. 评估者"
    ],
    "collocations": [
      "assess the risk"
    ],
    "example": "The test assesses students' understanding.",
    "translation": "这项测试评估学生的理解程度。",
    "note": "assess强调依据标准作出判断。",
    "collocationTranslations": [
      "评估风险"
    ]
  },
  {
    "word": "assume",
    "phonetic": "/əˈsjuːm/",
    "pos": "v.",
    "meaning": "假定；认为；承担",
    "forms": "assumption n. 假设；assumed adj. 假定的",
    "family": [
      "assumption n. 假设；assumed adj. 假定的"
    ],
    "collocations": [
      "assume that"
    ],
    "example": "Do not assume that every result is reliable.",
    "translation": "不要假定每个结果都可靠。",
    "note": "assume常引出未经证实的判断。",
    "collocationTranslations": [
      "假定……"
    ]
  },
  {
    "word": "capacity",
    "phonetic": "/kəˈpæsəti/",
    "pos": "n.",
    "meaning": "能力；容量；职位",
    "forms": "capable adj. 有能力的；capability n. 能力",
    "family": [
      "capable adj. 有能力的；capability n. 能力"
    ],
    "collocations": [
      "the capacity to learn"
    ],
    "example": "The brain has a remarkable capacity to learn.",
    "translation": "大脑具有惊人的学习能力。",
    "note": "capacity既可表示抽象能力，也可表示容纳量。",
    "collocationTranslations": [
      "学习能力"
    ]
  },
  {
    "word": "clarify",
    "phonetic": "/ˈklærɪfaɪ/",
    "pos": "v.",
    "meaning": "澄清；阐明；使清楚",
    "forms": "clarification n. 澄清；clear adj. 清楚的",
    "family": [
      "clarification n. 澄清；clear adj. 清楚的"
    ],
    "collocations": [
      "clarify a point"
    ],
    "example": "Could you clarify what you mean?",
    "translation": "你能解释一下你的意思吗？",
    "note": "clarify强调消除误解或使信息更明确。",
    "collocationTranslations": [
      "阐明一个要点"
    ]
  },
  {
    "word": "combine",
    "phonetic": "/kəmˈbaɪn/",
    "pos": "v.",
    "meaning": "结合；联合；混合",
    "forms": "combination n. 结合；combined adj. 联合的",
    "family": [
      "combination n. 结合；combined adj. 联合的"
    ],
    "collocations": [
      "combine A with B"
    ],
    "example": "The course combines theory with practice.",
    "translation": "这门课程把理论与实践结合起来。",
    "note": "combine A with B表示将两者结合。",
    "collocationTranslations": [
      "把A与B结合"
    ]
  },
  {
    "word": "communicate",
    "phonetic": "/kəˈmjuːnɪkeɪt/",
    "pos": "v.",
    "meaning": "交流；传达；沟通",
    "forms": "communication n. 交流；communicative adj. 善于交流的",
    "family": [
      "communication n. 交流；communicative adj. 善于交流的"
    ],
    "collocations": [
      "communicate with others"
    ],
    "example": "Clear writing helps us communicate ideas.",
    "translation": "清晰的写作有助于我们传达想法。",
    "note": "communicate with表示与……交流。",
    "collocationTranslations": [
      "与他人交流"
    ]
  },
  {
    "word": "concentrate",
    "phonetic": "/ˈkɒnsəntreɪt/",
    "pos": "v.",
    "meaning": "集中；专心；浓缩",
    "forms": "concentration n. 专注；concentrated adj. 浓缩的",
    "family": [
      "concentration n. 专注；concentrated adj. 浓缩的"
    ],
    "collocations": [
      "concentrate on"
    ],
    "example": "It is difficult to concentrate in a noisy room.",
    "translation": "在嘈杂的房间里很难集中注意力。",
    "note": "concentrate on后接名词或动名词。",
    "collocationTranslations": [
      "专注于"
    ]
  },
  {
    "word": "consequence",
    "phonetic": "/ˈkɒnsɪkwəns/",
    "pos": "n.",
    "meaning": "结果；后果；重要性",
    "forms": "consequent adj. 随之发生的；consequently adv. 因此",
    "family": [
      "consequent adj. 随之发生的；consequently adv. 因此"
    ],
    "collocations": [
      "as a consequence"
    ],
    "example": "Every decision has a consequence.",
    "translation": "每个决定都会产生后果。",
    "note": "consequence常与of搭配。",
    "collocationTranslations": [
      "因此；结果"
    ]
  },
  {
    "word": "contribute",
    "phonetic": "/kənˈtrɪbjuːt/",
    "pos": "v.",
    "meaning": "贡献；捐献；促成",
    "forms": "contribution n. 贡献；contributor n. 投稿者",
    "family": [
      "contribution n. 贡献；contributor n. 投稿者"
    ],
    "collocations": [
      "contribute to"
    ],
    "example": "Regular practice contributes to better performance.",
    "translation": "定期练习有助于提高表现。",
    "note": "contribute to中的to是介词。",
    "collocationTranslations": [
      "有助于；导致；向……捐赠"
    ]
  },
  {
    "word": "convince",
    "phonetic": "/kənˈvɪns/",
    "pos": "v.",
    "meaning": "使信服；说服",
    "forms": "convincing adj. 令人信服的；convinced adj. 确信的",
    "family": [
      "convincing adj. 令人信服的；convinced adj. 确信的"
    ],
    "collocations": [
      "convince sb of sth"
    ],
    "example": "The evidence convinced us of his honesty.",
    "translation": "证据使我们相信他是诚实的。",
    "note": "convince sb to do表示说服某人做某事。",
    "collocationTranslations": [
      "使某人相信某事"
    ]
  },
  {
    "word": "decline",
    "phonetic": "/dɪˈklaɪn/",
    "pos": "v./n.",
    "meaning": "下降；衰退；婉拒",
    "forms": "declining adj. 下降中的",
    "family": [
      "declining adj. 下降中的"
    ],
    "collocations": [
      "a decline in"
    ],
    "example": "The number of errors began to decline.",
    "translation": "错误数量开始下降。",
    "note": "decline也可表示礼貌拒绝邀请。",
    "collocationTranslations": [
      "……方面的下降"
    ]
  },
  {
    "word": "demonstrate",
    "phonetic": "/ˈdemənstreɪt/",
    "pos": "v.",
    "meaning": "证明；展示；示范",
    "forms": "demonstration n. 演示；demonstrative adj. 指示的",
    "family": [
      "demonstration n. 演示；demonstrative adj. 指示的"
    ],
    "collocations": [
      "demonstrate how"
    ],
    "example": "The experiment demonstrates how heat affects the reaction.",
    "translation": "实验展示了热量如何影响反应。",
    "note": "demonstrate可表示证明，也可表示演示。",
    "collocationTranslations": [
      "演示如何……"
    ]
  },
  {
    "word": "determine",
    "phonetic": "/dɪˈtɜːmɪn/",
    "pos": "v.",
    "meaning": "决定；确定；测定",
    "forms": "determination n. 决心；determined adj. 坚定的",
    "family": [
      "determination n. 决心；determined adj. 坚定的"
    ],
    "collocations": [
      "determine the cause"
    ],
    "example": "The study aims to determine the cause of the change.",
    "translation": "这项研究旨在确定变化的原因。",
    "note": "determine既可表示查明事实，也可表示决定结果。",
    "collocationTranslations": [
      "确定原因"
    ]
  }

];
for (const item of VOCAB_EXTRA) { if (!VOCAB.some(existing => existing.word.toLowerCase() === item.word.toLowerCase())) VOCAB.push(item); }
