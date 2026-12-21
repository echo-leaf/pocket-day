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
    "phrase": "be used to sth./doing sth.",
    "meaning": "习惯于某事/做某事",
    "example": "She is used to getting up early.",
    "translation": "她习惯早起。",
    "note": "to是介词，后接名词或动名词；be used to do sth.才表示被用于做某事。"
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
,
  {
    "phrase": "be interested in doing sth.",
    "meaning": "对做某事感兴趣",
    "example": "She is interested in learning Japanese.",
    "translation": "她对学习日语感兴趣。",
    "note": "介词in后接名词或动名词，不能直接接动词原形。"
  },
  {
    "phrase": "be good at doing sth.",
    "meaning": "擅长做某事",
    "example": "He is good at solving problems.",
    "translation": "他擅长解决问题。",
    "note": "at是介词，后接名词、代词或动名词。"
  },
  {
    "phrase": "be afraid of doing sth.",
    "meaning": "害怕做某事",
    "example": "The child is afraid of speaking in public.",
    "translation": "这个孩子害怕在公众面前讲话。",
    "note": "of是介词，后接动名词；be afraid to do也常见。"
  },
  {
    "phrase": "be proud of sb./sth.",
    "meaning": "为某人或某事感到自豪",
    "example": "We are proud of our team.",
    "translation": "我们为自己的团队感到自豪。",
    "note": "of后接名词或代词；也可用be proud to do。"
  },
  {
    "phrase": "be responsible for sth./doing sth.",
    "meaning": "对某事负责",
    "example": "Everyone is responsible for protecting the environment.",
    "translation": "每个人都有责任保护环境。",
    "note": "for是介词，后接名词或动名词。"
  },
  {
    "phrase": "be satisfied with sth.",
    "meaning": "对某事感到满意",
    "example": "The teacher is satisfied with her progress.",
    "translation": "老师对她的进步感到满意。",
    "note": "with后接名词、代词或动名词。"
  },
  {
    "phrase": "be tired of doing sth.",
    "meaning": "厌倦做某事",
    "example": "I'm tired of doing the same exercise every day.",
    "translation": "我厌倦了每天做同样的练习。",
    "note": "of后接名词或动名词；be tired from表示因……而疲惫。"
  },
  {
    "phrase": "be worried about sth.",
    "meaning": "担心某事",
    "example": "His parents are worried about his health.",
    "translation": "他的父母担心他的健康。",
    "note": "about后接名词、代词或动名词。"
  },
  {
    "phrase": "be famous for sth.",
    "meaning": "因……而出名",
    "example": "The city is famous for its beautiful beaches.",
    "translation": "这座城市以美丽的海滩而闻名。",
    "note": "for说明出名的原因；be famous as表示作为……身份出名。"
  },
  {
    "phrase": "be different from",
    "meaning": "与……不同",
    "example": "This method is different from the one we used before.",
    "translation": "这种方法与我们以前使用的方法不同。",
    "note": "different后常接from；注意比较对象要对应。"
  },
  {
    "phrase": "be similar to",
    "meaning": "与……相似",
    "example": "Your answer is similar to mine.",
    "translation": "你的答案和我的相似。",
    "note": "similar后接to，不接with。"
  },
  {
    "phrase": "be known as",
    "meaning": "作为……而闻名",
    "example": "He is known as a great scientist.",
    "translation": "他作为一位伟大的科学家而闻名。",
    "note": "as后接身份、称号；be known for表示因……而闻名。"
  },
  {
    "phrase": "be made of",
    "meaning": "由……制成（看得出原材料）",
    "example": "The desk is made of wood.",
    "translation": "这张桌子是木头做的。",
    "note": "强调制作后仍能辨认原材料；be made from常用于看不出原材料。"
  },
  {
    "phrase": "be made from",
    "meaning": "由……制成（看不出原材料）",
    "example": "Paper is made from wood.",
    "translation": "纸是由木材制成的。",
    "note": "强调原材料经过加工后形态发生变化。"
  },
  {
    "phrase": "be filled with",
    "meaning": "充满……",
    "example": "The room was filled with laughter.",
    "translation": "房间里充满了笑声。",
    "note": "表示某处被某物填满；也可用be full of。"
  },
  {
    "phrase": "be covered with",
    "meaning": "被……覆盖",
    "example": "The ground was covered with snow.",
    "translation": "地面被雪覆盖着。",
    "note": "with后接覆盖物；注意与cover...with主动结构区分。"
  },
  {
    "phrase": "be supposed to do sth.",
    "meaning": "应该做某事；理应做某事",
    "example": "Students are supposed to arrive on time.",
    "translation": "学生应该准时到达。",
    "note": "表示规定、期望或通常情况；否定式表示不应该。"
  },
  {
    "phrase": "be likely to do sth.",
    "meaning": "很可能做某事",
    "example": "Prices are likely to rise again.",
    "translation": "价格很可能再次上涨。",
    "note": "likely可作表语；It is likely that...也是常见结构。"
  },
  {
    "phrase": "be willing to do sth.",
    "meaning": "愿意做某事",
    "example": "She is willing to help others.",
    "translation": "她愿意帮助别人。",
    "note": "willing后接不定式，表示主动愿意。"
  },
  {
    "phrase": "be about to do sth.",
    "meaning": "即将做某事",
    "example": "I was about to leave when the phone rang.",
    "translation": "我正要离开，这时电话响了。",
    "note": "常与when连用，表示即将发生时另一件事发生。"
  },
  {
    "phrase": "have difficulty (in) doing sth.",
    "meaning": "做某事有困难",
    "example": "He has difficulty (in) remembering names.",
    "translation": "他记名字有困难。",
    "note": "difficulty可数或不可数用法需结合语境；in可省略。"
  },
  {
    "phrase": "spend time (in) doing sth.",
    "meaning": "花时间做某事",
    "example": "She spends an hour reading every evening.",
    "translation": "她每天晚上花一小时阅读。",
    "note": "主语通常是人；spend time on sth.表示把时间花在某事上。"
  },
  {
    "phrase": "prevent sb. from doing sth.",
    "meaning": "阻止某人做某事",
    "example": "The heavy rain prevented us from going out.",
    "translation": "大雨使我们无法外出。",
    "note": "from在主动结构中通常保留；被动结构中也常保留。"
  },
  {
    "phrase": "provide sb. with sth.",
    "meaning": "向某人提供某物",
    "example": "The school provides students with free books.",
    "translation": "学校向学生提供免费书籍。",
    "note": "也可说provide sth. for sb.，注意语序。"
  },
  {
    "phrase": "prefer doing A to doing B",
    "meaning": "比起做B更喜欢做A",
    "example": "I prefer walking to taking a bus.",
    "translation": "比起坐公交车，我更喜欢步行。",
    "note": "to是介词，后接名词或动名词，不是不定式符号。"
  },
  {
    "phrase": "would rather do A than do B",
    "meaning": "宁愿做A也不做B",
    "example": "I would rather stay home than go out.",
    "translation": "我宁愿待在家里也不愿出门。",
    "note": "would rather后接动词原形；than前后形式保持平行。"
  },
  {
    "phrase": "not only...but also...",
    "meaning": "不但……而且……",
    "example": "She is not only clever but also hard-working.",
    "translation": "她不仅聪明而且勤奋。",
    "note": "连接并列成分；连接两个分句且not only位于句首时，前句常部分倒装。"
  },
  {
    "phrase": "either...or...",
    "meaning": "或者……或者……；不是……就是……",
    "example": "You can either call me or send me a message.",
    "translation": "你可以给我打电话，也可以给我发消息。",
    "note": "连接并列成分；谓语通常遵循就近一致原则。"
  },
  {
    "phrase": "neither...nor...",
    "meaning": "既不……也不……",
    "example": "Neither Tom nor his friends are at home.",
    "translation": "汤姆和他的朋友们都不在家。",
    "note": "连接并列主语时，谓语通常遵循就近一致原则。"
  },
  {
    "phrase": "as soon as",
    "meaning": "一……就……",
    "example": "I'll call you as soon as I arrive.",
    "translation": "我一到就给你打电话。",
    "note": "引导时间状语从句；主句表示将来时，从句常用一般现在时。"
  }
