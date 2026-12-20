/* 高频英语词组与句型：每条均含中文释义、例句翻译和用法提醒。 */
const PHRASES = [
  {
    "phrase": "go swimming",
    "meaning": "去游泳",
    "example": "We often go swimming after school.",
    "translation": "我们经常放学后去游泳。",
    "note": "go + doing：表示从事某项活动"
  },
  {
    "phrase": "go shopping",
    "meaning": "去购物",
    "example": "My mother goes shopping on Sundays.",
    "translation": "我妈妈星期天去购物。",
    "note": "go + doing：常用于休闲活动"
  },
  {
    "phrase": "go fishing",
    "meaning": "去钓鱼",
    "example": "They went fishing by the lake.",
    "translation": "他们去湖边钓鱼了。",
    "note": "go + doing：表示参加某项活动"
  },
  {
    "phrase": "go hiking",
    "meaning": "去徒步",
    "example": "We plan to go hiking this weekend.",
    "translation": "我们计划这个周末去徒步。",
    "note": "go + doing：表示户外活动"
  },
  {
    "phrase": "go camping",
    "meaning": "去露营",
    "example": "The students went camping in the mountains.",
    "translation": "学生们去山里露营了。",
    "note": "go + doing：表示参加活动"
  },
  {
    "phrase": "go skating",
    "meaning": "去滑冰",
    "example": "She goes skating every winter.",
    "translation": "她每年冬天都去滑冰。",
    "note": "go + doing：表示运动或娱乐活动"
  },
  {
    "phrase": "go sightseeing",
    "meaning": "去观光",
    "example": "We went sightseeing around the city.",
    "translation": "我们在城里观光了。",
    "note": "go + doing：表示游览观光"
  },
  {
    "phrase": "go running",
    "meaning": "去跑步",
    "example": "He goes running before breakfast.",
    "translation": "他早餐前去跑步。",
    "note": "go + doing：表示运动"
  },
  {
    "phrase": "go sailing",
    "meaning": "去航海；去帆船运动",
    "example": "They went sailing on the lake.",
    "translation": "他们在湖上进行帆船运动。",
    "note": "go + doing：表示水上活动"
  },
  {
    "phrase": "go cycling",
    "meaning": "去骑自行车",
    "example": "I go cycling with my friends.",
    "translation": "我和朋友一起骑自行车。",
    "note": "go + doing：表示骑行活动"
  },
  {
    "phrase": "help sb. do sth.",
    "meaning": "帮助某人做某事",
    "example": "Can you help me carry this box?",
    "translation": "你能帮我搬这个箱子吗？",
    "note": "help后可接宾语+动词原形；也可用to do"
  },
  {
    "phrase": "help sb. to do sth.",
    "meaning": "帮助某人做某事",
    "example": "She helped her brother to finish the work.",
    "translation": "她帮助弟弟完成了工作。",
    "note": "to可省略，意思基本不变"
  },
  {
    "phrase": "help (in) doing sth.",
    "meaning": "有助于做某事",
    "example": "This app helps (in) learning new words.",
    "translation": "这个应用有助于学习新单词。",
    "note": "help in doing强调对某项活动有帮助"
  },
  {
    "phrase": "can't help doing sth.",
    "meaning": "忍不住做某事",
    "example": "I couldn't help laughing at the joke.",
    "translation": "听到这个笑话，我忍不住笑了。",
    "note": "can't help doing表示情不自禁"
  },
  {
    "phrase": "help oneself to sth.",
    "meaning": "随便吃/用某物",
    "example": "Please help yourself to some fruit.",
    "translation": "请随便吃些水果。",
    "note": "招待客人时常用"
  },
  {
    "phrase": "be used to doing sth.",
    "meaning": "习惯于做某事",
    "example": "I am used to getting up early.",
    "translation": "我习惯早起。",
    "note": "to是介词，后接名词或动名词"
  },
  {
    "phrase": "used to do sth.",
    "meaning": "过去常常做某事",
    "example": "He used to play football after school.",
    "translation": "他过去常常放学后踢足球。",
    "note": "表示过去的习惯或状态，现已不一定如此"
  },
  {
    "phrase": "look forward to doing sth.",
    "meaning": "期待做某事",
    "example": "I look forward to hearing from you.",
    "translation": "我期待收到你的来信。",
    "note": "to是介词，后接动名词"
  },
  {
    "phrase": "pay attention to doing sth.",
    "meaning": "注意做某事",
    "example": "Pay attention to spelling the words correctly.",
    "translation": "注意把这些单词拼写正确。",
    "note": "to是介词；也常说pay attention to sth."
  },
  {
    "phrase": "be interested in doing sth.",
    "meaning": "对做某事感兴趣",
    "example": "She is interested in learning English.",
    "translation": "她对学习英语感兴趣。",
    "note": "in是介词，后接动名词"
  },
  {
    "phrase": "be good at doing sth.",
    "meaning": "擅长做某事",
    "example": "Tom is good at drawing pictures.",
    "translation": "汤姆擅长画画。",
    "note": "at是介词，后接名词或动名词"
  },
  {
    "phrase": "be afraid of doing sth.",
    "meaning": "害怕做某事",
    "example": "He is afraid of making mistakes.",
    "translation": "他害怕犯错误。",
    "note": "of是介词，后接名词或动名词"
  },
  {
    "phrase": "spend time (in) doing sth.",
    "meaning": "花时间做某事",
    "example": "She spends an hour reading every day.",
    "translation": "她每天花一小时阅读。",
    "note": "spend time doing；也可用spend time on sth."
  },
  {
    "phrase": "have difficulty (in) doing sth.",
    "meaning": "做某事有困难",
    "example": "I have difficulty understanding this sentence.",
    "translation": "我理解这个句子有困难。",
    "note": "difficulty后常接in doing"
  },
  {
    "phrase": "succeed in doing sth.",
    "meaning": "成功做成某事",
    "example": "They succeeded in solving the problem.",
    "translation": "他们成功解决了这个问题。",
    "note": "in是介词，后接动名词"
  },
  {
    "phrase": "insist on doing sth.",
    "meaning": "坚持做某事",
    "example": "She insisted on paying for dinner.",
    "translation": "她坚持要付晚餐的钱。",
    "note": "on是介词，后接动名词"
  },
  {
    "phrase": "give up doing sth.",
    "meaning": "放弃做某事",
    "example": "Never give up trying.",
    "translation": "永远不要放弃尝试。",
    "note": "give up后接名词或动名词"
  },
  {
    "phrase": "keep doing sth.",
    "meaning": "持续做某事",
    "example": "Keep practicing and you will improve.",
    "translation": "继续练习，你就会进步。",
    "note": "keep doing强调动作持续进行"
  },
  {
    "phrase": "finish doing sth.",
    "meaning": "完成做某事",
    "example": "I finished doing my homework.",
    "translation": "我做完了家庭作业。",
    "note": "finish后接动名词，不接to do"
  },
  {
    "phrase": "enjoy doing sth.",
    "meaning": "喜欢做某事",
    "example": "They enjoy playing basketball together.",
    "translation": "他们喜欢一起打篮球。",
    "note": "enjoy后接动名词"
  },
  {
    "phrase": "avoid doing sth.",
    "meaning": "避免做某事",
    "example": "Try to avoid making the same mistake.",
    "translation": "尽量避免犯同样的错误。",
    "note": "avoid后接动名词"
  },
  {
    "phrase": "mind doing sth.",
    "meaning": "介意做某事",
    "example": "Would you mind opening the window?",
    "translation": "你介意打开窗户吗？",
    "note": "常用于礼貌请求；回答Not at all表示不介意"
  },
  {
    "phrase": "suggest doing sth.",
    "meaning": "建议做某事",
    "example": "I suggest taking a short break.",
    "translation": "我建议休息一会儿。",
    "note": "suggest后可接动名词或that从句"
  },
  {
    "phrase": "practice doing sth.",
    "meaning": "练习做某事",
    "example": "You should practice speaking English every day.",
    "translation": "你应该每天练习说英语。",
    "note": "practice后接动名词"
  },
  {
    "phrase": "consider doing sth.",
    "meaning": "考虑做某事",
    "example": "We are considering moving to another city.",
    "translation": "我们正在考虑搬到另一座城市。",
    "note": "consider后接动名词"
  },
  {
    "phrase": "imagine doing sth.",
    "meaning": "想象做某事",
    "example": "Can you imagine living without the Internet?",
    "translation": "你能想象没有互联网的生活吗？",
    "note": "imagine后接动名词"
  },
  {
    "phrase": "admit doing sth.",
    "meaning": "承认做过某事",
    "example": "He admitted breaking the window.",
    "translation": "他承认打破了窗户。",
    "note": "admit后接动名词"
  },
  {
    "phrase": "deny doing sth.",
    "meaning": "否认做过某事",
    "example": "She denied taking the money.",
    "translation": "她否认拿了那笔钱。",
    "note": "deny后接动名词"
  },
  {
    "phrase": "risk doing sth.",
    "meaning": "冒险做某事",
    "example": "You risk losing everything.",
    "translation": "你可能会冒着失去一切的风险。",
    "note": "risk后接动名词"
  },
  {
    "phrase": "can't afford to do sth.",
    "meaning": "负担不起做某事",
    "example": "I can't afford to buy a new phone.",
    "translation": "我买不起一部新手机。",
    "note": "afford后接to do"
  },
  {
    "phrase": "decide to do sth.",
    "meaning": "决定做某事",
    "example": "They decided to leave early.",
    "translation": "他们决定早点离开。",
    "note": "decide后常接to do"
  },
  {
    "phrase": "plan to do sth.",
    "meaning": "计划做某事",
    "example": "We plan to visit the museum.",
    "translation": "我们计划参观博物馆。",
    "note": "plan to do表示计划做某事"
  },
  {
    "phrase": "hope to do sth.",
    "meaning": "希望做某事",
    "example": "I hope to see you again.",
    "translation": "我希望再次见到你。",
    "note": "hope to do；hope that从句"
  },
  {
    "phrase": "promise to do sth.",
    "meaning": "答应做某事",
    "example": "He promised to help me.",
    "translation": "他答应帮助我。",
    "note": "promise后接to do"
  },
  {
    "phrase": "refuse to do sth.",
    "meaning": "拒绝做某事",
    "example": "She refused to answer the question.",
    "translation": "她拒绝回答这个问题。",
    "note": "refuse后接to do"
  },
  {
    "phrase": "learn to do sth.",
    "meaning": "学会做某事",
    "example": "He is learning to drive.",
    "translation": "他正在学开车。",
    "note": "learn to do强调学习并掌握技能"
  },
  {
    "phrase": "manage to do sth.",
    "meaning": "设法做成某事",
    "example": "We managed to catch the last bus.",
    "translation": "我们设法赶上了末班车。",
    "note": "manage to do强调努力后成功做到"
  },
  {
    "phrase": "fail to do sth.",
    "meaning": "未能做成某事",
    "example": "He failed to pass the exam.",
    "translation": "他没能通过考试。",
    "note": "fail to do表示未能做到"
  },
  {
    "phrase": "be willing to do sth.",
    "meaning": "愿意做某事",
    "example": "I am willing to help you.",
    "translation": "我愿意帮助你。",
    "note": "willing表示自愿、乐意"
  },
  {
    "phrase": "be likely to do sth.",
    "meaning": "可能做某事",
    "example": "Prices are likely to rise.",
    "translation": "价格可能会上涨。",
    "note": "likely常用于描述可能性"
  },
  {
    "phrase": "make an effort to do sth.",
    "meaning": "努力做某事",
    "example": "She made an effort to speak clearly.",
    "translation": "她努力把话说清楚。",
    "note": "make an effort to do表示付出努力"
  },
  {
    "phrase": "take part in",
    "meaning": "参加；参与",
    "example": "Many students took part in the competition.",
    "translation": "许多学生参加了比赛。",
    "note": "后接活动、比赛等名词"
  },
  {
    "phrase": "take care of",
    "meaning": "照顾；照料",
    "example": "He takes care of his younger sister.",
    "translation": "他照顾他的妹妹。",
    "note": "相当于look after"
  },
  {
    "phrase": "be proud of",
    "meaning": "为……感到骄傲",
    "example": "We are proud of our team.",
    "translation": "我们为我们的团队感到骄傲。",
    "note": "of后接名词、代词或动名词"
  },
  {
    "phrase": "be famous for",
    "meaning": "因……而闻名",
    "example": "The city is famous for its beautiful beaches.",
    "translation": "这座城市以美丽的海滩而闻名。",
    "note": "for后接出名的原因"
  },
  {
    "phrase": "be different from",
    "meaning": "与……不同",
    "example": "My answer is different from yours.",
    "translation": "我的答案和你的不同。",
    "note": "注意from不能换成than（此结构中）"
  },
  {
    "phrase": "be full of",
    "meaning": "充满……",
    "example": "The room is full of people.",
    "translation": "房间里挤满了人。",
    "note": "full of表示充满"
  },
  {
    "phrase": "because of",
    "meaning": "因为；由于",
    "example": "The match was canceled because of the rain.",
    "translation": "比赛因为下雨取消了。",
    "note": "后接名词、代词或动名词"
  },
  {
    "phrase": "instead of",
    "meaning": "代替；而不是",
    "example": "She drank tea instead of coffee.",
    "translation": "她喝了茶而不是咖啡。",
    "note": "后接名词、代词或动名词"
  },
  {
    "phrase": "as soon as",
    "meaning": "一……就……",
    "example": "Call me as soon as you arrive.",
    "translation": "你一到就给我打电话。",
    "note": "引导时间状语从句；谈将来时主将从现"
  },
  {
    "phrase": "so that",
    "meaning": "以便；为了",
    "example": "Speak slowly so that everyone can understand.",
    "translation": "说慢一点，以便每个人都能听懂。",
    "note": "引导目的或结果状语从句"
  },
  {
    "phrase": "not only ... but also ...",
    "meaning": "不但……而且……",
    "example": "She can not only sing but also dance.",
    "translation": "她不但会唱歌，而且会跳舞。",
    "note": "连接并列成分；连接主语时注意就近原则"
  },
  {
    "phrase": "as well as",
    "meaning": "也；和；以及",
    "example": "He speaks French as well as English.",
    "translation": "他英语和法语都会说。",
    "note": "连接并列成分；谓语形式通常与前面的主语一致"
  },
  {
    "phrase": "in order to do sth.",
    "meaning": "为了做某事",
    "example": "She got up early in order to catch the train.",
    "translation": "她早起是为了赶火车。",
    "note": "表示目的，可放句首或句中"
  },
  {
    "phrase": "too ... to do sth.",
    "meaning": "太……而不能……",
    "example": "The box is too heavy to carry.",
    "translation": "这个箱子太重，搬不动。",
    "note": "too后接形容词或副词，to后接动词原形"
  },
  {
    "phrase": "enough to do sth.",
    "meaning": "足够……可以做某事",
    "example": "He is old enough to travel alone.",
    "translation": "他年龄足够大，可以独自旅行。",
    "note": "形容词/副词+enough；enough+n."
  },
  {
    "phrase": "the more ..., the more ...",
    "meaning": "越……，就越……",
    "example": "The more you read, the more you learn.",
    "translation": "你读得越多，学到的就越多。",
    "note": "比较级句型，前后分句形式对应"
  },
  {
    "phrase": "had better do sth.",
    "meaning": "最好做某事",
    "example": "You had better see a doctor.",
    "translation": "你最好去看医生。",
    "note": "had better后接动词原形"
  },
  {
    "phrase": "would rather do sth.",
    "meaning": "宁愿做某事",
    "example": "I would rather stay at home.",
    "translation": "我宁愿待在家里。",
    "note": "would rather后接动词原形"
  },
  {
    "phrase": "prefer doing A to doing B",
    "meaning": "比起做B更喜欢做A",
    "example": "I prefer walking to taking a bus.",
    "translation": "比起坐公交车，我更喜欢步行。",
    "note": "to是介词，后接动名词"
  },
  {
    "phrase": "be used to sth.",
    "meaning": "被用来做某事",
    "example": "This room is used to store books.",
    "translation": "这个房间被用来存放书籍。",
    "note": "be used to do是被动语态；与used to do（过去常常）区分"
  },
  {
    "phrase": "be worth doing",
    "meaning": "值得做",
    "example": "The book is worth reading.",
    "translation": "这本书值得一读。",
    "note": "worth后接动名词主动形式表示被动意义"
  },
  {
    "phrase": "There is no point in doing sth.",
    "meaning": "做某事没有意义",
    "example": "There is no point in arguing about it.",
    "translation": "争论这件事没有意义。",
    "note": "in是介词，后接动名词"
  }
];
