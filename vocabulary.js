/* 首批 30 条词汇示范数据。后续按字母和教材词频扩充至完整词库。 */
const VOCAB=[
  {
    "word": "abandon",
    "phonetic": "/əˈbændən/",
    "pos": "v.",
    "meaning": "放弃；抛弃",
    "forms": "abandons · abandoned · abandoned · abandoning（重读闭音节末尾辅音双写）",
    "family": [
      "abandoned adj. 被遗弃的",
      "abandonment n. 放弃；遗弃"
    ],
    "collocations": [
      "abandon a plan",
      "abandon hope",
      "abandon oneself to"
    ],
    "example": "They had to abandon the plan.",
    "translation": "他们不得不放弃这个计划。",
    "note": "abandon doing sth；常表示主动放弃原有计划、想法或责任。",
    "collocationTranslations": [
      "放弃一项计划",
      "放弃希望",
      "沉溺于；任由自己陷入"
    ]
  },
  {
    "word": "ability",
    "phonetic": "/əˈbɪləti/",
    "pos": "n.",
    "meaning": "能力；才能",
    "forms": "复数 abilities（辅音+y变ies）",
    "family": [
      "able adj. 能够的",
      "ably adv. 能干地",
      "inability n. 无能力"
    ],
    "collocations": [
      "the ability to do",
      "have the ability",
      "to the best of one's ability"
    ],
    "example": "She has the ability to solve the problem.",
    "translation": "她有能力解决这个问题。",
    "note": "ability to do sth；可数名词，强调做某事的能力。",
    "collocationTranslations": [
      "做某事的能力",
      "有能力；具备能力",
      "尽某人最大努力"
    ]
  },
  {
    "word": "able",
    "phonetic": "/ˈeɪbəl/",
    "pos": "adj.",
    "meaning": "能够的；有能力的",
    "forms": "abler · ablest；ably adv.；ability n.",
    "family": [
      "unable adj. 不能的",
      "disable v. 使丧失能力",
      "disability n. 残疾；无能力"
    ],
    "collocations": [
      "be able to do",
      "be unable to do",
      "be perfectly able to"
    ],
    "example": "Will you be able to come tomorrow?",
    "translation": "你明天能来吗？",
    "note": "be able to 可用于多种时态；can 主要是情态动词。",
    "collocationTranslations": [
      "能够做某事",
      "不能做某事",
      "完全有能力做某事"
    ]
  },
  {
    "word": "abnormal",
    "phonetic": "/æbˈnɔːməl/",
    "pos": "adj.",
    "meaning": "反常的；不正常的",
    "forms": "abnormally adv.；abnormality n.（复数abnormalities）",
    "family": [
      "normal adj. 正常的",
      "normally adv. 通常地",
      "normalize v. 使正常"
    ],
    "collocations": [
      "abnormal behaviour",
      "abnormal result",
      "abnormal conditions"
    ],
    "example": "The test showed an abnormal result.",
    "translation": "测试显示结果异常。",
    "note": "ab-有偏离之意；normal为正常的。",
    "collocationTranslations": [
      "异常行为",
      "异常结果",
      "异常情况"
    ]
  },
  {
    "word": "aboard",
    "phonetic": "/əˈbɔːd/",
    "pos": "adv./prep.",
    "meaning": "在船（飞机、车）上；上船",
    "forms": "通常无比较级和词形变化",
    "family": [
      "board n./v. 木板；登上",
      "boarding n. 登机；寄宿"
    ],
    "collocations": [
      "all aboard",
      "go aboard",
      "welcome aboard"
    ],
    "example": "All passengers are now aboard.",
    "translation": "所有乘客现在都已登机。",
    "note": "aboard表示在交通工具上；不要与abroad（在国外）混淆。",
    "collocationTranslations": [
      "全体上船/上车/上飞机",
      "上船；上车；上飞机",
      "欢迎加入；欢迎登机"
    ]
  },
  {
    "word": "abolish",
    "phonetic": "/əˈbɒlɪʃ/",
    "pos": "v.",
    "meaning": "废除；废止",
    "forms": "abolishes · abolished · abolished · abolishing",
    "family": [
      "abolition n. 废除",
      "abolitionist n. 废奴主义者"
    ],
    "collocations": [
      "abolish a law",
      "abolish slavery",
      "call for the abolition of"
    ],
    "example": "The old law was abolished.",
    "translation": "旧法律被废除了。",
    "note": "常用于法律、制度、习俗等正式语境。",
    "collocationTranslations": [
      "废除一项法律",
      "废除奴隶制",
      "要求废除……"
    ]
  },
  {
    "word": "abortion",
    "phonetic": "/əˈbɔːʃn/",
    "pos": "n.",
    "meaning": "流产；堕胎",
    "forms": "复数 abortions；abort v.",
    "family": [
      "abort v. 中止；流产",
      "abortive adj. 失败的；未成功的"
    ],
    "collocations": [
      "spontaneous abortion",
      "induced abortion",
      "abortion rate"
    ],
    "example": "The report examines the issue from a medical perspective.",
    "translation": "报告从医学角度研究这一问题。",
    "note": "涉及医学与社会议题，阅读时注意语境与中性表达。",
    "collocationTranslations": [
      "自然流产",
      "人工流产",
      "流产率"
    ]
  },
  {
    "word": "abroad",
    "phonetic": "/əˈbrɔːd/",
    "pos": "adv.",
    "meaning": "在国外；到国外",
    "forms": "副词，通常无复数或比较级",
    "family": [
      "broad adj. 宽阔的",
      "broaden v. 拓宽"
    ],
    "collocations": [
      "study abroad",
      "go abroad",
      "from abroad"
    ],
    "example": "He plans to study abroad next year.",
    "translation": "他计划明年出国留学。",
    "note": "副词前通常不加in；说go abroad，不说go to abroad。",
    "collocationTranslations": [
      "出国留学",
      "出国；到国外",
      "来自国外"
    ]
  },
  {
    "word": "absence",
    "phonetic": "/ˈæbsəns/",
    "pos": "n.",
    "meaning": "缺席；不存在；缺乏",
    "forms": "复数 absences；absent adj.",
    "family": [
      "absent adj. 缺席的",
      "absentee n. 缺席者",
      "absenteeism n. 旷课；旷工"
    ],
    "collocations": [
      "in the absence of",
      "absence from school",
      "during one's absence"
    ],
    "example": "His absence was noticed by the teacher.",
    "translation": "老师注意到了他的缺席。",
    "note": "absence from；in the absence of表示在缺乏……的情况下。",
    "collocationTranslations": [
      "在……缺席/不存在时",
      "缺课；缺勤",
      "某人不在期间"
    ]
  },
  {
    "word": "absent",
    "phonetic": "/ˈæbsənt/",
    "pos": "adj./v.",
    "meaning": "缺席的；心不在焉的；使缺席",
    "forms": "absents · absented · absenting；absence n.",
    "family": [
      "absentee n. 缺席者",
      "absent-minded adj. 心不在焉的"
    ],
    "collocations": [
      "be absent from",
      "absent oneself from",
      "absent-minded"
    ],
    "example": "He was absent from class yesterday.",
    "translation": "他昨天没来上课。",
    "note": "be absent from；作动词时常见absent oneself from。",
    "collocationTranslations": [
      "缺席……",
      "缺席；不参加",
      "心不在焉的"
    ]
  },
  {
    "word": "absolute",
    "phonetic": "/ˈæbsəluːt/",
    "pos": "adj.",
    "meaning": "绝对的；完全的",
    "forms": "absolutely adv.；absoluteness n.",
    "family": [
      "absolutism n. 专制主义",
      "absolutist n./adj. 专制主义者/的"
    ],
    "collocations": [
      "absolute confidence",
      "absolute silence",
      "absolute power"
    ],
    "example": "I have absolute confidence in her.",
    "translation": "我对她有绝对的信心。",
    "note": "absolutely常用作强调副词，意为完全、绝对地。",
    "collocationTranslations": [
      "绝对的信心",
      "一片寂静",
      "绝对权力"
    ]
  },
  {
    "word": "absorb",
    "phonetic": "/əbˈzɔːb/",
    "pos": "v.",
    "meaning": "吸收；吸引；使全神贯注",
    "forms": "absorbs · absorbed · absorbed · absorbing",
    "family": [
      "absorption n. 吸收",
      "absorbent adj./n. 能吸收的/吸收剂",
      "absorbed adj. 全神贯注的"
    ],
    "collocations": [
      "absorb heat",
      "absorb information",
      "be absorbed in"
    ],
    "example": "The students were absorbed in the experiment.",
    "translation": "学生们全神贯注于实验。",
    "note": "be absorbed in表示专心于；物理、化学语境也常指吸收能量或物质。",
    "collocationTranslations": [
      "吸收热量",
      "吸收信息",
      "全神贯注于……"
    ]
  },
  {
    "word": "abstract",
    "phonetic": "/ˈæbstrækt/",
    "pos": "adj./n./v.",
    "meaning": "抽象的；摘要；提取",
    "forms": "abstractly adv.；abstraction n.；abstracted adj.",
    "family": [
      "abstraction n. 抽象；提取",
      "abstracted adj. 心不在焉的"
    ],
    "collocations": [
      "abstract idea",
      "an abstract of a paper",
      "abstract sth from"
    ],
    "example": "The idea may seem too abstract at first.",
    "translation": "这个想法起初可能显得过于抽象。",
    "note": "名词/形容词通常首音节重读；动词常后移重音。",
    "collocationTranslations": [
      "抽象概念",
      "论文摘要",
      "从……中提取"
    ]
  },
  {
    "word": "absurd",
    "phonetic": "/əbˈsɜːd/",
    "pos": "adj.",
    "meaning": "荒谬的；不合理的",
    "forms": "absurdly adv.；absurdity n.（复数absurdities）",
    "family": [
      "absurdity n. 荒谬",
      "absurdist n./adj. 荒诞主义者/的"
    ],
    "collocations": [
      "an absurd idea",
      "utterly absurd",
      "absurd situation"
    ],
    "example": "It would be absurd to ignore the evidence.",
    "translation": "忽视证据是荒谬的。",
    "note": "常与utterly、completely等副词搭配。",
    "collocationTranslations": [
      "荒谬的想法",
      "荒谬至极",
      "荒谬的处境"
    ]
  },
  {
    "word": "abundant",
    "phonetic": "/əˈbʌndənt/",
    "pos": "adj.",
    "meaning": "大量的；丰富的",
    "forms": "abundantly adv.；abundance n.",
    "family": [
      "abundance n. 丰富",
      "abundantly adv. 丰富地"
    ],
    "collocations": [
      "be abundant in",
      "an abundance of",
      "abundant resources"
    ],
    "example": "The area is abundant in natural resources.",
    "translation": "这个地区自然资源丰富。",
    "note": "be abundant in；an abundance of后接名词。",
    "collocationTranslations": [
      "富含……",
      "大量的……",
      "丰富的资源"
    ]
  },
  {
    "word": "abuse",
    "phonetic": "/əˈbjuːs/",
    "pos": "n./v.",
    "meaning": "滥用；虐待；辱骂",
    "forms": "abuses · abused · abused · abusing；abusive adj.",
    "family": [
      "abusive adj. 辱骂的；虐待的",
      "abuser n. 滥用者"
    ],
    "collocations": [
      "drug abuse",
      "abuse power",
      "verbal abuse"
    ],
    "example": "Power should never be abused.",
    "translation": "权力绝不应被滥用。",
    "note": "名词通常首音节重读，动词常后移重音；注意词性变化。",
    "collocationTranslations": [
      "药物滥用",
      "滥用权力",
      "言语辱骂"
    ]
  },
  {
    "word": "academic",
    "phonetic": "/ˌækəˈdemɪk/",
    "pos": "adj./n.",
    "meaning": "学术的；大学教师",
    "forms": "academically adv.；academics n. 学术活动/学者",
    "family": [
      "academy n. 学院；学会",
      "academia n. 学术界",
      "academic adj. 学术的"
    ],
    "collocations": [
      "academic research",
      "academic year",
      "academic achievement"
    ],
    "example": "She has an excellent academic record.",
    "translation": "她有出色的学业成绩。",
    "note": "academic可指学术性的，也可指大学教师；academic year为学年。",
    "collocationTranslations": [
      "学术研究",
      "学年",
      "学业成绩"
    ]
  },
  {
    "word": "academy",
    "phonetic": "/əˈkædəmi/",
    "pos": "n.",
    "meaning": "专科学院；学会；研究院",
    "forms": "复数 academies（辅音+y变ies）",
    "family": [
      "academic adj./n. 学术的/大学教师",
      "academician n. 院士"
    ],
    "collocations": [
      "military academy",
      "academy of sciences",
      "film academy"
    ],
    "example": "He was accepted into a music academy.",
    "translation": "他被一所音乐学院录取。",
    "note": "注意academy与university并不完全同义，机构性质因语境而异。",
    "collocationTranslations": [
      "军事学院",
      "科学院",
      "电影学院"
    ]
  },
  {
    "word": "accelerate",
    "phonetic": "/əkˈseləreɪt/",
    "pos": "v.",
    "meaning": "加速；促进",
    "forms": "accelerates · accelerated · accelerated · accelerating",
    "family": [
      "acceleration n. 加速度；加速",
      "accelerator n. 加速器；油门",
      "accelerated adj. 加速的"
    ],
    "collocations": [
      "accelerate growth",
      "accelerate the process",
      "rapid acceleration"
    ],
    "example": "The car began to accelerate.",
    "translation": "汽车开始加速。",
    "note": "物理中acceleration指加速度；accelerate可表示过程加快。",
    "collocationTranslations": [
      "加快增长",
      "加快进程",
      "迅速加速"
    ]
  },
  {
    "word": "accent",
    "phonetic": "/ˈæksent/",
    "pos": "n./v.",
    "meaning": "口音；重音；强调",
    "forms": "复数 accents；accented adj.",
    "family": [
      "accentuate v. 强调",
      "accentuation n. 强调"
    ],
    "collocations": [
      "a British accent",
      "regional accent",
      "put the accent on"
    ],
    "example": "She speaks English with a slight accent.",
    "translation": "她说英语带有轻微口音。",
    "note": "accent作名词常指口音或重音；put the accent on表示强调。",
    "collocationTranslations": [
      "英国口音",
      "地方口音",
      "强调；着重于"
    ]
  },
  {
    "word": "accept",
    "phonetic": "/əkˈsept/",
    "pos": "v.",
    "meaning": "接受；认可；承认",
    "forms": "accepts · accepted · accepted · accepting",
    "family": [
      "acceptance n. 接受",
      "acceptable adj. 可接受的",
      "unacceptable adj. 不可接受的"
    ],
    "collocations": [
      "accept an offer",
      "accept responsibility",
      "be accepted into"
    ],
    "example": "He accepted responsibility for the mistake.",
    "translation": "他承认并承担了这个错误的责任。",
    "note": "accept是接受；except是介词/连词，意为除……之外。",
    "collocationTranslations": [
      "接受提议",
      "承担责任",
      "被录取进入……"
    ]
  },
  {
    "word": "access",
    "phonetic": "/ˈækses/",
    "pos": "n./v.",
    "meaning": "通道；使用权；访问",
    "forms": "accessed · accessing；accessible adj.；accessibility n.",
    "family": [
      "accessible adj. 可进入的；易懂的",
      "inaccessible adj. 难以到达的",
      "accessibility n. 可及性"
    ],
    "collocations": [
      "have access to",
      "gain access to",
      "internet access"
    ],
    "example": "All students have access to the online library.",
    "translation": "所有学生都可以使用在线图书馆。",
    "note": "作名词时通常不可数；access to sth。",
    "collocationTranslations": [
      "有权使用；有机会接触",
      "获得使用权；进入",
      "互联网接入"
    ]
  },
  {
    "word": "accident",
    "phonetic": "/ˈæksɪdənt/",
    "pos": "n.",
    "meaning": "事故；意外；偶然",
    "forms": "复数 accidents；accidental adj.；accidentally adv.",
    "family": [
      "accidental adj. 意外的",
      "accidentally adv. 偶然地",
      "by accident 偶然"
    ],
    "collocations": [
      "traffic accident",
      "by accident",
      "accident prevention"
    ],
    "example": "I met my old friend by accident.",
    "translation": "我偶然遇见了老朋友。",
    "note": "by accident与by chance意思接近；accident也可指事故。",
    "collocationTranslations": [
      "交通事故",
      "偶然；意外地",
      "事故预防"
    ]
  },
  {
    "word": "accompany",
    "phonetic": "/əˈkʌmpəni/",
    "pos": "v.",
    "meaning": "陪伴；伴随；为……伴奏",
    "forms": "accompanies · accompanied · accompanied · accompanying",
    "family": [
      "accompaniment n. 伴奏；伴随物",
      "company n. 陪伴；公司",
      "companion n. 同伴"
    ],
    "collocations": [
      "accompany sb to",
      "be accompanied by",
      "accompany a singer"
    ],
    "example": "I'll accompany you to the station.",
    "translation": "我陪你去车站。",
    "note": "accompany sb to sp；不要说accompany with sb。",
    "collocationTranslations": [
      "陪某人去……",
      "由……陪同",
      "为歌手伴奏"
    ]
  },
  {
    "word": "accomplish",
    "phonetic": "/əˈkʌmplɪʃ/",
    "pos": "v.",
    "meaning": "完成；实现；达到",
    "forms": "accomplishes · accomplished · accomplished · accomplishing",
    "family": [
      "accomplishment n. 成就；完成",
      "accomplished adj. 熟练的；有造诣的"
    ],
    "collocations": [
      "accomplish a task",
      "accomplish a goal",
      "sense of accomplishment"
    ],
    "example": "We accomplished everything on the list.",
    "translation": "我们完成了清单上的所有事项。",
    "note": "强调成功完成任务或目标；achievement更强调取得的成就。",
    "collocationTranslations": [
      "完成一项任务",
      "实现一个目标",
      "成就感"
    ]
  },
  {
    "word": "account",
    "phonetic": "/əˈkaʊnt/",
    "pos": "n./v.",
    "meaning": "账户；描述；解释；占比",
    "forms": "accounts · accounted · accounting；accountant n.",
    "family": [
      "accountant n. 会计",
      "accounting n. 会计学",
      "accountable adj. 负有责任的"
    ],
    "collocations": [
      "account for",
      "take sth into account",
      "on account of"
    ],
    "example": "How do you account for the sudden change?",
    "translation": "你如何解释这一突然变化？",
    "note": "account for可表示解释、说明原因或占比例；take into account考虑。",
    "collocationTranslations": [
      "解释；说明；占（比例）",
      "把某事考虑在内",
      "由于；因为"
    ]
  },
  {
    "word": "accurate",
    "phonetic": "/ˈækjərət/",
    "pos": "adj.",
    "meaning": "准确的；精确的",
    "forms": "accurately adv.；accuracy n.；inaccurate adj.",
    "family": [
      "accuracy n. 准确性",
      "inaccurate adj. 不准确的",
      "inaccuracy n. 不准确"
    ],
    "collocations": [
      "accurate information",
      "accurate measurement",
      "to be accurate"
    ],
    "example": "Accurate information is essential for good decisions.",
    "translation": "准确的信息对作出良好决策至关重要。",
    "note": "accuracy表示准确性；precise更强调精密、精确到细节。",
    "collocationTranslations": [
      "准确的信息",
      "精确测量",
      "确切地说"
    ]
  },
  {
    "word": "accuse",
    "phonetic": "/əˈkjuːz/",
    "pos": "v.",
    "meaning": "指控；指责",
    "forms": "accuses · accused · accused · accusing；accusation n.",
    "family": [
      "accusation n. 指控",
      "accused n. 被告",
      "accuser n. 指控者"
    ],
    "collocations": [
      "accuse sb of sth",
      "be accused of",
      "a false accusation"
    ],
    "example": "They accused him of breaking the rules.",
    "translation": "他们指责他违反了规则。",
    "note": "固定结构accuse sb of sth；不要与charge sb with sth混淆介词。",
    "collocationTranslations": [
      "指控某人某事",
      "被指控……",
      "虚假指控"
    ]
  },
  {
    "word": "achieve",
    "phonetic": "/əˈtʃiːv/",
    "pos": "v.",
    "meaning": "实现；达到；取得",
    "forms": "achieves · achieved · achieved · achieving；achievement n.",
    "family": [
      "achievement n. 成就",
      "achievable adj. 可实现的",
      "high achiever n. 成绩优秀者"
    ],
    "collocations": [
      "achieve a goal",
      "achieve success",
      "a sense of achievement"
    ],
    "example": "With practice, you can achieve your goal.",
    "translation": "通过练习，你能够实现目标。",
    "note": "achieve强调通过努力达成；常接goal、success、result等。",
    "collocationTranslations": [
      "实现目标",
      "取得成功",
      "成就感"
    ]
  },
  {
    "word": "acknowledge",
    "phonetic": "/əkˈnɒlɪdʒ/",
    "pos": "v.",
    "meaning": "承认；确认收到；感谢",
    "forms": "acknowledges · acknowledged · acknowledged · acknowledging；acknowledgement n.",
    "family": [
      "acknowledgement n. 承认；致谢",
      "acknowledged adj. 公认的"
    ],
    "collocations": [
      "acknowledge a fact",
      "acknowledge receipt",
      "acknowledge that"
    ],
    "example": "She acknowledged that she had made a mistake.",
    "translation": "她承认自己犯了一个错误。",
    "note": "可接名词、动名词或that从句；正式邮件中acknowledge receipt表示确认收到。",
    "collocationTranslations": [
      "承认一个事实",
      "确认收到",
      "承认……；确认……"
    ]
  },
  {
    "word": "acquire",
    "phonetic": "/əˈkwaɪə/",
    "pos": "v.",
    "meaning": "获得；习得；购得",
    "forms": "acquires · acquired · acquired · acquiring；acquisition n.",
    "family": [
      "acquisition n. 获得；收购",
      "acquired adj. 后天获得的"
    ],
    "collocations": [
      "acquire knowledge",
      "acquire a skill",
      "acquire a company"
    ],
    "example": "Children acquire language through interaction.",
    "translation": "儿童通过互动习得语言。",
    "note": "acquire常强调逐步获得知识、技能或资产；gain更宽泛。",
    "collocationTranslations": [
      "获取知识",
      "掌握一项技能",
      "收购一家公司"
    ]
  }
];