,
  {
    "phrase": "be used to do sth.",
    "meaning": "被用于做某事",
    "example": "This tool is used to cut glass.",
    "translation": "这个工具被用来切割玻璃。",
    "note": "这是use的被动语态：be used to do；不要与be used to doing（习惯于）混淆。"
  },
  {
    "phrase": "used to do sth.",
    "meaning": "过去常常做某事（现在不再如此）",
    "example": "I used to play football after school.",
    "translation": "我过去常常放学后踢足球。",
    "note": "used to后接动词原形；否定和疑问形式可用didn't use to/Did...use to。"
  },
  {
    "phrase": "get used to doing sth.",
    "meaning": "逐渐习惯做某事",
    "example": "He is getting used to living alone.",
    "translation": "他正在逐渐习惯独自生活。",
    "note": "to是介词，后接名词或动名词。"
  },
  {
    "phrase": "make it possible for sb. to do sth.",
    "meaning": "使某人做某事成为可能",
    "example": "The Internet makes it possible for us to learn anywhere.",
    "translation": "互联网使我们能够随时随地学习。",
    "note": "it是形式宾语，真正宾语是不定式短语。"
  },
  {
    "phrase": "spend money on sth.",
    "meaning": "在某事/某物上花钱",
    "example": "They spend a lot of money on books.",
    "translation": "他们在书籍上花了很多钱。",
    "note": "spend的主语通常是人；也可用spend money (in) doing sth.。"
  },
  {
    "phrase": "have no choice but to do sth.",
    "meaning": "除了做某事别无选择",
    "example": "We had no choice but to wait.",
    "translation": "我们别无选择，只能等待。",
    "note": "but后接不定式；前有do时不定式符号to可省略。"
  },
  {
    "phrase": "can't afford to do sth.",
    "meaning": "负担不起做某事；抽不出时间做某事",
    "example": "I can't afford to buy a new phone.",
    "translation": "我买不起一部新手机。",
    "note": "afford后常接to do，通常与can/could/be able to连用。"
  },
  {
    "phrase": "manage to do sth.",
    "meaning": "设法成功做成某事",
    "example": "She managed to finish the work on time.",
    "translation": "她设法按时完成了工作。",
    "note": "强调最终成功；try to do只表示努力尝试，不保证成功。"
  },
  {
    "phrase": "fail to do sth.",
    "meaning": "未能做某事",
    "example": "He failed to catch the last train.",
    "translation": "他没能赶上最后一班火车。",
    "note": "fail to do表示没有做到；fail in doing也可表示在某事上失败。"
  },
  {
    "phrase": "avoid doing sth.",
    "meaning": "避免做某事",
    "example": "Try to avoid making the same mistake.",
    "translation": "尽量避免犯同样的错误。",
    "note": "avoid后接名词或动名词，不接不定式。"
  },
  {
    "phrase": "consider doing sth.",
    "meaning": "考虑做某事",
    "example": "I'm considering changing my job.",
    "translation": "我正在考虑换工作。",
    "note": "consider后接动名词；consider sb./sth. (to be)表示认为。"
  },
  {
    "phrase": "suggest doing sth.",
    "meaning": "建议做某事",
    "example": "I suggest taking a short break.",
    "translation": "我建议休息一会儿。",
    "note": "suggest后接动名词或that从句；不能用suggest sb. to do。"
  },
  {
    "phrase": "be worth doing sth.",
    "meaning": "值得做某事",
    "example": "The question is worth discussing.",
    "translation": "这个问题值得讨论。",
    "note": "worth后常接动名词主动形式表示被动意义。"
  },
  {
    "phrase": "have trouble (in) doing sth.",
    "meaning": "做某事有困难",
    "example": "She had trouble finding the right address.",
    "translation": "她很难找到正确的地址。",
    "note": "trouble可替换为difficulty或problems；in可省略。"
  },
  {
    "phrase": "keep sb. from doing sth.",
    "meaning": "阻止某人做某事",
    "example": "The noise kept me from sleeping.",
    "translation": "噪音让我无法入睡。",
    "note": "from后接动名词；keep...from...表示阻止。"
  },
  {
    "phrase": "remind sb. to do sth.",
    "meaning": "提醒某人做某事",
    "example": "Please remind me to call the doctor.",
    "translation": "请提醒我给医生打电话。",
    "note": "remind sb. of sth.表示使某人想起某事。"
  },
  {
    "phrase": "remind sb. of sth.",
    "meaning": "使某人想起某事",
    "example": "The song reminds me of my childhood.",
    "translation": "这首歌使我想起童年。",
    "note": "of后接名词或动名词；与remind sb. to do区分。"
  },
  {
    "phrase": "warn sb. not to do sth.",
    "meaning": "警告某人不要做某事",
    "example": "The teacher warned us not to be late.",
    "translation": "老师警告我们不要迟到。",
    "note": "否定不定式not to do放在to之前。"
  },
  {
    "phrase": "allow sb. to do sth.",
    "meaning": "允许某人做某事",
    "example": "The school allows students to use the library after class.",
    "translation": "学校允许学生课后使用图书馆。",
    "note": "主动结构allow sb. to do；被动结构sb. be allowed to do。"
  },
  {
    "phrase": "encourage sb. to do sth.",
    "meaning": "鼓励某人做某事",
    "example": "My teacher encouraged me to speak English.",
    "translation": "老师鼓励我说英语。",
    "note": "encourage后接宾语再接不定式。"
  },
  {
    "phrase": "invite sb. to do sth.",
    "meaning": "邀请某人做某事",
    "example": "They invited us to join the discussion.",
    "translation": "他们邀请我们参加讨论。",
    "note": "invite sb. to a place/event；invite sb. to do sth.。"
  },
  {
    "phrase": "expect sb. to do sth.",
    "meaning": "期待/预计某人做某事",
    "example": "We expect everyone to arrive on time.",
    "translation": "我们希望每个人准时到达。",
    "note": "expect还可接that从句或不定式。"
  },
  {
    "phrase": "be likely to do sth.",
    "meaning": "可能做某事",
    "example": "The weather is likely to change.",
    "translation": "天气可能会变化。",
    "note": "主语通常是人或事物；It is likely that...也很常用。"
  },
  {
    "phrase": "It is no use doing sth.",
    "meaning": "做某事没有用",
    "example": "It is no use arguing about it now.",
    "translation": "现在争论这件事没有用。",
    "note": "常用结构It is no use/good doing sth.。"
  },
  {
    "phrase": "There is no need to do sth.",
    "meaning": "没有必要做某事",
    "example": "There is no need to hurry.",
    "translation": "没有必要着急。",
    "note": "need作名词；There is no need for sb. to do也可用。"
  }
