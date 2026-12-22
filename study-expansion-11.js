/* 高中/高考3500词补充批次11：优先补齐常见考纲词，词组不计入单词数。 */
const POCKET_VOCAB_11 = [
  {
    "word": "abrupt",
    "meaning": "突然的；唐突的",
    "pos": "adj.",
    "phonetic": "/əˈbrʌpt/",
    "example": "The meeting came to an abrupt end.",
    "translation": "会议突然结束了。",
    "collocations": [
      "an abrupt change",
      "an abrupt reply"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：an abrupt change",
      "高中英语常见搭配：an abrupt reply"
    ],
    "note": "常指变化、停止或言行突然且出人意料。",
    "forms": "more abrupt；most abrupt；abruptly adv.",
    "family": [
      "abruptness n."
    ]
  },
  {
    "word": "accommodation",
    "meaning": "住处；住宿；适应",
    "pos": "n.",
    "phonetic": "/əˌkɒməˈdeɪʃn/",
    "example": "We found suitable accommodation near the station.",
    "translation": "我们在车站附近找到了合适的住处。",
    "collocations": [
      "provide accommodation",
      "hotel accommodation"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：provide accommodation",
      "高中英语常见搭配：hotel accommodation"
    ],
    "note": "作“住宿”时通常不可数；注意拼写有两个c、两个m。",
    "forms": "accommodate v.；accommodating adj.",
    "family": [
      "accommodate v."
    ]
  },
  {
    "word": "ache",
    "meaning": "疼痛；隐痛",
    "pos": "n./v.",
    "phonetic": "/eɪk/",
    "example": "My legs ache after the long walk.",
    "translation": "长途步行后我的腿疼。",
    "collocations": [
      "a headache",
      "ache for sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a headache",
      "高中英语常见搭配：ache for sth."
    ],
    "note": "作名词常见 headache、toothache；作动词可表示持续隐痛。",
    "forms": "aches；ached；aching",
    "family": [
      "headache n.",
      "toothache n."
    ]
  },
  {
    "word": "acid",
    "meaning": "酸；酸性的",
    "pos": "n./adj.",
    "phonetic": "/ˈæsɪd/",
    "example": "This fruit contains natural acids.",
    "translation": "这种水果含有天然酸。",
    "collocations": [
      "acid rain",
      "an acid solution"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：acid rain",
      "高中英语常见搭配：an acid solution"
    ],
    "note": "化学语境中常指酸；acid rain为高频环境话题表达。",
    "forms": "acids；acidic adj.",
    "family": [
      "acidic adj."
    ]
  },
  {
    "word": "acquire",
    "meaning": "获得；习得",
    "pos": "v.",
    "phonetic": "/əˈkwaɪə(r)/",
    "example": "Children acquire language through communication.",
    "translation": "儿童通过交流习得语言。",
    "collocations": [
      "acquire knowledge",
      "acquire a skill"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：acquire knowledge",
      "高中英语常见搭配：acquire a skill"
    ],
    "note": "强调经过学习、努力或过程而获得。",
    "forms": "acquires；acquired；acquiring",
    "family": [
      "acquisition n.",
      "acquired adj."
    ]
  },
  {
    "word": "adolescent",
    "meaning": "青少年",
    "pos": "n./adj.",
    "phonetic": "/ˌædəˈlesnt/",
    "example": "The programme is designed for adolescents.",
    "translation": "这个项目是为青少年设计的。",
    "collocations": [
      "adolescent health",
      "adolescent development"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：adolescent health",
      "高中英语常见搭配：adolescent development"
    ],
    "note": "常用于教育、成长和心理发展话题。",
    "forms": "adolescents",
    "family": [
      "adolescence n."
    ]
  },
  {
    "word": "agency",
    "meaning": "代理机构；机构；作用",
    "pos": "n.",
    "phonetic": "/ˈeɪdʒənsi/",
    "example": "A travel agency helped us plan the trip.",
    "translation": "一家旅行社帮我们规划了旅程。",
    "collocations": [
      "travel agency",
      "news agency"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：travel agency",
      "高中英语常见搭配：news agency"
    ],
    "note": "具体机构常见 travel agency；也可表示某种力量或作用。",
    "forms": "agencies",
    "family": [
      "agent n."
    ]
  },
  {
    "word": "aggressive",
    "meaning": "好斗的；有进取心的；强烈的",
    "pos": "adj.",
    "phonetic": "/əˈɡresɪv/",
    "example": "The dog became aggressive when frightened.",
    "translation": "那只狗受惊时变得有攻击性。",
    "collocations": [
      "aggressive behaviour",
      "an aggressive plan"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：aggressive behaviour",
      "高中英语常见搭配：an aggressive plan"
    ],
    "note": "可褒可贬，需结合语境判断是“积极进取”还是“攻击性强”。",
    "forms": "more aggressive；most aggressive；aggressively adv.",
    "family": [
      "aggression n.",
      "aggressor n."
    ]
  },
  {
    "word": "agriculture",
    "meaning": "农业",
    "pos": "n.",
    "phonetic": "/ˈæɡrɪkʌltʃə(r)/",
    "example": "Agriculture remains important to the local economy.",
    "translation": "农业对当地经济仍然很重要。",
    "collocations": [
      "modern agriculture",
      "agricultural production"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：modern agriculture",
      "高中英语常见搭配：agricultural production"
    ],
    "note": "通常不可数；注意与 industry、farming 的语义范围区别。",
    "forms": "—",
    "family": [
      "agricultural adj.",
      "agriculturist n."
    ]
  },
  {
    "word": "aircraft",
    "meaning": "飞机；航空器",
    "pos": "n.",
    "phonetic": "/ˈeəkrɑːft/",
    "example": "The aircraft landed safely in heavy rain.",
    "translation": "飞机在大雨中安全着陆。",
    "collocations": [
      "military aircraft",
      "an aircraft engine"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：military aircraft",
      "高中英语常见搭配：an aircraft engine"
    ],
    "note": "单复数同形：one aircraft，two aircraft。",
    "forms": "aircraft（单复数同形）",
    "family": [
      "airplane n.",
      "aviation n."
    ]
  },
  {
    "word": "alike",
    "meaning": "相像地；相似的",
    "pos": "adj./adv.",
    "phonetic": "/əˈlaɪk/",
    "example": "The two sisters look very much alike.",
    "translation": "这姐妹俩长得非常像。",
    "collocations": [
      "be alike",
      "treat people alike"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be alike",
      "高中英语常见搭配：treat people alike"
    ],
    "note": "通常作表语形容词或副词，不作名词前定语。",
    "forms": "—",
    "family": [
      "likeness n.",
      "unlike prep./adj."
    ]
  },
  {
    "word": "allowance",
    "meaning": "津贴；零用钱；限额",
    "pos": "n.",
    "phonetic": "/əˈlaʊəns/",
    "example": "He saves part of his weekly allowance.",
    "translation": "他把每周零用钱的一部分存起来。",
    "collocations": [
      "pocket money allowance",
      "make allowance for"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：pocket money allowance",
      "高中英语常见搭配：make allowance for"
    ],
    "note": "make allowance for表示“考虑到；体谅”。",
    "forms": "allowances",
    "family": [
      "allow v.",
      "allowable adj."
    ]
  },
  {
    "word": "ambition",
    "meaning": "雄心；抱负；志向",
    "pos": "n.",
    "phonetic": "/æmˈbɪʃn/",
    "example": "Her ambition is to become a scientist.",
    "translation": "她的志向是成为一名科学家。",
    "collocations": [
      "achieve an ambition",
      "have the ambition to do sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：achieve an ambition",
      "高中英语常见搭配：have the ambition to do sth."
    ],
    "note": "常与 achieve、fulfil、ambitious 搭配。",
    "forms": "ambitions",
    "family": [
      "ambitious adj."
    ]
  },
  {
    "word": "ambulance",
    "meaning": "救护车",
    "pos": "n.",
    "phonetic": "/ˈæmbjələns/",
    "example": "Call an ambulance immediately.",
    "translation": "立即叫救护车。",
    "collocations": [
      "call an ambulance",
      "ambulance service"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：call an ambulance",
      "高中英语常见搭配：ambulance service"
    ],
    "note": "公共服务与健康话题常见词。",
    "forms": "ambulances",
    "family": [
      "—"
    ]
  },
  {
    "word": "amuse",
    "meaning": "逗乐；使开心",
    "pos": "v.",
    "phonetic": "/əˈmjuːz/",
    "example": "His funny story amused everyone.",
    "translation": "他有趣的故事逗乐了所有人。",
    "collocations": [
      "amuse sb.",
      "be amused by sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：amuse sb.",
      "高中英语常见搭配：be amused by sth."
    ],
    "note": "amuse是“使某人觉得有趣”，amused描述人的感受。",
    "forms": "amuses；amused；amusing",
    "family": [
      "amusement n.",
      "amused/ amusing adj."
    ]
  },
  {
    "word": "ancestor",
    "meaning": "祖先；祖宗",
    "pos": "n.",
    "phonetic": "/ˈænsestə(r)/",
    "example": "Our ancestors lived close to nature.",
    "translation": "我们的祖先生活得与自然很亲近。",
    "collocations": [
      "one's ancestors",
      "trace one's ancestors"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：one's ancestors",
      "高中英语常见搭配：trace one's ancestors"
    ],
    "note": "常用于历史、文化、家族和进化主题。",
    "forms": "ancestors",
    "family": [
      "ancestral adj.",
      "ancestry n."
    ]
  },
  {
    "word": "ankle",
    "meaning": "脚踝",
    "pos": "n.",
    "phonetic": "/ˈæŋkl/",
    "example": "She hurt her ankle while playing basketball.",
    "translation": "她打篮球时扭伤了脚踝。",
    "collocations": [
      "sprain one's ankle",
      "ankle pain"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：sprain one's ankle",
      "高中英语常见搭配：ankle pain"
    ],
    "note": "身体部位词，常与 hurt、sprain 搭配。",
    "forms": "ankles",
    "family": [
      "—"
    ]
  },
  {
    "word": "anniversary",
    "meaning": "周年纪念（日）",
    "pos": "n.",
    "phonetic": "/ˌænɪˈvɜːsəri/",
    "example": "They celebrated their tenth wedding anniversary.",
    "translation": "他们庆祝了结婚十周年纪念日。",
    "collocations": [
      "celebrate an anniversary",
      "the 50th anniversary"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：celebrate an anniversary",
      "高中英语常见搭配：the 50th anniversary"
    ],
    "note": "注意与 birthday 区别：anniversary通常纪念某事件发生的周年。",
    "forms": "anniversaries",
    "family": [
      "annual adj.",
      "annually adv."
    ]
  },
  {
    "word": "anxiety",
    "meaning": "焦虑；忧虑",
    "pos": "n.",
    "phonetic": "/æŋˈzaɪəti/",
    "example": "Exams can cause anxiety among students.",
    "translation": "考试可能引起学生的焦虑。",
    "collocations": [
      "feel anxiety",
      "reduce anxiety",
      "anxiety about sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：feel anxiety",
      "高中英语常见搭配：reduce anxiety",
      "高中英语常见搭配：anxiety about sth."
    ],
    "note": "通常不可数；anxiety about表示对某事的担忧。",
    "forms": "—",
    "family": [
      "anxious adj.",
      "anxiously adv."
    ]
  },
  {
    "word": "apology",
    "meaning": "道歉",
    "pos": "n.",
    "phonetic": "/əˈpɒlədʒi/",
    "example": "He offered her a sincere apology.",
    "translation": "他向她诚恳地道了歉。",
    "collocations": [
      "make an apology",
      "owe sb. an apology"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：make an apology",
      "高中英语常见搭配：owe sb. an apology"
    ],
    "note": "apologise to sb. for sth.是常考动词结构。",
    "forms": "apologies",
    "family": [
      "apologise/apologize v.",
      "apologetic adj."
    ]
  },
  {
    "word": "applicant",
    "meaning": "申请人",
    "pos": "n.",
    "phonetic": "/ˈæplɪkənt/",
    "example": "Each applicant must complete the form.",
    "translation": "每位申请人都必须填写这张表。",
    "collocations": [
      "job applicant",
      "successful applicant"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：job applicant",
      "高中英语常见搭配：successful applicant"
    ],
    "note": "注意 applicant 是人，application 是申请或应用。",
    "forms": "applicants",
    "family": [
      "apply v.",
      "application n."
    ]
  },
  {
    "word": "appointment",
    "meaning": "约会；预约；任命",
    "pos": "n.",
    "phonetic": "/əˈpɔɪntmənt/",
    "example": "I have a doctor's appointment this afternoon.",
    "translation": "我今天下午预约了看医生。",
    "collocations": [
      "make an appointment",
      "keep an appointment"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：make an appointment",
      "高中英语常见搭配：keep an appointment"
    ],
    "note": "appointment常指正式预约或职位任命。",
    "forms": "appointments",
    "family": [
      "appoint v.",
      "appointed adj."
    ]
  },
  {
    "word": "arise",
    "meaning": "出现；发生；起身",
    "pos": "v.",
    "phonetic": "/əˈraɪz/",
    "example": "Several problems may arise during the project.",
    "translation": "项目过程中可能出现几个问题。",
    "collocations": [
      "arise from",
      "problems arise"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：arise from",
      "高中英语常见搭配：problems arise"
    ],
    "note": "arise—arose—arisen；表示问题、机会等“出现”，不及物。",
    "forms": "arises；arose；arisen",
    "family": [
      "arising adj."
    ]
  },
  {
    "word": "arrangement",
    "meaning": "安排；布置；商定",
    "pos": "n.",
    "phonetic": "/əˈreɪndʒmənt/",
    "example": "We made arrangements for the school trip.",
    "translation": "我们为学校旅行做了安排。",
    "collocations": [
      "make arrangements",
      "travel arrangements"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：make arrangements",
      "高中英语常见搭配：travel arrangements"
    ],
    "note": "常用复数 arrangements 表示具体安排。",
    "forms": "arrangements",
    "family": [
      "arrange v.",
      "arranged adj."
    ]
  },
  {
    "word": "ashamed",
    "meaning": "惭愧的；羞愧的",
    "pos": "adj.",
    "phonetic": "/əˈʃeɪmd/",
    "example": "You should not be ashamed of asking questions.",
    "translation": "你不应该因为提问而感到羞愧。",
    "collocations": [
      "be ashamed of",
      "be ashamed to do sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be ashamed of",
      "高中英语常见搭配：be ashamed to do sth."
    ],
    "note": "与 embarrassed（尴尬）有区别；ashamed常带有自责或羞愧。",
    "forms": "more ashamed",
    "family": [
      "shame n./v.",
      "shameful adj.",
      "shameless adj."
    ]
  },
  {
    "word": "assistance",
    "meaning": "帮助；援助",
    "pos": "n.",
    "phonetic": "/əˈsɪstəns/",
    "example": "Thank you for your assistance.",
    "translation": "感谢你的帮助。",
    "collocations": [
      "with the assistance of",
      "technical assistance"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：with the assistance of",
      "高中英语常见搭配：technical assistance"
    ],
    "note": "通常不可数；ask for assistance表示寻求帮助。",
    "forms": "—",
    "family": [
      "assist v.",
      "assistant n./adj."
    ]
  },
  {
    "word": "athlete",
    "meaning": "运动员；体育健儿",
    "pos": "n.",
    "phonetic": "/ˈæθliːt/",
    "example": "The athlete trained hard for the competition.",
    "translation": "这名运动员为比赛刻苦训练。",
    "collocations": [
      "professional athlete",
      "athletic ability"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：professional athlete",
      "高中英语常见搭配：athletic ability"
    ],
    "note": "athlete指运动员；athletic可表示运动的、健壮的。",
    "forms": "athletes",
    "family": [
      "athletic adj.",
      "athletics n."
    ]
  },
  {
    "word": "atmosphere",
    "meaning": "大气；气氛；氛围",
    "pos": "n.",
    "phonetic": "/ˈætməsfɪə(r)/",
    "example": "The room had a friendly atmosphere.",
    "translation": "房间里有一种友好的氛围。",
    "collocations": [
      "the Earth's atmosphere",
      "a relaxed atmosphere"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：the Earth's atmosphere",
      "高中英语常见搭配：a relaxed atmosphere"
    ],
    "note": "可指地球大气层，也可指场所或群体的气氛。",
    "forms": "atmospheres",
    "family": [
      "atmospheric adj."
    ]
  },
  {
    "word": "attach",
    "meaning": "系；贴；附上；使依恋",
    "pos": "v.",
    "phonetic": "/əˈtætʃ/",
    "example": "Please attach your photo to the application.",
    "translation": "请在申请表上附上你的照片。",
    "collocations": [
      "attach A to B",
      "be attached to"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：attach A to B",
      "高中英语常见搭配：be attached to"
    ],
    "note": "attach A to B表示把A附在B上；邮件中常见 attachment。",
    "forms": "attaches；attached；attaching",
    "family": [
      "attachment n.",
      "attached adj."
    ]
  },
  {
    "word": "attend",
    "meaning": "出席；参加；照料",
    "pos": "v.",
    "phonetic": "/əˈtend/",
    "example": "More than 200 students attended the lecture.",
    "translation": "200多名学生参加了讲座。",
    "collocations": [
      "attend a meeting",
      "attend to a patient"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：attend a meeting",
      "高中英语常见搭配：attend to a patient"
    ],
    "note": "attend a meeting不加to；attend to表示处理或照料。",
    "forms": "attends；attended；attending",
    "family": [
      "attendance n.",
      "attendant n."
    ]
  },
  {
    "word": "authority",
    "meaning": "权力；权威；当局",
    "pos": "n.",
    "phonetic": "/ɔːˈθɒrəti/",
    "example": "The local authorities are responsible for the road.",
    "translation": "地方当局负责这条道路。",
    "collocations": [
      "local authorities",
      "have the authority to do sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：local authorities",
      "高中英语常见搭配：have the authority to do sth."
    ],
    "note": "authority可指权力、权威人士或官方机构；当局常用复数authorities。",
    "forms": "authorities",
    "family": [
      "authoritative adj.",
      "authorize v."
    ]
  },
  {
    "word": "awkward",
    "meaning": "尴尬的；笨拙的；棘手的",
    "pos": "adj.",
    "phonetic": "/ˈɔːkwəd/",
    "example": "There was an awkward silence after his question.",
    "translation": "他提问后出现了一阵尴尬的沉默。",
    "collocations": [
      "an awkward situation",
      "feel awkward"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：an awkward situation",
      "高中英语常见搭配：feel awkward"
    ],
    "note": "可形容社交场面尴尬，也可形容动作笨拙或处理困难。",
    "forms": "more awkward；most awkward；awkwardly adv.",
    "family": [
      "awkwardness n."
    ]
  },
  {
    "word": "baggage",
    "meaning": "行李",
    "pos": "n.",
    "phonetic": "/ˈbæɡɪdʒ/",
    "example": "Passengers should collect their baggage after landing.",
    "translation": "乘客应在飞机降落后领取行李。",
    "collocations": [
      "baggage claim",
      "hand baggage"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：baggage claim",
      "高中英语常见搭配：hand baggage"
    ],
    "note": "通常不可数；英式英语中也常用 luggage。",
    "forms": "—",
    "family": [
      "luggage n."
    ]
  },
  {
    "word": "bandage",
    "meaning": "绷带；用绷带包扎",
    "pos": "n./v.",
    "phonetic": "/ˈbændɪdʒ/",
    "example": "The nurse put a bandage around his arm.",
    "translation": "护士用绷带包扎了他的手臂。",
    "collocations": [
      "a bandage on",
      "bandage a wound"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a bandage on",
      "高中英语常见搭配：bandage a wound"
    ],
    "note": "既可作名词也可作动词。",
    "forms": "bandages；bandaged；bandaging",
    "family": [
      "—"
    ]
  },
  {
    "word": "barrier",
    "meaning": "障碍；屏障",
    "pos": "n.",
    "phonetic": "/ˈbæriə(r)/",
    "example": "Language can be a barrier to communication.",
    "translation": "语言可能成为交流的障碍。",
    "collocations": [
      "a language barrier",
      "remove barriers"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a language barrier",
      "高中英语常见搭配：remove barriers"
    ],
    "note": "常用于社会、沟通、环境和科技话题。",
    "forms": "barriers",
    "family": [
      "—"
    ]
  },
  {
    "word": "basis",
    "meaning": "基础；依据",
    "pos": "n.",
    "phonetic": "/ˈbeɪsɪs/",
    "example": "Trust is the basis of a good relationship.",
    "translation": "信任是良好关系的基础。",
    "collocations": [
      "on the basis of",
      "the basis for sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：on the basis of",
      "高中英语常见搭配：the basis for sth."
    ],
    "note": "basis复数为bases；注意basis与base词形和读音不同。",
    "forms": "bases",
    "family": [
      "base n./v.",
      "basic adj."
    ]
  },
  {
    "word": "behave",
    "meaning": "表现；举止；运转",
    "pos": "v.",
    "phonetic": "/bɪˈheɪv/",
    "example": "The children behaved well during the visit.",
    "translation": "孩子们参观期间表现得很好。",
    "collocations": [
      "behave well/badly",
      "behave oneself"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：behave well/badly",
      "高中英语常见搭配：behave oneself"
    ],
    "note": "behave oneself表示举止得体；行为方式可用 behaviour/behavior。",
    "forms": "behaves；behaved；behaving",
    "family": [
      "behaviour/behavior n.",
      "well-behaved adj."
    ]
  },
  {
    "word": "belief",
    "meaning": "信念；看法；相信",
    "pos": "n.",
    "phonetic": "/bɪˈliːf/",
    "example": "She has a strong belief in education.",
    "translation": "她坚信教育的力量。",
    "collocations": [
      "have belief in",
      "beyond belief"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：have belief in",
      "高中英语常见搭配：beyond belief"
    ],
    "note": "belief复数beliefs；动词believe，形容词believable。",
    "forms": "beliefs",
    "family": [
      "believe v.",
      "believable adj.; disbelief n."
    ]
  },
  {
    "word": "beneath",
    "meaning": "在……下面；低于",
    "pos": "prep./adv.",
    "phonetic": "/bɪˈniːθ/",
    "example": "The village lies beneath the mountain.",
    "translation": "村庄坐落在山脚下。",
    "collocations": [
      "beneath the surface",
      "beneath one's feet"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：beneath the surface",
      "高中英语常见搭配：beneath one's feet"
    ],
    "note": "比under更正式；也可表示身份或水平低于。",
    "forms": "—",
    "family": [
      "below prep./adv."
    ]
  },
  {
    "word": "blame",
    "meaning": "责备；归咎于",
    "pos": "v./n.",
    "phonetic": "/bleɪm/",
    "example": "Don't blame others for your mistakes.",
    "translation": "不要因为自己的错误而责怪别人。",
    "collocations": [
      "blame sb. for sth.",
      "be to blame"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：blame sb. for sth.",
      "高中英语常见搭配：be to blame"
    ],
    "note": "be to blame表示“应受责备”，主动形式常有被动含义。",
    "forms": "blames；blamed；blaming",
    "family": [
      "blameless adj."
    ]
  },
  {
    "word": "bother",
    "meaning": "打扰；使烦恼；费心",
    "pos": "v./n.",
    "phonetic": "/ˈbɒðə(r)/",
    "example": "Sorry to bother you, but could you help me?",
    "translation": "抱歉打扰你，你能帮我一下吗？",
    "collocations": [
      "bother sb.",
      "can't be bothered to do sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：bother sb.",
      "高中英语常见搭配：can't be bothered to do sth."
    ],
    "note": "can't be bothered表示嫌麻烦而不愿做某事。",
    "forms": "bothers；bothered；bothering",
    "family": [
      "bothered adj."
    ]
  },
  {
    "word": "breath",
    "meaning": "呼吸；气息",
    "pos": "n.",
    "phonetic": "/breθ/",
    "example": "Take a deep breath before you speak.",
    "translation": "说话前先深呼吸。",
    "collocations": [
      "take a deep breath",
      "hold one's breath"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：take a deep breath",
      "高中英语常见搭配：hold one's breath"
    ],
    "note": "名词breath与动词breathe拼写、读音不同。",
    "forms": "breaths",
    "family": [
      "breathe v.",
      "breathless adj."
    ]
  },
  {
    "word": "broadcast",
    "meaning": "广播；播送；广播节目",
    "pos": "v./n.",
    "phonetic": "/ˈbrɔːdkɑːst/",
    "example": "The interview will be broadcast tonight.",
    "translation": "这次采访将在今晚播出。",
    "collocations": [
      "broadcast live",
      "a radio broadcast"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：broadcast live",
      "高中英语常见搭配：a radio broadcast"
    ],
    "note": "过去式和过去分词通常仍为broadcast。",
    "forms": "broadcasts；broadcast；broadcast",
    "family": [
      "broadcaster n.",
      "broadcasting n."
    ]
  },
  {
    "word": "burden",
    "meaning": "负担；责任；使负重",
    "pos": "n./v.",
    "phonetic": "/ˈbɜːdn/",
    "example": "The extra work became a heavy burden.",
    "translation": "额外的工作成了沉重的负担。",
    "collocations": [
      "a heavy burden",
      "burden sb. with sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a heavy burden",
      "高中英语常见搭配：burden sb. with sth."
    ],
    "note": "常用于责任、压力和社会议题。",
    "forms": "burdens；burdened；burdening",
    "family": [
      "burdensome adj."
    ]
  },
  {
    "word": "candidate",
    "meaning": "候选人；报考者",
    "pos": "n.",
    "phonetic": "/ˈkændɪdət/",
    "example": "Each candidate will be interviewed next week.",
    "translation": "每位候选人都将在下周接受面试。",
    "collocations": [
      "a suitable candidate",
      "candidate for"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a suitable candidate",
      "高中英语常见搭配：candidate for"
    ],
    "note": "常用于选举、招聘和考试语境。",
    "forms": "candidates",
    "family": [
      "candidacy n."
    ]
  },
  {
    "word": "capital",
    "meaning": "首都；资本；大写字母",
    "pos": "n./adj.",
    "phonetic": "/ˈkæpɪtl/",
    "example": "Beijing is the capital of China.",
    "translation": "北京是中国的首都。",
    "collocations": [
      "capital city",
      "capital letters",
      "raise capital"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：capital city",
      "高中英语常见搭配：capital letters",
      "高中英语常见搭配：raise capital"
    ],
    "note": "注意capital可表示首都、资本或大写字母；capital punishment为死刑。",
    "forms": "capitals",
    "family": [
      "capitalist n./adj.",
      "capitalism n."
    ]
  },
  {
    "word": "carve",
    "meaning": "雕刻；切开",
    "pos": "v.",
    "phonetic": "/kɑːv/",
    "example": "The artist carved a bird from wood.",
    "translation": "艺术家用木头雕刻了一只鸟。",
    "collocations": [
      "carve a statue",
      "carve out a career"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：carve a statue",
      "高中英语常见搭配：carve out a career"
    ],
    "note": "carve out可引申为开创（事业或空间）。",
    "forms": "carves；carved；carving",
    "family": [
      "carving n.",
      "carver n."
    ]
  },
  {
    "word": "casual",
    "meaning": "随意的；非正式的；偶然的",
    "pos": "adj.",
    "phonetic": "/ˈkæʒuəl/",
    "example": "The school allows casual clothes on Fridays.",
    "translation": "学校允许学生周五穿便装。",
    "collocations": [
      "casual clothes",
      "a casual conversation"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：casual clothes",
      "高中英语常见搭配：a casual conversation"
    ],
    "note": "casual与formal相对；casual work指临时性工作。",
    "forms": "more casual；most casual；casually adv.",
    "family": [
      "casualness n."
    ]
  },
  {
    "word": "ceremony",
    "meaning": "典礼；仪式",
    "pos": "n.",
    "phonetic": "/ˈserəməni/",
    "example": "The opening ceremony attracted many visitors.",
    "translation": "开幕式吸引了许多游客。",
    "collocations": [
      "opening ceremony",
      "award ceremony"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：opening ceremony",
      "高中英语常见搭配：award ceremony"
    ],
    "note": "复数ceremonies；常见于文化、体育和校园主题。",
    "forms": "ceremonies",
    "family": [
      "ceremonial adj."
    ]
  },
  {
    "word": "citizen",
    "meaning": "公民；市民",
    "pos": "n.",
    "phonetic": "/ˈsɪtɪzn/",
    "example": "Every citizen has a role in protecting the environment.",
    "translation": "每位公民都有责任保护环境。",
    "collocations": [
      "a good citizen",
      "senior citizen"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a good citizen",
      "高中英语常见搭配：senior citizen"
    ],
    "note": "注意citizen（公民）与civilian（平民）区别。",
    "forms": "citizens",
    "family": [
      "citizenship n.",
      "civic adj."
    ]
  },
  {
    "word": "climate",
    "meaning": "气候；风气；氛围",
    "pos": "n.",
    "phonetic": "/ˈklaɪmət/",
    "example": "Climate change affects people around the world.",
    "translation": "气候变化影响着世界各地的人们。",
    "collocations": [
      "climate change",
      "a warm climate"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：climate change",
      "高中英语常见搭配：a warm climate"
    ],
    "note": "climate指长期气候特征；weather指短期天气。",
    "forms": "climates",
    "family": [
      "climatic adj."
    ]
  },
  {
    "word": "comfort",
    "meaning": "安慰；舒适；使安慰",
    "pos": "n./v.",
    "phonetic": "/ˈkʌmfət/",
    "example": "Her words gave me great comfort.",
    "translation": "她的话给了我很大的安慰。",
    "collocations": [
      "take comfort in",
      "comfort sb."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：take comfort in",
      "高中英语常见搭配：comfort sb."
    ],
    "note": "comfortable表示舒适的；comfortably为副词。",
    "forms": "comforts；comforted；comforting",
    "family": [
      "comfortable adj.",
      "comfortably adv.",
      "discomfort n."
    ]
  },
  {
    "word": "committee",
    "meaning": "委员会",
    "pos": "n.",
    "phonetic": "/kəˈmɪti/",
    "example": "The committee meets every Monday.",
    "translation": "委员会每周一开会。",
    "collocations": [
      "a committee meeting",
      "chair a committee"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a committee meeting",
      "高中英语常见搭配：chair a committee"
    ],
    "note": "集合名词，英式英语中可按整体或成员理解决定谓语单复数。",
    "forms": "committees",
    "family": [
      "—"
    ]
  },
  {
    "word": "compete",
    "meaning": "竞争；比赛",
    "pos": "v.",
    "phonetic": "/kəmˈpiːt/",
    "example": "Several teams will compete for the prize.",
    "translation": "几支队伍将角逐这个奖项。",
    "collocations": [
      "compete with/against",
      "compete for"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：compete with/against",
      "高中英语常见搭配：compete for"
    ],
    "note": "compete with sb. for sth.表示与某人竞争某物。",
    "forms": "competes；competed；competing",
    "family": [
      "competition n.",
      "competitor n.",
      "competitive adj."
    ]
  },
  {
    "word": "complain",
    "meaning": "抱怨；投诉",
    "pos": "v.",
    "phonetic": "/kəmˈpleɪn/",
    "example": "Some customers complained about the service.",
    "translation": "一些顾客投诉了这项服务。",
    "collocations": [
      "complain about sth.",
      "complain to sb."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：complain about sth.",
      "高中英语常见搭配：complain to sb."
    ],
    "note": "complain to sb. about sth.；注意不要写成complain sb.。",
    "forms": "complains；complained；complaining",
    "family": [
      "complaint n."
    ]
  },
  {
    "word": "concentrate",
    "meaning": "集中（注意力）；聚集",
    "pos": "v.",
    "phonetic": "/ˈkɒnsntreɪt/",
    "example": "Try to concentrate on the main idea.",
    "translation": "尽量把注意力集中在主旨上。",
    "collocations": [
      "concentrate on",
      "concentrate one's attention"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：concentrate on",
      "高中英语常见搭配：concentrate one's attention"
    ],
    "note": "concentrate on sth./doing sth.；名词concentration。",
    "forms": "concentrates；concentrated；concentrating",
    "family": [
      "concentration n.",
      "concentrated adj."
    ]
  },
  {
    "word": "confuse",
    "meaning": "使困惑；混淆",
    "pos": "v.",
    "phonetic": "/kənˈfjuːz/",
    "example": "The similar names confused the students.",
    "translation": "相似的名字让学生们感到困惑。",
    "collocations": [
      "confuse A with B",
      "be confused about"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：confuse A with B",
      "高中英语常见搭配：be confused about"
    ],
    "note": "confuse A with B表示把A和B混淆；confused描述人的感受。",
    "forms": "confuses；confused；confusing",
    "family": [
      "confusion n.",
      "confused/confusing adj."
    ]
  },
  {
    "word": "congratulate",
    "meaning": "祝贺",
    "pos": "v.",
    "phonetic": "/kənˈɡrætʃuleɪt/",
    "example": "We congratulated her on winning the prize.",
    "translation": "我们祝贺她获奖。",
    "collocations": [
      "congratulate sb. on sth./doing sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：congratulate sb. on sth./doing sth."
    ],
    "note": "固定结构congratulate sb. on；名词congratulation常用复数。",
    "forms": "congratulates；congratulated；congratulating",
    "family": [
      "congratulation(s) n."
    ]
  },
  {
    "word": "conscious",
    "meaning": "意识到的；有意识的",
    "pos": "adj.",
    "phonetic": "/ˈkɒnʃəs/",
    "example": "He was conscious of the risk.",
    "translation": "他意识到了风险。",
    "collocations": [
      "be conscious of",
      "remain conscious"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be conscious of",
      "高中英语常见搭配：remain conscious"
    ],
    "note": "be conscious of表示意识到；反义词unconscious。",
    "forms": "more conscious；most conscious",
    "family": [
      "consciousness n.",
      "unconscious adj."
    ]
  },
  {
    "word": "construction",
    "meaning": "建造；建筑物；构造",
    "pos": "n.",
    "phonetic": "/kənˈstrʌkʃn/",
    "example": "The construction of the bridge took two years.",
    "translation": "这座桥的建造花了两年时间。",
    "collocations": [
      "under construction",
      "road construction"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：under construction",
      "高中英语常见搭配：road construction"
    ],
    "note": "under construction表示正在建设中。",
    "forms": "constructions",
    "family": [
      "construct v.",
      "construction worker n."
    ]
  },
  {
    "word": "consumer",
    "meaning": "消费者",
    "pos": "n.",
    "phonetic": "/kənˈsjuːmə(r)/",
    "example": "Consumers are becoming more careful about food safety.",
    "translation": "消费者越来越关注食品安全。",
    "collocations": [
      "consumer rights",
      "consumer behaviour"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：consumer rights",
      "高中英语常见搭配：consumer behaviour"
    ],
    "note": "注意consume（消耗、消费）与consumer（消费者）的词形关系。",
    "forms": "consumers",
    "family": [
      "consume v.",
      "consumption n."
    ]
  },
  {
    "word": "convey",
    "meaning": "表达；传递；运送",
    "pos": "v.",
    "phonetic": "/kənˈveɪ/",
    "example": "Words cannot fully convey my feelings.",
    "translation": "语言无法完全表达我的感受。",
    "collocations": [
      "convey a message",
      "convey information"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：convey a message",
      "高中英语常见搭配：convey information"
    ],
    "note": "可指传递信息、表达感情，也可指运送。",
    "forms": "conveys；conveyed；conveying",
    "family": [
      "conveyance n."
    ]
  },
  {
    "word": "courage",
    "meaning": "勇气；胆量",
    "pos": "n.",
    "phonetic": "/ˈkʌrɪdʒ/",
    "example": "It takes courage to admit a mistake.",
    "translation": "承认错误需要勇气。",
    "collocations": [
      "have the courage to do sth.",
      "gather courage"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：have the courage to do sth.",
      "高中英语常见搭配：gather courage"
    ],
    "note": "通常不可数；形容词courageous。",
    "forms": "—",
    "family": [
      "courageous adj.",
      "encourage v."
    ]
  },
  {
    "word": "cruel",
    "meaning": "残忍的；残酷的",
    "pos": "adj.",
    "phonetic": "/ˈkruːəl/",
    "example": "It is cruel to leave animals without food.",
    "translation": "不给动物食物是残忍的。",
    "collocations": [
      "be cruel to",
      "a cruel decision"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be cruel to",
      "高中英语常见搭配：a cruel decision"
    ],
    "note": "cruelty为名词；比较级可用crueller或more cruel。",
    "forms": "crueller/more cruel；cruellest/most cruel",
    "family": [
      "cruelty n.",
      "cruelly adv."
    ]
  },
  {
    "word": "custom",
    "meaning": "风俗；习惯；海关",
    "pos": "n.",
    "phonetic": "/ˈkʌstəm/",
    "example": "It is a local custom to greet visitors with tea.",
    "translation": "当地有用茶招待客人的习俗。",
    "collocations": [
      "local customs",
      "customs officer"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：local customs",
      "高中英语常见搭配：customs officer"
    ],
    "note": "custom作风俗时常用复数customs；the customs指海关。",
    "forms": "customs",
    "family": [
      "customary adj.",
      "customer n."
    ]
  },
  {
    "word": "dawn",
    "meaning": "黎明；破晓；开始出现",
    "pos": "n./v.",
    "phonetic": "/dɔːn/",
    "example": "We set out at dawn.",
    "translation": "我们黎明时出发。",
    "collocations": [
      "at dawn",
      "dawn on sb."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：at dawn",
      "高中英语常见搭配：dawn on sb."
    ],
    "note": "dawn on sb.表示某人逐渐明白某事。",
    "forms": "—；dawned；dawning",
    "family": [
      "—"
    ]
  },
  {
    "word": "defeat",
    "meaning": "击败；战胜；失败",
    "pos": "v./n.",
    "phonetic": "/dɪˈfiːt/",
    "example": "Our team defeated the visitors by two goals.",
    "translation": "我们队以两球优势击败了客队。",
    "collocations": [
      "defeat an opponent",
      "admit defeat"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：defeat an opponent",
      "高中英语常见搭配：admit defeat"
    ],
    "note": "defeat作动词常直接接宾语；与beat近义。",
    "forms": "defeats；defeated；defeating",
    "family": [
      "defeated adj."
    ]
  },
  {
    "word": "delight",
    "meaning": "高兴；使高兴",
    "pos": "n./v.",
    "phonetic": "/dɪˈlaɪt/",
    "example": "The news delighted the whole family.",
    "translation": "这个消息使全家人都很高兴。",
    "collocations": [
      "take delight in",
      "to one's delight"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：take delight in",
      "高中英语常见搭配：to one's delight"
    ],
    "note": "to one's delight表示令某人高兴的是；delighted描述人的感受。",
    "forms": "delights；delighted；delighting",
    "family": [
      "delighted/delightful adj."
    ]
  },
  {
    "word": "deserve",
    "meaning": "值得；应得",
    "pos": "v.",
    "phonetic": "/dɪˈzɜːv/",
    "example": "You deserve a chance to explain.",
    "translation": "你应该有机会解释。",
    "collocations": [
      "deserve to do sth.",
      "deserve respect"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：deserve to do sth.",
      "高中英语常见搭配：deserve respect"
    ],
    "note": "deserve后接名词、doing或to do；deserve doing常有被动含义。",
    "forms": "deserves；deserved；deserving",
    "family": [
      "deserved adj."
    ]
  },
  {
    "word": "devote",
    "meaning": "献身；致力于；把……用于",
    "pos": "v.",
    "phonetic": "/dɪˈvəʊt/",
    "example": "She devoted her life to helping others.",
    "translation": "她一生致力于帮助他人。",
    "collocations": [
      "devote oneself to",
      "devote time to"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：devote oneself to",
      "高中英语常见搭配：devote time to"
    ],
    "note": "to是介词，后接名词或动名词。",
    "forms": "devotes；devoted；devoting",
    "family": [
      "devoted adj.",
      "devotion n."
    ]
  },
  {
    "word": "discipline",
    "meaning": "纪律；学科；训练；惩戒",
    "pos": "n./v.",
    "phonetic": "/ˈdɪsəplɪn/",
    "example": "Good discipline helps students learn effectively.",
    "translation": "良好的纪律有助于学生高效学习。",
    "collocations": [
      "school discipline",
      "self-discipline"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：school discipline",
      "高中英语常见搭配：self-discipline"
    ],
    "note": "可指纪律、学科或自律；self-discipline为常见搭配。",
    "forms": "disciplines；disciplined；disciplining",
    "family": [
      "disciplined adj."
    ]
  },
  {
    "word": "district",
    "meaning": "地区；行政区",
    "pos": "n.",
    "phonetic": "/ˈdɪstrɪkt/",
    "example": "The school serves children from the whole district.",
    "translation": "这所学校服务于整个地区的孩子。",
    "collocations": [
      "business district",
      "school district"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：business district",
      "高中英语常见搭配：school district"
    ],
    "note": "常用于城市区域、行政区和学区。",
    "forms": "districts",
    "family": [
      "—"
    ]
  },
  {
    "word": "disturb",
    "meaning": "打扰；扰乱；使不安",
    "pos": "v.",
    "phonetic": "/dɪˈstɜːb/",
    "example": "Please do not disturb the patients.",
    "translation": "请不要打扰病人。",
    "collocations": [
      "disturb sb.",
      "be disturbed by noise"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：disturb sb.",
      "高中英语常见搭配：be disturbed by noise"
    ],
    "note": "disturbing常表示令人不安的；disturbed表示感到不安的。",
    "forms": "disturbs；disturbed；disturbing",
    "family": [
      "disturbance n.",
      "disturbed/disturbing adj."
    ]
  },
  {
    "word": "domestic",
    "meaning": "国内的；家庭的；家用的",
    "pos": "adj.",
    "phonetic": "/dəˈmestɪk/",
    "example": "Domestic tourism has grown in recent years.",
    "translation": "近年来国内旅游业有所增长。",
    "collocations": [
      "domestic market",
      "domestic violence"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：domestic market",
      "高中英语常见搭配：domestic violence"
    ],
    "note": "与foreign/international相对时表示国内的。",
    "forms": "—",
    "family": [
      "domestically adv."
    ]
  },
  {
    "word": "eager",
    "meaning": "渴望的；热切的",
    "pos": "adj.",
    "phonetic": "/ˈiːɡə(r)/",
    "example": "The children were eager to see the animals.",
    "translation": "孩子们迫切想看到这些动物。",
    "collocations": [
      "be eager to do",
      "be eager for"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be eager to do",
      "高中英语常见搭配：be eager for"
    ],
    "note": "eager后常接to do或for sth.。",
    "forms": "eagerer；eagerest（少用）",
    "family": [
      "eagerness n."
    ]
  },
  {
    "word": "elderly",
    "meaning": "年长的；上了年纪的",
    "pos": "adj.",
    "phonetic": "/ˈeldəli/",
    "example": "The centre provides meals for elderly people.",
    "translation": "这个中心为老年人提供餐食。",
    "collocations": [
      "elderly people",
      "the elderly"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：elderly people",
      "高中英语常见搭配：the elderly"
    ],
    "note": "the elderly表示老年人这一群体；语气较礼貌。",
    "forms": "—",
    "family": [
      "elder n./adj.",
      "elderly adj."
    ]
  },
  {
    "word": "emergency",
    "meaning": "紧急情况；突发事件",
    "pos": "n.",
    "phonetic": "/ɪˈmɜːdʒənsi/",
    "example": "Call this number in an emergency.",
    "translation": "遇到紧急情况请拨打这个号码。",
    "collocations": [
      "in an emergency",
      "emergency services"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：in an emergency",
      "高中英语常见搭配：emergency services"
    ],
    "note": "常用于安全、医疗和公共服务话题。",
    "forms": "emergencies",
    "family": [
      "emerge v.",
      "emergency adj.（定语用法）"
    ]
  },
  {
    "word": "enable",
    "meaning": "使能够；使可能",
    "pos": "v.",
    "phonetic": "/ɪˈneɪbl/",
    "example": "The new app enables users to learn anywhere.",
    "translation": "这款新应用让用户能够随时随地学习。",
    "collocations": [
      "enable sb. to do sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：enable sb. to do sth."
    ],
    "note": "固定结构enable sb. to do；不要误用enable sb. doing。",
    "forms": "enables；enabled；enabling",
    "family": [
      "able adj.",
      "ability n.",
      "enablement n."
    ]
  },
  {
    "word": "entertain",
    "meaning": "使快乐；招待；娱乐",
    "pos": "v.",
    "phonetic": "/ˌentəˈteɪn/",
    "example": "The host entertained the guests with music.",
    "translation": "主人用音乐招待客人。",
    "collocations": [
      "entertain guests",
      "be entertained by"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：entertain guests",
      "高中英语常见搭配：be entertained by"
    ],
    "note": "可表示招待客人或使人快乐；entertainment为名词。",
    "forms": "entertains；entertained；entertaining",
    "family": [
      "entertainment n.",
      "entertainer n."
    ]
  },
  {
    "word": "eventually",
    "meaning": "最终；终于",
    "pos": "adv.",
    "phonetic": "/ɪˈventʃuəli/",
    "example": "After many attempts, they eventually succeeded.",
    "translation": "经过多次尝试，他们最终成功了。",
    "collocations": [
      "eventually achieve",
      "eventually become"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：eventually achieve",
      "高中英语常见搭配：eventually become"
    ],
    "note": "强调经过一段过程后的最终结果，不等于possibly。",
    "forms": "—",
    "family": [
      "eventual adj.",
      "eventuality n."
    ]
  },
  {
    "word": "familiar",
    "meaning": "熟悉的；常见的",
    "pos": "adj.",
    "phonetic": "/fəˈmɪliə(r)/",
    "example": "Are you familiar with this expression?",
    "translation": "你熟悉这个表达吗？",
    "collocations": [
      "be familiar with",
      "be familiar to"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be familiar with",
      "高中英语常见搭配：be familiar to"
    ],
    "note": "人be familiar with事物；事物be familiar to人。",
    "forms": "more familiar；most familiar",
    "family": [
      "familiarity n.",
      "unfamiliar adj."
    ]
  },
  {
    "word": "fault",
    "meaning": "过错；缺点；故障",
    "pos": "n.",
    "phonetic": "/fɔːlt/",
    "example": "It was my fault that we missed the bus.",
    "translation": "我们错过公交车是我的错。",
    "collocations": [
      "be at fault",
      "find fault with"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be at fault",
      "高中英语常见搭配：find fault with"
    ],
    "note": "find fault with sb./sth.表示挑剔、找茬。",
    "forms": "faults",
    "family": [
      "faulty adj."
    ]
  },
  {
    "word": "feature",
    "meaning": "特征；特点；以……为特色",
    "pos": "n./v.",
    "phonetic": "/ˈfiːtʃə(r)/",
    "example": "The main feature of the design is its simplicity.",
    "translation": "这个设计的主要特点是简洁。",
    "collocations": [
      "a key feature",
      "feature in"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a key feature",
      "高中英语常见搭配：feature in"
    ],
    "note": "作动词可表示以……为特色或在节目中担任重要角色。",
    "forms": "features；featured；featuring",
    "family": [
      "featured adj."
    ]
  },
  {
    "word": "flight",
    "meaning": "航班；飞行；楼梯的一段",
    "pos": "n.",
    "phonetic": "/flaɪt/",
    "example": "Our flight was delayed because of the weather.",
    "translation": "我们的航班因天气原因延误了。",
    "collocations": [
      "book a flight",
      "flight delay"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：book a flight",
      "高中英语常见搭配：flight delay"
    ],
    "note": "常见搭配flight number、flight attendant。",
    "forms": "flights",
    "family": [
      "fly v.",
      "flying adj./n."
    ]
  },
  {
    "word": "foundation",
    "meaning": "基础；地基；基金会",
    "pos": "n.",
    "phonetic": "/faʊnˈdeɪʃn/",
    "example": "Reading is the foundation of language learning.",
    "translation": "阅读是语言学习的基础。",
    "collocations": [
      "lay a foundation",
      "a charity foundation"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：lay a foundation",
      "高中英语常见搭配：a charity foundation"
    ],
    "note": "可指抽象基础、建筑地基或组织基金会。",
    "forms": "foundations",
    "family": [
      "found v.",
      "founder n.",
      "fundamental adj."
    ]
  },
  {
    "word": "gather",
    "meaning": "聚集；收集；逐渐增加",
    "pos": "v.",
    "phonetic": "/ˈɡæðə(r)/",
    "example": "People gathered in the square to celebrate.",
    "translation": "人们聚集在广场上庆祝。",
    "collocations": [
      "gather information",
      "gather together"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：gather information",
      "高中英语常见搭配：gather together"
    ],
    "note": "可表示聚集人群、收集信息或逐渐得出结论。",
    "forms": "gathers；gathered；gathering",
    "family": [
      "gathering n."
    ]
  },
  {
    "word": "gesture",
    "meaning": "手势；姿态；示意",
    "pos": "n./v.",
    "phonetic": "/ˈdʒestʃə(r)/",
    "example": "He made a gesture of welcome.",
    "translation": "他做了一个欢迎的手势。",
    "collocations": [
      "make a gesture",
      "a gesture of friendship"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：make a gesture",
      "高中英语常见搭配：a gesture of friendship"
    ],
    "note": "gesture既可指身体动作，也可指象征性的举动。",
    "forms": "gestures；gestured；gesturing",
    "family": [
      "gestural adj."
    ]
  },
  {
    "word": "gradually",
    "meaning": "逐渐地；渐渐地",
    "pos": "adv.",
    "phonetic": "/ˈɡrædʒuəli/",
    "example": "The weather gradually became warmer.",
    "translation": "天气逐渐变暖了。",
    "collocations": [
      "gradually increase",
      "gradually change"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：gradually increase",
      "高中英语常见搭配：gradually change"
    ],
    "note": "强调变化是逐步发生的。",
    "forms": "—",
    "family": [
      "gradual adj.",
      "gradualness n."
    ]
  },
  {
    "word": "grateful",
    "meaning": "感激的；感谢的",
    "pos": "adj.",
    "phonetic": "/ˈɡreɪtfl/",
    "example": "I am grateful to you for your support.",
    "translation": "我感谢你的支持。",
    "collocations": [
      "be grateful to sb. for sth.",
      "feel grateful"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be grateful to sb. for sth.",
      "高中英语常见搭配：feel grateful"
    ],
    "note": "固定结构be grateful to sb. for sth.。",
    "forms": "more grateful；most grateful",
    "family": [
      "gratitude n.",
      "gratefully adv."
    ]
  },
  {
    "word": "hesitate",
    "meaning": "犹豫；迟疑",
    "pos": "v.",
    "phonetic": "/ˈhezɪteɪt/",
    "example": "Do not hesitate to ask for help.",
    "translation": "需要帮助时尽管开口。",
    "collocations": [
      "hesitate to do",
      "without hesitation"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：hesitate to do",
      "高中英语常见搭配：without hesitation"
    ],
    "note": "without hesitation表示毫不犹豫地。",
    "forms": "hesitates；hesitated；hesitating",
    "family": [
      "hesitation n.",
      "hesitant adj."
    ]
  },
  {
    "word": "household",
    "meaning": "家庭；一家人；家用的",
    "pos": "n./adj.",
    "phonetic": "/ˈhaʊshəʊld/",
    "example": "Every household should save water.",
    "translation": "每个家庭都应该节约用水。",
    "collocations": [
      "household waste",
      "household income"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：household waste",
      "高中英语常见搭配：household income"
    ],
    "note": "household作名词指共同生活的一家人或家庭单位。",
    "forms": "households",
    "family": [
      "—"
    ]
  },
  {
    "word": "ignore",
    "meaning": "忽视；不理睬",
    "pos": "v.",
    "phonetic": "/ɪɡˈnɔː(r)/",
    "example": "We should not ignore the needs of older people.",
    "translation": "我们不应该忽视老年人的需求。",
    "collocations": [
      "ignore a warning",
      "ignore the fact that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：ignore a warning",
      "高中英语常见搭配：ignore the fact that"
    ],
    "note": "ignore是主动不理会；ignorant表示无知的，ignorance为名词。",
    "forms": "ignores；ignored；ignoring",
    "family": [
      "ignorance n.",
      "ignorant adj."
    ]
  },
  {
    "word": "immediate",
    "meaning": "立即的；直接的；紧邻的",
    "pos": "adj.",
    "phonetic": "/ɪˈmiːdiət/",
    "example": "The injured man needs immediate medical attention.",
    "translation": "伤者需要立即接受医疗救助。",
    "collocations": [
      "immediate action",
      "immediate family"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：immediate action",
      "高中英语常见搭配：immediate family"
    ],
    "note": "immediate family指直系亲属；immediately为副词。",
    "forms": "—",
    "family": [
      "immediately adv.",
      "immediacy n."
    ]
  },
  {
    "word": "independent",
    "meaning": "独立的；自主的",
    "pos": "adj.",
    "phonetic": "/ˌɪndɪˈpendənt/",
    "example": "Students should learn to think independently.",
    "translation": "学生应该学会独立思考。",
    "collocations": [
      "be independent of",
      "an independent country"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be independent of",
      "高中英语常见搭配：an independent country"
    ],
    "note": "independent of表示不依赖；independently为副词。",
    "forms": "more independent；most independent",
    "family": [
      "independence n.",
      "independently adv."
    ]
  },
  {
    "word": "interrupt",
    "meaning": "打断；中断",
    "pos": "v.",
    "phonetic": "/ˌɪntəˈrʌpt/",
    "example": "Please do not interrupt while others are speaking.",
    "translation": "别人发言时请不要打断。",
    "collocations": [
      "interrupt sb.",
      "interrupt a conversation"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：interrupt sb.",
      "高中英语常见搭配：interrupt a conversation"
    ],
    "note": "interrupt sb.表示打断某人；interruption为名词。",
    "forms": "interrupts；interrupted；interrupting",
    "family": [
      "interruption n."
    ]
  },
  {
    "word": "invent",
    "meaning": "发明；创造",
    "pos": "v.",
    "phonetic": "/ɪnˈvent/",
    "example": "Who invented the telephone?",
    "translation": "电话是谁发明的？",
    "collocations": [
      "invent a machine",
      "invent an excuse"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：invent a machine",
      "高中英语常见搭配：invent an excuse"
    ],
    "note": "invent通常指发明新事物；discover指发现已有事物。",
    "forms": "invents；invented；inventing",
    "family": [
      "invention n.",
      "inventor n.",
      "inventive adj."
    ]
  },
  {
    "word": "justice",
    "meaning": "公平；正义；司法",
    "pos": "n.",
    "phonetic": "/ˈdʒʌstɪs/",
    "example": "Everyone should have equal access to justice.",
    "translation": "每个人都应平等地获得司法救济。",
    "collocations": [
      "social justice",
      "do justice to"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：social justice",
      "高中英语常见搭配：do justice to"
    ],
    "note": "justice通常不可数；do justice to表示公平评价或充分展现。",
    "forms": "—",
    "family": [
      "just adj./adv.",
      "justify v.",
      "justly adv."
    ]
  },
  {
    "word": "neighbour",
    "meaning": "邻居；邻国",
    "pos": "n.",
    "phonetic": "/ˈneɪbə(r)/",
    "example": "Our neighbours invited us to dinner.",
    "translation": "邻居邀请我们共进晚餐。",
    "collocations": [
      "next-door neighbour",
      "neighbouring countries"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：next-door neighbour",
      "高中英语常见搭配：neighbouring countries"
    ],
    "note": "英式拼写neighbour，美式拼写neighbor。",
    "forms": "neighbours",
    "family": [
      "neighbourhood n.",
      "neighbouring adj."
    ]
  },
  {
    "word": "obvious",
    "meaning": "明显的；显而易见的",
    "pos": "adj.",
    "phonetic": "/ˈɒbviəs/",
    "example": "It was obvious that she was tired.",
    "translation": "很明显，她累了。",
    "collocations": [
      "be obvious to",
      "it is obvious that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be obvious to",
      "高中英语常见搭配：it is obvious that"
    ],
    "note": "常用句型It is obvious that...；副词obviously。",
    "forms": "more obvious；most obvious",
    "family": [
      "obviously adv."
    ]
  },
  {
    "word": "ordinary",
    "meaning": "普通的；平常的",
    "pos": "adj.",
    "phonetic": "/ˈɔːdnri/",
    "example": "An ordinary day can become special with kindness.",
    "translation": "平凡的一天也能因善意而变得特别。",
    "collocations": [
      "ordinary people",
      "out of the ordinary"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：ordinary people",
      "高中英语常见搭配：out of the ordinary"
    ],
    "note": "out of the ordinary表示不同寻常。",
    "forms": "more ordinary；most ordinary",
    "family": [
      "ordinarily adv.",
      "ordinariness n."
    ]
  },
  {
    "word": "passenger",
    "meaning": "乘客；旅客",
    "pos": "n.",
    "phonetic": "/ˈpæsɪndʒə(r)/",
    "example": "All passengers must wear seat belts.",
    "translation": "所有乘客都必须系安全带。",
    "collocations": [
      "passenger train",
      "airline passenger"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：passenger train",
      "高中英语常见搭配：airline passenger"
    ],
    "note": "常用于交通、安全和旅行主题。",
    "forms": "passengers",
    "family": [
      "—"
    ]
  },
  {
    "word": "persuade",
    "meaning": "说服；劝服",
    "pos": "v.",
    "phonetic": "/pəˈsweɪd/",
    "example": "I persuaded him to join the team.",
    "translation": "我说服他加入了队伍。",
    "collocations": [
      "persuade sb. to do sth.",
      "persuade sb. into doing sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：persuade sb. to do sth.",
      "高中英语常见搭配：persuade sb. into doing sth."
    ],
    "note": "persuade sb. to do表示说服某人做；try to persuade不保证成功。",
    "forms": "persuades；persuaded；persuading",
    "family": [
      "persuasion n.",
      "persuasive adj."
    ]
  },
  {
    "word": "permission",
    "meaning": "允许；许可",
    "pos": "n.",
    "phonetic": "/pəˈmɪʃn/",
    "example": "You need permission to enter the laboratory.",
    "translation": "进入实验室需要许可。",
    "collocations": [
      "ask for permission",
      "without permission"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：ask for permission",
      "高中英语常见搭配：without permission"
    ],
    "note": "通常不可数；permit作名词可指许可证。",
    "forms": "—",
    "family": [
      "permit v./n.",
      "permissible adj."
    ]
  },
  {
    "word": "pleasant",
    "meaning": "令人愉快的；舒适的",
    "pos": "adj.",
    "phonetic": "/ˈpleznt/",
    "example": "We had a pleasant conversation after class.",
    "translation": "课后我们进行了一次愉快的交谈。",
    "collocations": [
      "a pleasant surprise",
      "pleasant weather"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a pleasant surprise",
      "高中英语常见搭配：pleasant weather"
    ],
    "note": "pleasant修饰事物；pleased描述人的感受。",
    "forms": "more pleasant；most pleasant",
    "family": [
      "pleasantly adv.",
      "pleasure n."
    ]
  },
  {
    "word": "population",
    "meaning": "人口；种群",
    "pos": "n.",
    "phonetic": "/ˌpɒpjuˈleɪʃn/",
    "example": "The population of the city is growing.",
    "translation": "这座城市的人口正在增长。",
    "collocations": [
      "a large population",
      "population growth"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a large population",
      "高中英语常见搭配：population growth"
    ],
    "note": "population作“人口”时常与large/small搭配，不用many修饰。",
    "forms": "populations",
    "family": [
      "populate v.",
      "populated adj."
    ]
  },
  {
    "word": "poverty",
    "meaning": "贫穷；贫困",
    "pos": "n.",
    "phonetic": "/ˈpɒvəti/",
    "example": "Education can help people escape poverty.",
    "translation": "教育可以帮助人们摆脱贫困。",
    "collocations": [
      "live in poverty",
      "reduce poverty"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：live in poverty",
      "高中英语常见搭配：reduce poverty"
    ],
    "note": "通常不可数；poverty line表示贫困线。",
    "forms": "—",
    "family": [
      "poor adj.",
      "poorly adv."
    ]
  },
  {
    "word": "predict",
    "meaning": "预言；预测",
    "pos": "v.",
    "phonetic": "/prɪˈdɪkt/",
    "example": "Scientists predict that temperatures will rise.",
    "translation": "科学家预测气温将会上升。",
    "collocations": [
      "predict the future",
      "predict that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：predict the future",
      "高中英语常见搭配：predict that"
    ],
    "note": "predict后可接名词或that从句；prediction为名词。",
    "forms": "predicts；predicted；predicting",
    "family": [
      "prediction n.",
      "predictable adj.; unpredictable adj."
    ]
  },
  {
    "word": "pretend",
    "meaning": "假装；装作",
    "pos": "v.",
    "phonetic": "/prɪˈtend/",
    "example": "He pretended to be asleep.",
    "translation": "他假装睡着了。",
    "collocations": [
      "pretend to do",
      "pretend that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：pretend to do",
      "高中英语常见搭配：pretend that"
    ],
    "note": "常用pretend to do或pretend that从句。",
    "forms": "pretends；pretended；pretending",
    "family": [
      "pretence/ pretense n."
    ]
  },
  {
    "word": "principle",
    "meaning": "原则；原理",
    "pos": "n.",
    "phonetic": "/ˈprɪnsəpl/",
    "example": "Honesty is an important principle.",
    "translation": "诚实是一项重要原则。",
    "collocations": [
      "in principle",
      "the principle of sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：in principle",
      "高中英语常见搭配：the principle of sth."
    ],
    "note": "principle是原则/原理；principal是校长或主要的，注意拼写。",
    "forms": "principles",
    "family": [
      "principled adj.",
      "principle-based adj."
    ]
  },
  {
    "word": "recognize",
    "meaning": "认出；承认；认可",
    "pos": "v.",
    "phonetic": "/ˈrekəɡnaɪz/",
    "example": "I recognized her voice immediately.",
    "translation": "我立刻认出了她的声音。",
    "collocations": [
      "recognize sb.",
      "recognize that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：recognize sb.",
      "高中英语常见搭配：recognize that"
    ],
    "note": "英式拼写recognise，美式拼写recognize；也可表示承认事实。",
    "forms": "recognizes；recognized；recognizing",
    "family": [
      "recognition n.",
      "recognizable adj."
    ]
  },
  {
    "word": "recommend",
    "meaning": "推荐；建议",
    "pos": "v.",
    "phonetic": "/ˌrekəˈmend/",
    "example": "I recommend reading the book before the exam.",
    "translation": "我建议考试前读一读这本书。",
    "collocations": [
      "recommend sth. to sb.",
      "recommend doing sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：recommend sth. to sb.",
      "高中英语常见搭配：recommend doing sth."
    ],
    "note": "recommend后接动名词或that从句；不说recommend sb. to do。",
    "forms": "recommends；recommended；recommending",
    "family": [
      "recommendation n."
    ]
  },
  {
    "word": "recover",
    "meaning": "恢复；康复；找回",
    "pos": "v.",
    "phonetic": "/rɪˈkʌvə(r)/",
    "example": "It took him weeks to recover from the illness.",
    "translation": "他花了几周才从疾病中康复。",
    "collocations": [
      "recover from",
      "recover one's health"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：recover from",
      "高中英语常见搭配：recover one's health"
    ],
    "note": "recover from表示从疾病、损失或困难中恢复。",
    "forms": "recovers；recovered；recovering",
    "family": [
      "recovery n.",
      "recoverable adj."
    ]
  },
  {
    "word": "replace",
    "meaning": "代替；更换",
    "pos": "v.",
    "phonetic": "/rɪˈpleɪs/",
    "example": "We replaced the old computer with a new one.",
    "translation": "我们用新电脑替换了旧电脑。",
    "collocations": [
      "replace A with/by B",
      "replace a battery"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：replace A with/by B",
      "高中英语常见搭配：replace a battery"
    ],
    "note": "结构replace A with B；replacement为名词。",
    "forms": "replaces；replaced；replacing",
    "family": [
      "replacement n.",
      "replaceable adj."
    ]
  },
  {
    "word": "request",
    "meaning": "请求；要求",
    "pos": "n./v.",
    "phonetic": "/rɪˈkwest/",
    "example": "She requested more information about the course.",
    "translation": "她要求提供更多有关课程的信息。",
    "collocations": [
      "make a request",
      "request that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：make a request",
      "高中英语常见搭配：request that"
    ],
    "note": "request可作名词或动词；正式语境中常见request that从句。",
    "forms": "requests；requested；requesting",
    "family": [
      "requester n."
    ]
  },
  {
    "word": "resource",
    "meaning": "资源；资料",
    "pos": "n.",
    "phonetic": "/rɪˈsɔːs/",
    "example": "Water is one of our most valuable resources.",
    "translation": "水是我们最宝贵的资源之一。",
    "collocations": [
      "natural resources",
      "learning resources"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：natural resources",
      "高中英语常见搭配：learning resources"
    ],
    "note": "常用复数resources表示自然资源或可利用资料。",
    "forms": "resources",
    "family": [
      "resourceful adj.",
      "resourcefulness n."
    ]
  },
  {
    "word": "retire",
    "meaning": "退休；退役；退出",
    "pos": "v.",
    "phonetic": "/rɪˈtaɪə(r)/",
    "example": "My grandfather retired at the age of sixty.",
    "translation": "我祖父六十岁时退休。",
    "collocations": [
      "retire from",
      "retire as"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：retire from",
      "高中英语常见搭配：retire as"
    ],
    "note": "retire from a job表示退休；retirement为名词。",
    "forms": "retires；retired；retiring",
    "family": [
      "retirement n.",
      "retired adj."
    ]
  },
  {
    "word": "reveal",
    "meaning": "揭示；透露；展现",
    "pos": "v.",
    "phonetic": "/rɪˈviːl/",
    "example": "The report revealed several serious problems.",
    "translation": "报告揭示了几个严重问题。",
    "collocations": [
      "reveal the truth",
      "reveal that"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：reveal the truth",
      "高中英语常见搭配：reveal that"
    ],
    "note": "可接名词或that从句；与discover（发现）语义接近但不完全相同。",
    "forms": "reveals；revealed；revealing",
    "family": [
      "revelation n.",
      "revealing adj."
    ]
  },
  {
    "word": "shelter",
    "meaning": "庇护；避难所；遮蔽",
    "pos": "n./v.",
    "phonetic": "/ˈʃeltə(r)/",
    "example": "The hikers found shelter from the storm.",
    "translation": "徒步者找到了躲避暴风雨的地方。",
    "collocations": [
      "seek shelter",
      "shelter sb. from sth."
    ],
    "collocationTranslations": [
      "高中英语常见搭配：seek shelter",
      "高中英语常见搭配：shelter sb. from sth."
    ],
    "note": "shelter sb. from表示保护某人免受……。",
    "forms": "shelters；sheltered；sheltering",
    "family": [
      "sheltered adj."
    ]
  },
  {
    "word": "struggle",
    "meaning": "奋斗；挣扎；斗争",
    "pos": "v./n.",
    "phonetic": "/ˈstrʌɡl/",
    "example": "Many students struggle with difficult problems.",
    "translation": "许多学生为难题而苦恼。",
    "collocations": [
      "struggle with",
      "struggle to do",
      "a struggle for"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：struggle with",
      "高中英语常见搭配：struggle to do",
      "高中英语常见搭配：a struggle for"
    ],
    "note": "struggle to do表示努力做某事；struggle with可指应对困难。",
    "forms": "struggles；struggled；struggling",
    "family": [
      "struggling adj."
    ]
  },
  {
    "word": "succeed",
    "meaning": "成功；继承；接替",
    "pos": "v.",
    "phonetic": "/səkˈsiːd/",
    "example": "You can succeed through hard work and patience.",
    "translation": "通过努力和耐心，你能够成功。",
    "collocations": [
      "succeed in doing",
      "succeed sb. as"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：succeed in doing",
      "高中英语常见搭配：succeed sb. as"
    ],
    "note": "succeed in doing表示成功做成；succeed sb.表示接替某人。",
    "forms": "succeeds；succeeded；succeeding",
    "family": [
      "success n.",
      "successful adj.",
      "successfully adv."
    ]
  },
  {
    "word": "suffer",
    "meaning": "遭受；忍受；受苦",
    "pos": "v.",
    "phonetic": "/ˈsʌfə(r)/",
    "example": "Many people suffer from lack of sleep.",
    "translation": "许多人受到睡眠不足的困扰。",
    "collocations": [
      "suffer from",
      "suffer a loss"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：suffer from",
      "高中英语常见搭配：suffer a loss"
    ],
    "note": "suffer from常接疾病或问题；suffer a loss表示遭受损失。",
    "forms": "suffers；suffered；suffering",
    "family": [
      "suffering n.",
      "sufferer n."
    ]
  },
  {
    "word": "suitable",
    "meaning": "合适的；适宜的",
    "pos": "adj.",
    "phonetic": "/ˈsuːtəbl/",
    "example": "This book is suitable for high school students.",
    "translation": "这本书适合高中生。",
    "collocations": [
      "be suitable for",
      "be suitable to do"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be suitable for",
      "高中英语常见搭配：be suitable to do"
    ],
    "note": "suitable for sb./sth.；注意suit（适合）和suitable（合适的）。",
    "forms": "more suitable；most suitable",
    "family": [
      "suit v./n.",
      "suitability n."
    ]
  },
  {
    "word": "survive",
    "meaning": "幸存；生存；艰难度过",
    "pos": "v.",
    "phonetic": "/səˈvaɪv/",
    "example": "Only a few plants survived the cold winter.",
    "translation": "只有少数植物熬过了寒冷的冬天。",
    "collocations": [
      "survive an accident",
      "survive on"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：survive an accident",
      "高中英语常见搭配：survive on"
    ],
    "note": "survive可直接接宾语，不说survive from an accident。",
    "forms": "survives；survived；surviving",
    "family": [
      "survival n.",
      "survivor n."
    ]
  },
  {
    "word": "threat",
    "meaning": "威胁；恐吓",
    "pos": "n.",
    "phonetic": "/θret/",
    "example": "Climate change is a serious threat to wildlife.",
    "translation": "气候变化对野生动物构成严重威胁。",
    "collocations": [
      "a threat to",
      "pose a threat"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：a threat to",
      "高中英语常见搭配：pose a threat"
    ],
    "note": "常用a threat to sb./sth.；threaten为动词。",
    "forms": "threats",
    "family": [
      "threaten v.",
      "threatening adj."
    ]
  },
  {
    "word": "typical",
    "meaning": "典型的；有代表性的",
    "pos": "adj.",
    "phonetic": "/ˈtɪpɪkl/",
    "example": "This is a typical example of the problem.",
    "translation": "这是这个问题的一个典型例子。",
    "collocations": [
      "be typical of",
      "a typical example"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be typical of",
      "高中英语常见搭配：a typical example"
    ],
    "note": "be typical of表示是……的典型特征。",
    "forms": "more typical；most typical",
    "family": [
      "typically adv."
    ]
  },
  {
    "word": "universe",
    "meaning": "宇宙；世界",
    "pos": "n.",
    "phonetic": "/ˈjuːnɪvɜːs/",
    "example": "Scientists continue to explore the universe.",
    "translation": "科学家继续探索宇宙。",
    "collocations": [
      "the universe",
      "the origin of the universe"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：the universe",
      "高中英语常见搭配：the origin of the universe"
    ],
    "note": "通常用the universe表示宇宙整体。",
    "forms": "universes",
    "family": [
      "universal adj.",
      "universally adv."
    ]
  },
  {
    "word": "volunteer",
    "meaning": "志愿者；自愿做",
    "pos": "n./v.",
    "phonetic": "/ˌvɒlənˈtɪə(r)/",
    "example": "Many students volunteer to help at the library.",
    "translation": "许多学生自愿在图书馆帮忙。",
    "collocations": [
      "volunteer to do",
      "a volunteer worker"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：volunteer to do",
      "高中英语常见搭配：a volunteer worker"
    ],
    "note": "volunteer to do表示自愿做某事；voluntary为形容词。",
    "forms": "volunteers；volunteered；volunteering",
    "family": [
      "voluntary adj.",
      "voluntarily adv."
    ]
  },
  {
    "word": "wealth",
    "meaning": "财富；丰富",
    "pos": "n.",
    "phonetic": "/welθ/",
    "example": "Health is more important than wealth.",
    "translation": "健康比财富更重要。",
    "collocations": [
      "great wealth",
      "a wealth of information"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：great wealth",
      "高中英语常见搭配：a wealth of information"
    ],
    "note": "a wealth of表示大量、丰富的。",
    "forms": "—",
    "family": [
      "wealthy adj.",
      "wealthily adv."
    ]
  },
  {
    "word": "welfare",
    "meaning": "福利；幸福；福祉",
    "pos": "n.",
    "phonetic": "/ˈwelfeə(r)/",
    "example": "The policy aims to improve public welfare.",
    "translation": "这项政策旨在改善公共福利。",
    "collocations": [
      "social welfare",
      "child welfare"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：social welfare",
      "高中英语常见搭配：child welfare"
    ],
    "note": "常用于社会政策、公共服务和动物福利话题。",
    "forms": "—",
    "family": [
      "welfare state n."
    ]
  },
  {
    "word": "whisper",
    "meaning": "低声说；耳语",
    "pos": "v./n.",
    "phonetic": "/ˈwɪspə(r)/",
    "example": "She whispered the answer to her friend.",
    "translation": "她低声把答案告诉了朋友。",
    "collocations": [
      "whisper to sb.",
      "in a whisper"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：whisper to sb.",
      "高中英语常见搭配：in a whisper"
    ],
    "note": "whisper to sb.表示对某人耳语；whisper sth.表示低声说某事。",
    "forms": "whispers；whispered；whispering",
    "family": [
      "whispered adj."
    ]
  },
  {
    "word": "willing",
    "meaning": "愿意的；乐意的",
    "pos": "adj.",
    "phonetic": "/ˈwɪlɪŋ/",
    "example": "She is willing to share her notes.",
    "translation": "她愿意分享自己的笔记。",
    "collocations": [
      "be willing to do",
      "a willing helper"
    ],
    "collocationTranslations": [
      "高中英语常见搭配：be willing to do",
      "高中英语常见搭配：a willing helper"
    ],
    "note": "固定结构be willing to do sth.；反义词unwilling。",
    "forms": "more willing；most willing",
    "family": [
      "willingly adv.",
      "willingness n.",
      "unwilling adj."
    ]
  }
];
const POCKET_MORE_LESSONS_11 = [];
if (typeof VOCAB !== "undefined") {
  const _pocketSeen11 = new Set(VOCAB.map(x => String(x.word).toLowerCase()));
  for (const _w of POCKET_VOCAB_11) if (!_pocketSeen11.has(_w.word.toLowerCase())) { VOCAB.push(_w); _pocketSeen11.add(_w.word.toLowerCase()); }
}