,
  {
    "phrase": "be capable of doing sth.",
    "meaning": "有能力做某事",
    "example": "She is capable of solving the problem herself.",
    "translation": "她有能力独自解决这个问题。",
    "note": "of是介词，后接名词或动名词。"
  },
  {
    "phrase": "be committed to doing sth.",
    "meaning": "致力于做某事；承诺做某事",
    "example": "The team is committed to improving the service.",
    "translation": "团队致力于改善这项服务。",
    "note": "to是介词，后接名词或动名词。"
  },
  {
    "phrase": "be concerned about sth.",
    "meaning": "担心某事；关注某事",
    "example": "Many people are concerned about climate change.",
    "translation": "许多人关注气候变化。",
    "note": "concerned about强调担忧或关切；be concerned with可表示涉及。"
  },
  {
    "phrase": "be involved in doing sth.",
    "meaning": "参与做某事",
    "example": "She is involved in organizing the event.",
    "translation": "她参与了这次活动的组织工作。",
    "note": "in是介词，后接名词或动名词。"
  },
  {
    "phrase": "be opposed to doing sth.",
    "meaning": "反对做某事",
    "example": "They are opposed to building a factory here.",
    "translation": "他们反对在这里建工厂。",
    "note": "to是介词，后接名词或动名词。"
  },
  {
    "phrase": "be devoted to doing sth.",
    "meaning": "致力于做某事；献身于……",
    "example": "He is devoted to helping poor children.",
    "translation": "他致力于帮助贫困儿童。",
    "note": "to是介词，后接名词或动名词。"
  },
  {
    "phrase": "be equipped with sth.",
    "meaning": "配备有……",
    "example": "The classroom is equipped with a smart board.",
    "translation": "教室配备了一块智能白板。",
    "note": "with后接配备的设备或工具。"
  },
  {
    "phrase": "be faced with sth.",
    "meaning": "面临某事",
    "example": "We are faced with a difficult decision.",
    "translation": "我们面临一个艰难的决定。",
    "note": "常用于描述需要处理的困难或选择。"
  },
  {
    "phrase": "be exposed to sth.",
    "meaning": "接触到……；暴露于……",
    "example": "Children should not be exposed to harmful information.",
    "translation": "儿童不应接触有害信息。",
    "note": "to是介词，后接名词或动名词。"
  },
  {
    "phrase": "be based on sth.",
    "meaning": "以……为基础；根据……",
    "example": "The film is based on a true story.",
    "translation": "这部电影根据一个真实故事改编。",
    "note": "on后接依据、事实或材料。"
  },
  {
    "phrase": "be regarded as",
    "meaning": "被认为是；被视为",
    "example": "The book is regarded as a classic.",
    "translation": "这本书被视为经典。",
    "note": "as后接身份或性质判断。"
  },
  {
    "phrase": "be expected to do sth.",
    "meaning": "被期待/预计做某事",
    "example": "All students are expected to take part.",
    "translation": "所有学生都被期望参加。",
    "note": "是expect sb. to do的被动结构。"
  },
  {
    "phrase": "be required to do sth.",
    "meaning": "被要求做某事",
    "example": "Visitors are required to show their tickets.",
    "translation": "访客被要求出示门票。",
    "note": "require sb. to do的被动结构。"
  },
  {
    "phrase": "be permitted to do sth.",
    "meaning": "获准做某事",
    "example": "Passengers are permitted to carry one small bag.",
    "translation": "乘客获准携带一个小包。",
    "note": "permit sb. to do的被动结构。"
  },
  {
    "phrase": "be prevented from doing sth.",
    "meaning": "被阻止做某事",
    "example": "The match was prevented from continuing by heavy rain.",
    "translation": "大雨使比赛无法继续。",
    "note": "prevent...from...的被动形式，from通常保留。"
  }
,
{
  "phrase": "make a decision",
  "meaning": "作出决定",
  "example": "We need to make a decision before Friday.",
  "translation": "我们需要在星期五之前作出决定。",
  "note": "make + 名词构成固定搭配；decision前常用a。"
},
{
  "phrase": "make progress",
  "meaning": "取得进步",
  "example": "She has made great progress in English.",
  "translation": "她的英语取得了很大进步。",
  "note": "progress通常是不可数名词，不说make progresses。"
},
{
  "phrase": "do research",
  "meaning": "做研究；开展调查",
  "example": "The students are doing research on local history.",
  "translation": "学生们正在研究当地历史。",
  "note": "research通常不可数；do research on表示研究某个主题。"
},
{
  "phrase": "take part in sth.",
  "meaning": "参加某事",
  "example": "Many students took part in the science competition.",
  "translation": "许多学生参加了科学竞赛。",
  "note": "part后接介词in；强调参与活动。"
},
{
  "phrase": "be responsible for sth.",
  "meaning": "对某事负责",
  "example": "Each team member is responsible for one task.",
  "translation": "每位团队成员负责一项任务。",
  "note": "responsible后接介词for；responsibility是名词“责任”。"
},
{
  "phrase": "help sb. (to) do sth.",
  "meaning": "帮助某人做某事",
  "example": "My brother helped me (to) carry the boxes.",
  "translation": "我哥哥帮我搬这些箱子。",
  "note": "help后可接带to或不带to的不定式；被动语态中to通常保留。"
},
{
  "phrase": "have difficulty (in) doing sth.",
  "meaning": "做某事有困难",
  "example": "She has difficulty (in) remembering new words.",
  "translation": "她记新单词有困难。",
  "note": "difficulty通常用单数或不可数形式；in可以省略，后接doing。"
},
{
  "phrase": "be used to doing sth.",
  "meaning": "习惯于做某事",
  "example": "I am used to getting up early.",
  "translation": "我习惯早起。",
  "note": "这里to是介词，后接名词或动名词；区别于used to do（过去常常）。"
},
{
  "phrase": "look forward to doing sth.",
  "meaning": "期待做某事",
  "example": "We look forward to meeting you again.",
  "translation": "我们期待再次见到你。",
  "note": "to是介词，后接名词或动名词，不接动词原形。"
},
{
  "phrase": "spend time (in) doing sth.",
  "meaning": "花时间做某事",
  "example": "He spends an hour reading every evening.",
  "translation": "他每天晚上花一个小时阅读。",
  "note": "主语通常是人；spend time on sth.也可表示在某事上花时间。"
},
{
  "phrase": "make it possible for sb. to do sth.",
  "meaning": "使某人做某事成为可能",
  "example": "The Internet makes it possible for us to learn anywhere.",
  "translation": "互联网使我们能够在任何地方学习。",
  "note": "it是形式宾语，真正宾语是后面的不定式短语。"
},
{
  "phrase": "provide sb. with sth.",
  "meaning": "向某人提供某物",
  "example": "The school provides students with free lunch.",
  "translation": "学校为学生提供免费午餐。",
  "note": "也可说provide sth. for sb.；注意provide后面的宾语顺序。"
},
{
  "phrase": "prevent sb. from doing sth.",
  "meaning": "阻止某人做某事",
  "example": "The heavy rain prevented us from playing outside.",
  "translation": "大雨使我们无法在户外玩耍。",
  "note": "from通常保留；被动语态中也常用be prevented from doing。"
},
{
  "phrase": "be worth doing sth.",
  "meaning": "值得做某事",
  "example": "The book is worth reading twice.",
  "translation": "这本书值得读两遍。",
  "note": "worth后接动名词主动形式表达被动意义；不说be worth to do。"
},
{
  "phrase": "prefer doing A to doing B",
  "meaning": "比起做B更喜欢做A",
  "example": "I prefer walking to taking a bus.",
  "translation": "比起坐公交车，我更喜欢步行。",
  "note": "这里to是介词，前后形式保持平行。"
},
{
  "phrase": "remind sb. to do sth.",
  "meaning": "提醒某人做某事",
  "example": "Please remind me to call the teacher.",
  "translation": "请提醒我给老师打电话。",
  "note": "remind sb. of sth.表示使某人想起某事；remind sb. that...表示提醒某人……。"
},
{
  "phrase": "succeed in doing sth.",
  "meaning": "成功做成某事",
  "example": "She succeeded in passing the exam.",
  "translation": "她成功通过了考试。",
  "note": "succeed in后接名词或动名词；名词形式为success。"
}
];
