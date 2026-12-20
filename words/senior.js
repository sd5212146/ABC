// senior 词库数据
const seniorWords = [
  {
    "word": "abandon",
    "phonetic": "[əˈbændən]",
    "root": "abandon (抛弃舍弃放弃)",
    "meaning": "抛弃舍弃放弃",
    "example": "We abandon it."
  },
  {
    "word": "ability",
    "phonetic": "[əˈbɪlɪtɪ]",
    "root": "ability (能力才能)",
    "meaning": "能力才能",
    "example": "This is the ability."
  },
  {
    "word": "able",
    "phonetic": "[ˈeɪb(ə)l]",
    "root": "able (能够有能力的)",
    "meaning": "能够有能力的",
    "example": "I am able to swim."
  },
  {
    "word": "abnormal",
    "phonetic": "[æbˈnɔːm(ə)l]",
    "root": "abnormal (反常的变态的)",
    "meaning": "反常的变态的",
    "example": "It is very abnormal."
  },
  {
    "word": "aboard",
    "phonetic": "[əˈbɔːd]",
    "root": "aboard (上（船飞机火车汽车等）)",
    "meaning": "上（船飞机火车汽车等）",
    "example": "The book is aboard the table."
  },
  {
    "word": "abolish",
    "phonetic": "[əˈbɔlɪʃ]",
    "root": "abolish (废除废止)",
    "meaning": "废除废止",
    "example": "I abolish it."
  },
  {
    "word": "abortion",
    "phonetic": "[əˈbɔːʃ(ə)n]",
    "root": "abortion (人工流产堕胎)",
    "meaning": "人工流产堕胎",
    "example": "I abortion it."
  },
  {
    "word": "about",
    "phonetic": "[əˈbaʊt]",
    "root": "about (大约到处四处 prep.)",
    "meaning": "大约到处四处 prep. 关于在各处四处",
    "example": "The book is about animals."
  },
  {
    "word": "above",
    "phonetic": "[əˈbʌv]",
    "root": "above (在……上面 a. 上面的)",
    "meaning": "在……上面 a. 上面的 ad. 在……之上",
    "example": "The bird flies above the tree."
  },
  {
    "word": "abroad",
    "phonetic": "[əˈbrɔːd]",
    "root": "abroad (到（在）国外)",
    "meaning": "到（在）国外",
    "example": "She spoke abroad."
  },
  {
    "word": "abrupt",
    "phonetic": "[əˈbrʌpt]",
    "root": "abrupt (突然的意外的粗鲁)",
    "meaning": "突然的意外的粗鲁",
    "example": "It is very abrupt."
  },
  {
    "word": "absence",
    "phonetic": "[ˈæbsəns]",
    "root": "absence (不在缺席)",
    "meaning": "不在缺席",
    "example": "I can see the absence."
  },
  {
    "word": "absent",
    "phonetic": "[ˈæbsənt]",
    "root": "absent (缺席 不在)",
    "meaning": "缺席 不在",
    "example": "He was absent yesterday."
  },
  {
    "word": "absolute",
    "phonetic": "[ˈæbsəluːt]",
    "root": "absolute (完全全部绝对的)",
    "meaning": "完全全部绝对的",
    "example": "It is absolute."
  },
  {
    "word": "absorb",
    "phonetic": "[əbˈsɔːb]",
    "root": "absorb (吸收使全神贯注)",
    "meaning": "吸收使全神贯注",
    "example": "We absorb it."
  },
  {
    "word": "abstract",
    "phonetic": "[ˈæbstrækt]",
    "root": "abstract (/ n. 抽象的（作品）)",
    "meaning": "/ n. 抽象的（作品）",
    "example": "It looks abstract."
  },
  {
    "word": "absurd",
    "phonetic": "[əbˈsɜːd]",
    "root": "absurd (荒谬的怪诞不经的)",
    "meaning": "荒谬的怪诞不经的",
    "example": "This is very absurd."
  },
  {
    "word": "abundant",
    "phonetic": "[əˈbʌndənt]",
    "root": "abundant (大量 丰盛的 充裕的)",
    "meaning": "大量,丰盛的,充裕的",
    "example": "This is very abundant."
  },
  {
    "word": "abuse",
    "phonetic": "[əˈbjuːz]",
    "root": "abuse (（酗酒）滥用 虐待 恶语)",
    "meaning": "（酗酒）滥用,虐待,恶语",
    "example": "You can abuse it."
  },
  {
    "word": "academic",
    "phonetic": "[ækəˈdemɪk]",
    "root": "academic (/ n. 学术的教学的)",
    "meaning": "/ n. 学术的教学的",
    "example": "It is academic."
  },
  {
    "word": "academy",
    "phonetic": "[əˈkædəmɪ]",
    "root": "academy (专科学院 （美）私立学校)",
    "meaning": "专科学院,（美）私立学校",
    "example": "Look at the academy."
  },
  {
    "word": "accelerate",
    "phonetic": "[əkˈseləreɪt]",
    "root": "accelerate (（使）加速加快)",
    "meaning": "（使）加速加快",
    "example": "We accelerate it."
  },
  {
    "word": "accent",
    "phonetic": "[ˈæksənt]",
    "root": "accent (口音音调)",
    "meaning": "口音音调",
    "example": "This is the accent."
  },
  {
    "word": "accept",
    "phonetic": "[əkˈsept]",
    "root": "accept (接受)",
    "meaning": "接受",
    "example": "I accept it."
  },
  {
    "word": "access",
    "phonetic": "[ˈækses]",
    "root": "access (/ v. 通道入径存取（)",
    "meaning": "/ v. 通道入径存取（计算机文件）",
    "example": "Look at the access."
  },
  {
    "word": "accessible",
    "phonetic": "[əkˈsesɪb(ə)l]",
    "root": "access(/ v. 通道入径存取（) + -ible(可...的)",
    "meaning": "可到达的可接受的易相处的）",
    "example": "It looks accessible."
  },
  {
    "word": "accident",
    "phonetic": "[ˈæksɪdənt]",
    "root": "accident (事故意外的事)",
    "meaning": "事故意外的事",
    "example": "I like the accident."
  },
  {
    "word": "accommodation",
    "phonetic": "[əkɔməˈdeɪʃ(ə)n]",
    "root": "accommodation (住宿膳宿)",
    "meaning": "住宿膳宿",
    "example": "This is the accommodation."
  },
  {
    "word": "accompany",
    "phonetic": "[əˈkʌmpənɪ]",
    "root": "accompany (陪同陪伴与…同时发生)",
    "meaning": "陪同陪伴与…同时发生",
    "example": "Please accompany it."
  },
  {
    "word": "accomplish",
    "phonetic": "[əˈkʌmplɪʃ]",
    "root": "accomplish (完成)",
    "meaning": "完成",
    "example": "Please accomplish it."
  },
  {
    "word": "according to",
    "phonetic": "[əˈkɔːdɪŋ tʊ]",
    "root": "according to (按照根据)",
    "meaning": "按照根据",
    "example": "She spoke according to."
  },
  {
    "word": "account",
    "phonetic": "[əˈkaʊnt]",
    "root": "account (账目 描述)",
    "meaning": "账目;描述",
    "example": "I can see the account."
  },
  {
    "word": "accountant",
    "phonetic": "[əˈkaʊnt(ə)nt]",
    "root": "account(账目 描述) + -ant(...的/人/物)",
    "meaning": "会计会计师",
    "example": "This is the accountant."
  },
  {
    "word": "accumulate",
    "phonetic": "[əˈkjuːmjʊleɪt]",
    "root": "accumulate (积累积聚)",
    "meaning": "积累积聚",
    "example": "You can accumulate it."
  },
  {
    "word": "accuracy",
    "phonetic": "[ˈækjʊrəsɪ]",
    "root": "accuracy (准确精确)",
    "meaning": "准确精确",
    "example": "I can see the accuracy."
  },
  {
    "word": "accuse",
    "phonetic": "[əˈkjuːz]",
    "root": "accuse (正确无误的 精确的)",
    "meaning": "正确无误的,精确的",
    "example": "You can accuse it."
  },
  {
    "word": "accustomed",
    "phonetic": "[əˈkʌstəmd]",
    "root": "accustomed (习惯于 惯常的)",
    "meaning": "习惯于,惯常的",
    "example": "It looks accustomed."
  },
  {
    "word": "ache",
    "phonetic": "[eɪk]",
    "root": "ache (& n. 痛疼痛)",
    "meaning": "& n. 痛疼痛",
    "example": "Please ache it."
  },
  {
    "word": "achieve",
    "phonetic": "[əˈtʃiːv]",
    "root": "achieve (达到取得)",
    "meaning": "达到取得",
    "example": "We achieve it."
  },
  {
    "word": "achievement",
    "phonetic": "[əˈtʃiːvmənt]",
    "root": "achieve(达到取得) + -ment(名词（行为/结果）)",
    "meaning": "成就,成绩,功绩",
    "example": "I like the achievement."
  },
  {
    "word": "acid",
    "phonetic": "[ˈæsɪd]",
    "root": "acid (酸的)",
    "meaning": "酸的",
    "example": "This is very acid."
  },
  {
    "word": "acknowledge",
    "phonetic": "[əkˈnɔlɪdʒ]",
    "root": "acknowledge (承认)",
    "meaning": "承认",
    "example": "I acknowledge it."
  },
  {
    "word": "acquaintance",
    "phonetic": "[əˈkweɪntəns]",
    "root": "acquaint(使认识 使了解) + -ance(名词（性质/状态）)",
    "meaning": "熟人（与某人）认识",
    "example": "I like the acquaintance."
  },
  {
    "word": "acquire",
    "phonetic": "[əˈkwaɪə(r)]",
    "root": "acquire (获得得到)",
    "meaning": "获得得到",
    "example": "You can acquire it."
  },
  {
    "word": "acquisition",
    "phonetic": "[ækwɪˈzɪʃ(ə)n]",
    "root": "acquisition (获得得到)",
    "meaning": "获得得到",
    "example": "I can see the acquisition."
  },
  {
    "word": "acre",
    "phonetic": "[ˈeɪkə(r)]",
    "root": "acre (英亩)",
    "meaning": "英亩",
    "example": "I can see the acre."
  },
  {
    "word": "across",
    "phonetic": "[əˈkrɔs]",
    "root": "across (横过穿过)",
    "meaning": "横过穿过",
    "example": "We walked across the street."
  },
  {
    "word": "act",
    "phonetic": "[ækt]",
    "root": "act (法令条例 v. （戏）表)",
    "meaning": "法令条例 v. （戏）表演扮演（角色）演出（戏）行动做事",
    "example": "This is the act."
  },
  {
    "word": "action",
    "phonetic": "[ˈækʃ(ə)n]",
    "root": "action (行动)",
    "meaning": "行动",
    "example": "This is the action."
  },
  {
    "word": "active",
    "phonetic": "[ˈæktɪv]",
    "root": "act(法令条例 v. （戏）表) + -ive(有...性质的)",
    "meaning": "积极的主动的",
    "example": "It looks active."
  },
  {
    "word": "activity",
    "phonetic": "[ækˈtɪvɪtɪ]",
    "root": "activity (活动)",
    "meaning": "活动",
    "example": "I like the activity."
  },
  {
    "word": "actor",
    "phonetic": "[ˈæktə(r)]",
    "root": "act(表演) + -or(人)",
    "meaning": "男演员",
    "example": "The actor is on TV."
  },
  {
    "word": "actress",
    "phonetic": "[ˈæktrɪs]",
    "root": "act(表演) + -ress(女性)",
    "meaning": "女演员",
    "example": "The actress is beautiful."
  },
  {
    "word": "actual",
    "phonetic": "[ˈæktʃʊəl]",
    "root": "actual (实际的 现实的)",
    "meaning": "实际的 现实的",
    "example": "It looks actual."
  },
  {
    "word": "adapt",
    "phonetic": "[əˈdæpt]",
    "root": "adapt (使适应适合改编)",
    "meaning": "使适应适合改编",
    "example": "You can adapt it."
  },
  {
    "word": "adaptation",
    "phonetic": "[ədæpˈteɪʃ(ə)n]",
    "root": "adapt(使适应适合改编) + -ation(名词后缀（行为/状态）)",
    "meaning": "适应改编本",
    "example": "I like the adaptation."
  },
  {
    "word": "add",
    "phonetic": "[æd]",
    "root": "add (添加增加)",
    "meaning": "添加增加",
    "example": "We add it."
  },
  {
    "word": "addicted",
    "phonetic": "[əˈdɪktɪd]",
    "root": "addicted (上瘾成瘾入迷)",
    "meaning": "上瘾成瘾入迷",
    "example": "It is very addicted."
  },
  {
    "word": "addition",
    "phonetic": "[əˈdɪʃ(ə)n]",
    "root": "add(添加增加) + -ition(名词后缀（行为/状态）)",
    "meaning": "增加;（算数用语）加",
    "example": "Look at the addition."
  },
  {
    "word": "address",
    "phonetic": "[əˈdres]",
    "root": "address (地址)",
    "meaning": "地址",
    "example": "What is your address?"
  },
  {
    "word": "adequate",
    "phonetic": "[ˈædɪkwət]",
    "root": "adequate (合适的合乎需要的)",
    "meaning": "合适的合乎需要的",
    "example": "It is very adequate."
  },
  {
    "word": "adjust",
    "phonetic": "[əˈdʒʌst]",
    "root": "adjust (调整 调节 适应 习惯)",
    "meaning": "调整,调节,适应,习惯",
    "example": "Please adjust it."
  },
  {
    "word": "adjustment",
    "phonetic": "[əˈdʒʌstmənt]",
    "root": "adjust(调整 调节 适应 习惯) + -ment(名词（行为/结果）)",
    "meaning": "调整适应",
    "example": "I can see the adjustment."
  },
  {
    "word": "administration",
    "phonetic": "[ədmɪnɪˈstreɪʃ(ə)n]",
    "root": "administration (管理 行政部门)",
    "meaning": "管理,行政部门",
    "example": "This is the administration."
  },
  {
    "word": "admirable",
    "phonetic": "[ˈædmərəb(ə)l]",
    "root": "admirable (值得赞赏的 可钦佩的)",
    "meaning": "值得赞赏的,可钦佩的",
    "example": "This is very admirable."
  },
  {
    "word": "admire",
    "phonetic": "[ədˈmaɪə(r)]",
    "root": "admire (钦佩羡慕)",
    "meaning": "钦佩羡慕",
    "example": "You can admire it."
  },
  {
    "word": "admission",
    "phonetic": "[ədˈmɪʃ(ə)n]",
    "root": "admission (准入 接纳)",
    "meaning": "准入, 接纳",
    "example": "I can see the admission."
  },
  {
    "word": "admit",
    "phonetic": "[ədˈmɪt]",
    "root": "admit (承认准许（入场入学入会）)",
    "meaning": "承认准许（入场入学入会）",
    "example": "We admit it."
  },
  {
    "word": "adolescence",
    "phonetic": "[ædəʊ'lesns]",
    "root": "adolescence (青春青春期)",
    "meaning": "青春青春期",
    "example": "Look at the adolescence."
  },
  {
    "word": "adolescent",
    "phonetic": "[ædəˈlesənt]",
    "root": "adolescent (青少年)",
    "meaning": "青少年",
    "example": "This is the adolescent."
  },
  {
    "word": "adopt",
    "phonetic": "[əˈdɔpt]",
    "root": "adopt (收养领养)",
    "meaning": "收养领养",
    "example": "I adopt it."
  },
  {
    "word": "adore",
    "phonetic": "[əˈdɔː(r)]",
    "root": "adore (（不用于进行时）热爱爱慕)",
    "meaning": "（不用于进行时）热爱爱慕某人",
    "example": "Please adore it."
  },
  {
    "word": "adult",
    "phonetic": "[ˈædʌlt]",
    "root": "adult (成年人)",
    "meaning": "成年人",
    "example": "This is the adult."
  },
  {
    "word": "advance",
    "phonetic": "[ədˈvɑːns; (US) ədˈvæns]",
    "root": "advance (推进促进前进)",
    "meaning": "推进促进前进",
    "example": "You can advance it."
  },
  {
    "word": "advantage",
    "phonetic": "[ədˈvɑːntɪdʒ]",
    "root": "advantage (优点 好处)",
    "meaning": "优点 好处",
    "example": "I like the advantage."
  },
  {
    "word": "adventure",
    "phonetic": "[ədˈventʃə(r)]",
    "root": "adventure (冒险 奇遇)",
    "meaning": "冒险 奇遇",
    "example": "Look at the adventure."
  },
  {
    "word": "advertise",
    "phonetic": "[ˈædvətaɪz]",
    "root": "advertise (为……做广告)",
    "meaning": "为……做广告",
    "example": "Please advertise it."
  },
  {
    "word": "advertisement",
    "phonetic": "[ədˈvɜːtɪsmənt]",
    "root": "advertise(为……做广告) + -ment(名词（行为/结果）)",
    "meaning": "广告",
    "example": "I can see the advertisement."
  },
  {
    "word": "advice",
    "phonetic": "[ədˈvaɪs]",
    "root": "advice (忠告劝告建议)",
    "meaning": "忠告劝告建议",
    "example": "Look at the advice."
  },
  {
    "word": "advise",
    "phonetic": "[ədˈvaɪz]",
    "root": "advise (忠告劝告建议)",
    "meaning": "忠告劝告建议",
    "example": "I advise it."
  },
  {
    "word": "advocate",
    "phonetic": "[ˈædvəkət]",
    "root": "advocate (拥护支持提倡)",
    "meaning": "拥护支持提倡",
    "example": "Please advocate it."
  },
  {
    "word": "aeroplane",
    "phonetic": "[`erə,pleɪn]",
    "root": "aeroplane ((英)飞机)",
    "meaning": "(英)飞机",
    "example": "I like the aeroplane."
  },
  {
    "word": "affair",
    "phonetic": "[əˈfeə(r)]",
    "root": "affair (事事情)",
    "meaning": "事事情",
    "example": "I can see the affair."
  },
  {
    "word": "affect",
    "phonetic": "[əˈfekt]",
    "root": "affect (影响)",
    "meaning": "影响",
    "example": "We affect it."
  },
  {
    "word": "affection",
    "phonetic": "[əˈfekʃ(ə)n]",
    "root": "affection (喜爱钟爱)",
    "meaning": "喜爱钟爱",
    "example": "I like the affection."
  },
  {
    "word": "afford",
    "phonetic": "[əˈfɔːd]",
    "root": "afford (负担得起（……的费用）抽)",
    "meaning": "负担得起（……的费用）抽得出（时间）提供",
    "example": "I afford it."
  },
  {
    "word": "afraid",
    "phonetic": "[əˈfreɪd]",
    "root": "afraid (害怕的担心)",
    "meaning": "害怕的担心",
    "example": "I am afraid of dogs."
  },
  {
    "word": "african",
    "phonetic": "[ˈæfrɪkən]",
    "root": "african (非洲的非洲人的 n. 非)",
    "meaning": "非洲的非洲人的 n. 非洲人",
    "example": "It is very african."
  },
  {
    "word": "afte",
    "phonetic": "[ˈɑːftə(r)]",
    "root": "afte (在后后来prep. 在…)",
    "meaning": "ad. 在后后来prep. 在…之后在 后面 conj. 在…以后",
    "example": "They worked afte."
  },
  {
    "word": "afternoon",
    "phonetic": "[ɑːftəˈnuːn]",
    "root": "afternoon (下午午后)",
    "meaning": "下午午后",
    "example": "Look at the afternoon."
  },
  {
    "word": "again",
    "phonetic": "[əˈɡeɪn]",
    "root": "again (再一次再又)",
    "meaning": "再一次再又",
    "example": "Please say it again."
  },
  {
    "word": "against",
    "phonetic": "[əˈɡeɪnst]",
    "root": "against (对着反对)",
    "meaning": "对着反对",
    "example": "They leaned against the wall."
  },
  {
    "word": "age",
    "phonetic": "[eɪdʒ]",
    "root": "age (年龄时代)",
    "meaning": "年龄时代",
    "example": "I like the age."
  },
  {
    "word": "agency",
    "phonetic": "[ˈeɪdʒənsɪ]",
    "root": "agency (代理机构)",
    "meaning": "代理机构",
    "example": "I can see the agency."
  },
  {
    "word": "agenda",
    "phonetic": "[əˈdʒendə]",
    "root": "agenda (（会议）议程表议事日程)",
    "meaning": "（会议）议程表议事日程",
    "example": "Look at the agenda."
  },
  {
    "word": "agent",
    "phonetic": "[ˈeɪdʒənt]",
    "root": "agent (代理人经济人)",
    "meaning": "代理人经济人",
    "example": "I can see the agent."
  },
  {
    "word": "aggression",
    "phonetic": "[ˈəɡreʃ(ə)n]",
    "root": "aggression (侵略)",
    "meaning": "侵略",
    "example": "Look at the aggression."
  },
  {
    "word": "aggressive",
    "phonetic": "[ˈəɡresɪv]",
    "root": "aggressive (侵略的咄咄逼人)",
    "meaning": "侵略的咄咄逼人",
    "example": "It is very aggressive."
  },
  {
    "word": "ago",
    "phonetic": "[əˈɡəʊ]",
    "root": "ago (以前)",
    "meaning": "以前",
    "example": "I met her two years ago."
  },
  {
    "word": "agree",
    "phonetic": "[əˈɡriː]",
    "root": "agree (同意应允)",
    "meaning": "同意应允",
    "example": "I agree with you."
  },
  {
    "word": "agreement",
    "phonetic": "[əˈɡriːmənt]",
    "root": "agree(同意 赞成) + -ment(名词（行为/结果）)",
    "meaning": "同意一致协定协议",
    "example": "This is the agreement."
  },
  {
    "word": "agricultural",
    "phonetic": "[æɡrɪˈkʌltʃər(ə)l]",
    "root": "agricultural (农业的)",
    "meaning": "农业的",
    "example": "It is agricultural."
  },
  {
    "word": "agriculture",
    "phonetic": "[ˈæɡrɪkʌltʃə(r)]",
    "root": "agriculture (农业农学)",
    "meaning": "农业农学",
    "example": "I can see the agriculture."
  },
  {
    "word": "ahead",
    "phonetic": "[əˈhed]",
    "root": "ahead (在前向前)",
    "meaning": "在前向前",
    "example": "She spoke ahead."
  },
  {
    "word": "aid",
    "phonetic": "[eɪd]",
    "root": "aid (援助救护辅助器具)",
    "meaning": "援助救护辅助器具",
    "example": "Look at the aid."
  },
  {
    "word": "aids",
    "phonetic": "[eɪdz]",
    "root": "aids (艾滋病)",
    "meaning": "艾滋病",
    "example": "I like the aids."
  },
  {
    "word": "aim",
    "phonetic": "[eɪm]",
    "root": "aim (目的目标 v. 计划打算)",
    "meaning": "目的目标 v. 计划打算瞄准针对",
    "example": "I can see the aim."
  },
  {
    "word": "air",
    "phonetic": "[eə(r)]",
    "root": "air (空气大气)",
    "meaning": "空气大气",
    "example": "This is the air."
  },
  {
    "word": "aircraft",
    "phonetic": "[ˈeəkrɑːft]",
    "root": "aircraft (飞机 (单复数同))",
    "meaning": "飞机 (单复数同)",
    "example": "This is the aircraft."
  },
  {
    "word": "airmail",
    "phonetic": "[ˈeəmeɪl]",
    "root": "airmail (航空邮件)",
    "meaning": "航空邮件",
    "example": "I can see the airmail."
  },
  {
    "word": "airplane",
    "phonetic": "[ˈeəpleɪn]",
    "root": "airplane (（美）飞机)",
    "meaning": "（美）飞机",
    "example": "This is the airplane."
  },
  {
    "word": "airport",
    "phonetic": "[ˈeəpɔːt]",
    "root": "airport (航空站飞机场)",
    "meaning": "航空站飞机场",
    "example": "I like the airport."
  },
  {
    "word": "airspace",
    "phonetic": "[ˈeəspeɪs]",
    "root": "airspace (领空 （某国的）空域)",
    "meaning": "领空,（某国的）空域",
    "example": "Look at the airspace."
  },
  {
    "word": "alarm",
    "phonetic": "[əˈlɑːm]",
    "root": "alarm (警报)",
    "meaning": "警报",
    "example": "I can see the alarm."
  },
  {
    "word": "album",
    "phonetic": "[ˈælbəm]",
    "root": "album (相册影集集邮簿)",
    "meaning": "相册影集集邮簿",
    "example": "I like the album."
  },
  {
    "word": "alcohol",
    "phonetic": "[ˈælkəhɔl]",
    "root": "alcohol (含酒精饮料酒)",
    "meaning": "含酒精饮料酒",
    "example": "This is the alcohol."
  },
  {
    "word": "alcoholic",
    "phonetic": "[ælkəˈhɔlɪk]",
    "root": "alcohol(含酒精饮料酒) + -ic(...的)",
    "meaning": "/ n. 含酒精的酒鬼",
    "example": "It is very alcoholic."
  },
  {
    "word": "algebra",
    "phonetic": "[ˈældʒɪbrə]",
    "root": "algebra (代数)",
    "meaning": "代数",
    "example": "Look at the algebra."
  },
  {
    "word": "alike",
    "phonetic": "[əˈlaɪk]",
    "root": "alike (很相似地同样地)",
    "meaning": "很相似地同样地",
    "example": "The twins look alike."
  },
  {
    "word": "alive",
    "phonetic": "[əˈlaɪv]",
    "root": "alive (活着的存在的)",
    "meaning": "活着的存在的",
    "example": "The fish is still alive."
  },
  {
    "word": "all",
    "phonetic": "[ɔːl]",
    "root": "all (全部地 a. 全（部） )",
    "meaning": "全部地 a. 全（部）;所有的;总;整 pron.全部;全体人员",
    "example": "She spoke all."
  },
  {
    "word": "allergic",
    "phonetic": "[əˈlɜːdʒɪk]",
    "root": "allergic (过敏的厌恶)",
    "meaning": "过敏的厌恶",
    "example": "It is allergic."
  },
  {
    "word": "alley",
    "phonetic": "[ˈælɪ]",
    "root": "alley (小巷胡同)",
    "meaning": "小巷胡同",
    "example": "I can see the alley."
  },
  {
    "word": "allocate",
    "phonetic": "[ˈæləkeɪt]",
    "root": "allocate (拨给 划归 分配…给)",
    "meaning": "拨给,划归,分配…给",
    "example": "We allocate it."
  },
  {
    "word": "allow",
    "phonetic": "[əˈlaʊ]",
    "root": "allow (允许准许)",
    "meaning": "允许准许",
    "example": "We allow it."
  },
  {
    "word": "allowance",
    "phonetic": "[əˈlaʊəns]",
    "root": "allow(允许准许) + -ance(名词（性质/状态）)",
    "meaning": "津贴补助",
    "example": "Look at the allowance."
  },
  {
    "word": "almost",
    "phonetic": "[ˈɔːlməʊst]",
    "root": "almost (几乎差不多)",
    "meaning": "几乎差不多",
    "example": "I almost missed the bus."
  },
  {
    "word": "alone",
    "phonetic": "[əˈləʊn]",
    "root": "alone (单独的孤独的)",
    "meaning": "单独的孤独的",
    "example": "I live alone."
  },
  {
    "word": "along",
    "phonetic": "[əˈlɔŋ; (US) əˈlɔŋ]",
    "root": "along (向前和…一起一同 pre)",
    "meaning": "向前和…一起一同 prep. 沿着顺着",
    "example": "We walked along the river."
  },
  {
    "word": "alongside",
    "phonetic": "[əlɔŋˈsaɪd; (US) əlɔːŋˈsaɪd]",
    "root": "alongside (在…旁边 与…同时)",
    "meaning": "在…旁边,与…同时",
    "example": "He did it alongside."
  },
  {
    "word": "aloud",
    "phonetic": "[əˈlaʊd]",
    "root": "aloud (大声地)",
    "meaning": "大声地",
    "example": "He ran aloud."
  },
  {
    "word": "alphabet",
    "phonetic": "[ˈælfəbet]",
    "root": "alphabet (字母表字母)",
    "meaning": "字母表字母",
    "example": "I like the alphabet."
  },
  {
    "word": "already",
    "phonetic": "[ɔːlˈredɪ]",
    "root": "already (已经)",
    "meaning": "已经",
    "example": "He has already left."
  },
  {
    "word": "also",
    "phonetic": "[ˈɔːlsəʊ]",
    "root": "also (也)",
    "meaning": "也",
    "example": "I also like music."
  },
  {
    "word": "alternative",
    "phonetic": "[ɔːlˈtɜːnətɪv]",
    "root": "alternative (可供替代 非传统的)",
    "meaning": "可供替代,非传统的",
    "example": "This is very alternative."
  },
  {
    "word": "although",
    "phonetic": "[ɔːlˈðəʊ]",
    "root": "although (虽然尽管)",
    "meaning": "虽然尽管",
    "example": "Although it rained, we played."
  },
  {
    "word": "altitude",
    "phonetic": "[ˈæltɪtjuːd; (US) ælˈtɪtuːd]",
    "root": "altitude (海拔高度)",
    "meaning": "海拔高度",
    "example": "This is the altitude."
  },
  {
    "word": "altogether",
    "phonetic": "[ɔːltəˈɡeðə(r)]",
    "root": "altogether (总共)",
    "meaning": "总共",
    "example": "She spoke altogether."
  },
  {
    "word": "aluminium",
    "phonetic": "[æljʊˈmɪnɪəm]",
    "root": "aluminium (（化）铝)",
    "meaning": "（化）铝",
    "example": "I can see the aluminium."
  },
  {
    "word": "always",
    "phonetic": "[ˈɔːlweɪz]",
    "root": "always (总是一直永远)",
    "meaning": "总是一直永远",
    "example": "He always gets up early."
  },
  {
    "word": "amateur",
    "phonetic": "[ˈæmətə(r)]",
    "root": "amateur (业余爱好的)",
    "meaning": "业余爱好的",
    "example": "It is amateur."
  },
  {
    "word": "amaze",
    "phonetic": "[əˈmeɪz]",
    "root": "amaze (惊奇惊叹震惊)",
    "meaning": "惊奇惊叹震惊",
    "example": "I amaze it."
  },
  {
    "word": "amazing",
    "phonetic": "[əˈmeɪzɪŋ]",
    "root": "amazing (惊奇 惊叹的 震惊的)",
    "meaning": "惊奇,惊叹的;震惊的",
    "example": "This is very amazing."
  },
  {
    "word": "ambiguous",
    "phonetic": "[æmˈbɪɡjʊəs]",
    "root": "ambiguous (模棱两可的)",
    "meaning": "模棱两可的",
    "example": "It is very ambiguous."
  },
  {
    "word": "ambition",
    "phonetic": "[æmˈbɪʃ(ə)n]",
    "root": "ambition (目标 野心 雄心 抱负)",
    "meaning": "目标,野心,雄心,抱负",
    "example": "I like the ambition."
  },
  {
    "word": "ambulance",
    "phonetic": "[ˈæmbjʊləns]",
    "root": "ambulance (救护车)",
    "meaning": "救护车",
    "example": "Look at the ambulance."
  },
  {
    "word": "american",
    "phonetic": "[əˈmerɪkən]",
    "root": "american (美国的美国人的n. 美国)",
    "meaning": "美国的美国人的n. 美国人",
    "example": "It is very american."
  },
  {
    "word": "among",
    "phonetic": "[əˈmʌŋ]",
    "root": "among (在…中间在（三个以上）之)",
    "meaning": "在…中间在（三个以上）之间",
    "example": "She sat among the flowers."
  },
  {
    "word": "amount",
    "phonetic": "[əˈmaʊnt]",
    "root": "amount (/ v. 金额数量总计)",
    "meaning": "/ v. 金额数量总计",
    "example": "Look at the amount."
  },
  {
    "word": "ample",
    "phonetic": "[ˈæmp(ə)l]",
    "root": "ample (足够的丰裕的)",
    "meaning": "足够的丰裕的",
    "example": "This is very ample."
  },
  {
    "word": "amuse",
    "phonetic": "[əˈmjuːz]",
    "root": "amuse (（使人）快乐逗乐)",
    "meaning": "（使人）快乐逗乐",
    "example": "Please amuse it."
  },
  {
    "word": "amusement",
    "phonetic": "[əˈmjuːzmənt]",
    "root": "amuse(（使人）快乐逗乐) + -ment(名词（行为/结果）)",
    "meaning": "娱乐",
    "example": "I can see the amusement."
  },
  {
    "word": "analysis",
    "phonetic": "[əˈnæləsɪs]",
    "root": "analysis (分析分析结果)",
    "meaning": "分析分析结果",
    "example": "Look at the analysis."
  },
  {
    "word": "ancestor",
    "phonetic": "[ˈænsəstə(r)]",
    "root": "ancestor (祖宗 祖先)",
    "meaning": "祖宗 祖先",
    "example": "I like the ancestor."
  },
  {
    "word": "ancient",
    "phonetic": "[ˈeɪnʃənt]",
    "root": "ancient (古代的古老的)",
    "meaning": "古代的古老的",
    "example": "It is very ancient."
  },
  {
    "word": "and",
    "phonetic": "[ənd, ænd]",
    "root": "and (和又而)",
    "meaning": "和又而",
    "example": "I like apples and bananas."
  },
  {
    "word": "anecdote",
    "phonetic": "[ˈænɪkdəʊt]",
    "root": "anecdote (逸事趣闻)",
    "meaning": "逸事趣闻",
    "example": "I like the anecdote."
  },
  {
    "word": "anger",
    "phonetic": "[ˈæŋɡə(r)]",
    "root": "anger (怒愤怒)",
    "meaning": "怒愤怒",
    "example": "I like the anger."
  },
  {
    "word": "angle",
    "phonetic": "[ˈæŋɡ(ə)l]",
    "root": "angle (角度)",
    "meaning": "角度",
    "example": "I like the angle."
  },
  {
    "word": "angry",
    "phonetic": "[ˈænɡrɪ]",
    "root": "angry (生气的愤怒的)",
    "meaning": "生气的愤怒的",
    "example": "This is very angry."
  },
  {
    "word": "animal",
    "phonetic": "[ˈænɪm(ə)l]",
    "root": "词根 anim(生命/心)",
    "meaning": "动物",
    "example": "Look at the animal."
  },
  {
    "word": "ankle",
    "phonetic": "[ˈæŋk(ə)l]",
    "root": "ankle (踝踝关节)",
    "meaning": "踝踝关节",
    "example": "I like the ankle."
  },
  {
    "word": "anniversary",
    "phonetic": "[ænɪˈvɜːsərɪ]",
    "root": "anniversary (周年纪念日)",
    "meaning": "周年纪念日",
    "example": "Look at the anniversary."
  },
  {
    "word": "announce",
    "phonetic": "[əˈnaʊns]",
    "root": "announce (宣布宣告)",
    "meaning": "宣布宣告",
    "example": "We announce it."
  },
  {
    "word": "announcement",
    "phonetic": "[əˈnaʊnsmənt]",
    "root": "announce(宣布宣告) + -ment(名词（行为/结果）)",
    "meaning": "通告通知",
    "example": "I like the announcement."
  },
  {
    "word": "annoy",
    "phonetic": "[əˈnɔɪ]",
    "root": "annoy (（使）烦恼)",
    "meaning": "（使）烦恼",
    "example": "Please annoy it."
  },
  {
    "word": "annual",
    "phonetic": "[ˈænjʊəl]",
    "root": "annual (每年的年度的一年一次的)",
    "meaning": "每年的年度的一年一次的",
    "example": "It is annual."
  },
  {
    "word": "another",
    "phonetic": "[əˈnʌðə(r)]",
    "root": "another (再一另一别的不同的 pr)",
    "meaning": "再一另一别的不同的 pron. 另一个",
    "example": "It is another."
  },
  {
    "word": "answer",
    "phonetic": "[ˈɑːnsə(r); (US) ˈænsər]",
    "root": "answer (回答 答复 回信 答案 )",
    "meaning": "回答,答复;回信;答案 v.回答,答复;回信;（作出）答案",
    "example": "This is the answer."
  },
  {
    "word": "ant",
    "phonetic": "[ænt]",
    "root": "ant (蚂蚁)",
    "meaning": "蚂蚁",
    "example": "I like the ant."
  },
  {
    "word": "antarctic",
    "phonetic": "[ænˈtɑːktɪk]",
    "root": "antarctic (南极的)",
    "meaning": "南极的",
    "example": "It is antarctic."
  },
  {
    "word": "antique",
    "phonetic": "[ænˈtiːk]",
    "root": "antique (古董)",
    "meaning": "古董",
    "example": "I like the antique."
  },
  {
    "word": "anxiety",
    "phonetic": "[æŋˈzaɪətɪ]",
    "root": "anxiety (担忧焦虑)",
    "meaning": "担忧焦虑",
    "example": "Look at the anxiety."
  },
  {
    "word": "anxious",
    "phonetic": "[ˈæŋkʃəs]",
    "root": "anxious (忧虑的焦急的)",
    "meaning": "忧虑的焦急的",
    "example": "It is anxious."
  },
  {
    "word": "any",
    "phonetic": "[ˈenɪ]",
    "root": "any (（无论）哪一个哪些 任何)",
    "meaning": "（无论）哪一个哪些 任何的（用于疑问句否定句）一些什么",
    "example": "It is very any."
  },
  {
    "word": "anybody",
    "phonetic": "[ˈenɪbɔdɪ]",
    "root": "anybody (任何人无论谁)",
    "meaning": "任何人无论谁",
    "example": "This is the anybody."
  },
  {
    "word": "anyhow",
    "phonetic": "[ˈenɪhaʊ]",
    "root": "anyhow (不管怎样)",
    "meaning": "不管怎样",
    "example": "He did it anyhow."
  },
  {
    "word": "anyone",
    "phonetic": "[ˈenɪwʌn]",
    "root": "anyone (任何人无论谁)",
    "meaning": "任何人无论谁",
    "example": "Is anyone there?"
  },
  {
    "word": "anything",
    "phonetic": "[ˈenɪθɪŋ]",
    "root": "anything (什么事（物）任何事（物）)",
    "meaning": "什么事（物）任何事（物）",
    "example": "Do you need anything?"
  },
  {
    "word": "anywa",
    "phonetic": "[ˈenɪweɪ]",
    "root": "anywa (不管怎样)",
    "meaning": "ad. 不管怎样",
    "example": "They worked anywa."
  },
  {
    "word": "anywhere",
    "phonetic": "[ˈenɪweə(r)]",
    "root": "anywhere (任何地方)",
    "meaning": "任何地方",
    "example": "He ran anywhere."
  },
  {
    "word": "apartment",
    "phonetic": "[əˈpɑːtmənt]",
    "root": "apart(相隔 分开 除去) + -ment(名词（行为/结果）)",
    "meaning": "（美）楼中单元房一套房间房间",
    "example": "This is the apartment."
  },
  {
    "word": "apologize",
    "phonetic": "[əˈpɔlədʒaɪz]",
    "root": "apologize (道歉谢罪)",
    "meaning": "道歉谢罪",
    "example": "I apologize it."
  },
  {
    "word": "apology",
    "phonetic": "[əˈpɔlədʒɪ]",
    "root": "apology (道歉歉意)",
    "meaning": "道歉歉意",
    "example": "I can see the apology."
  },
  {
    "word": "apparent",
    "phonetic": "[əˈpærənt]",
    "root": "apparent (显而易见)",
    "meaning": "显而易见",
    "example": "This is very apparent."
  },
  {
    "word": "appeal",
    "phonetic": "[əˈpiːl]",
    "root": "appeal (上诉申诉吸引力)",
    "meaning": "上诉申诉吸引力",
    "example": "Please appeal it."
  },
  {
    "word": "appear",
    "phonetic": "[əˈpɪə(r)]",
    "root": "appear (出现)",
    "meaning": "出现",
    "example": "He appeared suddenly."
  },
  {
    "word": "appearance",
    "phonetic": "[əˈpɪərəns]",
    "root": "appear(出现露面) + -ance(名词（性质/状态）)",
    "meaning": "出现露面容貌",
    "example": "Look at the appearance."
  },
  {
    "word": "appendix",
    "phonetic": "[əˈpendɪks]",
    "root": "appendix (附录阑尾)",
    "meaning": "附录阑尾",
    "example": "I can see the appendix."
  },
  {
    "word": "appetite",
    "phonetic": "[ˈæpɪtaɪt]",
    "root": "appetite (食欲胃口)",
    "meaning": "食欲胃口",
    "example": "This is the appetite."
  },
  {
    "word": "applaud",
    "phonetic": "[əˈplɔːd]",
    "root": "applaud (/ n. 鼓掌 赞许 赞)",
    "meaning": "/ n. 鼓掌,赞许,赞赏",
    "example": "We applaud it."
  },
  {
    "word": "apple",
    "phonetic": "[ˈæp(ə)l]",
    "root": "apple (苹果)",
    "meaning": "苹果",
    "example": "The apple is red."
  },
  {
    "word": "applicant",
    "phonetic": "[ˈæplɪkənt]",
    "root": "applicant (申请人)",
    "meaning": "申请人",
    "example": "This is the applicant."
  },
  {
    "word": "application",
    "phonetic": "[æplɪˈkeɪʃ(ə)n]",
    "root": "application (申请)",
    "meaning": "申请",
    "example": "Look at the application."
  },
  {
    "word": "apply",
    "phonetic": "[əˈplaɪ]",
    "root": "apply (申请)",
    "meaning": "申请",
    "example": "You can apply it."
  },
  {
    "word": "appoint",
    "phonetic": "[əˈpɔɪnt]",
    "root": "appoint (任命委任安排确定（时间地)",
    "meaning": "任命委任安排确定（时间地点）",
    "example": "We appoint it."
  },
  {
    "word": "appointment",
    "phonetic": "[əˈpɔɪntmənt]",
    "root": "appoint(任命委任安排确定（时间地) + -ment(名词（行为/结果）)",
    "meaning": "约会",
    "example": "I like the appointment."
  },
  {
    "word": "appreciate",
    "phonetic": "[əˈpriːʃɪeɪt]",
    "root": "appreciate (欣赏 感激)",
    "meaning": "欣赏 感激",
    "example": "I appreciate it."
  },
  {
    "word": "appreciation",
    "phonetic": "[əpriːʃɪˈeɪʃ(ə)n]",
    "root": "appreciation (欣赏 鉴定 评估)",
    "meaning": "欣赏,鉴定,评估",
    "example": "I like the appreciation."
  },
  {
    "word": "approach",
    "phonetic": "[əˈprəʊtʃ]",
    "root": "approach (/ v. 靠近接近建议要)",
    "meaning": "/ v. 靠近接近建议要求",
    "example": "Look at the approach."
  },
  {
    "word": "appropriate",
    "phonetic": "[əˈprəʊprɪət]",
    "root": "appropriate (合适的恰当的)",
    "meaning": "合适的恰当的",
    "example": "This is very appropriate."
  },
  {
    "word": "approve",
    "phonetic": "[əˈpruːv]",
    "root": "approve (赞成 同意 批准 通过)",
    "meaning": "赞成,同意,批准,通过",
    "example": "We approve it."
  },
  {
    "word": "approximately",
    "phonetic": "[əprɔksɪˈmətlɪ]",
    "root": "approximate(近似的 vt.近似 ar) + -ly(副词（...地）)",
    "meaning": "近似大约",
    "example": "She spoke approximately."
  },
  {
    "word": "apron",
    "phonetic": "[ˈeɪprən]",
    "root": "apron (（机场的）停机坪)",
    "meaning": "（机场的）停机坪",
    "example": "This is the apron."
  },
  {
    "word": "arbitrary",
    "phonetic": "[ˈɑːbɪtrərɪ; (US) ˈɑːrbɪtrerɪ]",
    "root": "arbitrary (随心所欲的独裁的专断的)",
    "meaning": "随心所欲的独裁的专断的",
    "example": "It looks arbitrary."
  },
  {
    "word": "arch",
    "phonetic": "[ɑːtʃ]",
    "root": "arch (拱拱门)",
    "meaning": "拱拱门",
    "example": "This is the arch."
  },
  {
    "word": "architect",
    "phonetic": "[ˈɑːkɪtekt]",
    "root": "architect (建筑师设计师)",
    "meaning": "建筑师设计师",
    "example": "I can see the architect."
  },
  {
    "word": "architecture",
    "phonetic": "[ˈɑːkɪtektʃə(r)]",
    "root": "architect(建筑师设计师) + -ure(名词)",
    "meaning": "建筑学建筑设计风格",
    "example": "I like the architecture."
  },
  {
    "word": "april",
    "phonetic": "[ˈeɪpr(ə)l]",
    "root": "april (4月)",
    "meaning": "4月",
    "example": "This is the april."
  },
  {
    "word": "arabic",
    "phonetic": "[ˈærəbɪk]",
    "root": "arabic (阿拉伯语的 n. 阿拉伯)",
    "meaning": "阿拉伯语的 n. 阿拉伯语",
    "example": "It is very arabic."
  },
  {
    "word": "arctic",
    "phonetic": "[ˈɑːktɪk]",
    "root": "arctic (北极的)",
    "meaning": "北极的",
    "example": "It is very arctic."
  },
  {
    "word": "are",
    "phonetic": "[ɑː(r)]",
    "root": "are ((be) 是)",
    "meaning": "(be) 是",
    "example": "We are happy."
  },
  {
    "word": "area",
    "phonetic": "[ˈeərɪə]",
    "root": "area (面积地域地方区域范围领域)",
    "meaning": "面积地域地方区域范围领域",
    "example": "I can see the area."
  },
  {
    "word": "argue",
    "phonetic": "[ˈɑːɡjuː]",
    "root": "argue (争辩 争论)",
    "meaning": "争辩 争论",
    "example": "You can argue it."
  },
  {
    "word": "argument",
    "phonetic": "[ˈɑːɡjʊmənt]",
    "root": "argument (争论辩论)",
    "meaning": "争论辩论",
    "example": "I can see the argument."
  },
  {
    "word": "arithmetic",
    "phonetic": "[əˈrɪθmətɪk]",
    "root": "arithmetic (算术)",
    "meaning": "算术",
    "example": "This is the arithmetic."
  },
  {
    "word": "arm",
    "phonetic": "[ɑːm]",
    "root": "arm (臂 支架 v. 以…装备)",
    "meaning": "臂,支架 v. 以…装备,武装起来n. （美）武器,武力",
    "example": "Look at the arm."
  },
  {
    "word": "armchair",
    "phonetic": "[ɑːmˈtʃeə(r)]",
    "root": "armchair (扶手椅)",
    "meaning": "扶手椅",
    "example": "I can see the armchair."
  },
  {
    "word": "army",
    "phonetic": "[ˈɑːmɪ]",
    "root": "army (军队)",
    "meaning": "军队",
    "example": "I can see the army."
  },
  {
    "word": "around",
    "phonetic": "[əˈraʊnd]",
    "root": "around (在周围在附近prep. )",
    "meaning": "在周围在附近prep. 在……周围大约",
    "example": "We sat around the table."
  },
  {
    "word": "arrange",
    "phonetic": "[əˈreɪndʒ]",
    "root": "arrange (安排布置)",
    "meaning": "安排布置",
    "example": "I arrange it."
  },
  {
    "word": "arrangement",
    "phonetic": "[əˈreɪndʒmənt]",
    "root": "arrange(安排布置) + -ment(名词（行为/结果）)",
    "meaning": "安排布置",
    "example": "This is the arrangement."
  },
  {
    "word": "arrest",
    "phonetic": "[əˈrest]",
    "root": "arrest (逮捕拘留)",
    "meaning": "逮捕拘留",
    "example": "We arrest it."
  },
  {
    "word": "arrival",
    "phonetic": "[əˈraɪv(ə)l]",
    "root": "arrival (到来到达)",
    "meaning": "到来到达",
    "example": "I can see the arrival."
  },
  {
    "word": "arrive",
    "phonetic": "[əˈraɪv]",
    "root": "arrive (到达达到)",
    "meaning": "到达达到",
    "example": "We arrived late."
  },
  {
    "word": "arrow",
    "phonetic": "[ˈærəʊ]",
    "root": "arrow (箭箭头)",
    "meaning": "箭箭头",
    "example": "I can see the arrow."
  },
  {
    "word": "art",
    "phonetic": "[ɑːt]",
    "root": "art (艺术美术技艺)",
    "meaning": "艺术美术技艺",
    "example": "I like the art."
  },
  {
    "word": "article",
    "phonetic": "[ˈɑːtɪk(ə)l]",
    "root": "article (文章 东西 物品 冠词)",
    "meaning": "文章;东西,物品;冠词",
    "example": "This is the article."
  },
  {
    "word": "artificial",
    "phonetic": "[ɑːtɪˈfɪʃ(ə)l]",
    "root": "artificial (人工的人造的)",
    "meaning": "人工的人造的",
    "example": "It looks artificial."
  },
  {
    "word": "artist",
    "phonetic": "[ˈɑːtɪst]",
    "root": "art(艺术 艺术品) + -ist(人（...家/主义者）)",
    "meaning": "艺术家",
    "example": "I like the artist."
  },
  {
    "word": "as",
    "phonetic": "[əz, æz]",
    "root": "as (& conj.像……一样)",
    "meaning": "& conj.像……一样如同因为 prep. 作为当做",
    "example": "She works as a teacher."
  },
  {
    "word": "ash",
    "phonetic": "[æʃ]",
    "root": "ash (灰 灰末)",
    "meaning": "灰 灰末",
    "example": "This is the ash."
  },
  {
    "word": "ashamed",
    "phonetic": "[əˈʃeɪmd]",
    "root": "ashamed (惭愧 害臊)",
    "meaning": "惭愧 害臊",
    "example": "This is very ashamed."
  },
  {
    "word": "asian",
    "phonetic": "[ˈeɪʃ(ə)n, ˈeɪʒ(ə)n]",
    "root": "asian (亚洲（人）的n. 亚洲人)",
    "meaning": "亚洲（人）的n. 亚洲人",
    "example": "It is very asian."
  },
  {
    "word": "aside",
    "phonetic": "[əˈsaɪd]",
    "root": "aside (在旁边)",
    "meaning": "在旁边",
    "example": "He did it aside."
  },
  {
    "word": "ask",
    "phonetic": "[ɑːsk]",
    "root": "ask (问请求要求邀请)",
    "meaning": "问请求要求邀请",
    "example": "May I ask a question?"
  },
  {
    "word": "asleep",
    "phonetic": "[əˈsliːp]",
    "root": "asleep (睡着的熟睡)",
    "meaning": "睡着的熟睡",
    "example": "The baby is asleep."
  },
  {
    "word": "aspect",
    "phonetic": "[ˈæspekt]",
    "root": "aspect (方面外观外表)",
    "meaning": "方面外观外表",
    "example": "Look at the aspect."
  },
  {
    "word": "assess",
    "phonetic": "[əˈses]",
    "root": "assess (评价 评定（性质 质量）)",
    "meaning": "评价,评定（性质,质量）",
    "example": "I assess it."
  },
  {
    "word": "assessment",
    "phonetic": "[əˈsesmənt]",
    "root": "assess(评价 评定（性质 质量）) + -ment(名词（行为/结果）)",
    "meaning": "看法评价",
    "example": "This is the assessment."
  },
  {
    "word": "assist",
    "phonetic": "[əˈsɪst]",
    "root": "assist (帮助协助)",
    "meaning": "帮助协助",
    "example": "We assist it."
  },
  {
    "word": "assistance",
    "phonetic": "[əˈsɪst(ə)ns]",
    "root": "assist(帮助协助) + -ance(名词（性质/状态）)",
    "meaning": "帮助援助支持",
    "example": "Look at the assistance."
  },
  {
    "word": "assistant",
    "phonetic": "[əˈsɪst(ə)nt]",
    "root": "assist(帮助协助) + -ant(...的/人/物)",
    "meaning": "助手助理",
    "example": "This is the assistant."
  },
  {
    "word": "associate",
    "phonetic": "[əˈsəʊʃɪeɪt]",
    "root": "associate (联想联系)",
    "meaning": "联想联系",
    "example": "You can associate it."
  },
  {
    "word": "association",
    "phonetic": "[əsəʊsɪˈeɪʃ(ə)n]",
    "root": "association (协会社团联系)",
    "meaning": "协会社团联系",
    "example": "I can see the association."
  },
  {
    "word": "assume",
    "phonetic": "[əˈsjuːm; (US) əˈsuːm]",
    "root": "assume (假定假设)",
    "meaning": "假定假设",
    "example": "I assume it."
  },
  {
    "word": "assumption",
    "phonetic": "[əˈsʌmpʃ(ə)n]",
    "root": "assumption (假定假设)",
    "meaning": "假定假设",
    "example": "I like the assumption."
  },
  {
    "word": "astonish",
    "phonetic": "[əˈstɔnɪʃ]",
    "root": "astonish (使惊讶)",
    "meaning": "使惊讶",
    "example": "We astonish it."
  },
  {
    "word": "astronaut",
    "phonetic": "[ˈæstrənɔːt]",
    "root": "astronaut (宇航员)",
    "meaning": "宇航员",
    "example": "I can see the astronaut."
  },
  {
    "word": "astronomer",
    "phonetic": "[əˈstrɔnəmə(r)]",
    "root": "astronomer (天文学家)",
    "meaning": "天文学家",
    "example": "This is the astronomer."
  },
  {
    "word": "astronomy",
    "phonetic": "[əˈstrɔnəmɪ]",
    "root": "astronomy (天文学)",
    "meaning": "天文学",
    "example": "Look at the astronomy."
  },
  {
    "word": "at",
    "phonetic": "[æt]",
    "root": "at (在（几点钟） 在（某处）)",
    "meaning": "在（几点钟）;在（某处）",
    "example": "I am at school."
  },
  {
    "word": "athlete",
    "phonetic": "[ˈæθliːt]",
    "root": "athlete (运动员)",
    "meaning": "运动员",
    "example": "I like the athlete."
  },
  {
    "word": "athletic",
    "phonetic": "[æθˈletɪk]",
    "root": "athletic (健壮的 体育运动的)",
    "meaning": "健壮的,体育运动的",
    "example": "It is very athletic."
  },
  {
    "word": "athletics",
    "phonetic": "[æθˈletɪks]",
    "root": "athletics (田径)",
    "meaning": "田径",
    "example": "I like the athletics."
  },
  {
    "word": "atlantic",
    "phonetic": "[ətˈlæntɪk]",
    "root": "atlantic (大西洋的)",
    "meaning": "大西洋的",
    "example": "It is very atlantic."
  },
  {
    "word": "atmosphere",
    "phonetic": "[ˈætməsfɪə(r)]",
    "root": "atmosphere (大气气氛)",
    "meaning": "大气气氛",
    "example": "This is the atmosphere."
  },
  {
    "word": "atom",
    "phonetic": "[ˈætəm]",
    "root": "atom (原子微粒)",
    "meaning": "原子微粒",
    "example": "I can see the atom."
  },
  {
    "word": "attach",
    "phonetic": "[əˈtætʃ]",
    "root": "attach (把…固定重视)",
    "meaning": "把…固定重视",
    "example": "We attach it."
  },
  {
    "word": "attack",
    "phonetic": "[əˈtæk]",
    "root": "attack (/ n. 攻击袭击)",
    "meaning": "/ n. 攻击袭击",
    "example": "I attack it."
  },
  {
    "word": "attain",
    "phonetic": "[əˈteɪn]",
    "root": "attain (（经过努力）获得 得到)",
    "meaning": "（经过努力）获得,得到",
    "example": "We attain it."
  },
  {
    "word": "attempt",
    "phonetic": "[əˈtempt]",
    "root": "attempt (试图尝试)",
    "meaning": "试图尝试",
    "example": "We attempt it."
  },
  {
    "word": "attend",
    "phonetic": "[əˈtend]",
    "root": "attend (看护照料服侍出席参加)",
    "meaning": "看护照料服侍出席参加",
    "example": "You can attend it."
  },
  {
    "word": "attention",
    "phonetic": "[əˈtenʃ(ə)n]",
    "root": "attention (注意关心)",
    "meaning": "注意关心",
    "example": "This is the attention."
  },
  {
    "word": "attentively",
    "phonetic": "[ə'tentivli]",
    "root": "attentively (注意地)",
    "meaning": "注意地",
    "example": "He ran attentively."
  },
  {
    "word": "attitude",
    "phonetic": "[ˈætɪtjuːd; (US) ˈætɪtud]",
    "root": "attitude (态度看法)",
    "meaning": "态度看法",
    "example": "This is the attitude."
  },
  {
    "word": "attract",
    "phonetic": "[əˈtrækt]",
    "root": "attract (吸引引起)",
    "meaning": "吸引引起",
    "example": "We attract it."
  },
  {
    "word": "attraction",
    "phonetic": "[əˈtrækʃ(ə)n]",
    "root": "attraction (吸引爱慕)",
    "meaning": "吸引爱慕",
    "example": "I like the attraction."
  },
  {
    "word": "attractive",
    "phonetic": "[əˈtræktɪv]",
    "root": "attract(吸引) + -ive(有...性质的)",
    "meaning": "迷人的有吸引力的",
    "example": "It is attractive."
  },
  {
    "word": "audience",
    "phonetic": "[ˈɔːdɪəns]",
    "root": "词根 aud(听)",
    "meaning": "观众听众",
    "example": "Look at the audience."
  },
  {
    "word": "authentic",
    "phonetic": "[ɜːˈθentɪk]",
    "root": "authentic (真正的真品的)",
    "meaning": "真正的真品的",
    "example": "This is very authentic."
  },
  {
    "word": "author",
    "phonetic": "[ˈɔːθə(r)]",
    "root": "author (作者作家)",
    "meaning": "作者作家",
    "example": "I like the author."
  },
  {
    "word": "authority",
    "phonetic": "[ɔːˈθɔrɪtɪ]",
    "root": "author(作者作家) + -ity(名词（性质/状态）)",
    "meaning": "权力,权威,威信,官方",
    "example": "I like the authority."
  },
  {
    "word": "automatic",
    "phonetic": "[ɔːtəˈmætɪk]",
    "root": "automatic (自动的机械的)",
    "meaning": "自动的机械的",
    "example": "It is automatic."
  },
  {
    "word": "autonomous",
    "phonetic": "[ɔːˈtɔnəməs]",
    "root": "autonomous (自治的自主的)",
    "meaning": "自治的自主的",
    "example": "It is very autonomous."
  },
  {
    "word": "august",
    "phonetic": "[ˈɔːɡəst]",
    "root": "august (8月)",
    "meaning": "8月",
    "example": "I like the august."
  },
  {
    "word": "aunt",
    "phonetic": "[ɑːnt; (US) ænt]",
    "root": "aunt (伯母舅母婶姑姨)",
    "meaning": "伯母舅母婶姑姨",
    "example": "This is the aunt."
  },
  {
    "word": "australian",
    "phonetic": "[ɔˈstreɪlɪən]",
    "root": "australian (澳洲的澳大利亚人的 n.)",
    "meaning": "澳洲的澳大利亚人的 n. 澳大利亚人",
    "example": "It looks australian."
  },
  {
    "word": "autumn",
    "phonetic": "[ˈɔːtəm]",
    "root": "autumn (秋天秋季)",
    "meaning": "秋天秋季",
    "example": "This is the autumn."
  },
  {
    "word": "available",
    "phonetic": "[ˈɔːtəm]",
    "root": "avail(有益于 n.效用) + -able(可...的)",
    "meaning": "可获得的有空的",
    "example": "This is very available."
  },
  {
    "word": "avenue",
    "phonetic": "[ˈævənjuːˈævənuː]",
    "root": "avenue (大道)",
    "meaning": "大道",
    "example": "This is the avenue."
  },
  {
    "word": "average",
    "phonetic": "[ˈævərɪdʒ]",
    "root": "average (平均普通的 n.平均数)",
    "meaning": "平均普通的 n.平均数",
    "example": "This is very average."
  },
  {
    "word": "avoid",
    "phonetic": "[əˈvɔɪd]",
    "root": "avoid (避免躲开逃避)",
    "meaning": "避免躲开逃避",
    "example": "We avoid it."
  },
  {
    "word": "award",
    "phonetic": "[wɔːd]",
    "root": "award (奖品奖励)",
    "meaning": "奖品奖励",
    "example": "I can see the award."
  },
  {
    "word": "aware",
    "phonetic": "[əˈweə(r)]",
    "root": "aware (知道意识到发觉)",
    "meaning": "知道意识到发觉",
    "example": "I am aware of the risk."
  },
  {
    "word": "away",
    "phonetic": "[əˈweɪ]",
    "root": "away (离开远离)",
    "meaning": "离开远离",
    "example": "They worked away."
  },
  {
    "word": "awesome",
    "phonetic": "[ˈɔːsəm]",
    "root": "awesome (令人惊叹 很困难的)",
    "meaning": "令人惊叹,很困难的",
    "example": "It is awesome."
  },
  {
    "word": "awful",
    "phonetic": "[ˈɔːfʊl]",
    "root": "awful (很坏的极讨厌的)",
    "meaning": "很坏的极讨厌的",
    "example": "It is awful."
  },
  {
    "word": "awkward",
    "phonetic": "[ˈɔːkwəd]",
    "root": "awkward (令人尴尬 使人难堪的)",
    "meaning": "令人尴尬,使人难堪的",
    "example": "This is very awkward."
  },
  {
    "word": "baby",
    "phonetic": "[ˈbeɪbɪ]",
    "root": "baby (婴儿)",
    "meaning": "婴儿",
    "example": "The baby is sleeping."
  },
  {
    "word": "bachelor",
    "phonetic": "[ˈbætʃələ(r)]",
    "root": "bachelor (未婚男子单身汉)",
    "meaning": "未婚男子单身汉",
    "example": "This is the bachelor."
  },
  {
    "word": "back",
    "phonetic": "[bæk]",
    "root": "back (回（原处）向后 a. 后)",
    "meaning": "回（原处）向后 a. 后面的 n. 背后后部背",
    "example": "He ran back."
  },
  {
    "word": "backache",
    "phonetic": "[ˈbækeɪk]",
    "root": "backache (背痛)",
    "meaning": "背痛",
    "example": "This is the backache."
  },
  {
    "word": "background",
    "phonetic": "[ˈbækɡraʊnd]",
    "root": "background (背景)",
    "meaning": "背景",
    "example": "This is the background."
  },
  {
    "word": "bacon",
    "phonetic": "[ˈbeɪkən]",
    "root": "bacon (咸猪肉熏猪肉 )",
    "meaning": "咸猪肉熏猪肉 ",
    "example": "I like the bacon."
  },
  {
    "word": "badly",
    "phonetic": "[ˈbædlɪ]",
    "root": "bad(坏的) + -ly(副词（...地）)",
    "meaning": "坏恶劣地",
    "example": "They worked badly."
  },
  {
    "word": "badminton",
    "phonetic": "[ˈbædmɪntən]",
    "root": "badminton (羽毛球)",
    "meaning": "羽毛球",
    "example": "This is the badminton."
  },
  {
    "word": "bag",
    "phonetic": "[bæɡ]",
    "root": "bag (书包提包袋子)",
    "meaning": "书包提包袋子",
    "example": "Look at the bag."
  },
  {
    "word": "baggage",
    "phonetic": "[ˈbæɡɪdʒ]",
    "root": "baggage (行李)",
    "meaning": "行李",
    "example": "Look at the baggage."
  },
  {
    "word": "bake",
    "phonetic": "[beɪk]",
    "root": "bake (烤 烘（面包）)",
    "meaning": "烤 烘（面包）",
    "example": "We bake it."
  },
  {
    "word": "bakery",
    "phonetic": "[ˈbeɪkərɪ]",
    "root": "bakery (面包店)",
    "meaning": "面包店",
    "example": "Look at the bakery."
  },
  {
    "word": "balance",
    "phonetic": "[ˈbæləns]",
    "root": "balance (平衡)",
    "meaning": "平衡",
    "example": "Look at the balance."
  },
  {
    "word": "balcony",
    "phonetic": "[ˈbælkənɪ]",
    "root": "balcony (阳台楼座)",
    "meaning": "阳台楼座",
    "example": "Look at the balcony."
  },
  {
    "word": "ball",
    "phonetic": "[bɔːl]",
    "root": "ball (球 n. 舞会)",
    "meaning": "球 n. 舞会",
    "example": "I like the ball."
  },
  {
    "word": "ballet",
    "phonetic": "[ˈbæleɪ]",
    "root": "ballet (芭蕾舞)",
    "meaning": "芭蕾舞",
    "example": "This is the ballet."
  },
  {
    "word": "balloon",
    "phonetic": "[bəˈluːn]",
    "root": "balloon (气球)",
    "meaning": "气球",
    "example": "The balloon flies up."
  },
  {
    "word": "bamboo",
    "phonetic": "[bæmˈbuː]",
    "root": "bamboo (竹)",
    "meaning": "竹",
    "example": "Look at the bamboo."
  },
  {
    "word": "ban",
    "phonetic": "[bæn]",
    "root": "ban (禁令 v. 禁止取缔)",
    "meaning": "禁令 v. 禁止取缔",
    "example": "I like the ban."
  },
  {
    "word": "banana",
    "phonetic": "[bəˈnɑːnə; (US) bəˈnænə]",
    "root": "banana (香蕉)",
    "meaning": "香蕉",
    "example": "The banana is yellow."
  },
  {
    "word": "band",
    "phonetic": "[bænd]",
    "root": "band (乐队)",
    "meaning": "乐队",
    "example": "I can see the band."
  },
  {
    "word": "bandage",
    "phonetic": "[ˈbændɪdʒ]",
    "root": "band(乐队) + -age(名词（行为/状态）)",
    "meaning": "绷带",
    "example": "This is the bandage."
  },
  {
    "word": "bang",
    "phonetic": "[bæŋ]",
    "root": "bang (砰)",
    "meaning": "砰",
    "example": "Look at the bang."
  },
  {
    "word": "bank",
    "phonetic": "[bæŋk]",
    "root": "bank (（河海湖的）岸堤 n. )",
    "meaning": "（河海湖的）岸堤 n. 银行",
    "example": "Look at the bank."
  },
  {
    "word": "bank account",
    "phonetic": "[bæŋk əˈkaʊnt]",
    "root": "bank(银行) + account(账目 描述)",
    "meaning": "银行账户",
    "example": "I can see the bank account."
  },
  {
    "word": "bar",
    "phonetic": "[bɑː(r)]",
    "root": "bar (条（长方）块棒横木 n.)",
    "meaning": "条（长方）块棒横木 n.（酒店的）买酒柜台酒吧（卖东西的）柜台",
    "example": "I like the bar."
  },
  {
    "word": "barbecue",
    "phonetic": "[ˈbɑːbɪkjuː]",
    "root": "barbecue (烤肉野餐)",
    "meaning": "烤肉野餐",
    "example": "I can see the barbecue."
  },
  {
    "word": "barber",
    "phonetic": "[ˈbɑːbə(r)]",
    "root": "barber (（为男人理发）理发师)",
    "meaning": "（为男人理发）理发师",
    "example": "Look at the barber."
  },
  {
    "word": "bare",
    "phonetic": "[beə(r)]",
    "root": "bare (裸露的光秃秃的)",
    "meaning": "裸露的光秃秃的",
    "example": "It looks bare."
  },
  {
    "word": "bargain",
    "phonetic": "[ˈbɑːɡɪn]",
    "root": "bargain (（经讨价还价后）成交的商)",
    "meaning": "（经讨价还价后）成交的商品廉价货 v. 讨价还价",
    "example": "This is the bargain."
  },
  {
    "word": "bark",
    "phonetic": "[bɑːk]",
    "root": "bark (狗叫 n. 狗叫声)",
    "meaning": "狗叫 n. 狗叫声",
    "example": "I bark it."
  },
  {
    "word": "barrier",
    "phonetic": "['bærɪə]",
    "root": "barrier (屏障障碍关卡)",
    "meaning": "屏障障碍关卡",
    "example": "I like the barrier."
  },
  {
    "word": "base",
    "phonetic": "[beɪs]",
    "root": "base (根据地基地（棒球）垒)",
    "meaning": "根据地基地（棒球）垒",
    "example": "I can see the base."
  },
  {
    "word": "baseball",
    "phonetic": "[ˈbeɪsbɔːl]",
    "root": "baseball (棒球)",
    "meaning": "棒球",
    "example": "Look at the baseball."
  },
  {
    "word": "basement",
    "phonetic": "[ˈbeɪsmənt]",
    "root": "base(以…作根据基于) + -ment(名词（行为/结果）)",
    "meaning": "地下室",
    "example": "I like the basement."
  },
  {
    "word": "basic",
    "phonetic": "[ˈbeɪsɪk]",
    "root": "basic (基本的)",
    "meaning": "基本的",
    "example": "It looks basic."
  },
  {
    "word": "basin",
    "phonetic": "[ˈbeɪs(ə)n]",
    "root": "basin (水盆脸盆)",
    "meaning": "水盆脸盆",
    "example": "I can see the basin."
  },
  {
    "word": "basis",
    "phonetic": "[ˈbeɪsɪs]",
    "root": "basis (原因缘由要素)",
    "meaning": "原因缘由要素",
    "example": "This is the basis."
  },
  {
    "word": "basket",
    "phonetic": "[ˈbɑːskɪt; (US) ˈbæskɪt]",
    "root": "basket (篮子)",
    "meaning": "篮子",
    "example": "This is the basket."
  },
  {
    "word": "basketball",
    "phonetic": "[ˈbɑːskɪtbɔːl]",
    "root": "basketball (篮球)",
    "meaning": "篮球",
    "example": "I can see the basketball."
  },
  {
    "word": "bat",
    "phonetic": "[bæt]",
    "root": "bat (（棒球板球的）球棒 n.)",
    "meaning": "（棒球板球的）球棒 n. 蝙蝠",
    "example": "I can see the bat."
  },
  {
    "word": "bath",
    "phonetic": "[bɑːθ; (US) bæθ]",
    "root": "bath (洗澡浴室澡盆)",
    "meaning": "洗澡浴室澡盆",
    "example": "I like the bath."
  },
  {
    "word": "bathe",
    "phonetic": "[beɪð]",
    "root": "bathe (洗澡游泳)",
    "meaning": "洗澡游泳",
    "example": "You can bathe it."
  },
  {
    "word": "bathrobe",
    "phonetic": "[ˈbɑːθrəʊb]",
    "root": "bathrobe (浴衣)",
    "meaning": "浴衣",
    "example": "I like the bathrobe."
  },
  {
    "word": "bathroom",
    "phonetic": "[ˈbɑːθruːm]",
    "root": "bathroom (浴室盥洗室)",
    "meaning": "浴室盥洗室",
    "example": "This is the bathroom."
  },
  {
    "word": "bathtub",
    "phonetic": "['bɑ:θtʌb]",
    "root": "bathtub (澡盆)",
    "meaning": "澡盆",
    "example": "This is the bathtub."
  },
  {
    "word": "battery",
    "phonetic": "[ˈbætərɪ]",
    "root": "battery (电池)",
    "meaning": "电池",
    "example": "I can see the battery."
  },
  {
    "word": "battle",
    "phonetic": "[ˈbæt(ə)l]",
    "root": "battle (战斗战役)",
    "meaning": "战斗战役",
    "example": "Look at the battle."
  },
  {
    "word": "battleground",
    "phonetic": "[ˈbæt(ə)lɡraʊnd]",
    "root": "battleground (战场)",
    "meaning": "战场",
    "example": "I like the battleground."
  },
  {
    "word": "bay",
    "phonetic": "[beɪ]",
    "root": "bay (湾 海湾)",
    "meaning": "湾 海湾",
    "example": "This is the bay."
  },
  {
    "word": "be",
    "phonetic": "[biː]",
    "root": "be (是（原形） 其人称和时态)",
    "meaning": "是（原形）,其人称和时态形式有(am, is, are, was, were, being, bee",
    "example": "Please be quiet."
  },
  {
    "word": "beach",
    "phonetic": "[biːtʃ]",
    "root": "beach (海滨海滩)",
    "meaning": "海滨海滩",
    "example": "I like the beach."
  },
  {
    "word": "beam",
    "phonetic": "[biːm]",
    "root": "beam (平衡木)",
    "meaning": "平衡木",
    "example": "I like the beam."
  },
  {
    "word": "bean",
    "phonetic": "[biːn]",
    "root": "bean (豆豆科植物)",
    "meaning": "豆豆科植物",
    "example": "Look at the bean."
  },
  {
    "word": "beancurd",
    "phonetic": "['bi:nkə:d]",
    "root": "beancurd (豆腐)",
    "meaning": "豆腐",
    "example": "Look at the beancurd."
  },
  {
    "word": "bear",
    "phonetic": "[beə(r)]",
    "root": "bear (承受负担承担忍受容忍 n)",
    "meaning": "承受负担承担忍受容忍 n. 熊",
    "example": "I bear it."
  },
  {
    "word": "beard",
    "phonetic": "[bɪəd]",
    "root": "beard (（下巴上的）胡须)",
    "meaning": "（下巴上的）胡须",
    "example": "Look at the beard."
  },
  {
    "word": "beast",
    "phonetic": "[biːst]",
    "root": "beast (野兽牲畜)",
    "meaning": "野兽牲畜",
    "example": "I like the beast."
  },
  {
    "word": "beautiful",
    "phonetic": "[ˈbjuːtɪf(ə)l]",
    "root": "beautiful (美美丽美观的)",
    "meaning": "美美丽美观的",
    "example": "This is very beautiful."
  },
  {
    "word": "beauty",
    "phonetic": "[ˈbjuːtɪ]",
    "root": "beauty (美丽美人)",
    "meaning": "美丽美人",
    "example": "Look at the beauty."
  },
  {
    "word": "because",
    "phonetic": "[bɪˈkɔz; (US) bɪˈkɔːz]",
    "root": "because (因为)",
    "meaning": "因为",
    "example": "I stayed home because it rained."
  },
  {
    "word": "bed",
    "phonetic": "[bed]",
    "root": "bed (床)",
    "meaning": "床",
    "example": "I go to bed at nine."
  },
  {
    "word": "bedclothes",
    "phonetic": "[ˈbedkləʊðz]",
    "root": "bedclothes (铺盖（被褥等）)",
    "meaning": "铺盖（被褥等）",
    "example": "I like the bedclothes."
  },
  {
    "word": "beddings",
    "phonetic": "[ˈbedɪŋ]",
    "root": "beddings (卧具铺盖)",
    "meaning": "卧具铺盖",
    "example": "Look at the beddings."
  },
  {
    "word": "bedroom",
    "phonetic": "[ˈbedruːm]",
    "root": "bedroom (寝室卧室)",
    "meaning": "寝室卧室",
    "example": "Look at the bedroom."
  },
  {
    "word": "bee",
    "phonetic": "[biː]",
    "root": "bee (蜜蜂)",
    "meaning": "蜜蜂",
    "example": "This is the bee."
  },
  {
    "word": "beef",
    "phonetic": "[biːf]",
    "root": "beef (牛肉)",
    "meaning": "牛肉",
    "example": "The beef is very fresh."
  },
  {
    "word": "beehive",
    "phonetic": "[ˈbiːhaɪv]",
    "root": "beehive (蜂箱)",
    "meaning": "蜂箱",
    "example": "This is the beehive."
  },
  {
    "word": "beer",
    "phonetic": "[bɪə(r)]",
    "root": "beer (啤酒)",
    "meaning": "啤酒",
    "example": "Look at the beer."
  },
  {
    "word": "before",
    "phonetic": "[bɪˈfɔː(r)]",
    "root": "before (在…以前在…前面 ad.)",
    "meaning": "在…以前在…前面 ad. 以前 conj. 在…之前",
    "example": "Wash your hands before dinner."
  },
  {
    "word": "beg",
    "phonetic": "[beɡ]",
    "root": "beg (请求乞求乞讨 )",
    "meaning": "请求乞求乞讨 ",
    "example": "I beg it."
  },
  {
    "word": "beginning",
    "phonetic": "[bɪˈɡɪnɪŋ]",
    "root": "beginning (开始开端)",
    "meaning": "开始开端",
    "example": "I can see the beginning."
  },
  {
    "word": "behalf",
    "phonetic": "[bɪˈhɑːf]",
    "root": "behalf (代表某人为了某人)",
    "meaning": "代表某人为了某人",
    "example": "This is the behalf."
  },
  {
    "word": "behave",
    "phonetic": "[bɪˈheɪv]",
    "root": "behave (守规矩行为)",
    "meaning": "守规矩行为",
    "example": "Please behave it."
  },
  {
    "word": "behind",
    "phonetic": "[bɪˈhaɪnd]",
    "root": "behind ((表示位置)在…后面 a)",
    "meaning": "(表示位置)在…后面 ad. 在后面向后",
    "example": "The dog is behind the door."
  },
  {
    "word": "being",
    "phonetic": "[ˈbiːɪŋ]",
    "root": "being (物生物人)",
    "meaning": "物生物人",
    "example": "She is being kind."
  },
  {
    "word": "belief",
    "phonetic": "[bɪˈliːf]",
    "root": "belief (信条信念)",
    "meaning": "信条信念",
    "example": "I can see the belief."
  },
  {
    "word": "believe",
    "phonetic": "[bɪˈliːv]",
    "root": "believe (相信认为)",
    "meaning": "相信认为",
    "example": "I believe you."
  },
  {
    "word": "bell",
    "phonetic": "[bel]",
    "root": "bell (钟 铃 钟(铃)声 钟形)",
    "meaning": "钟,铃;钟(铃)声;钟形物",
    "example": "I like the bell."
  },
  {
    "word": "belly",
    "phonetic": "[ˈbelɪ]",
    "root": "belly (肚子)",
    "meaning": "肚子",
    "example": "This is the belly."
  },
  {
    "word": "belong",
    "phonetic": "[bɪˈlɔŋ]",
    "root": "belong (属附属)",
    "meaning": "属附属",
    "example": "This book belongs to me."
  },
  {
    "word": "below",
    "phonetic": "[bɪˈləʊ]",
    "root": "below (在……下面)",
    "meaning": "在……下面",
    "example": "The fish swims below the surface."
  },
  {
    "word": "belt",
    "phonetic": "[belt]",
    "root": "belt (（皮）带)",
    "meaning": "（皮）带",
    "example": "I like the belt."
  },
  {
    "word": "bench",
    "phonetic": "[bentʃ]",
    "root": "bench (长凳工作台)",
    "meaning": "长凳工作台",
    "example": "Look at the bench."
  },
  {
    "word": "beneath",
    "phonetic": "[bɪˈniːθ]",
    "root": "词根 bene(好)",
    "meaning": "在…下方（面）",
    "example": "The book is beneath the table."
  },
  {
    "word": "beneficial",
    "phonetic": "[benɪˈfɪʃ(ə)l]",
    "root": "词根 bene(好)",
    "meaning": "有利的有帮助的有用的",
    "example": "It looks beneficial."
  },
  {
    "word": "benefit",
    "phonetic": "[ˈbenɪfɪt]",
    "root": "词根 bene(好)",
    "meaning": "/ v.优势,益处,使…受益",
    "example": "I like the benefit."
  },
  {
    "word": "bent",
    "phonetic": "[bent]",
    "root": "bent (弯的)",
    "meaning": "弯的",
    "example": "This is very bent."
  },
  {
    "word": "beside",
    "phonetic": "[bɪˈsaɪd]",
    "root": "beside (在…旁边靠近)",
    "meaning": "在…旁边靠近",
    "example": "She sat beside me."
  },
  {
    "word": "besides",
    "phonetic": "[bɪˈsaɪdz]",
    "root": "besides (除…以外（还有） ad.)",
    "meaning": "除…以外（还有） ad. 还有此外",
    "example": "The book is besides the table."
  },
  {
    "word": "best--seller",
    "phonetic": "[best- ˈselə(r)]",
    "root": "best + seller",
    "meaning": "畅销书",
    "example": "I like the best--seller."
  },
  {
    "word": "betray",
    "phonetic": "[bɪˈtreɪ]",
    "root": "betray (出卖 泄露（机密） 辜负)",
    "meaning": "出卖,泄露（机密）,辜负",
    "example": "We betray it."
  },
  {
    "word": "between",
    "phonetic": "[bɪˈtwiːn]",
    "root": "between (在（两者）之间在…中间)",
    "meaning": "在（两者）之间在…中间",
    "example": "The ball is between the boxes."
  },
  {
    "word": "beyond",
    "phonetic": "[bɪˈjɔnd]",
    "root": "beyond ((表示位置) 在…的那边)",
    "meaning": "(表示位置) 在…的那边",
    "example": "The village is beyond the hill."
  },
  {
    "word": "bicycle",
    "phonetic": "[ˈbaɪsɪk(ə)l]",
    "root": "bi-(二/双) + cycle(骑自行车)",
    "meaning": "自行车",
    "example": "I like the bicycle."
  },
  {
    "word": "bid",
    "phonetic": "[bɪd]",
    "root": "bid (/ n. 出价投标向（某)",
    "meaning": "/ n. 出价投标向（某人）道别",
    "example": "We bid it."
  },
  {
    "word": "big",
    "phonetic": "[bɪɡ]",
    "root": "big (大的)",
    "meaning": "大的",
    "example": "The elephant is big."
  },
  {
    "word": "bill",
    "phonetic": "[bɪl]",
    "root": "bill (账单法案议案 （美）钞票)",
    "meaning": "账单法案议案 （美）钞票纸币",
    "example": "I like the bill."
  },
  {
    "word": "billion",
    "phonetic": "[ˈbɪlɪən]",
    "root": "billion (十亿百亿)",
    "meaning": "十亿百亿",
    "example": "A billion people live on Earth."
  },
  {
    "word": "bingo",
    "phonetic": "[ˈbɪŋɡəʊ]",
    "root": "bingo (宾戈游戏)",
    "meaning": "宾戈游戏",
    "example": "I like the bingo."
  },
  {
    "word": "biography",
    "phonetic": "[baɪˈɔɡrəfɪ]",
    "root": "词根 bio(生命)",
    "meaning": "传记",
    "example": "I like the biography."
  },
  {
    "word": "biology",
    "phonetic": "[baɪˈɔlədʒɪ]",
    "root": "词根 bio(生命)",
    "meaning": "生物（学）",
    "example": "I can see the biology."
  },
  {
    "word": "bird",
    "phonetic": "[bɜːd]",
    "root": "bird (鸟)",
    "meaning": "鸟",
    "example": "The bird sings in the tree."
  },
  {
    "word": "birdcage",
    "phonetic": "[ˈbɜːdkeɪdʒ]",
    "root": "birdcage (鸟笼)",
    "meaning": "鸟笼",
    "example": "I can see the birdcage."
  },
  {
    "word": "birth",
    "phonetic": "[bɜːθ]",
    "root": "birth (出生 诞生)",
    "meaning": "出生 诞生",
    "example": "I like the birth."
  },
  {
    "word": "birthday",
    "phonetic": "[ˈbɜːθdeɪ]",
    "root": "birthday (生日)",
    "meaning": "生日",
    "example": "I can see the birthday."
  },
  {
    "word": "birthplace",
    "phonetic": "[ˈbɜːθpleɪs]",
    "root": "birthplace (出生地故乡)",
    "meaning": "出生地故乡",
    "example": "Look at the birthplace."
  },
  {
    "word": "biscuit",
    "phonetic": "[ˈbɪskɪt]",
    "root": "biscuit (饼干)",
    "meaning": "饼干",
    "example": "The child eats a biscuit."
  },
  {
    "word": "bishop",
    "phonetic": "[ˈbɪʃəp]",
    "root": "bi-(二/双) + shop(商店)",
    "meaning": "主教",
    "example": "I can see the bishop."
  },
  {
    "word": "bit",
    "phonetic": "[bɪt]",
    "root": "bit (一点一些少量的)",
    "meaning": "一点一些少量的",
    "example": "I can see the bit."
  },
  {
    "word": "bitter",
    "phonetic": "[ˈbɪtə(r)]",
    "root": "bitter (有苦味的痛苦的难过的严酷)",
    "meaning": "有苦味的痛苦的难过的严酷的",
    "example": "It is very bitter."
  },
  {
    "word": "black",
    "phonetic": "[blæk]",
    "root": "black (黑色 a. 黑色的)",
    "meaning": "黑色 a. 黑色的",
    "example": "It is black."
  },
  {
    "word": "blackboard",
    "phonetic": "[ˈblækbɔːd]",
    "root": "black(黑) + board(板)",
    "meaning": "黑板",
    "example": "Write it on the blackboard."
  },
  {
    "word": "blame",
    "phonetic": "[bleɪm]",
    "root": "blame (& v. 责备责怪)",
    "meaning": "& v. 责备责怪",
    "example": "I like the blame."
  },
  {
    "word": "blank",
    "phonetic": "[blæŋk]",
    "root": "blank (& a. 空格空白（处）)",
    "meaning": "& a. 空格空白（处）空的茫然无表情的",
    "example": "Look at the blank."
  },
  {
    "word": "blanket",
    "phonetic": "[ˈblæŋkɪt]",
    "root": "blanket (毛毯毯子)",
    "meaning": "毛毯毯子",
    "example": "I like the blanket."
  },
  {
    "word": "bleed",
    "phonetic": "[bliːd]",
    "root": "bleed (出血流血)",
    "meaning": "出血流血",
    "example": "You can bleed it."
  },
  {
    "word": "bless",
    "phonetic": "[bles]",
    "root": "bless (保佑降福)",
    "meaning": "保佑降福",
    "example": "Please bless it."
  },
  {
    "word": "blind",
    "phonetic": "[blaɪnd]",
    "root": "blind (瞎的)",
    "meaning": "瞎的",
    "example": "This is very blind."
  },
  {
    "word": "block",
    "phonetic": "[blɔk]",
    "root": "block (大块（木石等）块街区路障)",
    "meaning": "大块（木石等）块街区路障 vt. 阻塞阻挡",
    "example": "I can see the block."
  },
  {
    "word": "blood",
    "phonetic": "[blʌd]",
    "root": "blood (血血液)",
    "meaning": "血血液",
    "example": "This is the blood."
  },
  {
    "word": "blouse",
    "phonetic": "[blaʊz; u.S. blaʊs]",
    "root": "blouse (宽罩衫（妇女儿童穿的）短)",
    "meaning": "宽罩衫（妇女儿童穿的）短上衣",
    "example": "This is the blouse."
  },
  {
    "word": "blow",
    "phonetic": "[bləʊ]",
    "root": "blow (击打击)",
    "meaning": "击打击",
    "example": "This is the blow."
  },
  {
    "word": "blue",
    "phonetic": "[bluː]",
    "root": "blue (蓝色 a.蓝色的 a. )",
    "meaning": "蓝色 a.蓝色的 a. 悲伤的沮丧的",
    "example": "It looks blue."
  },
  {
    "word": "board",
    "phonetic": "[bɔːd]",
    "root": "board (木板布告牌委员会（政府的)",
    "meaning": "木板布告牌委员会（政府的）部 v. 上（船火车飞机）",
    "example": "This is the board."
  },
  {
    "word": "boat",
    "phonetic": "[bəʊt]",
    "root": "boat (小船小舟)",
    "meaning": "小船小舟",
    "example": "Look at the boat."
  },
  {
    "word": "boat--race",
    "phonetic": "[bəʊt-reɪs]",
    "root": "boat + race",
    "meaning": "划船比赛",
    "example": "I can see the boat--race."
  },
  {
    "word": "boating",
    "phonetic": "[ˈbəʊtɪŋ]",
    "root": "boating (划船（游玩）泛舟 bod)",
    "meaning": "划船（游玩）泛舟 body n. 身体",
    "example": "This is the boating."
  },
  {
    "word": "body--building",
    "phonetic": "[ˈbɔdɪ-ˈbɪldɪŋ]",
    "root": "body + building",
    "meaning": "健美",
    "example": "This is the body--building."
  },
  {
    "word": "boil",
    "phonetic": "[bɔɪl]",
    "root": "boil (沸腾烧开煮……)",
    "meaning": "沸腾烧开煮……",
    "example": "I boil it."
  },
  {
    "word": "bomb",
    "phonetic": "[bɔm]",
    "root": "bomb (炸弹 v. 轰炸)",
    "meaning": "炸弹 v. 轰炸",
    "example": "This is the bomb."
  },
  {
    "word": "bond",
    "phonetic": "[bɔnd]",
    "root": "bond (/v. 纽带联系使牢固)",
    "meaning": "/v. 纽带联系使牢固",
    "example": "I like the bond."
  },
  {
    "word": "bone",
    "phonetic": "[bəʊn]",
    "root": "bone (骨头骨质（复数bones)",
    "meaning": "骨头骨质（复数bones骨骼骨骸）",
    "example": "Look at the bone."
  },
  {
    "word": "bonus",
    "phonetic": "[ˈbəʊnəs]",
    "root": "bonus (津贴奖金红利)",
    "meaning": "津贴奖金红利",
    "example": "I like the bonus."
  },
  {
    "word": "book",
    "phonetic": "[bʊk]",
    "root": "book (书本子 v. 预定定（房)",
    "meaning": "书本子 v. 预定定（房间车票等）",
    "example": "I can see the book."
  },
  {
    "word": "bookcase",
    "phonetic": "[ˈbʊkkeɪs]",
    "root": "bookcase (书橱)",
    "meaning": "书橱",
    "example": "I can see the bookcase."
  },
  {
    "word": "bookmark",
    "phonetic": "[ˈbʊkmɑːk]",
    "root": "bookmark (书签)",
    "meaning": "书签",
    "example": "This is the bookmark."
  },
  {
    "word": "bookshop",
    "phonetic": "[ˈbʊkʃɔp]",
    "root": "bookshop (书店)",
    "meaning": "书店",
    "example": "I like the bookshop."
  },
  {
    "word": "bookstore",
    "phonetic": "[ˈbʊkstɔː(r)]",
    "root": "book(书) + store(商店)",
    "meaning": "书店",
    "example": "I bought a book at the bookstore."
  },
  {
    "word": "boom",
    "phonetic": "[buːm]",
    "root": "boom (/ v. 繁荣轰鸣激增)",
    "meaning": "/ v. 繁荣轰鸣激增",
    "example": "I like the boom."
  },
  {
    "word": "boot",
    "phonetic": "[buːt]",
    "root": "boot (长统靴靴)",
    "meaning": "长统靴靴",
    "example": "This is the boot."
  },
  {
    "word": "booth",
    "phonetic": "[buːð]",
    "root": "booth (岗（为某种用途而设的）亭)",
    "meaning": "岗（为某种用途而设的）亭或小隔间",
    "example": "This is the booth."
  },
  {
    "word": "border",
    "phonetic": "[ˈbɔːdə(r)]",
    "root": "border (边缘边境国界)",
    "meaning": "边缘边境国界",
    "example": "Look at the border."
  },
  {
    "word": "born",
    "phonetic": "[bɔːn]",
    "root": "born (出生)",
    "meaning": "出生",
    "example": "This is very born."
  },
  {
    "word": "borrow",
    "phonetic": "[ˈbɔrəʊ]",
    "root": "borrow (（向别人）借用借)",
    "meaning": "（向别人）借用借",
    "example": "We borrow it."
  },
  {
    "word": "boss",
    "phonetic": "[bɔs]",
    "root": "boss (领班老板)",
    "meaning": "领班老板",
    "example": "I can see the boss."
  },
  {
    "word": "botanical",
    "phonetic": "[bəˈtænɪk(ə)l]",
    "root": "botanical (植物学的)",
    "meaning": "植物学的",
    "example": "This is very botanical."
  },
  {
    "word": "botany",
    "phonetic": "[ˈbɔtənɪ]",
    "root": "botany (植物 植物学)",
    "meaning": "植物 植物学",
    "example": "I can see the botany."
  },
  {
    "word": "both",
    "phonetic": "[bəʊθ]",
    "root": "both (两双 pron. 两者双)",
    "meaning": "两双 pron. 两者双方",
    "example": "This is very both."
  },
  {
    "word": "bottle",
    "phonetic": "[ˈbɔt(ə)l]",
    "root": "bottle (瓶子)",
    "meaning": "瓶子",
    "example": "This is the bottle."
  },
  {
    "word": "bottom",
    "phonetic": "[ˈbɔtəm]",
    "root": "bottom (底部底)",
    "meaning": "底部底",
    "example": "I like the bottom."
  },
  {
    "word": "bounce",
    "phonetic": "[baʊns]",
    "root": "bounce (弹起蹦上下晃动)",
    "meaning": "弹起蹦上下晃动",
    "example": "I bounce it."
  },
  {
    "word": "bound",
    "phonetic": "[baʊnd]",
    "root": "bound (被束缚的被绑的有义务的 )",
    "meaning": "被束缚的被绑的有义务的 v.& n. 跳跃",
    "example": "It looks bound."
  },
  {
    "word": "boundary",
    "phonetic": "[ˈbaʊndərɪ]",
    "root": "bound(被束缚的被绑的有义务的 ) + -ary(...的/场所)",
    "meaning": "边界界限",
    "example": "This is the boundary."
  },
  {
    "word": "bow",
    "phonetic": "[bəʊ]",
    "root": "bow (& n. 鞠躬弯腰行礼)",
    "meaning": "& n. 鞠躬弯腰行礼",
    "example": "You can bow it."
  },
  {
    "word": "bowl",
    "phonetic": "[bəʊl]",
    "root": "bowl (碗)",
    "meaning": "碗",
    "example": "This is the bowl."
  },
  {
    "word": "bowling",
    "phonetic": "[ˈbəʊlɪŋ]",
    "root": "bowling (保龄球)",
    "meaning": "保龄球",
    "example": "Look at the bowling."
  },
  {
    "word": "box",
    "phonetic": "[bɔks]",
    "root": "box (盒子箱子)",
    "meaning": "盒子箱子",
    "example": "I like the box."
  },
  {
    "word": "boxing",
    "phonetic": "[ˈbɔksɪŋ]",
    "root": "boxing (拳击（运动）)",
    "meaning": "拳击（运动）",
    "example": "I like the boxing."
  },
  {
    "word": "boy",
    "phonetic": "[bɔɪ]",
    "root": "boy (男孩)",
    "meaning": "男孩",
    "example": "The boy is running."
  },
  {
    "word": "boycott",
    "phonetic": "[ˈbɔɪkɔt]",
    "root": "boycott (拒绝购买抵制)",
    "meaning": "拒绝购买抵制",
    "example": "I boycott it."
  },
  {
    "word": "brain",
    "phonetic": "[breɪn]",
    "root": "brain (脑（子）)",
    "meaning": "脑（子）",
    "example": "This is the brain."
  },
  {
    "word": "brake",
    "phonetic": "[breɪk]",
    "root": "brake (闸 vi. 刹车)",
    "meaning": "闸 vi. 刹车",
    "example": "I like the brake."
  },
  {
    "word": "branch",
    "phonetic": "[brɑːntʃ]",
    "root": "branch (树枝分枝分公司分店支部)",
    "meaning": "树枝分枝分公司分店支部",
    "example": "This is the branch."
  },
  {
    "word": "brand",
    "phonetic": "[brænd]",
    "root": "brand (品牌)",
    "meaning": "品牌",
    "example": "I like the brand."
  },
  {
    "word": "brave",
    "phonetic": "[breɪv]",
    "root": "brave (勇敢的)",
    "meaning": "勇敢的",
    "example": "It is very brave."
  },
  {
    "word": "bravery",
    "phonetic": "[ˈbreɪvərɪ]",
    "root": "bravery (勇气)",
    "meaning": "勇气",
    "example": "I like the bravery."
  },
  {
    "word": "bread",
    "phonetic": "[bred]",
    "root": "bread (面包)",
    "meaning": "面包",
    "example": "I eat bread for breakfast."
  },
  {
    "word": "break",
    "phonetic": "[breɪk]",
    "root": "break (间隙)",
    "meaning": "间隙",
    "example": "I like the break."
  },
  {
    "word": "breakfast",
    "phonetic": "[ˈbrekfəst]",
    "root": "break(打破) + fast(禁食)",
    "meaning": "早餐",
    "example": "I eat breakfast at seven."
  },
  {
    "word": "breakthrough",
    "phonetic": "[ˈbreɪkθruː]",
    "root": "breakthrough (重大进展突破)",
    "meaning": "重大进展突破",
    "example": "This is the breakthrough."
  },
  {
    "word": "breast",
    "phonetic": "[brest]",
    "root": "breast (乳房胸脯)",
    "meaning": "乳房胸脯",
    "example": "I can see the breast."
  },
  {
    "word": "breath",
    "phonetic": "[breθ]",
    "root": "breath (气息呼吸)",
    "meaning": "气息呼吸",
    "example": "Look at the breath."
  },
  {
    "word": "breathe",
    "phonetic": "[briːð]",
    "root": "breathe (呼吸)",
    "meaning": "呼吸",
    "example": "We breathe it."
  },
  {
    "word": "breathless",
    "phonetic": "[ˈbreθlɪs]",
    "root": "breath(气息呼吸) + -less(无...的)",
    "meaning": "气喘吁吁的上气不接下气的",
    "example": "This is very breathless."
  },
  {
    "word": "brewery",
    "phonetic": "[ˈbruːərɪ]",
    "root": "brewery (啤酒厂（公司）)",
    "meaning": "啤酒厂（公司）",
    "example": "This is the brewery."
  },
  {
    "word": "brick",
    "phonetic": "[brɪk]",
    "root": "brick (砖砖块)",
    "meaning": "砖砖块",
    "example": "I can see the brick."
  },
  {
    "word": "bride",
    "phonetic": "[braɪd]",
    "root": "bride (新娘)",
    "meaning": "新娘",
    "example": "This is the bride."
  },
  {
    "word": "bridegroom",
    "phonetic": "[ˈbraɪdɡruːm]",
    "root": "bridegroom (新郎)",
    "meaning": "新郎",
    "example": "Look at the bridegroom."
  },
  {
    "word": "bridge",
    "phonetic": "[brɪdʒ]",
    "root": "bridge (桥)",
    "meaning": "桥",
    "example": "I can see the bridge."
  },
  {
    "word": "brief",
    "phonetic": "[briːf]",
    "root": "brief (简洁的)",
    "meaning": "简洁的",
    "example": "It looks brief."
  },
  {
    "word": "bright",
    "phonetic": "[braɪt]",
    "root": "bright (明亮的聪明的)",
    "meaning": "明亮的聪明的",
    "example": "It looks bright."
  },
  {
    "word": "brilliant",
    "phonetic": "[ˈbrɪlɪənt]",
    "root": "brilliant (巧妙的使人印象深刻的技艺)",
    "meaning": "巧妙的使人印象深刻的技艺高的",
    "example": "It is brilliant."
  },
  {
    "word": "british",
    "phonetic": "[ˈbrɪtɪʃ]",
    "root": "british (英国的大不列颠的英国人的)",
    "meaning": "英国的大不列颠的英国人的",
    "example": "It is british."
  },
  {
    "word": "the british",
    "phonetic": "[ˈbrɪtɪʃ]",
    "root": "the(这(那)个 这(那)些) + british(英国人的)",
    "meaning": "英国国民大不列颠人",
    "example": "Look at the the british."
  },
  {
    "word": "broad",
    "phonetic": "[brɔːd]",
    "root": "broad (宽的宽大的)",
    "meaning": "宽的宽大的",
    "example": "It looks broad."
  },
  {
    "word": "broadcast",
    "phonetic": "[ˈbrɔːdkɑːst]",
    "root": "broadcast (广播节目)",
    "meaning": "广播节目",
    "example": "I can see the broadcast."
  },
  {
    "word": "brochure",
    "phonetic": "[brəʊˈʃə(r); (US) brəʊˈʃʊər]",
    "root": "brochure (资料（或广告）手册)",
    "meaning": "资料（或广告）手册",
    "example": "Look at the brochure."
  },
  {
    "word": "broken",
    "phonetic": "[ˈbrəʊkən]",
    "root": "broken (弄坏了的)",
    "meaning": "弄坏了的",
    "example": "This is very broken."
  },
  {
    "word": "broom",
    "phonetic": "[bruːm]",
    "root": "broom (扫帚)",
    "meaning": "扫帚",
    "example": "Sweep the floor with a broom."
  },
  {
    "word": "brother",
    "phonetic": "[ˈbrʌðə(r)]",
    "root": "brother (兄弟)",
    "meaning": "兄弟",
    "example": "My brother plays football."
  },
  {
    "word": "brotherhood",
    "phonetic": "[ˈbrʌðəhʊd]",
    "root": "brother(兄弟) + -hood(时期/身份/状态)",
    "meaning": "兄弟般的关系",
    "example": "Look at the brotherhood."
  },
  {
    "word": "brown",
    "phonetic": "[braʊn]",
    "root": "brown (褐色棕色 a. 褐色的棕)",
    "meaning": "褐色棕色 a. 褐色的棕色的",
    "example": "It looks brown."
  },
  {
    "word": "brunch",
    "phonetic": "[ˈbrʌntʃ]",
    "root": "brunch (早午饭（晚早饭）)",
    "meaning": "早午饭（晚早饭）",
    "example": "This is the brunch."
  },
  {
    "word": "brush",
    "phonetic": "[brʌʃ]",
    "root": "brush (刷擦 n. 刷子)",
    "meaning": "刷擦 n. 刷子",
    "example": "You can brush it."
  },
  {
    "word": "bucket",
    "phonetic": "[ˈbʌkɪt]",
    "root": "bucket (铲斗桶)",
    "meaning": "铲斗桶",
    "example": "This is the bucket."
  },
  {
    "word": "buddhism",
    "phonetic": "[ˈbʊdɪz(ə)m]",
    "root": "buddhism (佛教)",
    "meaning": "佛教",
    "example": "This is the buddhism."
  },
  {
    "word": "buddhist",
    "phonetic": "['budist]",
    "root": "buddhist (佛教徒)",
    "meaning": "佛教徒",
    "example": "I can see the buddhist."
  },
  {
    "word": "budget",
    "phonetic": "[ˈbʌdʒɪt]",
    "root": "budget (预算)",
    "meaning": "预算",
    "example": "I can see the budget."
  },
  {
    "word": "buffet",
    "phonetic": "[ˈbʊfeɪ; (US) bəˈfeɪ]",
    "root": "buffet (自助餐)",
    "meaning": "自助餐",
    "example": "This is the buffet."
  },
  {
    "word": "building",
    "phonetic": "[ˈbɪldɪŋ]",
    "root": "building (建筑物房屋大楼)",
    "meaning": "建筑物房屋大楼",
    "example": "Look at the building."
  },
  {
    "word": "bun",
    "phonetic": "[bʌn]",
    "root": "bun (馒头小甜面包)",
    "meaning": "馒头小甜面包",
    "example": "I like the bun."
  },
  {
    "word": "bunch",
    "phonetic": "[bʌntʃ]",
    "root": "bunch (串 束 扎 大量 大批)",
    "meaning": "串,束,扎,大量,大批",
    "example": "Look at the bunch."
  },
  {
    "word": "bungalow",
    "phonetic": "[ˈbʌŋɡələʊ]",
    "root": "bungalow (平房)",
    "meaning": "平房",
    "example": "I like the bungalow."
  },
  {
    "word": "burden",
    "phonetic": "[ˈbɜːd(ə)n]",
    "root": "burden (（义务责任的）重担负担)",
    "meaning": "（义务责任的）重担负担",
    "example": "This is the burden."
  },
  {
    "word": "bureaucratic",
    "phonetic": "[bjuəˌrəu'krætik]",
    "root": "bureaucratic (官僚的)",
    "meaning": "官僚的",
    "example": "It looks bureaucratic."
  },
  {
    "word": "burglar",
    "phonetic": "[ˈbɜːɡlə(r)]",
    "root": "burglar (入室窃贼)",
    "meaning": "入室窃贼",
    "example": "I can see the burglar."
  },
  {
    "word": "burial",
    "phonetic": "[ˈberɪəl]",
    "root": "burial (埋葬)",
    "meaning": "埋葬",
    "example": "I can see the burial."
  },
  {
    "word": "burst",
    "phonetic": "[ˈbɜːst]",
    "root": "burst (突然发生 突然发作)",
    "meaning": "突然发生 突然发作",
    "example": "I burst it."
  },
  {
    "word": "bury",
    "phonetic": "[ˈberɪ]",
    "root": "bury (埋葬)",
    "meaning": "埋葬",
    "example": "You can bury it."
  },
  {
    "word": "bus",
    "phonetic": "[bʌs]",
    "root": "bus (公共汽车)",
    "meaning": "公共汽车",
    "example": "We go to school by bus."
  },
  {
    "word": "bush",
    "phonetic": "[bʊʃ]",
    "root": "bush (灌木丛矮树丛)",
    "meaning": "灌木丛矮树丛",
    "example": "Look at the bush."
  },
  {
    "word": "business",
    "phonetic": "[ˈbɪznɪs]",
    "root": "business (（本分）工作职业职责生意)",
    "meaning": "（本分）工作职业职责生意交易事业",
    "example": "Look at the business."
  },
  {
    "word": "busy",
    "phonetic": "[ˈbɪzɪ]",
    "root": "busy (忙（碌）的)",
    "meaning": "忙（碌）的",
    "example": "I am busy now."
  },
  {
    "word": "but",
    "phonetic": "[bət, bʌt]",
    "root": "but (但是可是 prep. 除)",
    "meaning": "但是可是 prep. 除了, 除……外",
    "example": "I like it but it is small."
  },
  {
    "word": "butcher",
    "phonetic": "['bʊtʃə]",
    "root": "butcher (肉店屠夫 屠宰（动物）残)",
    "meaning": "vt. 肉店屠夫 屠宰（动物）残杀（人）",
    "example": "I like the butcher."
  },
  {
    "word": "butter",
    "phonetic": "[ˈbʌtə(r)]",
    "root": "butter (黄油奶油)",
    "meaning": "黄油奶油",
    "example": "Look at the butter."
  },
  {
    "word": "butterfly",
    "phonetic": "[ˈbʌtəflaɪ]",
    "root": "butterfly (蝴蝶)",
    "meaning": "蝴蝶",
    "example": "I like the butterfly."
  },
  {
    "word": "button",
    "phonetic": "[ˈbʌt(ə)n]",
    "root": "button (纽扣（电铃等的）按钮 v)",
    "meaning": "纽扣（电铃等的）按钮 v. 扣（纽扣） ",
    "example": "This is the button."
  },
  {
    "word": "by",
    "phonetic": "[baɪ]",
    "root": "by (靠近在…旁在…时间不迟于)",
    "meaning": "靠近在…旁在…时间不迟于被用由乘（车）",
    "example": "I go to school by bus."
  },
  {
    "word": "bye",
    "phonetic": "[baɪ]",
    "root": "bye (再见)",
    "meaning": "再见",
    "example": "Bye, see you later."
  },
  {
    "word": "cab",
    "phonetic": "[kæb]",
    "root": "cab (（美）出租车)",
    "meaning": "（美）出租车",
    "example": "Look at the cab."
  },
  {
    "word": "cabbage",
    "phonetic": "[ˈkæbɪdʒ]",
    "root": "cabbage (卷心菜洋白菜)",
    "meaning": "卷心菜洋白菜",
    "example": "I can see the cabbage."
  },
  {
    "word": "cafeteria",
    "phonetic": "[kæfɪˈtɪərɪə]",
    "root": "cafeteria (自助餐厅)",
    "meaning": "自助餐厅",
    "example": "Look at the cafeteria."
  },
  {
    "word": "cage",
    "phonetic": "[keɪdʒ]",
    "root": "cage (笼鸟笼)",
    "meaning": "笼鸟笼",
    "example": "Look at the cage."
  },
  {
    "word": "calculate",
    "phonetic": "[ˈkælkjʊleɪt]",
    "root": "calculate (计算核算推测)",
    "meaning": "计算核算推测",
    "example": "You can calculate it."
  },
  {
    "word": "cake",
    "phonetic": "[keɪk]",
    "root": "cake (蛋糕糕点饼)",
    "meaning": "蛋糕糕点饼",
    "example": "Look at the cake."
  },
  {
    "word": "call",
    "phonetic": "[kɔːl]",
    "root": "call (喊叫电话通话 v. 称呼)",
    "meaning": "喊叫电话通话 v. 称呼呼唤喊叫",
    "example": "Call me tonight."
  },
  {
    "word": "calm",
    "phonetic": "[kɑːm; (US) kɑːlm]",
    "root": "calm (镇静 沉着的 v.镇静沉)",
    "meaning": "镇静,沉着的 v.镇静沉着",
    "example": "It is calm."
  },
  {
    "word": "camel",
    "phonetic": "[ˈkæm(ə)l]",
    "root": "camel (骆驼)",
    "meaning": "骆驼",
    "example": "This is the camel."
  },
  {
    "word": "camera",
    "phonetic": "[ˈkæmərə]",
    "root": "camera (照相机摄像机)",
    "meaning": "照相机摄像机",
    "example": "I can see the camera."
  },
  {
    "word": "camp",
    "phonetic": "[kæmp]",
    "root": "camp (（夏令）营 vi.野营 )",
    "meaning": "（夏令）营 vi.野营,宿营",
    "example": "I can see the camp."
  },
  {
    "word": "campaign",
    "phonetic": "[kæmˈpeɪn]",
    "root": "campaign (运动战役)",
    "meaning": "运动战役",
    "example": "Look at the campaign."
  },
  {
    "word": "canadian",
    "phonetic": "[kəˈneɪdɪən]",
    "root": "canadian (加拿大的加拿大人的 n.)",
    "meaning": "加拿大的加拿大人的 n. 加拿大人",
    "example": "It is canadian."
  },
  {
    "word": "canal",
    "phonetic": "[kəˈnæl]",
    "root": "can(能 会 可能) + -al(...的)",
    "meaning": "运河水道",
    "example": "I like the canal."
  },
  {
    "word": "cancel",
    "phonetic": "[ˈkæns(ə)l]",
    "root": "cancel (取消)",
    "meaning": "取消",
    "example": "You can cancel it."
  },
  {
    "word": "cance",
    "phonetic": "[ˈkænsə(r)]",
    "root": "cance (癌)",
    "meaning": "n. 癌",
    "example": "This is the cance."
  },
  {
    "word": "candidate",
    "phonetic": "[ˈkændɪdət; (US) ˈkændɪdeɪt]",
    "root": "candidate (候选人申请人)",
    "meaning": "候选人申请人",
    "example": "I like the candidate."
  },
  {
    "word": "candle",
    "phonetic": "[ˈkænd(ə)l]",
    "root": "candle (蜡烛)",
    "meaning": "蜡烛",
    "example": "I can see the candle."
  },
  {
    "word": "candy",
    "phonetic": "[ˈkændɪ]",
    "root": "candy (糖果)",
    "meaning": "糖果",
    "example": "I can see the candy."
  },
  {
    "word": "canteen",
    "phonetic": "[kænˈtiːn]",
    "root": "canteen (餐厅食堂)",
    "meaning": "餐厅食堂",
    "example": "This is the canteen."
  },
  {
    "word": "cap",
    "phonetic": "[kæp]",
    "root": "cap (（无檐的或仅在前面有檐的)",
    "meaning": "（无檐的或仅在前面有檐的）帽子（瓶子的）盖（钢笔等的）笔套",
    "example": "This is the cap."
  },
  {
    "word": "capital",
    "phonetic": "[ˈkæpɪt(ə)l]",
    "root": "词根 cap(拿/取)",
    "meaning": "首都.省会.大写资本",
    "example": "Look at the capital."
  },
  {
    "word": "capsule",
    "phonetic": "[ˈkæpsjuːl; (US) ˈkæpsl]",
    "root": "词根 cap(拿/取)",
    "meaning": "（药）胶囊",
    "example": "I can see the capsule."
  },
  {
    "word": "captain",
    "phonetic": "[ˈkæptɪn]",
    "root": "词根 cap(拿/取)",
    "meaning": "（海军）上校船长舰长队长",
    "example": "Look at the captain."
  },
  {
    "word": "caption",
    "phonetic": "[ˈkæpʃ(ə)n]",
    "root": "cap(无边帽) + -tion(名词后缀（行为/状态）)",
    "meaning": "（图片漫画等的）说明文字",
    "example": "This is the caption."
  },
  {
    "word": "car",
    "phonetic": "[kɑː(r)]",
    "root": "car (汽车小卧车)",
    "meaning": "汽车小卧车",
    "example": "Look at the car."
  },
  {
    "word": "carbon",
    "phonetic": "[ˈkɑːbən]",
    "root": "carbon (碳)",
    "meaning": "碳",
    "example": "I can see the carbon."
  },
  {
    "word": "card",
    "phonetic": "[kɑːd]",
    "root": "card (卡片名片纸牌)",
    "meaning": "卡片名片纸牌",
    "example": "Look at the card."
  },
  {
    "word": "care",
    "phonetic": "[keə(r)]",
    "root": "care (照料保护小心v. 介意…)",
    "meaning": "照料保护小心v. 介意……在乎关心",
    "example": "I can see the care."
  },
  {
    "word": "careful",
    "phonetic": "[ˈkeəfʊl]",
    "root": "care(介意 在乎 关心) + -ful(充满...的)",
    "meaning": "小心仔细谨慎的",
    "example": "It is very careful."
  },
  {
    "word": "careless",
    "phonetic": "[ˈkeəlɪs]",
    "root": "care(介意 在乎 关心) + -less(无...的)",
    "meaning": "粗心的漫不经心的",
    "example": "It looks careless."
  },
  {
    "word": "carpenter",
    "phonetic": "[ˈkɑːpɪntə(r)]",
    "root": "carpenter (木工木匠)",
    "meaning": "木工木匠",
    "example": "Look at the carpenter."
  },
  {
    "word": "carpet",
    "phonetic": "[ˈkɑːpɪt]",
    "root": "carpet (地毯)",
    "meaning": "地毯",
    "example": "I like the carpet."
  },
  {
    "word": "carriage",
    "phonetic": "[ˈkærɪdʒ]",
    "root": "carriage (四轮马车 （火车）客车厢)",
    "meaning": "四轮马车;（火车）客车厢",
    "example": "Look at the carriage."
  },
  {
    "word": "carrier",
    "phonetic": "[ˈkærɪə(r)]",
    "root": "carrier (搬运者媒介 （自行车等的)",
    "meaning": "搬运者媒介;（自行车等的）置物架（车的）货架",
    "example": "Look at the carrier."
  },
  {
    "word": "carrot",
    "phonetic": "[ˈkærət]",
    "root": "carrot (胡萝卜)",
    "meaning": "胡萝卜",
    "example": "The rabbit likes carrots."
  },
  {
    "word": "carry",
    "phonetic": "[ˈkærɪ]",
    "root": "carry (拿搬带提抬背抱运等)",
    "meaning": "拿搬带提抬背抱运等",
    "example": "I carry the bag."
  },
  {
    "word": "cartoon",
    "phonetic": "[kɑːˈtuːn]",
    "root": "cartoon (动画片卡通漫画)",
    "meaning": "动画片卡通漫画",
    "example": "This is the cartoon."
  },
  {
    "word": "carve",
    "phonetic": "[kɑːv]",
    "root": "carve (刻雕刻)",
    "meaning": "刻雕刻",
    "example": "Please carve it."
  },
  {
    "word": "case",
    "phonetic": "[keɪs]",
    "root": "case (情况病例案件真相 n. )",
    "meaning": "情况病例案件真相 n. 箱盒容器",
    "example": "Look at the case."
  },
  {
    "word": "cash",
    "phonetic": "[kæʃ]",
    "root": "cash (现金现钞 v. 兑现)",
    "meaning": "现金现钞 v. 兑现",
    "example": "I like the cash."
  },
  {
    "word": "cassettle",
    "phonetic": "[kæ'set]",
    "root": "cassettle (磁带)",
    "meaning": "磁带",
    "example": "Look at the cassettle."
  },
  {
    "word": "castle",
    "phonetic": "[ˈkɑːs(ə)l; (US) ˈkæsl]",
    "root": "castle (城堡)",
    "meaning": "城堡",
    "example": "Look at the castle."
  },
  {
    "word": "casual",
    "phonetic": "[ˈkæʒʊəl]",
    "root": "casual (漫不经心的不经意的非正式)",
    "meaning": "漫不经心的不经意的非正式的",
    "example": "It is casual."
  },
  {
    "word": "cat",
    "phonetic": "[kæt]",
    "root": "cat (猫 )",
    "meaning": "猫 ",
    "example": "This is the cat."
  },
  {
    "word": "catalogue",
    "phonetic": "['kætəlɔg]",
    "root": "catalogue (目录)",
    "meaning": "目录",
    "example": "I can see the catalogue."
  },
  {
    "word": "catastrophe",
    "phonetic": "[kəˈtæstrəfɪ]",
    "root": "catastrophe (灾难灾祸不幸事件)",
    "meaning": "灾难灾祸不幸事件",
    "example": "Look at the catastrophe."
  },
  {
    "word": "category",
    "phonetic": "[ˈkætɪɡərɪ]",
    "root": "category (类别种类)",
    "meaning": "类别种类",
    "example": "This is the category."
  },
  {
    "word": "cater",
    "phonetic": "[ˈkeɪtə(r)]",
    "root": "cat(猫) + -er(人/物/工具)",
    "meaning": "提供饮食承办酒席",
    "example": "Please cater it."
  },
  {
    "word": "catholic",
    "phonetic": "[ˈkæθəlɪk]",
    "root": "catholic (天主教的)",
    "meaning": "天主教的",
    "example": "This is very catholic."
  },
  {
    "word": "cathedral",
    "phonetic": "[kəˈθiːdr(ə)l]",
    "root": "cathedral (大教堂（天主教）)",
    "meaning": "大教堂（天主教）",
    "example": "Look at the cathedral."
  },
  {
    "word": "cattle",
    "phonetic": "[ˈkæt(ə)l]",
    "root": "cattle (牛（总称）家畜)",
    "meaning": "牛（总称）家畜",
    "example": "I like the cattle."
  },
  {
    "word": "cause",
    "phonetic": "[kɔːz]",
    "root": "cause (原因起因 vt. 促使引)",
    "meaning": "原因起因 vt. 促使引起使发生",
    "example": "I can see the cause."
  },
  {
    "word": "caution",
    "phonetic": "[ˈkɔːʃ(ə)n]",
    "root": "caution (谨慎小心警告)",
    "meaning": "谨慎小心警告",
    "example": "I like the caution."
  },
  {
    "word": "cautious",
    "phonetic": "[ˈkɔːʃəs]",
    "root": "cautious (小心的谨慎的)",
    "meaning": "小心的谨慎的",
    "example": "This is very cautious."
  },
  {
    "word": "cave",
    "phonetic": "[keɪv]",
    "root": "cave (洞穴地窖)",
    "meaning": "洞穴地窖",
    "example": "I can see the cave."
  },
  {
    "word": "ceiling",
    "phonetic": "[ˈsiːlɪŋ]",
    "root": "ceiling (天花板顶棚)",
    "meaning": "天花板顶棚",
    "example": "I can see the ceiling."
  },
  {
    "word": "celebrate",
    "phonetic": "[ˈselɪbreɪt]",
    "root": "celebrate (庆祝)",
    "meaning": "庆祝",
    "example": "Please celebrate it."
  },
  {
    "word": "celebration",
    "phonetic": "[selɪˈbreɪʃ(ə)n]",
    "root": "celebration (庆祝庆祝会)",
    "meaning": "庆祝庆祝会",
    "example": "This is the celebration."
  },
  {
    "word": "cell",
    "phonetic": "[sel]",
    "root": "cell (（监狱的）单人牢房（修道)",
    "meaning": "（监狱的）单人牢房（修道院等的）单人小室（蜂巢的）小蜂窝蜂房［生物］ 细胞",
    "example": "This is the cell."
  },
  {
    "word": "cellar",
    "phonetic": "[ˈselə(r)]",
    "root": "cellar (地窖地下储藏室)",
    "meaning": "地窖地下储藏室",
    "example": "I like the cellar."
  },
  {
    "word": "cent",
    "phonetic": "[sent]",
    "root": "cent (美分（100 cents)",
    "meaning": "美分（100 cents = 1 dollar）",
    "example": "Look at the cent."
  },
  {
    "word": "centigrade",
    "phonetic": "[ˈsentɪɡreɪd]",
    "root": "centigrade (摄氏的)",
    "meaning": "摄氏的",
    "example": "It looks centigrade."
  },
  {
    "word": "central",
    "phonetic": "[ˈsentr(ə)l]",
    "root": "central (中心中央主要的)",
    "meaning": "中心中央主要的",
    "example": "This is very central."
  },
  {
    "word": "century",
    "phonetic": "[ˈsentʃərɪ]",
    "root": "century (世纪百年)",
    "meaning": "世纪百年",
    "example": "Look at the century."
  },
  {
    "word": "ceremony",
    "phonetic": "[ˈserɪmənɪ]",
    "root": "ceremony (典礼仪式礼节)",
    "meaning": "典礼仪式礼节",
    "example": "This is the ceremony."
  },
  {
    "word": "certain",
    "phonetic": "[ˈsɜːt(ə)n]",
    "root": "certain (（未指明真实名称的）某…)",
    "meaning": "（未指明真实名称的）某…确定的无疑的一定会…",
    "example": "It looks certain."
  },
  {
    "word": "certainly",
    "phonetic": "[ˈsɜːtənlɪ]",
    "root": "certain(（未指明真实名称的）某…) + -ly(副词（...地）)",
    "meaning": "当然一定无疑",
    "example": "He ran certainly."
  },
  {
    "word": "certificate",
    "phonetic": "[səˈtɪfɪkət]",
    "root": "certificate (证明证明书)",
    "meaning": "证明证明书",
    "example": "I like the certificate."
  },
  {
    "word": "chain",
    "phonetic": "[tʃeɪn]",
    "root": "chain (链 链条)",
    "meaning": "链 链条",
    "example": "I can see the chain."
  },
  {
    "word": "chair",
    "phonetic": "[tʃeə(r)]",
    "root": "chair (椅子)",
    "meaning": "椅子",
    "example": "Sit on the chair."
  },
  {
    "word": "chalk",
    "phonetic": "[tʃɔːk]",
    "root": "chalk (粉笔)",
    "meaning": "粉笔",
    "example": "I like the chalk."
  },
  {
    "word": "challenge",
    "phonetic": "[ˈtʃælɪndʒ]",
    "root": "challenge (挑战(性))",
    "meaning": "挑战(性)",
    "example": "I like the challenge."
  },
  {
    "word": "challenging",
    "phonetic": "[ˈtʃælɪndʒɪŋ]",
    "root": "challenging (具有挑战性的)",
    "meaning": "具有挑战性的",
    "example": "It is very challenging."
  },
  {
    "word": "champion",
    "phonetic": "[ˈtʃæmpɪən]",
    "root": "champion (冠军优胜者)",
    "meaning": "冠军优胜者",
    "example": "I can see the champion."
  },
  {
    "word": "chance",
    "phonetic": "[tʃɑːns; (US) tʃæns]",
    "root": "chance (机会可能性)",
    "meaning": "机会可能性",
    "example": "Look at the chance."
  },
  {
    "word": "changeable",
    "phonetic": "[ˈtʃeɪndʒəb(ə)l]",
    "root": "change(变化 变更 改变) + -able(可...的)",
    "meaning": "易变的变化无常的",
    "example": "It looks changeable."
  },
  {
    "word": "change",
    "phonetic": "[tʃeɪndʒ]",
    "root": "change (零钱找头v. 改变变化更)",
    "meaning": "零钱找头v. 改变变化更换兑换",
    "example": "Look at the change."
  },
  {
    "word": "channel",
    "phonetic": "[ˈtʃæn(ə)l]",
    "root": "channel (频道通道水渠)",
    "meaning": "频道通道水渠",
    "example": "I like the channel."
  },
  {
    "word": "chant",
    "phonetic": "[tʃɑːnt]",
    "root": "chant (/ n.反复呼喊)",
    "meaning": "/ n.反复呼喊",
    "example": "You can chant it."
  },
  {
    "word": "chaos",
    "phonetic": "[ˈkeɪɔs]",
    "root": "chaos (混乱杂乱紊乱)",
    "meaning": "混乱杂乱紊乱",
    "example": "Look at the chaos."
  },
  {
    "word": "character",
    "phonetic": "[ˈkærɪktə(r)]",
    "root": "character (（汉）字.字体品格)",
    "meaning": "（汉）字.字体品格",
    "example": "I can see the character."
  },
  {
    "word": "characteristic",
    "phonetic": "[kærɪktəˈrɪstɪk]",
    "root": "characteristic (典型的独特的)",
    "meaning": "典型的独特的",
    "example": "It is characteristic."
  },
  {
    "word": "charge",
    "phonetic": "[tʃɑːdʒ]",
    "root": "charge (要求收费索价将(电池)充)",
    "meaning": "要求收费索价将(电池)充电 n. 费用价钱",
    "example": "I charge it."
  },
  {
    "word": "chapter",
    "phonetic": "[ˈtʃæptə(r)]",
    "root": "chapter (章)",
    "meaning": "章",
    "example": "I can see the chapter."
  },
  {
    "word": "chart",
    "phonetic": "[tʃɑːt]",
    "root": "chart (图表航海图)",
    "meaning": "图表航海图",
    "example": "This is the chart."
  },
  {
    "word": "cheap",
    "phonetic": "[tʃiːp]",
    "root": "cheap (便宜的贱)",
    "meaning": "便宜的贱",
    "example": "It is cheap."
  },
  {
    "word": "cheat",
    "phonetic": "[tʃiːt]",
    "root": "cheat (& v. 骗取哄骗作弊)",
    "meaning": "& v. 骗取哄骗作弊",
    "example": "I like the cheat."
  },
  {
    "word": "check",
    "phonetic": "[tʃek]",
    "root": "check (检查批改 vt. 校对核)",
    "meaning": "检查批改 vt. 校对核对 检查批改",
    "example": "Look at the check."
  },
  {
    "word": "cheek",
    "phonetic": "[tʃiːk]",
    "root": "cheek (面颊脸蛋)",
    "meaning": "面颊脸蛋",
    "example": "This is the cheek."
  },
  {
    "word": "cheer",
    "phonetic": "[tʃɪə(r)]",
    "root": "cheer (& vi.欢呼 喝彩)",
    "meaning": "& vi.欢呼 喝彩",
    "example": "I can see the cheer."
  },
  {
    "word": "cheerful",
    "phonetic": "[ˈtʃɪəfʊl]",
    "root": "cheer(& vi.欢呼 喝彩) + -ful(充满...的)",
    "meaning": "兴高采烈的快活的",
    "example": "It is very cheerful."
  },
  {
    "word": "cheers",
    "phonetic": "[tʃɪə(r)]",
    "root": "cheers (干杯(口)谢谢再见)",
    "meaning": "干杯(口)谢谢再见",
    "example": "This is the cheers."
  },
  {
    "word": "cheese",
    "phonetic": "[tʃiːz]",
    "root": "cheese (奶酪)",
    "meaning": "奶酪",
    "example": "I like the cheese."
  },
  {
    "word": "chef",
    "phonetic": "[ʃef]",
    "root": "chef (厨师长主厨)",
    "meaning": "厨师长主厨",
    "example": "This is the chef."
  },
  {
    "word": "chemical",
    "phonetic": "[ˈkemɪk(ə)l]",
    "root": "chemical (化学的 n. 化学品)",
    "meaning": "化学的 n. 化学品",
    "example": "It looks chemical."
  },
  {
    "word": "chemist",
    "phonetic": "[ˈkemɪst]",
    "root": "chemist (药剂师化学家)",
    "meaning": "药剂师化学家",
    "example": "I can see the chemist."
  },
  {
    "word": "chemistry",
    "phonetic": "[ˈkemɪstrɪ]",
    "root": "chemistry (化学)",
    "meaning": "化学",
    "example": "Look at the chemistry."
  },
  {
    "word": "chess",
    "phonetic": "[tʃes]",
    "root": "chess (棋)",
    "meaning": "棋",
    "example": "Look at the chess."
  },
  {
    "word": "chest",
    "phonetic": "[tʃest]",
    "root": "chest (箱子盒子胸部)",
    "meaning": "箱子盒子胸部",
    "example": "I can see the chest."
  },
  {
    "word": "chew",
    "phonetic": "[tʃuː]",
    "root": "chew (咀嚼)",
    "meaning": "咀嚼",
    "example": "Please chew it."
  },
  {
    "word": "chick",
    "phonetic": "[tʃɪk]",
    "root": "chick (小鸡)",
    "meaning": "小鸡",
    "example": "Look at the chick."
  },
  {
    "word": "chicken",
    "phonetic": "[ˈtʃɪkən]",
    "root": "chick(小鸡) + -en(使成为/...的)",
    "meaning": "鸡鸡肉",
    "example": "I can see the chicken."
  },
  {
    "word": "chief",
    "phonetic": "[tʃiːf]",
    "root": "chief (主要 首要的 n.领导头)",
    "meaning": "主要,首要的 n.领导头",
    "example": "This is very chief."
  },
  {
    "word": "childhood",
    "phonetic": "[ˈtʃaɪldhʊd]",
    "root": "child(小孩) + -hood(时期/身份/状态)",
    "meaning": "幼年时代童年",
    "example": "Look at the childhood."
  },
  {
    "word": "chimney",
    "phonetic": "[ˈtʃɪmnɪ]",
    "root": "chimney (烟囱烟筒)",
    "meaning": "烟囱烟筒",
    "example": "I can see the chimney."
  },
  {
    "word": "chinese",
    "phonetic": "[tʃaɪˈniːz]",
    "root": "chinese (中国的中国人的中国话的汉)",
    "meaning": "中国的中国人的中国话的汉语的 n.中国人中国话汉语中文",
    "example": "This is very chinese."
  },
  {
    "word": "chips",
    "phonetic": "[tʃɪp]",
    "root": "chips ((pl.)炸土豆条（片）)",
    "meaning": "(pl.)炸土豆条（片）",
    "example": "I like the chips."
  },
  {
    "word": "chocolate",
    "phonetic": "[ˈtʃɔklət]",
    "root": "chocolate (巧克力)",
    "meaning": "巧克力",
    "example": "Look at the chocolate."
  },
  {
    "word": "choice",
    "phonetic": "[tʃɔɪs]",
    "root": "choice (选择抉择)",
    "meaning": "选择抉择",
    "example": "I can see the choice."
  },
  {
    "word": "choir",
    "phonetic": "[ˈkwaɪə(r)]",
    "root": "choir (合唱团教堂的唱诗班)",
    "meaning": "合唱团教堂的唱诗班",
    "example": "I like the choir."
  },
  {
    "word": "choke",
    "phonetic": "[tʃəʊk]",
    "root": "choke (& v. 窒息)",
    "meaning": "& v. 窒息",
    "example": "Look at the choke."
  },
  {
    "word": "chopsticks",
    "phonetic": "[ˈtʃɔpstɪks]",
    "root": "chopstick(筷子) + -s(复数)",
    "meaning": "筷子",
    "example": "We eat with chopsticks."
  },
  {
    "word": "chorus",
    "phonetic": "[ˈkɔːrəs]",
    "root": "chorus (合唱曲歌咏队)",
    "meaning": "合唱曲歌咏队",
    "example": "This is the chorus."
  },
  {
    "word": "christian",
    "phonetic": "[ˈkrɪstɪən]",
    "root": "christian (基督教徒和天主教徒的总称)",
    "meaning": "基督教徒和天主教徒的总称",
    "example": "I can see the christian."
  },
  {
    "word": "christmas",
    "phonetic": "[ˈkrɪsməs]",
    "root": "christmas (圣诞节（12月25日）)",
    "meaning": "圣诞节（12月25日）",
    "example": "This is the christmas."
  },
  {
    "word": "church",
    "phonetic": "[tʃɜːtʃ]",
    "root": "church (教堂教会)",
    "meaning": "教堂教会",
    "example": "I like the church."
  },
  {
    "word": "cigar",
    "phonetic": "[sɪˈɡɑː(r)]",
    "root": "cigar (雪茄烟)",
    "meaning": "雪茄烟",
    "example": "This is the cigar."
  },
  {
    "word": "cigarette",
    "phonetic": "[sɪɡəˈret]",
    "root": "cigarette (纸烟香烟)",
    "meaning": "纸烟香烟",
    "example": "This is the cigarette."
  },
  {
    "word": "cinema",
    "phonetic": "[ˈsɪnəmə]",
    "root": "cinema (电影院电影)",
    "meaning": "电影院电影",
    "example": "I can see the cinema."
  },
  {
    "word": "circle",
    "phonetic": "[ˈsɜːk(ə)l]",
    "root": "circle (/vt. 圆圈 将…圈起)",
    "meaning": "/vt. 圆圈 将…圈起来",
    "example": "Look at the circle."
  },
  {
    "word": "circuit",
    "phonetic": "[ˈsɜːkɪt]",
    "root": "circuit (环形路线巡回赛)",
    "meaning": "环形路线巡回赛",
    "example": "I can see the circuit."
  },
  {
    "word": "circulate",
    "phonetic": "[ˈsɜːkjʊleɪt]",
    "root": "circulate (（液体或气体）环流循环)",
    "meaning": "（液体或气体）环流循环",
    "example": "I circulate it."
  },
  {
    "word": "circumstance",
    "phonetic": "[ˈsɜːkəmstəns]",
    "root": "circumstance (条件 环境 状况)",
    "meaning": "条件,环境,状况",
    "example": "I like the circumstance."
  },
  {
    "word": "circus",
    "phonetic": "[ˈsɜːkəs]",
    "root": "circus (马戏团)",
    "meaning": "马戏团",
    "example": "I can see the circus."
  },
  {
    "word": "citizen",
    "phonetic": "[ˈsɪtɪz(ə)n]",
    "root": "citizen (公民居民)",
    "meaning": "公民居民",
    "example": "Look at the citizen."
  },
  {
    "word": "city",
    "phonetic": "[ˈsɪtɪ]",
    "root": "city (市城市都市)",
    "meaning": "市城市都市",
    "example": "I like the city."
  },
  {
    "word": "civil",
    "phonetic": "[ˈsɪv(ə)l]",
    "root": "civil (国内的平民（非军人）的民)",
    "meaning": "国内的平民（非军人）的民用的",
    "example": "It is civil."
  },
  {
    "word": "civilian",
    "phonetic": "[sɪˈvɪlɪən]",
    "root": "civil(国内的平民（非军人）的民) + -ian(人)",
    "meaning": "平民老百姓",
    "example": "I like the civilian."
  },
  {
    "word": "civilization",
    "phonetic": "[sɪvɪlaɪˈzeɪʃ(ə)n; (US) sɪvəlɪˈzeɪʃən]",
    "root": "civilization (文明)",
    "meaning": "文明",
    "example": "I can see the civilization."
  },
  {
    "word": "clap",
    "phonetic": "[klæp]",
    "root": "clap (拍手鼓掌)",
    "meaning": "拍手鼓掌",
    "example": "I clap it."
  },
  {
    "word": "clarify",
    "phonetic": "[ˈklærɪfaɪ]",
    "root": "clarify (澄清阐明)",
    "meaning": "澄清阐明",
    "example": "You can clarify it."
  },
  {
    "word": "class",
    "phonetic": "[klɑːs; (US) klæs]",
    "root": "class (（学校的）班年级课)",
    "meaning": "（学校的）班年级课",
    "example": "Look at the class."
  },
  {
    "word": "classic",
    "phonetic": "[ˈklæsɪk]",
    "root": "class((学校里的)班级 年级) + -ic(...的)",
    "meaning": "一流的典型的有代表性的",
    "example": "It looks classic."
  },
  {
    "word": "classical",
    "phonetic": "[ˈklæsɪk(ə)l]",
    "root": "classic(一流的典型的有代表性的) + -al(...的)",
    "meaning": "传统的古典的",
    "example": "This is very classical."
  },
  {
    "word": "classify",
    "phonetic": "[ˈklæsɪfaɪ]",
    "root": "class((学校里的)班级 年级) + -ify(使...化)",
    "meaning": "分类归类",
    "example": "I classify it."
  },
  {
    "word": "classmate",
    "phonetic": "[ˈklɑːsmeɪt]",
    "root": "class(班级) + mate(同伴)",
    "meaning": "同班同学",
    "example": "He is my classmate."
  },
  {
    "word": "classroom",
    "phonetic": "[ˈklɑːsruːm]",
    "root": "class(班级) + room(房间)",
    "meaning": "教室",
    "example": "We study in the classroom."
  },
  {
    "word": "claw",
    "phonetic": "[klɔː]",
    "root": "claw (爪)",
    "meaning": "爪",
    "example": "I like the claw."
  },
  {
    "word": "clay",
    "phonetic": "[kleɪ]",
    "root": "clay (黏土陶土)",
    "meaning": "黏土陶土",
    "example": "I can see the clay."
  },
  {
    "word": "clean",
    "phonetic": "[kliːn]",
    "root": "clean (弄干净擦干净 a. 清洁)",
    "meaning": "弄干净擦干净 a. 清洁的干净的",
    "example": "This is very clean."
  },
  {
    "word": "cleaner",
    "phonetic": "[kliːnə(r)]",
    "root": "clean(干净的) + -er(人/物/工具)",
    "meaning": "清洁工.,清洁器.,清洁剂",
    "example": "This is the cleaner."
  },
  {
    "word": "clear",
    "phonetic": "[klɪə(r)]",
    "root": "clear (清晰明亮的清楚的)",
    "meaning": "清晰明亮的清楚的",
    "example": "This is very clear."
  },
  {
    "word": "clearly",
    "phonetic": "[ˈklɪəlɪ]",
    "root": "clear(清晰明亮的清楚的) + -ly(副词（...地）)",
    "meaning": "清楚地无疑地",
    "example": "They worked clearly."
  },
  {
    "word": "clerk",
    "phonetic": "[klɑːk; (US) klərk]",
    "root": "clerk (书记员办事员职员)",
    "meaning": "书记员办事员职员",
    "example": "I can see the clerk."
  },
  {
    "word": "clever",
    "phonetic": "[ˈklevə(r)]",
    "root": "clever (聪明的伶俐的)",
    "meaning": "聪明的伶俐的",
    "example": "It is clever."
  },
  {
    "word": "click",
    "phonetic": "[klɪk]",
    "root": "click (点击（计算机用语）)",
    "meaning": "点击（计算机用语）",
    "example": "I click it."
  },
  {
    "word": "climate",
    "phonetic": "[ˈklaɪmɪt]",
    "root": "climate (气候)",
    "meaning": "气候",
    "example": "I can see the climate."
  },
  {
    "word": "climb",
    "phonetic": "[klaɪm]",
    "root": "climb (爬攀登)",
    "meaning": "爬攀登",
    "example": "We climb it."
  },
  {
    "word": "clinic",
    "phonetic": "[ˈklɪnɪk]",
    "root": "clinic (诊所)",
    "meaning": "诊所",
    "example": "Look at the clinic."
  },
  {
    "word": "clock",
    "phonetic": "[klɔk]",
    "root": "clock (钟)",
    "meaning": "钟",
    "example": "The clock is on the wall."
  },
  {
    "word": "clone",
    "phonetic": "[kləʊn]",
    "root": "clone (克隆（无性繁殖出来的有机)",
    "meaning": "克隆（无性繁殖出来的有机体群）",
    "example": "I can see the clone."
  },
  {
    "word": "close",
    "phonetic": "[kləʊz]",
    "root": "close (亲密的近靠近 ad. 近)",
    "meaning": "亲密的近靠近 ad. 近靠近 vt. 关关闭",
    "example": "Close the window."
  },
  {
    "word": "cloth",
    "phonetic": "[klɔθ; (US) klɔθ]",
    "root": "cloth (布)",
    "meaning": "布",
    "example": "This is the cloth."
  },
  {
    "word": "clothes",
    "phonetic": "[klɔðz; (US) kləʊz]",
    "root": "clothes (衣服各种衣物)",
    "meaning": "衣服各种衣物",
    "example": "Look at the clothes."
  },
  {
    "word": "clothing",
    "phonetic": "[ˈkləʊðɪŋ]",
    "root": "clothing ((总称) 衣服)",
    "meaning": "(总称) 衣服",
    "example": "Look at the clothing."
  },
  {
    "word": "cloud",
    "phonetic": "[ˈkləʊðɪŋ]",
    "root": "cloud (云云状物阴影)",
    "meaning": "云云状物阴影",
    "example": "I can see the cloud."
  },
  {
    "word": "cloudy",
    "phonetic": "[ˈklaʊdɪ]",
    "root": "cloudy (多云的阴天的)",
    "meaning": "多云的阴天的",
    "example": "It is very cloudy."
  },
  {
    "word": "club",
    "phonetic": "[klʌb]",
    "root": "club (俱乐部纸牌中的梅花)",
    "meaning": "俱乐部纸牌中的梅花",
    "example": "This is the club."
  },
  {
    "word": "clumsy",
    "phonetic": "[ˈklʌmzɪ]",
    "root": "clumsy (笨拙的不灵巧的)",
    "meaning": "笨拙的不灵巧的",
    "example": "It is clumsy."
  },
  {
    "word": "coach",
    "phonetic": "[kəʊtʃ]",
    "root": "coach (教练马车长途车)",
    "meaning": "教练马车长途车",
    "example": "This is the coach."
  },
  {
    "word": "coal",
    "phonetic": "[kəʊl]",
    "root": "coal (煤煤块)",
    "meaning": "煤煤块",
    "example": "I like the coal."
  },
  {
    "word": "coast",
    "phonetic": "[kəʊst]",
    "root": "coast (海岸海滨)",
    "meaning": "海岸海滨",
    "example": "This is the coast."
  },
  {
    "word": "coat",
    "phonetic": "[kəʊt]",
    "root": "coat (外套涂层表皮皮毛 vt.)",
    "meaning": "外套涂层表皮皮毛 vt. 给……穿外套涂上",
    "example": "I like the coat."
  },
  {
    "word": "cock",
    "phonetic": "[kɔk]",
    "root": "cock (公鸡)",
    "meaning": "公鸡",
    "example": "Look at the cock."
  },
  {
    "word": "cocoa",
    "phonetic": "[ˈkəʊkəʊ]",
    "root": "cocoa (可可粉)",
    "meaning": "可可粉",
    "example": "I can see the cocoa."
  },
  {
    "word": "coffee",
    "phonetic": "[ˈkɔfɪ; (US) ˈkɔːfɪ]",
    "root": "coffee (咖啡)",
    "meaning": "咖啡",
    "example": "Look at the coffee."
  },
  {
    "word": "coin",
    "phonetic": "[kɔɪn]",
    "root": "coin (硬币)",
    "meaning": "硬币",
    "example": "I can see the coin."
  },
  {
    "word": "coincidence",
    "phonetic": "[kəʊɪnˈsɪdəns]",
    "root": "coincidence (巧合巧事)",
    "meaning": "巧合巧事",
    "example": "Look at the coincidence."
  },
  {
    "word": "coke",
    "phonetic": "[kəʊk]",
    "root": "coke (可口可乐)",
    "meaning": "可口可乐",
    "example": "This is the coke."
  },
  {
    "word": "cold",
    "phonetic": "[kəʊld]",
    "root": "cold (冷的寒的 n. 寒冷感冒)",
    "meaning": "冷的寒的 n. 寒冷感冒伤风",
    "example": "It is very cold."
  },
  {
    "word": "cold--blooded",
    "phonetic": "[kəʊld blʌdɪd]",
    "root": "cold + blooded",
    "meaning": "(动物) 冷血的",
    "example": "This is very cold--blooded."
  },
  {
    "word": "collar",
    "phonetic": "[ˈkɔlə(r)]",
    "root": "collar (衣领 硬领)",
    "meaning": "衣领 硬领",
    "example": "I can see the collar."
  },
  {
    "word": "colleague",
    "phonetic": "[ˈkɔliːɡ]",
    "root": "colleague (同事)",
    "meaning": "同事",
    "example": "I like the colleague."
  },
  {
    "word": "collect",
    "phonetic": "[kəˈlekt]",
    "root": "collect (收集搜集)",
    "meaning": "收集搜集",
    "example": "You can collect it."
  },
  {
    "word": "collection",
    "phonetic": "[kəˈlekʃ(ə)n]",
    "root": "collection (收藏品收集物)",
    "meaning": "收藏品收集物",
    "example": "This is the collection."
  },
  {
    "word": "college",
    "phonetic": "[ˈkɔlɪdʒ]",
    "root": "college (学院专科学校)",
    "meaning": "学院专科学校",
    "example": "I like the college."
  },
  {
    "word": "collision",
    "phonetic": "[kəˈlɪʒ(ə)n]",
    "root": "collision (碰撞事故)",
    "meaning": "碰撞事故",
    "example": "This is the collision."
  },
  {
    "word": "comb",
    "phonetic": "[kəʊm]",
    "root": "comb (梳子 v. 梳)",
    "meaning": "梳子 v. 梳",
    "example": "I can see the comb."
  },
  {
    "word": "combine",
    "phonetic": "[kəmˈbaɪn]",
    "root": "combine (使联合使结合)",
    "meaning": "使联合使结合",
    "example": "Please combine it."
  },
  {
    "word": "comedy",
    "phonetic": "[ˈkɔmədɪ]",
    "root": "comedy (喜剧)",
    "meaning": "喜剧",
    "example": "I can see the comedy."
  },
  {
    "word": "comfort",
    "phonetic": "[ˈkʌmfət]",
    "root": "comfort (安慰 慰问)",
    "meaning": "安慰 慰问",
    "example": "Look at the comfort."
  },
  {
    "word": "comfortable",
    "phonetic": "[ˈkʌmfətəb(ə)l; (US) ˈkʌmfərtəbl]",
    "root": "comfort(安慰 慰问) + -able(可...的)",
    "meaning": "舒服的安逸的舒服自在的",
    "example": "It looks comfortable."
  },
  {
    "word": "comma",
    "phonetic": "[ˈkɔmə]",
    "root": "comma (逗号)",
    "meaning": "逗号",
    "example": "I can see the comma."
  },
  {
    "word": "command",
    "phonetic": "[kəˈmɑːnd; (US) kəˈmænd]",
    "root": "command (& v. 命令)",
    "meaning": "& v. 命令",
    "example": "I like the command."
  },
  {
    "word": "comment",
    "phonetic": "[ˈkɔment]",
    "root": "comment (评论)",
    "meaning": "评论",
    "example": "I like the comment."
  },
  {
    "word": "commit",
    "phonetic": "[kəˈmɪt]",
    "root": "commit (犯（罪错）自杀)",
    "meaning": "犯（罪错）自杀",
    "example": "Please commit it."
  },
  {
    "word": "commitment",
    "phonetic": "[kəˈmɪtmənt]",
    "root": "commit(犯（罪错）自杀) + -ment(名词（行为/结果）)",
    "meaning": "承诺,允诺,承担",
    "example": "I can see the commitment."
  },
  {
    "word": "committee",
    "phonetic": "[kəˈmɪtɪ]",
    "root": "committee (委员会)",
    "meaning": "委员会",
    "example": "I can see the committee."
  },
  {
    "word": "common",
    "phonetic": "[ˈkɔmən]",
    "root": "common (普通一般共有的)",
    "meaning": "普通一般共有的",
    "example": "It is common."
  },
  {
    "word": "communicate",
    "phonetic": "[kəˈmjuːnɪkeɪt]",
    "root": "communicate (交际传达（感情信息等）)",
    "meaning": "交际传达（感情信息等）",
    "example": "Please communicate it."
  },
  {
    "word": "communication",
    "phonetic": "[kəmjuːnɪˈkeɪʃ(ə)n]",
    "root": "communication (交际 交往 通讯)",
    "meaning": "交际,交往;通讯",
    "example": "This is the communication."
  },
  {
    "word": "communism",
    "phonetic": "[ˈkɔmjʊnɪz(ə)m]",
    "root": "communism (共产主义)",
    "meaning": "共产主义",
    "example": "This is the communism."
  },
  {
    "word": "communist",
    "phonetic": "[ˈkɔmjuːnɪst]",
    "root": "communist (共产主义者 a. 共产党)",
    "meaning": "共产主义者 a. 共产党的共产主义的",
    "example": "I can see the communist."
  },
  {
    "word": "companion",
    "phonetic": "[kəmˈpænɪən]",
    "root": "companion (同伴同事)",
    "meaning": "同伴同事",
    "example": "Look at the companion."
  },
  {
    "word": "company",
    "phonetic": "[ˈkʌmpənɪ]",
    "root": "company (公司)",
    "meaning": "公司",
    "example": "My father works in a company."
  },
  {
    "word": "compare",
    "phonetic": "[kəmˈpeə(r)]",
    "root": "compare (比较对照)",
    "meaning": "比较对照",
    "example": "We compare it."
  },
  {
    "word": "compass",
    "phonetic": "[ˈkʌmpəs]",
    "root": "compass (罗盘指南针)",
    "meaning": "罗盘指南针",
    "example": "This is the compass."
  },
  {
    "word": "compensate",
    "phonetic": "[ˈkɔmpenseɪt]",
    "root": "compensate (补偿弥补)",
    "meaning": "补偿弥补",
    "example": "Please compensate it."
  },
  {
    "word": "compete",
    "phonetic": "[kəmˈpiːt]",
    "root": "compete (比赛竞赛)",
    "meaning": "比赛竞赛",
    "example": "Please compete it."
  },
  {
    "word": "competence",
    "phonetic": "[ˈkɔmpətəns]",
    "root": "competence (能力 胜任 管辖权)",
    "meaning": "能力,胜任,管辖权",
    "example": "I can see the competence."
  },
  {
    "word": "competition",
    "phonetic": "[kɔmpəˈtɪʃ(ə)n]",
    "root": "competition (比赛竞赛)",
    "meaning": "比赛竞赛",
    "example": "I like the competition."
  },
  {
    "word": "competitor",
    "phonetic": "[kəmˈpetɪtə(r)]",
    "root": "competitor (竞赛者比赛者)",
    "meaning": "竞赛者比赛者",
    "example": "Look at the competitor."
  },
  {
    "word": "complete",
    "phonetic": "[kəmˈpliːt]",
    "root": "complete (完成vt. 完成结束)",
    "meaning": "完成vt. 完成结束",
    "example": "This is very complete."
  },
  {
    "word": "complex",
    "phonetic": "[ˈkɔmpleks]",
    "root": "complex (/ n. 复杂的建筑群)",
    "meaning": "/ n. 复杂的建筑群",
    "example": "It is very complex."
  },
  {
    "word": "component",
    "phonetic": "[kəmˈpəʊnənt]",
    "root": "component (组成部分部件)",
    "meaning": "组成部分部件",
    "example": "I can see the component."
  },
  {
    "word": "composition",
    "phonetic": "[kɔmpəˈzɪʃ(ə)n]",
    "root": "composition (作文作曲)",
    "meaning": "作文作曲",
    "example": "This is the composition."
  },
  {
    "word": "comprehension",
    "phonetic": "[kɔmprɪˈhenʃ(ə)n]",
    "root": "comprehension (理解)",
    "meaning": "理解",
    "example": "Look at the comprehension."
  },
  {
    "word": "compromise",
    "phonetic": "[ˈkɔmprəmaɪz]",
    "root": "compromise (妥协 折中 让步)",
    "meaning": "妥协,折中,让步",
    "example": "You can compromise it."
  },
  {
    "word": "compulsory",
    "phonetic": "[kəmˈpʌlsərɪ]",
    "root": "compulsory (强制的 必须做的)",
    "meaning": "强制的,必须做的",
    "example": "This is very compulsory."
  },
  {
    "word": "computer",
    "phonetic": "[kəmˈpjuːtə(r)]",
    "root": "computer (电子计算机)",
    "meaning": "电子计算机",
    "example": "I like the computer."
  },
  {
    "word": "comrade",
    "phonetic": "[ˈkɔmrɪd; (US) ˈkɑmræd]",
    "root": "comrade (同志)",
    "meaning": "同志",
    "example": "I can see the comrade."
  },
  {
    "word": "concentrate",
    "phonetic": "[ˈkɔnsəntreɪt]",
    "root": "concentrate (聚精会神)",
    "meaning": "聚精会神",
    "example": "You can concentrate it."
  },
  {
    "word": "concept",
    "phonetic": "[ˈkɔnsept]",
    "root": "concept (概念)",
    "meaning": "概念",
    "example": "Look at the concept."
  },
  {
    "word": "concern",
    "phonetic": "[kənˈsɜːn]",
    "root": "concern (/ n. 涉及关心)",
    "meaning": "/ n. 涉及关心",
    "example": "I concern it."
  },
  {
    "word": "concert",
    "phonetic": "[ˈkɔnsət]",
    "root": "concert (音乐会演奏会)",
    "meaning": "音乐会演奏会",
    "example": "This is the concert."
  },
  {
    "word": "conclude",
    "phonetic": "[kənˈkluːd]",
    "root": "conclude (完成结束)",
    "meaning": "完成结束",
    "example": "Please conclude it."
  },
  {
    "word": "conclusion",
    "phonetic": "[kənˈkluːʒ(ə)n]",
    "root": "conclusion (结论结束)",
    "meaning": "结论结束",
    "example": "I like the conclusion."
  },
  {
    "word": "concrete",
    "phonetic": "[ˈkɔŋkriːt]",
    "root": "concrete (混凝土制的)",
    "meaning": "混凝土制的",
    "example": "This is very concrete."
  },
  {
    "word": "condition",
    "phonetic": "[kənˈdɪʃ(ə)n]",
    "root": "condition (条件状况)",
    "meaning": "条件状况",
    "example": "I like the condition."
  },
  {
    "word": "condemn",
    "phonetic": "[kənˈdem]",
    "root": "condemn (谴责指责宣判)",
    "meaning": "谴责指责宣判",
    "example": "I condemn it."
  },
  {
    "word": "conduct",
    "phonetic": "[ˈkɔndʌkt]",
    "root": "conduct (引导带领)",
    "meaning": "引导带领",
    "example": "I conduct it."
  },
  {
    "word": "conductor",
    "phonetic": "[kənˈdʌktə(r)]",
    "root": "conduct(引导带领) + -or(人/物)",
    "meaning": "管理人指导者（车上的）售票员列车员乐队指挥",
    "example": "I like the conductor."
  },
  {
    "word": "confident",
    "phonetic": "[ˈkɔnfɪdənt]",
    "root": "confident (自信的)",
    "meaning": "自信的",
    "example": "It is very confident."
  },
  {
    "word": "confidential",
    "phonetic": "[kɔnfɪˈdenʃ(ə)l]",
    "root": "confident(有自信的确信的) + -ial(...的)",
    "meaning": "机密的保密的",
    "example": "It is very confidential."
  },
  {
    "word": "conference",
    "phonetic": "[ˈkɔnfərəns]",
    "root": "confer(赠予 协议 vi.协商) + -ence(名词（性质/状态）)",
    "meaning": "(正式的)会议讨论",
    "example": "Look at the conference."
  },
  {
    "word": "confirm",
    "phonetic": "[kənˈfɜːm]",
    "root": "confirm (证实证明确认)",
    "meaning": "证实证明确认",
    "example": "I confirm it."
  },
  {
    "word": "conflict",
    "phonetic": "[ˈkɔnflɪkt]",
    "root": "conflict (冲突争执争论)",
    "meaning": "冲突争执争论",
    "example": "This is the conflict."
  },
  {
    "word": "confuse",
    "phonetic": "[kənˈfjuːz]",
    "root": "confuse (使迷惑混淆)",
    "meaning": "使迷惑混淆",
    "example": "Please confuse it."
  },
  {
    "word": "congratulate",
    "phonetic": "[kənˈɡrætjʊleɪt]",
    "root": "congratulate (祝贺)",
    "meaning": "祝贺",
    "example": "Please congratulate it."
  },
  {
    "word": "congratulation",
    "phonetic": "[kənɡrætjʊˈleɪʃ(ə)n]",
    "root": "congratulation (祝贺庆贺)",
    "meaning": "祝贺庆贺",
    "example": "This is the congratulation."
  },
  {
    "word": "connect",
    "phonetic": "[kəˈnekt]",
    "root": "connect (连接把…联系起来)",
    "meaning": "连接把…联系起来",
    "example": "You can connect it."
  },
  {
    "word": "connection",
    "phonetic": "[kəˈnekʃ(ə)n]",
    "root": "connection (连接物 接触 联系)",
    "meaning": "连接物;接触,联系",
    "example": "This is the connection."
  },
  {
    "word": "conscience",
    "phonetic": "[ˈkɔnʃəns]",
    "root": "conscience (良心良知内疚)",
    "meaning": "良心良知内疚",
    "example": "This is the conscience."
  },
  {
    "word": "consensus",
    "phonetic": "[kənˈsensəs]",
    "root": "consensus (一致的意见共识)",
    "meaning": "一致的意见共识",
    "example": "I like the consensus."
  },
  {
    "word": "consequence",
    "phonetic": "[ˈkɔnsɪkwəns; (US) ˈkɔnsɪkwens]",
    "root": "consequence (结果后果)",
    "meaning": "结果后果",
    "example": "I like the consequence."
  },
  {
    "word": "conservation",
    "phonetic": "[kɔnsəˈveɪʃ(ə)n]",
    "root": "conservation (保存（自然资源的）保护管)",
    "meaning": "保存（自然资源的）保护管理",
    "example": "I can see the conservation."
  },
  {
    "word": "conservative",
    "phonetic": "[kənˈsɜːvətɪv]",
    "root": "conservative (保守的守旧的保守主义的谨)",
    "meaning": "保守的守旧的保守主义的谨慎的 n.保守的人保守主义",
    "example": "This is very conservative."
  },
  {
    "word": "consider",
    "phonetic": "[kənˈsɪdə(r)]",
    "root": "consider (考虑)",
    "meaning": "考虑",
    "example": "We consider it."
  },
  {
    "word": "considerate",
    "phonetic": "[kənˈsɪdərət]",
    "root": "considerate (体贴的)",
    "meaning": "体贴的",
    "example": "This is very considerate."
  },
  {
    "word": "consideration",
    "phonetic": "[kənsɪdəˈreɪʃ(ə)n]",
    "root": "consider(考虑) + -ation(名词后缀（行为/状态）)",
    "meaning": "考虑关心",
    "example": "Look at the consideration."
  },
  {
    "word": "consist",
    "phonetic": "[kənˈsɪst]",
    "root": "consist (包含组成构成)",
    "meaning": "包含组成构成",
    "example": "We consist it."
  },
  {
    "word": "consistent",
    "phonetic": "[kənˈsɪst(ə)nt]",
    "root": "consist(包含组成构成) + -ent(...的/人/物)",
    "meaning": "一致的始终如一的连续的",
    "example": "It looks consistent."
  },
  {
    "word": "constant",
    "phonetic": "[ˈkɔnstənt]",
    "root": "constant (经常的不断的)",
    "meaning": "经常的不断的",
    "example": "It is very constant."
  },
  {
    "word": "constitution",
    "phonetic": "[kɔnstɪˈtjuːʃ(ə)n; (US) kɔnstəˈtuːʃən]",
    "root": "constitution (宪法章程身体素质)",
    "meaning": "宪法章程身体素质",
    "example": "I like the constitution."
  },
  {
    "word": "construct",
    "phonetic": "[kənˈstrʌkt]",
    "root": "construct (构筑建造建设)",
    "meaning": "构筑建造建设",
    "example": "Please construct it."
  },
  {
    "word": "construction",
    "phonetic": "[kənˈstrʌkʃ(ə)n]",
    "root": "construction (建造 建设 建筑物)",
    "meaning": "建造,建设,建筑物",
    "example": "I can see the construction."
  },
  {
    "word": "consult",
    "phonetic": "[kənˈsʌlt]",
    "root": "consult (咨询商量)",
    "meaning": "咨询商量",
    "example": "I consult it."
  },
  {
    "word": "consultant",
    "phonetic": "[kənˈsʌltənt]",
    "root": "consult(咨询商量) + -ant(...的/人/物)",
    "meaning": "顾问",
    "example": "I like the consultant."
  },
  {
    "word": "consume",
    "phonetic": "[kənˈsʌltənt]",
    "root": "consume (消耗耗费（燃料能量时间等)",
    "meaning": "消耗耗费（燃料能量时间等）",
    "example": "I consume it."
  },
  {
    "word": "contain",
    "phonetic": "[kənˈteɪn]",
    "root": "contain (包含包括能容纳)",
    "meaning": "包含包括能容纳",
    "example": "I contain it."
  },
  {
    "word": "container",
    "phonetic": "[kənˈteɪnə(r)]",
    "root": "contain(包含包括能容纳) + -er(人/物/工具)",
    "meaning": "容器",
    "example": "I can see the container."
  },
  {
    "word": "contemporary",
    "phonetic": "[kənˈtempərərɪ; (US) kənˈtempərerɪ]",
    "root": "contemporary (属同时期的同一时代的)",
    "meaning": "属同时期的同一时代的",
    "example": "It is contemporary."
  },
  {
    "word": "content",
    "phonetic": "[kənˈtent]",
    "root": "content (甘愿的 满意的 n.内容)",
    "meaning": "甘愿的,满意的 n.内容",
    "example": "This is very content."
  },
  {
    "word": "continent",
    "phonetic": "[ˈkɔntɪnənt]",
    "root": "continent (大陆大洲陆地)",
    "meaning": "大陆大洲陆地",
    "example": "Look at the continent."
  },
  {
    "word": "continue",
    "phonetic": "[kənˈtɪnjuː]",
    "root": "continue (继续)",
    "meaning": "继续",
    "example": "Please continue."
  },
  {
    "word": "contradict",
    "phonetic": "[kɔntrəˈdɪkt]",
    "root": "contradict (反驳驳斥批驳)",
    "meaning": "反驳驳斥批驳",
    "example": "Please contradict it."
  },
  {
    "word": "contradictory",
    "phonetic": "[ˌkɔntrə'diktəri]",
    "root": "contradict(反驳驳斥批驳) + -ory(...的/场所)",
    "meaning": "相互矛盾,对立的",
    "example": "It is contradictory."
  },
  {
    "word": "contrary",
    "phonetic": "[ˈkɔntrərɪ; (US) ˈkɔntrerɪ]",
    "root": "contrary (/ a. 相反 相反的)",
    "meaning": "/ a. 相反 相反的",
    "example": "Look at the contrary."
  },
  {
    "word": "contribute",
    "phonetic": "[kənˈtrɪbjuːt]",
    "root": "contribute (贡献)",
    "meaning": "贡献",
    "example": "We contribute it."
  },
  {
    "word": "contribution",
    "phonetic": "[kɔnˈtrɪbjuːt]",
    "root": "contribution (贡献)",
    "meaning": "贡献",
    "example": "Look at the contribution."
  },
  {
    "word": "control",
    "phonetic": "[kənˈtrol]",
    "root": "control (& n. 控制)",
    "meaning": "& n. 控制",
    "example": "We control it."
  },
  {
    "word": "controversial",
    "phonetic": "[kɔntrəˈvɜːʃ(ə)l]",
    "root": "controversial (引起争论的 有争议的)",
    "meaning": "引起争论的,有争议的",
    "example": "This is very controversial."
  },
  {
    "word": "convenience",
    "phonetic": "[kənˈviːnɪəns]",
    "root": "convenience (便利)",
    "meaning": "便利",
    "example": "I like the convenience."
  },
  {
    "word": "convenient",
    "phonetic": "[kənˈviːnɪənt]",
    "root": "convenient (便利的方便的)",
    "meaning": "便利的方便的",
    "example": "It is convenient."
  },
  {
    "word": "conventional",
    "phonetic": "[kənˈvenʃən(ə)l]",
    "root": "convention(习俗 惯例 公约) + -al(...的)",
    "meaning": "依照惯例的习惯的",
    "example": "It is very conventional."
  },
  {
    "word": "conversation",
    "phonetic": "[kɔnvəˈseɪʃ(ə)n]",
    "root": "conversation (谈话交谈)",
    "meaning": "谈话交谈",
    "example": "I like the conversation."
  },
  {
    "word": "convey",
    "phonetic": "[kənˈveɪ]",
    "root": "convey (表达传递（思想感情等）)",
    "meaning": "表达传递（思想感情等）",
    "example": "I convey it."
  },
  {
    "word": "convince",
    "phonetic": "[kənˈvɪns]",
    "root": "convince (使确信使信服)",
    "meaning": "使确信使信服",
    "example": "Please convince it."
  },
  {
    "word": "cook",
    "phonetic": "[kʊk]",
    "root": "cook (炊事员 厨师 v.烹调 )",
    "meaning": "炊事员,厨师 v.烹调,做饭",
    "example": "Look at the cook."
  },
  {
    "word": "cooker",
    "phonetic": "[ˈkʊkə(r)]",
    "root": "cook(& n 烹调 煮 烧 炊) + -er(人/物/工具)",
    "meaning": "炊具(锅炉灶烤炉等)",
    "example": "I can see the cooker."
  },
  {
    "word": "cookie",
    "phonetic": "[ˈkʊkɪ]",
    "root": "cookie (小甜饼)",
    "meaning": "小甜饼",
    "example": "Look at the cookie."
  },
  {
    "word": "cool",
    "phonetic": "[kuːl]",
    "root": "cool (凉的凉爽的酷)",
    "meaning": "凉的凉爽的酷",
    "example": "This is very cool."
  },
  {
    "word": "copy",
    "phonetic": "[ˈkɔpɪ]",
    "root": "copy (抄本副本一本（份册……）)",
    "meaning": "抄本副本一本（份册……） v. 抄写复印（计算机用语）拷（备 份盘）",
    "example": "I can see the copy."
  },
  {
    "word": "coral",
    "phonetic": "[ˈkɔr(ə)l; (US) ˈkɔːrəl]",
    "root": "coral (珊瑚珊瑚虫)",
    "meaning": "珊瑚珊瑚虫",
    "example": "I can see the coral."
  },
  {
    "word": "cordless",
    "phonetic": "[ˈkɔːdlɪs]",
    "root": "cord(细绳 粗线 索) + -less(无...的)",
    "meaning": "无线的",
    "example": "It is cordless."
  },
  {
    "word": "corn",
    "phonetic": "[kɔːn]",
    "root": "corn (玉米谷物)",
    "meaning": "玉米谷物",
    "example": "Look at the corn."
  },
  {
    "word": "corner",
    "phonetic": "[ˈkɔːnə(r)]",
    "root": "corn((美)玉米 谷类庄稼) + -er(人/物/工具)",
    "meaning": "角角落拐角",
    "example": "I can see the corner."
  },
  {
    "word": "corporation",
    "phonetic": "[kɔːpəˈreɪʃ(ə)n]",
    "root": "词根 corp(身体)",
    "meaning": "（大）公司",
    "example": "Look at the corporation."
  },
  {
    "word": "correct",
    "phonetic": "[kəˈrekt]",
    "root": "correct (改正纠正 a. 正确的对)",
    "meaning": "改正纠正 a. 正确的对的恰当的",
    "example": "It looks correct."
  },
  {
    "word": "correction",
    "phonetic": "[kəˈrekʃ(ə)n]",
    "root": "correction (改正)",
    "meaning": "改正",
    "example": "This is the correction."
  },
  {
    "word": "correspond",
    "phonetic": "[kɔrɪˈspɔnd; (US) kɔːrəˈspɔnd]",
    "root": "correspond (一致与……相当(与人)通)",
    "meaning": "一致与……相当(与人)通信有书信往来",
    "example": "Please correspond it."
  },
  {
    "word": "corrupt",
    "phonetic": "[kəˈrʌpt]",
    "root": "corrupt (/ v. 贪污的腐败的使)",
    "meaning": "/ v. 贪污的腐败的使腐化堕落",
    "example": "This is very corrupt."
  },
  {
    "word": "cosy",
    "phonetic": "['kəuzi]",
    "root": "cosy (暖和舒适的 亲密无间的)",
    "meaning": "暖和舒适的,亲密无间的",
    "example": "It looks cosy."
  },
  {
    "word": "cottage",
    "phonetic": "[ˈkɔtɪdʒ]",
    "root": "cottage ((郊外)小屋 村舍 别墅)",
    "meaning": "(郊外)小屋,村舍,别墅",
    "example": "I like the cottage."
  },
  {
    "word": "cotton",
    "phonetic": "[ˈkɔt(ə)n]",
    "root": "cotton (棉花 a. 棉花的)",
    "meaning": "棉花 a. 棉花的",
    "example": "I like the cotton."
  },
  {
    "word": "cough",
    "phonetic": "[kɔf; (US) kɔːf]",
    "root": "cough (& vi. 咳嗽)",
    "meaning": "& vi. 咳嗽",
    "example": "This is the cough."
  },
  {
    "word": "could modal",
    "phonetic": "[kʊdˈməʊd(ə)l]",
    "root": "could modal (（can的过去式）可以…)",
    "meaning": "（can的过去式）可以…（表示许可或请求）可以…行",
    "example": "You can could modal it."
  },
  {
    "word": "count",
    "phonetic": "[kaʊnt]",
    "root": "count (数点数)",
    "meaning": "数点数",
    "example": "Please count it."
  },
  {
    "word": "counter",
    "phonetic": "[ˈkaʊntə(r)]",
    "root": "count(数 点数) + -er(人/物/工具)",
    "meaning": "柜台结账处",
    "example": "Look at the counter."
  },
  {
    "word": "country",
    "phonetic": "[ˈkʌntrɪ]",
    "root": "country (国家农村乡下)",
    "meaning": "国家农村乡下",
    "example": "This is the country."
  },
  {
    "word": "countryside",
    "phonetic": "[ˈkʌntrɪsaɪd]",
    "root": "countryside (乡下农村)",
    "meaning": "乡下农村",
    "example": "I can see the countryside."
  },
  {
    "word": "couple",
    "phonetic": "[ˈkʌp(ə)l]",
    "root": "couple (夫妇一对)",
    "meaning": "夫妇一对",
    "example": "Look at the couple."
  },
  {
    "word": "courage",
    "phonetic": "[ˈkʌrɪdʒ]",
    "root": "courage (勇气 胆略)",
    "meaning": "勇气 胆略",
    "example": "This is the courage."
  },
  {
    "word": "course",
    "phonetic": "[kɔːs]",
    "root": "course (过程经过课程)",
    "meaning": "过程经过课程",
    "example": "I like the course."
  },
  {
    "word": "court",
    "phonetic": "[kɔːt]",
    "root": "court (法庭法院)",
    "meaning": "法庭法院",
    "example": "I like the court."
  },
  {
    "word": "courtyard",
    "phonetic": "[ˈkɔːtjɑːd]",
    "root": "courtyard (庭院院子)",
    "meaning": "庭院院子",
    "example": "I can see the courtyard."
  },
  {
    "word": "cousin",
    "phonetic": "[ˈkʌz(ə)n]",
    "root": "cousin (堂（表）兄弟堂（表）姐妹)",
    "meaning": "堂（表）兄弟堂（表）姐妹",
    "example": "I like the cousin."
  },
  {
    "word": "cover",
    "phonetic": "[ˈkʌvə(r)]",
    "root": "cover (盖子罩 v. 覆盖遮盖掩)",
    "meaning": "盖子罩 v. 覆盖遮盖掩盖",
    "example": "I like the cover."
  },
  {
    "word": "cow",
    "phonetic": "[kaʊ]",
    "root": "cow (母牛奶牛)",
    "meaning": "母牛奶牛",
    "example": "I like the cow."
  },
  {
    "word": "cowboy",
    "phonetic": "[ˈkaʊbɔɪ]",
    "root": "cowboy (（美国）牛仔 牧场骑士)",
    "meaning": "（美国）牛仔;牧场骑士",
    "example": "I can see the cowboy."
  },
  {
    "word": "co-worker",
    "phonetic": "[ˈkəʊ ˈwɜːkə(r)]",
    "root": "co + worker",
    "meaning": "合作者同事",
    "example": "I like the co-worker."
  },
  {
    "word": "crash",
    "phonetic": "[kræʃ]",
    "root": "crash (/ n. 碰撞撞击)",
    "meaning": "/ n. 碰撞撞击",
    "example": "Please crash it."
  },
  {
    "word": "crayon",
    "phonetic": "[ˈkreɪən]",
    "root": "crayon (蜡笔蜡笔画)",
    "meaning": "蜡笔蜡笔画",
    "example": "This is the crayon."
  },
  {
    "word": "crazy",
    "phonetic": "[ˈkreɪzɪ]",
    "root": "crazy (疯狂的)",
    "meaning": "疯狂的",
    "example": "This is very crazy."
  },
  {
    "word": "cream",
    "phonetic": "[kriːm]",
    "root": "cream (奶油乳脂)",
    "meaning": "奶油乳脂",
    "example": "This is the cream."
  },
  {
    "word": "create",
    "phonetic": "[kriːˈeɪt]",
    "root": "create (创造 造成)",
    "meaning": "创造 造成",
    "example": "I create it."
  },
  {
    "word": "creature",
    "phonetic": "[ˈkriːtʃə(r)]",
    "root": "creature (生物动物)",
    "meaning": "生物动物",
    "example": "I like the creature."
  },
  {
    "word": "credit",
    "phonetic": "[ˈkredɪt]",
    "root": "词根 cred(相信)",
    "meaning": "信用信赖信誉",
    "example": "I can see the credit."
  },
  {
    "word": "crime",
    "phonetic": "[kraɪm]",
    "root": "crime (（法律上的）罪犯罪)",
    "meaning": "（法律上的）罪犯罪",
    "example": "This is the crime."
  },
  {
    "word": "criminal",
    "phonetic": "[ˈkrɪmɪn(ə)l]",
    "root": "criminal (罪犯)",
    "meaning": "罪犯",
    "example": "I like the criminal."
  },
  {
    "word": "crew",
    "phonetic": "[kruː]",
    "root": "crew (全体船员)",
    "meaning": "全体船员",
    "example": "I can see the crew."
  },
  {
    "word": "crop",
    "phonetic": "[krɔp]",
    "root": "crop (庄稼收成)",
    "meaning": "庄稼收成",
    "example": "Look at the crop."
  },
  {
    "word": "cross",
    "phonetic": "[krɔs]",
    "root": "cross (脾气不好的易怒的 n. )",
    "meaning": "脾气不好的易怒的 n. 十字形的东西 vt. 越过穿过",
    "example": "It is very cross."
  },
  {
    "word": "crossing",
    "phonetic": "[ˈkrɔsɪŋ]",
    "root": "crossing (十字路口人行横道)",
    "meaning": "十字路口人行横道",
    "example": "This is the crossing."
  },
  {
    "word": "crossroads",
    "phonetic": "[ˈkrɔsrəʊd]",
    "root": "crossroads (交叉路口)",
    "meaning": "交叉路口",
    "example": "I like the crossroads."
  },
  {
    "word": "crowd",
    "phonetic": "[kraʊd]",
    "root": "crowd (人群 vt. 拥挤群聚)",
    "meaning": "人群 vt. 拥挤群聚",
    "example": "I can see the crowd."
  },
  {
    "word": "crowded",
    "phonetic": "[ˈkraʊdɪd]",
    "root": "crowded (拥挤的)",
    "meaning": "拥挤的",
    "example": "It is very crowded."
  },
  {
    "word": "cruel",
    "phonetic": "[ˈkruːəl]",
    "root": "cruel (残忍的残酷的无情的)",
    "meaning": "残忍的残酷的无情的",
    "example": "This is very cruel."
  },
  {
    "word": "cry",
    "phonetic": "[kraɪ]",
    "root": "cry (叫喊哭声 v. 喊叫哭)",
    "meaning": "叫喊哭声 v. 喊叫哭",
    "example": "The baby cried."
  },
  {
    "word": "cube",
    "phonetic": "[kjuːb]",
    "root": "cube (立方体)",
    "meaning": "立方体",
    "example": "I can see the cube."
  },
  {
    "word": "cubic",
    "phonetic": "[ˈkjuːbɪk]",
    "root": "cubic (立方体的立方形的)",
    "meaning": "立方体的立方形的",
    "example": "It looks cubic."
  },
  {
    "word": "cuisine",
    "phonetic": "[kwɪˈziːn]",
    "root": "cuisine (饭菜佳肴)",
    "meaning": "饭菜佳肴",
    "example": "Look at the cuisine."
  },
  {
    "word": "culture",
    "phonetic": "[ˈkʌltʃə(r)]",
    "root": "culture (文化)",
    "meaning": "文化",
    "example": "This is the culture."
  },
  {
    "word": "cup",
    "phonetic": "[kʌp]",
    "root": "cup (茶杯)",
    "meaning": "茶杯",
    "example": "This is the cup."
  },
  {
    "word": "cupboard",
    "phonetic": "[ˈkʌbəd]",
    "root": "cupboard (碗柜橱柜)",
    "meaning": "碗柜橱柜",
    "example": "Look at the cupboard."
  },
  {
    "word": "cure",
    "phonetic": "[kjʊə(r)]",
    "root": "cure (& vt. 治疗医好)",
    "meaning": "& vt. 治疗医好",
    "example": "I can see the cure."
  },
  {
    "word": "curious",
    "phonetic": "[ˈkjʊərɪəs]",
    "root": "词根 cur(跑)",
    "meaning": "好奇的奇异的",
    "example": "It is very curious."
  },
  {
    "word": "currency",
    "phonetic": "[ˈkʌrənsɪ]",
    "root": "词根 cur(跑)",
    "meaning": "货币现金",
    "example": "I can see the currency."
  },
  {
    "word": "curriculum",
    "phonetic": "[kəˈrɪkjʊləm]",
    "root": "词根 cur(跑)",
    "meaning": "（学校的）全部课程",
    "example": "I like the curriculum."
  },
  {
    "word": "curtain",
    "phonetic": "[ˈkɜːt(ə)n]",
    "root": "词根 cur(跑)",
    "meaning": "窗帘",
    "example": "This is the curtain."
  },
  {
    "word": "cushion",
    "phonetic": "[ˈkʊʃ(ə)n]",
    "root": "cushion (垫子)",
    "meaning": "垫子",
    "example": "I can see the cushion."
  },
  {
    "word": "custom",
    "phonetic": "[ˈkʌstəm]",
    "root": "custom (习惯习俗风俗习惯)",
    "meaning": "习惯习俗风俗习惯",
    "example": "I can see the custom."
  },
  {
    "word": "customer",
    "phonetic": "[ˈkʌstəmə(r)]",
    "root": "custom(习惯习俗风俗习惯) + -er(人/物/工具)",
    "meaning": "（商店）顾客主顾",
    "example": "This is the customer."
  },
  {
    "word": "customs",
    "phonetic": "[ˈkʌstəm]",
    "root": "customs (海关关税)",
    "meaning": "海关关税",
    "example": "This is the customs."
  },
  {
    "word": "cycle",
    "phonetic": "[ˈsaɪk(ə)l]",
    "root": "cycle (骑自行车)",
    "meaning": "骑自行车",
    "example": "You can cycle it."
  },
  {
    "word": "cyclist",
    "phonetic": "[ˈsaɪklɪst]",
    "root": "cyclist (骑自行车的人)",
    "meaning": "骑自行车的人",
    "example": "I like the cyclist."
  },
  {
    "word": "daily",
    "phonetic": "[ˈdeɪlɪ]",
    "root": "daily (每日的日常的 ad. 每)",
    "meaning": "每日的日常的 ad. 每天 n. 日报",
    "example": "This is very daily."
  },
  {
    "word": "dam",
    "phonetic": "[dæm]",
    "root": "dam (水坝堰堤)",
    "meaning": "水坝堰堤",
    "example": "Look at the dam."
  },
  {
    "word": "damage",
    "phonetic": "[ˈdæmɪdʒ]",
    "root": "dam(水坝堰堤) + -age(名词（行为/状态）)",
    "meaning": "& vt. 毁坏损害",
    "example": "I like the damage."
  },
  {
    "word": "damp",
    "phonetic": "[dæmp]",
    "root": "damp (& n. 潮湿（的）)",
    "meaning": "& n. 潮湿（的）",
    "example": "It is very damp."
  },
  {
    "word": "dance",
    "phonetic": "[dɑːns; (US) dæns]",
    "root": "dance (& vi. 跳舞)",
    "meaning": "& vi. 跳舞",
    "example": "I like the dance."
  },
  {
    "word": "danger",
    "phonetic": "[ˈdeɪndʒə(r)]",
    "root": "danger (危险)",
    "meaning": "危险",
    "example": "I like the danger."
  },
  {
    "word": "dangerous",
    "phonetic": "[ˈdeɪndʒərəs]",
    "root": "danger(危险) + -ous(有...性质的)",
    "meaning": "危险的",
    "example": "It looks dangerous."
  },
  {
    "word": "dare",
    "phonetic": "[deə(r)]",
    "root": "dare (& aux..（后接不带)",
    "meaning": "& aux..（后接不带to的不定式主要用于疑问否定或条件句）敢敢于",
    "example": "I dare it."
  },
  {
    "word": "dark",
    "phonetic": "[dɑːk]",
    "root": "dark (黑暗暗处日暮 a. 黑暗)",
    "meaning": "黑暗暗处日暮 a. 黑暗的暗淡的深色的",
    "example": "It looks dark."
  },
  {
    "word": "darkness",
    "phonetic": "[ˈdɑːknɪs]",
    "root": "dark(深(浓)色的 黑暗的) + -ness(名词（性质/状态）)",
    "meaning": "黑暗阴暗",
    "example": "I can see the darkness."
  },
  {
    "word": "dash",
    "phonetic": "[dæʃ]",
    "root": "dash (& n. 快跑冲刺短跑)",
    "meaning": "& n. 快跑冲刺短跑",
    "example": "You can dash it."
  },
  {
    "word": "data",
    "phonetic": "[ˈdeɪtə, ˈdɑːtə; (US) ˈdætə]",
    "root": "data (资料数据)",
    "meaning": "资料数据",
    "example": "This is the data."
  },
  {
    "word": "database",
    "phonetic": "[ˈdeɪtbeɪs]",
    "root": "database (资料库数据库)",
    "meaning": "资料库数据库",
    "example": "I like the database."
  },
  {
    "word": "date",
    "phonetic": "[deɪt]",
    "root": "date (日期约会 n.枣)",
    "meaning": "日期约会 n.枣",
    "example": "This is the date."
  },
  {
    "word": "daughter",
    "phonetic": "[ˈdɔːtə(r)]",
    "root": "daughter (女儿)",
    "meaning": "女儿",
    "example": "Their daughter is lovely."
  },
  {
    "word": "dawn",
    "phonetic": "[dɔːn]",
    "root": "dawn (黎明拂晓)",
    "meaning": "黎明拂晓",
    "example": "Look at the dawn."
  },
  {
    "word": "day",
    "phonetic": "[deɪ]",
    "root": "day (（一）天（一）日白天)",
    "meaning": "（一）天（一）日白天",
    "example": "Look at the day."
  },
  {
    "word": "daylight",
    "phonetic": "[ˈdeɪlaɪt]",
    "root": "daylight (日光白昼 黎明)",
    "meaning": "日光白昼 黎明",
    "example": "This is the daylight."
  },
  {
    "word": "dead",
    "phonetic": "[ded]",
    "root": "dead (死的无生命的)",
    "meaning": "死的无生命的",
    "example": "It is very dead."
  },
  {
    "word": "deadline",
    "phonetic": "[ˈdedlaɪn]",
    "root": "deadline (最后期限截止日期)",
    "meaning": "最后期限截止日期",
    "example": "Look at the deadline."
  },
  {
    "word": "deaf",
    "phonetic": "[def]",
    "root": "deaf (聋的)",
    "meaning": "聋的",
    "example": "It looks deaf."
  },
  {
    "word": "deal",
    "phonetic": "[diːl]",
    "root": "deal (量数额交易)",
    "meaning": "量数额交易",
    "example": "Look at the deal."
  },
  {
    "word": "dear",
    "phonetic": "[dɪə(r)]",
    "root": "dear (（表示惊愕）哎呀唷 a.)",
    "meaning": "（表示惊愕）哎呀唷 a. 亲爱的贵的",
    "example": "This is the dear."
  },
  {
    "word": "death",
    "phonetic": "[deθ]",
    "root": "death (死)",
    "meaning": "死",
    "example": "Look at the death."
  },
  {
    "word": "debate",
    "phonetic": "[dɪˈbeɪt]",
    "root": "debate (& v.讨论辩论)",
    "meaning": "& v.讨论辩论",
    "example": "I can see the debate."
  },
  {
    "word": "debt",
    "phonetic": "[det]",
    "root": "debt (债务欠款)",
    "meaning": "债务欠款",
    "example": "I like the debt."
  },
  {
    "word": "decade",
    "phonetic": "[ˈdekeɪd]",
    "root": "decade (十年期)",
    "meaning": "十年期",
    "example": "Look at the decade."
  },
  {
    "word": "december",
    "phonetic": "[dɪˈsembə(r)]",
    "root": "december (12月)",
    "meaning": "12月",
    "example": "I can see the december."
  },
  {
    "word": "decide",
    "phonetic": "[dɪˈsaɪd]",
    "root": "decide (决定下决心)",
    "meaning": "决定下决心",
    "example": "I decide it."
  },
  {
    "word": "decision",
    "phonetic": "[dɪˈsɪʒ(ə)n]",
    "root": "decision (决定决心)",
    "meaning": "决定决心",
    "example": "Look at the decision."
  },
  {
    "word": "declare",
    "phonetic": "[dɪˈkleə(r)]",
    "root": "declare (声明断言)",
    "meaning": "声明断言",
    "example": "You can declare it."
  },
  {
    "word": "decline",
    "phonetic": "[dɪˈklaɪn]",
    "root": "decline (减少 下降 衰退 谢绝)",
    "meaning": "减少,下降,衰退,谢绝",
    "example": "You can decline it."
  },
  {
    "word": "decorate",
    "phonetic": "[ˈdekəreɪt]",
    "root": "decorate (装饰…修饰…)",
    "meaning": "装饰…修饰…",
    "example": "We decorate it."
  },
  {
    "word": "decoration",
    "phonetic": "[dekəˈreɪʃ(ə)n]",
    "root": "decoration (装饰修饰)",
    "meaning": "装饰修饰",
    "example": "Look at the decoration."
  },
  {
    "word": "decrease",
    "phonetic": "[dɪˈkriːs]",
    "root": "decrease (减少减小降低)",
    "meaning": "减少减小降低",
    "example": "You can decrease it."
  },
  {
    "word": "deed",
    "phonetic": "[diːd]",
    "root": "deed (行为事迹)",
    "meaning": "行为事迹",
    "example": "Look at the deed."
  },
  {
    "word": "deep",
    "phonetic": "[diːp]",
    "root": "deep (深 ad. 深深厚)",
    "meaning": "深 ad. 深深厚",
    "example": "It is very deep."
  },
  {
    "word": "deeply",
    "phonetic": "[ˈdiːplɪ]",
    "root": "deep(深的) + -ly(副词（...地）)",
    "meaning": "深深地",
    "example": "She spoke deeply."
  },
  {
    "word": "deer",
    "phonetic": "[dɪə(r)]",
    "root": "deer (鹿)",
    "meaning": "鹿",
    "example": "The deer runs away."
  },
  {
    "word": "defeat",
    "phonetic": "[dɪˈfiːt]",
    "root": "defeat (击败战胜)",
    "meaning": "击败战胜",
    "example": "Please defeat it."
  },
  {
    "word": "defend",
    "phonetic": "[dɪˈfend]",
    "root": "defend (防守保卫)",
    "meaning": "防守保卫",
    "example": "You can defend it."
  },
  {
    "word": "degree",
    "phonetic": "[dɪˈɡriː]",
    "root": "degree (程度度数学位)",
    "meaning": "程度度数学位",
    "example": "Look at the degree."
  },
  {
    "word": "delay",
    "phonetic": "[dɪˈleɪ]",
    "root": "delay (& n. 拖延延误延迟延)",
    "meaning": "& n. 拖延延误延迟延期耽搁",
    "example": "Please delay it."
  },
  {
    "word": "delete",
    "phonetic": "[dɪˈliːt]",
    "root": "delete (删去)",
    "meaning": "删去",
    "example": "Please delete it."
  },
  {
    "word": "deliberately",
    "phonetic": "[dɪˈlɪbərətlɪ]",
    "root": "deliberate(深思熟虑的 审慎的) + -ly(副词（...地）)",
    "meaning": "故意,蓄意,存心",
    "example": "They worked deliberately."
  },
  {
    "word": "delicate",
    "phonetic": "[ˈdelɪkət]",
    "root": "delicate (易损的易碎的)",
    "meaning": "易损的易碎的",
    "example": "This is very delicate."
  },
  {
    "word": "delicious",
    "phonetic": "[dɪˈlɪʃəs]",
    "root": "delicious (美味的可口的)",
    "meaning": "美味的可口的",
    "example": "This is very delicious."
  },
  {
    "word": "delight",
    "phonetic": "[dɪˈlaɪt]",
    "root": "delight (快乐乐事)",
    "meaning": "快乐乐事",
    "example": "I can see the delight."
  },
  {
    "word": "delighted",
    "phonetic": "[di'laitid]",
    "root": "delighted (高兴的快乐的)",
    "meaning": "高兴的快乐的",
    "example": "It is very delighted."
  },
  {
    "word": "deliver",
    "phonetic": "[dɪˈlɪvə(r)]",
    "root": "deliver (投递（信件邮包等）)",
    "meaning": "投递（信件邮包等）",
    "example": "We deliver it."
  },
  {
    "word": "demand",
    "phonetic": "[dɪˈmɑːnd; (US) dɪˈmænd]",
    "root": "词根 dem(人民)",
    "meaning": "要求",
    "example": "Please demand it."
  },
  {
    "word": "dentist",
    "phonetic": "[ˈdentɪst]",
    "root": "dentist (牙科医生 )",
    "meaning": "牙科医生 ",
    "example": "I like the dentist."
  },
  {
    "word": "department -store",
    "phonetic": "[dɪˈpɑːtmənt-stɔː(r)]",
    "root": "department  + store",
    "meaning": "百货商场",
    "example": "This is the department -store."
  },
  {
    "word": "departure",
    "phonetic": "[dɪˈpɑːtʃə(r)]",
    "root": "depart(离开 起程 出发) + -ure(名词)",
    "meaning": "离开启程",
    "example": "Look at the departure."
  },
  {
    "word": "depend",
    "phonetic": "[dɪˈpend]",
    "root": "depend (依靠依赖指望取决于)",
    "meaning": "依靠依赖指望取决于",
    "example": "It depends on you."
  },
  {
    "word": "deposit",
    "phonetic": "[dɪˈpɔzɪt]",
    "root": "deposit (/ n. 订金押金放下放)",
    "meaning": "/ n. 订金押金放下放置储存",
    "example": "You can deposit it."
  },
  {
    "word": "depth",
    "phonetic": "[depθ]",
    "root": "depth (深深度)",
    "meaning": "深深度",
    "example": "I like the depth."
  },
  {
    "word": "describe",
    "phonetic": "[dɪˈskraɪb]",
    "root": "describe (描写叙述)",
    "meaning": "描写叙述",
    "example": "Please describe it."
  },
  {
    "word": "description",
    "phonetic": "[dɪˈskrɪpʃ(ə)n]",
    "root": "description (描述描写)",
    "meaning": "描述描写",
    "example": "Look at the description."
  },
  {
    "word": "desert",
    "phonetic": "[dɪˈzɜːt]",
    "root": "desert (沙漠 vt. 舍弃 遗弃)",
    "meaning": "沙漠 vt. 舍弃 遗弃",
    "example": "I can see the desert."
  },
  {
    "word": "deserve",
    "phonetic": "[dɪˈzɜːv]",
    "root": "deserve (（不用于进行时态）应得应)",
    "meaning": "（不用于进行时态）应得应受",
    "example": "You can deserve it."
  },
  {
    "word": "design",
    "phonetic": "[dɪˈzaɪn]",
    "root": "design (& vt. n. 设计策)",
    "meaning": "& vt. n. 设计策划 图案图样样式",
    "example": "This is the design."
  },
  {
    "word": "desire",
    "phonetic": "[dɪˈzaɪə(r)]",
    "root": "desire (& n. 要求期望)",
    "meaning": "& n. 要求期望",
    "example": "You can desire it."
  },
  {
    "word": "desk",
    "phonetic": "[desk]",
    "root": "desk (书桌写字台)",
    "meaning": "书桌写字台",
    "example": "I can see the desk."
  },
  {
    "word": "desperate",
    "phonetic": "[ˈdespərət]",
    "root": "desperate (（因绝望而）不惜冒险的不)",
    "meaning": "（因绝望而）不惜冒险的不顾一切的拼命的",
    "example": "It is desperate."
  },
  {
    "word": "dessert",
    "phonetic": "[dɪˈzɜːt]",
    "root": "dessert (甜点)",
    "meaning": "甜点",
    "example": "This is the dessert."
  },
  {
    "word": "destination",
    "phonetic": "[destɪˈneɪʃ(ə)n]",
    "root": "destination (目的地终点)",
    "meaning": "目的地终点",
    "example": "This is the destination."
  },
  {
    "word": "destroy",
    "phonetic": "[dɪˈstrɔɪ]",
    "root": "destroy (破坏毁坏)",
    "meaning": "破坏毁坏",
    "example": "You can destroy it."
  },
  {
    "word": "detective",
    "phonetic": "[dɪˈtektɪv]",
    "root": "detect(察觉 发觉 侦察) + -ive(有...性质的)",
    "meaning": "侦探",
    "example": "I can see the detective."
  },
  {
    "word": "determination",
    "phonetic": "[dɪtɜːmɪˈneɪʃ(ə)n]",
    "root": "determination (决心)",
    "meaning": "决心",
    "example": "I like the determination."
  },
  {
    "word": "determine",
    "phonetic": "[dɪˈtɜːmɪn]",
    "root": "determine (决定决心)",
    "meaning": "决定决心",
    "example": "Please determine it."
  },
  {
    "word": "develop",
    "phonetic": "[dɪˈveləp]",
    "root": "develop (（使）发展（使）发达（使)",
    "meaning": "（使）发展（使）发达（使）发育开发 vt. 冲洗（照片）",
    "example": "We develop it."
  },
  {
    "word": "development",
    "phonetic": "[dɪˈveləpmənt]",
    "root": "develop(发展 研制 开发) + -ment(名词（行为/结果）)",
    "meaning": "发展发达发育开发",
    "example": "I like the development."
  },
  {
    "word": "devote",
    "phonetic": "[dɪˈvəʊt]",
    "root": "devote (把…奉献 把…专用（于）)",
    "meaning": "把…奉献, 把…专用（于）",
    "example": "Please devote it."
  },
  {
    "word": "devotion",
    "phonetic": "[dɪˈvəʊʃ(ə)n]",
    "root": "devotion (奉献奉献精神)",
    "meaning": "奉献奉献精神",
    "example": "This is the devotion."
  },
  {
    "word": "diagram",
    "phonetic": "[ˈdaɪəɡræm]",
    "root": "diagram (图表图样)",
    "meaning": "图表图样",
    "example": "I like the diagram."
  },
  {
    "word": "dial",
    "phonetic": "[ˈdaɪ(ə)l]",
    "root": "dial (拨（电话号码）)",
    "meaning": "拨（电话号码）",
    "example": "I dial it."
  },
  {
    "word": "diamond",
    "phonetic": "[ˈdaɪəmənd]",
    "root": "diamond (钻石金刚石纸牌中的方块)",
    "meaning": "钻石金刚石纸牌中的方块",
    "example": "Look at the diamond."
  },
  {
    "word": "diary",
    "phonetic": "[ˈdaɪərɪ]",
    "root": "diary (日记日记簿)",
    "meaning": "日记日记簿",
    "example": "I like the diary."
  },
  {
    "word": "dictation",
    "phonetic": "[dɪkˈteɪʃ(ə)n]",
    "root": "词根 dict(说)",
    "meaning": "听写",
    "example": "I like the dictation."
  },
  {
    "word": "dictionary",
    "phonetic": "[ˈdɪkʃənərɪ; (US) ˈdɪkʃənerɪ]",
    "root": "词根 dict(说)",
    "meaning": "词典字典",
    "example": "This is the dictionary."
  },
  {
    "word": "die",
    "phonetic": "[daɪ]",
    "root": "die (死)",
    "meaning": "死",
    "example": "Flowers die in winter."
  },
  {
    "word": "diet",
    "phonetic": "[daɪ]",
    "root": "diet (饮食)",
    "meaning": "饮食",
    "example": "Look at the diet."
  },
  {
    "word": "differ",
    "phonetic": "[ˈdɪfə(r)]",
    "root": "differ (相异有区别)",
    "meaning": "相异有区别",
    "example": "You can differ it."
  },
  {
    "word": "difference",
    "phonetic": "[ˈdɪfrəns]",
    "root": "differ(相异有区别) + -ence(名词（性质/状态）)",
    "meaning": "不同",
    "example": "I can see the difference."
  },
  {
    "word": "different",
    "phonetic": "[ˈdɪfrənt]",
    "root": "differ(相异有区别) + -ent(...的/人/物)",
    "meaning": "不同的有差异的",
    "example": "This is very different."
  },
  {
    "word": "difficult",
    "phonetic": "[ˈdɪfɪkəlt]",
    "root": "difficult (难艰难不易相处)",
    "meaning": "难艰难不易相处",
    "example": "It looks difficult."
  },
  {
    "word": "difficulty",
    "phonetic": "[ˈdɪfɪkəltɪ]",
    "root": "difficulty (困难费力)",
    "meaning": "困难费力",
    "example": "I like the difficulty."
  },
  {
    "word": "digest",
    "phonetic": "[dɪˈdʒest, daɪˈdʒest]",
    "root": "digest (消化 领会)",
    "meaning": "消化, 领会",
    "example": "I digest it."
  },
  {
    "word": "digital",
    "phonetic": "[ˈdɪdʒɪt(ə)l]",
    "root": "digital (数字的数码的)",
    "meaning": "数字的数码的",
    "example": "It is very digital."
  },
  {
    "word": "dignity",
    "phonetic": "[ˈdɪɡnɪtɪ]",
    "root": "dignity (庄重庄严尊严尊贵高尚)",
    "meaning": "庄重庄严尊严尊贵高尚",
    "example": "This is the dignity."
  },
  {
    "word": "dilemma",
    "phonetic": "[daɪˈlemə]",
    "root": "dilemma (（进退两难的）窘境困境)",
    "meaning": "（进退两难的）窘境困境",
    "example": "I like the dilemma."
  },
  {
    "word": "dimension",
    "phonetic": "[dɪˈmenʃ(ə)n]",
    "root": "dimension (量度尺寸面积程度范围)",
    "meaning": "量度尺寸面积程度范围",
    "example": "This is the dimension."
  },
  {
    "word": "dine",
    "phonetic": "[daɪn]",
    "root": "dine (吃饭（指正式）进餐)",
    "meaning": "吃饭（指正式）进餐",
    "example": "I dine it."
  },
  {
    "word": "dinner",
    "phonetic": "[ˈdɪnə(r)]",
    "root": "dinner (正餐宴会)",
    "meaning": "正餐宴会",
    "example": "This is the dinner."
  },
  {
    "word": "dinosaur",
    "phonetic": "[ˈdaɪnəsɔː(r)]",
    "root": "dinosaur (恐龙)",
    "meaning": "恐龙",
    "example": "I can see the dinosaur."
  },
  {
    "word": "dioxide",
    "phonetic": "[daɪˈɔksaɪd]",
    "root": "dioxide (二氧化物)",
    "meaning": "二氧化物",
    "example": "Look at the dioxide."
  },
  {
    "word": "dip",
    "phonetic": "[dɪp]",
    "root": "dip (浸蘸把…放入又取出)",
    "meaning": "浸蘸把…放入又取出",
    "example": "Please dip it."
  },
  {
    "word": "diploma",
    "phonetic": "[dɪˈpləʊmə]",
    "root": "diploma (毕业文凭学位证书)",
    "meaning": "毕业文凭学位证书",
    "example": "This is the diploma."
  },
  {
    "word": "direct",
    "phonetic": "[dɪˈrekt, daɪˈrekt]",
    "root": "direct (/ vt. 直接的直达的)",
    "meaning": "/ vt. 直接的直达的直截了当的 指挥指导监督管理指挥（演奏）导演（电影）",
    "example": "This is very direct."
  },
  {
    "word": "direction",
    "phonetic": "[dɪˈrekʃ(ə)n, daɪˈrekʃ(ə)n]",
    "root": "direction (方向方位)",
    "meaning": "方向方位",
    "example": "I like the direction."
  },
  {
    "word": "director",
    "phonetic": "[dɪˈrektə(r)]",
    "root": "direct(/ vt. 直接的直达的) + -or(人/物)",
    "meaning": "所长处长主任董事导演",
    "example": "Look at the director."
  },
  {
    "word": "directory",
    "phonetic": "[dɪˈrektərɪ]",
    "root": "direct(/ vt. 直接的直达的) + -ory(...的/场所)",
    "meaning": "姓名地址录",
    "example": "I can see the directory."
  },
  {
    "word": "dirt",
    "phonetic": "[dɜːt]",
    "root": "dirt (污物脏物)",
    "meaning": "污物脏物",
    "example": "I like the dirt."
  },
  {
    "word": "dirty",
    "phonetic": "[ˈdɜːtɪ]",
    "root": "dirty (脏的)",
    "meaning": "脏的",
    "example": "It looks dirty."
  },
  {
    "word": "disability",
    "phonetic": "[dɪsəˈbɪlɪtɪ]",
    "root": "dis-(不/分离) + ability(能力才能)",
    "meaning": "残疾无能",
    "example": "Look at the disability."
  },
  {
    "word": "disabled",
    "phonetic": "[dɪsˈeɪb(ə)ld]",
    "root": "disabled (残废的残疾的)",
    "meaning": "残废的残疾的",
    "example": "It is very disabled."
  },
  {
    "word": "disadvantage",
    "phonetic": "[dɪsədˈvɑːntɪdʒ]",
    "root": "dis-(不/分离) + advantage(优点 好处)",
    "meaning": "不利条件弱点",
    "example": "I can see the disadvantage."
  },
  {
    "word": "disagree",
    "phonetic": "[dɪsəˈɡriː]",
    "root": "dis-(不/分离) + agree(同意 赞成)",
    "meaning": "意见不一致持不同意见",
    "example": "You can disagree it."
  },
  {
    "word": "disagreement",
    "phonetic": "[dɪsəˈɡriːmənt]",
    "root": "dis-(不/分离) + agreement(同意一致协定协议)",
    "meaning": "意见不一致相违争论",
    "example": "Look at the disagreement."
  },
  {
    "word": "disappear",
    "phonetic": "[dɪsəˈpɪə(r)]",
    "root": "dis-(不/分离) + appear(出现露面)",
    "meaning": "消失",
    "example": "The sun disappeared behind clouds."
  },
  {
    "word": "disappoint",
    "phonetic": "[dɪsəˈpɔɪnt]",
    "root": "dis-(不/分离) + appoint(任命委任安排确定（时间地)",
    "meaning": "使失望",
    "example": "Please disappoint it."
  },
  {
    "word": "disappointment",
    "phonetic": "[dɪsəˈpɔɪntmənt]",
    "root": "dis-(不/分离) + appointment(约会)",
    "meaning": "失望沮丧",
    "example": "I can see the disappointment."
  },
  {
    "word": "disaster",
    "phonetic": "[dɪˈzɑːstə(r); (US) dɪzˈæstər]",
    "root": "disaster (灾难祸患)",
    "meaning": "灾难祸患",
    "example": "I can see the disaster."
  },
  {
    "word": "discount",
    "phonetic": "[ˈdɪskaʊnt]",
    "root": "dis-(不/分离) + count(数 点数)",
    "meaning": "折扣",
    "example": "I can see the discount."
  },
  {
    "word": "discourage",
    "phonetic": "[dɪˈskʌrɪdʒ]",
    "root": "dis-(不/分离) + courage(勇气 胆略)",
    "meaning": "（使）气馁打消（做…的念头）",
    "example": "I discourage it."
  },
  {
    "word": "discover",
    "phonetic": "[dɪˈskʌvə(r)]",
    "root": "dis-(不/分离) + cover(覆盖)",
    "meaning": "发现",
    "example": "We discover it."
  },
  {
    "word": "discovery",
    "phonetic": "[dɪˈskʌvərɪ]",
    "root": "discovery (发现)",
    "meaning": "发现",
    "example": "Look at the discovery."
  },
  {
    "word": "discrimination",
    "phonetic": "[dɪskrɪmɪˈneɪʃ(ə)n]",
    "root": "discrimination (歧视)",
    "meaning": "歧视",
    "example": "I like the discrimination."
  },
  {
    "word": "discuss",
    "phonetic": "[dɪsˈkʌs]",
    "root": "discuss (讨论议论)",
    "meaning": "讨论议论",
    "example": "I discuss it."
  },
  {
    "word": "discussion",
    "phonetic": "[dɪsˈkʌʃ(ə)n]",
    "root": "discussion (讨论辩论)",
    "meaning": "讨论辩论",
    "example": "Look at the discussion."
  },
  {
    "word": "disease",
    "phonetic": "[dɪˈziːz]",
    "root": "dis-(不/分离) + ease(减轻缓解（难度或严重程度)",
    "meaning": "病疾病",
    "example": "Look at the disease."
  },
  {
    "word": "disgusting",
    "phonetic": "[dɪsˈɡʌstɪŋ]",
    "root": "disgusting (极糟的令人不快的令人厌恶)",
    "meaning": "极糟的令人不快的令人厌恶的",
    "example": "This is very disgusting."
  },
  {
    "word": "dish",
    "phonetic": "[dɪʃ]",
    "root": "dish (盘碟盘装菜盘形物)",
    "meaning": "盘碟盘装菜盘形物",
    "example": "This is the dish."
  },
  {
    "word": "dislike",
    "phonetic": "[dɪsˈlaɪk]",
    "root": "dis-(不/分离) + like(喜欢)",
    "meaning": "不喜爱厌恶",
    "example": "We dislike it."
  },
  {
    "word": "dismiss",
    "phonetic": "[dɪsˈmɪs]",
    "root": "dis-(不/分离) + miss(错过)",
    "meaning": "让……离开遣散解散解雇",
    "example": "You can dismiss it."
  },
  {
    "word": "disobey",
    "phonetic": "[dɪsəˈbeɪ]",
    "root": "dis-(不/分离) + obey(服从顺从听从)",
    "meaning": "不服从",
    "example": "We disobey it."
  },
  {
    "word": "distance",
    "phonetic": "[ˈdɪstəns]",
    "root": "distance (距离)",
    "meaning": "距离",
    "example": "I can see the distance."
  },
  {
    "word": "distant",
    "phonetic": "[ˈdɪst(ə)nt]",
    "root": "distant (远的遥远的)",
    "meaning": "远的遥远的",
    "example": "This is very distant."
  },
  {
    "word": "distinction",
    "phonetic": "[dɪˈstɪŋkʃ(ə)n]",
    "root": "distinction (差别 区别 优秀 卓越)",
    "meaning": "差别,区别,优秀,卓越",
    "example": "Look at the distinction."
  },
  {
    "word": "distinguish",
    "phonetic": "[dɪˈstɪŋɡwɪʃ]",
    "root": "distinguish (区分辨别分清)",
    "meaning": "区分辨别分清",
    "example": "We distinguish it."
  },
  {
    "word": "distribute",
    "phonetic": "[dɪˈstrɪbjuːt]",
    "root": "dis-(不/分离) + tribute(贡物 献礼 贡献)",
    "meaning": "分发分配",
    "example": "We distribute it."
  },
  {
    "word": "district",
    "phonetic": "[ˈdɪstrɪkt]",
    "root": "district (区地区区域)",
    "meaning": "区地区区域",
    "example": "This is the district."
  },
  {
    "word": "disturb",
    "phonetic": "[dɪˈstɜːb]",
    "root": "disturb (扰乱打扰)",
    "meaning": "扰乱打扰",
    "example": "Please disturb it."
  },
  {
    "word": "disturbing",
    "phonetic": "[dɪˈstɜːbɪŋ]",
    "root": "disturbing (令人不安的引起恐慌的)",
    "meaning": "令人不安的引起恐慌的",
    "example": "It is disturbing."
  },
  {
    "word": "dive",
    "phonetic": "[daɪv]",
    "root": "dive (跳水)",
    "meaning": "跳水",
    "example": "I dive it."
  },
  {
    "word": "diverse",
    "phonetic": "[daɪˈvɜːs]",
    "root": "diverse (不同的多种多样形形色色的)",
    "meaning": "不同的多种多样形形色色的",
    "example": "I diverse it."
  },
  {
    "word": "divide",
    "phonetic": "[dɪˈvaɪd]",
    "root": "divide (分划分)",
    "meaning": "分划分",
    "example": "We divide it."
  },
  {
    "word": "division",
    "phonetic": "[dɪˈvɪʒ(ə)n]",
    "root": "division (（算术用语）除)",
    "meaning": "（算术用语）除",
    "example": "I can see the division."
  },
  {
    "word": "divorce",
    "phonetic": "[dɪˈvɔːs]",
    "root": "divorce (离婚)",
    "meaning": "离婚",
    "example": "You can divorce it."
  },
  {
    "word": "dizzy",
    "phonetic": "[ˈdɪzɪ]",
    "root": "dizzy (头眩目晕的)",
    "meaning": "头眩目晕的",
    "example": "It is very dizzy."
  },
  {
    "word": "doctor",
    "phonetic": "[ˈdɔktə(r)]",
    "root": "doctor (医生大夫博士)",
    "meaning": "医生大夫博士",
    "example": "I like the doctor."
  },
  {
    "word": "document",
    "phonetic": "[ˈdɔkjʊmənt]",
    "root": "document (文件文献)",
    "meaning": "文件文献",
    "example": "I like the document."
  },
  {
    "word": "dog",
    "phonetic": "[dɔɡ; (US) dɔːɡ]",
    "root": "dog (狗)",
    "meaning": "狗",
    "example": "The dog runs fast."
  },
  {
    "word": "doll",
    "phonetic": "[dɔl; (US) dɔːl]",
    "root": "doll (玩偶玩具娃娃)",
    "meaning": "玩偶玩具娃娃",
    "example": "I like the doll."
  },
  {
    "word": "dollar",
    "phonetic": "[dɔl; (US) dɔːl]",
    "root": "dollar (元（美国加拿大澳大利亚等)",
    "meaning": "元（美国加拿大澳大利亚等国货币单位）",
    "example": "Look at the dollar."
  },
  {
    "word": "door",
    "phonetic": "[dɔː(r)]",
    "root": "door (门)",
    "meaning": "门",
    "example": "Close the door."
  },
  {
    "word": "dormitory",
    "phonetic": "[ˈdɔːmɪtərɪ; (US) ˈdɔːrmɪtɔːrɪ]",
    "root": "dormitory (学生宿舍（缩写式dorm)",
    "meaning": "学生宿舍（缩写式dorm）",
    "example": "I can see the dormitory."
  },
  {
    "word": "dot",
    "phonetic": "[dɔt]",
    "root": "dot (点小点圆点)",
    "meaning": "点小点圆点",
    "example": "I can see the dot."
  },
  {
    "word": "double",
    "phonetic": "[ˈdʌb(ə)l]",
    "root": "double (两倍.双的 n. 两个.)",
    "meaning": "两倍.双的 n. 两个.双",
    "example": "This is very double."
  },
  {
    "word": "doubt",
    "phonetic": "[daʊt]",
    "root": "doubt (& v. 怀疑疑惑)",
    "meaning": "& v. 怀疑疑惑",
    "example": "Look at the doubt."
  },
  {
    "word": "down",
    "phonetic": "[daʊn]",
    "root": "down (沿着沿…而下 ad. 向)",
    "meaning": "沿着沿…而下 ad. 向下",
    "example": "Sit down, please."
  },
  {
    "word": "download",
    "phonetic": "['daunləud]",
    "root": "download (& v. 下载)",
    "meaning": "& v. 下载",
    "example": "Look at the download."
  },
  {
    "word": "downstairs",
    "phonetic": "[ˈdaʊnsteəz]",
    "root": "downstairs (在楼下到楼下)",
    "meaning": "在楼下到楼下",
    "example": "It is very downstairs."
  },
  {
    "word": "downtown",
    "phonetic": "[ˈdaʊntaʊn]",
    "root": "downtown (往或在城市的商业区（或中)",
    "meaning": "往或在城市的商业区（或中心区闹市区） n. 城市的商业区中心区闹市区 a.城市的商业区的中心区的闹市",
    "example": "He did it downtown."
  },
  {
    "word": "downward",
    "phonetic": "[ˈdaʊnwəd]",
    "root": "down(向下) + -ward(向...)",
    "meaning": "向下",
    "example": "They worked downward."
  },
  {
    "word": "dozen",
    "phonetic": "[ˈdaʊnwəd]",
    "root": "dozen (十二个几十许多)",
    "meaning": "十二个几十许多",
    "example": "Look at the dozen."
  },
  {
    "word": "draft",
    "phonetic": "[drɑːft; (US) dræft]",
    "root": "draft (/ v. 草稿草案起草草)",
    "meaning": "/ v. 草稿草案起草草拟",
    "example": "I can see the draft."
  },
  {
    "word": "drag",
    "phonetic": "[dræɡ]",
    "root": "drag (拖拽)",
    "meaning": "拖拽",
    "example": "I drag it."
  },
  {
    "word": "drawback",
    "phonetic": "[ˈdrɔːbæk]",
    "root": "drawback (缺点不利条件)",
    "meaning": "缺点不利条件",
    "example": "I like the drawback."
  },
  {
    "word": "drawer",
    "phonetic": "[ˈdrɔːə(r)]",
    "root": "draw(画 绘制) + -er(人/物/工具)",
    "meaning": "抽屉",
    "example": "I can see the drawer."
  },
  {
    "word": "drawing",
    "phonetic": "[ˈdrɔːɪŋ]",
    "root": "drawing (图画素描 绘画)",
    "meaning": "图画素描,绘画",
    "example": "This is the drawing."
  },
  {
    "word": "dress",
    "phonetic": "[dres]",
    "root": "dress (女服连衣裙(统指)服装童)",
    "meaning": "女服连衣裙(统指)服装童装 v. 穿衣穿着",
    "example": "I like the dress."
  },
  {
    "word": "drill",
    "phonetic": "[drɪl]",
    "root": "drill (钻头（反复的）训练 vt)",
    "meaning": "钻头（反复的）训练 vt. 钻(孔) 在…上钻孔重复训练",
    "example": "I like the drill."
  },
  {
    "word": "drink",
    "phonetic": "[drɪŋk]",
    "root": "drink (饮料喝酒 )",
    "meaning": "饮料喝酒 ",
    "example": "I drink water."
  },
  {
    "word": "driver",
    "phonetic": "[ˈdraɪvə(r)]",
    "root": "driver (司机驾驶员)",
    "meaning": "司机驾驶员",
    "example": "Look at the driver."
  },
  {
    "word": "drop",
    "phonetic": "[drɔp]",
    "root": "drop (滴 v.掉下.落下.投递)",
    "meaning": "滴 v.掉下.落下.投递.放弃",
    "example": "I like the drop."
  },
  {
    "word": "drown",
    "phonetic": "[draʊn]",
    "root": "drown (溺死淹没)",
    "meaning": "溺死淹没",
    "example": "I drown it."
  },
  {
    "word": "drug",
    "phonetic": "[drʌɡ]",
    "root": "drug (药药物毒品)",
    "meaning": "药药物毒品",
    "example": "Look at the drug."
  },
  {
    "word": "drum",
    "phonetic": "[drʌm]",
    "root": "drum (鼓)",
    "meaning": "鼓",
    "example": "This is the drum."
  },
  {
    "word": "drunk",
    "phonetic": "[drʌŋk]",
    "root": "drunk (醉的)",
    "meaning": "醉的",
    "example": "It is very drunk."
  },
  {
    "word": "dry",
    "phonetic": "[draɪ]",
    "root": "dry (使…干弄干擦干 a. 干)",
    "meaning": "使…干弄干擦干 a. 干的干燥的",
    "example": "It is dry."
  },
  {
    "word": "duck",
    "phonetic": "[dʌk]",
    "root": "duck (鸭子)",
    "meaning": "鸭子",
    "example": "I can see the duck."
  },
  {
    "word": "due",
    "phonetic": "[djuː; (US) duː]",
    "root": "due (预期的约定的)",
    "meaning": "预期的约定的",
    "example": "It is very due."
  },
  {
    "word": "dull",
    "phonetic": "[dʌl]",
    "root": "dull (阴暗的单调无味)",
    "meaning": "阴暗的单调无味",
    "example": "This is very dull."
  },
  {
    "word": "dumpling",
    "phonetic": "[ˈdʌmplɪŋ]",
    "root": "dumpling (饺子)",
    "meaning": "饺子",
    "example": "This is the dumpling."
  },
  {
    "word": "during",
    "phonetic": "[ˈdjʊərɪŋ; (US) ˈdʊərɪŋ]",
    "root": "词根 dur(持久)",
    "meaning": "在…期间在…过程中",
    "example": "It rained during the night."
  },
  {
    "word": "dusk",
    "phonetic": "[dʌsk]",
    "root": "dusk (黄昏)",
    "meaning": "黄昏",
    "example": "I can see the dusk."
  },
  {
    "word": "dust",
    "phonetic": "[dʌst]",
    "root": "dust (灰尘尘土)",
    "meaning": "灰尘尘土",
    "example": "This is the dust."
  },
  {
    "word": "dustbin",
    "phonetic": "[ˈdʌstbɪn]",
    "root": "dustbin (垃圾箱)",
    "meaning": "垃圾箱",
    "example": "I can see the dustbin."
  },
  {
    "word": "dusty",
    "phonetic": "[ˈdʌstɪ]",
    "root": "dusty (尘土般的尘土多的)",
    "meaning": "尘土般的尘土多的",
    "example": "It is dusty."
  },
  {
    "word": "duty",
    "phonetic": "[ˈdjuːtɪ; (US) ˈduːtɪ]",
    "root": "duty (责任义务)",
    "meaning": "责任义务",
    "example": "This is the duty."
  },
  {
    "word": "dynamic",
    "phonetic": "[daɪˈnæmɪk]",
    "root": "dynamic (充满活力 精力充沛的)",
    "meaning": "充满活力,精力充沛的",
    "example": "It is dynamic."
  },
  {
    "word": "dynasty",
    "phonetic": "[ˈdɪnəstɪ; (US) ˈdaɪnəstɪ]",
    "root": "dynasty (王朝朝代)",
    "meaning": "王朝朝代",
    "example": "Look at the dynasty."
  },
  {
    "word": "each",
    "phonetic": "[iːtʃ]",
    "root": "each (& pron.每人.每个)",
    "meaning": "& pron.每人.每个.每件",
    "example": "She spoke each."
  },
  {
    "word": "eager",
    "phonetic": "[ˈiːɡə(r)]",
    "root": "eager (渴望的热切的)",
    "meaning": "渴望的热切的",
    "example": "It is very eager."
  },
  {
    "word": "eagle",
    "phonetic": "[ˈiːɡ(ə)l]",
    "root": "eagle (鹰)",
    "meaning": "鹰",
    "example": "Look at the eagle."
  },
  {
    "word": "ear",
    "phonetic": "[ɪə(r)]",
    "root": "ear (耳朵.耳状物听力听觉)",
    "meaning": "耳朵.耳状物听力听觉",
    "example": "This is the ear."
  },
  {
    "word": "early",
    "phonetic": "[ɜːlɪ]",
    "root": "ear(耳朵) + -ly(副词（...地）)",
    "meaning": "早的 ad. 早地",
    "example": "I get up early."
  },
  {
    "word": "earn",
    "phonetic": "[ɜːn]",
    "root": "earn (挣得赚得)",
    "meaning": "挣得赚得",
    "example": "I earn it."
  },
  {
    "word": "earth",
    "phonetic": "[ɜːθ]",
    "root": "ear(耳朵) + -th(名词（性质）)",
    "meaning": "地球土泥大地",
    "example": "This is the earth."
  },
  {
    "word": "earthquake",
    "phonetic": "[ˈɜːθkweɪk]",
    "root": "earthquake (地震)",
    "meaning": "地震",
    "example": "I can see the earthquake."
  },
  {
    "word": "ease",
    "phonetic": "[iːz]",
    "root": "ease (减轻缓解（难度或严重程度)",
    "meaning": "减轻缓解（难度或严重程度）",
    "example": "You can ease it."
  },
  {
    "word": "easily",
    "phonetic": "[ˈiːzɪlɪ]",
    "root": "easily (容易地)",
    "meaning": "容易地",
    "example": "He ran easily."
  },
  {
    "word": "east",
    "phonetic": "[iːst]",
    "root": "east (东方东部的朝东的从东方来)",
    "meaning": "东方东部的朝东的从东方来 ad. 在东方向东方从东方 n. 东东方东部",
    "example": "This is very east."
  },
  {
    "word": "easter",
    "phonetic": "[ˈiːstə(r)]",
    "root": "east(东) + -er(人/物/工具)",
    "meaning": "复活节",
    "example": "This is the easter."
  },
  {
    "word": "eastern",
    "phonetic": "[ˈiːst(ə)n]",
    "root": "eastern (东方的东部的)",
    "meaning": "东方的东部的",
    "example": "It is very eastern."
  },
  {
    "word": "eastwards",
    "phonetic": "[ˈiːstwədz]",
    "root": "eastwards (向东)",
    "meaning": "向东",
    "example": "They worked eastwards."
  },
  {
    "word": "easy",
    "phonetic": "[ˈiːzɪ]",
    "root": "easy (容易的不费力的)",
    "meaning": "容易的不费力的",
    "example": "It looks easy."
  },
  {
    "word": "easy--going",
    "phonetic": "[ˈiːzɪ-ˈɡəʊɪŋ]",
    "root": "easy + going",
    "meaning": "随和的",
    "example": "It is very easy--going."
  },
  {
    "word": "ecology",
    "phonetic": "[ɪˈkɔlədʒɪ]",
    "root": "ecology (生态生态学)",
    "meaning": "生态生态学",
    "example": "This is the ecology."
  },
  {
    "word": "edge",
    "phonetic": "[edʒ]",
    "root": "edge (边缘)",
    "meaning": "边缘",
    "example": "I can see the edge."
  },
  {
    "word": "edition",
    "phonetic": "[ɪˈdɪʃ(ə)n]",
    "root": "edition (（发行物的）版版（本）)",
    "meaning": "（发行物的）版版（本）",
    "example": "This is the edition."
  },
  {
    "word": "editor",
    "phonetic": "[ˈedɪtə(r)]",
    "root": "edit(编辑 编纂 校订) + -or(人/物)",
    "meaning": "编辑",
    "example": "I can see the editor."
  },
  {
    "word": "educate",
    "phonetic": "[ˈedjʊkeɪt]",
    "root": "educate (教育培养)",
    "meaning": "教育培养",
    "example": "We educate it."
  },
  {
    "word": "educator",
    "phonetic": "['edju:keitə(r)]",
    "root": "educator (教育家)",
    "meaning": "教育家",
    "example": "I like the educator."
  },
  {
    "word": "education",
    "phonetic": "[edjʊˈkeɪʃ(ə)n]",
    "root": "education (教育培养)",
    "meaning": "教育培养",
    "example": "Look at the education."
  },
  {
    "word": "effect",
    "phonetic": "[ɪˈfekt]",
    "root": "effect (效果作用)",
    "meaning": "效果作用",
    "example": "I can see the effect."
  },
  {
    "word": "effort",
    "phonetic": "[ˈefət]",
    "root": "effort (努力艰难的尝试)",
    "meaning": "努力艰难的尝试",
    "example": "Look at the effort."
  },
  {
    "word": "egg",
    "phonetic": "[eɡ]",
    "root": "egg (蛋卵)",
    "meaning": "蛋卵",
    "example": "I can see the egg."
  },
  {
    "word": "eggplant",
    "phonetic": "[ˈeɡplɑːnt]",
    "root": "egg(蛋) + plant(植物)",
    "meaning": "茄子",
    "example": "The eggplant is purple."
  },
  {
    "word": "egyptian",
    "phonetic": "[ɪˈdʒɪpʃ(ə)n]",
    "root": "egyptian (埃及的埃及人的埃及语的 )",
    "meaning": "埃及的埃及人的埃及语的 n. 埃及人",
    "example": "It is egyptian."
  },
  {
    "word": "eight",
    "phonetic": "[eɪt]",
    "root": "eight (八)",
    "meaning": "八",
    "example": "There are eight balls."
  },
  {
    "word": "eighteen",
    "phonetic": "[ˈeɪˈtiːn]",
    "root": "eighteen (十八)",
    "meaning": "十八",
    "example": "She is eighteen."
  },
  {
    "word": "eighth",
    "phonetic": "[eɪtθ]",
    "root": "eighth (第八)",
    "meaning": "第八",
    "example": "This is the eighth day."
  },
  {
    "word": "eighty",
    "phonetic": "[ˈeɪtɪ]",
    "root": "eighty (八十)",
    "meaning": "八十",
    "example": "He is eighty years old."
  },
  {
    "word": "either",
    "phonetic": "[ˈaɪðə(r)]",
    "root": "either (两方任一方的二者之一 c)",
    "meaning": "两方任一方的二者之一 conj. 二者之一要么……",
    "example": "She spoke either."
  },
  {
    "word": "elder",
    "phonetic": "[ˈeldə(r)]",
    "root": "elder (长者前辈)",
    "meaning": "长者前辈",
    "example": "This is the elder."
  },
  {
    "word": "elect",
    "phonetic": "[ɪˈlekt]",
    "root": "elect (（投票）选举)",
    "meaning": "（投票）选举",
    "example": "Please elect it."
  },
  {
    "word": "electric",
    "phonetic": "[ɪˈlektrɪk]",
    "root": "electric (电的)",
    "meaning": "电的",
    "example": "This is very electric."
  },
  {
    "word": "electrical",
    "phonetic": "[ɪˈlektrɪk(ə)l]",
    "root": "electric(电的) + -al(...的)",
    "meaning": "电的电器的",
    "example": "It is very electrical."
  },
  {
    "word": "electricity",
    "phonetic": "[ɪlekˈtrɪsɪtɪ]",
    "root": "electric(电的) + -ity(名词（性质/状态）)",
    "meaning": "电电流",
    "example": "I can see the electricity."
  },
  {
    "word": "electronic",
    "phonetic": "[ɪlekˈtrɔnɪk]",
    "root": "electron(电子) + -ic(...的)",
    "meaning": "电子的",
    "example": "It is very electronic."
  },
  {
    "word": "elegant",
    "phonetic": "[ˈelɪɡənt]",
    "root": "elegant (文雅的 漂亮的 精美的)",
    "meaning": "文雅的,漂亮的,精美的",
    "example": "It looks elegant."
  },
  {
    "word": "elephant",
    "phonetic": "[ˈelɪfənt]",
    "root": "elephant (象)",
    "meaning": "象",
    "example": "I can see the elephant."
  },
  {
    "word": "eleven",
    "phonetic": "[ɪˈlev(ə)n]",
    "root": "eleven (十一)",
    "meaning": "十一",
    "example": "There are eleven players."
  },
  {
    "word": "else",
    "phonetic": "[els]",
    "root": "else (别的其他的)",
    "meaning": "别的其他的",
    "example": "She spoke else."
  },
  {
    "word": "embarrass",
    "phonetic": "[ɪmˈbærəs]",
    "root": "embarrass (使窘迫尴尬)",
    "meaning": "使窘迫尴尬",
    "example": "You can embarrass it."
  },
  {
    "word": "embassy",
    "phonetic": "[ˈembəsɪ]",
    "root": "embassy (大使馆)",
    "meaning": "大使馆",
    "example": "This is the embassy."
  },
  {
    "word": "emergency",
    "phonetic": "[ɪˈmɜːdʒənsɪ]",
    "root": "emergency (紧急情况或状态)",
    "meaning": "紧急情况或状态",
    "example": "I can see the emergency."
  },
  {
    "word": "emperor",
    "phonetic": "[ˈempərə(r)]",
    "root": "emperor (皇帝)",
    "meaning": "皇帝",
    "example": "Look at the emperor."
  },
  {
    "word": "empire",
    "phonetic": "[ˈempaɪə(r)]",
    "root": "empire (帝国)",
    "meaning": "帝国",
    "example": "Look at the empire."
  },
  {
    "word": "employ",
    "phonetic": "[ɪmˈplɔɪ]",
    "root": "employ (雇佣)",
    "meaning": "雇佣",
    "example": "You can employ it."
  },
  {
    "word": "empty",
    "phonetic": "[ˈemptɪ]",
    "root": "empty (空的)",
    "meaning": "空的",
    "example": "This is very empty."
  },
  {
    "word": "encourage",
    "phonetic": "[ɪnˈkʌrɪdʒ]",
    "root": "encourage (鼓励)",
    "meaning": "鼓励",
    "example": "We encourage it."
  },
  {
    "word": "encouragement",
    "phonetic": "[ɪnˈkʌrɪdʒmənt]",
    "root": "encourage(鼓励) + -ment(名词（行为/结果）)",
    "meaning": "鼓励",
    "example": "I like the encouragement."
  },
  {
    "word": "end",
    "phonetic": "[end]",
    "root": "end (末尾终点结束 v. 结束)",
    "meaning": "末尾终点结束 v. 结束终止",
    "example": "I like the end."
  },
  {
    "word": "ending",
    "phonetic": "[ˈendɪŋ]",
    "root": "ending (结局结尾最后)",
    "meaning": "结局结尾最后",
    "example": "I like the ending."
  },
  {
    "word": "endless",
    "phonetic": "[ˈendlɪs]",
    "root": "end(& v 末端 终点 结束) + -less(无...的)",
    "meaning": "无止境的 没完的",
    "example": "It is very endless."
  },
  {
    "word": "enemy",
    "phonetic": "[ˈenɪmɪ]",
    "root": "enemy (敌人敌军)",
    "meaning": "敌人敌军",
    "example": "Look at the enemy."
  },
  {
    "word": "energetic",
    "phonetic": "[enəˈdʒetɪk]",
    "root": "energetic (精力旺盛的)",
    "meaning": "精力旺盛的",
    "example": "It looks energetic."
  },
  {
    "word": "energ",
    "phonetic": "[ˈenədʒɪ]",
    "root": "energ (精力能量)",
    "meaning": "n. 精力能量",
    "example": "I can see the energ."
  },
  {
    "word": "engine",
    "phonetic": "[ˈendʒɪn]",
    "root": "engine (发动机引擎)",
    "meaning": "发动机引擎",
    "example": "This is the engine."
  },
  {
    "word": "engineer",
    "phonetic": "[endʒɪˈnɪə(r)]",
    "root": "engine(发动机引擎) + -er(人/物/工具)",
    "meaning": "工程师技师",
    "example": "I like the engineer."
  },
  {
    "word": "english",
    "phonetic": "[ˈɪŋɡlɪʃ]",
    "root": "english (英国的英国人的英语的 n)",
    "meaning": "英国的英国人的英语的 n. 英语",
    "example": "It is very english."
  },
  {
    "word": "english -speaking",
    "phonetic": "[ˈɪŋɡlɪʃ-spiːk]",
    "root": "english  + speaking",
    "meaning": "说英语的",
    "example": "This is very english -speaking."
  },
  {
    "word": "enjoy",
    "phonetic": "[ɪnˈdʒɔɪ]",
    "root": "enjoy (欣赏享受乐趣喜欢)",
    "meaning": "欣赏享受乐趣喜欢",
    "example": "I enjoy music."
  },
  {
    "word": "enjoyable",
    "phonetic": "[ɪnˈdʒɔɪəb(ə)l]",
    "root": "enjoy(喜欢 享受...乐趣) + -able(可...的)",
    "meaning": "愉快的有趣的",
    "example": "This is very enjoyable."
  },
  {
    "word": "enlarge",
    "phonetic": "[ɪnˈlɑːdʒ]",
    "root": "enlarge (扩大)",
    "meaning": "扩大",
    "example": "You can enlarge it."
  },
  {
    "word": "enough",
    "phonetic": "[ɪˈnʌf]",
    "root": "enough (足够充足 a. 足够充分)",
    "meaning": "足够充足 a. 足够充分的 ad. 足够地充分地",
    "example": "It is very enough."
  },
  {
    "word": "enquiry",
    "phonetic": "[ɪnˈkwaɪərɪ]",
    "root": "enquiry (询问)",
    "meaning": "询问",
    "example": "I like the enquiry."
  },
  {
    "word": "enter",
    "phonetic": "[ˈentə(r)]",
    "root": "enter (进入)",
    "meaning": "进入",
    "example": "I enter it."
  },
  {
    "word": "enterprise",
    "phonetic": "[ˈentəpraɪz]",
    "root": "enterprise (公司企事业单位)",
    "meaning": "公司企事业单位",
    "example": "I can see the enterprise."
  },
  {
    "word": "entertainment",
    "phonetic": "[entəˈteɪnmənt]",
    "root": "entertain(使欢乐 招待) + -ment(名词（行为/结果）)",
    "meaning": "娱乐",
    "example": "Look at the entertainment."
  },
  {
    "word": "enthusiastic",
    "phonetic": "[ɪnθjuːzɪˈæstɪk]",
    "root": "enthusiastic (热情的热心的)",
    "meaning": "热情的热心的",
    "example": "It looks enthusiastic."
  },
  {
    "word": "entire",
    "phonetic": "[ɪnˈtaɪə(r)]",
    "root": "entire (整个的全部的)",
    "meaning": "整个的全部的",
    "example": "This is very entire."
  },
  {
    "word": "entrance",
    "phonetic": "[ˈentrəns]",
    "root": "entrance (入口入场进入的权利 入学)",
    "meaning": "入口入场进入的权利;入学许可",
    "example": "This is the entrance."
  },
  {
    "word": "entry",
    "phonetic": "[ˈentrɪ]",
    "root": "entry (进入)",
    "meaning": "进入",
    "example": "This is the entry."
  },
  {
    "word": "envelope",
    "phonetic": "[ˈenvələʊp]",
    "root": "envelope (信封)",
    "meaning": "信封",
    "example": "Look at the envelope."
  },
  {
    "word": "environment",
    "phonetic": "[ɪnˈvaɪərənmənt]",
    "root": "environment (环境)",
    "meaning": "环境",
    "example": "I like the environment."
  },
  {
    "word": "envy",
    "phonetic": "[ˈenvɪ]",
    "root": "envy (& n. 忌妒 羡慕)",
    "meaning": "& n. 忌妒 羡慕",
    "example": "I envy it."
  },
  {
    "word": "equal",
    "phonetic": "[ˈiːkw(ə)l]",
    "root": "词根 equ(相等)",
    "meaning": "平等的 vt.等于使等于",
    "example": "It is very equal."
  },
  {
    "word": "equality",
    "phonetic": "[iːˈkwɔlətɪ]",
    "root": "equal(平等的 vt.等于使等于) + -ity(名词（性质/状态）)",
    "meaning": "平等",
    "example": "This is the equality."
  },
  {
    "word": "equip",
    "phonetic": "[ɪˈkwɪp]",
    "root": "词根 equ(相等)",
    "meaning": "提供设备装备配备",
    "example": "I equip it."
  },
  {
    "word": "equipment",
    "phonetic": "[ɪˈkwɪpmənt]",
    "root": "equip(提供设备装备配备) + -ment(名词（行为/结果）)",
    "meaning": "装备设备",
    "example": "This is the equipment."
  },
  {
    "word": "eraser",
    "phonetic": "[ɪˈreɪzə(r)]",
    "root": "eraser (橡皮擦黑板擦)",
    "meaning": "橡皮擦黑板擦",
    "example": "Look at the eraser."
  },
  {
    "word": "error",
    "phonetic": "[ˈerə(r)]",
    "root": "error (错误差错)",
    "meaning": "错误差错",
    "example": "Look at the error."
  },
  {
    "word": "erupt",
    "phonetic": "[ɪˈrʌpt]",
    "root": "erupt (（火山）爆发喷发)",
    "meaning": "（火山）爆发喷发",
    "example": "I erupt it."
  },
  {
    "word": "escape",
    "phonetic": "[ɪˈskeɪp]",
    "root": "escape (& vi. 逃跑逃脱)",
    "meaning": "& vi. 逃跑逃脱",
    "example": "I can see the escape."
  },
  {
    "word": "especially",
    "phonetic": "[ɪˈspeʃəlɪ]",
    "root": "especially (特别尤其)",
    "meaning": "特别尤其",
    "example": "She spoke especially."
  },
  {
    "word": "essay",
    "phonetic": "[ˈeseɪ]",
    "root": "essay (散文文章随笔)",
    "meaning": "散文文章随笔",
    "example": "I can see the essay."
  },
  {
    "word": "european",
    "phonetic": "[jʊərəˈpiːən]",
    "root": "european (欧洲的欧洲人的 n. 欧)",
    "meaning": "欧洲的欧洲人的 n. 欧洲人",
    "example": "It is european."
  },
  {
    "word": "evaluate",
    "phonetic": "[ɪˈvæljʊeɪt]",
    "root": "evaluate (估值评价评估)",
    "meaning": "估值评价评估",
    "example": "We evaluate it."
  },
  {
    "word": "even",
    "phonetic": "[ˈiːv(ə)n]",
    "root": "even (甚至连（…都）更)",
    "meaning": "甚至连（…都）更",
    "example": "They worked even."
  },
  {
    "word": "evening",
    "phonetic": "[ˈiːvnɪŋ]",
    "root": "evening (傍晚晚上)",
    "meaning": "傍晚晚上",
    "example": "Look at the evening."
  },
  {
    "word": "event",
    "phonetic": "[ɪ'vent]",
    "root": "event (事件大事)",
    "meaning": "事件大事",
    "example": "This is the event."
  },
  {
    "word": "eventually",
    "phonetic": "[ɪˈventjʊəlɪ]",
    "root": "eventually (最终地)",
    "meaning": "最终地",
    "example": "He ran eventually."
  },
  {
    "word": "ever",
    "phonetic": "[ˈevə(r)]",
    "root": "ever (曾经无论何时)",
    "meaning": "曾经无论何时",
    "example": "They worked ever."
  },
  {
    "word": "every",
    "phonetic": "[ˈevrɪ]",
    "root": "every (每一每个的)",
    "meaning": "每一每个的",
    "example": "It is every."
  },
  {
    "word": "everyday",
    "phonetic": "[ˈevrɪbɔdɪ]",
    "root": "everyday (每日的日常的)",
    "meaning": "每日的日常的",
    "example": "This is very everyday."
  },
  {
    "word": "everyone",
    "phonetic": "[ˈevrɪwʌn]",
    "root": "everyone (每人人人)",
    "meaning": "每人人人",
    "example": "Everyone is here."
  },
  {
    "word": "everything",
    "phonetic": "[ˈevrɪθɪŋ]",
    "root": "everything (每件事事事)",
    "meaning": "每件事事事",
    "example": "Everything is fine."
  },
  {
    "word": "everywhere",
    "phonetic": "[ˈevrɪweə(r)]",
    "root": "everywhere (到处)",
    "meaning": "到处",
    "example": "He did it everywhere."
  },
  {
    "word": "evidence",
    "phonetic": "[ˈevɪdəns]",
    "root": "evidence (证据证明)",
    "meaning": "证据证明",
    "example": "I like the evidence."
  },
  {
    "word": "evident",
    "phonetic": "[ˈevɪdənt]",
    "root": "evident (清楚的显而易见的)",
    "meaning": "清楚的显而易见的",
    "example": "It is evident."
  },
  {
    "word": "evolution",
    "phonetic": "[iːvəˈluːʃ(ə)n; (US) ev-]",
    "root": "evolution (进化演变)",
    "meaning": "进化演变",
    "example": "I like the evolution."
  },
  {
    "word": "exact",
    "phonetic": "[ɪɡˈzækt]",
    "root": "exact (精确的确切的)",
    "meaning": "精确的确切的",
    "example": "It is exact."
  },
  {
    "word": "exactly",
    "phonetic": "[ex'act·ly]",
    "root": "exact(精确的确切的) + -ly(副词（...地）)",
    "meaning": "精确地确切地",
    "example": "He did it exactly."
  },
  {
    "word": "examine",
    "phonetic": "[ɪɡˈzæmɪn]",
    "root": "examine (检查诊察)",
    "meaning": "检查诊察",
    "example": "We examine it."
  },
  {
    "word": "example",
    "phonetic": "[ɪɡˈzɑːmp(ə)l; (US) ɪɡˈzæmpl]",
    "root": "example (例子榜样)",
    "meaning": "例子榜样",
    "example": "This is the example."
  },
  {
    "word": "excellent",
    "phonetic": "[ˈeksələnt]",
    "root": "excellent (极好的优秀的)",
    "meaning": "极好的优秀的",
    "example": "It looks excellent."
  },
  {
    "word": "except",
    "phonetic": "[ɪkˈsept]",
    "root": "except (除……之外)",
    "meaning": "除……之外",
    "example": "Everyone came except Tom."
  },
  {
    "word": "exchange",
    "phonetic": "[ɪksˈtʃeɪndʒ]",
    "root": "exchange (交换掉换交流)",
    "meaning": "交换掉换交流",
    "example": "I like the exchange."
  },
  {
    "word": "excite",
    "phonetic": "[ɪkˈsaɪt]",
    "root": "excite (使兴奋使激动)",
    "meaning": "使兴奋使激动",
    "example": "You can excite it."
  },
  {
    "word": "excuse",
    "phonetic": "[ɪkˈskjuːz]",
    "root": "excuse (借口.辩解 vt.原谅.)",
    "meaning": "借口.辩解 vt.原谅.宽恕",
    "example": "Excuse me, please."
  },
  {
    "word": "exercise",
    "phonetic": "[ˈeksəsaɪz]",
    "root": "exercise (锻炼做操练习习题 vi.)",
    "meaning": "锻炼做操练习习题 vi. 锻炼",
    "example": "Look at the exercise."
  },
  {
    "word": "exhibition",
    "phonetic": "[eksɪˈbɪʃ(ə)n]",
    "root": "exhibition (展览展览会)",
    "meaning": "展览展览会",
    "example": "I like the exhibition."
  },
  {
    "word": "exist",
    "phonetic": "[ɪg'zɪst]",
    "root": "exist (存在)",
    "meaning": "存在",
    "example": "Dinosaurs no longer exist."
  },
  {
    "word": "existence",
    "phonetic": "[ɪɡˈzɪst(ə)ns]",
    "root": "exist(存在) + -ence(名词（性质/状态）)",
    "meaning": "存在生存存在物",
    "example": "This is the existence."
  },
  {
    "word": "exit",
    "phonetic": "[ˈeksɪt]",
    "root": "exit (出口太平门)",
    "meaning": "出口太平门",
    "example": "This is the exit."
  },
  {
    "word": "expand",
    "phonetic": "[ɪkˈspænd]",
    "root": "expand (扩大增加扩展)",
    "meaning": "扩大增加扩展",
    "example": "You can expand it."
  },
  {
    "word": "expect",
    "phonetic": "[ɪkˈspekt]",
    "root": "expect (预料盼望认为)",
    "meaning": "预料盼望认为",
    "example": "We expect it."
  },
  {
    "word": "expectation",
    "phonetic": "[ekspekˈteɪʃ(ə)n]",
    "root": "expect(期望预期) + -ation(名词后缀（行为/状态）)",
    "meaning": "预料期望",
    "example": "Look at the expectation."
  },
  {
    "word": "expense",
    "phonetic": "[ɪkˈspens]",
    "root": "expense (消费 支出)",
    "meaning": "消费 支出",
    "example": "Look at the expense."
  },
  {
    "word": "expensive",
    "phonetic": "[ɪkˈspensɪv]",
    "root": "expensive (昂贵的)",
    "meaning": "昂贵的",
    "example": "It is expensive."
  },
  {
    "word": "experience",
    "phonetic": "[ɪkˈspɪərɪəns]",
    "root": "experience (经验经历)",
    "meaning": "经验经历",
    "example": "This is the experience."
  },
  {
    "word": "experiment",
    "phonetic": "[ɪkˈsperɪmənt]",
    "root": "experiment (实验)",
    "meaning": "实验",
    "example": "I can see the experiment."
  },
  {
    "word": "expert",
    "phonetic": "[ˈekspɜːt]",
    "root": "expert (专家能手)",
    "meaning": "专家能手",
    "example": "This is the expert."
  },
  {
    "word": "explain",
    "phonetic": "[ɪksˈpleɪn]",
    "root": "explain (解释说明)",
    "meaning": "解释说明",
    "example": "Please explain it."
  },
  {
    "word": "explanation",
    "phonetic": "[ekspləˈneɪʃ(ə)n]",
    "root": "explanation (解释说明)",
    "meaning": "解释说明",
    "example": "I can see the explanation."
  },
  {
    "word": "explicit",
    "phonetic": "[ɪkˈsplɪsɪt]",
    "root": "explicit (清楚明白 易于理解的)",
    "meaning": "清楚明白,易于理解的",
    "example": "It is very explicit."
  },
  {
    "word": "explode",
    "phonetic": "[ɪkˈspləʊd]",
    "root": "explode (（使）爆炸)",
    "meaning": "（使）爆炸",
    "example": "We explode it."
  },
  {
    "word": "explore",
    "phonetic": "[ɪkˈsplɔː(r)]",
    "root": "explore (探险)",
    "meaning": "探险",
    "example": "Please explore it."
  },
  {
    "word": "explorer",
    "phonetic": "[ɪkˈsplɔːrə(r)]",
    "root": "explorer (探险者)",
    "meaning": "探险者",
    "example": "I like the explorer."
  },
  {
    "word": "export",
    "phonetic": "[ɪkˈspɔːt]",
    "root": "export (/ v.出口输出)",
    "meaning": "/ v.出口输出",
    "example": "I export it."
  },
  {
    "word": "expose",
    "phonetic": "[ɪkˈspəʊz; (US) ekspəˈzeɪ]",
    "root": "expose (揭露)",
    "meaning": "揭露",
    "example": "I expose it."
  },
  {
    "word": "express",
    "phonetic": "[ɪkˈspres]",
    "root": "express (表达表示表情 n. 快车)",
    "meaning": "表达表示表情 n. 快车特快专递",
    "example": "I express it."
  },
  {
    "word": "expression",
    "phonetic": "[ɪkˈspreʃ(ə)n]",
    "root": "expression (表达词句表示说法表情)",
    "meaning": "表达词句表示说法表情",
    "example": "Look at the expression."
  },
  {
    "word": "extension",
    "phonetic": "[ɪkˈstenʃ(ə)n]",
    "root": "extension (扩大延伸)",
    "meaning": "扩大延伸",
    "example": "I like the extension."
  },
  {
    "word": "extra",
    "phonetic": "[ˈekstrə]",
    "root": "extra (额外的外加的)",
    "meaning": "额外的外加的",
    "example": "It is very extra."
  },
  {
    "word": "extraordinary",
    "phonetic": "[ɪkˈstrɔːdɪnərɪ; (US) -dənerɪ]",
    "root": "extra-(额外/超出) + ordinary(普通的通常的)",
    "meaning": "离奇的使人惊奇的",
    "example": "It looks extraordinary."
  },
  {
    "word": "extreme",
    "phonetic": "[ɪkˈstriːm]",
    "root": "extreme (极其的非常的)",
    "meaning": "极其的非常的",
    "example": "It is very extreme."
  },
  {
    "word": "extremely",
    "phonetic": "[ɪkˈstriːmlɪ]",
    "root": "extreme(极其的非常的) + -ly(副词（...地）)",
    "meaning": "极其非常",
    "example": "She spoke extremely."
  },
  {
    "word": "eye",
    "phonetic": "[aɪ]",
    "root": "eye (眼睛)",
    "meaning": "眼睛",
    "example": "I have two eyes."
  },
  {
    "word": "eyesight",
    "phonetic": "[ˈaɪsaɪt]",
    "root": "eyesight (视力视觉)",
    "meaning": "视力视觉",
    "example": "Look at the eyesight."
  },
  {
    "word": "eyewitness",
    "phonetic": "[ˈaɪwɪtnɪs]",
    "root": "eyewitness (目击证人)",
    "meaning": "目击证人",
    "example": "Look at the eyewitness."
  },
  {
    "word": "face",
    "phonetic": "[feɪs]",
    "root": "face (脸 vt. 面向面对)",
    "meaning": "脸 vt. 面向面对",
    "example": "I can see the face."
  },
  {
    "word": "facial",
    "phonetic": "[ˈfeɪʃ(ə)l]",
    "root": "facial (面部用的)",
    "meaning": "面部用的",
    "example": "It is very facial."
  },
  {
    "word": "fact",
    "phonetic": "[fækt]",
    "root": "fact (事实现实)",
    "meaning": "事实现实",
    "example": "Look at the fact."
  },
  {
    "word": "fade",
    "phonetic": "[feɪd]",
    "root": "fade (褪色（颜色）消退)",
    "meaning": "褪色（颜色）消退",
    "example": "I fade it."
  },
  {
    "word": "fail",
    "phonetic": "[feɪl]",
    "root": "fail (失败不及格衰退)",
    "meaning": "失败不及格衰退",
    "example": "He failed the exam."
  },
  {
    "word": "failure",
    "phonetic": "[ˈfeɪljə(r)]",
    "root": "fail(失败不及格) + -ure(名词)",
    "meaning": "失败",
    "example": "This is the failure."
  },
  {
    "word": "fair",
    "phonetic": "[feə(r)]",
    "root": "fair (公平的合理的 a. (肤)",
    "meaning": "公平的合理的 a. (肤色)白皙的 （人）白肤金发的 n. 集市庙会展览会",
    "example": "It is very fair."
  },
  {
    "word": "fairly",
    "phonetic": "[ˈfeəlɪ]",
    "root": "fair(公平的合理的 a. (肤) + -ly(副词（...地）)",
    "meaning": "公正地正当地相当（程度）地",
    "example": "She spoke fairly."
  },
  {
    "word": "fairness",
    "phonetic": "['fɛənis]",
    "root": "fair(公平的合理的 a. (肤) + -ness(名词（性质/状态）)",
    "meaning": "公平公正",
    "example": "I like the fairness."
  },
  {
    "word": "faith",
    "phonetic": "[feɪθ]",
    "root": "faith (信仰信念)",
    "meaning": "信仰信念",
    "example": "This is the faith."
  },
  {
    "word": "fall",
    "phonetic": "[fɔːl]",
    "root": "fall (（美）秋季)",
    "meaning": "（美）秋季",
    "example": "Leaves fall in autumn."
  },
  {
    "word": "false",
    "phonetic": "[fɔːls]",
    "root": "false (不正确的假的)",
    "meaning": "不正确的假的",
    "example": "It is false."
  },
  {
    "word": "familiar",
    "phonetic": "[fəˈmɪlɪə(r)]",
    "root": "familiar (熟悉的)",
    "meaning": "熟悉的",
    "example": "This is very familiar."
  },
  {
    "word": "family",
    "phonetic": "[ˈfæmɪlɪ]",
    "root": "family (家庭家族子女)",
    "meaning": "家庭家族子女",
    "example": "Look at the family."
  },
  {
    "word": "famous",
    "phonetic": "[ˈfeɪməs]",
    "root": "famous (著名的)",
    "meaning": "著名的",
    "example": "It is famous."
  },
  {
    "word": "fan",
    "phonetic": "[fæn]",
    "root": "fan (（电影运动等的）迷热心的)",
    "meaning": "（电影运动等的）迷热心的爱好者（支持者） n. 风扇",
    "example": "I like the fan."
  },
  {
    "word": "fancy",
    "phonetic": "[ˈfænsɪ]",
    "root": "fan(风扇) + -cy(名词（状态）)",
    "meaning": "花式装饰的奇特的",
    "example": "This is very fancy."
  },
  {
    "word": "fantasy",
    "phonetic": "[ˈfæntəsɪ]",
    "root": "fantasy (幻想梦想)",
    "meaning": "幻想梦想",
    "example": "This is the fantasy."
  },
  {
    "word": "fare",
    "phonetic": "[feə(r)]",
    "root": "fare (（车或船的）费用票（价）)",
    "meaning": "（车或船的）费用票（价）",
    "example": "This is the fare."
  },
  {
    "word": "farm",
    "phonetic": "[fɑːm]",
    "root": "farm (农场农庄)",
    "meaning": "农场农庄",
    "example": "This is the farm."
  },
  {
    "word": "farmer",
    "phonetic": "[ˈfɑːmə(r)]",
    "root": "farm(农场) + -er(人)",
    "meaning": "农民",
    "example": "The farmer works on the farm."
  },
  {
    "word": "fast",
    "phonetic": "[fɑːst; (US) fæst]",
    "root": "fast (快的迅速的紧密的 ad.)",
    "meaning": "快的迅速的紧密的 ad. 快地迅速地紧密地",
    "example": "He runs fast."
  },
  {
    "word": "fasten",
    "phonetic": "[ˈfɑːs(ə)n; (US) fæsn]",
    "root": "fast(& adv 快的(地) ) + -en(使成为/...的)",
    "meaning": "扎牢扣住",
    "example": "We fasten it."
  },
  {
    "word": "fat",
    "phonetic": "[fæt]",
    "root": "fat (脂肪 a. 胖的肥的)",
    "meaning": "脂肪 a. 胖的肥的",
    "example": "This is very fat."
  },
  {
    "word": "father",
    "phonetic": "[ˈfɑːðə(r)]",
    "root": "father (父亲)",
    "meaning": "父亲",
    "example": "My father reads books."
  },
  {
    "word": "fault",
    "phonetic": "[fɔːlt]",
    "root": "fault (缺点毛病)",
    "meaning": "缺点毛病",
    "example": "This is the fault."
  },
  {
    "word": "fax",
    "phonetic": "[fæks]",
    "root": "fax (传真)",
    "meaning": "传真",
    "example": "I sent a fax to the office."
  },
  {
    "word": "fear",
    "phonetic": "[fɪə(r)]",
    "root": "fear (害怕恐惧 担忧)",
    "meaning": "害怕恐惧 担忧",
    "example": "Look at the fear."
  },
  {
    "word": "feast",
    "phonetic": "[fiːst]",
    "root": "feast (盛宴宴会（宗教的）节日)",
    "meaning": "盛宴宴会（宗教的）节日",
    "example": "I like the feast."
  },
  {
    "word": "feather",
    "phonetic": "[ˈfeðə(r)]",
    "root": "feather (羽毛)",
    "meaning": "羽毛",
    "example": "I like the feather."
  },
  {
    "word": "february",
    "phonetic": "['februəri]",
    "root": "february (2月)",
    "meaning": "2月",
    "example": "This is the february."
  },
  {
    "word": "federa",
    "phonetic": "[ˈfedər(ə)l]",
    "root": "federa (中央的（政府）联邦的)",
    "meaning": "a.中央的（政府）联邦的",
    "example": "It is federa."
  },
  {
    "word": "fee",
    "phonetic": "[fiː]",
    "root": "fee (费费用)",
    "meaning": "费费用",
    "example": "This is the fee."
  },
  {
    "word": "feeling",
    "phonetic": "[ˈfiːlɪŋ]",
    "root": "feeling (感情感觉)",
    "meaning": "感情感觉",
    "example": "Look at the feeling."
  },
  {
    "word": "fellow",
    "phonetic": "[ˈfeləʊ]",
    "root": "fellow (同伴伙伴)",
    "meaning": "同伴伙伴",
    "example": "I like the fellow."
  },
  {
    "word": "female",
    "phonetic": "[ˈfiːmeɪl]",
    "root": "female (女的女性的雌性的)",
    "meaning": "女的女性的雌性的",
    "example": "It is very female."
  },
  {
    "word": "fence",
    "phonetic": "[fens]",
    "root": "fence (栅栏围栏篱笆)",
    "meaning": "栅栏围栏篱笆",
    "example": "I can see the fence."
  },
  {
    "word": "ferry",
    "phonetic": "[ˈferɪ]",
    "root": "词根 fer(带来/承受)",
    "meaning": "渡船",
    "example": "This is the ferry."
  },
  {
    "word": "festival",
    "phonetic": "[ˈfestɪvəl]",
    "root": "festival (节日的喜庆的)",
    "meaning": "节日的喜庆的",
    "example": "It is very festival."
  },
  {
    "word": "fetch",
    "phonetic": "[fetʃ]",
    "root": "fetch (（去）取（物）来（去）带)",
    "meaning": "（去）取（物）来（去）带（人）来",
    "example": "You can fetch it."
  },
  {
    "word": "fever",
    "phonetic": "[ˈfiːvə(r)]",
    "root": "fever (发烧发热)",
    "meaning": "发烧发热",
    "example": "Look at the fever."
  },
  {
    "word": "few",
    "phonetic": "[fjuː]",
    "root": "few (不多少数 不多的少数的)",
    "meaning": "不多少数 不多的少数的",
    "example": "It is very few."
  },
  {
    "word": "fiction",
    "phonetic": "[ˈfɪkʃ(ə)n]",
    "root": "fiction (小说虚构的事)",
    "meaning": "小说虚构的事",
    "example": "Look at the fiction."
  },
  {
    "word": "field",
    "phonetic": "[fiːld]",
    "root": "field (田地牧场场地)",
    "meaning": "田地牧场场地",
    "example": "This is the field."
  },
  {
    "word": "fierce",
    "phonetic": "[ˈfɪəs]",
    "root": "fierce (猛烈的)",
    "meaning": "猛烈的",
    "example": "It looks fierce."
  },
  {
    "word": "fifteen",
    "phonetic": "[fɪfˈtiːn]",
    "root": "fifteen (十五)",
    "meaning": "十五",
    "example": "I have fifteen cards."
  },
  {
    "word": "fifth",
    "phonetic": "[fɪfθ]",
    "root": "fifth (第五)",
    "meaning": "第五",
    "example": "This is the fifth floor."
  },
  {
    "word": "fifty",
    "phonetic": "[ˈfɪftɪ]",
    "root": "fifty (五十)",
    "meaning": "五十",
    "example": "There are fifty stars."
  },
  {
    "word": "fight",
    "phonetic": "[faɪt]",
    "root": "fight (打仗（架）争论)",
    "meaning": "打仗（架）争论",
    "example": "Look at the fight."
  },
  {
    "word": "fighter",
    "phonetic": "[ˈfaɪtə(r)]",
    "root": "fight(打架) + -er(人/物/工具)",
    "meaning": "战士斗士",
    "example": "We fighter it."
  },
  {
    "word": "figure",
    "phonetic": "[ˈfɪɡə(r); (US) ˈfɪgjər]",
    "root": "figure (数字数目图图形（人的）身)",
    "meaning": "数字数目图图形（人的）身型人物（绘画雕刻）人物像 vt.（美口语）认为判断.（在心里）想像描绘",
    "example": "Look at the figure."
  },
  {
    "word": "file",
    "phonetic": "[faɪl]",
    "root": "file (公文柜档案(计算机)文档)",
    "meaning": "公文柜档案(计算机)文档",
    "example": "Look at the file."
  },
  {
    "word": "fill",
    "phonetic": "[fɪl]",
    "root": "fill (填空装满)",
    "meaning": "填空装满",
    "example": "Please fill it."
  },
  {
    "word": "film",
    "phonetic": "[fɪlm]",
    "root": "film (电影影片胶卷vt. 拍摄)",
    "meaning": "电影影片胶卷vt. 拍摄把……拍成电影",
    "example": "Look at the film."
  },
  {
    "word": "final",
    "phonetic": "[ˈfaɪn(ə)l]",
    "root": "词根 fin(结束/界限)",
    "meaning": "最后的终极的",
    "example": "It looks final."
  },
  {
    "word": "finance",
    "phonetic": "[ˈfaɪnæns]",
    "root": "词根 fin(结束/界限)",
    "meaning": "资金财政财务",
    "example": "This is the finance."
  },
  {
    "word": "fine",
    "phonetic": "[faɪn]",
    "root": "fine (细的晴朗的美好的（身体）)",
    "meaning": "细的晴朗的美好的（身体）健康的 n.& v. 罚款",
    "example": "It looks fine."
  },
  {
    "word": "finger",
    "phonetic": "[ˈfɪŋɡə(r)]",
    "root": "finger (手指)",
    "meaning": "手指",
    "example": "She has ten fingers."
  },
  {
    "word": "fingernail",
    "phonetic": "[ˈfɪŋɡəneɪl]",
    "root": "词根 fin(结束/界限)",
    "meaning": "指甲",
    "example": "I like the fingernail."
  },
  {
    "word": "finish",
    "phonetic": "[ˈfɪnɪʃ]",
    "root": "词根 fin(结束/界限)",
    "meaning": "结束做完",
    "example": "I finish my work."
  },
  {
    "word": "fire",
    "phonetic": "[ˈfaɪə(r)]",
    "root": "fire (火火炉火灾 vi. 开火)",
    "meaning": "火火炉火灾 vi. 开火开（枪炮等）射击",
    "example": "This is the fire."
  },
  {
    "word": "fireplace",
    "phonetic": "[ˈfaɪəpleɪs]",
    "root": "fireplace (壁炉)",
    "meaning": "壁炉",
    "example": "I can see the fireplace."
  },
  {
    "word": "firewood",
    "phonetic": "['fairwud]",
    "root": "firewood (木柴)",
    "meaning": "木柴",
    "example": "I like the firewood."
  },
  {
    "word": "firework",
    "phonetic": "[ˈfaɪəwɜːk]",
    "root": "firework (焰火)",
    "meaning": "焰火",
    "example": "I like the firework."
  },
  {
    "word": "firm",
    "phonetic": "[fɜːm]",
    "root": "firm (公司 企业 a.坚固的 )",
    "meaning": "公司;企业 a.坚固的,坚定的",
    "example": "This is the firm."
  },
  {
    "word": "firmly",
    "phonetic": "[ˈfɜːmlɪ]",
    "root": "firm(公司 企业 a.坚固的 ) + -ly(副词（...地）)",
    "meaning": "牢牢地",
    "example": "He ran firmly."
  },
  {
    "word": "first",
    "phonetic": "[fɜːst]",
    "root": "first (第一 a.& ad. 第)",
    "meaning": "第一 a.& ad. 第一首次最初 n. 开始开端",
    "example": "He came first."
  },
  {
    "word": "fish",
    "phonetic": "[fɪʃ]",
    "root": "fish (鱼鱼肉 vi. 钓鱼捕鱼)",
    "meaning": "鱼鱼肉 vi. 钓鱼捕鱼",
    "example": "Look at the fish."
  },
  {
    "word": "fisherman",
    "phonetic": "[ˈfɪʃəmən]",
    "root": "fisherman (渔民钓鱼健身者)",
    "meaning": "渔民钓鱼健身者",
    "example": "I can see the fisherman."
  },
  {
    "word": "fist",
    "phonetic": "[fɪst]",
    "root": "fist (拳(头))",
    "meaning": "拳(头)",
    "example": "Look at the fist."
  },
  {
    "word": "fit",
    "phonetic": "[fɪt]",
    "root": "fit (健康的 适合的 v. （)",
    "meaning": "健康的, 适合的 v. （使）适合安装",
    "example": "This is very fit."
  },
  {
    "word": "five",
    "phonetic": "[faɪv]",
    "root": "five (五)",
    "meaning": "五",
    "example": "I have five fingers."
  },
  {
    "word": "fix",
    "phonetic": "[fɪks]",
    "root": "fix (修理安装确定决定)",
    "meaning": "修理安装确定决定",
    "example": "We fix it."
  },
  {
    "word": "flag",
    "phonetic": "[flæɡ]",
    "root": "flag (旗标志旗舰)",
    "meaning": "旗标志旗舰",
    "example": "Look at the flag."
  },
  {
    "word": "flame",
    "phonetic": "[fleɪm]",
    "root": "flame (火焰光辉)",
    "meaning": "火焰光辉",
    "example": "I like the flame."
  },
  {
    "word": "flaming",
    "phonetic": "[ˈfleɪmɪŋ]",
    "root": "flaming (火红的火焰般的)",
    "meaning": "火红的火焰般的",
    "example": "It is very flaming."
  },
  {
    "word": "flash",
    "phonetic": "[flæʃ]",
    "root": "flash (闪闪光 转瞬间)",
    "meaning": "闪闪光 转瞬间",
    "example": "Look at the flash."
  },
  {
    "word": "flashlight",
    "phonetic": "[flæʃ]",
    "root": "flashlight (手电)",
    "meaning": "手电",
    "example": "This is the flashlight."
  },
  {
    "word": "flat",
    "phonetic": "[flæt]",
    "root": "flat (平的 n. 楼中一套房间)",
    "meaning": "平的 n. 楼中一套房间 公寓(常用复数)",
    "example": "This is very flat."
  },
  {
    "word": "flexible",
    "phonetic": "['fleksəbl]",
    "root": "flexible (灵活的可变动的)",
    "meaning": "灵活的可变动的",
    "example": "It is flexible."
  },
  {
    "word": "flesh",
    "phonetic": "[fleʃ]",
    "root": "flesh (肉)",
    "meaning": "肉",
    "example": "Look at the flesh."
  },
  {
    "word": "flight",
    "phonetic": "[flaɪt]",
    "root": "flight (航班 n. 楼梯的一段)",
    "meaning": "航班 n. 楼梯的一段",
    "example": "Look at the flight."
  },
  {
    "word": "float",
    "phonetic": "[fləʊt]",
    "root": "float (漂浮浮动)",
    "meaning": "漂浮浮动",
    "example": "I float it."
  },
  {
    "word": "flood",
    "phonetic": "[flʌd]",
    "root": "flood (洪水 vt. 淹没使泛滥)",
    "meaning": "洪水 vt. 淹没使泛滥",
    "example": "This is the flood."
  },
  {
    "word": "floor",
    "phonetic": "[flɔː(r)]",
    "root": "floor (地面地板.（楼房的）层)",
    "meaning": "地面地板.（楼房的）层",
    "example": "Look at the floor."
  },
  {
    "word": "flour",
    "phonetic": "[ˈflaʊə(r)]",
    "root": "flour (面粉粉)",
    "meaning": "面粉粉",
    "example": "This is the flour."
  },
  {
    "word": "flow",
    "phonetic": "[fləʊ]",
    "root": "flow (流动)",
    "meaning": "流动",
    "example": "You can flow it."
  },
  {
    "word": "flower",
    "phonetic": "[ˈflaʊə(r)]",
    "root": "flower (花)",
    "meaning": "花",
    "example": "The flower smells sweet."
  },
  {
    "word": "flu",
    "phonetic": "[fluː]",
    "root": "flu (流行性感冒)",
    "meaning": "流行性感冒",
    "example": "I like the flu."
  },
  {
    "word": "fluency",
    "phonetic": "['fluənsi]",
    "root": "词根 flu(流)",
    "meaning": "（外语）流利流畅",
    "example": "This is the fluency."
  },
  {
    "word": "fluent",
    "phonetic": "[ˈfluːənt]",
    "root": "flu(流行性感冒) + -ent(...的/人/物)",
    "meaning": "（外语）流利的流畅",
    "example": "It is very fluent."
  },
  {
    "word": "fly",
    "phonetic": "[ˈfluːənt]",
    "root": "fly (飞行苍蝇)",
    "meaning": "飞行苍蝇",
    "example": "Birds fly in the sky."
  },
  {
    "word": "focus",
    "phonetic": "[ˈfəʊkəs]",
    "root": "focus (/ n.集中（注意力精力)",
    "meaning": "/ n.集中（注意力精力）于焦点中心点",
    "example": "I focus it."
  },
  {
    "word": "fog",
    "phonetic": "[fɔɡ]",
    "root": "fog (雾)",
    "meaning": "雾",
    "example": "This is the fog."
  },
  {
    "word": "foggy",
    "phonetic": "[ˈfɔɡɪ]",
    "root": "foggy (多雾的)",
    "meaning": "多雾的",
    "example": "It is very foggy."
  },
  {
    "word": "fold",
    "phonetic": "[fəʊld]",
    "root": "fold (折叠合拢)",
    "meaning": "折叠合拢",
    "example": "We fold it."
  },
  {
    "word": "folk",
    "phonetic": "[fəʊk]",
    "root": "folk (民间的)",
    "meaning": "民间的",
    "example": "It is very folk."
  },
  {
    "word": "follow",
    "phonetic": "[ˈfɔləʊ]",
    "root": "follow (跟随仿效跟得上)",
    "meaning": "跟随仿效跟得上",
    "example": "We follow it."
  },
  {
    "word": "following",
    "phonetic": "[ˈfɔləʊwɪŋ]",
    "root": "following (接着的以下的)",
    "meaning": "接着的以下的",
    "example": "This is very following."
  },
  {
    "word": "fond",
    "phonetic": "[fɔnd]",
    "root": "fond (喜爱的爱好的)",
    "meaning": "喜爱的爱好的",
    "example": "It is fond."
  },
  {
    "word": "food",
    "phonetic": "[fɔnd]",
    "root": "food (食物食品)",
    "meaning": "食物食品",
    "example": "This is the food."
  },
  {
    "word": "fool",
    "phonetic": "[fuːl]",
    "root": "fool (傻子蠢人)",
    "meaning": "傻子蠢人",
    "example": "This is the fool."
  },
  {
    "word": "foolish",
    "phonetic": "[ˈfuːlɪʃ]",
    "root": "fool(傻子蠢人) + -ish(有点...的)",
    "meaning": "愚蠢的傻的",
    "example": "It is very foolish."
  },
  {
    "word": "football",
    "phonetic": "[ˈfʊtbɔːl]",
    "root": "football (（英式）足球（美式）橄榄)",
    "meaning": "（英式）足球（美式）橄榄球",
    "example": "I can see the football."
  },
  {
    "word": "for",
    "phonetic": "[fə(r), fɔː(r)]",
    "root": "for (为了…向…往…与…交换防)",
    "meaning": "为了…向…往…与…交换防备…适合…因为…在…期 间对于…对…来说 conj. 因为由于",
    "example": "This gift is for you."
  },
  {
    "word": "force",
    "phonetic": "[fɔːs]",
    "root": "force (强迫迫使)",
    "meaning": "强迫迫使",
    "example": "Please force it."
  },
  {
    "word": "forecast",
    "phonetic": "[ˈfɔːkɑːst; (US) ˈfɔrkæst]",
    "root": "fore-(前/预先) + cast(投 扔 抛 浇铸)",
    "meaning": "& vt. 预告",
    "example": "I like the forecast."
  },
  {
    "word": "forehead",
    "phonetic": "[ˈfɔrɪd; (US) ˈfɔːrɪd]",
    "root": "fore-(前/预先) + head(头 头部)",
    "meaning": "前额",
    "example": "Look at the forehead."
  },
  {
    "word": "foreign",
    "phonetic": "[ˈfɔrən; (US) ˈfɔːrɪn]",
    "root": "foreign (外国的)",
    "meaning": "外国的",
    "example": "It is very foreign."
  },
  {
    "word": "foreigner",
    "phonetic": "[ˈfɔrənə(r)]",
    "root": "foreign(外国的) + -er(人/物/工具)",
    "meaning": "外国人",
    "example": "I can see the foreigner."
  },
  {
    "word": "forest",
    "phonetic": "[ˈfɔrɪst; (US) ˈfɔːrɪst]",
    "root": "forest (森林)",
    "meaning": "森林",
    "example": "Many animals live in the forest."
  },
  {
    "word": "forever",
    "phonetic": "[fəˈrevə(r)]",
    "root": "forever (永远永恒的)",
    "meaning": "永远永恒的",
    "example": "He ran forever."
  },
  {
    "word": "forgetful",
    "phonetic": "[fəˈɡetfʊl]",
    "root": "forget(忘记 遗忘) + -ful(充满...的)",
    "meaning": "健忘的不留心的",
    "example": "It is very forgetful."
  },
  {
    "word": "fork",
    "phonetic": "[fɔːk]",
    "root": "fork (叉餐叉)",
    "meaning": "叉餐叉",
    "example": "This is the fork."
  },
  {
    "word": "form",
    "phonetic": "[fɔːm]",
    "root": "form (表格形式结构)",
    "meaning": "表格形式结构",
    "example": "Look at the form."
  },
  {
    "word": "format",
    "phonetic": "[ˈfɔːmæt]",
    "root": "词根 form(形状)",
    "meaning": "安排计划设计",
    "example": "I like the format."
  },
  {
    "word": "former",
    "phonetic": "[ˈfɔːmə(r)]",
    "root": "form(表格) + -er(人/物/工具)",
    "meaning": "以前的从前的（两者之中的）前者",
    "example": "This is very former."
  },
  {
    "word": "fortnight",
    "phonetic": "[ˈfɔːtnaɪt]",
    "root": "词根 fort(强)",
    "meaning": "十四日两星期",
    "example": "I can see the fortnight."
  },
  {
    "word": "fortunate",
    "phonetic": "[ˈfɔːtʃənət]",
    "root": "词根 fort(强)",
    "meaning": "幸运的 侥幸的",
    "example": "It looks fortunate."
  },
  {
    "word": "fortune",
    "phonetic": "[ˈfɔːtjuːn, ˈfɔːtʃuːn]",
    "root": "词根 fort(强)",
    "meaning": "财产运气",
    "example": "I can see the fortune."
  },
  {
    "word": "forty",
    "phonetic": "[ˈfɔːtɪ]",
    "root": "forty (四十)",
    "meaning": "四十",
    "example": "The class has forty pupils."
  },
  {
    "word": "forward",
    "phonetic": "[ˈfɔːwəd]",
    "root": "for(为 给) + -ward(向...)",
    "meaning": "将来.今后.向前前进",
    "example": "She spoke forward."
  },
  {
    "word": "found",
    "phonetic": "[faʊnd]",
    "root": "found (成立建立)",
    "meaning": "成立建立",
    "example": "You can found it."
  },
  {
    "word": "founding",
    "phonetic": "['faundiŋ]",
    "root": "founding (成立建立)",
    "meaning": "成立建立",
    "example": "Look at the founding."
  },
  {
    "word": "fountain",
    "phonetic": "[ˈfaʊntɪn; (US) ˈfaʊntn]",
    "root": "fountain (喷泉)",
    "meaning": "喷泉",
    "example": "Look at the fountain."
  },
  {
    "word": "four",
    "phonetic": "[fɔː(r)]",
    "root": "four (四)",
    "meaning": "四",
    "example": "A dog has four legs."
  },
  {
    "word": "fourteen",
    "phonetic": "[ˈfɔːˈtiːn]",
    "root": "fourteen (十四)",
    "meaning": "十四",
    "example": "He is fourteen."
  },
  {
    "word": "fourth",
    "phonetic": "[ˈfɔːˈtiːn]",
    "root": "four(四) + -th(名词（性质）)",
    "meaning": "第四",
    "example": "He finished fourth."
  },
  {
    "word": "fox",
    "phonetic": "[fɔks]",
    "root": "fox (狐狸)",
    "meaning": "狐狸",
    "example": "I like the fox."
  },
  {
    "word": "franc",
    "phonetic": "[fræŋk]",
    "root": "franc (法郎)",
    "meaning": "法郎",
    "example": "This is the franc."
  },
  {
    "word": "fragile",
    "phonetic": "[ˈfrædʒaɪl; (US) ˈfrædʒl]",
    "root": "词根 frag(破碎)",
    "meaning": "易碎的易损的",
    "example": "It is very fragile."
  },
  {
    "word": "fragrant",
    "phonetic": "[ˈfreɪɡrənt]",
    "root": "词根 frag(破碎)",
    "meaning": "香的芳香的",
    "example": "It is fragrant."
  },
  {
    "word": "framework",
    "phonetic": "[ˈfreɪmwɜːk]",
    "root": "framework (（建筑物）框架结构)",
    "meaning": "（建筑物）框架结构",
    "example": "This is the framework."
  },
  {
    "word": "free",
    "phonetic": "[friː]",
    "root": "free (自由空闲的免费的)",
    "meaning": "自由空闲的免费的",
    "example": "I am free tonight."
  },
  {
    "word": "freedom",
    "phonetic": "[ˈfriːdəm]",
    "root": "free(自由的 空闲的) + -dom(领域/状态)",
    "meaning": "自由",
    "example": "This is the freedom."
  },
  {
    "word": "freeway",
    "phonetic": "[ˈfriːweɪ]",
    "root": "freeway (高速公路)",
    "meaning": "高速公路",
    "example": "I like the freeway."
  },
  {
    "word": "freezing",
    "phonetic": "['fri:ziŋ]",
    "root": "freezing (冻结的极冷的)",
    "meaning": "冻结的极冷的",
    "example": "It is very freezing."
  },
  {
    "word": "french",
    "phonetic": "[frentʃ]",
    "root": "french (法语 a法国的法国人的法)",
    "meaning": "法语 a法国的法国人的法语的",
    "example": "This is the french."
  },
  {
    "word": "frequent",
    "phonetic": "[ˈfriːkwənt]",
    "root": "frequent (经常的频繁的)",
    "meaning": "经常的频繁的",
    "example": "It looks frequent."
  },
  {
    "word": "fresh",
    "phonetic": "[freʃ]",
    "root": "fresh (新鲜的)",
    "meaning": "新鲜的",
    "example": "It looks fresh."
  },
  {
    "word": "friday",
    "phonetic": "[ˈfraɪdɪ]",
    "root": "friday (星期五)",
    "meaning": "星期五",
    "example": "I like the friday."
  },
  {
    "word": "friction",
    "phonetic": "[ˈfrɪkʃ(ə)n]",
    "root": "friction (摩擦)",
    "meaning": "摩擦",
    "example": "This is the friction."
  },
  {
    "word": "fried",
    "phonetic": "[fraid]",
    "root": "fried (油煎的)",
    "meaning": "油煎的",
    "example": "It is very fried."
  },
  {
    "word": "friend",
    "phonetic": "[frend]",
    "root": "friend (朋友)",
    "meaning": "朋友",
    "example": "She is my best friend."
  },
  {
    "word": "friendly",
    "phonetic": "[ˈfrendlɪ]",
    "root": "friend(朋友) + -ly(副词（...地）)",
    "meaning": "友好的",
    "example": "It is friendly."
  },
  {
    "word": "friendship",
    "phonetic": "[ˈfrendʃɪp]",
    "root": "friend(朋友) + -ship(身份/关系/状态)",
    "meaning": "友谊友情",
    "example": "This is the friendship."
  },
  {
    "word": "fright",
    "phonetic": "[fraɪt]",
    "root": "fright (惊恐恐吓)",
    "meaning": "惊恐恐吓",
    "example": "This is the fright."
  },
  {
    "word": "frighten",
    "phonetic": "[ˈfraɪt(ə)n]",
    "root": "fright(惊恐恐吓) + -en(使成为/...的)",
    "meaning": "使惊恐吓唬",
    "example": "Please frighten it."
  },
  {
    "word": "frog",
    "phonetic": "[frɔɡ; (US) frɔːɡ]",
    "root": "frog (青蛙)",
    "meaning": "青蛙",
    "example": "Look at the frog."
  },
  {
    "word": "from",
    "phonetic": "[frəm, frɔm]",
    "root": "from (从从…起.距.来自)",
    "meaning": "从从…起.距.来自",
    "example": "I am from China."
  },
  {
    "word": "front",
    "phonetic": "[frʌnt]",
    "root": "front (前面的前部的 n. 前面)",
    "meaning": "前面的前部的 n. 前面前部前线",
    "example": "This is very front."
  },
  {
    "word": "frontier",
    "phonetic": "[ˈfrʌntɪə(r); (US) frʌnˈtɪər]",
    "root": "frontier (前沿 边界前线)",
    "meaning": "前沿 边界前线",
    "example": "I can see the frontier."
  },
  {
    "word": "frost",
    "phonetic": "[frɔst; (US) frɔːst]",
    "root": "frost (霜)",
    "meaning": "霜",
    "example": "Look at the frost."
  },
  {
    "word": "fruit",
    "phonetic": "[fruːt]",
    "root": "fruit (水果果实)",
    "meaning": "水果果实",
    "example": "Look at the fruit."
  },
  {
    "word": "fruit juice",
    "phonetic": "[fruːt dʒuːs]",
    "root": "fruit(水果) + juice(果汁)",
    "meaning": "果汁",
    "example": "Look at the fruit juice."
  },
  {
    "word": "fry",
    "phonetic": "[fraɪ]",
    "root": "fry (用油煎用油炸)",
    "meaning": "用油煎用油炸",
    "example": "We fry it."
  },
  {
    "word": "fuel",
    "phonetic": "[fjuːəl]",
    "root": "fuel (燃料)",
    "meaning": "燃料",
    "example": "This is the fuel."
  },
  {
    "word": "full",
    "phonetic": "[fʊl]",
    "root": "full (满的充满的完全的)",
    "meaning": "满的充满的完全的",
    "example": "The glass is full."
  },
  {
    "word": "fun",
    "phonetic": "[fʌn]",
    "root": "fun (有趣的事娱乐玩笑)",
    "meaning": "有趣的事娱乐玩笑",
    "example": "It is fun."
  },
  {
    "word": "function",
    "phonetic": "['fʌŋkʃən]",
    "root": "function (/ v. 作用 功能 运)",
    "meaning": "/ v. 作用,功能,运转",
    "example": "Look at the function."
  },
  {
    "word": "fundamental",
    "phonetic": "[fʌndəˈment(ə)l]",
    "root": "fundamental (十分重大的根本的)",
    "meaning": "十分重大的根本的",
    "example": "This is very fundamental."
  },
  {
    "word": "funeral",
    "phonetic": "[ˈfjuːˈnər(ə)l]",
    "root": "funeral (葬礼)",
    "meaning": "葬礼",
    "example": "I like the funeral."
  },
  {
    "word": "funny",
    "phonetic": "[ˈfʌnɪ]",
    "root": "funny (有趣的滑稽可笑的)",
    "meaning": "有趣的滑稽可笑的",
    "example": "It looks funny."
  },
  {
    "word": "fur",
    "phonetic": "[fɜː(r)]",
    "root": "fur (毛皮皮子)",
    "meaning": "毛皮皮子",
    "example": "I like the fur."
  },
  {
    "word": "furnished",
    "phonetic": "['fə:niʃt]",
    "root": "furnished (配备了家具的)",
    "meaning": "配备了家具的",
    "example": "It looks furnished."
  },
  {
    "word": "furniture",
    "phonetic": "[ˈfɜːnɪtʃə(r)]",
    "root": "furniture (（总称）家具)",
    "meaning": "（总称）家具",
    "example": "This is the furniture."
  },
  {
    "word": "future",
    "phonetic": "[ˈfjuːtʃə(r)]",
    "root": "future (将来)",
    "meaning": "将来",
    "example": "I like the future."
  },
  {
    "word": "gain",
    "phonetic": "[ɡeɪn]",
    "root": "gain (赢得挣得)",
    "meaning": "赢得挣得",
    "example": "Please gain it."
  },
  {
    "word": "gale",
    "phonetic": "[ɡeɪl]",
    "root": "gale (强风（约每小时60英里）)",
    "meaning": "强风（约每小时60英里）",
    "example": "I like the gale."
  },
  {
    "word": "gallery",
    "phonetic": "[ˈɡælərɪ]",
    "root": "gallery (画廊美术品陈列室)",
    "meaning": "画廊美术品陈列室",
    "example": "This is the gallery."
  },
  {
    "word": "gallon",
    "phonetic": "[ˈɡælən]",
    "root": "gallon (加仑)",
    "meaning": "加仑",
    "example": "I can see the gallon."
  },
  {
    "word": "game",
    "phonetic": "[ɡeɪm]",
    "root": "game (游戏运动比赛)",
    "meaning": "游戏运动比赛",
    "example": "This is the game."
  },
  {
    "word": "garage",
    "phonetic": "[ˈɡærɑːʒ, -rɪdʒ; (US) ɡəˈrɑːʒ]",
    "root": "garage (汽车间（库）)",
    "meaning": "汽车间（库）",
    "example": "I like the garage."
  },
  {
    "word": "garbage",
    "phonetic": "[ˈɡɑːbɪdʒ]",
    "root": "garbage (垃圾)",
    "meaning": "垃圾",
    "example": "I can see the garbage."
  },
  {
    "word": "garden",
    "phonetic": "[ˈɡɑːd(ə)n]",
    "root": "garden (花园果园菜园)",
    "meaning": "花园果园菜园",
    "example": "I can see the garden."
  },
  {
    "word": "gardening",
    "phonetic": "[ˈɡɑːdnɪŋ]",
    "root": "gardening (园艺学)",
    "meaning": "园艺学",
    "example": "I can see the gardening."
  },
  {
    "word": "garlic",
    "phonetic": "[ˈɡɑːlɪk]",
    "root": "garlic (大蒜)",
    "meaning": "大蒜",
    "example": "This is the garlic."
  },
  {
    "word": "garment",
    "phonetic": "[ˈɡɑːmənt]",
    "root": "garment (（一件）衣服)",
    "meaning": "（一件）衣服",
    "example": "This is the garment."
  },
  {
    "word": "gas",
    "phonetic": "[ɡæs]",
    "root": "gas (煤气)",
    "meaning": "煤气",
    "example": "I can see the gas."
  },
  {
    "word": "gate",
    "phonetic": "[ɡeɪt]",
    "root": "gate (大门)",
    "meaning": "大门",
    "example": "I like the gate."
  },
  {
    "word": "gather",
    "phonetic": "[ˈɡæðə(r)]",
    "root": "gather (聚集采集)",
    "meaning": "聚集采集",
    "example": "Please gather it."
  },
  {
    "word": "gay",
    "phonetic": "[ɡeɪ]",
    "root": "gay (（男）同性恋的快活的愉快)",
    "meaning": "（男）同性恋的快活的愉快的",
    "example": "It is gay."
  },
  {
    "word": "general",
    "phonetic": "[ˈdʒenər(ə)l]",
    "root": "词根 gen(产生/种族)",
    "meaning": "大体笼统的总的",
    "example": "It is very general."
  },
  {
    "word": "generation",
    "phonetic": "[dʒenəˈreɪʃ(ə)n]",
    "root": "词根 gen(产生/种族)",
    "meaning": "代一代",
    "example": "Look at the generation."
  },
  {
    "word": "generous",
    "phonetic": "[ˈdʒenərəs]",
    "root": "词根 gen(产生/种族)",
    "meaning": "慷慨大方的",
    "example": "It is very generous."
  },
  {
    "word": "gentle",
    "phonetic": "[ˈdʒent(ə)l]",
    "root": "词根 gen(产生/种族)",
    "meaning": "温柔的轻轻的",
    "example": "This is very gentle."
  },
  {
    "word": "gentleman",
    "phonetic": "[ˈdʒent(ə)lmən]",
    "root": "词根 gen(产生/种族)",
    "meaning": "绅士先生有身份有教养的人",
    "example": "I can see the gentleman."
  },
  {
    "word": "geography",
    "phonetic": "[dʒɪˈɔɡrəfɪ]",
    "root": "词根 geo(地球/土地)",
    "meaning": "地理学",
    "example": "Look at the geography."
  },
  {
    "word": "geometry",
    "phonetic": "[dʒɪ'ɑmɪtrɪ]",
    "root": "词根 geo(地球/土地)",
    "meaning": "几何学",
    "example": "This is the geometry."
  },
  {
    "word": "german",
    "phonetic": "[ˈdʒɜːmən]",
    "root": "german (德国的德国人的德语的 n)",
    "meaning": "德国的德国人的德语的 n. 德国人德语",
    "example": "It looks german."
  },
  {
    "word": "gesture",
    "phonetic": "[ˈdʒestʃə(r)]",
    "root": "gesture (姿势手势)",
    "meaning": "姿势手势",
    "example": "I can see the gesture."
  },
  {
    "word": "get--together",
    "phonetic": "[ɡet-təˈɡeðə(r)]",
    "root": "get + together",
    "meaning": "聚会",
    "example": "Look at the get--together."
  },
  {
    "word": "gift",
    "phonetic": "[ɡɪft]",
    "root": "gift (赠品礼物)",
    "meaning": "赠品礼物",
    "example": "Look at the gift."
  },
  {
    "word": "gifted",
    "phonetic": "[ˈɡɪftɪd]",
    "root": "gifted (有天赋的有才华的)",
    "meaning": "有天赋的有才华的",
    "example": "It is gifted."
  },
  {
    "word": "giraffe",
    "phonetic": "[dʒɪˈrɑːf; (US) dʒəˈræf]",
    "root": "giraffe (长颈鹿)",
    "meaning": "长颈鹿",
    "example": "The giraffe has a long neck."
  },
  {
    "word": "girl",
    "phonetic": "[ɡɜːl]",
    "root": "girl (女孩)",
    "meaning": "女孩",
    "example": "The girl is singing."
  },
  {
    "word": "glad",
    "phonetic": "[ɡlæd]",
    "root": "glad (高兴的乐意的)",
    "meaning": "高兴的乐意的",
    "example": "I am glad to see you."
  },
  {
    "word": "glance",
    "phonetic": "[glæns /glɑːns]",
    "root": "glance (匆匆一看一瞥)",
    "meaning": "匆匆一看一瞥",
    "example": "I glance it."
  },
  {
    "word": "glare",
    "phonetic": "[ɡleə(r)]",
    "root": "glare (瞪眼 怒目而视 闪耀)",
    "meaning": "瞪眼,怒目而视,闪耀",
    "example": "Please glare it."
  },
  {
    "word": "glass",
    "phonetic": "[ɡlɑːs; (US) ɡlæs]",
    "root": "glass (玻璃杯 玻璃(复)眼镜)",
    "meaning": "玻璃杯,玻璃(复)眼镜",
    "example": "Look at the glass."
  },
  {
    "word": "glasshouse",
    "phonetic": "[ˈɡlɑːshaʊs]",
    "root": "glasshouse (温室暖房)",
    "meaning": "温室暖房",
    "example": "Look at the glasshouse."
  },
  {
    "word": "globe",
    "phonetic": "[ɡləʊb]",
    "root": "globe (地球仪 地球)",
    "meaning": "地球仪,地球",
    "example": "I can see the globe."
  },
  {
    "word": "glory",
    "phonetic": "[ˈɡlɔːrɪ]",
    "root": "glory (巨大的光荣 荣誉 赞美)",
    "meaning": "巨大的光荣; 荣誉;赞美",
    "example": "I can see the glory."
  },
  {
    "word": "glove",
    "phonetic": "[ɡlʌv]",
    "root": "glove (手套)",
    "meaning": "手套",
    "example": "I can see the glove."
  },
  {
    "word": "glue",
    "phonetic": "[ɡluː]",
    "root": "glue (胶水)",
    "meaning": "胶水",
    "example": "I can see the glue."
  },
  {
    "word": "goal",
    "phonetic": "[ɡəʊl]",
    "root": "goal (（足球）球门目标)",
    "meaning": "（足球）球门目标",
    "example": "I like the goal."
  },
  {
    "word": "goat",
    "phonetic": "[ɡəʊt]",
    "root": "goat (山羊)",
    "meaning": "山羊",
    "example": "The goat climbs the hill."
  },
  {
    "word": "god",
    "phonetic": "[ɡɔd]",
    "root": "god (神（大写）上帝)",
    "meaning": "神（大写）上帝",
    "example": "Look at the god."
  },
  {
    "word": "gold",
    "phonetic": "[ɡəʊld]",
    "root": "gold (黄金 a 金的黄金的)",
    "meaning": "黄金 a 金的黄金的",
    "example": "Look at the gold."
  },
  {
    "word": "golden",
    "phonetic": "[ˈɡəʊld(ə)n]",
    "root": "gold(黄金 a 金的黄金的) + -en(使成为/...的)",
    "meaning": "金(黄)色的",
    "example": "This is very golden."
  },
  {
    "word": "goldfish",
    "phonetic": "[ˈɡəʊldfɪʃ]",
    "root": "goldfish (金鱼)",
    "meaning": "金鱼",
    "example": "Look at the goldfish."
  },
  {
    "word": "golf",
    "phonetic": "[ɡɔlf]",
    "root": "golf (高尔夫球)",
    "meaning": "高尔夫球",
    "example": "This is the golf."
  },
  {
    "word": "good-bye",
    "phonetic": "[ɡʊd- baɪ]",
    "root": "good + bye",
    "meaning": "再见再会",
    "example": "This is the good-bye."
  },
  {
    "word": "goodness",
    "phonetic": "[ˈɡʊdnɪs]",
    "root": "good(好的) + -ness(名词（性质/状态）)",
    "meaning": "善良美德",
    "example": "Look at the goodness."
  },
  {
    "word": "goods",
    "phonetic": "[ɡʊd]",
    "root": "goods (商品货物)",
    "meaning": "商品货物",
    "example": "This is the goods."
  },
  {
    "word": "govern",
    "phonetic": "[ˈɡʌv(ə)n]",
    "root": "govern (统治管理)",
    "meaning": "统治管理",
    "example": "Please govern it."
  },
  {
    "word": "government",
    "phonetic": "[ˈɡʌvənmənt]",
    "root": "govern(统治管理) + -ment(名词（行为/结果）)",
    "meaning": "政府",
    "example": "I can see the government."
  },
  {
    "word": "gown",
    "phonetic": "[ɡaʊn]",
    "root": "gown (礼服长外衣睡衣)",
    "meaning": "礼服长外衣睡衣",
    "example": "I like the gown."
  },
  {
    "word": "grade",
    "phonetic": "[ɡreɪd]",
    "root": "grade (等级（中小学的）学年成绩)",
    "meaning": "等级（中小学的）学年成绩分数",
    "example": "I like the grade."
  },
  {
    "word": "gradually",
    "phonetic": "[ˈɡrædjʊəlɪ]",
    "root": "gradual(逐渐的 渐进的) + -ly(副词（...地）)",
    "meaning": "逐渐地",
    "example": "He ran gradually."
  },
  {
    "word": "graduate",
    "phonetic": "[ˈɡrædjʊət]",
    "root": "词根 grad(走/步)",
    "meaning": "毕业",
    "example": "Please graduate it."
  },
  {
    "word": "graduation",
    "phonetic": "[ɡrædjʊˈeɪʃ(ə)n]",
    "root": "词根 grad(走/步)",
    "meaning": "毕业毕业典礼",
    "example": "This is the graduation."
  },
  {
    "word": "grain",
    "phonetic": "[ɡreɪn]",
    "root": "grain (谷物谷类)",
    "meaning": "谷物谷类",
    "example": "I like the grain."
  },
  {
    "word": "gram",
    "phonetic": "[ɡræm]",
    "root": "gram (克(重量单位))",
    "meaning": "克(重量单位)",
    "example": "I like the gram."
  },
  {
    "word": "grammar",
    "phonetic": "[ˈɡræmə(r)]",
    "root": "词根 gram(写/画)",
    "meaning": "语法",
    "example": "I like the grammar."
  },
  {
    "word": "grand",
    "phonetic": "[ɡrænd]",
    "root": "grand (宏伟的)",
    "meaning": "宏伟的",
    "example": "It is very grand."
  },
  {
    "word": "grandchild",
    "phonetic": "['græntʃaɪld]",
    "root": "grandchild ((外)孙或孙女.孙辈)",
    "meaning": "(外)孙或孙女.孙辈",
    "example": "Look at the grandchild."
  },
  {
    "word": "granddaughter",
    "phonetic": "[ˈɡrændɔːtə(r)]",
    "root": "granddaughter (（外）孙女)",
    "meaning": "（外）孙女",
    "example": "Look at the granddaughter."
  },
  {
    "word": "grandparents",
    "phonetic": "[ˈɡrændpeərənt]",
    "root": "grandparents (祖父母.外祖父母)",
    "meaning": "祖父母.外祖父母",
    "example": "I can see the grandparents."
  },
  {
    "word": "grandson",
    "phonetic": "[ˈɡrændsʌn]",
    "root": "grandson (（外）孙子)",
    "meaning": "（外）孙子",
    "example": "This is the grandson."
  },
  {
    "word": "granny",
    "phonetic": "[ˈɡrænɪ]",
    "root": "granny (老奶奶祖母外婆)",
    "meaning": "老奶奶祖母外婆",
    "example": "I like the granny."
  },
  {
    "word": "grape",
    "phonetic": "[ɡreɪp]",
    "root": "grape (葡萄)",
    "meaning": "葡萄",
    "example": "The grapes are purple."
  },
  {
    "word": "graph",
    "phonetic": "[ɡrɑːf; (US) ɡræf]",
    "root": "graph (图表曲线图)",
    "meaning": "图表曲线图",
    "example": "This is the graph."
  },
  {
    "word": "grasp",
    "phonetic": "[ɡrɑːsp; (US) ɡræsp]",
    "root": "grasp (抓住紧握)",
    "meaning": "抓住紧握",
    "example": "Please grasp it."
  },
  {
    "word": "grass",
    "phonetic": "[ɡrɑːs; (US) ɡræs]",
    "root": "grass (草草场牧草)",
    "meaning": "草草场牧草",
    "example": "This is the grass."
  },
  {
    "word": "grateful",
    "phonetic": "[ˈɡreɪtfʊl]",
    "root": "词根 grat(感激)",
    "meaning": "感激的感谢的",
    "example": "It looks grateful."
  },
  {
    "word": "gravity",
    "phonetic": "[ˈɡrævɪtɪ]",
    "root": "gravity (重力地球引力)",
    "meaning": "重力地球引力",
    "example": "This is the gravity."
  },
  {
    "word": "great",
    "phonetic": "[ɡreɪt]",
    "root": "great (伟大的 重要的 好极了 )",
    "meaning": "伟大的,重要的,好极了 ad. （口语）好极了很好",
    "example": "She spoke great."
  },
  {
    "word": "greedy",
    "phonetic": "[ˈɡriːdɪ]",
    "root": "greedy (贪婪的)",
    "meaning": "贪婪的",
    "example": "It is very greedy."
  },
  {
    "word": "greek",
    "phonetic": "[ɡriːk]",
    "root": "greek (/ n. 希腊的希腊人的)",
    "meaning": "/ n. 希腊的希腊人的希腊语的 ; 希腊人希腊语",
    "example": "It is very greek."
  },
  {
    "word": "green",
    "phonetic": "[ɡriːn]",
    "root": "green (绿色的青的 n. 绿色)",
    "meaning": "绿色的青的 n. 绿色",
    "example": "It is green."
  },
  {
    "word": "greengrocer",
    "phonetic": "[ˈɡriːnɡrəʊsə(r)]",
    "root": "greengrocer (（英）蔬菜水果商)",
    "meaning": "（英）蔬菜水果商",
    "example": "I like the greengrocer."
  },
  {
    "word": "greet",
    "phonetic": "[ɡriːt]",
    "root": "greet (问候向……致敬)",
    "meaning": "问候向……致敬",
    "example": "We greet it."
  },
  {
    "word": "greeting",
    "phonetic": "[ˈɡriːtɪŋ]",
    "root": "greeting (祝贺)",
    "meaning": "祝贺",
    "example": "I can see the greeting."
  },
  {
    "word": "grill",
    "phonetic": "[ɡrɪl]",
    "root": "grill (（烧食物的）烤架)",
    "meaning": "（烧食物的）烤架",
    "example": "This is the grill."
  },
  {
    "word": "grocer",
    "phonetic": "[ˈɡrəʊsə(r)]",
    "root": "grocer (零售商人食品店)",
    "meaning": "零售商人食品店",
    "example": "Look at the grocer."
  },
  {
    "word": "ground",
    "phonetic": "[ɡraʊnd]",
    "root": "ground (地面)",
    "meaning": "地面",
    "example": "I like the ground."
  },
  {
    "word": "group",
    "phonetic": "[ɡruːp]",
    "root": "group (组群)",
    "meaning": "组群",
    "example": "I like the group."
  },
  {
    "word": "growth",
    "phonetic": "[ɡrəʊθ]",
    "root": "grow(种植 生长) + -th(名词（性质）)",
    "meaning": "生长增长",
    "example": "I like the growth."
  },
  {
    "word": "gruel",
    "phonetic": "[ɡrʊəl]",
    "root": "gruel (粥)",
    "meaning": "粥",
    "example": "I can see the gruel."
  },
  {
    "word": "guarantee",
    "phonetic": "[ɡærənˈtiː]",
    "root": "guarantee (保证担保)",
    "meaning": "保证担保",
    "example": "I guarantee it."
  },
  {
    "word": "guard",
    "phonetic": "[ɡɑːd]",
    "root": "guard (防护装置警戒)",
    "meaning": "防护装置警戒",
    "example": "I can see the guard."
  },
  {
    "word": "guess",
    "phonetic": "[ɡes]",
    "root": "guess (猜)",
    "meaning": "猜",
    "example": "Can you guess the answer?"
  },
  {
    "word": "guest",
    "phonetic": "[ɡest]",
    "root": "guest (客人宾客)",
    "meaning": "客人宾客",
    "example": "Look at the guest."
  },
  {
    "word": "guidance",
    "phonetic": "[ˈɡaɪdəns]",
    "root": "guidance (引导指导)",
    "meaning": "引导指导",
    "example": "Look at the guidance."
  },
  {
    "word": "guide",
    "phonetic": "[ɡaɪd]",
    "root": "guide (向导导游者)",
    "meaning": "向导导游者",
    "example": "Look at the guide."
  },
  {
    "word": "guilty",
    "phonetic": "[ˈɡɪltɪ]",
    "root": "guilty (有罪 犯法的 做错事的)",
    "meaning": "有罪,犯法的,做错事的",
    "example": "It looks guilty."
  },
  {
    "word": "guitar",
    "phonetic": "[ɡɪˈtɑː(r)]",
    "root": "guitar (吉他六弦琴)",
    "meaning": "吉他六弦琴",
    "example": "This is the guitar."
  },
  {
    "word": "gun",
    "phonetic": "[ɡʌn]",
    "root": "gun (枪炮)",
    "meaning": "枪炮",
    "example": "Look at the gun."
  },
  {
    "word": "gymnastics",
    "phonetic": "[dʒɪmˈnæstɪks]",
    "root": "gymnastics (体操)",
    "meaning": "体操",
    "example": "This is the gymnastics."
  },
  {
    "word": "ha",
    "phonetic": "[hɑː]",
    "root": "ha (哈(笑声))",
    "meaning": "哈(笑声)",
    "example": "I can see the ha."
  },
  {
    "word": "habit",
    "phonetic": "[ˈhæbɪt]",
    "root": "habit (习惯习性)",
    "meaning": "习惯习性",
    "example": "Look at the habit."
  },
  {
    "word": "hair",
    "phonetic": "[heə(r)]",
    "root": "hair (头发)",
    "meaning": "头发",
    "example": "Her hair is long."
  },
  {
    "word": "haircut",
    "phonetic": "[ˈheəkʌt]",
    "root": "haircut (（男子）理发)",
    "meaning": "（男子）理发",
    "example": "Look at the haircut."
  },
  {
    "word": "half",
    "phonetic": "[hɑːf; (US) hæf]",
    "root": "half (& n. 半一半半个)",
    "meaning": "& n. 半一半半个",
    "example": "It is half."
  },
  {
    "word": "hall",
    "phonetic": "[hɔːl]",
    "root": "hall (大厅 会堂 礼堂 过道)",
    "meaning": "大厅,会堂,礼堂;过道",
    "example": "I can see the hall."
  },
  {
    "word": "ham",
    "phonetic": "[hæm]",
    "root": "ham (火腿)",
    "meaning": "火腿",
    "example": "Look at the ham."
  },
  {
    "word": "hamburger",
    "phonetic": "[ˈhæmbɜːɡə(r)]",
    "root": "hamburger (汉堡包)",
    "meaning": "汉堡包",
    "example": "I can see the hamburger."
  },
  {
    "word": "hammer",
    "phonetic": "['hæmə(r)]",
    "root": "hammer (锤子锣锤)",
    "meaning": "锤子锣锤",
    "example": "This is the hammer."
  },
  {
    "word": "hand",
    "phonetic": "[hænd]",
    "root": "hand (手指针 v. 递给交付 )",
    "meaning": "手指针 v. 递给交付 交上交进",
    "example": "I like the hand."
  },
  {
    "word": "handbag",
    "phonetic": "[ˈhændbæɡ]",
    "root": "handbag (女用皮包手提包)",
    "meaning": "女用皮包手提包",
    "example": "I can see the handbag."
  },
  {
    "word": "handful",
    "phonetic": "[ˈhændfʊl]",
    "root": "hand(手) + -ful(充满...的)",
    "meaning": "(一)把少数少量",
    "example": "This is the handful."
  },
  {
    "word": "handkerchief",
    "phonetic": "[ˈhæŋkətʃɪf]",
    "root": "handkerchief (手帕)",
    "meaning": "手帕",
    "example": "Look at the handkerchief."
  },
  {
    "word": "handle",
    "phonetic": "[ˈhænd(ə)l]",
    "root": "handle (柄把柄 v. 处理)",
    "meaning": "柄把柄 v. 处理",
    "example": "Look at the handle."
  },
  {
    "word": "handsome",
    "phonetic": "[ˈhænsəm]",
    "root": "handsome (英俊的)",
    "meaning": "英俊的",
    "example": "It is handsome."
  },
  {
    "word": "handtruck",
    "phonetic": "['hændtrʌk]",
    "root": "handtruck (手推运货车)",
    "meaning": "手推运货车",
    "example": "Look at the handtruck."
  },
  {
    "word": "handwriting",
    "phonetic": "[ˈhændraɪtɪŋ]",
    "root": "handwriting (书法)",
    "meaning": "书法",
    "example": "I can see the handwriting."
  },
  {
    "word": "handy",
    "phonetic": "[ˈhændɪ]",
    "root": "handy (便利的顺手的 hang()",
    "meaning": "便利的顺手的 hang(hanged,hanged) v. 处（人）绞刑上吊",
    "example": "It looks handy."
  },
  {
    "word": "happen",
    "phonetic": "[ˈhæpən]",
    "root": "happen (（偶然）发生)",
    "meaning": "（偶然）发生",
    "example": "What happened?"
  },
  {
    "word": "happily",
    "phonetic": "['hæpɪlɪ]",
    "root": "happily (幸福地快乐地)",
    "meaning": "幸福地快乐地",
    "example": "She spoke happily."
  },
  {
    "word": "happiness",
    "phonetic": "[ˈhæpɪnɪs]",
    "root": "happiness (幸福愉快)",
    "meaning": "幸福愉快",
    "example": "I like the happiness."
  },
  {
    "word": "happy",
    "phonetic": "[ˈhæpɪ]",
    "root": "happy (幸福快乐的高兴的)",
    "meaning": "幸福快乐的高兴的",
    "example": "It is very happy."
  },
  {
    "word": "hard",
    "phonetic": "[hɑːd]",
    "root": "hard (努力地使劲猛烈地 a.硬)",
    "meaning": "努力地使劲猛烈地 a.硬的困难的艰难的",
    "example": "He studies hard."
  },
  {
    "word": "hardly",
    "phonetic": "[ˈhɑːdlɪ]",
    "root": "hard(困难的) + -ly(副词（...地）)",
    "meaning": "几乎不",
    "example": "He did it hardly."
  },
  {
    "word": "hardship",
    "phonetic": "[ˈhɑːdʃɪp]",
    "root": "hard(困难的) + -ship(身份/关系/状态)",
    "meaning": "困难",
    "example": "I like the hardship."
  },
  {
    "word": "hardworking",
    "phonetic": "['ha:d'wə:kiŋ]",
    "root": "hardworking (努力工作的)",
    "meaning": "努力工作的",
    "example": "It looks hardworking."
  },
  {
    "word": "harm",
    "phonetic": "[hɑːm]",
    "root": "harm (&v. 伤害损伤)",
    "meaning": "&v. 伤害损伤",
    "example": "Look at the harm."
  },
  {
    "word": "harmful",
    "phonetic": "[ˈhɑːmfʊl]",
    "root": "harm(损害伤害) + -ful(充满...的)",
    "meaning": "有害的致伤的",
    "example": "This is very harmful."
  },
  {
    "word": "harmless",
    "phonetic": "[ˈhɑːmlɪs]",
    "root": "harm(损害伤害) + -less(无...的)",
    "meaning": "无害的;不致伤的",
    "example": "This is very harmless."
  },
  {
    "word": "harmony",
    "phonetic": "[ˈhɑːmənɪ]",
    "root": "harmony (融洽和睦)",
    "meaning": "融洽和睦",
    "example": "This is the harmony."
  },
  {
    "word": "harvest",
    "phonetic": "[ˈhɑːvɪst]",
    "root": "harvest (& vt. 收割收获（物)",
    "meaning": "& vt. 收割收获（物）",
    "example": "I can see the harvest."
  },
  {
    "word": "hat",
    "phonetic": "[hæt]",
    "root": "hat (帽子(一般指有边的)礼帽)",
    "meaning": "帽子(一般指有边的)礼帽",
    "example": "I like the hat."
  },
  {
    "word": "hatch",
    "phonetic": "[hætʃ]",
    "root": "hatch (（鸟鸡）孵蛋)",
    "meaning": "（鸟鸡）孵蛋",
    "example": "I hatch it."
  },
  {
    "word": "hate",
    "phonetic": "[heɪt]",
    "root": "hate (& n. 恨讨厌)",
    "meaning": "& n. 恨讨厌",
    "example": "I hate lies."
  },
  {
    "word": "hawk",
    "phonetic": "[hɔːk]",
    "root": "hawk (鹰)",
    "meaning": "鹰",
    "example": "I can see the hawk."
  },
  {
    "word": "hay",
    "phonetic": "[heɪ]",
    "root": "hay (作饲料用的干草)",
    "meaning": "作饲料用的干草",
    "example": "Look at the hay."
  },
  {
    "word": "he",
    "phonetic": "[heɪ]",
    "root": "he (他)",
    "meaning": "他",
    "example": "He is tall."
  },
  {
    "word": "head",
    "phonetic": "[hed]",
    "root": "head (头头脑(像)才智首脑源头)",
    "meaning": "头头脑(像)才智首脑源头标题 a. 头部的主要的首席的 v. 率领加标题用头顶出发(船等)驶向",
    "example": "Look at the head."
  },
  {
    "word": "headache",
    "phonetic": "[ˈhedeɪk]",
    "root": "headache (头疼)",
    "meaning": "头疼",
    "example": "I like the headache."
  },
  {
    "word": "headline",
    "phonetic": "[ˈhedlaɪn]",
    "root": "headline (（报刊的）大字标题)",
    "meaning": "（报刊的）大字标题",
    "example": "Look at the headline."
  },
  {
    "word": "headmaster",
    "phonetic": "[hedˈmɑːstə(r)]",
    "root": "headmaster (（英）中小学校长)",
    "meaning": "（英）中小学校长",
    "example": "This is the headmaster."
  },
  {
    "word": "headmistress",
    "phonetic": "['hed'mistrɪs]",
    "root": "headmistress (女校长)",
    "meaning": "女校长",
    "example": "Look at the headmistress."
  },
  {
    "word": "health",
    "phonetic": "[helθ]",
    "root": "heal(使（伤病）痊愈) + -th(名词（性质）)",
    "meaning": "健康卫生",
    "example": "Look at the health."
  },
  {
    "word": "healthy",
    "phonetic": "[ˈhelθɪ]",
    "root": "healthy (健康的健壮的)",
    "meaning": "健康的健壮的",
    "example": "This is very healthy."
  },
  {
    "word": "heap",
    "phonetic": "[hiːp]",
    "root": "heap (堆 v. 堆起来)",
    "meaning": "堆 v. 堆起来",
    "example": "Look at the heap."
  },
  {
    "word": "hearing",
    "phonetic": "[ˈhɪərɪŋ]",
    "root": "hearing (听力)",
    "meaning": "听力",
    "example": "Look at the hearing."
  },
  {
    "word": "heart",
    "phonetic": "[hɑːt]",
    "root": "heart (心.心脏 纸牌中的红桃)",
    "meaning": "心.心脏, 纸牌中的红桃",
    "example": "This is the heart."
  },
  {
    "word": "heat",
    "phonetic": "[hiːt]",
    "root": "heat (热 vt. 把……加热)",
    "meaning": "热 vt. 把……加热",
    "example": "Look at the heat."
  },
  {
    "word": "heaven",
    "phonetic": "[ˈhev(ə)n]",
    "root": "heaven (天天空)",
    "meaning": "天天空",
    "example": "I like the heaven."
  },
  {
    "word": "heavy",
    "phonetic": "[ˈhevɪ]",
    "root": "heavy (重的)",
    "meaning": "重的",
    "example": "The box is heavy."
  },
  {
    "word": "heavily",
    "phonetic": "[ˈhevɪlɪ]",
    "root": "heavily (重地大量地)",
    "meaning": "重地大量地",
    "example": "He did it heavily."
  },
  {
    "word": "heel",
    "phonetic": "[hiːl]",
    "root": "heel (脚后跟)",
    "meaning": "脚后跟",
    "example": "Look at the heel."
  },
  {
    "word": "height",
    "phonetic": "[haɪt]",
    "root": "height (高高度)",
    "meaning": "高高度",
    "example": "I like the height."
  },
  {
    "word": "helicopter",
    "phonetic": "[ˈhelɪkɔptə(r)]",
    "root": "helicopter (直升飞机)",
    "meaning": "直升飞机",
    "example": "I like the helicopter."
  },
  {
    "word": "hello",
    "phonetic": "[həˈləʊ]",
    "root": "hello (喂你好（表示打招呼问候或)",
    "meaning": "喂你好（表示打招呼问候或唤起注意）",
    "example": "Hello, how are you?"
  },
  {
    "word": "helmet",
    "phonetic": "['helmɪt]",
    "root": "helmet (头盔)",
    "meaning": "头盔",
    "example": "I can see the helmet."
  },
  {
    "word": "help",
    "phonetic": "[help]",
    "root": "help (& vt. 帮助帮忙)",
    "meaning": "& vt. 帮助帮忙",
    "example": "Can you help me?"
  },
  {
    "word": "helpful",
    "phonetic": "[ˈhelpfʊl]",
    "root": "help(帮助) + -ful(充满...的)",
    "meaning": "有帮助的有益的",
    "example": "It is very helpful."
  },
  {
    "word": "hen",
    "phonetic": "[hen]",
    "root": "hen (母鸡)",
    "meaning": "母鸡",
    "example": "The hen lays eggs."
  },
  {
    "word": "her",
    "phonetic": "[hɜː(r)]",
    "root": "her (她(宾格) 她的)",
    "meaning": "她(宾格),她的",
    "example": "I called her."
  },
  {
    "word": "herb",
    "phonetic": "[hɜːb; (US) ɜːrb]",
    "root": "herb (草药)",
    "meaning": "草药",
    "example": "I can see the herb."
  },
  {
    "word": "here",
    "phonetic": "[hɪə(r)]",
    "root": "here (这里在这里向这里)",
    "meaning": "这里在这里向这里",
    "example": "Come here, please."
  },
  {
    "word": "hero",
    "phonetic": "[ˈhɪərəʊ]",
    "root": "hero (英雄勇士男主角)",
    "meaning": "英雄勇士男主角",
    "example": "This is the hero."
  },
  {
    "word": "heroine",
    "phonetic": "[ˈherəʊɪn]",
    "root": "heroine (女英雄女主角)",
    "meaning": "女英雄女主角",
    "example": "This is the heroine."
  },
  {
    "word": "hers",
    "phonetic": "[hɜːz]",
    "root": "hers (她的)",
    "meaning": "她的",
    "example": "The bag is hers."
  },
  {
    "word": "herself",
    "phonetic": "[hɜːˈself]",
    "root": "herself (她自己)",
    "meaning": "她自己",
    "example": "I can see the herself."
  },
  {
    "word": "hey",
    "phonetic": "[heɪ]",
    "root": "hey (嘿)",
    "meaning": "嘿",
    "example": "Hey, wait for me."
  },
  {
    "word": "hi",
    "phonetic": "[haɪ]",
    "root": "hi (你好（表示打招呼问候或唤)",
    "meaning": "你好（表示打招呼问候或唤起注 意）",
    "example": "Hi, nice to meet you."
  },
  {
    "word": "hibernate",
    "phonetic": "[ˈhaɪbəneɪt]",
    "root": "hibernate (冬眠)",
    "meaning": "冬眠",
    "example": "You can hibernate it."
  },
  {
    "word": "hibernation",
    "phonetic": "[haɪbə(r)'neɪʃn]",
    "root": "hibernation (冬眠)",
    "meaning": "冬眠",
    "example": "I can see the hibernation."
  },
  {
    "word": "high",
    "phonetic": "[haɪ]",
    "root": "high (高的 高度的 ad. 高)",
    "meaning": "高的;高度的 ad. 高地",
    "example": "It looks high."
  },
  {
    "word": "highway",
    "phonetic": "[ˈhaɪweɪ]",
    "root": "highway (公路 主要交通道路)",
    "meaning": "公路,主要交通道路",
    "example": "I can see the highway."
  },
  {
    "word": "hill",
    "phonetic": "[hɪl]",
    "root": "hill (小山 丘陵 土堆 斜坡)",
    "meaning": "小山;丘陵;土堆;斜坡",
    "example": "I can see the hill."
  },
  {
    "word": "hillside",
    "phonetic": "[ˈhɪlsaɪd]",
    "root": "hillside (（小山）山腰山坡)",
    "meaning": "（小山）山腰山坡",
    "example": "Look at the hillside."
  },
  {
    "word": "hilly",
    "phonetic": "[ˈhɪlɪ]",
    "root": "hilly (丘陵的 多小山的)",
    "meaning": "丘陵的 多小山的",
    "example": "It is very hilly."
  },
  {
    "word": "him",
    "phonetic": "[hɪm]",
    "root": "him (他（宾格）)",
    "meaning": "他（宾格）",
    "example": "I saw him."
  },
  {
    "word": "himself",
    "phonetic": "[hɪmˈself]",
    "root": "himself (他自己)",
    "meaning": "他自己",
    "example": "Look at the himself."
  },
  {
    "word": "hire",
    "phonetic": "[ˈhaɪə(r)]",
    "root": "hire (租用)",
    "meaning": "租用",
    "example": "I hire it."
  },
  {
    "word": "his",
    "phonetic": "[hɪz]",
    "root": "his (他的)",
    "meaning": "他的",
    "example": "That is his bag."
  },
  {
    "word": "history",
    "phonetic": "[ˈhɪstərɪ]",
    "root": "history (历史历史学)",
    "meaning": "历史历史学",
    "example": "Look at the history."
  },
  {
    "word": "hive",
    "phonetic": "[haɪv]",
    "root": "hive (蜂房蜂箱)",
    "meaning": "蜂房蜂箱",
    "example": "Look at the hive."
  },
  {
    "word": "hobby",
    "phonetic": "[ˈhɔbɪ]",
    "root": "hobby (业余爱好嗜好)",
    "meaning": "业余爱好嗜好",
    "example": "This is the hobby."
  },
  {
    "word": "hole",
    "phonetic": "[həʊl]",
    "root": "hole (洞坑)",
    "meaning": "洞坑",
    "example": "Look at the hole."
  },
  {
    "word": "holiday",
    "phonetic": "[ˈhɔlɪdɪ]",
    "root": "holiday (假日假期)",
    "meaning": "假日假期",
    "example": "Look at the holiday."
  },
  {
    "word": "holy",
    "phonetic": "[ˈhəʊlɪ]",
    "root": "holy (神圣的)",
    "meaning": "神圣的",
    "example": "It is very holy."
  },
  {
    "word": "home",
    "phonetic": "[həʊm]",
    "root": "home (家 ad. 到家回家)",
    "meaning": "家 ad. 到家回家",
    "example": "I like the home."
  },
  {
    "word": "homeland",
    "phonetic": "[ˈhəʊmlænd]",
    "root": "homeland (祖国)",
    "meaning": "祖国",
    "example": "This is the homeland."
  },
  {
    "word": "hometown",
    "phonetic": "[ˈhəʊmtaʊn]",
    "root": "hometown (故乡)",
    "meaning": "故乡",
    "example": "I can see the hometown."
  },
  {
    "word": "homework",
    "phonetic": "[ˈhəʊmwɜːk]",
    "root": "homework (家庭作业)",
    "meaning": "家庭作业",
    "example": "Look at the homework."
  },
  {
    "word": "honest",
    "phonetic": "[ˈɔnɪst]",
    "root": "honest (诚实的正直的)",
    "meaning": "诚实的正直的",
    "example": "It is honest."
  },
  {
    "word": "honey",
    "phonetic": "[ˈɔnɪst]",
    "root": "honey (蜂蜜)",
    "meaning": "蜂蜜",
    "example": "I like the honey."
  },
  {
    "word": "hook",
    "phonetic": "[hʊk]",
    "root": "hook (& v. 钩子衔接连接)",
    "meaning": "& v. 钩子衔接连接",
    "example": "I like the hook."
  },
  {
    "word": "hooray",
    "phonetic": "[hʊˈreɪ]",
    "root": "hooray (好哇（欢呼声）)",
    "meaning": "好哇（欢呼声）",
    "example": "This is the hooray."
  },
  {
    "word": "hope",
    "phonetic": "[həʊp]",
    "root": "hope (& v. 希望)",
    "meaning": "& v. 希望",
    "example": "I hope so."
  },
  {
    "word": "hopeful",
    "phonetic": "[ˈhəʊpfʊl]",
    "root": "hope(希望) + -ful(充满...的)",
    "meaning": "有希望的有前途的",
    "example": "This is very hopeful."
  },
  {
    "word": "horrible",
    "phonetic": "[ˈhɔrɪb(ə)l]",
    "root": "horrible (令人恐惧恐怖的)",
    "meaning": "令人恐惧恐怖的",
    "example": "This is very horrible."
  },
  {
    "word": "horse",
    "phonetic": "[hɔːs]",
    "root": "horse (马)",
    "meaning": "马",
    "example": "The horse runs very fast."
  },
  {
    "word": "hospital",
    "phonetic": "[ˈhɔspɪt(ə)l]",
    "root": "hospital (医院)",
    "meaning": "医院",
    "example": "This is the hospital."
  },
  {
    "word": "host",
    "phonetic": "[həʊst]",
    "root": "host (主人节目主持人 v. 做)",
    "meaning": "主人节目主持人 v. 做主人招待",
    "example": "Look at the host."
  },
  {
    "word": "hostess",
    "phonetic": "[ˈhəʊstɪs]",
    "root": "hostess (女主人)",
    "meaning": "女主人",
    "example": "I can see the hostess."
  },
  {
    "word": "hot",
    "phonetic": "[hɔt,hɑt]",
    "root": "hot (热的)",
    "meaning": "热的",
    "example": "The soup is hot."
  },
  {
    "word": "hot dog",
    "phonetic": "[hɔt- dɔɡ]",
    "root": "hot(热的) + dog(狗)",
    "meaning": "热狗(红肠面包)",
    "example": "I can see the hot dog."
  },
  {
    "word": "hotel",
    "phonetic": "[həʊˈtel]",
    "root": "hotel (旅馆饭店宾馆)",
    "meaning": "旅馆饭店宾馆",
    "example": "Look at the hotel."
  },
  {
    "word": "hour",
    "phonetic": "[ˈaʊə(r)]",
    "root": "hour (小时)",
    "meaning": "小时",
    "example": "Look at the hour."
  },
  {
    "word": "house",
    "phonetic": "[haʊs]",
    "root": "house (房子住宅)",
    "meaning": "房子住宅",
    "example": "Look at the house."
  },
  {
    "word": "housewife",
    "phonetic": "[ˈhaʊswaɪf]",
    "root": "housewife (家庭主妇)",
    "meaning": "家庭主妇",
    "example": "I can see the housewife."
  },
  {
    "word": "housework",
    "phonetic": "[ˈhaʊswɜːk]",
    "root": "housework (家务劳动)",
    "meaning": "家务劳动",
    "example": "I can see the housework."
  },
  {
    "word": "how",
    "phonetic": "[haʊ]",
    "root": "how (怎样 如何多少多么)",
    "meaning": "怎样,如何多少多么",
    "example": "He did it how."
  },
  {
    "word": "however",
    "phonetic": "[haʊˈevə(r)]",
    "root": "however (可是 conj. 然而可)",
    "meaning": "可是 conj. 然而可是尽管如此",
    "example": "I like tea however coffee."
  },
  {
    "word": "howl",
    "phonetic": "[haʊl]",
    "root": "howl (嚎叫嚎哭)",
    "meaning": "嚎叫嚎哭",
    "example": "I howl it."
  },
  {
    "word": "hug",
    "phonetic": "[hʌɡ]",
    "root": "hug (拥抱)",
    "meaning": "拥抱",
    "example": "You can hug it."
  },
  {
    "word": "huge",
    "phonetic": "[hjuːdʒ]",
    "root": "huge (巨大的庞大的)",
    "meaning": "巨大的庞大的",
    "example": "It is huge."
  },
  {
    "word": "human",
    "phonetic": "[ˈhjuːmən]",
    "root": "human (人的人类的)",
    "meaning": "人的人类的",
    "example": "This is very human."
  },
  {
    "word": "humorous",
    "phonetic": "[ˈhjuːmərəs]",
    "root": "humorous (富于幽默的)",
    "meaning": "富于幽默的",
    "example": "It looks humorous."
  },
  {
    "word": "hundred",
    "phonetic": "[ˈhʌndrəd]",
    "root": "hundred (百)",
    "meaning": "百",
    "example": "A hundred students joined."
  },
  {
    "word": "hunger",
    "phonetic": "[ˈhʌŋɡə(r)]",
    "root": "hunger (饥饿)",
    "meaning": "饥饿",
    "example": "I like the hunger."
  },
  {
    "word": "hungry",
    "phonetic": "[ˈhʌŋɡrɪ]",
    "root": "hungry (（饥）饿的)",
    "meaning": "（饥）饿的",
    "example": "This is very hungry."
  },
  {
    "word": "hunt",
    "phonetic": "[hʌnt]",
    "root": "hunt (寻找狩猎猎取)",
    "meaning": "寻找狩猎猎取",
    "example": "Please hunt it."
  },
  {
    "word": "hunter",
    "phonetic": "[ˈhʌntə(r)]",
    "root": "hunt(寻找狩猎猎取) + -er(人/物/工具)",
    "meaning": "猎人",
    "example": "Look at the hunter."
  },
  {
    "word": "hurricane",
    "phonetic": "[ˈhʌrɪkən]",
    "root": "hurricane (飓风十二级风)",
    "meaning": "飓风十二级风",
    "example": "I can see the hurricane."
  },
  {
    "word": "hurry",
    "phonetic": "[ˈhʌrɪ]",
    "root": "hurry (赶快急忙)",
    "meaning": "赶快急忙",
    "example": "I hurry it."
  },
  {
    "word": "husband",
    "phonetic": "[ˈhʌzbənd]",
    "root": "husband (丈夫)",
    "meaning": "丈夫",
    "example": "Her husband is a teacher."
  },
  {
    "word": "hydrogen",
    "phonetic": "[ˈhaɪdrədʒ(ə)n]",
    "root": "词根 hydr(水)",
    "meaning": "氢",
    "example": "Look at the hydrogen."
  },
  {
    "word": "i",
    "phonetic": "[aɪ]",
    "root": "i (我)",
    "meaning": "我",
    "example": "I like English."
  },
  {
    "word": "ice",
    "phonetic": "[aɪs]",
    "root": "ice (冰)",
    "meaning": "冰",
    "example": "I like the ice."
  },
  {
    "word": "ice--cream",
    "phonetic": "[aɪs- kriːm]",
    "root": "ice + cream",
    "meaning": "冰淇淋",
    "example": "I like the ice--cream."
  },
  {
    "word": "idea",
    "phonetic": "[aɪˈdɪə]",
    "root": "idea (主意 意见 打算 想法)",
    "meaning": "主意,意见,打算,想法",
    "example": "I like the idea."
  },
  {
    "word": "identity",
    "phonetic": "[aɪˈdentɪtɪ]",
    "root": "identity (身份特征)",
    "meaning": "身份特征",
    "example": "This is the identity."
  },
  {
    "word": "identification",
    "phonetic": "[aɪdentɪfɪˈkeɪʃ(ə)n]",
    "root": "identification (鉴定辨别)",
    "meaning": "鉴定辨别",
    "example": "This is the identification."
  },
  {
    "word": "idiom",
    "phonetic": "[ˈɪdɪəm]",
    "root": "idiom (习语成语)",
    "meaning": "习语成语",
    "example": "Look at the idiom."
  },
  {
    "word": "if",
    "phonetic": "[ɪf]",
    "root": "if (如果 假使 是否 是不是)",
    "meaning": "如果,假使,是否,是不是",
    "example": "If it rains, we will stay home."
  },
  {
    "word": "ignore",
    "phonetic": "[ɪɡˈnɔː(r)]",
    "root": "ignore (忽视对…不理会)",
    "meaning": "忽视对…不理会",
    "example": "You can ignore it."
  },
  {
    "word": "ill",
    "phonetic": "[ɪl]",
    "root": "ill (有病的不健康的)",
    "meaning": "有病的不健康的",
    "example": "She is ill today."
  },
  {
    "word": "illegal",
    "phonetic": "[ɪˈliːɡ(ə)l]",
    "root": "illegal (非法的)",
    "meaning": "非法的",
    "example": "It looks illegal."
  },
  {
    "word": "illness",
    "phonetic": "[ˈɪlnɪs]",
    "root": "ill(病的 不健康的) + -ness(名词（性质/状态）)",
    "meaning": "疾病",
    "example": "Look at the illness."
  },
  {
    "word": "imagine",
    "phonetic": "[ɪˈmædʒɪn]",
    "root": "imagine (想像设想)",
    "meaning": "想像设想",
    "example": "You can imagine it."
  },
  {
    "word": "immediate",
    "phonetic": "[ɪˈmiːdɪət]",
    "root": "immediate (立即的马上)",
    "meaning": "立即的马上",
    "example": "This is very immediate."
  },
  {
    "word": "immediately",
    "phonetic": "[ɪˈmiːdɪətlɪ]",
    "root": "immediate(立即的马上) + -ly(副词（...地）)",
    "meaning": "立即",
    "example": "They worked immediately."
  },
  {
    "word": "immigration",
    "phonetic": "[ɪmɪ'greɪʃn]",
    "root": "immigration (移民)",
    "meaning": "移民",
    "example": "This is the immigration."
  },
  {
    "word": "import",
    "phonetic": "[ɪmˈpɔːt]",
    "root": "import (& n. 进口输入)",
    "meaning": "& n. 进口输入",
    "example": "We import it."
  },
  {
    "word": "importance",
    "phonetic": "[ɪmˈpɔːt(ə)ns]",
    "root": "import(& n. 进口输入) + -ance(名词（性质/状态）)",
    "meaning": "重要性",
    "example": "Look at the importance."
  },
  {
    "word": "important",
    "phonetic": "[ɪmˈpɔːtənt]",
    "root": "import(& n. 进口输入) + -ant(...的/人/物)",
    "meaning": "重要的",
    "example": "It looks important."
  },
  {
    "word": "impossible",
    "phonetic": "[ɪmˈpɔsɪb(ə)l]",
    "root": "impossible (不可能的)",
    "meaning": "不可能的",
    "example": "This is very impossible."
  },
  {
    "word": "impress",
    "phonetic": "[ɪmˈpres]",
    "root": "impress (留下极深的印象)",
    "meaning": "留下极深的印象",
    "example": "Please impress it."
  },
  {
    "word": "impression",
    "phonetic": "[ɪmˈpreʃ(ə)n]",
    "root": "impression (印象感觉)",
    "meaning": "印象感觉",
    "example": "I can see the impression."
  },
  {
    "word": "improve",
    "phonetic": "[ɪmˈpruːv]",
    "root": "improve (改进更新)",
    "meaning": "改进更新",
    "example": "I improve it."
  },
  {
    "word": "in",
    "phonetic": "[ɪn]",
    "root": "in (在…里(内)在…以… a)",
    "meaning": "在…里(内)在…以… ad. 在家在内向内",
    "example": "The pen is in the box."
  },
  {
    "word": "inch",
    "phonetic": "[ɪntʃ]",
    "root": "inch (英寸)",
    "meaning": "英寸",
    "example": "This is the inch."
  },
  {
    "word": "incident",
    "phonetic": "[ˈɪnsɪd(ə)nt]",
    "root": "incident (事件)",
    "meaning": "事件",
    "example": "This is the incident."
  },
  {
    "word": "include",
    "phonetic": "[ɪnˈkluːd]",
    "root": "include (包含包括)",
    "meaning": "包含包括",
    "example": "I include it."
  },
  {
    "word": "income",
    "phonetic": "[ˈɪnkʌm]",
    "root": "income (收入所得)",
    "meaning": "收入所得",
    "example": "I can see the income."
  },
  {
    "word": "incorrect",
    "phonetic": "[ɪnkəˈrekt]",
    "root": "incorrect (不正确的错误的)",
    "meaning": "不正确的错误的",
    "example": "This is very incorrect."
  },
  {
    "word": "increase",
    "phonetic": "[ɪnˈkriːs]",
    "root": "increase (& n. 增加繁殖)",
    "meaning": "& n. 增加繁殖",
    "example": "You can increase it."
  },
  {
    "word": "indeed",
    "phonetic": "[ɪnˈdiːd]",
    "root": "indeed (确实实在)",
    "meaning": "确实实在",
    "example": "This is very indeed."
  },
  {
    "word": "independence",
    "phonetic": "[ɪndɪˈpendəns]",
    "root": "independence (独立)",
    "meaning": "独立",
    "example": "Look at the independence."
  },
  {
    "word": "independent",
    "phonetic": "[ɪndɪˈpendənt]",
    "root": "independent (独立的 有主见的)",
    "meaning": "独立的,有主见的",
    "example": "It looks independent."
  },
  {
    "word": "indian",
    "phonetic": "[ˈɪndɪən]",
    "root": "indian (（美洲）印地安人的 印度)",
    "meaning": "（美洲）印地安人的 印度人的 n. 印地安人印度人",
    "example": "It is indian."
  },
  {
    "word": "indicate",
    "phonetic": "['ɪndɪkeɪt]",
    "root": "indicate (表明象征暗示)",
    "meaning": "表明象征暗示",
    "example": "We indicate it."
  },
  {
    "word": "industry",
    "phonetic": "[ˈɪndəstrɪ]",
    "root": "industry (工业产业)",
    "meaning": "工业产业",
    "example": "This is the industry."
  },
  {
    "word": "influence",
    "phonetic": "[ˈɪnflʊəns]",
    "root": "influence (& v. 影响)",
    "meaning": "& v. 影响",
    "example": "I can see the influence."
  },
  {
    "word": "inform",
    "phonetic": "[ɪnˈfɔːm]",
    "root": "inform (告诉 通知)",
    "meaning": "告诉 通知",
    "example": "We inform it."
  },
  {
    "word": "information",
    "phonetic": "[ɪnfəˈmeɪʃ(ə)n]",
    "root": "inform(告诉 通知) + -ation(名词后缀（行为/状态）)",
    "meaning": "信息",
    "example": "Look at the information."
  },
  {
    "word": "initial",
    "phonetic": "[ɪˈnɪʃ(ə)l]",
    "root": "initial (开始的最初的)",
    "meaning": "开始的最初的",
    "example": "It is very initial."
  },
  {
    "word": "injure",
    "phonetic": "[ˈɪndʒə(r)]",
    "root": "injure (损害伤害)",
    "meaning": "损害伤害",
    "example": "Please injure it."
  },
  {
    "word": "injury",
    "phonetic": "[ˈɪndʒərɪ]",
    "root": "injury (受伤处)",
    "meaning": "受伤处",
    "example": "I like the injury."
  },
  {
    "word": "ink",
    "phonetic": "[ɪŋk]",
    "root": "ink (墨水油墨)",
    "meaning": "墨水油墨",
    "example": "This is the ink."
  },
  {
    "word": "inland",
    "phonetic": "[ˈɪnlənd, ˈɪnlænd]",
    "root": "inland (内陆的内地的)",
    "meaning": "内陆的内地的",
    "example": "It is very inland."
  },
  {
    "word": "inn",
    "phonetic": "[ɪn]",
    "root": "inn (小旅店小饭店)",
    "meaning": "小旅店小饭店",
    "example": "I can see the inn."
  },
  {
    "word": "innocent",
    "phonetic": "[ˈɪnəsənt]",
    "root": "innocent (无辜的清白的)",
    "meaning": "无辜的清白的",
    "example": "It looks innocent."
  },
  {
    "word": "insect",
    "phonetic": "[ˈɪnsekt]",
    "root": "insect (昆虫)",
    "meaning": "昆虫",
    "example": "Look at the insect."
  },
  {
    "word": "insert",
    "phonetic": "[ɪnˈsɜːt]",
    "root": "insert (插入)",
    "meaning": "插入",
    "example": "We insert it."
  },
  {
    "word": "inside",
    "phonetic": "[ɪnˈsaɪd]",
    "root": "inside (在…里面 ad.在里面)",
    "meaning": "在…里面 ad.在里面",
    "example": "The key is inside the box."
  },
  {
    "word": "insist",
    "phonetic": "[ɪnˈsɪst]",
    "root": "insist (坚持坚决认为)",
    "meaning": "坚持坚决认为",
    "example": "I insist it."
  },
  {
    "word": "inspect",
    "phonetic": "[ɪnˈspekt]",
    "root": "inspect (检查检验审视)",
    "meaning": "检查检验审视",
    "example": "I inspect it."
  },
  {
    "word": "inspire",
    "phonetic": "[ɪnˈspaɪə(r)]",
    "root": "inspire (鼓舞 激励)",
    "meaning": "鼓舞 激励",
    "example": "You can inspire it."
  },
  {
    "word": "instant",
    "phonetic": "[ˈɪnst(ə)nt]",
    "root": "instant (瞬间刹那)",
    "meaning": "瞬间刹那",
    "example": "This is very instant."
  },
  {
    "word": "instead",
    "phonetic": "[ɪnˈsted]",
    "root": "instead (代替顶替)",
    "meaning": "代替顶替",
    "example": "They worked instead."
  },
  {
    "word": "institute",
    "phonetic": "[ˈɪnstɪtjuːt; (US) ˈɪnstətuːt]",
    "root": "institute ((研究)所 院学院)",
    "meaning": "(研究)所, 院学院",
    "example": "I can see the institute."
  },
  {
    "word": "institution",
    "phonetic": "[ɪnstɪˈtjuːʃ(ə)n; (US) ɪnstəˈtuːʃn]",
    "root": "institution ((慈善宗教等性质的)公共)",
    "meaning": "(慈善宗教等性质的)公共机构 学校",
    "example": "Look at the institution."
  },
  {
    "word": "instruct",
    "phonetic": "[ɪnˈstrʌkt]",
    "root": "instruct (通知指示教)",
    "meaning": "通知指示教",
    "example": "You can instruct it."
  },
  {
    "word": "instruction",
    "phonetic": "[ɪnˈstrʌkʃ(ə)n]",
    "root": "instruction (说明 须知 教导)",
    "meaning": "说明,须知;教导",
    "example": "This is the instruction."
  },
  {
    "word": "instrument",
    "phonetic": "[ˈɪnstrʊmənt]",
    "root": "instrument (乐器 工具 器械)",
    "meaning": "乐器;工具,器械",
    "example": "I like the instrument."
  },
  {
    "word": "insurance",
    "phonetic": "[ɪnˈʃʊərəns]",
    "root": "insurance (保险)",
    "meaning": "保险",
    "example": "This is the insurance."
  },
  {
    "word": "insure",
    "phonetic": "[ɪnˈʃʊə(r)]",
    "root": "insure (给……保险)",
    "meaning": "给……保险",
    "example": "You can insure it."
  },
  {
    "word": "intelligence",
    "phonetic": "[ɪnˈtelɪdʒəns]",
    "root": "intelligence (智力 才智 智慧)",
    "meaning": "智力,才智,智慧",
    "example": "I like the intelligence."
  },
  {
    "word": "intend",
    "phonetic": "[ɪnˈtend]",
    "root": "intend (想要打算)",
    "meaning": "想要打算",
    "example": "I intend it."
  },
  {
    "word": "intention",
    "phonetic": "[ɪnˈtenʃ(ə)n]",
    "root": "intention (打算 计划 意图)",
    "meaning": "打算,计划,意图",
    "example": "Look at the intention."
  },
  {
    "word": "interest",
    "phonetic": "[ˈɪntrəst]",
    "root": "interest (兴趣趣味 利息)",
    "meaning": "兴趣趣味;利息",
    "example": "This is the interest."
  },
  {
    "word": "interesting",
    "phonetic": "[ˈɪntrətɪŋ]",
    "root": "interesting (有趣的)",
    "meaning": "有趣的",
    "example": "It is very interesting."
  },
  {
    "word": "international",
    "phonetic": "[ɪntəˈnæʃən(ə)l]",
    "root": "inter-(相互/之间) + national(国家的 全国性的民族的)",
    "meaning": "国际的",
    "example": "It looks international."
  },
  {
    "word": "internet",
    "phonetic": "[ˈɪntənet]",
    "root": "inter-(相互/之间) + net(网)",
    "meaning": "互联网英特网",
    "example": "I can see the internet."
  },
  {
    "word": "interpreter",
    "phonetic": "[ɪnˈtɜːprɪtə(r)]",
    "root": "interpret(解释 说明 口译) + -er(人/物/工具)",
    "meaning": "翻译",
    "example": "This is the interpreter."
  },
  {
    "word": "interrupt",
    "phonetic": "[ɪntəˈrʌpt]",
    "root": "interrupt (打扰打断)",
    "meaning": "打扰打断",
    "example": "Please interrupt it."
  },
  {
    "word": "interval",
    "phonetic": "[ˈɪntəv(ə)l]",
    "root": "interval (间歇间隔)",
    "meaning": "间歇间隔",
    "example": "I can see the interval."
  },
  {
    "word": "interview",
    "phonetic": "[ˈɪntəvjuː]",
    "root": "inter-(相互/之间) + view(看法 见解 风景 景色)",
    "meaning": "& vt.采访,会见,面试",
    "example": "I can see the interview."
  },
  {
    "word": "into",
    "phonetic": "[ˈɪntʊ, ˈɪntə]",
    "root": "into (到…里 向内变成)",
    "meaning": "到…里;向内变成",
    "example": "He walked into the room."
  },
  {
    "word": "introduce",
    "phonetic": "[ɪntrəˈdjuːs; (US) -duːs]",
    "root": "introduce (介绍)",
    "meaning": "介绍",
    "example": "Please introduce it."
  },
  {
    "word": "introduction",
    "phonetic": "[ɪntrəˈdʌkʃ(ə)n]",
    "root": "introduction (引进介绍)",
    "meaning": "引进介绍",
    "example": "This is the introduction."
  },
  {
    "word": "invent",
    "phonetic": "[ɪnˈvent]",
    "root": "invent (发明创造)",
    "meaning": "发明创造",
    "example": "You can invent it."
  },
  {
    "word": "invention",
    "phonetic": "[ɪnˈvenʃ(ə)n]",
    "root": "invention (发明创造)",
    "meaning": "发明创造",
    "example": "This is the invention."
  },
  {
    "word": "inventor",
    "phonetic": "[ɪnˈventə(r)]",
    "root": "invent(发明 创造) + -or(人/物)",
    "meaning": "发明者创造者",
    "example": "I can see the inventor."
  },
  {
    "word": "invitation",
    "phonetic": "[ɪnvɪˈteɪʃ(ə)n]",
    "root": "invitation (邀请请帖)",
    "meaning": "邀请请帖",
    "example": "I can see the invitation."
  },
  {
    "word": "invite",
    "phonetic": "[ɪnˈvaɪt]",
    "root": "invite (邀请招待)",
    "meaning": "邀请招待",
    "example": "We invite it."
  },
  {
    "word": "irish",
    "phonetic": "[ˈaɪərɪʃ]",
    "root": "irish (爱尔兰的爱尔兰人的)",
    "meaning": "爱尔兰的爱尔兰人的",
    "example": "This is very irish."
  },
  {
    "word": "iron",
    "phonetic": "[ˈaɪən; (US) ˈaɪərn]",
    "root": "iron (铁熨斗 vt. 熨烫)",
    "meaning": "铁熨斗 vt. 熨烫",
    "example": "Look at the iron."
  },
  {
    "word": "irrigate",
    "phonetic": "[ˈɪrɪɡeɪt]",
    "root": "irrigate (灌溉)",
    "meaning": "灌溉",
    "example": "Please irrigate it."
  },
  {
    "word": "irrigation",
    "phonetic": "[ɪrɪˈɡeɪʃ(ə)n]",
    "root": "irrigation (灌溉)",
    "meaning": "灌溉",
    "example": "This is the irrigation."
  },
  {
    "word": "island",
    "phonetic": "[ˈaɪlənd]",
    "root": "island (岛)",
    "meaning": "岛",
    "example": "I can see the island."
  },
  {
    "word": "it",
    "phonetic": "[ɪt]",
    "root": "it (它)",
    "meaning": "它",
    "example": "It is a cat."
  },
  {
    "word": "italian",
    "phonetic": "[ɪˈtæljən]",
    "root": "italian (意大利(人)的意大利语的)",
    "meaning": "意大利(人)的意大利语的 n. 意大利人意大利语",
    "example": "It is very italian."
  },
  {
    "word": "its",
    "phonetic": "[ɪts]",
    "root": "its (它的)",
    "meaning": "它的",
    "example": "The cat is licking its paw."
  },
  {
    "word": "itself",
    "phonetic": "[ɪtˈself]",
    "root": "itself (它自己)",
    "meaning": "它自己",
    "example": "I like the itself."
  },
  {
    "word": "jacket",
    "phonetic": "[ˈdʒækɪt]",
    "root": "jacket (短上衣夹克衫)",
    "meaning": "短上衣夹克衫",
    "example": "This is the jacket."
  },
  {
    "word": "jam",
    "phonetic": "[dʒæm]",
    "root": "jam (果酱阻塞)",
    "meaning": "果酱阻塞",
    "example": "This is the jam."
  },
  {
    "word": "january",
    "phonetic": "[ˈdʒænjʊərɪ; (US) ˈdʒænjʊerɪ]",
    "root": "january (1月)",
    "meaning": "1月",
    "example": "This is the january."
  },
  {
    "word": "japanese",
    "phonetic": "[dʒæpəˈniːz]",
    "root": "japanese (日本的日本人的日语的 n)",
    "meaning": "日本的日本人的日语的 n. 日本人日语",
    "example": "This is very japanese."
  },
  {
    "word": "jar",
    "phonetic": "[dʒɑː(r)]",
    "root": "jar (罐子坛子)",
    "meaning": "罐子坛子",
    "example": "I like the jar."
  },
  {
    "word": "jaw",
    "phonetic": "[dʒɔː]",
    "root": "jaw (下巴)",
    "meaning": "下巴",
    "example": "Look at the jaw."
  },
  {
    "word": "jazz",
    "phonetic": "[dʒæz]",
    "root": "jazz (爵士音乐爵士舞曲)",
    "meaning": "爵士音乐爵士舞曲",
    "example": "I like the jazz."
  },
  {
    "word": "jeans",
    "phonetic": "[dʒiːns]",
    "root": "jean(牛仔布) + -s(复数)",
    "meaning": "牛仔裤",
    "example": "I like wearing jeans."
  },
  {
    "word": "jeep",
    "phonetic": "[dʒiːp]",
    "root": "jeep (吉普车)",
    "meaning": "吉普车",
    "example": "The jeep goes over the hill."
  },
  {
    "word": "jet",
    "phonetic": "[dʒet]",
    "root": "jet (喷气式飞机喷射（器）)",
    "meaning": "喷气式飞机喷射（器）",
    "example": "I can see the jet."
  },
  {
    "word": "jewel",
    "phonetic": "[ˈdʒuːəl]",
    "root": "jewel (宝石)",
    "meaning": "宝石",
    "example": "I like the jewel."
  },
  {
    "word": "jewelry",
    "phonetic": "[ˈdʒuːəlrɪ]",
    "root": "jewelry (（总称）珠宝)",
    "meaning": "（总称）珠宝",
    "example": "This is the jewelry."
  },
  {
    "word": "job",
    "phonetic": "[dʒɔb]",
    "root": "job (（一份）工作)",
    "meaning": "（一份）工作",
    "example": "I can see the job."
  },
  {
    "word": "jog",
    "phonetic": "[dʒɔɡ]",
    "root": "jog (慢跑)",
    "meaning": "慢跑",
    "example": "You can jog it."
  },
  {
    "word": "join",
    "phonetic": "[dʒɔɪn]",
    "root": "join (参加 加入 连接 会合)",
    "meaning": "参加,加入;连接;会合",
    "example": "You can join it."
  },
  {
    "word": "joke",
    "phonetic": "[dʒəʊk]",
    "root": "joke (笑话)",
    "meaning": "笑话",
    "example": "I like the joke."
  },
  {
    "word": "journalist",
    "phonetic": "[ˈdʒɜːnəlɪzt]",
    "root": "journal(日报 杂志 日志) + -ist(人（...家/主义者）)",
    "meaning": "记者新闻工作者",
    "example": "I like the journalist."
  },
  {
    "word": "journey",
    "phonetic": "[ˈdʒɜːnɪ]",
    "root": "journey (旅行路程)",
    "meaning": "旅行路程",
    "example": "Look at the journey."
  },
  {
    "word": "joy",
    "phonetic": "[dʒɔɪ]",
    "root": "joy (欢乐高兴乐趣)",
    "meaning": "欢乐高兴乐趣",
    "example": "Look at the joy."
  },
  {
    "word": "judge",
    "phonetic": "[dʒʌdʒ]",
    "root": "词根 jud(判断)",
    "meaning": "裁判审判员法官vt. 判断断定",
    "example": "I like the judge."
  },
  {
    "word": "judgement",
    "phonetic": "['dʒʌdʒmənt]",
    "root": "judge(裁判审判员法官vt. 判) + -ment(名词（行为/结果）)",
    "meaning": "裁判",
    "example": "I can see the judgement."
  },
  {
    "word": "juice",
    "phonetic": "[dʒuːs]",
    "root": "juice (汁液)",
    "meaning": "汁液",
    "example": "Look at the juice."
  },
  {
    "word": "juicy",
    "phonetic": "[dʒuːsɪ]",
    "root": "juicy (多汁的水分多的)",
    "meaning": "多汁的水分多的",
    "example": "It is very juicy."
  },
  {
    "word": "july",
    "phonetic": "[dʒʊˈlaɪ]",
    "root": "july (7月)",
    "meaning": "7月",
    "example": "Look at the july."
  },
  {
    "word": "jump",
    "phonetic": "[dʒʌmp]",
    "root": "jump (跳跃跳变 v. 跳跃惊起)",
    "meaning": "跳跃跳变 v. 跳跃惊起猛扑",
    "example": "This is the jump."
  },
  {
    "word": "june",
    "phonetic": "[dʒuːn]",
    "root": "june (6月)",
    "meaning": "6月",
    "example": "This is the june."
  },
  {
    "word": "jungle",
    "phonetic": "[ˈdʒʌŋɡ(ə)l]",
    "root": "jungle (丛林密林)",
    "meaning": "丛林密林",
    "example": "I can see the jungle."
  },
  {
    "word": "junior",
    "phonetic": "[ˈdʒuːnɪə(r)]",
    "root": "junior (初级的年少的)",
    "meaning": "初级的年少的",
    "example": "This is very junior."
  },
  {
    "word": "junk",
    "phonetic": "[dʒʌŋk]",
    "root": "junk (（口语）废品破烂货)",
    "meaning": "（口语）废品破烂货",
    "example": "Look at the junk."
  },
  {
    "word": "just",
    "phonetic": "[dʒʌst]",
    "root": "just (刚才恰好不过仅 a. 公)",
    "meaning": "刚才恰好不过仅 a. 公正的",
    "example": "I just finished my homework."
  },
  {
    "word": "justice",
    "phonetic": "[ˈdʒʌstɪs]",
    "root": "词根 jus(法律/公正)",
    "meaning": "正义公正司法",
    "example": "I like the justice."
  },
  {
    "word": "kangaroo",
    "phonetic": "[kæŋɡəˈruː]",
    "root": "kangaroo (大袋鼠)",
    "meaning": "大袋鼠",
    "example": "Look at the kangaroo."
  },
  {
    "word": "keeper",
    "phonetic": "[ˈkiːpə(r)]",
    "root": "keep(保持 留住) + -er(人/物/工具)",
    "meaning": "（动物园中的）饲养员看守人",
    "example": "This is the keeper."
  },
  {
    "word": "kettle",
    "phonetic": "[ˈket(ə)l]",
    "root": "kettle ((烧水用的)水壶)",
    "meaning": "(烧水用的)水壶",
    "example": "I like the kettle."
  },
  {
    "word": "key",
    "phonetic": "[kiː]",
    "root": "key (钥匙 答案 键 关键)",
    "meaning": "钥匙;答案;键;关键",
    "example": "I like the key."
  },
  {
    "word": "keyboard",
    "phonetic": "[kiːbɔːd]",
    "root": "key(键) + board(板)",
    "meaning": "键盘",
    "example": "I type on the keyboard."
  },
  {
    "word": "kick",
    "phonetic": "[kɪk]",
    "root": "kick (& n. 踢)",
    "meaning": "& n. 踢",
    "example": "You can kick it."
  },
  {
    "word": "kid",
    "phonetic": "[kɪd]",
    "root": "kid (小孩)",
    "meaning": "小孩",
    "example": "This is the kid."
  },
  {
    "word": "kill",
    "phonetic": "[kɪl]",
    "root": "kill (杀死弄死)",
    "meaning": "杀死弄死",
    "example": "You can kill it."
  },
  {
    "word": "kilo",
    "phonetic": "[ˈkiːləʊ]",
    "root": "kilo (千克千米)",
    "meaning": "千克千米",
    "example": "I can see the kilo."
  },
  {
    "word": "kilogram",
    "phonetic": "[ˈkɪləɡræm]",
    "root": "kilo-(千) + gram(克(重量单位))",
    "meaning": "千克",
    "example": "Look at the kilogram."
  },
  {
    "word": "kilometr",
    "phonetic": "['kiləʊmi:tə(r)]",
    "root": "kilometr (千米（公里）)",
    "meaning": "n. 千米（公里）",
    "example": "I like the kilometr."
  },
  {
    "word": "kind",
    "phonetic": "[kaɪnd]",
    "root": "kind (种 类 a. 善良 友好)",
    "meaning": "种;类 a. 善良,友好的",
    "example": "It is very kind."
  },
  {
    "word": "kindergarten",
    "phonetic": "[kɪndəˈɡɑːt(ə)n]",
    "root": "kindergarten (幼儿园)",
    "meaning": "幼儿园",
    "example": "This is the kindergarten."
  },
  {
    "word": "kind-hearted",
    "phonetic": "[kaɪnd- 'hɑ:tid]",
    "root": "kind + hearted",
    "meaning": "好心的",
    "example": "It is very kind-hearted."
  },
  {
    "word": "kindness",
    "phonetic": "[ˈkaɪndnɪs]",
    "root": "kind(善良的) + -ness(名词（性质/状态）)",
    "meaning": "仁慈善良",
    "example": "I like the kindness."
  },
  {
    "word": "king",
    "phonetic": "[kɪŋ]",
    "root": "king (国王)",
    "meaning": "国王",
    "example": "I like the king."
  },
  {
    "word": "kingdom",
    "phonetic": "[ˈkɪŋdəm]",
    "root": "king(国王) + -dom(领域/状态)",
    "meaning": "王国",
    "example": "I like the kingdom."
  },
  {
    "word": "kiss",
    "phonetic": "[kɪs]",
    "root": "kiss (& vt. 吻亲吻)",
    "meaning": "& vt. 吻亲吻",
    "example": "This is the kiss."
  },
  {
    "word": "kitchen",
    "phonetic": "[ˈkɪtʃɪn]",
    "root": "kitchen (厨房)",
    "meaning": "厨房",
    "example": "My mother cooks in the kitchen."
  },
  {
    "word": "kite",
    "phonetic": "[kaɪt]",
    "root": "kite (风筝)",
    "meaning": "风筝",
    "example": "I fly a kite in spring."
  },
  {
    "word": "knee",
    "phonetic": "[niː]",
    "root": "knee (膝盖)",
    "meaning": "膝盖",
    "example": "I like the knee."
  },
  {
    "word": "knock",
    "phonetic": "[nɔk]",
    "root": "knock (& v. 敲打击 )",
    "meaning": "& v. 敲打击 ",
    "example": "Look at the knock."
  },
  {
    "word": "knowledge",
    "phonetic": "[ˈnɔlɪdʒ]",
    "root": "knowledge (知识学问)",
    "meaning": "知识学问",
    "example": "This is the knowledge."
  },
  {
    "word": "lack",
    "phonetic": "[læk]",
    "root": "lack (& vt. 缺乏缺少)",
    "meaning": "& vt. 缺乏缺少",
    "example": "I can see the lack."
  },
  {
    "word": "ladder",
    "phonetic": "[ˈlædə(r)]",
    "root": "ladder (梯子)",
    "meaning": "n. 梯子",
    "example": "This is the ladder."
  },
  {
    "word": "lady",
    "phonetic": "[ˈleɪdɪ]",
    "root": "lady (女士夫人)",
    "meaning": "女士夫人",
    "example": "This is the lady."
  },
  {
    "word": "lake",
    "phonetic": "[leɪk]",
    "root": "lake (湖)",
    "meaning": "湖",
    "example": "I like the lake."
  },
  {
    "word": "lamb",
    "phonetic": "[læm]",
    "root": "lamb (羔羊)",
    "meaning": "羔羊",
    "example": "This is the lamb."
  },
  {
    "word": "lame",
    "phonetic": "[leɪm]",
    "root": "lame (跛的瘸的残废的)",
    "meaning": "跛的瘸的残废的",
    "example": "This is very lame."
  },
  {
    "word": "lamp",
    "phonetic": "[læmp]",
    "root": "lamp (灯油灯光源)",
    "meaning": "灯油灯光源",
    "example": "Look at the lamp."
  },
  {
    "word": "land",
    "phonetic": "[lænd]",
    "root": "land (陆地 土地v.登岸(陆))",
    "meaning": "陆地,土地v.登岸(陆)降落",
    "example": "I like the land."
  },
  {
    "word": "language",
    "phonetic": "[ˈlæŋɡwɪdʒ]",
    "root": "language (语言)",
    "meaning": "语言",
    "example": "Look at the language."
  },
  {
    "word": "lantern",
    "phonetic": "[ˈlæntən]",
    "root": "lantern (灯笼提灯)",
    "meaning": "灯笼提灯",
    "example": "This is the lantern."
  },
  {
    "word": "lap",
    "phonetic": "[læp]",
    "root": "lap ((人坐时)膝部.(跑道的)",
    "meaning": "(人坐时)膝部.(跑道的)一圈",
    "example": "I like the lap."
  },
  {
    "word": "large",
    "phonetic": "[lɑːdʒ]",
    "root": "large (大的巨大的)",
    "meaning": "大的巨大的",
    "example": "It is large."
  },
  {
    "word": "laser",
    "phonetic": "[ˈleɪzə(r)]",
    "root": "laser (激光)",
    "meaning": "激光",
    "example": "I like the laser."
  },
  {
    "word": "last",
    "phonetic": "[lɑːst; (US) læst]",
    "root": "last (最近刚过去 最后的ad.)",
    "meaning": "最近刚过去;最后的ad.最近刚过去;最后地 n.最后v.持续",
    "example": "It looks last."
  },
  {
    "word": "late",
    "phonetic": "[leɪt]",
    "root": "late (晚的 迟的ad.晚地 迟)",
    "meaning": "晚的,迟的ad.晚地,迟地",
    "example": "Don't be late."
  },
  {
    "word": "lately",
    "phonetic": "[ˈleɪtlɪ]",
    "root": "late(& adv 迟的(地) ) + -ly(副词（...地）)",
    "meaning": "最近不久前",
    "example": "He ran lately."
  },
  {
    "word": "later",
    "phonetic": "[ˈleɪtə(r)]",
    "root": "later (晚些的迟些的)",
    "meaning": "晚些的迟些的",
    "example": "He did it later."
  },
  {
    "word": "latest",
    "phonetic": "[ˈleɪtɪst]",
    "root": "latest (最近最新的最晚的)",
    "meaning": "最近最新的最晚的",
    "example": "It is latest."
  },
  {
    "word": "latter",
    "phonetic": "[ˈlætə(r)]",
    "root": "latter (（两者之中的）后者)",
    "meaning": "（两者之中的）后者",
    "example": "This is the latter."
  },
  {
    "word": "laugh",
    "phonetic": "[lɑːf]",
    "root": "laugh (& v. 笑大笑嘲笑)",
    "meaning": "& v. 笑大笑嘲笑",
    "example": "We all laughed."
  },
  {
    "word": "laughter",
    "phonetic": "[ˈlɑːftə(r); (US) ˈlæftər]",
    "root": "laughter (笑 笑声)",
    "meaning": "笑 笑声",
    "example": "Look at the laughter."
  },
  {
    "word": "laundry",
    "phonetic": "[ˈlɔːndrɪ]",
    "root": "laundry (洗衣店 要洗的衣服)",
    "meaning": "洗衣店;要洗的衣服",
    "example": "I can see the laundry."
  },
  {
    "word": "lavatory",
    "phonetic": "[ˈlævətrɪ; (US) ˈlævətɔːrɪ]",
    "root": "lavatory (便所厕所)",
    "meaning": "便所厕所",
    "example": "This is the lavatory."
  },
  {
    "word": "law",
    "phonetic": "[lɔː]",
    "root": "law (法律法令定律)",
    "meaning": "法律法令定律",
    "example": "This is the law."
  },
  {
    "word": "lawyer",
    "phonetic": "[ˈlɔːjə(r), ˈlɔɪə(r)]",
    "root": "lawyer (律师)",
    "meaning": "律师",
    "example": "Look at the lawyer."
  },
  {
    "word": "lazy",
    "phonetic": "[ˈleɪzɪ]",
    "root": "lazy (懒惰的)",
    "meaning": "懒惰的",
    "example": "It is very lazy."
  },
  {
    "word": "leader",
    "phonetic": "[ˈliːdə(r)]",
    "root": "lead(为 …带路 领导) + -er(人/物/工具)",
    "meaning": "领袖领导人",
    "example": "I can see the leader."
  },
  {
    "word": "leading",
    "phonetic": "[ˈliːdɪŋ]",
    "root": "leading (最主要的第一位的)",
    "meaning": "最主要的第一位的",
    "example": "It looks leading."
  },
  {
    "word": "league",
    "phonetic": "[liːɡ]",
    "root": "league (联盟社团)",
    "meaning": "联盟社团",
    "example": "I like the league."
  },
  {
    "word": "leak",
    "phonetic": "[liːk]",
    "root": "leak (漏 渗)",
    "meaning": "漏 渗",
    "example": "Please leak it."
  },
  {
    "word": "learned",
    "phonetic": "[ˈlɜːnɪd]",
    "root": "learned (有才华的博学的)",
    "meaning": "有才华的博学的",
    "example": "It is learned."
  },
  {
    "word": "least",
    "phonetic": "[liːst]",
    "root": "least (最少最少量)",
    "meaning": "最少最少量",
    "example": "This is the least I can do."
  },
  {
    "word": "leather",
    "phonetic": "[ˈleðə(r)]",
    "root": "leather (皮革)",
    "meaning": "皮革",
    "example": "I can see the leather."
  },
  {
    "word": "lecture",
    "phonetic": "[ˈlektʃə(r)]",
    "root": "词根 lect(选/读)",
    "meaning": "讲课演讲",
    "example": "This is the lecture."
  },
  {
    "word": "left",
    "phonetic": "[left]",
    "root": "left (左边的 ad.向左 n.)",
    "meaning": "左边的 ad.向左 n.左,左边",
    "example": "It is left."
  },
  {
    "word": "left-handed",
    "phonetic": "[left- ' hændid]",
    "root": "left + handed",
    "meaning": "惯用左手的",
    "example": "It is very left-handed."
  },
  {
    "word": "leftover",
    "phonetic": "['leftˌəuvə]",
    "root": "leftover (剩余 剩下的n.剩饭菜)",
    "meaning": "剩余,剩下的n.剩饭菜",
    "example": "It is leftover."
  },
  {
    "word": "left-wing",
    "phonetic": "[left-wɪŋ]",
    "root": "left + wing",
    "meaning": "左翼的",
    "example": "I can see the left-wing."
  },
  {
    "word": "leg",
    "phonetic": "[leɡ]",
    "root": "leg (腿腿脚支柱)",
    "meaning": "腿腿脚支柱",
    "example": "This is the leg."
  },
  {
    "word": "legal",
    "phonetic": "[ˈliːɡ(ə)l]",
    "root": "leg(腿) + -al(...的)",
    "meaning": "与法律有关的法律的",
    "example": "This is very legal."
  },
  {
    "word": "lemon",
    "phonetic": "[ˈlemən]",
    "root": "lemon (柠檬 a. 柠檬色(味))",
    "meaning": "柠檬 a. 柠檬色(味)的",
    "example": "I like the lemon."
  },
  {
    "word": "lemonade",
    "phonetic": "[leməˈneɪd]",
    "root": "lemonade (柠檬水)",
    "meaning": "柠檬水",
    "example": "I like the lemonade."
  },
  {
    "word": "length",
    "phonetic": "[leŋθ]",
    "root": "length (长长度段节)",
    "meaning": "长长度段节",
    "example": "This is the length."
  },
  {
    "word": "lesson",
    "phonetic": "[ˈles(ə)n]",
    "root": "lesson (课功课教训)",
    "meaning": "课功课教训",
    "example": "Look at the lesson."
  },
  {
    "word": "letter",
    "phonetic": "[ˈletə(r)]",
    "root": "letter (信字母)",
    "meaning": "信字母",
    "example": "This is the letter."
  },
  {
    "word": "letter-box",
    "phonetic": "[ˈletə(r)- bɔks]",
    "root": "letter + box",
    "meaning": "信箱",
    "example": "Look at the letter-box."
  },
  {
    "word": "level",
    "phonetic": "[ˈlev(ə)l]",
    "root": "level (水平线水平)",
    "meaning": "水平线水平",
    "example": "Look at the level."
  },
  {
    "word": "liberty",
    "phonetic": "[ˈlɪbətɪ]",
    "root": "liberty (自由)",
    "meaning": "自由",
    "example": "I like the liberty."
  },
  {
    "word": "liberate",
    "phonetic": "[ˈlɪbəreɪt]",
    "root": "liberate (解放使获自由)",
    "meaning": "解放使获自由",
    "example": "I liberate it."
  },
  {
    "word": "liberation",
    "phonetic": "[lɪbəˈreɪʃ(ə)n]",
    "root": "liberation (解放)",
    "meaning": "解放",
    "example": "I like the liberation."
  },
  {
    "word": "librarian",
    "phonetic": "[laɪˈbreərɪən]",
    "root": "librarian (图书管理员（西方的）图书)",
    "meaning": "图书管理员（西方的）图书馆馆长",
    "example": "Look at the librarian."
  },
  {
    "word": "library",
    "phonetic": "[ˈlaɪbrərɪ; (US) ˈlaɪbrerɪ]",
    "root": "library (图书馆图书室)",
    "meaning": "图书馆图书室",
    "example": "I like the library."
  },
  {
    "word": "license",
    "phonetic": "[ˈlaɪsəns]",
    "root": "license (执照许可证)",
    "meaning": "执照许可证",
    "example": "I can see the license."
  },
  {
    "word": "lid",
    "phonetic": "[lɪd]",
    "root": "lid (盖子)",
    "meaning": "盖子",
    "example": "I like the lid."
  },
  {
    "word": "lifetime",
    "phonetic": "[ˈlaɪftaɪm]",
    "root": "lifetime (一生终生)",
    "meaning": "一生终生",
    "example": "I can see the lifetime."
  },
  {
    "word": "lift",
    "phonetic": "[lɪft]",
    "root": "lift (举起抬起（云烟等）消散 )",
    "meaning": "举起抬起（云烟等）消散 n. （英）电梯",
    "example": "Please lift it."
  },
  {
    "word": "light",
    "phonetic": "[laɪt]",
    "root": "light (光光亮灯灯光 vt. 点)",
    "meaning": "光光亮灯灯光 vt. 点（火）点燃 a. 明亮的轻的浅色的",
    "example": "It looks light."
  },
  {
    "word": "lightning",
    "phonetic": "[ˈlaɪtnɪŋ]",
    "root": "lightning (闪电)",
    "meaning": "闪电",
    "example": "This is the lightning."
  },
  {
    "word": "like",
    "phonetic": "[laɪk]",
    "root": "like (像跟…一样 vt. 喜欢)",
    "meaning": "像跟…一样 vt. 喜欢喜爱",
    "example": "I like music."
  },
  {
    "word": "likely",
    "phonetic": "[ˈlaɪklɪ]",
    "root": "like(喜欢) + -ly(副词（...地）)",
    "meaning": "很可能的",
    "example": "It is very likely."
  },
  {
    "word": "limit",
    "phonetic": "[ˈlɪmɪt]",
    "root": "limit (限制减少)",
    "meaning": "限制减少",
    "example": "Please limit it."
  },
  {
    "word": "line",
    "phonetic": "[laɪn]",
    "root": "line (绳索线排行线路 v. 画)",
    "meaning": "绳索线排行线路 v. 画线于（使）成行",
    "example": "Look at the line."
  },
  {
    "word": "link",
    "phonetic": "[lɪŋk]",
    "root": "link (连接 联系)",
    "meaning": "连接 联系",
    "example": "You can link it."
  },
  {
    "word": "lion",
    "phonetic": "[ˈlaɪən]",
    "root": "lion (狮子)",
    "meaning": "狮子",
    "example": "Look at the lion."
  },
  {
    "word": "lip",
    "phonetic": "[lɪp]",
    "root": "lip (嘴唇)",
    "meaning": "嘴唇",
    "example": "I like the lip."
  },
  {
    "word": "liquid",
    "phonetic": "[ˈlɪkwɪd]",
    "root": "liquid (& a. 液体液体的)",
    "meaning": "& a. 液体液体的",
    "example": "Look at the liquid."
  },
  {
    "word": "list",
    "phonetic": "[lɪst]",
    "root": "list (一览表清单)",
    "meaning": "一览表清单",
    "example": "This is the list."
  },
  {
    "word": "listen",
    "phonetic": "[ˈlɪs(ə)n]",
    "root": "list(清单 一览表 名单 目录) + -en(使成为/...的)",
    "meaning": "听,仔细听",
    "example": "Listen to the teacher."
  },
  {
    "word": "literature",
    "phonetic": "[ˈlɪtərətʃə(r); (US) ˈlɪtrətʃʊər]",
    "root": "literature (文学)",
    "meaning": "文学",
    "example": "I can see the literature."
  },
  {
    "word": "literary",
    "phonetic": "[ˈlɪtərərɪ; (US) ˈlɪtərerɪ]",
    "root": "liter(公升) + -ary(...的/场所)",
    "meaning": "文学的",
    "example": "It is very literary."
  },
  {
    "word": "litter",
    "phonetic": "[ˈlɪtə(r)]",
    "root": "litter (乱丢杂物)",
    "meaning": "乱丢杂物",
    "example": "You can litter it."
  },
  {
    "word": "live",
    "phonetic": "[lɪv]",
    "root": "live (生活 居住 活着 a. )",
    "meaning": "生活;居住;活着 a. 活的,活着的;实况,现场（直播）的",
    "example": "I live in Beijing."
  },
  {
    "word": "lively",
    "phonetic": "[ˈlaɪvlɪ]",
    "root": "live(居住) + -ly(副词（...地）)",
    "meaning": "活泼的;充满生气的",
    "example": "This is very lively."
  },
  {
    "word": "living",
    "phonetic": "[ˈlɪvɪŋ]",
    "root": "living (活着的 n. 生计)",
    "meaning": "活着的 n. 生计",
    "example": "This is very living."
  },
  {
    "word": "load",
    "phonetic": "[ləʊd]",
    "root": "load (担子货物)",
    "meaning": "担子货物",
    "example": "This is the load."
  },
  {
    "word": "loaf",
    "phonetic": "[ləʊf]",
    "root": "loaf (一个面包)",
    "meaning": "一个面包",
    "example": "Look at the loaf."
  },
  {
    "word": "local",
    "phonetic": "[ˈləʊk(ə)l]",
    "root": "词根 loc(地方)",
    "meaning": "当地的地方的",
    "example": "It is local."
  },
  {
    "word": "lock",
    "phonetic": "[lɔk]",
    "root": "lock (锁 vt. 锁锁上)",
    "meaning": "锁 vt. 锁锁上",
    "example": "I like the lock."
  },
  {
    "word": "locust",
    "phonetic": "[ˈləʊkəst]",
    "root": "词根 loc(地方)",
    "meaning": "蝗虫",
    "example": "This is the locust."
  },
  {
    "word": "london",
    "phonetic": "[ˈlʌnd(ə)n]",
    "root": "london (伦敦)",
    "meaning": "伦敦",
    "example": "Look at the london."
  },
  {
    "word": "lonely",
    "phonetic": "[ˈləʊnlɪ]",
    "root": "lonely (孤独的寂寞的)",
    "meaning": "孤独的寂寞的",
    "example": "It is lonely."
  },
  {
    "word": "long",
    "phonetic": "[lɔŋ; (US) lɔːŋ]",
    "root": "long (长的远 ad. 长久)",
    "meaning": "长的远 ad. 长久",
    "example": "It is very long."
  },
  {
    "word": "look",
    "phonetic": "[lʊk]",
    "root": "look (看瞧 v. 看观看 v.)",
    "meaning": "看瞧 v. 看观看 v. link 看起来",
    "example": "Look at the picture."
  },
  {
    "word": "loose",
    "phonetic": "[luːs]",
    "root": "loose (松散的 宽松的)",
    "meaning": "松散的 宽松的",
    "example": "It looks loose."
  },
  {
    "word": "lorry",
    "phonetic": "[ˈlɔrɪ; (US) ˈlɔːrɪ]",
    "root": "lorry (（英）运货汽车卡车)",
    "meaning": "（英）运货汽车卡车",
    "example": "This is the lorry."
  },
  {
    "word": "loss",
    "phonetic": "[lɔs; (US) lɔːs]",
    "root": "loss (丧失损耗)",
    "meaning": "丧失损耗",
    "example": "I like the loss."
  },
  {
    "word": "lot",
    "phonetic": "[lɔt]",
    "root": "lot (许多好些)",
    "meaning": "许多好些",
    "example": "I can see the lot."
  },
  {
    "word": "loud",
    "phonetic": "[laʊd]",
    "root": "loud (大声的)",
    "meaning": "大声的",
    "example": "It looks loud."
  },
  {
    "word": "loudly",
    "phonetic": "[laʊdlɪ]",
    "root": "loud(大声的 响亮的) + -ly(副词（...地）)",
    "meaning": "大声地",
    "example": "He ran loudly."
  },
  {
    "word": "loudspeaker",
    "phonetic": "[laʊdˈspiːkə(r)]",
    "root": "loudspeaker (扬声器喇叭)",
    "meaning": "扬声器喇叭",
    "example": "I can see the loudspeaker."
  },
  {
    "word": "lounge",
    "phonetic": "[laʊndʒ]",
    "root": "lounge (休息厅休息室)",
    "meaning": "休息厅休息室",
    "example": "This is the lounge."
  },
  {
    "word": "love",
    "phonetic": "[lʌv]",
    "root": "love (& vt. 爱热爱 很喜)",
    "meaning": "& vt. 爱热爱;很喜欢",
    "example": "I love my family."
  },
  {
    "word": "lovely",
    "phonetic": "[ˈlʌvlɪ]",
    "root": "love(爱 喜爱) + -ly(副词（...地）)",
    "meaning": "美好的可爱的",
    "example": "It is lovely."
  },
  {
    "word": "low",
    "phonetic": "[ləʊ]",
    "root": "low (& ad. 低矮)",
    "meaning": "& ad. 低矮",
    "example": "It is very low."
  },
  {
    "word": "luck",
    "phonetic": "[lʌk]",
    "root": "luck (运气好运)",
    "meaning": "运气好运",
    "example": "I can see the luck."
  },
  {
    "word": "lucky",
    "phonetic": "[ˈlʌkɪ]",
    "root": "词根 luc(光)",
    "meaning": "运气好侥幸",
    "example": "It is very lucky."
  },
  {
    "word": "luggage",
    "phonetic": "[ˈlʌɡɪdʒ]",
    "root": "luggage ((总称)行李)",
    "meaning": "(总称)行李",
    "example": "This is the luggage."
  },
  {
    "word": "lunch",
    "phonetic": "[lʌntʃ]",
    "root": "lunch (午餐午饭)",
    "meaning": "午餐午饭",
    "example": "This is the lunch."
  },
  {
    "word": "lung",
    "phonetic": "[lʌŋ]",
    "root": "lung (肺肺脏)",
    "meaning": "肺肺脏",
    "example": "This is the lung."
  },
  {
    "word": "machine",
    "phonetic": "[məˈʃiːn]",
    "root": "machine (机器)",
    "meaning": "机器",
    "example": "I like the machine."
  },
  {
    "word": "magazine",
    "phonetic": "[mæɡəˈziːn]",
    "root": "magazine (杂志)",
    "meaning": "杂志",
    "example": "She reads a magazine."
  },
  {
    "word": "magic",
    "phonetic": "[ˈmædʒɪk]",
    "root": "magic (有魔力的)",
    "meaning": "有魔力的",
    "example": "This is very magic."
  },
  {
    "word": "maid",
    "phonetic": "[meɪd]",
    "root": "maid (女仆侍女)",
    "meaning": "女仆侍女",
    "example": "I like the maid."
  },
  {
    "word": "mail",
    "phonetic": "[meɪl]",
    "root": "mail (邮政 邮递 v. (美))",
    "meaning": "邮政,邮递 v. (美)邮寄",
    "example": "I like the mail."
  },
  {
    "word": "mailbox",
    "phonetic": "['meɪlbɒks]",
    "root": "mailbox (邮筒邮箱)",
    "meaning": "邮筒邮箱",
    "example": "Look at the mailbox."
  },
  {
    "word": "main",
    "phonetic": "[meɪn]",
    "root": "main (主要的)",
    "meaning": "主要的",
    "example": "This is very main."
  },
  {
    "word": "mainland",
    "phonetic": "[ˈmeɪnlənd]",
    "root": "mainland (大陆)",
    "meaning": "大陆",
    "example": "Look at the mainland."
  },
  {
    "word": "major",
    "phonetic": "[ˈmeɪdʒə(r)]",
    "root": "major (较大的主要的)",
    "meaning": "较大的主要的",
    "example": "This is very major."
  },
  {
    "word": "majority",
    "phonetic": "[məˈdʒɔrɪtɪ]",
    "root": "major(较大的主要的) + -ity(名词（性质/状态）)",
    "meaning": "大多数 ",
    "example": "I can see the majority."
  },
  {
    "word": "male",
    "phonetic": "[meɪl]",
    "root": "male (男（性）的雄的)",
    "meaning": "男（性）的雄的",
    "example": "This is very male."
  },
  {
    "word": "manage",
    "phonetic": "[ˈmænɪdʒ]",
    "root": "man(男人) + -age(名词（行为/状态）)",
    "meaning": "管理设法对付",
    "example": "We manage it."
  },
  {
    "word": "manager",
    "phonetic": "[ˈmænɪdʒə(r)]",
    "root": "manager (经理)",
    "meaning": "经理",
    "example": "I can see the manager."
  },
  {
    "word": "mankind",
    "phonetic": "[mænˈkaɪnd]",
    "root": "mankind (人类 （总称）人)",
    "meaning": "人类;（总称）人",
    "example": "This is the mankind."
  },
  {
    "word": "man-made",
    "phonetic": "[mæn- meɪd]",
    "root": "man + made",
    "meaning": "人造的人工的",
    "example": "It is very man-made."
  },
  {
    "word": "manner",
    "phonetic": "[ˈmænə(r)]",
    "root": "manner (方式态度举止)",
    "meaning": "方式态度举止",
    "example": "I can see the manner."
  },
  {
    "word": "map",
    "phonetic": "[mæp]",
    "root": "map (地图)",
    "meaning": "地图",
    "example": "The map is on the wall."
  },
  {
    "word": "maple",
    "phonetic": "[ˈmeɪp(ə)l]",
    "root": "maple (枫树)",
    "meaning": "枫树",
    "example": "I can see the maple."
  },
  {
    "word": "marathon",
    "phonetic": "[ˈmærəθ(ə)n]",
    "root": "marathon (马拉松)",
    "meaning": "马拉松",
    "example": "This is the marathon."
  },
  {
    "word": "marble",
    "phonetic": "[ˈmɑːb(ə)l]",
    "root": "marble (大理石玻璃弹子)",
    "meaning": "大理石玻璃弹子",
    "example": "I can see the marble."
  },
  {
    "word": "march",
    "phonetic": "[mɑːtʃ]",
    "root": "march (游行行进)",
    "meaning": "游行行进",
    "example": "I like the march."
  },
  {
    "word": "mark",
    "phonetic": "[mɑːk]",
    "root": "mark (标记 vt.标明 作记号)",
    "meaning": "标记 vt.标明,作记号于",
    "example": "I can see the mark."
  },
  {
    "word": "market",
    "phonetic": "[ˈmɑːkɪt]",
    "root": "market (市场集市)",
    "meaning": "市场集市",
    "example": "Look at the market."
  },
  {
    "word": "marriage",
    "phonetic": "[ˈmærɪdʒ]",
    "root": "marriage (结婚婚姻)",
    "meaning": "结婚婚姻",
    "example": "This is the marriage."
  },
  {
    "word": "married",
    "phonetic": "[ˈmærɪd]",
    "root": "married (已婚的)",
    "meaning": "已婚的",
    "example": "It is very married."
  },
  {
    "word": "marry",
    "phonetic": "[ˈmærɪ]",
    "root": "marry (（使）成婚结婚)",
    "meaning": "（使）成婚结婚",
    "example": "We marry it."
  },
  {
    "word": "mask",
    "phonetic": "[mɑːsk; (US) mæsk]",
    "root": "mask (口罩面罩(具)遮盖物 v)",
    "meaning": "口罩面罩(具)遮盖物 v. 戴面具掩饰伪装",
    "example": "Look at the mask."
  },
  {
    "word": "mass",
    "phonetic": "[mæs]",
    "root": "mass (众多 大量 （复）群众)",
    "meaning": "众多;大量;（复）群众",
    "example": "Look at the mass."
  },
  {
    "word": "master",
    "phonetic": "[ˈmɑːstə(r); (US) ˈmæstər]",
    "root": "master (精通掌握)",
    "meaning": "精通掌握",
    "example": "You can master it."
  },
  {
    "word": "mat",
    "phonetic": "[mæt]",
    "root": "mat (垫子)",
    "meaning": "垫子",
    "example": "Look at the mat."
  },
  {
    "word": "match",
    "phonetic": "[mætʃ]",
    "root": "match (使相配使成对 n. 比赛)",
    "meaning": "使相配使成对 n. 比赛竞赛 n. 火柴",
    "example": "We match it."
  },
  {
    "word": "material",
    "phonetic": "[məˈtɪərɪəl]",
    "root": "material (材料原料)",
    "meaning": "材料原料",
    "example": "I like the material."
  },
  {
    "word": "matter",
    "phonetic": "[ˈmætə(r)]",
    "root": "matter (要紧事要紧 事情问题 v)",
    "meaning": "要紧事要紧, 事情问题 vi. 要紧有重大关系",
    "example": "It doesn't matter."
  },
  {
    "word": "mature",
    "phonetic": "[məˈtjʊə(r); (US) məˈtʊər]",
    "root": "mat(垫子) + -ure(名词)",
    "meaning": "成熟的",
    "example": "It is very mature."
  },
  {
    "word": "maximum",
    "phonetic": "[ˈmæksɪməm]",
    "root": "maximum (& n. 最大量(的) )",
    "meaning": "& n. 最大量(的) 最大限度(的)",
    "example": "It is very maximum."
  },
  {
    "word": "may modal",
    "phonetic": "[meɪ ˈməʊd(ə)l]",
    "root": "may modal (可以 也许 可能)",
    "meaning": "可以;也许,可能",
    "example": "You can may modal it."
  },
  {
    "word": "may",
    "phonetic": "[meɪ]",
    "root": "may (5月)",
    "meaning": "5月",
    "example": "You may go now."
  },
  {
    "word": "maybe",
    "phonetic": "[ˈmeɪbiː]",
    "root": "maybe (可能大概也许)",
    "meaning": "可能大概也许",
    "example": "He did it maybe."
  },
  {
    "word": "me",
    "phonetic": "[miː, mɪ]",
    "root": "me (我（宾格）)",
    "meaning": "我（宾格）",
    "example": "Please help me."
  },
  {
    "word": "meal",
    "phonetic": "[miːl]",
    "root": "meal (一餐（饭） )",
    "meaning": "一餐（饭） ",
    "example": "I like the meal."
  },
  {
    "word": "meaning",
    "phonetic": "[ˈmiːnɪŋ]",
    "root": "meaning (意思含意)",
    "meaning": "意思含意",
    "example": "I can see the meaning."
  },
  {
    "word": "means",
    "phonetic": "[miːnz]",
    "root": "means (方法手段财产)",
    "meaning": "方法手段财产",
    "example": "This is the means."
  },
  {
    "word": "meanwhile",
    "phonetic": "[ˈmiːnwaɪl; (US) ˈmɪnhwaɪl]",
    "root": "meanwhile (同时)",
    "meaning": "同时",
    "example": "He did it meanwhile."
  },
  {
    "word": "measure",
    "phonetic": "[ˈmeʒə(r)]",
    "root": "measure (量)",
    "meaning": "量",
    "example": "You can measure it."
  },
  {
    "word": "meat",
    "phonetic": "[miːt]",
    "root": "meat (（猪牛羊等的）肉)",
    "meaning": "（猪牛羊等的）肉",
    "example": "I like the meat."
  },
  {
    "word": "medal",
    "phonetic": "[ˈmed(ə)l]",
    "root": "词根 med(中间)",
    "meaning": "奖牌",
    "example": "I like the medal."
  },
  {
    "word": "media",
    "phonetic": "[ˈmiːdɪə]",
    "root": "词根 med(中间)",
    "meaning": "大众传播媒介",
    "example": "Look at the media."
  },
  {
    "word": "medical",
    "phonetic": "[ˈmedɪk(ə)l]",
    "root": "词根 med(中间)",
    "meaning": "医学的医疗的",
    "example": "This is very medical."
  },
  {
    "word": "medicine",
    "phonetic": "[ˈmeds(ə)n; (US) ˈmedɪsn]",
    "root": "medic(医疗) + -ine(名词后缀)",
    "meaning": "药",
    "example": "Take your medicine on time."
  },
  {
    "word": "medium",
    "phonetic": "[ˈmiːdɪəm]",
    "root": "词根 med(中间)",
    "meaning": "媒体,中间的,中等的",
    "example": "I can see the medium."
  },
  {
    "word": "meeting",
    "phonetic": "[ˈmiːtɪŋ]",
    "root": "meeting (会 集会 会见 汇合点)",
    "meaning": "会,集会,会见,汇合点",
    "example": "I like the meeting."
  },
  {
    "word": "melon",
    "phonetic": "[ˈmelən]",
    "root": "melon (（甜）瓜瓜状物)",
    "meaning": "（甜）瓜瓜状物",
    "example": "I like the melon."
  },
  {
    "word": "member",
    "phonetic": "[ˈmembə(r)]",
    "root": "member (成员会员)",
    "meaning": "成员会员",
    "example": "This is the member."
  },
  {
    "word": "memorial",
    "phonetic": "[mɪˈmɔːrɪəl]",
    "root": "词根 memor(记忆)",
    "meaning": "纪念馆",
    "example": "Look at the memorial."
  },
  {
    "word": "memory",
    "phonetic": "[ˈmemərɪ]",
    "root": "memory (回忆记忆)",
    "meaning": "回忆记忆",
    "example": "I can see the memory."
  },
  {
    "word": "memorize",
    "phonetic": "[ˈmeməraɪz]",
    "root": "词根 memor(记忆)",
    "meaning": "记忆",
    "example": "I memorize it."
  },
  {
    "word": "mend",
    "phonetic": "[mend]",
    "root": "mend (修理修补)",
    "meaning": "修理修补",
    "example": "You can mend it."
  },
  {
    "word": "mental",
    "phonetic": "[ˈment(ə)l]",
    "root": "mental (精神的脑力的)",
    "meaning": "精神的脑力的",
    "example": "This is very mental."
  },
  {
    "word": "mentally",
    "phonetic": "[ˈmentəlɪ]",
    "root": "mental(精神的脑力的) + -ly(副词（...地）)",
    "meaning": "精神上智力上",
    "example": "They worked mentally."
  },
  {
    "word": "mention",
    "phonetic": "[ˈmenʃ(ə)n]",
    "root": "men(man的缩写形式) + -tion(名词后缀（行为/状态）)",
    "meaning": "提及记载 vt. 提到说起提名表扬",
    "example": "This is the mention."
  },
  {
    "word": "menu",
    "phonetic": "[ˈmenʃ(ə)n]",
    "root": "menu (菜单)",
    "meaning": "菜单",
    "example": "Let me look at the menu."
  },
  {
    "word": "merchant",
    "phonetic": "[ˈmɜːtʃənt]",
    "root": "merchant (商业的商人的 n. 商人)",
    "meaning": "商业的商人的 n. 商人生意人",
    "example": "It is very merchant."
  },
  {
    "word": "merciful",
    "phonetic": "[ˈmɜːsɪfʊl]",
    "root": "merciful (仁慈的宽大的)",
    "meaning": "仁慈的宽大的",
    "example": "This is very merciful."
  },
  {
    "word": "mercy",
    "phonetic": "[ˈmɜːsɪ]",
    "root": "mercy (怜悯)",
    "meaning": "怜悯",
    "example": "Look at the mercy."
  },
  {
    "word": "merely",
    "phonetic": "[ˈmɪəlɪ]",
    "root": "mere(仅仅的 纯粹的) + -ly(副词（...地）)",
    "meaning": "仅仅只不过",
    "example": "He did it merely."
  },
  {
    "word": "merry",
    "phonetic": "[ˈmerɪ]",
    "root": "merry (高兴的愉快的)",
    "meaning": "高兴的愉快的",
    "example": "This is very merry."
  },
  {
    "word": "mess",
    "phonetic": "[mes]",
    "root": "mess (凌乱)",
    "meaning": "凌乱",
    "example": "Look at the mess."
  },
  {
    "word": "message",
    "phonetic": "[ˈmesɪdʒ]",
    "root": "mess(凌乱) + -age(名词（行为/状态）)",
    "meaning": "消息音信",
    "example": "I like the message."
  },
  {
    "word": "messy",
    "phonetic": "[ˈmesɪ]",
    "root": "messy (乱七八糟的)",
    "meaning": "乱七八糟的",
    "example": "This is very messy."
  },
  {
    "word": "metal",
    "phonetic": "[ˈmet(ə)l]",
    "root": "metal (金属 a. 金属制成的)",
    "meaning": "金属 a. 金属制成的",
    "example": "I like the metal."
  },
  {
    "word": "method",
    "phonetic": "[ˈmeθəd]",
    "root": "method (方法办法)",
    "meaning": "方法办法",
    "example": "I can see the method."
  },
  {
    "word": "mexican",
    "phonetic": "[ˈmeksɪkən]",
    "root": "mexican (墨西哥的)",
    "meaning": "墨西哥的",
    "example": "It is mexican."
  },
  {
    "word": "microcomputer",
    "phonetic": "[ˈmaɪkrəʊkəmpjuːtə(r)]",
    "root": "micro-(微小) + computer(计算机)",
    "meaning": "微机",
    "example": "I like the microcomputer."
  },
  {
    "word": "microscope",
    "phonetic": "[ˈmaɪkrəskəʊp]",
    "root": "microscope (显微镜)",
    "meaning": "显微镜",
    "example": "Look at the microscope."
  },
  {
    "word": "microwave",
    "phonetic": "[ˈmaɪkrəʊweɪv]",
    "root": "micro-(微小) + wave(浪波浪)",
    "meaning": "微波",
    "example": "I can see the microwave."
  },
  {
    "word": "mid-autumn",
    "phonetic": "[mɪd- ˈɔːtəm]",
    "root": "mid + autumn",
    "meaning": "中秋",
    "example": "I like the mid-autumn."
  },
  {
    "word": "midday",
    "phonetic": "[ˈmɪddeɪ]",
    "root": "mid-(中) + day(日 天)",
    "meaning": "中午, 正午",
    "example": "Look at the midday."
  },
  {
    "word": "middle",
    "phonetic": "[ˈmɪd(ə)l]",
    "root": "middle (中间 当中 中级的)",
    "meaning": "中间;当中;中级的",
    "example": "This is very middle."
  },
  {
    "word": "middle east",
    "phonetic": "[ˈmɪd(ə)l iːst]",
    "root": "middle(中间的 中级的) + east(东)",
    "meaning": "中东",
    "example": "Look at the middle east."
  },
  {
    "word": "midnight",
    "phonetic": "[ˈmɪdnaɪt]",
    "root": "mid-(中) + night(夜夜间)",
    "meaning": "午夜",
    "example": "Look at the midnight."
  },
  {
    "word": "might",
    "phonetic": "[maɪt]",
    "root": "might ((may的过去式助动词))",
    "meaning": "aux. (may的过去式助动词) 可能也许或许",
    "example": "It might rain."
  },
  {
    "word": "mild",
    "phonetic": "[maɪld]",
    "root": "mild (温和 暖和的 凉爽的)",
    "meaning": "温和,暖和的,凉爽的",
    "example": "It is very mild."
  },
  {
    "word": "mile",
    "phonetic": "[maɪl]",
    "root": "mile (英里)",
    "meaning": "英里",
    "example": "I can see the mile."
  },
  {
    "word": "milk",
    "phonetic": "[mɪlk]",
    "root": "milk (牛奶 vt. 挤奶)",
    "meaning": "牛奶 vt. 挤奶",
    "example": "I like the milk."
  },
  {
    "word": "million",
    "phonetic": "[ˈmɪlɪən]",
    "root": "million (百万 n. 百万个（人或)",
    "meaning": "百万 n. 百万个（人或物）",
    "example": "A million stars shone."
  },
  {
    "word": "millionaire",
    "phonetic": "[mɪljəˈneə(r)]",
    "root": "millionaire (百万富翁)",
    "meaning": "百万富翁",
    "example": "I like the millionaire."
  },
  {
    "word": "mind",
    "phonetic": "[maɪnd]",
    "root": "mind (思想 想法 v.介意 关)",
    "meaning": "思想,想法 v.介意,关心",
    "example": "This is the mind."
  },
  {
    "word": "mine",
    "phonetic": "[maɪn]",
    "root": "mine (矿藏 矿山vt.开采(矿)",
    "meaning": "矿藏,矿山vt.开采(矿物) pron. 我的",
    "example": "This pen is mine."
  },
  {
    "word": "mineral",
    "phonetic": "[ˈmɪnər(ə)l]",
    "root": "词根 min(小)",
    "meaning": "矿物质矿物",
    "example": "This is the mineral."
  },
  {
    "word": "minibus",
    "phonetic": "[ˈmɪnɪbʌs]",
    "root": "mini-(小) + bus(公共汽车)",
    "meaning": "小型公共汽车",
    "example": "I can see the minibus."
  },
  {
    "word": "minimum",
    "phonetic": "[ˈmɪnɪməm]",
    "root": "mini-(小) + mum((口语)妈妈)",
    "meaning": "最小的",
    "example": "It looks minimum."
  },
  {
    "word": "miniskirt",
    "phonetic": "[ˈmɪnɪskɜːt]",
    "root": "mini-(小) + skirt(短裙子)",
    "meaning": "超短裙",
    "example": "Look at the miniskirt."
  },
  {
    "word": "minister",
    "phonetic": "[ˈmɪnɪstə(r)]",
    "root": "词根 min(小)",
    "meaning": "部长牧师",
    "example": "I can see the minister."
  },
  {
    "word": "ministry",
    "phonetic": "[ˈmɪnɪstrɪ]",
    "root": "词根 min(小)",
    "meaning": "（政府的）部",
    "example": "I like the ministry."
  },
  {
    "word": "minority",
    "phonetic": "[maɪˈnɔrɪtɪ; (US) -ˈnɔːr-]",
    "root": "minor(较小的 较次要的) + -ity(名词（性质/状态）)",
    "meaning": "少数少数民族",
    "example": "I can see the minority."
  },
  {
    "word": "minus",
    "phonetic": "[ˈmaɪnəs]",
    "root": "词根 min(小)",
    "meaning": "& a.负的减去的",
    "example": "Five minus three is two."
  },
  {
    "word": "minute",
    "phonetic": "[ˈmɪnɪt]",
    "root": "词根 min(小)",
    "meaning": "分钟;一会儿瞬间",
    "example": "Look at the minute."
  },
  {
    "word": "mirror",
    "phonetic": "[ˈmɪrə(r)]",
    "root": "mirror (镜子)",
    "meaning": "镜子",
    "example": "I look in the mirror."
  },
  {
    "word": "miss",
    "phonetic": "[mɪs]",
    "root": "miss (失去错过缺)",
    "meaning": "失去错过缺",
    "example": "I miss it."
  },
  {
    "word": "missile",
    "phonetic": "[ˈmɪsaɪl]",
    "root": "词根 miss(送)",
    "meaning": "导弹",
    "example": "This is the missile."
  },
  {
    "word": "mist",
    "phonetic": "[mɪst]",
    "root": "mist (雾)",
    "meaning": "雾",
    "example": "I can see the mist."
  },
  {
    "word": "mistaken",
    "phonetic": "[mɪsˈteɪkən]",
    "root": "mistaken (错误的)",
    "meaning": "错误的",
    "example": "It is very mistaken."
  },
  {
    "word": "mix",
    "phonetic": "[mɪks]",
    "root": "mix (混合搅拌)",
    "meaning": "混合搅拌",
    "example": "I mix it."
  },
  {
    "word": "mixture",
    "phonetic": "[ˈmɪkstʃə(r)]",
    "root": "mix(混合搅拌) + -ture(名词)",
    "meaning": "混合物",
    "example": "Look at the mixture."
  },
  {
    "word": "mobile",
    "phonetic": "[ˈməʊbaɪl; (US) məʊbl]",
    "root": "词根 mob(移动)",
    "meaning": "活动的可移动的",
    "example": "It looks mobile."
  },
  {
    "word": "model",
    "phonetic": "[ˈmɔd(ə)l]",
    "root": "model (模型 原形 范例 模范)",
    "meaning": "模型,原形,范例,模范",
    "example": "I can see the model."
  },
  {
    "word": "modem",
    "phonetic": "[ˈməʊdem]",
    "root": "modem (调制解调器)",
    "meaning": "调制解调器",
    "example": "This is the modem."
  },
  {
    "word": "modern",
    "phonetic": "[ˈmɔd(ə)n]",
    "root": "modern (现代的)",
    "meaning": "现代的",
    "example": "It is modern."
  },
  {
    "word": "modest",
    "phonetic": "[ˈmɔdɪst]",
    "root": "modest (谦虚的谦逊的)",
    "meaning": "谦虚的谦逊的",
    "example": "It is very modest."
  },
  {
    "word": "moment",
    "phonetic": "[ˈməʊmənt]",
    "root": "moment (片刻瞬间)",
    "meaning": "片刻瞬间",
    "example": "Look at the moment."
  },
  {
    "word": "monday",
    "phonetic": "[ˈmʌndeɪ, ˈmʌndɪ]",
    "root": "monday (星期一)",
    "meaning": "星期一",
    "example": "Look at the monday."
  },
  {
    "word": "money",
    "phonetic": "[ˈmʌnɪ]",
    "root": "money (钱货币)",
    "meaning": "钱货币",
    "example": "Look at the money."
  },
  {
    "word": "monitor",
    "phonetic": "[ˈmɔnɪtə(r)]",
    "root": "monitor (（班级内的）班长纠察生监)",
    "meaning": "（班级内的）班长纠察生监视器",
    "example": "This is the monitor."
  },
  {
    "word": "monkey",
    "phonetic": "[ˈmʌŋkɪ]",
    "root": "monkey (猴子)",
    "meaning": "猴子",
    "example": "The monkey likes bananas."
  },
  {
    "word": "month",
    "phonetic": "[mʌnθ]",
    "root": "month (月月份)",
    "meaning": "月月份",
    "example": "Look at the month."
  },
  {
    "word": "monument",
    "phonetic": "[ˈmɔnjʊmənt]",
    "root": "monument (纪念碑纪念物)",
    "meaning": "纪念碑纪念物",
    "example": "I like the monument."
  },
  {
    "word": "moon",
    "phonetic": "[muːn]",
    "root": "moon (月球月光月状物)",
    "meaning": "月球月光月状物",
    "example": "I can see the moon."
  },
  {
    "word": "moon cake",
    "phonetic": "[muːn keɪk]",
    "root": "moon(月亮) + cake(蛋糕)",
    "meaning": "月饼",
    "example": "I like the moon cake."
  },
  {
    "word": "mop",
    "phonetic": "[mɔp]",
    "root": "mop (/ v. 拖把 拖地)",
    "meaning": "/ v. 拖把 拖地",
    "example": "This is the mop."
  },
  {
    "word": "moral",
    "phonetic": "[ˈmɔr(ə)l; (US) ˈmɔːrəl]",
    "root": "moral (道德的 n.寓意 道德启)",
    "meaning": "道德的 n.寓意,道德启示",
    "example": "It is moral."
  },
  {
    "word": "morning",
    "phonetic": "[ˈmɔːnɪŋ]",
    "root": "morning (早晨上午)",
    "meaning": "早晨上午",
    "example": "Look at the morning."
  },
  {
    "word": "moscow",
    "phonetic": "[ˈmɔskəʊ]",
    "root": "moscow (莫斯科)",
    "meaning": "莫斯科",
    "example": "This is the moscow."
  },
  {
    "word": "moslem",
    "phonetic": "[ˈmɔzləm]",
    "root": "moslem (伊斯兰教徒 回教徒)",
    "meaning": "伊斯兰教徒,回教徒",
    "example": "I like the moslem."
  },
  {
    "word": "mosquito",
    "phonetic": "[məˈskiːtəʊ]",
    "root": "mosquito (蚊子)",
    "meaning": "蚊子",
    "example": "I like the mosquito."
  },
  {
    "word": "mother",
    "phonetic": "[ˈmʌðə(r)]",
    "root": "mother (母亲)",
    "meaning": "母亲",
    "example": "My mother cooks dinner."
  },
  {
    "word": "motherland",
    "phonetic": "[ˈmʌðəlænd]",
    "root": "词根 mot(移动)",
    "meaning": "祖国",
    "example": "This is the motherland."
  },
  {
    "word": "motivation",
    "phonetic": "[məʊtɪ'veɪʃn]",
    "root": "词根 mot(移动)",
    "meaning": "（做事的）动机",
    "example": "This is the motivation."
  },
  {
    "word": "motor",
    "phonetic": "[ˈməʊtə(r)]",
    "root": "词根 mot(移动)",
    "meaning": "发动机马达",
    "example": "I can see the motor."
  },
  {
    "word": "motorbike",
    "phonetic": "[ˈməʊtəbaɪk]",
    "root": "词根 mot(移动)",
    "meaning": "摩托车",
    "example": "This is the motorbike."
  },
  {
    "word": "motorcycle",
    "phonetic": "['məʊtəsaikl]",
    "root": "词根 mot(移动)",
    "meaning": "摩托车",
    "example": "I can see the motorcycle."
  },
  {
    "word": "motto",
    "phonetic": "[ˈmɔtəʊ]",
    "root": "词根 mot(移动)",
    "meaning": "箴言格言",
    "example": "I can see the motto."
  },
  {
    "word": "mountainous",
    "phonetic": "[ˈmaʊntɪnəs]",
    "root": "mountain(大山) + -ous(有...性质的)",
    "meaning": "多山的",
    "example": "It is very mountainous."
  },
  {
    "word": "mourn",
    "phonetic": "[mɔːn]",
    "root": "mourn (哀痛 哀悼)",
    "meaning": "哀痛 哀悼",
    "example": "Please mourn it."
  },
  {
    "word": "moustache",
    "phonetic": "[məs'tɑ:ʃ]",
    "root": "moustache (小胡子)",
    "meaning": "小胡子",
    "example": "I like the moustache."
  },
  {
    "word": "mouth",
    "phonetic": "[maʊθ]",
    "root": "mouth (嘴口)",
    "meaning": "嘴口",
    "example": "I like the mouth."
  },
  {
    "word": "mouthful",
    "phonetic": "[ˈmaʊθfʊl]",
    "root": "mouth(嘴) + -ful(充满...的)",
    "meaning": "满口一口",
    "example": "This is the mouthful."
  },
  {
    "word": "move",
    "phonetic": "[muːv]",
    "root": "move (移动搬动搬家)",
    "meaning": "移动搬动搬家",
    "example": "Move the chair."
  },
  {
    "word": "movement",
    "phonetic": "[ˈmuːvmənt]",
    "root": "move(移动 搬动 搬家) + -ment(名词（行为/结果）)",
    "meaning": "运动活动",
    "example": "I like the movement."
  },
  {
    "word": "movie",
    "phonetic": "[ˈmuːvɪ]",
    "root": "词根 mov(移动)",
    "meaning": "（口语）电影",
    "example": "Look at the movie."
  },
  {
    "word": "mud",
    "phonetic": "[mʌd]",
    "root": "mud (泥 泥浆)",
    "meaning": "泥, 泥浆",
    "example": "Look at the mud."
  },
  {
    "word": "muddy",
    "phonetic": "[ˈmʌdɪ]",
    "root": "muddy (泥泞的)",
    "meaning": "泥泞的",
    "example": "This is very muddy."
  },
  {
    "word": "multiply",
    "phonetic": "[ˈmʌltɪplaɪ]",
    "root": "multiply (乘使相乘)",
    "meaning": "乘使相乘",
    "example": "I multiply it."
  },
  {
    "word": "murder",
    "phonetic": "[ˈmɜːdə(r)]",
    "root": "murder (谋杀)",
    "meaning": "谋杀",
    "example": "Please murder it."
  },
  {
    "word": "museum",
    "phonetic": "[mjuːˈzɪəm]",
    "root": "museum (博物馆博物院)",
    "meaning": "博物馆博物院",
    "example": "This is the museum."
  },
  {
    "word": "mushroom",
    "phonetic": "[ˈmʌʃrʊm]",
    "root": "mushroom (蘑菇)",
    "meaning": "蘑菇",
    "example": "Look at the mushroom."
  },
  {
    "word": "music",
    "phonetic": "[ˈmjuːzɪk]",
    "root": "music (音乐乐曲)",
    "meaning": "音乐乐曲",
    "example": "I can see the music."
  },
  {
    "word": "musical",
    "phonetic": "[ˈmjuːzɪk(ə)l]",
    "root": "music(音乐 乐曲) + -al(...的)",
    "meaning": "音乐的爱好音乐的 n. 音乐片",
    "example": "It is very musical."
  },
  {
    "word": "musician",
    "phonetic": "[mjuːˈzɪʃ(ə)n]",
    "root": "music(音乐 乐曲) + -ian(人)",
    "meaning": "音乐家乐师",
    "example": "I can see the musician."
  },
  {
    "word": "must modal",
    "phonetic": "[mʌst ˈməʊd(ə)l]",
    "root": "must modal (必须 应当 必定是)",
    "meaning": "必须,应当;必定是",
    "example": "You can must modal it."
  },
  {
    "word": "mustard",
    "phonetic": "[ˈmʌstəd]",
    "root": "mustard (芥末芥子粉)",
    "meaning": "芥末芥子粉",
    "example": "This is the mustard."
  },
  {
    "word": "mutton",
    "phonetic": "[ˈmʌt(ə)n]",
    "root": "mutton (羊肉)",
    "meaning": "羊肉",
    "example": "We eat mutton in winter."
  },
  {
    "word": "my",
    "phonetic": "[maɪ]",
    "root": "my (我的)",
    "meaning": "我的",
    "example": "This is my book."
  },
  {
    "word": "myself",
    "phonetic": "[maɪˈself]",
    "root": "myself (我自己)",
    "meaning": "我自己",
    "example": "Look at the myself."
  },
  {
    "word": "nail",
    "phonetic": "[neɪl]",
    "root": "nail (钉钉子)",
    "meaning": "钉钉子",
    "example": "This is the nail."
  },
  {
    "word": "name",
    "phonetic": "[neɪm]",
    "root": "name (名字 姓名 名称 vt.)",
    "meaning": "名字,姓名,名称 vt. 命名,名叫",
    "example": "I like the name."
  },
  {
    "word": "narrow",
    "phonetic": "[ˈnærəʊ]",
    "root": "narrow (狭窄的)",
    "meaning": "狭窄的",
    "example": "It is narrow."
  },
  {
    "word": "nation",
    "phonetic": "[ˈneɪʃ(ə)n]",
    "root": "nation (民族国家)",
    "meaning": "民族国家",
    "example": "I like the nation."
  },
  {
    "word": "national",
    "phonetic": "[ˈnæʃən(ə)l]",
    "root": "nation(民族国家) + -al(...的)",
    "meaning": "国家的,全国性的民族的",
    "example": "It looks national."
  },
  {
    "word": "nationality",
    "phonetic": "[næʃəˈnælətɪ]",
    "root": "national(国家的 全国性的民族的) + -ity(名词（性质/状态）)",
    "meaning": "国籍",
    "example": "Look at the nationality."
  },
  {
    "word": "nationwide",
    "phonetic": "[ˈneɪʃ(ə)nwaɪd]",
    "root": "nationwide (全国范围内的 全国性的)",
    "meaning": "全国范围内的,全国性的",
    "example": "They worked nationwide."
  },
  {
    "word": "native",
    "phonetic": "[ˈneɪtɪv]",
    "root": "native (本土的本国的)",
    "meaning": "本土的本国的",
    "example": "It is native."
  },
  {
    "word": "natural",
    "phonetic": "[ˈnætʃər(ə)l]",
    "root": "natural (自然的)",
    "meaning": "自然的",
    "example": "This is very natural."
  },
  {
    "word": "nature",
    "phonetic": "[ˈneɪtʃə(r)]",
    "root": "nature (自然 性质种类)",
    "meaning": "自然, 性质种类",
    "example": "I like the nature."
  },
  {
    "word": "navy",
    "phonetic": "[ˈneɪvɪ]",
    "root": "navy (海军)",
    "meaning": "海军",
    "example": "This is the navy."
  },
  {
    "word": "near",
    "phonetic": "[nɪə(r)]",
    "root": "near (近的 ad. 附近邻近 )",
    "meaning": "近的 ad. 附近邻近 prep. 在……附近靠近",
    "example": "My house is near the park."
  },
  {
    "word": "nearby",
    "phonetic": "[ˈnɪəbaɪ]",
    "root": "nearby (附近的)",
    "meaning": "附近的",
    "example": "He ran nearby."
  },
  {
    "word": "nearly",
    "phonetic": "[ˈnɪəlɪ]",
    "root": "near(在……附近) + -ly(副词（...地）)",
    "meaning": "将近几乎",
    "example": "She spoke nearly."
  },
  {
    "word": "neat",
    "phonetic": "[niːt]",
    "root": "neat (整洁的灵巧的)",
    "meaning": "整洁的灵巧的",
    "example": "It looks neat."
  },
  {
    "word": "necessary",
    "phonetic": "[ˈnesəsərɪ; (US) ˈnesəserɪ]",
    "root": "necessary (必需的必要的)",
    "meaning": "必需的必要的",
    "example": "It is necessary."
  },
  {
    "word": "neck",
    "phonetic": "[nek]",
    "root": "neck (颈脖子)",
    "meaning": "颈脖子",
    "example": "I like the neck."
  },
  {
    "word": "necklace",
    "phonetic": "[ˈneklɪs]",
    "root": "necklace (项链)",
    "meaning": "项链",
    "example": "This is the necklace."
  },
  {
    "word": "necktie",
    "phonetic": "[ˈnektaɪ]",
    "root": "necktie (领带领花)",
    "meaning": "领带领花",
    "example": "I can see the necktie."
  },
  {
    "word": "need",
    "phonetic": "[niːd]",
    "root": "need (需要 需求aux.& v)",
    "meaning": "需要,需求aux.& v.需要,必须",
    "example": "I need your help."
  },
  {
    "word": "needle",
    "phonetic": "[niːd(ə)l]",
    "root": "needle (针)",
    "meaning": "针",
    "example": "I like the needle."
  },
  {
    "word": "negotiate",
    "phonetic": "[nɪˈɡəʊʃɪeɪt]",
    "root": "negotiate (谈判协商)",
    "meaning": "谈判协商",
    "example": "You can negotiate it."
  },
  {
    "word": "neither",
    "phonetic": "[ˈnaɪðə(r), ˈniːðə(r)]",
    "root": "neither (（两者）都不 也不)",
    "meaning": "（两者）都不;也不",
    "example": "Neither answer is right."
  },
  {
    "word": "nephew",
    "phonetic": "[ˈnefjuː, ˈnevjuː]",
    "root": "nephew (侄子外甥)",
    "meaning": "侄子外甥",
    "example": "I can see the nephew."
  },
  {
    "word": "nervous",
    "phonetic": "[ˈnɜːvəs]",
    "root": "nervous (紧张不安的)",
    "meaning": "紧张不安的",
    "example": "It looks nervous."
  },
  {
    "word": "nest",
    "phonetic": "[nest]",
    "root": "nest (巢窝)",
    "meaning": "巢窝",
    "example": "Look at the nest."
  },
  {
    "word": "net",
    "phonetic": "[net]",
    "root": "net (网)",
    "meaning": "网",
    "example": "I can see the net."
  },
  {
    "word": "network",
    "phonetic": "[ˈnetwɜːk]",
    "root": "network (网络网状系统)",
    "meaning": "网络网状系统",
    "example": "This is the network."
  },
  {
    "word": "never",
    "phonetic": "[ˈnevə(r)]",
    "root": "never (决不从来没有)",
    "meaning": "决不从来没有",
    "example": "I never tell lies."
  },
  {
    "word": "new",
    "phonetic": "[njuː; (US) nuː]",
    "root": "new (新的新鲜的)",
    "meaning": "新的新鲜的",
    "example": "It is very new."
  },
  {
    "word": "new york",
    "phonetic": "[njuː jɔːk]",
    "root": "new york (纽约)",
    "meaning": "纽约",
    "example": "I like the new york."
  },
  {
    "word": "new zealander",
    "phonetic": "[njuː 'zi:ləndə]",
    "root": "new zealander (新西兰人)",
    "meaning": "新西兰人",
    "example": "This is the new zealander."
  },
  {
    "word": "news",
    "phonetic": "[njuːz; (US) nuːz]",
    "root": "news (新闻消息)",
    "meaning": "新闻消息",
    "example": "I like the news."
  },
  {
    "word": "newspaper",
    "phonetic": "[njuːz; (US) nuːz]",
    "root": "news(新闻) + paper(纸)",
    "meaning": "报纸",
    "example": "My father reads the newspaper every morning."
  },
  {
    "word": "next",
    "phonetic": "[nekst]",
    "root": "next (最近的紧挨着的隔壁的下一)",
    "meaning": "最近的紧挨着的隔壁的下一次 ad. 随后然后下一步 n. 下一个人（东西）",
    "example": "It is next."
  },
  {
    "word": "nice",
    "phonetic": "[naɪs]",
    "root": "nice (令人愉快 好的漂亮的)",
    "meaning": "令人愉快;好的漂亮的",
    "example": "This is very nice."
  },
  {
    "word": "niece",
    "phonetic": "[niːs]",
    "root": "niece (侄女甥女)",
    "meaning": "侄女甥女",
    "example": "Look at the niece."
  },
  {
    "word": "night",
    "phonetic": "[naɪt]",
    "root": "night (夜夜间)",
    "meaning": "夜夜间",
    "example": "Look at the night."
  },
  {
    "word": "night-club",
    "phonetic": "[naɪt-klʌb]",
    "root": "night + club",
    "meaning": "夜总会",
    "example": "I like the night-club."
  },
  {
    "word": "nine",
    "phonetic": "[naɪn]",
    "root": "nine (九)",
    "meaning": "九",
    "example": "The cat has nine lives."
  },
  {
    "word": "nineteen",
    "phonetic": "[naɪnˈtiːn]",
    "root": "nineteen (十九)",
    "meaning": "十九",
    "example": "He is nineteen."
  },
  {
    "word": "ninety",
    "phonetic": "[ˈnaɪntɪ]",
    "root": "ninety (九十)",
    "meaning": "九十",
    "example": "There are ninety pages."
  },
  {
    "word": "ninth",
    "phonetic": "[naɪnθ]",
    "root": "ninth (第九)",
    "meaning": "第九",
    "example": "He is in ninth grade."
  },
  {
    "word": "no",
    "phonetic": "[nəʊ]",
    "root": "no (不 不是 a.没有 无 )",
    "meaning": "不,不是 a.没有,无,不",
    "example": "No, thank you."
  },
  {
    "word": "noble",
    "phonetic": "[ˈnəʊb(ə)l]",
    "root": "noble (高贵的贵族的)",
    "meaning": "高贵的贵族的",
    "example": "It looks noble."
  },
  {
    "word": "nobody",
    "phonetic": "[ˈnəʊbədɪ]",
    "root": "nobody (渺小人物 pron. 没)",
    "meaning": "渺小人物 pron. 没有人谁也不",
    "example": "Nobody knows the answer."
  },
  {
    "word": "nod",
    "phonetic": "[nɔd]",
    "root": "nod (点头)",
    "meaning": "点头",
    "example": "Please nod it."
  },
  {
    "word": "noise",
    "phonetic": "[nɔɪz]",
    "root": "noise (声音噪声喧闹声)",
    "meaning": "声音噪声喧闹声",
    "example": "This is the noise."
  },
  {
    "word": "noisily",
    "phonetic": "['nɔɪzɪlɪ]",
    "root": "noisily (喧闹地)",
    "meaning": "喧闹地",
    "example": "He ran noisily."
  },
  {
    "word": "noisy",
    "phonetic": "[ˈnɔɪzɪ]",
    "root": "noisy (喧闹的嘈杂的)",
    "meaning": "喧闹的嘈杂的",
    "example": "It looks noisy."
  },
  {
    "word": "none",
    "phonetic": "[nʌn]",
    "root": "none (无任何东西 无一人)",
    "meaning": "无任何东西, 无一人",
    "example": "None of them came."
  },
  {
    "word": "non-stop",
    "phonetic": "[nʌn-stɔp]",
    "root": "non + stop",
    "meaning": "& ad.不停的,不断地",
    "example": "It looks non-stop."
  },
  {
    "word": "non-violent",
    "phonetic": "[nɔn-ˈvaɪələnt]",
    "root": "non + violent",
    "meaning": "非暴力的",
    "example": "It is non-violent."
  },
  {
    "word": "noodle",
    "phonetic": "[ˈnuːd(ə)l]",
    "root": "noodle (面条)",
    "meaning": "面条",
    "example": "I like the noodle."
  },
  {
    "word": "noon",
    "phonetic": "[nuːn]",
    "root": "noon (中午正午)",
    "meaning": "中午正午",
    "example": "Look at the noon."
  },
  {
    "word": "nor",
    "phonetic": "[nɔː(r)]",
    "root": "nor (也不)",
    "meaning": "也不",
    "example": "I like neither tea nor coffee."
  },
  {
    "word": "normal",
    "phonetic": "[ˈnɔːm(ə)l]",
    "root": "normal (& a. 正常的（状态）)",
    "meaning": "& a. 正常的（状态）",
    "example": "I like the normal."
  },
  {
    "word": "north",
    "phonetic": "[nɔːθ]",
    "root": "nor(也不) + -th(名词（性质）)",
    "meaning": "北的;朝北的;从北来的 ad.向（在,从）北方 n.北;北方;北部",
    "example": "This is very north."
  },
  {
    "word": "northeast",
    "phonetic": "[nɒ:θ'i:st]",
    "root": "northeast (东北（部）)",
    "meaning": "东北（部）",
    "example": "This is the northeast."
  },
  {
    "word": "northern",
    "phonetic": "[ˈnɔːð(ə)n]",
    "root": "northern (北方的北部的)",
    "meaning": "北方的北部的",
    "example": "It is very northern."
  },
  {
    "word": "northwards",
    "phonetic": "[ˈnɔːθwədz]",
    "root": "northwards (向北)",
    "meaning": "向北",
    "example": "They worked northwards."
  },
  {
    "word": "northwest",
    "phonetic": "[nɒ:θ'west]",
    "root": "northwest (西北)",
    "meaning": "西北",
    "example": "Look at the northwest."
  },
  {
    "word": "nose",
    "phonetic": "[nəʊz]",
    "root": "nose (鼻)",
    "meaning": "鼻",
    "example": "I like the nose."
  },
  {
    "word": "not",
    "phonetic": "[nɔt]",
    "root": "not (不没)",
    "meaning": "不没",
    "example": "I do not know."
  },
  {
    "word": "note",
    "phonetic": "[nəʊt]",
    "root": "note (便条笔记注释钞票纸币音符)",
    "meaning": "便条笔记注释钞票纸币音符音调 vt. 记下记录注意留意",
    "example": "This is the note."
  },
  {
    "word": "notebook",
    "phonetic": "[ˈnəʊtbʊk]",
    "root": "notebook (笔记簿)",
    "meaning": "笔记簿",
    "example": "I like the notebook."
  },
  {
    "word": "nothing",
    "phonetic": "[ˈnʌθɪŋ]",
    "root": "nothing (没有东西 没有什么 ad)",
    "meaning": "没有东西,没有什么 adv.一点也不并不",
    "example": "Nothing is impossible."
  },
  {
    "word": "notice",
    "phonetic": "[ˈnəʊtɪs]",
    "root": "notice (布告通告注意 vt. 注)",
    "meaning": "布告通告注意 vt. 注意注意到",
    "example": "Look at the notice."
  },
  {
    "word": "novel",
    "phonetic": "[ˈnɔv(ə)l]",
    "root": "词根 nov(新)",
    "meaning": "（长篇）小说",
    "example": "Look at the novel."
  },
  {
    "word": "novelist",
    "phonetic": "[ˈnɔvəlɪst]",
    "root": "novel((长篇)小说) + -ist(人（...家/主义者）)",
    "meaning": "小说家",
    "example": "This is the novelist."
  },
  {
    "word": "november",
    "phonetic": "[nəʊˈvembə(r)]",
    "root": "词根 nov(新)",
    "meaning": "11月",
    "example": "This is the november."
  },
  {
    "word": "now",
    "phonetic": "[naʊ]",
    "root": "now (现在)",
    "meaning": "现在",
    "example": "It is time to go now."
  },
  {
    "word": "nowadays",
    "phonetic": "[ˈnaʊədeɪz]",
    "root": "nowadays (当今现在)",
    "meaning": "当今现在",
    "example": "They worked nowadays."
  },
  {
    "word": "nowhere",
    "phonetic": "[ˈnəʊweə(r); (US) ˈnəʊhweər]",
    "root": "nowhere (任何地方都不 无处)",
    "meaning": "任何地方都不,无处",
    "example": "They worked nowhere."
  },
  {
    "word": "nuclear",
    "phonetic": "[ˈnjuːklɪə(r)]",
    "root": "nuclear (原子核的原子能的核动力的)",
    "meaning": "原子核的原子能的核动力的",
    "example": "It looks nuclear."
  },
  {
    "word": "numb",
    "phonetic": "[nʌm]",
    "root": "numb (麻木的失去知觉的迟钝的)",
    "meaning": "麻木的失去知觉的迟钝的",
    "example": "It is very numb."
  },
  {
    "word": "number",
    "phonetic": "[ˈnʌmbə(r)]",
    "root": "numb(麻木的失去知觉的迟钝的) + -er(人/物/工具)",
    "meaning": "数,数字,号码,数量",
    "example": "I can see the number."
  },
  {
    "word": "nurse",
    "phonetic": "[nɜːs]",
    "root": "nurse (护士保育员)",
    "meaning": "护士保育员",
    "example": "I can see the nurse."
  },
  {
    "word": "nursery",
    "phonetic": "[ˈnɜːsərɪ]",
    "root": "nursery (托儿所)",
    "meaning": "托儿所",
    "example": "Look at the nursery."
  },
  {
    "word": "nursing",
    "phonetic": "[nɜːsɪŋ]",
    "root": "nursing ((职业性的）保育 护理)",
    "meaning": "(职业性的）保育,护理",
    "example": "This is the nursing."
  },
  {
    "word": "nut",
    "phonetic": "[nʌt]",
    "root": "nut (坚果 果仁(胡桃 栗子等)",
    "meaning": "坚果,果仁(胡桃,栗子等)",
    "example": "I can see the nut."
  },
  {
    "word": "nutrition",
    "phonetic": "[njuːˈtrɪʃ(ə)n]",
    "root": "nutrition (营养滋养)",
    "meaning": "营养滋养",
    "example": "Look at the nutrition."
  },
  {
    "word": "nylon",
    "phonetic": "[ˈnaɪlɔn]",
    "root": "nylon (尼龙)",
    "meaning": "尼龙",
    "example": "Look at the nylon."
  },
  {
    "word": "obey",
    "phonetic": "[əʊˈbeɪ]",
    "root": "obey (服从顺从听从)",
    "meaning": "服从顺从听从",
    "example": "Please obey it."
  },
  {
    "word": "object",
    "phonetic": "[ˈɔbdʒɪkt]",
    "root": "object (物物体宾语)",
    "meaning": "物物体宾语",
    "example": "I like the object."
  },
  {
    "word": "observe",
    "phonetic": "[əbˈzɜːv]",
    "root": "observe (观察监视观测)",
    "meaning": "观察监视观测",
    "example": "I observe it."
  },
  {
    "word": "obtain",
    "phonetic": "[əbˈteɪn]",
    "root": "obtain (获得得到)",
    "meaning": "获得得到",
    "example": "We obtain it."
  },
  {
    "word": "obvious",
    "phonetic": "[ˈɔbvɪəs]",
    "root": "obvious (显然)",
    "meaning": "显然",
    "example": "It is obvious."
  },
  {
    "word": "occupation",
    "phonetic": "[ɔkjʊˈpeɪʃ(ə)n]",
    "root": "occupation (职业工作)",
    "meaning": "职业工作",
    "example": "I like the occupation."
  },
  {
    "word": "occur",
    "phonetic": "[əˈkɜː(r)]",
    "root": "occur (发生)",
    "meaning": "发生",
    "example": "The accident occurred at noon."
  },
  {
    "word": "ocean",
    "phonetic": "[ˈəʊʃ(ə)n]",
    "root": "ocean (海洋)",
    "meaning": "海洋",
    "example": "This is the ocean."
  },
  {
    "word": "o'clock",
    "phonetic": "[əˈklɔk]",
    "root": "o'clock (点钟)",
    "meaning": "点钟",
    "example": "This is the o'clock."
  },
  {
    "word": "october",
    "phonetic": "[ɔkˈtəʊbə(r)]",
    "root": "october (10月)",
    "meaning": "10月",
    "example": "Look at the october."
  },
  {
    "word": "of",
    "phonetic": "[ɔv, əv; (US) ɔːf]",
    "root": "of ((表所属 数量 ) ….)",
    "meaning": "(表所属,数量,) ….的",
    "example": "This is a cup of tea."
  },
  {
    "word": "off",
    "phonetic": "[ˈɔf; (US) ɔːf]",
    "root": "off (离开 脱离 （走）开)",
    "meaning": "离开,脱离,（走）开",
    "example": "Turn off the light."
  },
  {
    "word": "offence",
    "phonetic": "[of·fence || ə'fens]",
    "root": "off(离开 脱离 （走）开) + -ence(名词（性质/状态）)",
    "meaning": "违法行为犯罪",
    "example": "This is the offence."
  },
  {
    "word": "offer",
    "phonetic": "[ˈɔfə(r); (US) ɔːfər]",
    "root": "off(离开 脱离 （走）开) + -er(人/物/工具)",
    "meaning": "& vt. 提供建议",
    "example": "I offer it."
  },
  {
    "word": "office",
    "phonetic": "[ˈɔfɪs; (US) ˈɔːfɪs]",
    "root": "office (办公室)",
    "meaning": "办公室",
    "example": "Look at the office."
  },
  {
    "word": "officer",
    "phonetic": "[ˈɔfɪsə(r); (US) ˈɔːfɪsər]",
    "root": "officer (军官 公务员 官员警察警)",
    "meaning": "军官;公务员,官员警察警官",
    "example": "This is the officer."
  },
  {
    "word": "official",
    "phonetic": "[əˈfɪʃ(ə)l; (US) ˈɔːf-]",
    "root": "official (（公司团体或政府）官员 )",
    "meaning": "（公司团体或政府）官员 ,高级职员 a.官方,政府的",
    "example": "I like the official."
  },
  {
    "word": "offshore",
    "phonetic": "[ˈɔfʃɔː(r); (US) ˈɔːf-]",
    "root": "offshore (近海的)",
    "meaning": "近海的",
    "example": "It looks offshore."
  },
  {
    "word": "often",
    "phonetic": "[ˈɔf(ə)n; (US) ˈɔːfn]",
    "root": "often (经常常常)",
    "meaning": "经常常常",
    "example": "We often play basketball."
  },
  {
    "word": "oh",
    "phonetic": "[əʊ]",
    "root": "oh (哦啊)",
    "meaning": "哦啊",
    "example": "Oh, I see."
  },
  {
    "word": "oil",
    "phonetic": "[ɔɪl]",
    "root": "oil (油)",
    "meaning": "油",
    "example": "This is the oil."
  },
  {
    "word": "oilfield",
    "phonetic": "[ˈɔɪlfiːld]",
    "root": "oilfield (油田)",
    "meaning": "油田",
    "example": "Look at the oilfield."
  },
  {
    "word": "ok",
    "phonetic": "[əʊˈkeɪ]",
    "root": "ok (（口语）好 对 不错)",
    "meaning": "（口语）好,对,不错",
    "example": "OK, let's go."
  },
  {
    "word": "old",
    "phonetic": "[əʊld]",
    "root": "old (老的旧的)",
    "meaning": "老的旧的",
    "example": "It is old."
  },
  {
    "word": "olympic games",
    "phonetic": "[əˈlɪmpɪk ɡeɪms]",
    "root": "olympic games (奥运会)",
    "meaning": "奥运会",
    "example": "This is the olympic games."
  },
  {
    "word": "omelette",
    "phonetic": "[ˈɔmlɪt]",
    "root": "omelette (煎蛋卷煎蛋饼)",
    "meaning": "煎蛋卷煎蛋饼",
    "example": "I can see the omelette."
  },
  {
    "word": "on",
    "phonetic": "[ɔn]",
    "root": "on (在…上（时）关于 ad.)",
    "meaning": "在…上（时）关于 ad. （穿放…）上接通进行下 去（电灯）开",
    "example": "The book is on the desk."
  },
  {
    "word": "once",
    "phonetic": "[wʌns]",
    "root": "once (& ad. 一次 一度 )",
    "meaning": "& ad. 一次,一度,从前 conj. 一旦",
    "example": "She spoke once."
  },
  {
    "word": "one",
    "phonetic": "[wʌn]",
    "root": "one (一（个只…）(pl. o)",
    "meaning": "一（个只…）(pl. ones) num. 一",
    "example": "I have one sister."
  },
  {
    "word": "oneself",
    "phonetic": "[wʌnˈself]",
    "root": "oneself (自己自身)",
    "meaning": "自己自身",
    "example": "This is the oneself."
  },
  {
    "word": "onion",
    "phonetic": "[ˈʌnjən]",
    "root": "onion (洋葱洋葱头)",
    "meaning": "洋葱洋葱头",
    "example": "I can see the onion."
  },
  {
    "word": "only",
    "phonetic": "[ˈəʊnlɪ]",
    "root": "only (惟一的仅有的 ad. 仅)",
    "meaning": "惟一的仅有的 ad. 仅仅只才",
    "example": "He did it only."
  },
  {
    "word": "onto",
    "phonetic": "[ˈɔntʊ]",
    "root": "onto (到…的上面)",
    "meaning": "到…的上面",
    "example": "The cat jumped onto the sofa."
  },
  {
    "word": "open",
    "phonetic": "[ˈəʊpən]",
    "root": "open (开着的 开的 vt.开 )",
    "meaning": "开着的,开的 vt.开,打开",
    "example": "Open the door."
  },
  {
    "word": "opener",
    "phonetic": "[ˈəʊpənə(r)]",
    "root": "open(打开) + -er(人/物/工具)",
    "meaning": "开具启子",
    "example": "I like the opener."
  },
  {
    "word": "opening",
    "phonetic": "[ˈəʊpənɪŋ]",
    "root": "opening (开放口子)",
    "meaning": "开放口子",
    "example": "Look at the opening."
  },
  {
    "word": "opera",
    "phonetic": "[ˈɔpərə]",
    "root": "opera (歌剧)",
    "meaning": "歌剧",
    "example": "I like the opera."
  },
  {
    "word": "opera house",
    "phonetic": "[ˈɔpərə haʊs]",
    "root": "opera(歌剧) + house(房子)",
    "meaning": "歌剧院,艺术剧院",
    "example": "I like the opera house."
  },
  {
    "word": "operate",
    "phonetic": "[ˈɔpəreɪt]",
    "root": "词根 oper(工作)",
    "meaning": "做手术运转实施负责, 经营管理",
    "example": "I operate it."
  },
  {
    "word": "operation",
    "phonetic": "[ɔpəˈreɪʃ(ə)n]",
    "root": "opera(歌剧) + -tion(名词后缀（行为/状态）)",
    "meaning": "手术操作",
    "example": "I like the operation."
  },
  {
    "word": "operator",
    "phonetic": "[ˈɔpəreɪtə(r)]",
    "root": "词根 oper(工作)",
    "meaning": "接线员",
    "example": "Look at the operator."
  },
  {
    "word": "opinion",
    "phonetic": "[əˈpɪnjən]",
    "root": "opinion (看法见解)",
    "meaning": "看法见解",
    "example": "This is the opinion."
  },
  {
    "word": "oppose",
    "phonetic": "[əˈpəʊz]",
    "root": "oppose (反对反抗)",
    "meaning": "反对反抗",
    "example": "You can oppose it."
  },
  {
    "word": "opposite",
    "phonetic": "[ˈɔpəzɪt]",
    "root": "opposite (相反对面 a. 相反的对)",
    "meaning": "相反对面 a. 相反的对面的",
    "example": "It is opposite."
  },
  {
    "word": "optimistic",
    "phonetic": "[ɔptɪˈmɪstɪk]",
    "root": "optimistic (乐观的)",
    "meaning": "乐观的",
    "example": "This is very optimistic."
  },
  {
    "word": "optional",
    "phonetic": "[ˈɔpʃən(ə)l]",
    "root": "option(选择 取舍) + -al(...的)",
    "meaning": "可选择的选修的",
    "example": "It is very optional."
  },
  {
    "word": "or",
    "phonetic": "[ə(r), ɔː(r)]",
    "root": "or (或就是否则)",
    "meaning": "或就是否则",
    "example": "Do you want tea or coffee?"
  },
  {
    "word": "oral",
    "phonetic": "[ˈɔːrəl]",
    "root": "oral (口述的口头上的)",
    "meaning": "口述的口头上的",
    "example": "It looks oral."
  },
  {
    "word": "orange",
    "phonetic": "[ˈɔrɪndʒ; (US) ˈɔːr-]",
    "root": "orange (橘子橙子橘汁 a. 橘色)",
    "meaning": "橘子橙子橘汁 a. 橘色的橙色的",
    "example": "It looks orange."
  },
  {
    "word": "orbit",
    "phonetic": "[ˈɔːbɪt]",
    "root": "orbit (（天体等的）运行轨道)",
    "meaning": "（天体等的）运行轨道",
    "example": "This is the orbit."
  },
  {
    "word": "order",
    "phonetic": "[ˈɔːdə(r)]",
    "root": "词根 ord(顺序)",
    "meaning": "顺序",
    "example": "This is the order."
  },
  {
    "word": "ordinary",
    "phonetic": "[ˈɔːdɪnərɪ; (US) ˈɔːrdənerɪ]",
    "root": "词根 ord(顺序)",
    "meaning": "普通的平常的",
    "example": "It looks ordinary."
  },
  {
    "word": "organ",
    "phonetic": "[ˈɔːɡən]",
    "root": "organ (（人动物）器官)",
    "meaning": "（人动物）器官",
    "example": "I can see the organ."
  },
  {
    "word": "organization",
    "phonetic": "[ɔːɡənaɪˈzeɪʃ(ə)n]",
    "root": "organization (组织机构)",
    "meaning": "组织机构",
    "example": "I like the organization."
  },
  {
    "word": "origin",
    "phonetic": "[ˈɔrɪdʒɪn]",
    "root": "origin (起源由来)",
    "meaning": "起源由来",
    "example": "This is the origin."
  },
  {
    "word": "other",
    "phonetic": "[ˈʌðə(r)]",
    "root": "other (别人别的东西 a. 别的)",
    "meaning": "别人别的东西 a. 别的,另外的",
    "example": "It is very other."
  },
  {
    "word": "otherwise",
    "phonetic": "[ˈʌðəwaɪz]",
    "root": "otherwise (要不然 否则 另样)",
    "meaning": "要不然,否则,另样",
    "example": "He did it otherwise."
  },
  {
    "word": "ottawa",
    "phonetic": "[ˈɔtəwə]",
    "root": "ottawa (渥太华)",
    "meaning": "渥太华",
    "example": "Look at the ottawa."
  },
  {
    "word": "ought",
    "phonetic": "[ɔːt]",
    "root": "ought (& aux.应该应当)",
    "meaning": "& aux.应该应当",
    "example": "We ought it."
  },
  {
    "word": "our",
    "phonetic": "[ˈaʊə(r)]",
    "root": "our (我们的)",
    "meaning": "我们的",
    "example": "This is our classroom."
  },
  {
    "word": "ours",
    "phonetic": "[ˈaʊəz]",
    "root": "ours (我们的)",
    "meaning": "我们的",
    "example": "The victory is ours."
  },
  {
    "word": "ourselves",
    "phonetic": "[aʊəˈselvz]",
    "root": "ourselves (我们自己)",
    "meaning": "我们自己",
    "example": "This is the ourselves."
  },
  {
    "word": "out",
    "phonetic": "[aʊt]",
    "root": "out (出外 在外 向外 熄)",
    "meaning": "出外;在外,向外;熄",
    "example": "They worked out."
  },
  {
    "word": "outcome",
    "phonetic": "[ˈaʊtkʌm]",
    "root": "out-(向外/超过) + come(来)",
    "meaning": "结果效果",
    "example": "This is the outcome."
  },
  {
    "word": "outdoors",
    "phonetic": "[aʊtˈdɔːz]",
    "root": "outdoors (在户外 在野外)",
    "meaning": "在户外, 在野外",
    "example": "He ran outdoors."
  },
  {
    "word": "outer",
    "phonetic": "[ˈaʊtə(r)]",
    "root": "out(在外) + -er(人/物/工具)",
    "meaning": "外部的外面的",
    "example": "It is outer."
  },
  {
    "word": "outgoing",
    "phonetic": "[ˈaʊtɡəʊɪŋ]",
    "root": "outgoing (爱交际的 外向的)",
    "meaning": "爱交际的,外向的",
    "example": "Look at the outgoing."
  },
  {
    "word": "outing",
    "phonetic": "[ˈaʊtɪŋ]",
    "root": "outing (郊游远足)",
    "meaning": "郊游远足",
    "example": "Look at the outing."
  },
  {
    "word": "outline",
    "phonetic": "[ˈaʊtlaɪn]",
    "root": "out-(向外/超过) + line(线 绳索)",
    "meaning": "概述略述",
    "example": "This is the outline."
  },
  {
    "word": "output",
    "phonetic": "[ˈaʊtpʊt]",
    "root": "out-(向外/超过) + put(放)",
    "meaning": "产量输出量",
    "example": "I can see the output."
  },
  {
    "word": "outside",
    "phonetic": "[aʊtˈsaɪd]",
    "root": "out-(向外/超过) + side(边 面)",
    "meaning": "外面 ad. 在外面向外面 prep. 在…外面",
    "example": "The cat is outside."
  },
  {
    "word": "outspoken",
    "phonetic": "[aʊtˈspəʊkən]",
    "root": "out-(向外/超过) + spoken(口语的)",
    "meaning": "直率坦诚",
    "example": "It is very outspoken."
  },
  {
    "word": "outstanding",
    "phonetic": "[aʊtˈstændɪŋ]",
    "root": "outstanding (优秀的杰出的)",
    "meaning": "优秀的杰出的",
    "example": "It looks outstanding."
  },
  {
    "word": "oval",
    "phonetic": "[ˈəʊv(ə)l]",
    "root": "oval (& adj.椭圆椭圆形的)",
    "meaning": "& adj.椭圆椭圆形的",
    "example": "This is the oval."
  },
  {
    "word": "over",
    "phonetic": "[ˈəʊvə(r)]",
    "root": "over (在…上方 越过 遍及 a)",
    "meaning": "在…上方,越过,遍及 ad. 翻倒,遍布,越过,结束",
    "example": "The plane flies over the city."
  },
  {
    "word": "overcoat",
    "phonetic": "[ˈəʊvəkəʊt]",
    "root": "over-(过度/在上) + coat(外套)",
    "meaning": "大衣",
    "example": "I like the overcoat."
  },
  {
    "word": "overcome",
    "phonetic": "[əʊvəˈkʌm]",
    "root": "over-(过度/在上) + come(来)",
    "meaning": "克服解决",
    "example": "I overcome it."
  },
  {
    "word": "overhead",
    "phonetic": "[əʊvəˈhed]",
    "root": "over-(过度/在上) + head(头 头部)",
    "meaning": "在头顶上;架空的",
    "example": "It is very overhead."
  },
  {
    "word": "overlook",
    "phonetic": "[əʊvəˈlʊk]",
    "root": "over-(过度/在上) + look(看)",
    "meaning": "忽略,不予理会",
    "example": "Please overlook it."
  },
  {
    "word": "overweight",
    "phonetic": "[əʊvəˈweɪt]",
    "root": "over-(过度/在上) + weight(重重量)",
    "meaning": "太胖的,超重的",
    "example": "It is very overweight."
  },
  {
    "word": "owe",
    "phonetic": "[əʊ]",
    "root": "owe (欠（债等）)",
    "meaning": "欠（债等）",
    "example": "We owe it."
  },
  {
    "word": "own",
    "phonetic": "[əʊn]",
    "root": "own (自己的 v. 拥有 所有)",
    "meaning": "自己的 v. 拥有,所有",
    "example": "It looks own."
  },
  {
    "word": "owner",
    "phonetic": "[ˈəʊnə(r)]",
    "root": "own(自己的) + -er(人/物/工具)",
    "meaning": "物主所有人",
    "example": "I like the owner."
  },
  {
    "word": "ownership",
    "phonetic": "[ˈəʊnəʃɪp]",
    "root": "owner(拥有者所有者) + -ship(身份/关系/状态)",
    "meaning": "所有制",
    "example": "I like the ownership."
  },
  {
    "word": "oxygen",
    "phonetic": "[ˈɔksɪdʒ(ə)n]",
    "root": "oxygen (氧氧气)",
    "meaning": "氧氧气",
    "example": "Look at the oxygen."
  },
  {
    "word": "pace",
    "phonetic": "[peɪs]",
    "root": "pace (步子节奏)",
    "meaning": "步子节奏",
    "example": "I like the pace."
  },
  {
    "word": "pacific",
    "phonetic": "[pəˈsɪfɪk]",
    "root": "pacific (太平洋的)",
    "meaning": "太平洋的",
    "example": "This is very pacific."
  },
  {
    "word": "pack",
    "phonetic": "[pæk]",
    "root": "pack (包 捆 （猎犬野兽的）一)",
    "meaning": "包,捆;（猎犬野兽的）一群 v.(为运输或储存而)打包",
    "example": "I can see the pack."
  },
  {
    "word": "package",
    "phonetic": "[ˈpækɪdʒ]",
    "root": "pack(打包 打行李) + -age(名词（行为/状态）)",
    "meaning": "（尤指包装好或密封的容器）一包一袋一盒",
    "example": "This is the package."
  },
  {
    "word": "packet",
    "phonetic": "[ˈpækɪt]",
    "root": "packet (小包裹袋)",
    "meaning": "小包裹袋",
    "example": "Look at the packet."
  },
  {
    "word": "paddle",
    "phonetic": "[ˈpæd(ə)l]",
    "root": "paddle (桨状物蹼)",
    "meaning": "桨状物蹼",
    "example": "This is the paddle."
  },
  {
    "word": "page",
    "phonetic": "[peɪdʒ]",
    "root": "page (页页码)",
    "meaning": "页页码",
    "example": "I like the page."
  },
  {
    "word": "pain",
    "phonetic": "[peɪn]",
    "root": "pain (疼痛疼)",
    "meaning": "疼痛疼",
    "example": "This is the pain."
  },
  {
    "word": "painful",
    "phonetic": "[ˈpeɪnfʊl]",
    "root": "pain(疼痛 疼) + -ful(充满...的)",
    "meaning": "使痛的使痛苦的",
    "example": "It is painful."
  },
  {
    "word": "paint",
    "phonetic": "[peɪnt]",
    "root": "paint (油漆 vt.油漆 粉刷 )",
    "meaning": "油漆 vt.油漆,粉刷,绘画",
    "example": "This is the paint."
  },
  {
    "word": "painter",
    "phonetic": "[ˈpeɪntə(r)]",
    "root": "paint(画画) + -er(人/物/工具)",
    "meaning": "绘画者,（油）画家",
    "example": "I like the painter."
  },
  {
    "word": "painting",
    "phonetic": "[ˈpeɪntɪŋ]",
    "root": "painting (油画水彩画)",
    "meaning": "油画水彩画",
    "example": "Look at the painting."
  },
  {
    "word": "pair",
    "phonetic": "[peə(r)]",
    "root": "pair (一双一对)",
    "meaning": "一双一对",
    "example": "This is the pair."
  },
  {
    "word": "palace",
    "phonetic": "[ˈpælɪs]",
    "root": "palace (宫宫殿)",
    "meaning": "宫宫殿",
    "example": "Look at the palace."
  },
  {
    "word": "pale",
    "phonetic": "[peɪl]",
    "root": "pale (苍白的灰白的)",
    "meaning": "苍白的灰白的",
    "example": "It looks pale."
  },
  {
    "word": "pan",
    "phonetic": "[pæn]",
    "root": "pan (平底锅)",
    "meaning": "平底锅",
    "example": "I can see the pan."
  },
  {
    "word": "pancake",
    "phonetic": "[ˈpænkeɪk]",
    "root": "pancake (薄煎饼)",
    "meaning": "薄煎饼",
    "example": "I can see the pancake."
  },
  {
    "word": "panda",
    "phonetic": "[ˈpændə]",
    "root": "panda (熊猫)",
    "meaning": "熊猫",
    "example": "The panda eats bamboo."
  },
  {
    "word": "panic",
    "phonetic": "[ˈpænɪk]",
    "root": "pan(平底锅) + -ic(...的)",
    "meaning": "/ v.惊慌,恐慌,惶恐不安",
    "example": "It is panic."
  },
  {
    "word": "paper",
    "phonetic": "[ˈpeɪpə(r)]",
    "root": "paper (纸报纸)",
    "meaning": "纸报纸",
    "example": "Look at the paper."
  },
  {
    "word": "paperwork",
    "phonetic": "[ˈpeɪpəwɜːk]",
    "root": "paperwork (日常文书工作)",
    "meaning": "日常文书工作",
    "example": "I can see the paperwork."
  },
  {
    "word": "paragraph",
    "phonetic": "[ˈpærəɡrɑːf; (US) ˈpærəgræf]",
    "root": "paragraph (（文章的）段落)",
    "meaning": "（文章的）段落",
    "example": "This is the paragraph."
  },
  {
    "word": "parcel",
    "phonetic": "[ˈpɑːs(ə)l]",
    "root": "parcel (包裹)",
    "meaning": "包裹",
    "example": "I can see the parcel."
  },
  {
    "word": "pardon",
    "phonetic": "[ˈpɑːd(ə)n]",
    "root": "pardon (原谅 宽恕 对不起)",
    "meaning": "原谅,宽恕,对不起",
    "example": "This is the pardon."
  },
  {
    "word": "parent",
    "phonetic": "[ˈpeərənt]",
    "root": "parent (父(母)双亲)",
    "meaning": "父(母)双亲",
    "example": "This is the parent."
  },
  {
    "word": "paris",
    "phonetic": "[ˈpærɪs]",
    "root": "paris (巴黎)",
    "meaning": "巴黎",
    "example": "I like the paris."
  },
  {
    "word": "park",
    "phonetic": "[ˈpærɪs]",
    "root": "park (公园)",
    "meaning": "公园",
    "example": "We play in the park."
  },
  {
    "word": "parking",
    "phonetic": "[ˈpɑːkɪŋ]",
    "root": "parking (停车)",
    "meaning": "停车",
    "example": "Look at the parking."
  },
  {
    "word": "parrot",
    "phonetic": "[ˈpærət]",
    "root": "parrot (鹦鹉)",
    "meaning": "鹦鹉",
    "example": "The parrot can talk."
  },
  {
    "word": "part",
    "phonetic": "[pɑːt]",
    "root": "part (部分成分角色部件零件 a)",
    "meaning": "部分成分角色部件零件 a. 局部的部分的 v. 分离分开分割",
    "example": "I like the part."
  },
  {
    "word": "participate",
    "phonetic": "[pɑːˈtɪsɪpeɪt]",
    "root": "词根 part(部分)",
    "meaning": "参加参与",
    "example": "You can participate it."
  },
  {
    "word": "particular",
    "phonetic": "[pəˈtɪkjʊlə(r)]",
    "root": "词根 part(部分)",
    "meaning": "特殊的个别的",
    "example": "This is very particular."
  },
  {
    "word": "partly",
    "phonetic": "[ˈpɑːtlɪ]",
    "root": "part(部分) + -ly(副词（...地）)",
    "meaning": "部分地,在一定程度上",
    "example": "He did it partly."
  },
  {
    "word": "partner",
    "phonetic": "[ˈpɑːtnə(r)]",
    "root": "词根 part(部分)",
    "meaning": "搭档合作者",
    "example": "Look at the partner."
  },
  {
    "word": "part-time",
    "phonetic": "[pɑːt -taɪm]",
    "root": "part + time",
    "meaning": "& ad. 兼职的 部分时间的（地）",
    "example": "It is part-time."
  },
  {
    "word": "pass",
    "phonetic": "[pɑːs; (US) pæs]",
    "root": "pass (传递经过通过)",
    "meaning": "传递经过通过",
    "example": "We pass it."
  },
  {
    "word": "passage",
    "phonetic": "[ˈpæsɪdʒ]",
    "root": "pass(传递) + -age(名词（行为/状态）)",
    "meaning": "（文章等的）一节一段通道走廊",
    "example": "This is the passage."
  },
  {
    "word": "passenger",
    "phonetic": "[ˈpæsɪndʒə(r)]",
    "root": "词根 pass(通过)",
    "meaning": "乘客旅客",
    "example": "This is the passenger."
  },
  {
    "word": "passer-by",
    "phonetic": "['pɑ:sə-baɪ]",
    "root": "passer + by",
    "meaning": "过客过路人",
    "example": "This is the passer-by."
  },
  {
    "word": "passive",
    "phonetic": "[ˈpæsɪv]",
    "root": "pass(传递) + -ive(有...性质的)",
    "meaning": "被动的",
    "example": "It is passive."
  },
  {
    "word": "passport",
    "phonetic": "[ˈpɑːspɔːt; (US) ˈpæ-]",
    "root": "词根 pass(通过)",
    "meaning": "护照",
    "example": "This is the passport."
  },
  {
    "word": "past",
    "phonetic": "[pɑːst; (US) pæst]",
    "root": "past (过 n.过去昔日往事 p)",
    "meaning": "过 n.过去昔日往事 prep. 过…走过某处",
    "example": "He walked past me."
  },
  {
    "word": "patent",
    "phonetic": "[ˈpeɪt(ə)nt; (US) ˈpætnt]",
    "root": "pat(&vt.&n.轻拍) + -ent(...的/人/物)",
    "meaning": "专利权专利证书",
    "example": "Look at the patent."
  },
  {
    "word": "path",
    "phonetic": "[pɑːθ; (US) pæθ]",
    "root": "path (小道小径)",
    "meaning": "小道小径",
    "example": "I can see the path."
  },
  {
    "word": "patient",
    "phonetic": "[ˈpeɪʃ(ə)nt]",
    "root": "patient (病人)",
    "meaning": "病人",
    "example": "I can see the patient."
  },
  {
    "word": "pattern",
    "phonetic": "[ˈpæt(ə)n]",
    "root": "pattern (式样)",
    "meaning": "式样",
    "example": "Look at the pattern."
  },
  {
    "word": "pause",
    "phonetic": "[pɔːz]",
    "root": "pause (& vi. 中止暂停停止)",
    "meaning": "& vi. 中止暂停停止",
    "example": "This is the pause."
  },
  {
    "word": "pea",
    "phonetic": "[piː]",
    "root": "pea (豌豆)",
    "meaning": "豌豆",
    "example": "The peas are green."
  },
  {
    "word": "peace",
    "phonetic": "[piːs]",
    "root": "peace (和平)",
    "meaning": "和平",
    "example": "This is the peace."
  },
  {
    "word": "peaceful",
    "phonetic": "[ˈpiːsfʊl]",
    "root": "peace(和平) + -ful(充满...的)",
    "meaning": "和平的安宁的",
    "example": "It is peaceful."
  },
  {
    "word": "peach",
    "phonetic": "[piːtʃ]",
    "root": "peach (桃子)",
    "meaning": "桃子",
    "example": "I can see the peach."
  },
  {
    "word": "pear",
    "phonetic": "[peə(r)]",
    "root": "pear (梨子梨树)",
    "meaning": "梨子梨树",
    "example": "This is the pear."
  },
  {
    "word": "peasant",
    "phonetic": "[ˈpezənt]",
    "root": "peasant (农民佃农)",
    "meaning": "农民佃农",
    "example": "Look at the peasant."
  },
  {
    "word": "pedestrian",
    "phonetic": "[pɪˈdestrɪən]",
    "root": "词根 ped(脚)",
    "meaning": "步行者行人",
    "example": "I like the pedestrian."
  },
  {
    "word": "pen",
    "phonetic": "[pen]",
    "root": "pen (钢笔笔)",
    "meaning": "钢笔笔",
    "example": "I can see the pen."
  },
  {
    "word": "pencil",
    "phonetic": "[ˈpens(ə)l]",
    "root": "pen(笔) + -cil(小)",
    "meaning": "铅笔",
    "example": "She writes with a pencil."
  },
  {
    "word": "pencil-box",
    "phonetic": "[ˈpens(ə)l -bɔks]",
    "root": "pencil(铅笔) + box(盒子)",
    "meaning": "铅笔盒",
    "example": "My pencils are in the pencil-box."
  },
  {
    "word": "pen-friend",
    "phonetic": "[pen- friend]",
    "root": "pen + friend",
    "meaning": "笔友",
    "example": "This is the pen-friend."
  },
  {
    "word": "pension",
    "phonetic": "[ˈpenʃ(ə)n]",
    "root": "pen(钢笔) + -sion(名词后缀（行为/状态）)",
    "meaning": "养老金",
    "example": "This is the pension."
  },
  {
    "word": "people",
    "phonetic": "[ˈpiːp(ə)l]",
    "root": "people (人人们人民)",
    "meaning": "人人们人民",
    "example": "I like the people."
  },
  {
    "word": "pepper",
    "phonetic": "[ˈpepə(r)]",
    "root": "pepper (胡椒粉)",
    "meaning": "胡椒粉",
    "example": "This is the pepper."
  },
  {
    "word": "per",
    "phonetic": "[pə(r)]",
    "root": "per (每每一)",
    "meaning": "每每一",
    "example": "It costs ten yuan per kilo."
  },
  {
    "word": "percent",
    "phonetic": "[pəˈsent]",
    "root": "percent (百分之……)",
    "meaning": "百分之……",
    "example": "I can see the percent."
  },
  {
    "word": "percentage",
    "phonetic": "[pəˈsentədʒ]",
    "root": "percent(百分之……) + -age(名词（行为/状态）)",
    "meaning": "百分率",
    "example": "This is the percentage."
  },
  {
    "word": "perfect",
    "phonetic": "[kwestʃəˈneə(r)]",
    "root": "perfect (完美的极好的)",
    "meaning": "完美的极好的",
    "example": "This is very perfect."
  },
  {
    "word": "perform",
    "phonetic": "[pəˈfɔːm]",
    "root": "perform (表演履行行动)",
    "meaning": "表演履行行动",
    "example": "We perform it."
  },
  {
    "word": "performance",
    "phonetic": "[pəˈfɔːm]",
    "root": "perform(表演履行行动) + -ance(名词（性质/状态）)",
    "meaning": "演出表演",
    "example": "Look at the performance."
  },
  {
    "word": "performer",
    "phonetic": "[pəˈfɔːmə(r)]",
    "root": "perform(表演履行行动) + -er(人/物/工具)",
    "meaning": "表演者执行者",
    "example": "This is the performer."
  },
  {
    "word": "perfume",
    "phonetic": "[ˈpɜːfjuːm]",
    "root": "perfume (香水)",
    "meaning": "香水",
    "example": "Look at the perfume."
  },
  {
    "word": "perhaps",
    "phonetic": "[pəˈhæps]",
    "root": "perhaps (可能或)",
    "meaning": "可能或",
    "example": "She spoke perhaps."
  },
  {
    "word": "period",
    "phonetic": "[ˈpɪərɪəd]",
    "root": "period (时期时代)",
    "meaning": "时期时代",
    "example": "I can see the period."
  },
  {
    "word": "permanent",
    "phonetic": "[ˈpɜːmənənt]",
    "root": "permanent (永久的永恒的)",
    "meaning": "永久的永恒的",
    "example": "It looks permanent."
  },
  {
    "word": "permission",
    "phonetic": "[pəˈmɪʃ(ə)n]",
    "root": "permission (允许 许可 同意)",
    "meaning": "允许,许可,同意",
    "example": "I like the permission."
  },
  {
    "word": "permit",
    "phonetic": "[pəˈmɪt]",
    "root": "permit (许可 允许 执照 n.许)",
    "meaning": "许可,允许;执照 n.许可证",
    "example": "Please permit it."
  },
  {
    "word": "person",
    "phonetic": "[ˈpɜːs(ə)n]",
    "root": "person (人)",
    "meaning": "人",
    "example": "I can see the person."
  },
  {
    "word": "personal",
    "phonetic": "[ˈpɜːsən(ə)l]",
    "root": "person(人) + -al(...的)",
    "meaning": "个人的私人的",
    "example": "It is very personal."
  },
  {
    "word": "personnel",
    "phonetic": "[pɜːsəˈnel]",
    "root": "personnel (全体人员职员)",
    "meaning": "全体人员职员",
    "example": "Look at the personnel."
  },
  {
    "word": "personally",
    "phonetic": "[ˈpɜːsənəlɪ]",
    "root": "personal(私人的 个人的) + -ly(副词（...地）)",
    "meaning": "就自己而言",
    "example": "She spoke personally."
  },
  {
    "word": "persuade",
    "phonetic": "[ˈpɜːsənəlɪ]",
    "root": "persuade (说服劝说)",
    "meaning": "说服劝说",
    "example": "Please persuade it."
  },
  {
    "word": "pest",
    "phonetic": "[pest]",
    "root": "pest (害虫)",
    "meaning": "害虫",
    "example": "This is the pest."
  },
  {
    "word": "pet",
    "phonetic": "[pet]",
    "root": "pet (宠物爱畜)",
    "meaning": "宠物爱畜",
    "example": "I like the pet."
  },
  {
    "word": "petrol",
    "phonetic": "[ˈpetr(ə)l]",
    "root": "petrol (石油)",
    "meaning": "石油",
    "example": "Look at the petrol."
  },
  {
    "word": "phone-booth",
    "phonetic": "[fəʊn-buːð]",
    "root": "phone + booth",
    "meaning": "公用电话间",
    "example": "I like the phone-booth."
  },
  {
    "word": "photograph",
    "phonetic": "[ˈfəʊtəɡrɑːf; (US) -ɡræf]",
    "root": "photograph (照片)",
    "meaning": "照片",
    "example": "Look at the photograph."
  },
  {
    "word": "photographer",
    "phonetic": "[fəˈtɔɡrəfə(r)]",
    "root": "photograph(照片) + -er(人/物/工具)",
    "meaning": "摄影师",
    "example": "I can see the photographer."
  },
  {
    "word": "phrase",
    "phonetic": "[freɪz]",
    "root": "phrase (短语习惯用语)",
    "meaning": "短语习惯用语",
    "example": "I can see the phrase."
  },
  {
    "word": "physical",
    "phonetic": "[ˈfɪzɪk(ə)l]",
    "root": "physical (身体的物理的)",
    "meaning": "身体的物理的",
    "example": "It is physical."
  },
  {
    "word": "physician",
    "phonetic": "[fɪˈzɪʃ(ə)n]",
    "root": "physician ((有行医执照的)医生)",
    "meaning": "(有行医执照的)医生",
    "example": "This is the physician."
  },
  {
    "word": "physicist",
    "phonetic": "[ˈfɪzɪsɪst]",
    "root": "physicist (物理学家)",
    "meaning": "物理学家",
    "example": "This is the physicist."
  },
  {
    "word": "physics",
    "phonetic": "[ˈfɪzɪks]",
    "root": "physics (物理（学）)",
    "meaning": "物理（学）",
    "example": "I like the physics."
  },
  {
    "word": "pianist",
    "phonetic": "[ˈfɪzɪks]",
    "root": "pianist (钢琴家)",
    "meaning": "钢琴家",
    "example": "Look at the pianist."
  },
  {
    "word": "piano",
    "phonetic": "[pɪˈænəʊ]",
    "root": "piano (钢琴)",
    "meaning": "钢琴",
    "example": "I can see the piano."
  },
  {
    "word": "pick",
    "phonetic": "[pɪk]",
    "root": "pick (拾起采集挑选)",
    "meaning": "拾起采集挑选",
    "example": "We pick it."
  },
  {
    "word": "picnic",
    "phonetic": "[ˈpɪknɪk]",
    "root": "picnic (& v. 野餐)",
    "meaning": "& v. 野餐",
    "example": "This is the picnic."
  },
  {
    "word": "picture",
    "phonetic": "[ˈpɪktʃə(r)]",
    "root": "picture (图片画片照片)",
    "meaning": "图片画片照片",
    "example": "This is the picture."
  },
  {
    "word": "pie",
    "phonetic": "[paɪ]",
    "root": "pie (甜馅饼)",
    "meaning": "甜馅饼",
    "example": "Look at the pie."
  },
  {
    "word": "piece",
    "phonetic": "[paɪ]",
    "root": "piece (一块（片张件…）)",
    "meaning": "一块（片张件…）",
    "example": "This is the piece."
  },
  {
    "word": "pig",
    "phonetic": "[paɪ]",
    "root": "pig (猪)",
    "meaning": "猪",
    "example": "The pig is fat."
  },
  {
    "word": "pile",
    "phonetic": "[paɪ]",
    "root": "pile (堆)",
    "meaning": "堆",
    "example": "This is the pile."
  },
  {
    "word": "pill",
    "phonetic": "[pɪl]",
    "root": "pill (药丸药片)",
    "meaning": "药丸药片",
    "example": "I can see the pill."
  },
  {
    "word": "pillow",
    "phonetic": "[pɪl]",
    "root": "pillow (枕头)",
    "meaning": "枕头",
    "example": "I can see the pillow."
  },
  {
    "word": "pilot",
    "phonetic": "[ˈpaɪlət]",
    "root": "pilot (飞行员)",
    "meaning": "飞行员",
    "example": "Look at the pilot."
  },
  {
    "word": "pin",
    "phonetic": "[pɪn]",
    "root": "pin (别针 v. 别住 钉住)",
    "meaning": "别针 v. 别住, 钉住",
    "example": "I can see the pin."
  },
  {
    "word": "pine",
    "phonetic": "[paɪn]",
    "root": "pine (松树)",
    "meaning": "松树",
    "example": "Look at the pine."
  },
  {
    "word": "pineapple",
    "phonetic": "[ˈpaɪnæp(ə)l]",
    "root": "pineapple (菠萝)",
    "meaning": "菠萝",
    "example": "This is the pineapple."
  },
  {
    "word": "ping-pong",
    "phonetic": "[pɪŋ-pɔɡ]",
    "root": "ping + pong",
    "meaning": "乒乓球",
    "example": "I like the ping-pong."
  },
  {
    "word": "pint",
    "phonetic": "[paɪnt]",
    "root": "pint (（液量单位）品脱)",
    "meaning": "（液量单位）品脱",
    "example": "I like the pint."
  },
  {
    "word": "pioneer",
    "phonetic": "[paɪəˈnɪə(r)]",
    "root": "pioneer (先锋开拓者)",
    "meaning": "先锋开拓者",
    "example": "This is the pioneer."
  },
  {
    "word": "pipe",
    "phonetic": "[paɪp]",
    "root": "pipe (管子输送管)",
    "meaning": "管子输送管",
    "example": "This is the pipe."
  },
  {
    "word": "pity",
    "phonetic": "[ˈpɪtɪ]",
    "root": "pity (怜悯同情)",
    "meaning": "怜悯同情",
    "example": "This is the pity."
  },
  {
    "word": "place",
    "phonetic": "[pleɪs]",
    "root": "place (地方处所 v. 放置安置)",
    "meaning": "地方处所 v. 放置安置安排",
    "example": "I like the place."
  },
  {
    "word": "plain",
    "phonetic": "[pleɪn]",
    "root": "plain (家常的 普通的)",
    "meaning": "家常的 普通的",
    "example": "It looks plain."
  },
  {
    "word": "plan",
    "phonetic": "[plæn]",
    "root": "plan (& v. 计划打算)",
    "meaning": "& v. 计划打算",
    "example": "I can see the plan."
  },
  {
    "word": "plane",
    "phonetic": "[pleɪn]",
    "root": "plane (飞机)",
    "meaning": "飞机",
    "example": "The plane flies high."
  },
  {
    "word": "planet",
    "phonetic": "[ˈplænɪt]",
    "root": "planet (行星)",
    "meaning": "行星",
    "example": "Look at the planet."
  },
  {
    "word": "plant",
    "phonetic": "[plɑːnt; (US) ˈplænt]",
    "root": "plant (种植播种 n. 植物)",
    "meaning": "种植播种 n. 植物",
    "example": "Please plant it."
  },
  {
    "word": "plastic",
    "phonetic": "[ˈplæstɪk]",
    "root": "plastic (塑料的)",
    "meaning": "塑料的",
    "example": "It is very plastic."
  },
  {
    "word": "plate",
    "phonetic": "[pleɪt]",
    "root": "plate (板片牌盘子盆子)",
    "meaning": "板片牌盘子盆子",
    "example": "This is the plate."
  },
  {
    "word": "platform",
    "phonetic": "[ˈplætfɔːm]",
    "root": "platform (讲台 (车站的)月台)",
    "meaning": "讲台,(车站的)月台",
    "example": "I like the platform."
  },
  {
    "word": "play",
    "phonetic": "[pleɪ]",
    "root": "play (玩打（球）游戏播放 n.)",
    "meaning": "玩打（球）游戏播放 n. 玩耍戏剧",
    "example": "We play football."
  },
  {
    "word": "player",
    "phonetic": "[ˈpleɪə(r)]",
    "root": "play(玩) + -er(人/物/工具)",
    "meaning": "比赛者选手",
    "example": "I can see the player."
  },
  {
    "word": "playground",
    "phonetic": "[ˈpleɪgraʊnd]",
    "root": "playground (操场运动场)",
    "meaning": "操场运动场",
    "example": "I like the playground."
  },
  {
    "word": "playmate",
    "phonetic": "[ˈpleɪmeɪt]",
    "root": "playmate (玩伴)",
    "meaning": "玩伴",
    "example": "I can see the playmate."
  },
  {
    "word": "pleasant",
    "phonetic": "[ˈplezənt]",
    "root": "pleasant (令人愉快的舒适的)",
    "meaning": "令人愉快的舒适的",
    "example": "It is very pleasant."
  },
  {
    "word": "please",
    "phonetic": "[pliːz]",
    "root": "please (请 使人高兴 使人满意)",
    "meaning": "请,使人高兴,使人满意",
    "example": "Please sit down."
  },
  {
    "word": "pleased",
    "phonetic": "[pliːzd]",
    "root": "pleased (高兴的)",
    "meaning": "高兴的",
    "example": "It looks pleased."
  },
  {
    "word": "pleasure",
    "phonetic": "[pliːzd]",
    "root": "pleasure (高兴愉快)",
    "meaning": "高兴愉快",
    "example": "I can see the pleasure."
  },
  {
    "word": "plenty",
    "phonetic": "[pliːzd]",
    "root": "plenty (充足大量)",
    "meaning": "充足大量",
    "example": "This is the plenty."
  },
  {
    "word": "plot",
    "phonetic": "[plɔt]",
    "root": "plot (/ n. 故事情节密谋)",
    "meaning": "/ n. 故事情节密谋",
    "example": "We plot it."
  },
  {
    "word": "plug",
    "phonetic": "[plʌɡ]",
    "root": "plug (塞子 vt.（用塞子）把)",
    "meaning": "塞子 vt.（用塞子）把…塞住",
    "example": "This is the plug."
  },
  {
    "word": "plus",
    "phonetic": "[plʌs]",
    "root": "plus (加加上)",
    "meaning": "加加上",
    "example": "Two plus two is four."
  },
  {
    "word": "pocket",
    "phonetic": "[ˈpɔkɪt]",
    "root": "pocket (（衣服的）口袋)",
    "meaning": "（衣服的）口袋",
    "example": "This is the pocket."
  },
  {
    "word": "poem",
    "phonetic": "[ˈpəʊɪm]",
    "root": "poem (诗)",
    "meaning": "诗",
    "example": "I like the poem."
  },
  {
    "word": "poet",
    "phonetic": "[ˈpəʊɪt]",
    "root": "poet (诗人)",
    "meaning": "诗人",
    "example": "This is the poet."
  },
  {
    "word": "point",
    "phonetic": "[pɔɪnt]",
    "root": "point (指指向 n. 点分数)",
    "meaning": "指指向 n. 点分数",
    "example": "I point it."
  },
  {
    "word": "poison",
    "phonetic": "[ˈpɔɪz(ə)n]",
    "root": "poison (毒药)",
    "meaning": "毒药",
    "example": "Look at the poison."
  },
  {
    "word": "poisonous",
    "phonetic": "[ˈpɔɪzənəs]",
    "root": "poison(毒药) + -ous(有...性质的)",
    "meaning": "有毒的致命的",
    "example": "This is very poisonous."
  },
  {
    "word": "pole",
    "phonetic": "[pəʊl]",
    "root": "pole (杆电线杆)",
    "meaning": "杆电线杆",
    "example": "Look at the pole."
  },
  {
    "word": "police",
    "phonetic": "[pəˈliːs]",
    "root": "police (警察警务人员)",
    "meaning": "警察警务人员",
    "example": "This is the police."
  },
  {
    "word": "policy",
    "phonetic": "[ˈpɔlɪsɪ]",
    "root": "policy (政策方针原则)",
    "meaning": "政策方针原则",
    "example": "This is the policy."
  },
  {
    "word": "polish",
    "phonetic": "[ˈpɔlɪsɪ]",
    "root": "polish (擦亮 n.擦光剂 亮光剂)",
    "meaning": "擦亮 n.擦光剂,亮光剂",
    "example": "We polish it."
  },
  {
    "word": "polite",
    "phonetic": "[pəˈlaɪt]",
    "root": "polite (有礼貌的 有教养的)",
    "meaning": "有礼貌的,有教养的",
    "example": "This is very polite."
  },
  {
    "word": "political",
    "phonetic": "[pəˈlɪtɪk(ə)l]",
    "root": "political (政治的)",
    "meaning": "政治的",
    "example": "This is very political."
  },
  {
    "word": "politician",
    "phonetic": "[pɔlɪˈtɪʃ(ə)n]",
    "root": "politician (政治家)",
    "meaning": "政治家",
    "example": "Look at the politician."
  },
  {
    "word": "politics",
    "phonetic": "[ˈpɔlɪtɪks]",
    "root": "politics (政治)",
    "meaning": "政治",
    "example": "I can see the politics."
  },
  {
    "word": "pollute",
    "phonetic": "[pəˈluːt]",
    "root": "pollute (污染)",
    "meaning": "污染",
    "example": "Please pollute it."
  },
  {
    "word": "pollution",
    "phonetic": "[pəˈluːʃ(ə)n]",
    "root": "pollution (污染)",
    "meaning": "污染",
    "example": "This is the pollution."
  },
  {
    "word": "pond",
    "phonetic": "[pɔnd]",
    "root": "pond (池塘)",
    "meaning": "池塘",
    "example": "I can see the pond."
  },
  {
    "word": "pool",
    "phonetic": "[puːl]",
    "root": "pool (水塘水池)",
    "meaning": "水塘水池",
    "example": "Look at the pool."
  },
  {
    "word": "poor",
    "phonetic": "[pʊə(r)]",
    "root": "poor (贫穷可怜不好的 差的)",
    "meaning": "贫穷可怜不好的,差的",
    "example": "It looks poor."
  },
  {
    "word": "popcorn",
    "phonetic": "[ˈpɔpkɔːn]",
    "root": "popcorn (爆米花)",
    "meaning": "爆米花",
    "example": "I can see the popcorn."
  },
  {
    "word": "popular",
    "phonetic": "[ˈpɔpjʊlə(r)]",
    "root": "词根 popul(人民)",
    "meaning": "流行,大众,受欢迎的",
    "example": "This is very popular."
  },
  {
    "word": "population",
    "phonetic": "[pɔpjʊˈleɪʃ(ə)n]",
    "root": "词根 popul(人民)",
    "meaning": "人口人数",
    "example": "I can see the population."
  },
  {
    "word": "pork",
    "phonetic": "[pɔːk]",
    "root": "pork (猪肉)",
    "meaning": "猪肉",
    "example": "My mother cooks pork."
  },
  {
    "word": "porridge",
    "phonetic": "[ˈpɔrɪdʒ; (US) ˈpɔːrɪdʒ]",
    "root": "porridge (稀饭粥)",
    "meaning": "稀饭粥",
    "example": "Look at the porridge."
  },
  {
    "word": "port",
    "phonetic": "[pɔːt]",
    "root": "port (港口码头)",
    "meaning": "港口码头",
    "example": "I can see the port."
  },
  {
    "word": "portable",
    "phonetic": "[ˈpɔːtəb(ə)l]",
    "root": "port(港口码头) + -able(可...的)",
    "meaning": "手提的便携式的",
    "example": "It is portable."
  },
  {
    "word": "porter",
    "phonetic": "[ˈpɔːtə(r)]",
    "root": "port(港口码头) + -er(人/物/工具)",
    "meaning": "（火车站或旅馆处的）搬运工",
    "example": "This is the porter."
  },
  {
    "word": "position",
    "phonetic": "[pəˈzɪʃ(ə)n]",
    "root": "词根 pos(放)",
    "meaning": "位置",
    "example": "I can see the position."
  },
  {
    "word": "possess",
    "phonetic": "[pəˈzɪʃ(ə)n]",
    "root": "词根 pos(放)",
    "meaning": "占有拥有",
    "example": "You can possess it."
  },
  {
    "word": "possession",
    "phonetic": "[pəˈzeʃ(ə)n]",
    "root": "词根 pos(放)",
    "meaning": "所有拥有财产所有物",
    "example": "This is the possession."
  },
  {
    "word": "possibility",
    "phonetic": "[pɔsɪˈbɪlɪtɪ]",
    "root": "词根 pos(放)",
    "meaning": "可能可能性",
    "example": "I like the possibility."
  },
  {
    "word": "possible",
    "phonetic": "[ˈpɔsɪb(ə)l]",
    "root": "词根 pos(放)",
    "meaning": "可能的",
    "example": "This is very possible."
  },
  {
    "word": "post",
    "phonetic": "[pəʊst]",
    "root": "post (邮政邮寄邮件 v. 投寄)",
    "meaning": "邮政邮寄邮件 v. 投寄 邮寄",
    "example": "Look at the post."
  },
  {
    "word": "postage",
    "phonetic": "[ˈpəʊstɪdʒ]",
    "root": "post-(后) + age(年龄)",
    "meaning": "邮费",
    "example": "I like the postage."
  },
  {
    "word": "postbox",
    "phonetic": "[ˈpəʊstbɔks]",
    "root": "post-(后) + box(盒子)",
    "meaning": "邮箱",
    "example": "I like the postbox."
  },
  {
    "word": "postcard",
    "phonetic": "[ˈpəʊstkɑːd]",
    "root": "post-(后) + card(纸牌 卡片)",
    "meaning": "明信片",
    "example": "Look at the postcard."
  },
  {
    "word": "postcode",
    "phonetic": "[ˈpəʊstkəʊd]",
    "root": "post-(后) + code(密码 符号)",
    "meaning": "（英）邮政编码",
    "example": "I can see the postcode."
  },
  {
    "word": "poster",
    "phonetic": "[ˈpəʊstə(r)]",
    "root": "post(邮政 邮寄 邮件) + -er(人/物/工具)",
    "meaning": "(贴在公共场所的大型)招贴广告(画)",
    "example": "I can see the poster."
  },
  {
    "word": "postman",
    "phonetic": "[ˈpəʊstmən]",
    "root": "post-(后) + man(男人)",
    "meaning": "邮递员",
    "example": "This is the postman."
  },
  {
    "word": "postpone",
    "phonetic": "[pəʊstˈpəʊn]",
    "root": "词根 pos(放)",
    "meaning": "推迟延期",
    "example": "You can postpone it."
  },
  {
    "word": "pot",
    "phonetic": "[pɔt]",
    "root": "pot (锅壶瓶罐)",
    "meaning": "锅壶瓶罐",
    "example": "I can see the pot."
  },
  {
    "word": "potato",
    "phonetic": "[pəˈteɪtəʊ]",
    "root": "potato (土豆马铃薯)",
    "meaning": "土豆马铃薯",
    "example": "I like the potato."
  },
  {
    "word": "potential",
    "phonetic": "[pəˈtenʃ(ə)l]",
    "root": "potential (潜在的可能的)",
    "meaning": "潜在的可能的",
    "example": "It looks potential."
  },
  {
    "word": "pound",
    "phonetic": "[pəˈtenʃ(ə)l]",
    "root": "pound (磅英镑)",
    "meaning": "磅英镑",
    "example": "Look at the pound."
  },
  {
    "word": "pour",
    "phonetic": "[pɔː(r)]",
    "root": "pour (倾泻不断流出)",
    "meaning": "倾泻不断流出",
    "example": "I pour it."
  },
  {
    "word": "powder",
    "phonetic": "[ˈpaʊdə(r)]",
    "root": "powder (粉粉末)",
    "meaning": "粉粉末",
    "example": "I can see the powder."
  },
  {
    "word": "power",
    "phonetic": "[ˈpaʊdə(r)]",
    "root": "power (力动力电力)",
    "meaning": "力动力电力",
    "example": "I can see the power."
  },
  {
    "word": "powerful",
    "phonetic": "[ˈpaʊəfʊl]",
    "root": "power(力动力电力) + -ful(充满...的)",
    "meaning": "效力大的强有力的强大的",
    "example": "It is very powerful."
  },
  {
    "word": "practical",
    "phonetic": "[ˈpræktɪk(ə)l]",
    "root": "practical (实际的适用的)",
    "meaning": "实际的适用的",
    "example": "This is very practical."
  },
  {
    "word": "prairie",
    "phonetic": "[ˈpreərɪ]",
    "root": "prairie (大草原)",
    "meaning": "大草原",
    "example": "Look at the prairie."
  },
  {
    "word": "pray",
    "phonetic": "[preɪ]",
    "root": "pray (祈祷祈求)",
    "meaning": "祈祷祈求",
    "example": "You can pray it."
  },
  {
    "word": "prayer",
    "phonetic": "[preə(r)]",
    "root": "pray(祈祷祈求) + -er(人/物/工具)",
    "meaning": "祈祷",
    "example": "I like the prayer."
  },
  {
    "word": "precious",
    "phonetic": "[ˈpreʃəs]",
    "root": "precious (宝贵的 珍贵的)",
    "meaning": "宝贵的, 珍贵的",
    "example": "It is very precious."
  },
  {
    "word": "precise",
    "phonetic": "[prɪˈsaɪs]",
    "root": "precise (准确 精确的 确切的)",
    "meaning": "准确,精确的,确切的",
    "example": "It is precise."
  },
  {
    "word": "predict",
    "phonetic": "[prɪˈdɪkt]",
    "root": "predict (预言预告预报)",
    "meaning": "预言预告预报",
    "example": "We predict it."
  },
  {
    "word": "prefer",
    "phonetic": "[prɪˈfɜː(r)]",
    "root": "prefer (宁愿（选择） 更喜欢)",
    "meaning": "宁愿（选择）,更喜欢",
    "example": "I prefer it."
  },
  {
    "word": "preference",
    "phonetic": "[ˈprefərəns]",
    "root": "prefer(宁愿（选择）更喜欢) + -ence(名词（性质/状态）)",
    "meaning": "选择趋向",
    "example": "I like the preference."
  },
  {
    "word": "pregnant",
    "phonetic": "[ˈpreɡnənt]",
    "root": "pregnant (怀孕的)",
    "meaning": "怀孕的",
    "example": "This is very pregnant."
  },
  {
    "word": "prejudice",
    "phonetic": "[ˈpredʒʊdɪs]",
    "root": "prejudice (偏见成见)",
    "meaning": "偏见成见",
    "example": "I can see the prejudice."
  },
  {
    "word": "premier",
    "phonetic": "[ˈpremɪə(r); (US) priːˈmɪər]",
    "root": "premier (首相总理)",
    "meaning": "首相总理",
    "example": "Look at the premier."
  },
  {
    "word": "preparation",
    "phonetic": "[prepəˈreɪʃ(ə)n]",
    "root": "preparation (准备)",
    "meaning": "准备",
    "example": "I like the preparation."
  },
  {
    "word": "prepare",
    "phonetic": "[prɪˈpeə(r)]",
    "root": "prepare (准备 预备 调制 配制)",
    "meaning": "准备,预备,调制,配制",
    "example": "Please prepare it."
  },
  {
    "word": "prescription",
    "phonetic": "[prɪˈskrɪpʃ(ə)n]",
    "root": "prescription (处方药方)",
    "meaning": "处方药方",
    "example": "This is the prescription."
  },
  {
    "word": "present",
    "phonetic": "[ˈprez(ə)nt]",
    "root": "present (出现的出席的 n. 礼物)",
    "meaning": "出现的出席的 n. 礼物赠品 vt. 呈奉奉送",
    "example": "All students are present."
  },
  {
    "word": "presentation",
    "phonetic": "[prezənˈteɪʃ(ə)n; (US) priːzenˈteʃn]",
    "root": "present(/gift / gift) + -ation(名词后缀（行为/状态）)",
    "meaning": "演示演出",
    "example": "This is the presentation."
  },
  {
    "word": "preserve",
    "phonetic": "[prezənˈteɪʃ(ə)n; (US) priːzenˈteʃn]",
    "root": "pre-(前/预先) + serve(上（酒菜等）开（饭）服务)",
    "meaning": "保护保留保存",
    "example": "I preserve it."
  },
  {
    "word": "president",
    "phonetic": "[ˈprezɪdənt]",
    "root": "president (总统主席)",
    "meaning": "总统主席",
    "example": "Look at the president."
  },
  {
    "word": "press",
    "phonetic": "[ˈprezɪdənt]",
    "root": "press (压 按 n.新闻界 出版)",
    "meaning": "压,按 n.新闻界,出版社",
    "example": "Please press it."
  },
  {
    "word": "pressure",
    "phonetic": "[ˈpreʃə(r)]",
    "root": "press(按压) + -ure(名词)",
    "meaning": "压迫,压力,压强",
    "example": "I can see the pressure."
  },
  {
    "word": "pretend",
    "phonetic": "[ˈpreʃə(r)]",
    "root": "pre-(前/预先) + tend(往往会常常就倾向趋于)",
    "meaning": "假装装作",
    "example": "You can pretend it."
  },
  {
    "word": "pretty",
    "phonetic": "[ˈprɪtɪ]",
    "root": "pretty (漂亮的俊俏的)",
    "meaning": "漂亮的俊俏的",
    "example": "It looks pretty."
  },
  {
    "word": "prevent",
    "phonetic": "[prɪˈvent]",
    "root": "pre-(前/预先) + vent(排放口 通风口 vt. )",
    "meaning": "防止, 预防",
    "example": "I prevent it."
  },
  {
    "word": "preview",
    "phonetic": "[ˈpriːvjuː]",
    "root": "pre-(前/预先) + view(看法 见解 风景 景色)",
    "meaning": "预习;试演;预展",
    "example": "I preview it."
  },
  {
    "word": "price",
    "phonetic": "[praɪs]",
    "root": "price (价格价钱)",
    "meaning": "价格价钱",
    "example": "I can see the price."
  },
  {
    "word": "pride",
    "phonetic": "[praɪd]",
    "root": "pride (自豪骄傲)",
    "meaning": "自豪骄傲",
    "example": "Look at the pride."
  },
  {
    "word": "primary",
    "phonetic": "[ˈpraɪmərɪ]",
    "root": "词根 prim(第一)",
    "meaning": "初等的初级的",
    "example": "It looks primary."
  },
  {
    "word": "primitive",
    "phonetic": "[ˈprɪmɪtɪv]",
    "root": "词根 prim(第一)",
    "meaning": "原始的远古的",
    "example": "It is primitive."
  },
  {
    "word": "principle",
    "phonetic": "[ˈprɪnsɪp(ə)l]",
    "root": "principle (道德原则法则)",
    "meaning": "道德原则法则",
    "example": "Look at the principle."
  },
  {
    "word": "print",
    "phonetic": "[prɪnt]",
    "root": "print (印刷)",
    "meaning": "印刷",
    "example": "We print it."
  },
  {
    "word": "printer",
    "phonetic": "[ˈprɪntə(r)]",
    "root": "print(印刷印制) + -er(人/物/工具)",
    "meaning": "打印机",
    "example": "This is the printer."
  },
  {
    "word": "printing",
    "phonetic": "[ˈprɪntɪŋ]",
    "root": "printing (印刷印刷术)",
    "meaning": "印刷印刷术",
    "example": "I can see the printing."
  },
  {
    "word": "prison",
    "phonetic": "[ˈprɪz(ə)n]",
    "root": "prison (监狱)",
    "meaning": "监狱",
    "example": "I like the prison."
  },
  {
    "word": "prisoner",
    "phonetic": "[ˈprɪznə(r)]",
    "root": "prison(监狱) + -er(人/物/工具)",
    "meaning": "囚犯",
    "example": "Look at the prisoner."
  },
  {
    "word": "private",
    "phonetic": "[ˈpraɪvɪt]",
    "root": "private (私人的)",
    "meaning": "私人的",
    "example": "It is private."
  },
  {
    "word": "prize",
    "phonetic": "[praɪz]",
    "root": "prize (奖赏奖品)",
    "meaning": "奖赏奖品",
    "example": "This is the prize."
  },
  {
    "word": "probable",
    "phonetic": "[ˈprɔbəb(ə)l]",
    "root": "词根 prob(测试/证明)",
    "meaning": "很可能,很有希望的",
    "example": "It is probable."
  },
  {
    "word": "probably",
    "phonetic": "[ˈprɔbəb(ə)lɪ]",
    "root": "词根 prob(测试/证明)",
    "meaning": "很可能大概",
    "example": "He ran probably."
  },
  {
    "word": "problem",
    "phonetic": "[ˈprɔbləm]",
    "root": "词根 prob(测试/证明)",
    "meaning": "问题难题",
    "example": "I like the problem."
  },
  {
    "word": "procedure",
    "phonetic": "[prəˈsiːdʒə(r)]",
    "root": "procedure (程序 手续 待遇)",
    "meaning": "程序,手续,待遇",
    "example": "I like the procedure."
  },
  {
    "word": "process",
    "phonetic": "[ˈprəʊses; (US) ˈprɔses]",
    "root": "process (/ v. 过程 加工 处)",
    "meaning": "/ v. 过程,加工,处理",
    "example": "I like the process."
  },
  {
    "word": "produce",
    "phonetic": "[prəˈdjuːs; (US) -ˈduːs]",
    "root": "produce (生产制造)",
    "meaning": "生产制造",
    "example": "I produce it."
  },
  {
    "word": "product",
    "phonetic": "[ˈprɔdʌkt]",
    "root": "product (产品制品)",
    "meaning": "产品制品",
    "example": "I like the product."
  },
  {
    "word": "production",
    "phonetic": "[prəˈdʌkʃ(ə)n]",
    "root": "production (生产制造)",
    "meaning": "生产制造",
    "example": "I can see the production."
  },
  {
    "word": "profession",
    "phonetic": "[prəˈfeʃ(ə)n]",
    "root": "profession (（需要有高等教育学位的）)",
    "meaning": "（需要有高等教育学位的）职业（如医生或律师）",
    "example": "Look at the profession."
  },
  {
    "word": "professor",
    "phonetic": "[prəˈfesə(r)]",
    "root": "professor (教授)",
    "meaning": "教授",
    "example": "I like the professor."
  },
  {
    "word": "profit",
    "phonetic": "[ˈprɔfɪt]",
    "root": "profit (利润收益)",
    "meaning": "利润收益",
    "example": "Look at the profit."
  },
  {
    "word": "progress",
    "phonetic": "[ˈprəʊɡres; (US) ˈprɔɡres]",
    "root": "progress (进步 上进vi.进展 进)",
    "meaning": "进步,上进vi.进展,进行",
    "example": "I can see the progress."
  },
  {
    "word": "prohibit",
    "phonetic": "[prəˈhɪbɪt]",
    "root": "prohibit (禁止)",
    "meaning": "禁止",
    "example": "Please prohibit it."
  },
  {
    "word": "project",
    "phonetic": "[ˈprɔdʒekt]",
    "root": "project (工程)",
    "meaning": "工程",
    "example": "I can see the project."
  },
  {
    "word": "promise",
    "phonetic": "[ˈprɔmɪs]",
    "root": "promise (& vi. 答应允诺)",
    "meaning": "& vi. 答应允诺",
    "example": "I like the promise."
  },
  {
    "word": "promote",
    "phonetic": "[prəˈməʊt]",
    "root": "promote (促进 推动 促销 晋升)",
    "meaning": "促进,推动,促销,晋升",
    "example": "I promote it."
  },
  {
    "word": "pronounce",
    "phonetic": "[prəˈnaʊns]",
    "root": "pronounce (发音)",
    "meaning": "发音",
    "example": "We pronounce it."
  },
  {
    "word": "pronunciation",
    "phonetic": "[prənʌnsɪˈeɪʃ(ə)n]",
    "root": "pronunciation (发音)",
    "meaning": "发音",
    "example": "I can see the pronunciation."
  },
  {
    "word": "proper",
    "phonetic": "[ˈprɔpə(r)]",
    "root": "proper (恰当的合适的)",
    "meaning": "恰当的合适的",
    "example": "It is very proper."
  },
  {
    "word": "properly",
    "phonetic": "[ˈprɔpəlɪ]",
    "root": "proper(恰当的合适的) + -ly(副词（...地）)",
    "meaning": "适当地",
    "example": "She spoke properly."
  },
  {
    "word": "protect",
    "phonetic": "[prəˈtekt]",
    "root": "protect (保护)",
    "meaning": "保护",
    "example": "Please protect it."
  },
  {
    "word": "protection",
    "phonetic": "[prəˈtekʃ(ə)n]",
    "root": "protection (保护)",
    "meaning": "保护",
    "example": "I can see the protection."
  },
  {
    "word": "proud",
    "phonetic": "[praʊd]",
    "root": "proud (自豪的骄傲的)",
    "meaning": "自豪的骄傲的",
    "example": "It is very proud."
  },
  {
    "word": "prove",
    "phonetic": "[pruːv]",
    "root": "prove (证明)",
    "meaning": "证明",
    "example": "I prove it."
  },
  {
    "word": "provide",
    "phonetic": "[prəˈvaɪd]",
    "root": "词根 prov(测试/证明)",
    "meaning": "提供",
    "example": "We provide it."
  },
  {
    "word": "province",
    "phonetic": "[ˈprɔvɪns]",
    "root": "词根 prov(测试/证明)",
    "meaning": "省",
    "example": "Look at the province."
  },
  {
    "word": "psychology",
    "phonetic": "[saɪˈkɔlədʒɪ]",
    "root": "词根 psych(心理)",
    "meaning": "心理学",
    "example": "I can see the psychology."
  },
  {
    "word": "pub",
    "phonetic": "[pʌb]",
    "root": "pub (酒店酒吧)",
    "meaning": "酒店酒吧",
    "example": "I can see the pub."
  },
  {
    "word": "public",
    "phonetic": "[ˈpʌblɪk]",
    "root": "public (公共 公众的 n. 公众)",
    "meaning": "公共,公众的 n. 公众",
    "example": "This is very public."
  },
  {
    "word": "publicly",
    "phonetic": "[ˈpʌblɪklɪ]",
    "root": "public(公共的公众的) + -ly(副词（...地）)",
    "meaning": "当众公开地",
    "example": "They worked publicly."
  },
  {
    "word": "publish",
    "phonetic": "[ˈpʌblɪʃ]",
    "root": "publish (出版发行)",
    "meaning": "出版发行",
    "example": "It is publish."
  },
  {
    "word": "pulse",
    "phonetic": "[pʌls]",
    "root": "pulse (脉搏（光能量波等的）脉动)",
    "meaning": "脉搏（光能量波等的）脉动搏动",
    "example": "I can see the pulse."
  },
  {
    "word": "pump",
    "phonetic": "[ˈpʌmp]",
    "root": "pump (用泵抽水)",
    "meaning": "用泵抽水",
    "example": "Look at the pump."
  },
  {
    "word": "punctual",
    "phonetic": "[ˈpʌŋktjʊəl]",
    "root": "punctual (准时的)",
    "meaning": "准时的",
    "example": "It looks punctual."
  },
  {
    "word": "punctuate",
    "phonetic": "[ˈpʌŋktjʊeɪt]",
    "root": "punctuate (加标点)",
    "meaning": "加标点",
    "example": "Please punctuate it."
  },
  {
    "word": "punish",
    "phonetic": "[ˈpʌnɪʃ]",
    "root": "punish (惩罚处罚)",
    "meaning": "惩罚处罚",
    "example": "We punish it."
  },
  {
    "word": "punishment",
    "phonetic": "[ˈpʌnɪʃmənt]",
    "root": "punish(惩罚处罚) + -ment(名词（行为/结果）)",
    "meaning": "惩罚",
    "example": "I like the punishment."
  },
  {
    "word": "pupil",
    "phonetic": "[ˈpjuːpɪl]",
    "root": "pupil (（小）学生)",
    "meaning": "（小）学生",
    "example": "This is the pupil."
  },
  {
    "word": "purchase",
    "phonetic": "[ˈpɜːtʃəs]",
    "root": "purchase (购买采购)",
    "meaning": "购买采购",
    "example": "We purchase it."
  },
  {
    "word": "pure",
    "phonetic": "[pjʊə(r)]",
    "root": "pure (纯的 不掺杂的)",
    "meaning": "纯的, 不掺杂的",
    "example": "It is very pure."
  },
  {
    "word": "purple",
    "phonetic": "[ˈpɜːp(ə)l]",
    "root": "purple (/ a. 紫色)",
    "meaning": "/ a. 紫色",
    "example": "It is very purple."
  },
  {
    "word": "purpose",
    "phonetic": "[ˈpɜːpəs]",
    "root": "purpose (目的意图)",
    "meaning": "目的意图",
    "example": "This is the purpose."
  },
  {
    "word": "purse",
    "phonetic": "[pɜːs]",
    "root": "purse (钱包)",
    "meaning": "钱包",
    "example": "She lost her purse."
  },
  {
    "word": "push",
    "phonetic": "[pʊʃ]",
    "root": "push (& v. 推)",
    "meaning": "& v. 推",
    "example": "This is the push."
  },
  {
    "word": "puzzle",
    "phonetic": "[ˈpʌz(ə)l]",
    "root": "puzzle (难题 （字画）谜)",
    "meaning": "难题,（字画）谜",
    "example": "This is the puzzle."
  },
  {
    "word": "puzzled",
    "phonetic": "[ˈpʌz(ə)l]",
    "root": "puzzled (迷惑的困惑的)",
    "meaning": "迷惑的困惑的",
    "example": "It looks puzzled."
  },
  {
    "word": "pyramid",
    "phonetic": "[ˈpɪrəmɪd]",
    "root": "pyramid (角锥形金字塔)",
    "meaning": "角锥形金字塔",
    "example": "Look at the pyramid."
  },
  {
    "word": "quake",
    "phonetic": "[kweɪk]",
    "root": "quake (& v. 震动颤抖)",
    "meaning": "& v. 震动颤抖",
    "example": "I like the quake."
  },
  {
    "word": "qualification",
    "phonetic": "[kwɔlɪfɪˈkeɪʃ(ə)n]",
    "root": "qualification (资格学历)",
    "meaning": "资格学历",
    "example": "I like the qualification."
  },
  {
    "word": "quality",
    "phonetic": "[ˈkwɔlɪtɪ]",
    "root": "quality (质量性质)",
    "meaning": "质量性质",
    "example": "I like the quality."
  },
  {
    "word": "quantity",
    "phonetic": "[ˈkwɔntətɪ]",
    "root": "quantity (量数)",
    "meaning": "量数",
    "example": "I like the quantity."
  },
  {
    "word": "quarrel",
    "phonetic": "[ˈkwɔrəl; (US) ˈkwɔːrəl]",
    "root": "quarrel (争吵吵架)",
    "meaning": "争吵吵架",
    "example": "I quarrel it."
  },
  {
    "word": "quarter",
    "phonetic": "[ˈkwɔːtə(r)]",
    "root": "quart(夸脱(=2品脱)) + -er(人/物/工具)",
    "meaning": "四分之一一刻钟",
    "example": "Look at the quarter."
  },
  {
    "word": "queen",
    "phonetic": "[kwiːn]",
    "root": "queen (皇后女王)",
    "meaning": "皇后女王",
    "example": "This is the queen."
  },
  {
    "word": "question",
    "phonetic": "[ˈkwestʃ(ə)n]",
    "root": "词根 quest(询问)",
    "meaning": "询问 n. 问题",
    "example": "You can question it."
  },
  {
    "word": "questionnaire",
    "phonetic": "[kwestʃəˈneə(r)]",
    "root": "词根 quest(询问)",
    "meaning": "调查表问卷",
    "example": "I like the questionnaire."
  },
  {
    "word": "queue",
    "phonetic": "[kjuː]",
    "root": "queue (行列长队)",
    "meaning": "行列长队",
    "example": "I can see the queue."
  },
  {
    "word": "quick",
    "phonetic": "[kwɪk]",
    "root": "quick (快敏捷的急剧的 ad. )",
    "meaning": "快敏捷的急剧的 ad. 快地敏捷地急剧地",
    "example": "This is very quick."
  },
  {
    "word": "quiet",
    "phonetic": "[ˈkwaɪət]",
    "root": "quiet (安静的寂静的)",
    "meaning": "安静的寂静的",
    "example": "It is very quiet."
  },
  {
    "word": "quilt",
    "phonetic": "[kwɪlt]",
    "root": "quilt (被子被状物)",
    "meaning": "被子被状物",
    "example": "I can see the quilt."
  },
  {
    "word": "quit",
    "phonetic": "[kwɪt]",
    "root": "quit (离任离校戒掉)",
    "meaning": "离任离校戒掉",
    "example": "Please quit it."
  },
  {
    "word": "quite",
    "phonetic": "[kwaɪt]",
    "root": "quite (完全十分)",
    "meaning": "完全十分",
    "example": "The task is quite easy."
  },
  {
    "word": "quiz",
    "phonetic": "[kwɪz]",
    "root": "quiz (测验小型考试)",
    "meaning": "测验小型考试",
    "example": "I can see the quiz."
  },
  {
    "word": "rabbit",
    "phonetic": "[ˈræbɪt]",
    "root": "rabbit (兔家兔)",
    "meaning": "兔家兔",
    "example": "This is the rabbit."
  },
  {
    "word": "race",
    "phonetic": "[reɪs]",
    "root": "race (种族民族 v. （速度）)",
    "meaning": "种族民族 v. （速度）竞赛比赛 n. 赛跑竞赛",
    "example": "I can see the race."
  },
  {
    "word": "racial",
    "phonetic": "[ˈreɪʃ(ə)l]",
    "root": "racial (种族的)",
    "meaning": "种族的",
    "example": "It is very racial."
  },
  {
    "word": "radiation",
    "phonetic": "[reɪdɪˈeɪʃ(ə)n]",
    "root": "radiation (放射放射物)",
    "meaning": "放射放射物",
    "example": "I can see the radiation."
  },
  {
    "word": "radio",
    "phonetic": "[reɪdɪəʊ]",
    "root": "radio (无线电收音机)",
    "meaning": "无线电收音机",
    "example": "I like the radio."
  },
  {
    "word": "radioactive",
    "phonetic": "[reɪdɪəʊˈæktɪv]",
    "root": "radioactive (放射性的)",
    "meaning": "放射性的",
    "example": "This is very radioactive."
  },
  {
    "word": "radium",
    "phonetic": "[ˈreɪdɪəm]",
    "root": "radium (镭)",
    "meaning": "镭",
    "example": "Look at the radium."
  },
  {
    "word": "rag",
    "phonetic": "[ræɡ]",
    "root": "rag (破布抹布)",
    "meaning": "破布抹布",
    "example": "Look at the rag."
  },
  {
    "word": "rail",
    "phonetic": "[reɪl]",
    "root": "rail (铁路)",
    "meaning": "铁路",
    "example": "This is the rail."
  },
  {
    "word": "railway",
    "phonetic": "[ˈreɪlweɪ]",
    "root": "railway (铁路铁道)",
    "meaning": "铁路铁道",
    "example": "I can see the railway."
  },
  {
    "word": "rain",
    "phonetic": "[reɪn]",
    "root": "rain (雨雨水 vi. 下雨)",
    "meaning": "雨雨水 vi. 下雨",
    "example": "Look at the rain."
  },
  {
    "word": "rainbow",
    "phonetic": "[ˈreɪnbəʊ]",
    "root": "rainbow (虹彩虹)",
    "meaning": "虹彩虹",
    "example": "This is the rainbow."
  },
  {
    "word": "raincoat",
    "phonetic": "[ˈreɪnkəʊt]",
    "root": "rain(雨) + coat(外套)",
    "meaning": "雨衣",
    "example": "Take your raincoat, it is raining."
  },
  {
    "word": "rainfall",
    "phonetic": "[ˈreɪnfɔːl]",
    "root": "rainfall (一场雨 降雨量)",
    "meaning": "一场雨 降雨量",
    "example": "I like the rainfall."
  },
  {
    "word": "rainy",
    "phonetic": "[ˈreɪnɪ]",
    "root": "rainy (下雨的多雨的)",
    "meaning": "下雨的多雨的",
    "example": "This is very rainy."
  },
  {
    "word": "raise",
    "phonetic": "[reɪz]",
    "root": "raise (使升高 饲养)",
    "meaning": "使升高 饲养",
    "example": "I raise it."
  },
  {
    "word": "random",
    "phonetic": "[ˈrændəm]",
    "root": "random (随意 未经事先考虑的)",
    "meaning": "随意,未经事先考虑的",
    "example": "It is random."
  },
  {
    "word": "range",
    "phonetic": "[reɪndʒ]",
    "root": "range (/ v. 变化变动排序)",
    "meaning": "/ v. 变化变动排序",
    "example": "I can see the range."
  },
  {
    "word": "rank",
    "phonetic": "[ræŋk]",
    "root": "rank (职衔军衔)",
    "meaning": "职衔军衔",
    "example": "Look at the rank."
  },
  {
    "word": "rapid",
    "phonetic": "[ˈræpɪd]",
    "root": "rapid (快的迅速的)",
    "meaning": "快的迅速的",
    "example": "It is very rapid."
  },
  {
    "word": "rare",
    "phonetic": "[reə(r)]",
    "root": "rare (罕见的稀有的)",
    "meaning": "罕见的稀有的",
    "example": "It looks rare."
  },
  {
    "word": "rat",
    "phonetic": "[ræt]",
    "root": "rat (老鼠)",
    "meaning": "老鼠",
    "example": "I can see the rat."
  },
  {
    "word": "rate",
    "phonetic": "[reɪt]",
    "root": "rate (/ v. 率评估评价)",
    "meaning": "/ v. 率评估评价",
    "example": "Look at the rate."
  },
  {
    "word": "rather",
    "phonetic": "[ˈrɑːðə; (US) ˈræðər]",
    "root": "rather (相当宁可)",
    "meaning": "相当宁可",
    "example": "He did it rather."
  },
  {
    "word": "raw",
    "phonetic": "[rɔː]",
    "root": "raw (生的 未煮过的 未加工的)",
    "meaning": "生的,未煮过的,未加工的",
    "example": "It is very raw."
  },
  {
    "word": "ray",
    "phonetic": "[reɪ]",
    "root": "ray (光辉光线)",
    "meaning": "光辉光线",
    "example": "This is the ray."
  },
  {
    "word": "razor",
    "phonetic": "[ˈreɪzə(r)]",
    "root": "razor (剃须刀)",
    "meaning": "剃须刀",
    "example": "This is the razor."
  },
  {
    "word": "reach",
    "phonetic": "[riːtʃ]",
    "root": "reach (到达伸手(脚)够到)",
    "meaning": "到达伸手(脚)够到",
    "example": "Please reach it."
  },
  {
    "word": "react",
    "phonetic": "[riːˈækt]",
    "root": "re-(再/重新) + act(法令条例 v. （戏）表)",
    "meaning": "回应过敏起物理化学反应",
    "example": "Please react it."
  },
  {
    "word": "reading",
    "phonetic": "[ʃɜːt]",
    "root": "reading (阅读朗读)",
    "meaning": "阅读朗读",
    "example": "Look at the reading."
  },
  {
    "word": "ready",
    "phonetic": "[ˈredɪ]",
    "root": "ready (准备好的)",
    "meaning": "准备好的",
    "example": "Dinner is ready."
  },
  {
    "word": "real",
    "phonetic": "[riːl]",
    "root": "real (真实的确实的)",
    "meaning": "真实的确实的",
    "example": "It looks real."
  },
  {
    "word": "reality",
    "phonetic": "[rɪˈælɪtɪ]",
    "root": "real(真正的真实的) + -ity(名词（性质/状态）)",
    "meaning": "现实",
    "example": "Look at the reality."
  },
  {
    "word": "really v",
    "phonetic": "[ˈrɪəlɪ]",
    "root": "really v (真正地到底确实)",
    "meaning": "真正地到底确实",
    "example": "She spoke really v."
  },
  {
    "word": "reason",
    "phonetic": "[ˈriːz(ə)n]",
    "root": "reason (评理 劝说n.理由 原因)",
    "meaning": "评理,劝说n.理由,原因",
    "example": "I reason it."
  },
  {
    "word": "reasonable",
    "phonetic": "[ˈriːzənəb(ə)l]",
    "root": "reason(评理 劝说n.理由 原因) + -able(可...的)",
    "meaning": "合乎情理的",
    "example": "It looks reasonable."
  },
  {
    "word": "rebuild",
    "phonetic": "[riːˈbɪld]",
    "root": "re-(再/重新) + build(建立建造建设)",
    "meaning": "重建",
    "example": "Please rebuild it."
  },
  {
    "word": "receipt",
    "phonetic": "[rɪˈsiːt]",
    "root": "receipt (收据)",
    "meaning": "收据",
    "example": "Look at the receipt."
  },
  {
    "word": "receive",
    "phonetic": "[rɪˈsiːv]",
    "root": "receive (收到得到)",
    "meaning": "收到得到",
    "example": "Please receive it."
  },
  {
    "word": "receiver",
    "phonetic": "[rɪˈsiːvə(r)]",
    "root": "receiver (电话听筒)",
    "meaning": "电话听筒",
    "example": "I like the receiver."
  },
  {
    "word": "recent",
    "phonetic": "[ˈriːsənt]",
    "root": "re-(再/重新) + cent((货币)分)",
    "meaning": "近来的最近的",
    "example": "It is recent."
  },
  {
    "word": "reception",
    "phonetic": "[rɪˈsepʃ(ə)n]",
    "root": "reception (接待)",
    "meaning": "接待",
    "example": "I like the reception."
  },
  {
    "word": "receptionist",
    "phonetic": "[rɪˈsepʃənɪst]",
    "root": "reception(接待) + -ist(人（...家/主义者）)",
    "meaning": "接待员",
    "example": "I like the receptionist."
  },
  {
    "word": "recipe",
    "phonetic": "[ˈresɪpɪ]",
    "root": "recipe (烹饪法食谱)",
    "meaning": "烹饪法食谱",
    "example": "This is the recipe."
  },
  {
    "word": "recite",
    "phonetic": "[rɪˈsaɪt]",
    "root": "re-(再/重新) + cite(引用 引证 举例)",
    "meaning": "背诵",
    "example": "You can recite it."
  },
  {
    "word": "recommend",
    "phonetic": "[rekəˈmend]",
    "root": "re-(再/重新) + commend(称赞 表扬 推荐)",
    "meaning": "推荐",
    "example": "I recommend it."
  },
  {
    "word": "record",
    "phonetic": "[ˈrekɔːd; (US) ˈrekərd]",
    "root": "re-(再/重新) + cord(细绳 粗线 索)",
    "meaning": "记录唱片",
    "example": "I can see the record."
  },
  {
    "word": "recorder",
    "phonetic": "[rɪˈkɔːdə(r)]",
    "root": "record(记录唱片) + -er(人/物/工具)",
    "meaning": "录音机",
    "example": "This is the recorder."
  },
  {
    "word": "recover",
    "phonetic": "[rɪˈkʌvə(r)]",
    "root": "re-(再/重新) + cover(覆盖)",
    "meaning": "痊愈恢复",
    "example": "He recovered quickly."
  },
  {
    "word": "recreation",
    "phonetic": "[rekrɪˈeɪʃ(ə)n]",
    "root": "re-(再/重新) + creation(创造 创作物 发明)",
    "meaning": "娱乐消遣",
    "example": "This is the recreation."
  },
  {
    "word": "recycle",
    "phonetic": "[riːˈsaɪk(ə)l]",
    "root": "re-(再/重新) + cycle(骑自行车)",
    "meaning": "回收再循环",
    "example": "Please recycle it."
  },
  {
    "word": "rectangle",
    "phonetic": "[ˈrektæŋɡ(ə)l]",
    "root": "词根 rect(直/正)",
    "meaning": "& a.长方形,长方形的",
    "example": "I like the rectangle."
  },
  {
    "word": "red",
    "phonetic": "[red]",
    "root": "red (红色 a.红色的)",
    "meaning": "红色 a.红色的",
    "example": "This is very red."
  },
  {
    "word": "redirect",
    "phonetic": "[riːdaɪˈrekt]",
    "root": "re-(再/重新) + direct(/ vt. 直接的直达的)",
    "meaning": "使改变使转移",
    "example": "I redirect it."
  },
  {
    "word": "reduce",
    "phonetic": "[rɪˈdjuːs; (US) -ˈduːs]",
    "root": "reduce (减少缩减)",
    "meaning": "减少缩减",
    "example": "You can reduce it."
  },
  {
    "word": "refer",
    "phonetic": "[rɪˈfɜː(r)]",
    "root": "refer (谈到 提到 涉及 有关)",
    "meaning": "谈到,提到,涉及,有关",
    "example": "I refer it."
  },
  {
    "word": "referee",
    "phonetic": "[refəˈriː]",
    "root": "refer(谈到 提到 涉及 有关) + -ee(被...的人)",
    "meaning": "裁判仲裁调解员",
    "example": "Look at the referee."
  },
  {
    "word": "reference",
    "phonetic": "[ˈref(ə)rəns]",
    "root": "refer(谈到 提到 涉及 有关) + -ence(名词（性质/状态）)",
    "meaning": "提到,涉及,谈及,查询",
    "example": "I like the reference."
  },
  {
    "word": "reflect",
    "phonetic": "[rɪˈflekt]",
    "root": "reflect (反映反射)",
    "meaning": "反映反射",
    "example": "We reflect it."
  },
  {
    "word": "reform",
    "phonetic": "[rɪˈfɔːm]",
    "root": "re-(再/重新) + form(表格)",
    "meaning": "/ n. 改革改进改良",
    "example": "Please reform it."
  },
  {
    "word": "refresh",
    "phonetic": "[rɪˈfreʃ]",
    "root": "re-(再/重新) + fresh(新鲜)",
    "meaning": "使恢复精力提醒",
    "example": "Please refresh it."
  },
  {
    "word": "refreshments",
    "phonetic": "[rɪˈfreʃmənt]",
    "root": "refreshments (点心便餐(会议后的)简单)",
    "meaning": "点心便餐(会议后的)简单茶点招待",
    "example": "This is the refreshments."
  },
  {
    "word": "refrigerator",
    "phonetic": "[rɪˈfrɪdʒəreɪtə(r)]",
    "root": "refrigerator (冰箱)",
    "meaning": "冰箱",
    "example": "Look at the refrigerator."
  },
  {
    "word": "refusal",
    "phonetic": "[rɪˈfjuːz(ə)l]",
    "root": "refusal (拒绝)",
    "meaning": "拒绝",
    "example": "Look at the refusal."
  },
  {
    "word": "refuse",
    "phonetic": "[rɪˈfjuːz]",
    "root": "re-(再/重新) + fuse(保险丝 导火线)",
    "meaning": "拒绝不愿",
    "example": "I refuse it."
  },
  {
    "word": "regard",
    "phonetic": "[rɪˈɡɑːd]",
    "root": "词根 reg(统治/规则)",
    "meaning": "把……看作",
    "example": "Please regard it."
  },
  {
    "word": "regards",
    "phonetic": "[rɪˈɡɑːd]",
    "root": "词根 reg(统治/规则)",
    "meaning": "问候致意",
    "example": "Look at the regards."
  },
  {
    "word": "regardless",
    "phonetic": "[rɪˈɡɑːdlɪs]",
    "root": "regard(看待当作) + -less(无...的)",
    "meaning": "不顾不加理会",
    "example": "It is very regardless."
  },
  {
    "word": "register",
    "phonetic": "[ˈredʒɪstə(r)]",
    "root": "词根 reg(统治/规则)",
    "meaning": "登记簿花名册注册员 v. 登记注册",
    "example": "I like the register."
  },
  {
    "word": "regret",
    "phonetic": "[rɪˈɡret]",
    "root": "词根 reg(统治/规则)",
    "meaning": "/ vt.可惜,遗憾;痛惜;哀悼",
    "example": "I can see the regret."
  },
  {
    "word": "regular",
    "phonetic": "[ˈreɡjʊlə(r)]",
    "root": "词根 reg(统治/规则)",
    "meaning": "规则的经常",
    "example": "It is very regular."
  },
  {
    "word": "regulation",
    "phonetic": "[reɡjʊˈleɪʃ(ə)n]",
    "root": "词根 reg(统治/规则)",
    "meaning": "规则规章",
    "example": "This is the regulation."
  },
  {
    "word": "reject",
    "phonetic": "[rɪˈdʒekt]",
    "root": "reject (拒绝)",
    "meaning": "拒绝",
    "example": "Please reject it."
  },
  {
    "word": "relate",
    "phonetic": "[rɪˈleɪt]",
    "root": "re-(再/重新) + late(& adv 迟的(地) )",
    "meaning": "有关 涉及",
    "example": "We relate it."
  },
  {
    "word": "relation",
    "phonetic": "[rɪˈleɪʃ(ə)n]",
    "root": "relation (关系 亲属)",
    "meaning": "关系 亲属",
    "example": "Look at the relation."
  },
  {
    "word": "relationship",
    "phonetic": "[rɪˈleɪʃənʃɪp]",
    "root": "relation(关系 亲属) + -ship(身份/关系/状态)",
    "meaning": "关系",
    "example": "Look at the relationship."
  },
  {
    "word": "relative",
    "phonetic": "[ˈrelətɪv]",
    "root": "relative (亲属亲戚)",
    "meaning": "亲属亲戚",
    "example": "Look at the relative."
  },
  {
    "word": "relax",
    "phonetic": "[rɪˈlæks]",
    "root": "relax (（使）放松轻松)",
    "meaning": "（使）放松轻松",
    "example": "I relax it."
  },
  {
    "word": "relay",
    "phonetic": "[ˈriːleɪ]",
    "root": "re-(再/重新) + lay(下蛋 产蛋)",
    "meaning": "接力接替人中转 v. 接替补充转运",
    "example": "I can see the relay."
  },
  {
    "word": "reliable",
    "phonetic": "[rɪˈlaɪəb(ə)l]",
    "root": "re-(再/重新) + liable(易于… 的 可能的)",
    "meaning": "可信赖的可依靠的",
    "example": "It looks reliable."
  },
  {
    "word": "relief",
    "phonetic": "[rɪˈliːf]",
    "root": "relief (轻松 解脱 缓和 救济)",
    "meaning": "轻松,解脱,缓和,救济",
    "example": "I can see the relief."
  },
  {
    "word": "religion",
    "phonetic": "[rɪˈlɪdʒən]",
    "root": "religion (宗教)",
    "meaning": "宗教",
    "example": "I can see the religion."
  },
  {
    "word": "religious",
    "phonetic": "[rɪˈlɪdʒəs]",
    "root": "religious (宗教的)",
    "meaning": "宗教的",
    "example": "It is religious."
  },
  {
    "word": "rely",
    "phonetic": "[rɪˈlaɪ]",
    "root": "rely (依赖依靠)",
    "meaning": "依赖依靠",
    "example": "I rely it."
  },
  {
    "word": "remain",
    "phonetic": "[rɪˈmeɪn]",
    "root": "re-(再/重新) + main(主要的)",
    "meaning": "余下,留下vi.保持,仍是",
    "example": "Please remain seated."
  },
  {
    "word": "remark",
    "phonetic": "[rɪˈmɑːk]",
    "root": "re-(再/重新) + mark(记号标记痕迹)",
    "meaning": "陈述话议论",
    "example": "Look at the remark."
  },
  {
    "word": "remember",
    "phonetic": "[rɪˈmembə(r)]",
    "root": "re-(再/重新) + member(成员)",
    "meaning": "记得想起",
    "example": "I remember your name."
  },
  {
    "word": "remind",
    "phonetic": "[rɪˈmaɪnd]",
    "root": "re-(再/重新) + mind(& v 思想想法关心介意)",
    "meaning": "提醒使记起",
    "example": "We remind it."
  },
  {
    "word": "remote",
    "phonetic": "[rɪˈməʊt]",
    "root": "remote (偏远的偏僻的)",
    "meaning": "偏远的偏僻的",
    "example": "It looks remote."
  },
  {
    "word": "remove",
    "phonetic": "[rɪˈmuːv]",
    "root": "re-(再/重新) + move(移动 搬动 搬家)",
    "meaning": "移动拿走脱掉（衣服等）",
    "example": "I remove it."
  },
  {
    "word": "rent",
    "phonetic": "[rent]",
    "root": "rent (& v. 租金)",
    "meaning": "& v. 租金",
    "example": "I can see the rent."
  },
  {
    "word": "repair",
    "phonetic": "[rɪˈpeə(r)]",
    "root": "re-(再/重新) + pair(一对 一双)",
    "meaning": "& vt. 修理修补",
    "example": "I can see the repair."
  },
  {
    "word": "repairs",
    "phonetic": "[rɪˈpeə(r)]",
    "root": "repairs (修理工作)",
    "meaning": "修理工作",
    "example": "This is the repairs."
  },
  {
    "word": "repeat",
    "phonetic": "[rɪˈpiːt]",
    "root": "repeat (重说重做)",
    "meaning": "重说重做",
    "example": "Please repeat it."
  },
  {
    "word": "replace",
    "phonetic": "[rɪˈpleɪs]",
    "root": "re-(再/重新) + place(地点 地方)",
    "meaning": "取代",
    "example": "I replace it."
  },
  {
    "word": "reply",
    "phonetic": "[rɪˈplaɪ]",
    "root": "reply (回答答复)",
    "meaning": "回答答复",
    "example": "This is the reply."
  },
  {
    "word": "report",
    "phonetic": "[rɪˈpɔːt]",
    "root": "re-(再/重新) + port(港口码头)",
    "meaning": "& v. 报道报告",
    "example": "Look at the report."
  },
  {
    "word": "reporter",
    "phonetic": "[rɪˈpɔːtə(r)]",
    "root": "re-(再/重新) + porter(（火车站或旅馆处的）搬运)",
    "meaning": "记者新闻通讯员",
    "example": "I can see the reporter."
  },
  {
    "word": "represent",
    "phonetic": "[reprɪˈzent]",
    "root": "re-(再/重新) + present(/gift / gift)",
    "meaning": "代表",
    "example": "I represent it."
  },
  {
    "word": "representative",
    "phonetic": "[reprɪˈzentətɪv]",
    "root": "represent(代表) + -ative(有...性质的)",
    "meaning": "代表,典型人物",
    "example": "I can see the representative."
  },
  {
    "word": "republic",
    "phonetic": "[rɪˈpʌblɪk]",
    "root": "re-(再/重新) + public(公共的公众的)",
    "meaning": "共和国",
    "example": "Look at the republic."
  },
  {
    "word": "reputation",
    "phonetic": "[repjʊˈteɪʃ(ə)n]",
    "root": "reputation (名声名誉)",
    "meaning": "名声名誉",
    "example": "I can see the reputation."
  },
  {
    "word": "request",
    "phonetic": "[rɪˈkwest]",
    "root": "re-(再/重新) + quest(寻找 vi.追求)",
    "meaning": "请求要求的事物",
    "example": "I like the request."
  },
  {
    "word": "require",
    "phonetic": "[rɪˈkwaɪə(r)]",
    "root": "require (需求要求)",
    "meaning": "需求要求",
    "example": "We require it."
  },
  {
    "word": "requirement",
    "phonetic": "[rɪˈkwaɪəmənt]",
    "root": "require(需求要求) + -ment(名词（行为/结果）)",
    "meaning": "需要 要求 必要的条件",
    "example": "I like the requirement."
  },
  {
    "word": "rescue",
    "phonetic": "[ˈreskjuː]",
    "root": "rescue (营救援救)",
    "meaning": "营救援救",
    "example": "Please rescue it."
  },
  {
    "word": "research",
    "phonetic": "[rɪˈsɜːtʃ]",
    "root": "re-(再/重新) + search(搜查搜索)",
    "meaning": "研究调查",
    "example": "I like the research."
  },
  {
    "word": "resemble",
    "phonetic": "[rɪˈzemb(ə)l]",
    "root": "resemble (（不用进行时）像看起来像)",
    "meaning": "（不用进行时）像看起来像",
    "example": "Please resemble it."
  },
  {
    "word": "reservation",
    "phonetic": "[rezəˈveɪʃ(ə)n]",
    "root": "reservation (预定)",
    "meaning": "预定",
    "example": "Look at the reservation."
  },
  {
    "word": "reserve",
    "phonetic": "[rɪˈzɜːv]",
    "root": "re-(再/重新) + serve(上（酒菜等）开（饭）服务)",
    "meaning": "& v. 储备预定",
    "example": "Look at the reserve."
  },
  {
    "word": "resign",
    "phonetic": "[rɪˈzaɪn]",
    "root": "re-(再/重新) + sign(标记 符号 痕迹)",
    "meaning": "辞职",
    "example": "I resign it."
  },
  {
    "word": "resist",
    "phonetic": "[rɪˈzɪst]",
    "root": "resist (抵抗挡开)",
    "meaning": "抵抗挡开",
    "example": "You can resist it."
  },
  {
    "word": "respect",
    "phonetic": "[rɪˈspekt]",
    "root": "respect (& n. 尊敬尊重)",
    "meaning": "& n. 尊敬尊重",
    "example": "You can respect it."
  },
  {
    "word": "respond",
    "phonetic": "[rɪˈspekt]",
    "root": "respond (回答 回应 作出反应)",
    "meaning": "回答,回应,作出反应",
    "example": "We respond it."
  },
  {
    "word": "responsibility",
    "phonetic": "[rɪspɔnsɪˈbɪlɪtɪ]",
    "root": "responsibility (责任负责)",
    "meaning": "责任负责",
    "example": "This is the responsibility."
  },
  {
    "word": "rest",
    "phonetic": "[rest]",
    "root": "rest (休息剩余的部分其余的人（)",
    "meaning": "休息剩余的部分其余的人（物） vi. 休息歇息",
    "example": "Look at the rest."
  },
  {
    "word": "restaurant",
    "phonetic": "[ˈrestərɔnt; (US) ˈrestərənt]",
    "root": "restaurant (饭馆 饭店)",
    "meaning": "饭馆, 饭店",
    "example": "I can see the restaurant."
  },
  {
    "word": "restrict",
    "phonetic": "[rɪˈstrɪkt]",
    "root": "re-(再/重新) + strict(严格的严密的)",
    "meaning": "限制",
    "example": "I restrict it."
  },
  {
    "word": "restriction",
    "phonetic": "[rɪˈstrɪkʃ(ə)n]",
    "root": "restriction (限制约束)",
    "meaning": "限制约束",
    "example": "Look at the restriction."
  },
  {
    "word": "result",
    "phonetic": "[rɪˈzʌlt]",
    "root": "result (结果效果)",
    "meaning": "结果效果",
    "example": "I can see the result."
  },
  {
    "word": "retell",
    "phonetic": "[riːˈtel]",
    "root": "re-(再/重新) + tell(告诉)",
    "meaning": "重讲重复复述",
    "example": "I retell it."
  },
  {
    "word": "retire",
    "phonetic": "[rɪˈtaɪə(r)]",
    "root": "re-(再/重新) + tire(使疲劳)",
    "meaning": "退休",
    "example": "Please retire it."
  },
  {
    "word": "return",
    "phonetic": "[rɪˈtɜːn]",
    "root": "re-(再/重新) + turn((依次轮流的)顺序 轮流)",
    "meaning": "归还",
    "example": "I return it."
  },
  {
    "word": "reuse",
    "phonetic": "[riːˈjuːz]",
    "root": "re-(再/重新) + use(用)",
    "meaning": "重新使用循环使用",
    "example": "I reuse it."
  },
  {
    "word": "review",
    "phonetic": "[rɪˈvjuː]",
    "root": "re-(再/重新) + view(看法 见解 风景 景色)",
    "meaning": "重新调查 回顾 复习 n. 复查复习评论",
    "example": "I review it."
  },
  {
    "word": "reviewer",
    "phonetic": "[rɪˈvjuːə(r)]",
    "root": "re-(再/重新) + viewer(观看者)",
    "meaning": "评论者书评家",
    "example": "I can see the reviewer."
  },
  {
    "word": "revision",
    "phonetic": "[rɪˈvɪʒ(ə)n]",
    "root": "re-(再/重新) + vision(视 想象力 梦幻)",
    "meaning": "复习温习",
    "example": "I like the revision."
  },
  {
    "word": "revolution",
    "phonetic": "[revəˈluːʃ(ə)n]",
    "root": "revolution (革命变革)",
    "meaning": "革命变革",
    "example": "I can see the revolution."
  },
  {
    "word": "reward",
    "phonetic": "[rɪˈwɔːd]",
    "root": "re-(再/重新) + ward(保卫 看护 病房 收容所)",
    "meaning": "奖赏",
    "example": "I like the reward."
  },
  {
    "word": "rewind",
    "phonetic": "[riːˈwaɪnd]",
    "root": "re-(再/重新) + wind(风)",
    "meaning": "回转（磁带等）",
    "example": "Please rewind it."
  },
  {
    "word": "rewrite",
    "phonetic": "[riːˈraɪt]",
    "root": "re-(再/重新) + write(写)",
    "meaning": "重写",
    "example": "I rewrite it."
  },
  {
    "word": "rhyme",
    "phonetic": "[raɪm]",
    "root": "rhyme (/ v. 押韵)",
    "meaning": "/ v. 押韵",
    "example": "I like the rhyme."
  },
  {
    "word": "rice",
    "phonetic": "[raɪs]",
    "root": "rice (稻米米饭)",
    "meaning": "稻米米饭",
    "example": "I can see the rice."
  },
  {
    "word": "rich",
    "phonetic": "[rɪtʃ]",
    "root": "rich (富裕的有钱的)",
    "meaning": "富裕的有钱的",
    "example": "It is very rich."
  },
  {
    "word": "riddle",
    "phonetic": "[ˈrɪd(ə)l]",
    "root": "riddle (谜(语))",
    "meaning": "谜(语)",
    "example": "Look at the riddle."
  },
  {
    "word": "ridiculous",
    "phonetic": "[rɪˈdɪkjʊləs]",
    "root": "ridiculous (荒谬的愚蠢的)",
    "meaning": "荒谬的愚蠢的",
    "example": "It is ridiculous."
  },
  {
    "word": "right",
    "phonetic": "[raɪt]",
    "root": "right (权利 a.对 正确的 a)",
    "meaning": "权利 a.对,正确的 ad. 正确地,恰恰,完全地 a. 右,右边的",
    "example": "He did it right."
  },
  {
    "word": "right-handed",
    "phonetic": "[raɪt-hænd]",
    "root": "right + handed",
    "meaning": "惯用右手的",
    "example": "It is right-handed."
  },
  {
    "word": "right-wing",
    "phonetic": "[raɪt-wɪŋ]",
    "root": "right + wing",
    "meaning": "右翼",
    "example": "Look at the right-wing."
  },
  {
    "word": "ring-road",
    "phonetic": "[rɪŋ-rəʊd]",
    "root": "ring + road",
    "meaning": "环形公路",
    "example": "I can see the ring-road."
  },
  {
    "word": "rigid",
    "phonetic": "[ˈrɪdʒɪd]",
    "root": "rigid (死板的 僵硬的 固执的)",
    "meaning": "死板的,僵硬的,固执的",
    "example": "It is rigid."
  },
  {
    "word": "ripe",
    "phonetic": "[raɪp]",
    "root": "ripe (成熟的熟的)",
    "meaning": "成熟的熟的",
    "example": "It is very ripe."
  },
  {
    "word": "ripen",
    "phonetic": "[ˈraɪpən]",
    "root": "rip(撕啐 扯破 划破) + -en(使成为/...的)",
    "meaning": "成熟",
    "example": "You can ripen it."
  },
  {
    "word": "risk",
    "phonetic": "[rɪsk]",
    "root": "risk (/ v. 危险风险冒险)",
    "meaning": "/ v. 危险风险冒险",
    "example": "I like the risk."
  },
  {
    "word": "river",
    "phonetic": "[ˈrɪvə(r)]",
    "root": "river (江河水道巨流)",
    "meaning": "江河水道巨流",
    "example": "Look at the river."
  },
  {
    "word": "road",
    "phonetic": "[rəʊd]",
    "root": "road (路道路)",
    "meaning": "路道路",
    "example": "Look at the road."
  },
  {
    "word": "roast",
    "phonetic": "[rəʊst]",
    "root": "roast (烤（肉）)",
    "meaning": "烤（肉）",
    "example": "We roast it."
  },
  {
    "word": "rob",
    "phonetic": "[rɔb]",
    "root": "rob (抢夺抢劫)",
    "meaning": "抢夺抢劫",
    "example": "We rob it."
  },
  {
    "word": "robot",
    "phonetic": "[ˈrəʊbɔt]",
    "root": "robot (机器人)",
    "meaning": "机器人",
    "example": "The robot can talk."
  },
  {
    "word": "rock",
    "phonetic": "[rɔk]",
    "root": "rock (岩石 大石头vt. 摇 )",
    "meaning": "岩石,大石头vt. 摇,摇晃",
    "example": "I can see the rock."
  },
  {
    "word": "role",
    "phonetic": "[rəʊl]",
    "root": "role (角色)",
    "meaning": "角色",
    "example": "This is the role."
  },
  {
    "word": "roll",
    "phonetic": "[rəʊl]",
    "root": "roll (滚动 打滚 n. 面包圈)",
    "meaning": "滚动, 打滚 n. 面包圈小圆面包卷状物",
    "example": "We roll it."
  },
  {
    "word": "roller",
    "phonetic": "[ˈrəʊlə(r)]",
    "root": "roll(滚动 打滚 n. 面包圈) + -er(人/物/工具)",
    "meaning": "滚筒 辊",
    "example": "This is the roller."
  },
  {
    "word": "roof",
    "phonetic": "[ruːf]",
    "root": "roof (屋顶顶部)",
    "meaning": "屋顶顶部",
    "example": "Look at the roof."
  },
  {
    "word": "room",
    "phonetic": "[rʊm]",
    "root": "room (房间 室 空间 地方)",
    "meaning": "房间,室;空间;地方",
    "example": "I like the room."
  },
  {
    "word": "rooster",
    "phonetic": "[ˈruːstə(r)]",
    "root": "rooster ((美)公鸡)",
    "meaning": "(美)公鸡",
    "example": "Look at the rooster."
  },
  {
    "word": "root",
    "phonetic": "[ruːt]",
    "root": "root (根根源起源)",
    "meaning": "根根源起源",
    "example": "This is the root."
  },
  {
    "word": "rope",
    "phonetic": "[rəʊp]",
    "root": "rope (绳索)",
    "meaning": "绳索",
    "example": "This is the rope."
  },
  {
    "word": "rose",
    "phonetic": "[rəʊz]",
    "root": "rose (玫瑰花)",
    "meaning": "玫瑰花",
    "example": "I like the rose."
  },
  {
    "word": "rot",
    "phonetic": "[rɔt]",
    "root": "rot (烂 腐败)",
    "meaning": "烂 腐败",
    "example": "Please rot it."
  },
  {
    "word": "rough",
    "phonetic": "[rʌf]",
    "root": "rough (粗糙的粗略的)",
    "meaning": "粗糙的粗略的",
    "example": "This is very rough."
  },
  {
    "word": "round",
    "phonetic": "[raʊnd]",
    "root": "round (转过来 prep. 环绕)",
    "meaning": "转过来 prep. 环绕一周围着 a.圆的球形的",
    "example": "It looks round."
  },
  {
    "word": "roundabout",
    "phonetic": "[ˈraʊndəbaʊt]",
    "root": "roundabout (& n. 绕道的不直接的)",
    "meaning": "& n. 绕道的不直接的转盘路",
    "example": "It is roundabout."
  },
  {
    "word": "routine",
    "phonetic": "[ruːˈtiːn]",
    "root": "routine (常规 正常顺序 无聊)",
    "meaning": "常规,正常顺序,无聊",
    "example": "Look at the routine."
  },
  {
    "word": "row",
    "phonetic": "[rəʊ]",
    "root": "row (（一）排 （一）行 v.)",
    "meaning": "（一）排,（一）行 v.划船",
    "example": "This is the row."
  },
  {
    "word": "royal",
    "phonetic": "[ˈrɔɪəl]",
    "root": "royal (皇家的王室的国王的女王的)",
    "meaning": "皇家的王室的国王的女王的",
    "example": "It is royal."
  },
  {
    "word": "rubber",
    "phonetic": "[ˈrʌbə(r)]",
    "root": "rubber (橡胶 合成橡胶)",
    "meaning": "橡胶 合成橡胶",
    "example": "Look at the rubber."
  },
  {
    "word": "rubbish",
    "phonetic": "[ˈrʌbɪʃ]",
    "root": "rubbish (垃圾 废物)",
    "meaning": "垃圾 废物",
    "example": "I like the rubbish."
  },
  {
    "word": "rude",
    "phonetic": "[ruːd]",
    "root": "rude (无理的 粗鲁的)",
    "meaning": "无理的, 粗鲁的",
    "example": "It is very rude."
  },
  {
    "word": "rugby",
    "phonetic": "[ˈrʌɡbɪ]",
    "root": "rugby (（英）橄榄球)",
    "meaning": "（英）橄榄球",
    "example": "I like the rugby."
  },
  {
    "word": "ruin",
    "phonetic": "[ˈruːɪn]",
    "root": "ruin (（使）毁坏（使） 毁灭 )",
    "meaning": "（使）毁坏（使） 毁灭 n. (复) 废墟遗迹",
    "example": "I ruin it."
  },
  {
    "word": "rule",
    "phonetic": "[ruːl]",
    "root": "rule (规则 规定 vt.统治 )",
    "meaning": "规则,规定 vt.统治,支配",
    "example": "Look at the rule."
  },
  {
    "word": "ruler",
    "phonetic": "[ˈruːlə(r)]",
    "root": "ruler (统治者直尺)",
    "meaning": "统治者直尺",
    "example": "This is the ruler."
  },
  {
    "word": "runner",
    "phonetic": "[ˈrʌnə(r)]",
    "root": "runner (赛跑者操作者滑行装置)",
    "meaning": "赛跑者操作者滑行装置",
    "example": "Look at the runner."
  },
  {
    "word": "running",
    "phonetic": "[ˈrʌnɪŋ]",
    "root": "running (跑步)",
    "meaning": "跑步",
    "example": "I like the running."
  },
  {
    "word": "rush",
    "phonetic": "[rʌʃ]",
    "root": "rush (冲奔跑)",
    "meaning": "冲奔跑",
    "example": "I rush it."
  },
  {
    "word": "russian",
    "phonetic": "[ˈrʌʃ(ə)n]",
    "root": "russian (俄国人的俄语的 n. 俄)",
    "meaning": "俄国人的俄语的 n. 俄国人俄语",
    "example": "It is russian."
  },
  {
    "word": "sacred",
    "phonetic": "[ˈseɪkrɪd]",
    "root": "sacred (害怕恐惧担心)",
    "meaning": "害怕恐惧担心",
    "example": "It is very sacred."
  },
  {
    "word": "sacrifice",
    "phonetic": "[ˈsækrɪfaɪs]",
    "root": "sacrifice (牺牲)",
    "meaning": "牺牲",
    "example": "We sacrifice it."
  },
  {
    "word": "sad",
    "phonetic": "[sæd]",
    "root": "sad (（使人）悲伤的)",
    "meaning": "（使人）悲伤的",
    "example": "It looks sad."
  },
  {
    "word": "sadness",
    "phonetic": "[ˈsædnɪs]",
    "root": "sad(难过的) + -ness(名词（性质/状态）)",
    "meaning": "悲哀忧伤",
    "example": "I can see the sadness."
  },
  {
    "word": "safe",
    "phonetic": "[seɪf]",
    "root": "safe (安全的 n. 保险柜)",
    "meaning": "安全的 n. 保险柜",
    "example": "This is very safe."
  },
  {
    "word": "safety",
    "phonetic": "[ˈseɪftɪ]",
    "root": "safety (安全保险)",
    "meaning": "安全保险",
    "example": "This is the safety."
  },
  {
    "word": "sail",
    "phonetic": "[seɪl]",
    "root": "sail (航行 v. 航行开航)",
    "meaning": "航行 v. 航行开航",
    "example": "I can see the sail."
  },
  {
    "word": "sailing",
    "phonetic": "[ˈseɪlɪŋ]",
    "root": "sailing (航海)",
    "meaning": "航海",
    "example": "I can see the sailing."
  },
  {
    "word": "sailor",
    "phonetic": "[ˈseɪlə(r)]",
    "root": "sail(航行 v. 航行开航) + -or(人/物)",
    "meaning": "水手海员",
    "example": "Look at the sailor."
  },
  {
    "word": "salad",
    "phonetic": "[ˈsæləd]",
    "root": "salad (色拉（西餐中的一种菜）)",
    "meaning": "色拉（西餐中的一种菜）",
    "example": "I can see the salad."
  },
  {
    "word": "salary",
    "phonetic": "[ˈsælərɪ]",
    "root": "salary (薪金薪水)",
    "meaning": "薪金薪水",
    "example": "This is the salary."
  },
  {
    "word": "sale",
    "phonetic": "[seɪl]",
    "root": "sale (卖出售)",
    "meaning": "卖出售",
    "example": "I like the sale."
  },
  {
    "word": "salesgirl",
    "phonetic": "[ˈseɪlzɡɜːl]",
    "root": "salesgirl (女售货员)",
    "meaning": "女售货员",
    "example": "Look at the salesgirl."
  },
  {
    "word": "salesman",
    "phonetic": "[ˈseɪlzmən]",
    "root": "salesman (男售货员)",
    "meaning": "男售货员",
    "example": "This is the salesman."
  },
  {
    "word": "saleswoman",
    "phonetic": "[seɪlz‚wʊmən]",
    "root": "saleswoman (女售货员)",
    "meaning": "女售货员",
    "example": "This is the saleswoman."
  },
  {
    "word": "salt",
    "phonetic": "[sɔːlt, sɔlt]",
    "root": "salt (盐)",
    "meaning": "盐",
    "example": "This is the salt."
  },
  {
    "word": "salty",
    "phonetic": "[ˈsɔːltɪ, ˈsɔltɪ]",
    "root": "salty (盐的咸的含盐的)",
    "meaning": "盐的咸的含盐的",
    "example": "It is salty."
  },
  {
    "word": "salute",
    "phonetic": "[səˈluːt, səˈljuːt]",
    "root": "salute (& n. 敬礼)",
    "meaning": "& n. 敬礼",
    "example": "I salute it."
  },
  {
    "word": "same",
    "phonetic": "[seɪm]",
    "root": "same (同样的事a同样的 同一)",
    "meaning": "同样的事a同样的,同一",
    "example": "It looks same."
  },
  {
    "word": "sand",
    "phonetic": "[sænd]",
    "root": "sand (沙沙子)",
    "meaning": "沙沙子",
    "example": "Look at the sand."
  },
  {
    "word": "sandwich",
    "phonetic": "[ˈsænwɪdʒ]",
    "root": "词根 san(健康)",
    "meaning": "三明治（夹心面包片）",
    "example": "I like the sandwich."
  },
  {
    "word": "satellite",
    "phonetic": "[ˈsætəlaɪt]",
    "root": "词根 sat(足够)",
    "meaning": "卫星",
    "example": "I like the satellite."
  },
  {
    "word": "satisfaction",
    "phonetic": "[sætɪsˈfækʃ(ə)n]",
    "root": "词根 sat(足够)",
    "meaning": "满意",
    "example": "Look at the satisfaction."
  },
  {
    "word": "satisfy",
    "phonetic": "[ˈsætɪsfaɪ]",
    "root": "词根 sat(足够)",
    "meaning": "满足使满意",
    "example": "Please satisfy it."
  },
  {
    "word": "saturday",
    "phonetic": "[ˈsætədeɪ, ˈsætədɪ]",
    "root": "词根 sat(足够)",
    "meaning": "星期六",
    "example": "I can see the saturday."
  },
  {
    "word": "sauce",
    "phonetic": "[sɔːs]",
    "root": "sauce (酱汁 调味汁)",
    "meaning": "酱汁 调味汁",
    "example": "I can see the sauce."
  },
  {
    "word": "saucer",
    "phonetic": "[ˈsɔːsə(r)]",
    "root": "saucer (茶碟茶托小圆盘)",
    "meaning": "茶碟茶托小圆盘",
    "example": "I can see the saucer."
  },
  {
    "word": "sausage",
    "phonetic": "[ˈsɔsɪdʒ; (US) ˈsɔːsɪdʒ]",
    "root": "sausage (香肠腊肠)",
    "meaning": "香肠腊肠",
    "example": "I like the sausage."
  },
  {
    "word": "savage",
    "phonetic": "[ˈsævɪdʒ]",
    "root": "savage (野蛮人未开化的人)",
    "meaning": "野蛮人未开化的人",
    "example": "I like the savage."
  },
  {
    "word": "save",
    "phonetic": "[seɪv]",
    "root": "save (救挽救节省)",
    "meaning": "救挽救节省",
    "example": "We save it."
  },
  {
    "word": "saying",
    "phonetic": "[ˈseɪɪŋ]",
    "root": "saying (说俗话谚语)",
    "meaning": "说俗话谚语",
    "example": "I like the saying."
  },
  {
    "word": "scan",
    "phonetic": "[skæn]",
    "root": "scan (略读浏览扫描)",
    "meaning": "略读浏览扫描",
    "example": "We scan it."
  },
  {
    "word": "scar",
    "phonetic": "[skɑː(r)]",
    "root": "scar (伤疤伤痕)",
    "meaning": "伤疤伤痕",
    "example": "I can see the scar."
  },
  {
    "word": "scare",
    "phonetic": "[skeə(r)]",
    "root": "scare (使害怕使恐惧)",
    "meaning": "使害怕使恐惧",
    "example": "I scare it."
  },
  {
    "word": "scarf",
    "phonetic": "[skɑːf]",
    "root": "scarf (领巾围巾)",
    "meaning": "领巾围巾",
    "example": "I can see the scarf."
  },
  {
    "word": "scene",
    "phonetic": "[sɪːn]",
    "root": "scene (（戏剧电影等的）一场场景)",
    "meaning": "（戏剧电影等的）一场场景布景",
    "example": "Look at the scene."
  },
  {
    "word": "scenery",
    "phonetic": "[ˈsiːnərɪ]",
    "root": "scenery (风景景色风光)",
    "meaning": "风景景色风光",
    "example": "I like the scenery."
  },
  {
    "word": "schedule",
    "phonetic": "[ˈʃedjuːl; (US) ˈskedʒʊl]",
    "root": "schedule (工作计划日程安排v. 安)",
    "meaning": "工作计划日程安排v. 安排时间预定",
    "example": "I like the schedule."
  },
  {
    "word": "school",
    "phonetic": "[skuːl]",
    "root": "school (学校)",
    "meaning": "学校",
    "example": "I go to school by bus."
  },
  {
    "word": "scholar",
    "phonetic": "[ˈskɔlə(r)]",
    "root": "scholar (学者)",
    "meaning": "学者",
    "example": "This is the scholar."
  },
  {
    "word": "scholarship",
    "phonetic": "[ˈskɔləʃɪp]",
    "root": "scholar(学者) + -ship(身份/关系/状态)",
    "meaning": "奖学金",
    "example": "This is the scholarship."
  },
  {
    "word": "schoolbag",
    "phonetic": "['sku:lbæg]",
    "root": "school(学校) + bag(包)",
    "meaning": "书包",
    "example": "The schoolbag is on the desk."
  },
  {
    "word": "school-leaver",
    "phonetic": "[skuːl-]",
    "root": "school + leaver",
    "meaning": "(英)学校毕业生",
    "example": "Look at the school-leaver."
  },
  {
    "word": "schoolmate",
    "phonetic": "[ˈskuːlmeɪt]",
    "root": "schoolmate (同校同学)",
    "meaning": "同校同学",
    "example": "I can see the schoolmate."
  },
  {
    "word": "science",
    "phonetic": "[ˈsaɪəns]",
    "root": "词根 sci(知道)",
    "meaning": "科学自然科学",
    "example": "Look at the science."
  },
  {
    "word": "scientific",
    "phonetic": "[saɪənˈtɪfɪk]",
    "root": "词根 sci(知道)",
    "meaning": "科学的",
    "example": "This is very scientific."
  },
  {
    "word": "scientist",
    "phonetic": "[ˈsaɪəntɪst]",
    "root": "词根 sci(知道)",
    "meaning": "科学家",
    "example": "Look at the scientist."
  },
  {
    "word": "scissors",
    "phonetic": "[ˈsɪzəz]",
    "root": "词根 sci(知道)",
    "meaning": "剪刀剪子",
    "example": "I like the scissors."
  },
  {
    "word": "scold",
    "phonetic": "[skəʊld]",
    "root": "scold (责骂)",
    "meaning": "责骂",
    "example": "Please scold it."
  },
  {
    "word": "score",
    "phonetic": "[skɔː(r)]",
    "root": "score (& v. 得分分数)",
    "meaning": "& v. 得分分数",
    "example": "This is the score."
  },
  {
    "word": "scores",
    "phonetic": "[skɔː(r) z]",
    "root": "scores (许多很多)",
    "meaning": "许多很多",
    "example": "I can see the scores."
  },
  {
    "word": "scottish",
    "phonetic": "[ˈskɔtɪʃ]",
    "root": "scottish (苏格兰（人）的 n. 苏)",
    "meaning": "苏格兰（人）的 n. 苏格兰人",
    "example": "It is scottish."
  },
  {
    "word": "scratch",
    "phonetic": "[krætʃ]",
    "root": "scratch (/ n. 划破划痕划伤)",
    "meaning": "/ n. 划破划痕划伤",
    "example": "You can scratch it."
  },
  {
    "word": "scream",
    "phonetic": "[skriːm]",
    "root": "scream (尖叫)",
    "meaning": "尖叫",
    "example": "I like the scream."
  },
  {
    "word": "screen",
    "phonetic": "[skriːn]",
    "root": "screen (幕荧光屏)",
    "meaning": "幕荧光屏",
    "example": "Look at the screen."
  },
  {
    "word": "sculpture",
    "phonetic": "[ˈskʌlptʃə(r)]",
    "root": "sculpture (雕塑（术）雕刻（术）雕刻)",
    "meaning": "雕塑（术）雕刻（术）雕刻作品雕像",
    "example": "I can see the sculpture."
  },
  {
    "word": "sea",
    "phonetic": "[siː]",
    "root": "sea (海海洋)",
    "meaning": "海海洋",
    "example": "I like the sea."
  },
  {
    "word": "seagull",
    "phonetic": "[ˈsiːɡʌl]",
    "root": "seagull (海鸥)",
    "meaning": "海鸥",
    "example": "I can see the seagull."
  },
  {
    "word": "seal",
    "phonetic": "[siːl]",
    "root": "seal (海豹)",
    "meaning": "海豹",
    "example": "I can see the seal."
  },
  {
    "word": "seaman",
    "phonetic": "[ˈsiːmən]",
    "root": "seaman (水手 海员)",
    "meaning": "水手 海员",
    "example": "I like the seaman."
  },
  {
    "word": "search",
    "phonetic": "[sɜːtʃ]",
    "root": "search (& v. 搜寻搜查)",
    "meaning": "& v. 搜寻搜查",
    "example": "Look at the search."
  },
  {
    "word": "seashell",
    "phonetic": "[ˈsiːʃel]",
    "root": "seashell (海贝)",
    "meaning": "海贝",
    "example": "I can see the seashell."
  },
  {
    "word": "seaside",
    "phonetic": "[ˈsiːsaɪd]",
    "root": "seaside (海滨)",
    "meaning": "海滨",
    "example": "This is the seaside."
  },
  {
    "word": "season",
    "phonetic": "[ˈsiːz(ə)n]",
    "root": "season (季季节)",
    "meaning": "季季节",
    "example": "I like the season."
  },
  {
    "word": "seat",
    "phonetic": "[siːt]",
    "root": "seat (座位座)",
    "meaning": "座位座",
    "example": "I can see the seat."
  },
  {
    "word": "seaweed",
    "phonetic": "[ˈsiːwiːd]",
    "root": "seaweed (海草 海藻 海带)",
    "meaning": "海草,海藻,海带",
    "example": "Look at the seaweed."
  },
  {
    "word": "second",
    "phonetic": "[ˈsekənd]",
    "root": "second (秒 num.第二a.第二)",
    "meaning": "秒 num.第二a.第二的",
    "example": "I am the second child."
  },
  {
    "word": "secondhand",
    "phonetic": "['sekənd'hænd]",
    "root": "secondhand (二手货 旧货)",
    "meaning": "二手货; 旧货",
    "example": "It is secondhand."
  },
  {
    "word": "secret",
    "phonetic": "[ˈsiːkrɪt]",
    "root": "secret (秘密内情)",
    "meaning": "秘密内情",
    "example": "Look at the secret."
  },
  {
    "word": "secretary",
    "phonetic": "[ˈsekrətərɪ]",
    "root": "secret(秘密) + -ary(...的/场所)",
    "meaning": "秘书书记",
    "example": "Look at the secretary."
  },
  {
    "word": "section",
    "phonetic": "[ˈsekʃ(ə)n]",
    "root": "section (段部分部门)",
    "meaning": "段部分部门",
    "example": "I can see the section."
  },
  {
    "word": "secure",
    "phonetic": "[sɪˈkjʊə(r)]",
    "root": "secure (安心的 有把握的 牢靠的)",
    "meaning": "安心的,有把握的,牢靠的",
    "example": "It is secure."
  },
  {
    "word": "security",
    "phonetic": "[sɪˈkjʊərɪtɪ]",
    "root": "security (安全平安)",
    "meaning": "安全平安",
    "example": "Look at the security."
  },
  {
    "word": "seed",
    "phonetic": "[siːd]",
    "root": "seed (种子)",
    "meaning": "种子",
    "example": "Plant the seed in the soil."
  },
  {
    "word": "seem",
    "phonetic": "[siːm]",
    "root": "seem (似乎好像)",
    "meaning": "似乎好像",
    "example": "It seems fine."
  },
  {
    "word": "see-saw",
    "phonetic": "[siː-sɔː]",
    "root": "see + saw",
    "meaning": "跷跷板（游戏）",
    "example": "I like the see-saw."
  },
  {
    "word": "seize",
    "phonetic": "[siːz]",
    "root": "seize (抓住(时机等))",
    "meaning": "抓住(时机等)",
    "example": "You can seize it."
  },
  {
    "word": "seldom",
    "phonetic": "[ˈseldəm]",
    "root": "seldom (很少不常)",
    "meaning": "很少不常",
    "example": "He did it seldom."
  },
  {
    "word": "select",
    "phonetic": "[sɪˈlekt]",
    "root": "select (选择挑选选拔)",
    "meaning": "选择挑选选拔",
    "example": "I select it."
  },
  {
    "word": "self",
    "phonetic": "[self]",
    "root": "self (自己自我自身)",
    "meaning": "自己自我自身",
    "example": "Look at the self."
  },
  {
    "word": "selfish",
    "phonetic": "[ˈselfɪʃ]",
    "root": "self(自己自我自身) + -ish(有点...的)",
    "meaning": "自私的",
    "example": "It looks selfish."
  },
  {
    "word": "self-service",
    "phonetic": "[self-ˈsɜːvɪs]",
    "root": "self + service",
    "meaning": "自助,自我服务的",
    "example": "Look at the self-service."
  },
  {
    "word": "semicircle",
    "phonetic": "[ˈsemɪsɜːk(ə)l]",
    "root": "semi-(半) + circle(圈子 圆)",
    "meaning": "半圆",
    "example": "This is the semicircle."
  },
  {
    "word": "senior",
    "phonetic": "[ˈsiːnɪə(r)]",
    "root": "senior (年长的 资深的 高年级的)",
    "meaning": "年长的,资深的,高年级的 n. 上级长辈高年级生",
    "example": "It is very senior."
  },
  {
    "word": "sense",
    "phonetic": "[sens]",
    "root": "sense (感觉意识)",
    "meaning": "感觉意识",
    "example": "This is the sense."
  },
  {
    "word": "sensitive",
    "phonetic": "[ˈsensɪtɪv]",
    "root": "词根 sens(感觉)",
    "meaning": "体贴的,善解人意的",
    "example": "It looks sensitive."
  },
  {
    "word": "sentence",
    "phonetic": "[ˈsent(ə)ns]",
    "root": "词根 sent(感觉)",
    "meaning": "句子",
    "example": "I like the sentence."
  },
  {
    "word": "separate",
    "phonetic": "[ˈsepərət]",
    "root": "separate (使分开使分离a. 单独的)",
    "meaning": "使分开使分离a. 单独的分开的",
    "example": "Please separate it."
  },
  {
    "word": "separately",
    "phonetic": "[ˈsepərətlɪ]",
    "root": "separate(使分开使分离a. 单独的) + -ly(副词（...地）)",
    "meaning": "单独地各自地",
    "example": "He did it separately."
  },
  {
    "word": "separation",
    "phonetic": "[sepəˈreɪʃ(ə)n]",
    "root": "separation (分离隔离)",
    "meaning": "分离隔离",
    "example": "This is the separation."
  },
  {
    "word": "september",
    "phonetic": "[səpˈtembə(r)]",
    "root": "september (9月)",
    "meaning": "9月",
    "example": "I can see the september."
  },
  {
    "word": "serious",
    "phonetic": "[ˈsɪərɪəs]",
    "root": "serious (严肃的 严重的 认真的)",
    "meaning": "严肃的,严重的,认真的",
    "example": "It is very serious."
  },
  {
    "word": "servant",
    "phonetic": "[ˈsɜːvənt]",
    "root": "词根 serv(服务/保存)",
    "meaning": "仆人佣人",
    "example": "I can see the servant."
  },
  {
    "word": "serve",
    "phonetic": "[sɜːv]",
    "root": "serve (招待（顾客等） 服务)",
    "meaning": "招待（顾客等）,服务",
    "example": "Please serve it."
  },
  {
    "word": "service",
    "phonetic": "[ˈsɜːvɪs]",
    "root": "词根 serv(服务/保存)",
    "meaning": "服务",
    "example": "I can see the service."
  },
  {
    "word": "service-charge",
    "phonetic": "[ˈsɜːvɪs-tʃɑːdʒ]",
    "root": "service + charge",
    "meaning": "服务费,小费",
    "example": "Look at the service-charge."
  },
  {
    "word": "session",
    "phonetic": "[ˈseʃ(ə)n]",
    "root": "词根 sess(坐)",
    "meaning": "一场,一节,一段时间",
    "example": "This is the session."
  },
  {
    "word": "settle",
    "phonetic": "[ˈset(ə)l]",
    "root": "settle (安家定居)",
    "meaning": "安家定居",
    "example": "Please settle it."
  },
  {
    "word": "settlement",
    "phonetic": "[ˈsetəlmənt]",
    "root": "settle(安家定居) + -ment(名词（行为/结果）)",
    "meaning": "新拓居地（美）部落村落",
    "example": "I can see the settlement."
  },
  {
    "word": "settler",
    "phonetic": "[ˈsetlə(r)]",
    "root": "settler (移居者开拓者)",
    "meaning": "移居者开拓者",
    "example": "I like the settler."
  },
  {
    "word": "seven",
    "phonetic": "[ˈsev(ə)n]",
    "root": "seven (七)",
    "meaning": "七",
    "example": "I get up at seven."
  },
  {
    "word": "seventeen",
    "phonetic": "[sevənˈtiːn]",
    "root": "seventeen (十七)",
    "meaning": "十七",
    "example": "I am seventeen."
  },
  {
    "word": "seventh",
    "phonetic": "[ˈsevənθ]",
    "root": "seven(七) + -th(名词（性质）)",
    "meaning": "第七",
    "example": "She lives on the seventh floor."
  },
  {
    "word": "seventy",
    "phonetic": "[ˈsevəntɪ]",
    "root": "seventy (七十)",
    "meaning": "七十",
    "example": "There are seventy people."
  },
  {
    "word": "several",
    "phonetic": "[ˈsevr(ə)l]",
    "root": "several (几个 数个 a.若干)",
    "meaning": "几个,数个 a.若干",
    "example": "It is very several."
  },
  {
    "word": "severe",
    "phonetic": "[sɪˈvɪə(r)]",
    "root": "severe (极为恶劣 十分严重的)",
    "meaning": "极为恶劣,十分严重的",
    "example": "It is very severe."
  },
  {
    "word": "sex",
    "phonetic": "[seks]",
    "root": "sex (性性别)",
    "meaning": "性性别",
    "example": "This is the sex."
  },
  {
    "word": "shabby",
    "phonetic": "[ˈʃæbɪ]",
    "root": "shabby (破旧 破烂 衣衫褴褛的)",
    "meaning": "破旧,破烂,衣衫褴褛的",
    "example": "This is very shabby."
  },
  {
    "word": "shade",
    "phonetic": "[ʃeɪd]",
    "root": "shade (阴凉处树荫处)",
    "meaning": "阴凉处树荫处",
    "example": "I can see the shade."
  },
  {
    "word": "shadow",
    "phonetic": "[ˈʃædəʊ]",
    "root": "shadow (影子 阴影)",
    "meaning": "影子, 阴影",
    "example": "Look at the shadow."
  },
  {
    "word": "shallow",
    "phonetic": "[ˈʃæləʊ]",
    "root": "shallow (浅的 不深的 肤浅的)",
    "meaning": "浅的,不深的,肤浅的",
    "example": "It is very shallow."
  },
  {
    "word": "shame",
    "phonetic": "[ʃeɪm]",
    "root": "shame (遗憾的事羞愧)",
    "meaning": "遗憾的事羞愧",
    "example": "Look at the shame."
  },
  {
    "word": "shanghai",
    "phonetic": "[ʃæŋˈhaɪ]",
    "root": "shanghai (上海)",
    "meaning": "上海",
    "example": "I like the shanghai."
  },
  {
    "word": "shape",
    "phonetic": "[ʃeɪp]",
    "root": "shape (形状外形 v. 使成型制)",
    "meaning": "形状外形 v. 使成型制造塑造",
    "example": "I can see the shape."
  },
  {
    "word": "share",
    "phonetic": "[ʃeə(r)]",
    "root": "share (分享共同使用)",
    "meaning": "分享共同使用",
    "example": "Please share it."
  },
  {
    "word": "shark",
    "phonetic": "[ʃɑːk]",
    "root": "shark (鲨鱼)",
    "meaning": "鲨鱼",
    "example": "The shark swims in the sea."
  },
  {
    "word": "sharp",
    "phonetic": "[ʃɑːp]",
    "root": "sharp (锋利的尖的)",
    "meaning": "锋利的尖的",
    "example": "It looks sharp."
  },
  {
    "word": "sharpen",
    "phonetic": "[ˈʃɑːpən]",
    "root": "sharp(锋利的尖的) + -en(使成为/...的)",
    "meaning": "（使）变锐利削尖",
    "example": "Please sharpen it."
  },
  {
    "word": "sharpener",
    "phonetic": "[ˈʃɑːpənə(r)]",
    "root": "sharpen(（使）变锐利削尖) + -er(人/物/工具)",
    "meaning": "削尖用的器具",
    "example": "Look at the sharpener."
  },
  {
    "word": "she",
    "phonetic": "[ʃiː]",
    "root": "she (她)",
    "meaning": "她",
    "example": "She is my sister."
  },
  {
    "word": "sheet",
    "phonetic": "[ʃiːt]",
    "root": "sheet (成幅的薄片薄板)",
    "meaning": "成幅的薄片薄板",
    "example": "I like the sheet."
  },
  {
    "word": "shelter",
    "phonetic": "[ˈʃeltə(r)]",
    "root": "shelter (掩蔽隐蔽处)",
    "meaning": "掩蔽隐蔽处",
    "example": "I can see the shelter."
  },
  {
    "word": "shine",
    "phonetic": "[ʃaɪn]",
    "root": "shine (光泽光彩阳光晴天光(亮))",
    "meaning": "光泽光彩阳光晴天光(亮)",
    "example": "I like the shine."
  },
  {
    "word": "ship",
    "phonetic": "[ʃɪp]",
    "root": "ship (船轮船 vi. 用船装运)",
    "meaning": "船轮船 vi. 用船装运",
    "example": "Look at the ship."
  },
  {
    "word": "shirt",
    "phonetic": "[ʃɜːt]",
    "root": "shirt (男衬衫)",
    "meaning": "男衬衫",
    "example": "This is the shirt."
  },
  {
    "word": "shock",
    "phonetic": "[ʃɔk]",
    "root": "shock (使震惊)",
    "meaning": "使震惊",
    "example": "You can shock it."
  },
  {
    "word": "shoe",
    "phonetic": "[ʃuː]",
    "root": "shoe (鞋)",
    "meaning": "鞋",
    "example": "I have a new pair of shoes."
  },
  {
    "word": "shooting",
    "phonetic": "[ˈʃuːtɪŋ]",
    "root": "shooting (射击)",
    "meaning": "射击",
    "example": "I like the shooting."
  },
  {
    "word": "shop",
    "phonetic": "[ʃɔp]",
    "root": "shop (买东西 n. 商店 车间)",
    "meaning": "买东西 n. 商店,车间",
    "example": "You can shop it."
  },
  {
    "word": "shopkeeper",
    "phonetic": "[ˈʃɔpkiːpə(r)]",
    "root": "shopkeeper (店主零售商人)",
    "meaning": "店主零售商人",
    "example": "Look at the shopkeeper."
  },
  {
    "word": "shopping",
    "phonetic": "[ˈʃɔpɪŋ]",
    "root": "shopping (买东西)",
    "meaning": "买东西",
    "example": "Look at the shopping."
  },
  {
    "word": "shore",
    "phonetic": "[ʃɔː(r)]",
    "root": "shore (滨岸)",
    "meaning": "滨岸",
    "example": "I can see the shore."
  },
  {
    "word": "short",
    "phonetic": "[ʃɔːt]",
    "root": "short (短的矮的)",
    "meaning": "短的矮的",
    "example": "It is very short."
  },
  {
    "word": "shortcoming",
    "phonetic": "[ˈʃɔːtkʌmɪŋ]",
    "root": "shortcoming (缺点短处)",
    "meaning": "缺点短处",
    "example": "I can see the shortcoming."
  },
  {
    "word": "shortly",
    "phonetic": "[ˈʃɔːtlɪ]",
    "root": "short(短的) + -ly(副词（...地）)",
    "meaning": "不久",
    "example": "She spoke shortly."
  },
  {
    "word": "shorts",
    "phonetic": "[ʃɔːts]",
    "root": "shorts (短裤运动短裤)",
    "meaning": "短裤运动短裤",
    "example": "I like the shorts."
  },
  {
    "word": "shot",
    "phonetic": "[ʃɔt]",
    "root": "shot (射击开枪开炮射击声子弹)",
    "meaning": "射击开枪开炮射击声子弹",
    "example": "This is the shot."
  },
  {
    "word": "should",
    "phonetic": "[ʃɔt]",
    "root": "should (mod. 应当应该会 v)",
    "meaning": "mod. 应当应该会 v. aux.会,应该（shall的过去时态）",
    "example": "You should rest."
  },
  {
    "word": "shoulder",
    "phonetic": "[ˈʃəʊldə(r)]",
    "root": "should(mod. 应当应该会 v) + -er(人/物/工具)",
    "meaning": "肩膀,(道路的)路肩",
    "example": "Look at the shoulder."
  },
  {
    "word": "shout",
    "phonetic": "[ˈʃəʊldə(r)]",
    "root": "shout (& v. 喊高声呼喊)",
    "meaning": "& v. 喊高声呼喊",
    "example": "I can see the shout."
  },
  {
    "word": "show",
    "phonetic": "[ʃəʊ]",
    "root": "show (展示 展览（会） 演出)",
    "meaning": "展示,展览（会）;演出",
    "example": "Show me your photo."
  },
  {
    "word": "shower",
    "phonetic": "[ˈʃaʊə(r)]",
    "root": "show(展示给……看) + -er(人/物/工具)",
    "meaning": "阵雨淋浴",
    "example": "This is the shower."
  },
  {
    "word": "shuttle",
    "phonetic": "[ˈʃʌt(ə)l]",
    "root": "shuttle (合拢 （往返与两个定点之)",
    "meaning": "合拢 （往返与两个定点之间的）（火车汽车飞机）班车/机",
    "example": "I can see the shuttle."
  },
  {
    "word": "shyv",
    "phonetic": "[ʃaɪ]",
    "root": "shyv (害羞的)",
    "meaning": "害羞的",
    "example": "It looks shyv."
  },
  {
    "word": "sick",
    "phonetic": "[sɪk]",
    "root": "sick (有病 患病的 （想）呕吐)",
    "meaning": "有病,患病的,（想）呕吐",
    "example": "He is sick."
  },
  {
    "word": "sickness",
    "phonetic": "[ˈsɪknɪs]",
    "root": "sick(患病的) + -ness(名词（性质/状态）)",
    "meaning": "疾病",
    "example": "I can see the sickness."
  },
  {
    "word": "side",
    "phonetic": "[ˈsɪknɪs]",
    "root": "side (边旁边面侧面)",
    "meaning": "边旁边面侧面",
    "example": "I like the side."
  },
  {
    "word": "sideway",
    "phonetic": "[ˈsaɪdweɪz]",
    "root": "词根 sid(坐)",
    "meaning": "岔路旁路",
    "example": "Look at the sideway."
  },
  {
    "word": "sideways",
    "phonetic": "[ˈsaɪdweɪz]",
    "root": "词根 sid(坐)",
    "meaning": "斜向一边的",
    "example": "He ran sideways."
  },
  {
    "word": "sigh",
    "phonetic": "[saɪ]",
    "root": "sigh (叹息叹气)",
    "meaning": "叹息叹气",
    "example": "Please sigh it."
  },
  {
    "word": "sight",
    "phonetic": "[saɪ]",
    "root": "sight (情景风景视力)",
    "meaning": "情景风景视力",
    "example": "I can see the sight."
  },
  {
    "word": "sightseeing",
    "phonetic": "[ˈsaɪtsiːɪŋ]",
    "root": "sightseeing (游览观光)",
    "meaning": "游览观光",
    "example": "Look at the sightseeing."
  },
  {
    "word": "sign",
    "phonetic": "[saɪn]",
    "root": "sign (符号标记)",
    "meaning": "符号标记",
    "example": "I can see the sign."
  },
  {
    "word": "signal",
    "phonetic": "[ˈsɪɡn(ə)l]",
    "root": "sign(标记 符号 痕迹) + -al(...的)",
    "meaning": "信号暗号",
    "example": "Look at the signal."
  },
  {
    "word": "signature",
    "phonetic": "[ˈsɪɡnətʃə(r)]",
    "root": "词根 sign(标记)",
    "meaning": "签名",
    "example": "Look at the signature."
  },
  {
    "word": "significance",
    "phonetic": "[ˈsɪɡnətʃə(r)]",
    "root": "词根 sign(标记)",
    "meaning": "重要性意义",
    "example": "I like the significance."
  },
  {
    "word": "silence",
    "phonetic": "[ˈsaɪləns]",
    "root": "silence (安静沉默)",
    "meaning": "安静沉默",
    "example": "I can see the silence."
  },
  {
    "word": "silk",
    "phonetic": "[sɪlk]",
    "root": "silk (（蚕）丝丝织品)",
    "meaning": "（蚕）丝丝织品",
    "example": "I can see the silk."
  },
  {
    "word": "silly",
    "phonetic": "[ˈsɪlɪ]",
    "root": "silly (傻的愚蠢的)",
    "meaning": "傻的愚蠢的",
    "example": "It is silly."
  },
  {
    "word": "silver",
    "phonetic": "[ˈsɪlvə(r)]",
    "root": "silver (银)",
    "meaning": "银",
    "example": "I can see the silver."
  },
  {
    "word": "similar",
    "phonetic": "[ˈsɪmɪlə(r)]",
    "root": "词根 simil(相似)",
    "meaning": "相似的像",
    "example": "It is similar."
  },
  {
    "word": "simple",
    "phonetic": "[ˈsɪmp(ə)l]",
    "root": "simple (简单的简易的)",
    "meaning": "简单的简易的",
    "example": "This is the simple."
  },
  {
    "word": "simple-minded",
    "phonetic": "[ˈsɪmp(ə)l maɪndɪ]",
    "root": "simple + minded",
    "meaning": "纯朴,头脑简单",
    "example": "It is very simple-minded."
  },
  {
    "word": "simplify",
    "phonetic": "[ˈsɪmplɪfaɪ]",
    "root": "simplify (使简化使简易)",
    "meaning": "使简化使简易",
    "example": "We simplify it."
  },
  {
    "word": "simply",
    "phonetic": "[ˈsɪmplɪ]",
    "root": "simply (简单地 (加强语气)的确)",
    "meaning": "简单地,(加强语气)的确",
    "example": "They worked simply."
  },
  {
    "word": "since",
    "phonetic": "[sɪns]",
    "root": "since (从那时以来 conj. )",
    "meaning": "从那时以来 conj. 从…以来…以后由于 prep. 从…以来",
    "example": "I have known him since 2010."
  },
  {
    "word": "sincerely",
    "phonetic": "[sɪn'sɪrlɪ /-'sɪəl-]",
    "root": "sincere(真诚的 真挚的) + -ly(副词（...地）)",
    "meaning": "真诚地",
    "example": "They worked sincerely."
  },
  {
    "word": "singer",
    "phonetic": "[sɪŋ]",
    "root": "sing(唱歌) + -er(人/物/工具)",
    "meaning": "歌唱家歌手",
    "example": "Look at the singer."
  },
  {
    "word": "single",
    "phonetic": "[ˈsɪŋɡ(ə)l]",
    "root": "single (单一的单个的)",
    "meaning": "单一的单个的",
    "example": "It is very single."
  },
  {
    "word": "sink",
    "phonetic": "[sɪŋk]",
    "root": "sink (洗涤槽污水槽)",
    "meaning": "洗涤槽污水槽",
    "example": "I like the sink."
  },
  {
    "word": "sir",
    "phonetic": "[sɜː(r)]",
    "root": "sir (先生阁下)",
    "meaning": "先生阁下",
    "example": "Look at the sir."
  },
  {
    "word": "sister",
    "phonetic": "[ˈsɪstə(r)]",
    "root": "sister (姐妹)",
    "meaning": "姐妹",
    "example": "My sister is a student."
  },
  {
    "word": "sister-in-law",
    "phonetic": "[ˈsɪstə(r) -ɪn-lɔː]",
    "root": "sister(姐妹) + in-law(姻亲)",
    "meaning": "嫂弟媳",
    "example": "I like the sister-in-law."
  },
  {
    "word": "situation",
    "phonetic": "[sɪtjʊˈeɪʃ(ə)n]",
    "root": "situation (形势情况)",
    "meaning": "形势情况",
    "example": "This is the situation."
  },
  {
    "word": "six",
    "phonetic": "[sɪks]",
    "root": "six (六)",
    "meaning": "六",
    "example": "There are six days left."
  },
  {
    "word": "sixth",
    "phonetic": "[sɪksθ]",
    "root": "six(六) + -th(名词（性质）)",
    "meaning": "第六",
    "example": "He is in sixth grade."
  },
  {
    "word": "sixty",
    "phonetic": "[ˈsɪkstɪ]",
    "root": "sixty (六十)",
    "meaning": "六十",
    "example": "A minute has sixty seconds."
  },
  {
    "word": "sixteen",
    "phonetic": "[ˈsɪkstɪ]",
    "root": "sixteen (十六)",
    "meaning": "十六",
    "example": "There are sixteen seats."
  },
  {
    "word": "sixteenth",
    "phonetic": "[sɪksˈtiːnθ]",
    "root": "sixteen(十六) + -th(名词（性质）)",
    "meaning": "第十六",
    "example": "There are sixteenth apples."
  },
  {
    "word": "size",
    "phonetic": "[sɪksˈtiːnθ]",
    "root": "size (尺寸大小)",
    "meaning": "尺寸大小",
    "example": "I can see the size."
  },
  {
    "word": "skate",
    "phonetic": "[sɪksˈtiːnθ]",
    "root": "skate (溜冰滑冰)",
    "meaning": "溜冰滑冰",
    "example": "You can skate it."
  },
  {
    "word": "skateboard",
    "phonetic": "[ˈskeɪtbɔːd]",
    "root": "skateboard (冰鞋滑板)",
    "meaning": "冰鞋滑板",
    "example": "Look at the skateboard."
  },
  {
    "word": "ski",
    "phonetic": "[skiː]",
    "root": "ski (& vi. 滑雪板滑雪)",
    "meaning": "& vi. 滑雪板滑雪",
    "example": "I can see the ski."
  },
  {
    "word": "skill",
    "phonetic": "[skiː]",
    "root": "skill (技能技巧)",
    "meaning": "技能技巧",
    "example": "I can see the skill."
  },
  {
    "word": "skilled",
    "phonetic": "[skiː]",
    "root": "skilled (熟练的有技能的)",
    "meaning": "熟练的有技能的",
    "example": "It is very skilled."
  },
  {
    "word": "skillful",
    "phonetic": "[ˈskɪlf(ə)l]",
    "root": "skill(技能技巧) + -ful(充满...的)",
    "meaning": "熟练,精湛的,灵巧的",
    "example": "It is very skillful."
  },
  {
    "word": "skillfully",
    "phonetic": "['skilfuli]",
    "root": "skillful(熟练 精湛的 灵巧的) + -ly(副词（...地）)",
    "meaning": "精湛地,巧妙地",
    "example": "She spoke skillfully."
  },
  {
    "word": "skin",
    "phonetic": "[skɪn]",
    "root": "skin (皮皮肤兽皮)",
    "meaning": "皮皮肤兽皮",
    "example": "I can see the skin."
  },
  {
    "word": "skip",
    "phonetic": "[skɪp]",
    "root": "skip (蹦蹦跳跳跳绳)",
    "meaning": "蹦蹦跳跳跳绳",
    "example": "Please skip it."
  },
  {
    "word": "skipping",
    "phonetic": "[skɪpɪŋ]",
    "root": "skipping (（跳绳用）绳)",
    "meaning": "（跳绳用）绳",
    "example": "I can see the skipping."
  },
  {
    "word": "skirt",
    "phonetic": "[skɜːt]",
    "root": "skirt (女裙)",
    "meaning": "女裙",
    "example": "I like the skirt."
  },
  {
    "word": "sky",
    "phonetic": "[skaɪ]",
    "root": "sky (天天空)",
    "meaning": "天天空",
    "example": "I can see the sky."
  },
  {
    "word": "skyscraper",
    "phonetic": "[ˈskaɪskreɪpə(r)]",
    "root": "skyscraper (摩天楼)",
    "meaning": "摩天楼",
    "example": "I can see the skyscraper."
  },
  {
    "word": "slave",
    "phonetic": "[sleɪv]",
    "root": "slave (奴隶)",
    "meaning": "奴隶",
    "example": "I like the slave."
  },
  {
    "word": "slavery",
    "phonetic": "[ˈsleɪvərɪ]",
    "root": "slavery (奴隶制度)",
    "meaning": "奴隶制度",
    "example": "This is the slavery."
  },
  {
    "word": "sleep",
    "phonetic": "[sliːp]",
    "root": "sleep (睡觉)",
    "meaning": "睡觉",
    "example": "I sleep eight hours."
  },
  {
    "word": "sleepy",
    "phonetic": "[sliːp]",
    "root": "sleepy (想睡的 困倦的 瞌睡的)",
    "meaning": "想睡的,困倦的,瞌睡的",
    "example": "It looks sleepy."
  },
  {
    "word": "sleeve",
    "phonetic": "[sliːv]",
    "root": "sleeve (袖子袖套)",
    "meaning": "袖子袖套",
    "example": "Look at the sleeve."
  },
  {
    "word": "slice",
    "phonetic": "[sliːv]",
    "root": "slice (片切面（薄）片)",
    "meaning": "片切面（薄）片",
    "example": "This is the slice."
  },
  {
    "word": "slide",
    "phonetic": "[slaɪd]",
    "root": "slide (幻灯片 滑道 v.滑行 )",
    "meaning": "幻灯片,滑道 v.滑行,滑动",
    "example": "I can see the slide."
  },
  {
    "word": "slight",
    "phonetic": "[slaɪt]",
    "root": "slight (轻微的细小的)",
    "meaning": "轻微的细小的",
    "example": "It is slight."
  },
  {
    "word": "slim",
    "phonetic": "[slɪm]",
    "root": "slim (苗条的纤细的)",
    "meaning": "苗条的纤细的",
    "example": "This is very slim."
  },
  {
    "word": "slip",
    "phonetic": "[slɪp]",
    "root": "slip (片条纸片纸条)",
    "meaning": "片条纸片纸条",
    "example": "Look at the slip."
  },
  {
    "word": "slow",
    "phonetic": "[slɪp]",
    "root": "slow (慢慢地缓慢地)",
    "meaning": "慢慢地缓慢地",
    "example": "This is very slow."
  },
  {
    "word": "small",
    "phonetic": "[smɔːl]",
    "root": "small (小的少的)",
    "meaning": "小的少的",
    "example": "It is small."
  },
  {
    "word": "smart",
    "phonetic": "[smɑːt]",
    "root": "smart (灵巧的伶俐的（人服装等）)",
    "meaning": "灵巧的伶俐的（人服装等）时髦的帅的",
    "example": "This is very smart."
  },
  {
    "word": "smelly",
    "phonetic": "[ˈsmelɪ]",
    "root": "smelly (有臭味的 发出臭味的)",
    "meaning": "有臭味的,发出臭味的",
    "example": "It looks smelly."
  },
  {
    "word": "smile",
    "phonetic": "[smaɪl]",
    "root": "smile (& v. 微笑)",
    "meaning": "& v. 微笑",
    "example": "She smiled at me."
  },
  {
    "word": "smog",
    "phonetic": "[smaɪl]",
    "root": "smog (烟雾(= smoke +)",
    "meaning": "烟雾(= smoke + fog)",
    "example": "This is the smog."
  },
  {
    "word": "smoke",
    "phonetic": "[smaɪl]",
    "root": "smoke (烟 v. 冒烟吸烟)",
    "meaning": "烟 v. 冒烟吸烟",
    "example": "I like the smoke."
  },
  {
    "word": "smoke-free",
    "phonetic": "[sməʊk-friː]",
    "root": "smoke + free",
    "meaning": "非吸烟的,无烟的",
    "example": "It looks smoke-free."
  },
  {
    "word": "smoker",
    "phonetic": "[ˈsməʊkə(r)]",
    "root": "smoker (吸烟者)",
    "meaning": "吸烟者",
    "example": "I like the smoker."
  },
  {
    "word": "smoking",
    "phonetic": "[ˈsməʊkɪŋ]",
    "root": "smoking (吸烟 抽烟 冒烟)",
    "meaning": "吸烟,抽烟;冒烟",
    "example": "Look at the smoking."
  },
  {
    "word": "smooth",
    "phonetic": "[ˈsməʊkɪŋ]",
    "root": "smooth (光滑的 平坦的)",
    "meaning": "光滑的;平坦的",
    "example": "It looks smooth."
  },
  {
    "word": "snack",
    "phonetic": "[snæk]",
    "root": "snack (小吃)",
    "meaning": "小吃",
    "example": "This is the snack."
  },
  {
    "word": "snack bar",
    "phonetic": "[snæk bɑː]",
    "root": "snack(小吃) + bar(条（长方）块棒横木 n.)",
    "meaning": "快餐店",
    "example": "I can see the snack bar."
  },
  {
    "word": "snake",
    "phonetic": "[sneɪk]",
    "root": "snake (蛇v.蛇般爬行 蜿蜒行进)",
    "meaning": "蛇v.蛇般爬行;蜿蜒行进",
    "example": "Look at the snake."
  },
  {
    "word": "snatch",
    "phonetic": "[sneɪk]",
    "root": "snatch (夺夺得夺走)",
    "meaning": "夺夺得夺走",
    "example": "Please snatch it."
  },
  {
    "word": "sneaker",
    "phonetic": "[sneɪk]",
    "root": "sneaker (（复）轻便运动鞋（美）)",
    "meaning": "（复）轻便运动鞋（美）",
    "example": "I can see the sneaker."
  },
  {
    "word": "sneeze",
    "phonetic": "[sneɪk]",
    "root": "sneeze (打喷嚏)",
    "meaning": "打喷嚏",
    "example": "You can sneeze it."
  },
  {
    "word": "sniff",
    "phonetic": "[snɪf]",
    "root": "sniff (抽鼻子（哭 患感冒时）)",
    "meaning": "抽鼻子（哭,患感冒时）",
    "example": "You can sniff it."
  },
  {
    "word": "snow",
    "phonetic": "[snəʊ]",
    "root": "snow (雪 vi.下雪)",
    "meaning": "雪 vi.下雪",
    "example": "I like the snow."
  },
  {
    "word": "snowball",
    "phonetic": "[ˈsnəʊbɔːl]",
    "root": "snowball (雪球)",
    "meaning": "雪球",
    "example": "This is the snowball."
  },
  {
    "word": "snowman",
    "phonetic": "[ˈsnəʊmæn]",
    "root": "snowman (雪人)",
    "meaning": "雪人",
    "example": "I like the snowman."
  },
  {
    "word": "snowy",
    "phonetic": "[ˈsnəʊɪ]",
    "root": "snowy (雪(白)的下雪的多(积))",
    "meaning": "雪(白)的下雪的多(积)雪的",
    "example": "It looks snowy."
  },
  {
    "word": "so",
    "phonetic": "[səʊ]",
    "root": "so (如此这么非常同样 con)",
    "meaning": "如此这么非常同样 conj. 因此所以",
    "example": "I was tired, so I slept."
  },
  {
    "word": "soap",
    "phonetic": "[səʊp]",
    "root": "soap (肥皂)",
    "meaning": "肥皂",
    "example": "I like the soap."
  },
  {
    "word": "sob",
    "phonetic": "[səʊp]",
    "root": "sob (& v. 抽泣啜泣)",
    "meaning": "& v. 抽泣啜泣",
    "example": "This is the sob."
  },
  {
    "word": "soccer",
    "phonetic": "[ˈsɔkə(r)]",
    "root": "soccer (英式足球)",
    "meaning": "英式足球",
    "example": "I can see the soccer."
  },
  {
    "word": "social",
    "phonetic": "[ˈsəʊʃ(ə)l]",
    "root": "social (社会的社交的)",
    "meaning": "社会的社交的",
    "example": "This is very social."
  },
  {
    "word": "socialism",
    "phonetic": "[ˈsəʊʃəlɪz(ə)m]",
    "root": "social(社会的社交的) + -ism(主义/学说)",
    "meaning": "社会主义",
    "example": "This is the socialism."
  },
  {
    "word": "socialist",
    "phonetic": "[ˈsəʊʃəlɪst]",
    "root": "social(社会的社交的) + -ist(人（...家/主义者）)",
    "meaning": "社会主义的",
    "example": "This is very socialist."
  },
  {
    "word": "society",
    "phonetic": "[səˈsaɪətɪ]",
    "root": "society (社会)",
    "meaning": "社会",
    "example": "Look at the society."
  },
  {
    "word": "sock",
    "phonetic": "[sɔk]",
    "root": "sock (短袜)",
    "meaning": "短袜",
    "example": "Look at the sock."
  },
  {
    "word": "socket",
    "phonetic": "[ˈsɔkɪt]",
    "root": "socket (（电源）插座)",
    "meaning": "（电源）插座",
    "example": "I like the socket."
  },
  {
    "word": "sofa",
    "phonetic": "[ˈsɔkɪt]",
    "root": "sofa (（长）沙发)",
    "meaning": "（长）沙发",
    "example": "I like the sofa."
  },
  {
    "word": "software",
    "phonetic": "[sɔft; (US) sɔːft]",
    "root": "software (软件)",
    "meaning": "软件",
    "example": "I like the software."
  },
  {
    "word": "soft drink",
    "phonetic": "[sɔft drɪŋk]",
    "root": "soft drink ((不含酒精)清凉饮料)",
    "meaning": "(不含酒精)清凉饮料",
    "example": "This is the soft drink."
  },
  {
    "word": "softball",
    "phonetic": "[ˈsɔftbɔːl]",
    "root": "softball (垒球)",
    "meaning": "垒球",
    "example": "I can see the softball."
  },
  {
    "word": "soil",
    "phonetic": "[sɔɪl]",
    "root": "soil (土壤土地)",
    "meaning": "土壤土地",
    "example": "I like the soil."
  },
  {
    "word": "solar",
    "phonetic": "[ˈsəʊlə(r)]",
    "root": "词根 sol(单独/太阳)",
    "meaning": "太阳的",
    "example": "This is very solar."
  },
  {
    "word": "soldier",
    "phonetic": "[ˈsəʊldʒə(r)]",
    "root": "词根 sol(单独/太阳)",
    "meaning": "士兵战士",
    "example": "This is the soldier."
  },
  {
    "word": "solid",
    "phonetic": "[ˈsɔlɪd]",
    "root": "词根 sol(单独/太阳)",
    "meaning": "结实的,固体的 n.固体",
    "example": "It is solid."
  },
  {
    "word": "some",
    "phonetic": "[sʌm]",
    "root": "some (一些若干有些某一 pro)",
    "meaning": "一些若干有些某一 pron. 若干一些",
    "example": "Look at the some."
  },
  {
    "word": "somebody",
    "phonetic": "[ˈsʌmbʌdɪ; ˈsʌmbədɪ]",
    "root": "somebody (某人有人有名气的人)",
    "meaning": "某人有人有名气的人",
    "example": "This is the somebody."
  },
  {
    "word": "someone",
    "phonetic": "[ˈsʌmwʌn]",
    "root": "someone (某一个人)",
    "meaning": "某一个人",
    "example": "Someone is calling."
  },
  {
    "word": "something",
    "phonetic": "[ˈsʌmθɪŋ]",
    "root": "something (某事某物)",
    "meaning": "某事某物",
    "example": "I want something to eat."
  },
  {
    "word": "sometimes",
    "phonetic": "[ˈsʌmtaɪmz]",
    "root": "sometimes (有时)",
    "meaning": "有时",
    "example": "I sometimes read at night."
  },
  {
    "word": "somewhere",
    "phonetic": "[ˈsʌmtaɪmz]",
    "root": "somewhere (在某处)",
    "meaning": "在某处",
    "example": "He ran somewhere."
  },
  {
    "word": "son",
    "phonetic": "[sʌn]",
    "root": "son (儿子)",
    "meaning": "儿子",
    "example": "Their son is five years old."
  },
  {
    "word": "song",
    "phonetic": "[sʌn]",
    "root": "song (歌唱歌曲)",
    "meaning": "歌唱歌曲",
    "example": "I can see the song."
  },
  {
    "word": "soon",
    "phonetic": "[sʌn]",
    "root": "soon (不久 很快 一会儿)",
    "meaning": "不久,很快,一会儿",
    "example": "I will be back soon."
  },
  {
    "word": "sorrow",
    "phonetic": "[ˈsɔrəʊ]",
    "root": "sorrow (悲伤悲痛)",
    "meaning": "悲伤悲痛",
    "example": "Look at the sorrow."
  },
  {
    "word": "sorry",
    "phonetic": "[ˈsɔrɪ]",
    "root": "sorry (对不起 抱歉 难过的)",
    "meaning": "对不起,抱歉;难过的",
    "example": "Sorry, I am late."
  },
  {
    "word": "so-so",
    "phonetic": "[səʊ-səʊ]",
    "root": "so + so",
    "meaning": "一般不怎么样凑合",
    "example": "This is very so-so."
  },
  {
    "word": "soul",
    "phonetic": "[səʊl]",
    "root": "soul (灵魂心灵气魄)",
    "meaning": "灵魂心灵气魄",
    "example": "I like the soul."
  },
  {
    "word": "sound",
    "phonetic": "[saʊnd]",
    "root": "sound (听起来 发出声音n.声音)",
    "meaning": "听起来,发出声音n.声音",
    "example": "Please sound it."
  },
  {
    "word": "soup",
    "phonetic": "[suːp]",
    "root": "soup (汤)",
    "meaning": "汤",
    "example": "The soup is hot."
  },
  {
    "word": "sour",
    "phonetic": "[ˈsaʊə(r)]",
    "root": "sour (酸的馊的)",
    "meaning": "酸的馊的",
    "example": "This is very sour."
  },
  {
    "word": "south",
    "phonetic": "[ˈsaʊə(r)]",
    "root": "south (南(方)的向南的从南来的)",
    "meaning": "南(方)的向南的从南来的 ad. 在南方向南方自南方 n. 南南方南风南部",
    "example": "This is very south."
  },
  {
    "word": "southern",
    "phonetic": "[ˈsʌð(ə)n]",
    "root": "southern (南部的南方的)",
    "meaning": "南部的南方的",
    "example": "It is very southern."
  },
  {
    "word": "southwest",
    "phonetic": "[sauθ'west]",
    "root": "southwest (西南)",
    "meaning": "西南",
    "example": "Look at the southwest."
  },
  {
    "word": "souvenirs",
    "phonetic": "[suːvəˈnɪə(r); (US) ˈsuːvənɪər]",
    "root": "souvenirs (旅游纪念品 纪念物)",
    "meaning": "旅游纪念品,纪念物",
    "example": "Look at the souvenirs."
  },
  {
    "word": "space",
    "phonetic": "[speɪs]",
    "root": "space (空间)",
    "meaning": "空间",
    "example": "This is the space."
  },
  {
    "word": "spaceship",
    "phonetic": "[ˈspeɪsʃɪp]",
    "root": "space(空间太空) + -ship(身份/关系/状态)",
    "meaning": "宇宙飞船",
    "example": "This is the spaceship."
  },
  {
    "word": "spade",
    "phonetic": "[speɪd]",
    "root": "spade (铲子 纸牌中的黑桃)",
    "meaning": "铲子;纸牌中的黑桃",
    "example": "I can see the spade."
  },
  {
    "word": "spanish",
    "phonetic": "[ˈspænɪʃ]",
    "root": "span(跨距 一段时间) + -ish(有点...的)",
    "meaning": "西班牙人的西班牙的西班牙语的 n. 西班牙语",
    "example": "Look at the spanish."
  },
  {
    "word": "spare",
    "phonetic": "[speə(r)]",
    "root": "spare (空闲 多余的剩余的)",
    "meaning": "空闲,多余的剩余的",
    "example": "Please spare it."
  },
  {
    "word": "sparrow",
    "phonetic": "[ˈspærəʊ]",
    "root": "sparrow (麻雀雀型鸟类)",
    "meaning": "麻雀雀型鸟类",
    "example": "Look at the sparrow."
  },
  {
    "word": "speaker",
    "phonetic": "[ˈspiːkə(r)]",
    "root": "speak(讲 说) + -er(人/物/工具)",
    "meaning": "演讲人演说家",
    "example": "I like the speaker."
  },
  {
    "word": "spear",
    "phonetic": "[spɪə(r)]",
    "root": "spear (矛枪梭镖)",
    "meaning": "矛枪梭镖",
    "example": "I can see the spear."
  },
  {
    "word": "special",
    "phonetic": "[ˈspeʃ(ə)l]",
    "root": "special (特别的专门的)",
    "meaning": "特别的专门的",
    "example": "This is very special."
  },
  {
    "word": "specialist",
    "phonetic": "[ˈspeʃəlɪst]",
    "root": "special(特别的特殊的) + -ist(人（...家/主义者）)",
    "meaning": "（医学）专家专科医生专家专业人员",
    "example": "I can see the specialist."
  },
  {
    "word": "specific",
    "phonetic": "[spɪˈsɪfɪk]",
    "root": "specific (明确的 具体的 独特的)",
    "meaning": "明确的,具体的,独特的",
    "example": "It looks specific."
  },
  {
    "word": "speech",
    "phonetic": "[spiːtʃ]",
    "root": "speech (演讲)",
    "meaning": "演讲",
    "example": "This is the speech."
  },
  {
    "word": "speed",
    "phonetic": "[spiːd]",
    "root": "speed (速度 v. （使）加速)",
    "meaning": "速度 v. （使）加速",
    "example": "I like the speed."
  },
  {
    "word": "spell",
    "phonetic": "[spiːd]",
    "root": "spell (拼写)",
    "meaning": "拼写",
    "example": "Can you spell your name?"
  },
  {
    "word": "spelling",
    "phonetic": "[ˈspelɪŋ]",
    "root": "spelling (拼写拼读)",
    "meaning": "拼写拼读",
    "example": "This is the spelling."
  },
  {
    "word": "spin",
    "phonetic": "[spɪn]",
    "root": "spin (& n. 纺（使）快速旋)",
    "meaning": "& n. 纺（使）快速旋转旋转旋转运动",
    "example": "You can spin it."
  },
  {
    "word": "spirit",
    "phonetic": "[ˈspɪrɪt]",
    "root": "词根 spir(呼吸)",
    "meaning": "精神",
    "example": "I can see the spirit."
  },
  {
    "word": "spiritual",
    "phonetic": "[ˈspɪrɪtʃʊəl]",
    "root": "词根 spir(呼吸)",
    "meaning": "精神的 心灵的",
    "example": "It is spiritual."
  },
  {
    "word": "spit",
    "phonetic": "[spɪt]",
    "root": "spit (吐唾沫吐痰)",
    "meaning": "吐唾沫吐痰",
    "example": "I spit it."
  },
  {
    "word": "splendid",
    "phonetic": "[ˈsplendɪd]",
    "root": "splendid (灿烂的辉煌的（口语）极好)",
    "meaning": "灿烂的辉煌的（口语）极好的",
    "example": "I like the splendid."
  },
  {
    "word": "split",
    "phonetic": "[splɪt]",
    "root": "split (撕开 切开)",
    "meaning": "撕开;切开",
    "example": "You can split it."
  },
  {
    "word": "spoken",
    "phonetic": "[ˈspəʊkən]",
    "root": "spoken (口语的)",
    "meaning": "口语的",
    "example": "It looks spoken."
  },
  {
    "word": "sponsor",
    "phonetic": "[ˈspɔnsə(r)]",
    "root": "sponsor (赞助者赞助商)",
    "meaning": "赞助者赞助商",
    "example": "This is the sponsor."
  },
  {
    "word": "spoon",
    "phonetic": "[spuːn]",
    "root": "spoon (匙 调羹)",
    "meaning": "匙, 调羹",
    "example": "I can see the spoon."
  },
  {
    "word": "spoonful",
    "phonetic": "[ˈspuːnfʊl]",
    "root": "spoon(勺子) + -ful(充满...的)",
    "meaning": "一匙（的量）",
    "example": "Look at the spoonful."
  },
  {
    "word": "sport",
    "phonetic": "[spɔːt]",
    "root": "sport (体育运动锻炼(复英)运动)",
    "meaning": "体育运动锻炼(复英)运动会",
    "example": "Look at the sport."
  },
  {
    "word": "spot",
    "phonetic": "[spɔt]",
    "root": "spot (斑点污点场所地点 v. )",
    "meaning": "斑点污点场所地点 v. 沾上污渍弄脏",
    "example": "This is the spot."
  },
  {
    "word": "spray",
    "phonetic": "[spreɪ]",
    "root": "spray (/ v. 水雾 喷雾(器)",
    "meaning": "/ v. 水雾,喷雾(器)喷洒",
    "example": "I can see the spray."
  },
  {
    "word": "spread",
    "phonetic": "[spred]",
    "root": "spread (延伸 展开)",
    "meaning": "延伸 展开",
    "example": "Please spread it."
  },
  {
    "word": "spring",
    "phonetic": "[sprɪŋ]",
    "root": "spring (春天 春季 n. 泉水 )",
    "meaning": "春天,春季 n. 泉水,泉",
    "example": "I can see the spring."
  },
  {
    "word": "spy",
    "phonetic": "[spaɪ]",
    "root": "spy (密探 间谍 v.侦探 刺)",
    "meaning": "密探,间谍 v.侦探,刺探",
    "example": "Look at the spy."
  },
  {
    "word": "square",
    "phonetic": "[skweə(r)]",
    "root": "square (广场 a. 平方的方形的)",
    "meaning": "广场 a. 平方的方形的宽而结实的（体格肩膀）",
    "example": "I can see the square."
  },
  {
    "word": "squid",
    "phonetic": "[skwɪd]",
    "root": "squid (鱿鱼)",
    "meaning": "鱿鱼",
    "example": "This is the squid."
  },
  {
    "word": "squirrel",
    "phonetic": "[ˈskwɪr(ə)l; (US) ˈskwɜːrəl]",
    "root": "squirrel (松鼠)",
    "meaning": "松鼠",
    "example": "I can see the squirrel."
  },
  {
    "word": "stable",
    "phonetic": "[ˈsteɪb(ə)l]",
    "root": "词根 sta(站)",
    "meaning": "稳固的牢固的",
    "example": "It is stable."
  },
  {
    "word": "stadium",
    "phonetic": "[ˈsteɪdɪəm]",
    "root": "词根 sta(站)",
    "meaning": "（露天）体育场",
    "example": "I can see the stadium."
  },
  {
    "word": "staff",
    "phonetic": "[stɑːf]",
    "root": "词根 sta(站)",
    "meaning": "全体职工（雇员）",
    "example": "Look at the staff."
  },
  {
    "word": "stage",
    "phonetic": "[steɪdʒ]",
    "root": "词根 sta(站)",
    "meaning": "舞台阶段",
    "example": "This is the stage."
  },
  {
    "word": "stain",
    "phonetic": "[steɪn]",
    "root": "词根 sta(站)",
    "meaning": "污点污渍染色剂",
    "example": "I can see the stain."
  },
  {
    "word": "stainless",
    "phonetic": "[ˈsteɪnlɪs]",
    "root": "stain(污点污渍染色剂) + -less(无...的)",
    "meaning": "无污点的",
    "example": "It looks stainless."
  },
  {
    "word": "stair",
    "phonetic": "[steə(r)]",
    "root": "词根 sta(站)",
    "meaning": "楼梯",
    "example": "I can see the stair."
  },
  {
    "word": "stamp",
    "phonetic": "[stæmp]",
    "root": "词根 sta(站)",
    "meaning": "邮票",
    "example": "I like the stamp."
  },
  {
    "word": "stand",
    "phonetic": "[stænd]",
    "root": "词根 sta(站)",
    "meaning": "站立停止立场地位台坛摊",
    "example": "He stands by the door."
  },
  {
    "word": "standard",
    "phonetic": "[ˈstændəd]",
    "root": "词根 sta(站)",
    "meaning": "& a. 标准（的）",
    "example": "I can see the standard."
  },
  {
    "word": "star",
    "phonetic": "[stɑː(r)]",
    "root": "star (星恒星)",
    "meaning": "星恒星",
    "example": "This is the star."
  },
  {
    "word": "stare",
    "phonetic": "[steə(r)]",
    "root": "词根 sta(站)",
    "meaning": "盯凝视",
    "example": "Please stare it."
  },
  {
    "word": "start",
    "phonetic": "[stɑːt]",
    "root": "词根 sta(站)",
    "meaning": "开始着手出发",
    "example": "Let's start now."
  },
  {
    "word": "starvation",
    "phonetic": "[stɑːˈveɪʃ(ə)n]",
    "root": "词根 sta(站)",
    "meaning": "饥饿 饿死",
    "example": "I can see the starvation."
  },
  {
    "word": "starve",
    "phonetic": "[stɑːv]",
    "root": "词根 sta(站)",
    "meaning": "饿死",
    "example": "We starve it."
  },
  {
    "word": "state",
    "phonetic": "[steɪt]",
    "root": "词根 sta(站)",
    "meaning": "状态 情形国家（美国的）州",
    "example": "I can see the state."
  },
  {
    "word": "station",
    "phonetic": "[ˈsteɪʃ(ə)n]",
    "root": "词根 sta(站)",
    "meaning": "站所车站电台",
    "example": "Look at the station."
  },
  {
    "word": "statement",
    "phonetic": "[ˈsteɪtmənt]",
    "root": "state(状态 情形国家（美国的）) + -ment(名词（行为/结果）)",
    "meaning": "声明陈诉说法",
    "example": "I like the statement."
  },
  {
    "word": "statistics",
    "phonetic": "[stəˈtɪstɪks]",
    "root": "词根 sta(站)",
    "meaning": "统计数字统计资料统计学",
    "example": "I like the statistics."
  },
  {
    "word": "statue",
    "phonetic": "[ˈstætjuː]",
    "root": "词根 sta(站)",
    "meaning": "法令法规章程",
    "example": "Look at the statue."
  },
  {
    "word": "status",
    "phonetic": "[ˈsteɪtəs]",
    "root": "词根 sta(站)",
    "meaning": "法律地位（身份）",
    "example": "This is the status."
  },
  {
    "word": "stay",
    "phonetic": "[steɪ]",
    "root": "stay (& vi. 停留逗留呆)",
    "meaning": "& vi. 停留逗留呆",
    "example": "Please stay here."
  },
  {
    "word": "steady",
    "phonetic": "[ˈstedɪ]",
    "root": "steady (稳固的平稳的)",
    "meaning": "稳固的平稳的",
    "example": "It looks steady."
  },
  {
    "word": "steak",
    "phonetic": "[steɪk]",
    "root": "steak (牛排肉排鱼排)",
    "meaning": "牛排肉排鱼排",
    "example": "This is the steak."
  },
  {
    "word": "steam",
    "phonetic": "[stiːm]",
    "root": "steam (汽水蒸气)",
    "meaning": "汽水蒸气",
    "example": "Look at the steam."
  },
  {
    "word": "steel",
    "phonetic": "[stiːl]",
    "root": "steel (钢钢铁)",
    "meaning": "钢钢铁",
    "example": "I like the steel."
  },
  {
    "word": "steep",
    "phonetic": "[stiːp]",
    "root": "steep (险峻的 陡峭的)",
    "meaning": "险峻的 陡峭的",
    "example": "It is steep."
  },
  {
    "word": "step",
    "phonetic": "[step]",
    "root": "step (脚步 台阶 梯级 vi.)",
    "meaning": "脚步,台阶,梯级 vi.走,跨步",
    "example": "Look at the step."
  },
  {
    "word": "step-mother",
    "phonetic": "[step-ˈmʌðə(r)]",
    "root": "step + mother",
    "meaning": "继母",
    "example": "Look at the step-mother."
  },
  {
    "word": "steward",
    "phonetic": "[ˈstjuːəd; (US) ˈstuːərd]",
    "root": "steward ((火车飞机轮船等)男服务)",
    "meaning": "(火车飞机轮船等)男服务员男乘务员",
    "example": "Look at the steward."
  },
  {
    "word": "stewardess",
    "phonetic": "[stjuːəˈdes, ˈstjuːədɪs]",
    "root": "stewardess (女乘务员 空中小姐)",
    "meaning": "女乘务员,空中小姐",
    "example": "I can see the stewardess."
  },
  {
    "word": "still",
    "phonetic": "[stɪl]",
    "root": "still (不动的 平静的ad.仍然)",
    "meaning": "不动的,平静的ad.仍然,还",
    "example": "It is still raining."
  },
  {
    "word": "stocking",
    "phonetic": "[ˈstɔkɪŋ]",
    "root": "stocking (长统袜)",
    "meaning": "长统袜",
    "example": "Look at the stocking."
  },
  {
    "word": "stomach",
    "phonetic": "[ˈstʌmək]",
    "root": "stomach (胃胃部)",
    "meaning": "胃胃部",
    "example": "I like the stomach."
  },
  {
    "word": "stomachache",
    "phonetic": "[ˈstʌməkeɪk]",
    "root": "stomachache (胃疼)",
    "meaning": "胃疼",
    "example": "This is the stomachache."
  },
  {
    "word": "stone",
    "phonetic": "[stəʊn]",
    "root": "stone (石头石料)",
    "meaning": "石头石料",
    "example": "I can see the stone."
  },
  {
    "word": "stop",
    "phonetic": "[stɔp]",
    "root": "stop (停（停车）站 v. 停停)",
    "meaning": "停（停车）站 v. 停停止阻止",
    "example": "Stop the car."
  },
  {
    "word": "stopwatch",
    "phonetic": "[ˈstɔpwɔtʃ]",
    "root": "stopwatch (记秒表跑表)",
    "meaning": "记秒表跑表",
    "example": "I can see the stopwatch."
  },
  {
    "word": "storage",
    "phonetic": "[ˈstɔːrɪdʒ]",
    "root": "storage (贮藏 储存)",
    "meaning": "贮藏 储存",
    "example": "I like the storage."
  },
  {
    "word": "store",
    "phonetic": "[stɔː(r)]",
    "root": "store (商店 vt. 储藏存储)",
    "meaning": "商店 vt. 储藏存储",
    "example": "I can see the store."
  },
  {
    "word": "storm",
    "phonetic": "[stɔːm]",
    "root": "storm (风暴暴（风）雨)",
    "meaning": "风暴暴（风）雨",
    "example": "I can see the storm."
  },
  {
    "word": "story",
    "phonetic": "[ˈstɔːrɪ]",
    "root": "story (故事小说)",
    "meaning": "故事小说",
    "example": "I can see the story."
  },
  {
    "word": "stout",
    "phonetic": "[staʊt]",
    "root": "stout (肥壮的厚实牢固的)",
    "meaning": "肥壮的厚实牢固的",
    "example": "This is very stout."
  },
  {
    "word": "stove",
    "phonetic": "[stəʊv]",
    "root": "stove (（供烹饪用的 ）火炉煤炉)",
    "meaning": "（供烹饪用的 ）火炉煤炉电炉",
    "example": "I can see the stove."
  },
  {
    "word": "straight",
    "phonetic": "[streɪt]",
    "root": "straight (一直的直的 ad. 一直)",
    "meaning": "一直的直的 ad. 一直地直地",
    "example": "It looks straight."
  },
  {
    "word": "straightforward",
    "phonetic": "[streɪtˈfɔːwəd]",
    "root": "straightforward (/ ad. 简单的坦率的)",
    "meaning": "/ ad. 简单的坦率的",
    "example": "It is straightforward."
  },
  {
    "word": "strait",
    "phonetic": "[streɪt]",
    "root": "strait (海峡)",
    "meaning": "海峡",
    "example": "I like the strait."
  },
  {
    "word": "strange",
    "phonetic": "[streɪndʒ]",
    "root": "strange (奇怪 奇特的 陌生的)",
    "meaning": "奇怪,奇特的,陌生的",
    "example": "It is very strange."
  },
  {
    "word": "stranger",
    "phonetic": "[ˈstreɪndʒə(r)]",
    "root": "stranger (陌生人外人)",
    "meaning": "陌生人外人",
    "example": "This is the stranger."
  },
  {
    "word": "straw",
    "phonetic": "[strɔː]",
    "root": "straw (稻草)",
    "meaning": "稻草",
    "example": "I like the straw."
  },
  {
    "word": "strawberry",
    "phonetic": "[ˈstrɔːbərɪ; (US) -berɪ]",
    "root": "straw(稻草) + berry(浆果)",
    "meaning": "草莓",
    "example": "I like strawberry milk."
  },
  {
    "word": "stream",
    "phonetic": "[striːm]",
    "root": "stream (小河溪流)",
    "meaning": "小河溪流",
    "example": "Look at the stream."
  },
  {
    "word": "street",
    "phonetic": "[striːt]",
    "root": "street (街街道)",
    "meaning": "街街道",
    "example": "I like the street."
  },
  {
    "word": "strength",
    "phonetic": "[streŋθ]",
    "root": "strength (力量力气)",
    "meaning": "力量力气",
    "example": "I can see the strength."
  },
  {
    "word": "strengthen",
    "phonetic": "[ˈstreŋθ(ə)n]",
    "root": "strength(力量力气) + -en(使成为/...的)",
    "meaning": "加强增强",
    "example": "You can strengthen it."
  },
  {
    "word": "stress",
    "phonetic": "[stres]",
    "root": "stress (精神压力心理负担 v. )",
    "meaning": "精神压力心理负担 v. 强调重读",
    "example": "Look at the stress."
  },
  {
    "word": "strict",
    "phonetic": "[strɪkt]",
    "root": "strict (严格的严密的)",
    "meaning": "严格的严密的",
    "example": "This is very strict."
  },
  {
    "word": "strike",
    "phonetic": "[straɪk]",
    "root": "strike (（钟）鸣 敲（响） 罢工)",
    "meaning": "（钟）鸣;敲（响）,罢工",
    "example": "You can strike it."
  },
  {
    "word": "string",
    "phonetic": "[strɪŋ]",
    "root": "string (细绳线带)",
    "meaning": "细绳线带",
    "example": "I can see the string."
  },
  {
    "word": "strong",
    "phonetic": "[strɔŋ; (US) strɔːɡ]",
    "root": "strong (强(壮)的坚固的强烈的坚)",
    "meaning": "强(壮)的坚固的强烈的坚强的",
    "example": "It is strong."
  },
  {
    "word": "struggle",
    "phonetic": "[ˈstrʌɡ(ə)l]",
    "root": "struggle (斗争)",
    "meaning": "斗争",
    "example": "We struggle it."
  },
  {
    "word": "stubborn",
    "phonetic": "[ˈstʌbən]",
    "root": "stubborn (固执的倔强的)",
    "meaning": "固执的倔强的",
    "example": "It is stubborn."
  },
  {
    "word": "student",
    "phonetic": "[ˈstjuːdənt]",
    "root": "study(学习) + -ent(人)",
    "meaning": "学生",
    "example": "I am a student."
  },
  {
    "word": "studio",
    "phonetic": "[ˈstjuːdɪəʊ]",
    "root": "studio (工作室演播室)",
    "meaning": "工作室演播室",
    "example": "This is the studio."
  },
  {
    "word": "study",
    "phonetic": "[ˈstʌdɪ]",
    "root": "study (学习研究 n. 书房)",
    "meaning": "学习研究 n. 书房",
    "example": "I study hard."
  },
  {
    "word": "stupid",
    "phonetic": "[ˈstjuːpɪd]",
    "root": "stupid (愚蠢的笨的)",
    "meaning": "愚蠢的笨的",
    "example": "It is stupid."
  },
  {
    "word": "style",
    "phonetic": "[staɪl]",
    "root": "style (方式作风款式)",
    "meaning": "方式作风款式",
    "example": "I can see the style."
  },
  {
    "word": "subject",
    "phonetic": "[ˈsʌbdʒɪkt]",
    "root": "subject (隶属的受支配的易受…的在)",
    "meaning": "隶属的受支配的易受…的在…条件下 vt. 使隶属使服从使受到 n. 题目主题学科主语主体",
    "example": "It is very subject."
  },
  {
    "word": "subjective",
    "phonetic": "[səbˈdʒektɪv]",
    "root": "subject(题目 题材) + -ive(有...性质的)",
    "meaning": "主观的",
    "example": "It is very subjective."
  },
  {
    "word": "submit",
    "phonetic": "[səbˈmɪt]",
    "root": "submit (提交呈递（文件建议等）)",
    "meaning": "提交呈递（文件建议等）",
    "example": "I submit it."
  },
  {
    "word": "subscribe",
    "phonetic": "[səbˈskraɪb]",
    "root": "subscribe (订阅 订购（报刊等）)",
    "meaning": "订阅,订购（报刊等）",
    "example": "You can subscribe it."
  },
  {
    "word": "substitute",
    "phonetic": "[ˈsʌbstɪtjuːt]",
    "root": "substitute (代替取代)",
    "meaning": "代替取代",
    "example": "You can substitute it."
  },
  {
    "word": "subtraction",
    "phonetic": "[səbˈtrɔkʃ(ə)n]",
    "root": "subtraction (（算数中的）减)",
    "meaning": "（算数中的）减",
    "example": "Look at the subtraction."
  },
  {
    "word": "succeed",
    "phonetic": "[səkˈsiːd]",
    "root": "succeed (成功)",
    "meaning": "成功",
    "example": "She succeeded at last."
  },
  {
    "word": "success",
    "phonetic": "[səkˈses]",
    "root": "success (成功)",
    "meaning": "成功",
    "example": "I like the success."
  },
  {
    "word": "successful",
    "phonetic": "[səkˈsesfʊl]",
    "root": "success(成就成功) + -ful(充满...的)",
    "meaning": "成功的,有成就的",
    "example": "It looks successful."
  },
  {
    "word": "such",
    "phonetic": "[sʌtʃ]",
    "root": "such (那么 pron. （泛指)",
    "meaning": "那么 pron. （泛指）人事物 a.这样的那样的",
    "example": "It is such."
  },
  {
    "word": "suck",
    "phonetic": "[sʌk]",
    "root": "suck (吸吮)",
    "meaning": "吸吮",
    "example": "You can suck it."
  },
  {
    "word": "sudden",
    "phonetic": "[ˈsʌd(ə)n]",
    "root": "sudden (突然的)",
    "meaning": "突然的",
    "example": "It is sudden."
  },
  {
    "word": "suffer",
    "phonetic": "[ˈsʌfə(r)]",
    "root": "suffer (受苦遭受)",
    "meaning": "受苦遭受",
    "example": "Please suffer it."
  },
  {
    "word": "suffering",
    "phonetic": "[ˈsʌfərɪŋ]",
    "root": "suffering (痛苦苦难)",
    "meaning": "痛苦苦难",
    "example": "I like the suffering."
  },
  {
    "word": "sugar",
    "phonetic": "[ˈʃʊɡə(r)]",
    "root": "sugar (糖)",
    "meaning": "糖",
    "example": "This is the sugar."
  },
  {
    "word": "suggest",
    "phonetic": "[səˈdʒest; (US) səɡˈdʒest]",
    "root": "suggest (建议提议)",
    "meaning": "建议提议",
    "example": "I suggest it."
  },
  {
    "word": "suggestion",
    "phonetic": "[səˈdʒestʃ(ə)n]",
    "root": "suggestion (建议)",
    "meaning": "建议",
    "example": "Look at the suggestion."
  },
  {
    "word": "suit",
    "phonetic": "[suːt, sjuːt]",
    "root": "suit (适合 n.一套（衣服）)",
    "meaning": "适合 n.一套（衣服）",
    "example": "We suit it."
  },
  {
    "word": "suite",
    "phonetic": "[swiːt]",
    "root": "suite (套间组曲)",
    "meaning": "套间组曲",
    "example": "Look at the suite."
  },
  {
    "word": "suitable",
    "phonetic": "[ˈsjuːtəb(ə)l]",
    "root": "suit(一套衣服) + -able(可...的)",
    "meaning": "合适的适宜的",
    "example": "It is suitable."
  },
  {
    "word": "suitcase",
    "phonetic": "[ˈsjuːtkeɪs]",
    "root": "suitcase ((旅行用)小提箱 衣箱)",
    "meaning": "(旅行用)小提箱,衣箱",
    "example": "I can see the suitcase."
  },
  {
    "word": "summary",
    "phonetic": "[ˈsʌmərɪ]",
    "root": "summary (摘要概要)",
    "meaning": "摘要概要",
    "example": "This is the summary."
  },
  {
    "word": "summer",
    "phonetic": "[ˈsʌmə(r)]",
    "root": "summer (夏天夏季)",
    "meaning": "夏天夏季",
    "example": "I like the summer."
  },
  {
    "word": "sun",
    "phonetic": "[sʌn]",
    "root": "sun (太阳阳光)",
    "meaning": "太阳阳光",
    "example": "Look at the sun."
  },
  {
    "word": "sunburnt",
    "phonetic": "[ˈsʌnbɜːnt]",
    "root": "sunburnt (晒黑的)",
    "meaning": "晒黑的",
    "example": "This is very sunburnt."
  },
  {
    "word": "sunday",
    "phonetic": "[ˈsʌndeɪ]",
    "root": "sunday (星期日)",
    "meaning": "星期日",
    "example": "Look at the sunday."
  },
  {
    "word": "sunglasses",
    "phonetic": "[ˈsʌnɡlɑːsɪs]",
    "root": "sunglasses (太阳眼镜墨镜)",
    "meaning": "太阳眼镜墨镜",
    "example": "This is the sunglasses."
  },
  {
    "word": "sunlight",
    "phonetic": "[ˈsʌnlaɪt]",
    "root": "sunlight (日光阳光)",
    "meaning": "日光阳光",
    "example": "This is the sunlight."
  },
  {
    "word": "sunny",
    "phonetic": "[ˈsʌnɪ]",
    "root": "sunny (晴朗的 阳光充足的)",
    "meaning": "晴朗的;阳光充足的",
    "example": "It is sunny."
  },
  {
    "word": "sunrise",
    "phonetic": "[ˈsʌnraɪs]",
    "root": "sunrise (黎明拂晓)",
    "meaning": "黎明拂晓",
    "example": "I can see the sunrise."
  },
  {
    "word": "sunset",
    "phonetic": "[ˈsʌnset]",
    "root": "sunset (日落(时分))",
    "meaning": "日落(时分)",
    "example": "This is the sunset."
  },
  {
    "word": "sunshine",
    "phonetic": "[ˈsʌnʃaɪn]",
    "root": "sunshine (阳光)",
    "meaning": "阳光",
    "example": "I like the sunshine."
  },
  {
    "word": "super",
    "phonetic": "[ˈsuːpə(r), ˈsjuːpə(r)]",
    "root": "super (顶好的超级的)",
    "meaning": "顶好的超级的",
    "example": "It is super."
  },
  {
    "word": "superb",
    "phonetic": "[suːˈpɜːb]",
    "root": "superb (卓越的 质量极高的)",
    "meaning": "卓越的,质量极高的",
    "example": "It is superb."
  },
  {
    "word": "superior",
    "phonetic": "[suːˈpɪərɪə(r)]",
    "root": "superior (更胜一筹的 n. 上级上)",
    "meaning": "更胜一筹的 n. 上级上司",
    "example": "This is very superior."
  },
  {
    "word": "superman",
    "phonetic": "[ˈsuːpəman]",
    "root": "super-(超/上) + man(男人)",
    "meaning": "超人",
    "example": "I like the superman."
  },
  {
    "word": "supermarket",
    "phonetic": "[ˈsuːpəmɑːkɪt]",
    "root": "super-(超/上) + market(市场 集市)",
    "meaning": "超级市场",
    "example": "I like the supermarket."
  },
  {
    "word": "supper",
    "phonetic": "[ˈsʌpə(r)]",
    "root": "supper (晚餐晚饭)",
    "meaning": "晚餐晚饭",
    "example": "I like the supper."
  },
  {
    "word": "supply",
    "phonetic": "[səˈplaɪ]",
    "root": "supply (& n. 供给供应)",
    "meaning": "& n. 供给供应",
    "example": "Please supply it."
  },
  {
    "word": "support",
    "phonetic": "[səˈpɔːt]",
    "root": "support (& n. 支持赞助)",
    "meaning": "& n. 支持赞助",
    "example": "Please support it."
  },
  {
    "word": "suppose",
    "phonetic": "[səˈpəʊz]",
    "root": "suppose (猜想 假定 料想)",
    "meaning": "猜想,假定,料想",
    "example": "Please suppose it."
  },
  {
    "word": "supreme",
    "phonetic": "[suːˈpriːm]",
    "root": "supreme (至高无上的 最高的)",
    "meaning": "至高无上的,最高的",
    "example": "This is very supreme."
  },
  {
    "word": "sure",
    "phonetic": "[ʃʊə(r), ʃɔː(r)]",
    "root": "sure (确信肯定 ad. (口语)",
    "meaning": "确信肯定 ad. (口语)的确一定当然",
    "example": "I am sure it's true."
  },
  {
    "word": "surface",
    "phonetic": "[ˈsɜːfɪs]",
    "root": "surface (表面)",
    "meaning": "表面",
    "example": "I can see the surface."
  },
  {
    "word": "surgeon",
    "phonetic": "[ˈsɜːdʒ(ə)n]",
    "root": "surgeon (外科医生)",
    "meaning": "外科医生",
    "example": "I can see the surgeon."
  },
  {
    "word": "surplus",
    "phonetic": "[ˈsɜːpləs]",
    "root": "surplus (过剩剩余)",
    "meaning": "过剩剩余",
    "example": "This is the surplus."
  },
  {
    "word": "surprise",
    "phonetic": "[səˈpraɪz]",
    "root": "surprise (使惊奇 使诧异 n. 惊)",
    "meaning": "使惊奇,使诧异 n. 惊奇,诧异",
    "example": "We surprise it."
  },
  {
    "word": "surround",
    "phonetic": "[səˈraʊnd]",
    "root": "surround (围绕包围)",
    "meaning": "围绕包围",
    "example": "You can surround it."
  },
  {
    "word": "surrounding",
    "phonetic": "[səˈraʊndɪŋ]",
    "root": "surrounding (周围的)",
    "meaning": "周围的",
    "example": "It is very surrounding."
  },
  {
    "word": "survival",
    "phonetic": "[səˈvaɪv(ə)l]",
    "root": "survival (存活幸存)",
    "meaning": "存活幸存",
    "example": "This is the survival."
  },
  {
    "word": "survive",
    "phonetic": "[səˈvaɪv]",
    "root": "survive (生存存活幸免于难)",
    "meaning": "生存存活幸免于难",
    "example": "He survived the accident."
  },
  {
    "word": "suspect",
    "phonetic": "[səˈspekt]",
    "root": "suspect (犯罪嫌疑人)",
    "meaning": "犯罪嫌疑人",
    "example": "I like the suspect."
  },
  {
    "word": "suspension",
    "phonetic": "[səˈspenʃ(ə)n]",
    "root": "suspension (暂令停职 推迟 延期)",
    "meaning": "暂令停职,推迟,延期",
    "example": "I can see the suspension."
  },
  {
    "word": "swallow",
    "phonetic": "[ˈswɔləʊ]",
    "root": "swallow (吞下咽下)",
    "meaning": "吞下咽下",
    "example": "We swallow it."
  },
  {
    "word": "swap",
    "phonetic": "[swɔp]",
    "root": "swap (交换（东西）)",
    "meaning": "交换（东西）",
    "example": "Please swap it."
  },
  {
    "word": "sweat",
    "phonetic": "[swet]",
    "root": "sweat (汗汗水)",
    "meaning": "汗汗水",
    "example": "Look at the sweat."
  },
  {
    "word": "sweater",
    "phonetic": "[ˈswetə(r)]",
    "root": "sweat(汗汗水) + -er(人/物/工具)",
    "meaning": "厚运动衫毛衣 ",
    "example": "I can see the sweater."
  },
  {
    "word": "sweet",
    "phonetic": "[swiːt]",
    "root": "sweet (甜食 蜜饯 甜点 糖果 )",
    "meaning": "甜食;蜜饯;甜点;糖果;芳香a.甜的;新鲜的;可爱的;亲切的",
    "example": "It is very sweet."
  },
  {
    "word": "swift",
    "phonetic": "[swɪft]",
    "root": "swift (快的迅速的)",
    "meaning": "快的迅速的",
    "example": "It is swift."
  },
  {
    "word": "swim",
    "phonetic": "[swɪm]",
    "root": "swim (游泳游)",
    "meaning": "游泳游",
    "example": "I swim in summer."
  },
  {
    "word": "swimming",
    "phonetic": "[ˈswɪmɪŋ]",
    "root": "swimming (游泳)",
    "meaning": "游泳",
    "example": "I can see the swimming."
  },
  {
    "word": "swimming pool",
    "phonetic": "[ˈswɪmɪŋ puːl]",
    "root": "swimming(游泳) + pool(水池水坑)",
    "meaning": "游泳池",
    "example": "I like the swimming pool."
  },
  {
    "word": "swing",
    "phonetic": "[swɪŋ]",
    "root": "swing (挥舞摆动 n. 秋千)",
    "meaning": "挥舞摆动 n. 秋千",
    "example": "You can swing it."
  },
  {
    "word": "swiss",
    "phonetic": "[swɪŋ]",
    "root": "swiss (瑞士人的 n. 瑞士人)",
    "meaning": "瑞士人的 n. 瑞士人",
    "example": "This is very swiss."
  },
  {
    "word": "switch",
    "phonetic": "[swɪtʃ]",
    "root": "switch (/ n. 开关 转换 改)",
    "meaning": "/ n. 开关,转换,改变",
    "example": "I switch it."
  },
  {
    "word": "sword",
    "phonetic": "[sɔːd]",
    "root": "sword (剑刀)",
    "meaning": "剑刀",
    "example": "I can see the sword."
  },
  {
    "word": "symbol",
    "phonetic": "[ˈsɪmb(ə)l]",
    "root": "symbol (象征)",
    "meaning": "象征",
    "example": "Look at the symbol."
  },
  {
    "word": "sympathy",
    "phonetic": "[ˈsɪmpəθɪ]",
    "root": "sympathy (同情)",
    "meaning": "同情",
    "example": "I can see the sympathy."
  },
  {
    "word": "symphony",
    "phonetic": "[ˈsɪmfənɪ]",
    "root": "symphony (交响乐)",
    "meaning": "交响乐",
    "example": "I like the symphony."
  },
  {
    "word": "symptom",
    "phonetic": "[ˈsɪmfənɪ]",
    "root": "symptom (症状)",
    "meaning": "症状",
    "example": "I can see the symptom."
  },
  {
    "word": "system",
    "phonetic": "[ˈsɪstəm]",
    "root": "system (体系系统)",
    "meaning": "体系系统",
    "example": "I like the system."
  },
  {
    "word": "systematic",
    "phonetic": "[sɪstəˈmætɪk]",
    "root": "systematic (系统的 有条理的)",
    "meaning": "系统的,有条理的",
    "example": "It is very systematic."
  },
  {
    "word": "table",
    "phonetic": "[ˈteɪb(ə)l]",
    "root": "table (桌子表格)",
    "meaning": "桌子表格",
    "example": "This is the table."
  },
  {
    "word": "table tennis",
    "phonetic": "[ˈteɪb(ə)l ˈtenɪs]",
    "root": "table(桌子) + tennis(网球(运动))",
    "meaning": "乒乓球",
    "example": "I can see the table tennis."
  },
  {
    "word": "tail",
    "phonetic": "[teɪl]",
    "root": "tail ((动物的)尾巴)",
    "meaning": "(动物的)尾巴",
    "example": "Look at the tail."
  },
  {
    "word": "tailor",
    "phonetic": "[ˈteɪlə(r)]",
    "root": "tail(尾巴尾部) + -or(人/物)",
    "meaning": "裁缝",
    "example": "I like the tailor."
  },
  {
    "word": "tale",
    "phonetic": "[teɪl]",
    "root": "tale (故事 传说)",
    "meaning": "故事, 传说",
    "example": "This is the tale."
  },
  {
    "word": "talent",
    "phonetic": "[ˈtælənt]",
    "root": "talent (天才天赋)",
    "meaning": "天才天赋",
    "example": "Look at the talent."
  },
  {
    "word": "talk",
    "phonetic": "[tɔːk]",
    "root": "talk (& v.谈话 讲话 演讲)",
    "meaning": "& v.谈话,讲话,演讲,交谈",
    "example": "They talked for an hour."
  },
  {
    "word": "tall",
    "phonetic": "[tɔːl]",
    "root": "tall (高的)",
    "meaning": "高的",
    "example": "The tree is tall."
  },
  {
    "word": "tank",
    "phonetic": "[tæŋk]",
    "root": "tank (储水容量坦克)",
    "meaning": "储水容量坦克",
    "example": "This is the tank."
  },
  {
    "word": "tanker",
    "phonetic": "[ˈtæŋkə(r)]",
    "root": "tank(储水容量坦克) + -er(人/物/工具)",
    "meaning": "油船",
    "example": "I like the tanker."
  },
  {
    "word": "tap",
    "phonetic": "[tæp]",
    "root": "tap ((自来水煤气等的)龙头)",
    "meaning": "(自来水煤气等的)龙头",
    "example": "I like the tap."
  },
  {
    "word": "tape",
    "phonetic": "[teɪp]",
    "root": "tape (磁带录音带)",
    "meaning": "磁带录音带",
    "example": "This is the tape."
  },
  {
    "word": "tape recorder",
    "phonetic": "[teɪp rɪˈkɔːdə(r)]",
    "root": "tape(磁带) + recorder(录音机)",
    "meaning": "磁带录音机",
    "example": "Look at the tape recorder."
  },
  {
    "word": "target",
    "phonetic": "[ˈtɑːɡɪt]",
    "root": "target (/ v. 目标把…作为攻)",
    "meaning": "/ v. 目标把…作为攻击目标",
    "example": "I can see the target."
  },
  {
    "word": "task",
    "phonetic": "[tɑːsk; (US) tæsk]",
    "root": "task (任务 工作)",
    "meaning": "任务, 工作",
    "example": "I can see the task."
  },
  {
    "word": "taste",
    "phonetic": "[teɪst]",
    "root": "taste (品尝 尝味味道 vt. )",
    "meaning": "品尝, 尝味味道 vt. 品尝, 尝味",
    "example": "I like the taste."
  },
  {
    "word": "tasteless",
    "phonetic": "[ˈteɪstlɪs]",
    "root": "taste(尝) + -less(无...的)",
    "meaning": "无滋味的",
    "example": "It is very tasteless."
  },
  {
    "word": "tasty",
    "phonetic": "[ˈteɪstɪ]",
    "root": "tasty (味道好的)",
    "meaning": "味道好的",
    "example": "It is tasty."
  },
  {
    "word": "tax",
    "phonetic": "[tæks]",
    "root": "tax (税税款)",
    "meaning": "税税款",
    "example": "I like the tax."
  },
  {
    "word": "taxi",
    "phonetic": "[ˈtæksɪ]",
    "root": "taxi (出租汽车)",
    "meaning": "出租汽车",
    "example": "This is the taxi."
  },
  {
    "word": "tea",
    "phonetic": "[tiː]",
    "root": "tea (茶茶叶 )",
    "meaning": "茶茶叶 ",
    "example": "Look at the tea."
  },
  {
    "word": "teacher",
    "phonetic": "[ˈtiːtʃə(r)]",
    "root": "teach(教) + -er(人/物/工具)",
    "meaning": "教师教员",
    "example": "This is the teacher."
  },
  {
    "word": "team",
    "phonetic": "[tiːm]",
    "root": "team (队组)",
    "meaning": "队组",
    "example": "I can see the team."
  },
  {
    "word": "teamwork",
    "phonetic": "[ˈtiːmwɜːk]",
    "root": "teamwork (合作协同工作)",
    "meaning": "合作协同工作",
    "example": "This is the teamwork."
  },
  {
    "word": "teapot",
    "phonetic": "[ˈtiːpɔt]",
    "root": "teapot (茶壶)",
    "meaning": "茶壶",
    "example": "I can see the teapot."
  },
  {
    "word": "tear",
    "phonetic": "[teə(r)]",
    "root": "tear (眼泪 v. 扯破 撕开)",
    "meaning": "眼泪 v. 扯破, 撕开",
    "example": "This is the tear."
  },
  {
    "word": "tease",
    "phonetic": "[tiːz]",
    "root": "tease (取笑戏弄寻开心)",
    "meaning": "取笑戏弄寻开心",
    "example": "You can tease it."
  },
  {
    "word": "technical",
    "phonetic": "[ˈteknɪk(ə)l]",
    "root": "technical (技术的工艺的)",
    "meaning": "技术的工艺的",
    "example": "This is very technical."
  },
  {
    "word": "technique",
    "phonetic": "[ˈteknɪk(ə)l]",
    "root": "technique (技术 技巧 方法)",
    "meaning": "技术;技巧,方法",
    "example": "Look at the technique."
  },
  {
    "word": "technology",
    "phonetic": "[tekˈnɔlədʒɪ]",
    "root": "technology (技术)",
    "meaning": "技术",
    "example": "Look at the technology."
  },
  {
    "word": "teenager",
    "phonetic": "[ˈtiːneɪdʒə(r)]",
    "root": "teenager (（13～19岁的）青少年)",
    "meaning": "（13～19岁的）青少年十几岁的少年",
    "example": "I can see the teenager."
  },
  {
    "word": "telegram",
    "phonetic": "[ˈtelɪɡræm]",
    "root": "tele-(远) + gram(克(重量单位))",
    "meaning": "电报",
    "example": "I can see the telegram."
  },
  {
    "word": "telegraph",
    "phonetic": "[ˈtelɪɡrɑːf; (US) -ɡræf]",
    "root": "tele-(远) + graph(图表曲线图)",
    "meaning": "(拍) 电报",
    "example": "I telegraph it."
  },
  {
    "word": "telephone",
    "phonetic": "[ˈtelɪɡrɑːf; (US) -ɡræf]",
    "root": "tele-(远) + phone(电话)",
    "meaning": "打电话 n. 电话",
    "example": "I telephone it."
  },
  {
    "word": "telescope",
    "phonetic": "[ˈtelɪɡrɑːf; (US) -ɡræf]",
    "root": "telescope (望远镜)",
    "meaning": "望远镜",
    "example": "This is the telescope."
  },
  {
    "word": "television",
    "phonetic": "[ˈtelɪɡrɑːf; (US) -ɡræf]",
    "root": "tele-(远) + vision(视 想象力 梦幻)",
    "meaning": "电视",
    "example": "This is the television."
  },
  {
    "word": "temperature",
    "phonetic": "[ˈtemprɪtʃə(r)]",
    "root": "temperature (温度)",
    "meaning": "温度",
    "example": "Look at the temperature."
  },
  {
    "word": "temple",
    "phonetic": "[ˈtemp(ə)l]",
    "root": "temple (庙宇寺院)",
    "meaning": "庙宇寺院",
    "example": "I can see the temple."
  },
  {
    "word": "temporary",
    "phonetic": "[ˈtempərərɪ]",
    "root": "词根 tempor(时间)",
    "meaning": "短暂的暂时的",
    "example": "This is very temporary."
  },
  {
    "word": "temptation",
    "phonetic": "[tempˈteɪʃ(ə)n]",
    "root": "tempt(引诱 诱惑 吸引) + -ation(名词后缀（行为/状态）)",
    "meaning": "引诱诱惑",
    "example": "I can see the temptation."
  },
  {
    "word": "tend",
    "phonetic": "[tend]",
    "root": "tend (往往会常常就倾向趋于)",
    "meaning": "往往会常常就倾向趋于",
    "example": "Please tend it."
  },
  {
    "word": "tendency",
    "phonetic": "[ˈtendənsɪ]",
    "root": "词根 ten(持有)",
    "meaning": "倾向偏好性情",
    "example": "This is the tendency."
  },
  {
    "word": "tennis",
    "phonetic": "[ˈtenɪs]",
    "root": "词根 ten(持有)",
    "meaning": "网球",
    "example": "I like the tennis."
  },
  {
    "word": "ten",
    "phonetic": "[ten]",
    "root": "ten (十)",
    "meaning": "十",
    "example": "I can count to ten."
  },
  {
    "word": "tense",
    "phonetic": "[tens]",
    "root": "词根 ten(持有)",
    "meaning": "心烦意乱的紧张的",
    "example": "It is tense."
  },
  {
    "word": "tension",
    "phonetic": "[ˈtenʃ(ə)n]",
    "root": "ten(十) + -sion(名词后缀（行为/状态）)",
    "meaning": "紧张局势矛盾",
    "example": "This is the tension."
  },
  {
    "word": "tent",
    "phonetic": "[tent]",
    "root": "tent (帐篷)",
    "meaning": "帐篷",
    "example": "I like the tent."
  },
  {
    "word": "tentative",
    "phonetic": "[tent]",
    "root": "tent(帐篷) + -ative(有...性质的)",
    "meaning": "不确定的踌躇的",
    "example": "It looks tentative."
  },
  {
    "word": "term",
    "phonetic": "[tɜːm]",
    "root": "term (学期 术语 条款 项)",
    "meaning": "学期;术语;条款;项",
    "example": "Look at the term."
  },
  {
    "word": "terminal",
    "phonetic": "[tɜːm]",
    "root": "词根 termin(界限)",
    "meaning": "(火车汽车飞机)终点站",
    "example": "It is very terminal."
  },
  {
    "word": "terrible",
    "phonetic": "[ˈterɪb(ə)l]",
    "root": "词根 terr(土地)",
    "meaning": "可怕的糟糕的",
    "example": "It is terrible."
  },
  {
    "word": "terrify",
    "phonetic": "[ˈterɪfaɪ]",
    "root": "词根 terr(土地)",
    "meaning": "使人感到恐怖",
    "example": "Please terrify it."
  },
  {
    "word": "terror",
    "phonetic": "[ˈterə(r)]",
    "root": "词根 terr(土地)",
    "meaning": "恐惧惊恐",
    "example": "Look at the terror."
  },
  {
    "word": "test",
    "phonetic": "[test]",
    "root": "test (& n. 测试 考查试验)",
    "meaning": "& n. 测试, 考查试验",
    "example": "You can test it."
  },
  {
    "word": "text",
    "phonetic": "[tekst]",
    "root": "text (文本课文)",
    "meaning": "文本课文",
    "example": "I can see the text."
  },
  {
    "word": "than",
    "phonetic": "[ðen, ðæn]",
    "root": "than (比)",
    "meaning": "比",
    "example": "She is taller than me."
  },
  {
    "word": "thank",
    "phonetic": "[θæŋk]",
    "root": "thank (感谢致谢道谢 n. （复)",
    "meaning": "感谢致谢道谢 n. （复）感谢谢意",
    "example": "Thank you very much."
  },
  {
    "word": "thankful",
    "phonetic": "[ˈθæŋkfʊl]",
    "root": "thank(谢谢) + -ful(充满...的)",
    "meaning": "感谢的感激的",
    "example": "It is thankful."
  },
  {
    "word": "that",
    "phonetic": "[ðæt]",
    "root": "that (& pron.那那个 c)",
    "meaning": "& pron.那那个 conj. 那那个（引导宾语从句等）ad. 那么那样",
    "example": "I know that he is honest."
  },
  {
    "word": "the",
    "phonetic": "[ðə, ðɪ, ðiː]",
    "root": "the (这（那）个 这（那）些（)",
    "meaning": "这（那）个,这（那）些（用于特定人或物序数词最高级专有名词世上独一 无二事物前）",
    "example": "The sun is bright."
  },
  {
    "word": "theft",
    "phonetic": "[θeft]",
    "root": "theft (盗窃案)",
    "meaning": "盗窃案",
    "example": "I like the theft."
  },
  {
    "word": "their",
    "phonetic": "[ðeə(r)]",
    "root": "their (他(她 它)们的)",
    "meaning": "他(她,它)们的",
    "example": "Their house is big."
  },
  {
    "word": "theirs",
    "phonetic": "[ðeəz]",
    "root": "theirs (他（她 它）们的)",
    "meaning": "他（她,它）们的",
    "example": "That seat is theirs."
  },
  {
    "word": "them",
    "phonetic": "[ð(ə)m, ðem]",
    "root": "them (他/她/它们（宾格）)",
    "meaning": "他/她/它们（宾格）",
    "example": "I know them."
  },
  {
    "word": "theme",
    "phonetic": "[θiːm]",
    "root": "theme (主题)",
    "meaning": "主题",
    "example": "I can see the theme."
  },
  {
    "word": "themselves",
    "phonetic": "[ðəmˈselvz]",
    "root": "themselves (他/她/它们自己)",
    "meaning": "他/她/它们自己",
    "example": "This is the themselves."
  },
  {
    "word": "then",
    "phonetic": "[ðen]",
    "root": "then (当时 那时 然后 那么)",
    "meaning": "当时,那时,然后,那么",
    "example": "We went home, then we ate."
  },
  {
    "word": "theoretical",
    "phonetic": "[θɪəˈretɪk(ə)l]",
    "root": "theoretical (理论的)",
    "meaning": "理论的",
    "example": "It is very theoretical."
  },
  {
    "word": "theory",
    "phonetic": "[θɪəˈretɪk(ə)l]",
    "root": "the(这(那)个 这(那)些) + -ory(...的/场所)",
    "meaning": "理论",
    "example": "I can see the theory."
  },
  {
    "word": "there",
    "phonetic": "[ðeə(r)]",
    "root": "there (那你瞧（表示引起注意） )",
    "meaning": "那你瞧（表示引起注意） n. 那里那儿 ad. 在那里往那里（作引导词）表'存在'",
    "example": "The book is there."
  },
  {
    "word": "therefore",
    "phonetic": "[ˈðeəfɔː(r)]",
    "root": "therefore (因此所以)",
    "meaning": "因此所以",
    "example": "He did it therefore."
  },
  {
    "word": "thermos",
    "phonetic": "[ˈθɜːmɔs]",
    "root": "词根 therm(热)",
    "meaning": "热水瓶",
    "example": "Look at the thermos."
  },
  {
    "word": "these",
    "phonetic": "[ˈθɜːmɔs]",
    "root": "these (& pron. 这些)",
    "meaning": "& pron. 这些",
    "example": "These are apples."
  },
  {
    "word": "they",
    "phonetic": "[ðeɪ]",
    "root": "they (他（她）们它们)",
    "meaning": "他（她）们它们",
    "example": "They play football."
  },
  {
    "word": "thick",
    "phonetic": "[θɪk]",
    "root": "thick (厚的)",
    "meaning": "厚的",
    "example": "This is very thick."
  },
  {
    "word": "thin",
    "phonetic": "[θɪn]",
    "root": "thin (薄的瘦的稀的)",
    "meaning": "薄的瘦的稀的",
    "example": "This is very thin."
  },
  {
    "word": "thing",
    "phonetic": "[θɪŋ]",
    "root": "thing (东西(复)物品用品事情事)",
    "meaning": "东西(复)物品用品事情事件",
    "example": "This is the thing."
  },
  {
    "word": "thinking",
    "phonetic": "[ˈθɪŋkɪŋ]",
    "root": "thinking (思索 见解 想法)",
    "meaning": "思索;见解;想法",
    "example": "Look at the thinking."
  },
  {
    "word": "third",
    "phonetic": "[θɜːd]",
    "root": "third (第三)",
    "meaning": "第三",
    "example": "This is my third try."
  },
  {
    "word": "thirst",
    "phonetic": "[θɜːd]",
    "root": "thirst (渴 口渴)",
    "meaning": "渴 口渴",
    "example": "This is the thirst."
  },
  {
    "word": "thirsty",
    "phonetic": "[ˈθɜːstɪ]",
    "root": "thirsty (渴)",
    "meaning": "渴",
    "example": "It is thirsty."
  },
  {
    "word": "thirteen",
    "phonetic": "[θɜːˈtiːn]",
    "root": "thirteen (十三)",
    "meaning": "十三",
    "example": "She is thirteen years old."
  },
  {
    "word": "thirty",
    "phonetic": "[ˈθɜːtɪ]",
    "root": "thirty (三十)",
    "meaning": "三十",
    "example": "There are thirty students."
  },
  {
    "word": "this",
    "phonetic": "[ðɪs]",
    "root": "this (& pron.这这个)",
    "meaning": "& pron.这这个",
    "example": "This is my desk."
  },
  {
    "word": "thorough",
    "phonetic": "[ˈθʌrə; (US) ˈθʌrəʊ]",
    "root": "thorough (彻底的)",
    "meaning": "彻底的",
    "example": "It looks thorough."
  },
  {
    "word": "those",
    "phonetic": "[ðəʊz]",
    "root": "those (& pron.那些)",
    "meaning": "& pron.那些",
    "example": "Those are stars."
  },
  {
    "word": "though",
    "phonetic": "[ðəʊ]",
    "root": "though (虽然可是)",
    "meaning": "虽然可是",
    "example": "Though tired, he kept working."
  },
  {
    "word": "thought",
    "phonetic": "[θɔːt]",
    "root": "thought (思考 思想 念头)",
    "meaning": "思考,思想;念头",
    "example": "I can see the thought."
  },
  {
    "word": "thousand",
    "phonetic": "[ˈθaʊzənd]",
    "root": "thousand (千)",
    "meaning": "千",
    "example": "A thousand people cheered."
  },
  {
    "word": "thread",
    "phonetic": "[θred]",
    "root": "thread (线)",
    "meaning": "线",
    "example": "This is the thread."
  },
  {
    "word": "three",
    "phonetic": "[θriː]",
    "root": "three (三)",
    "meaning": "三",
    "example": "There are three books."
  },
  {
    "word": "thrill",
    "phonetic": "[θrɪl]",
    "root": "thrill (/ v. 兴奋激动)",
    "meaning": "/ v. 兴奋激动",
    "example": "I like the thrill."
  },
  {
    "word": "thriller",
    "phonetic": "[ˈθrɪlə(r)]",
    "root": "thrill(/ v. 兴奋激动) + -er(人/物/工具)",
    "meaning": "惊险小说",
    "example": "Look at the thriller."
  },
  {
    "word": "throat",
    "phonetic": "[θrəʊt]",
    "root": "throat (喉咙)",
    "meaning": "喉咙",
    "example": "Look at the throat."
  },
  {
    "word": "through",
    "phonetic": "[θruː]",
    "root": "through (穿（通）过 从始至终 a)",
    "meaning": "穿（通）过;从始至终 ad.穿(通)过;自始至终,全部",
    "example": "The train goes through the tunnel."
  },
  {
    "word": "throughout",
    "phonetic": "[θruːˈaʊt]",
    "root": "throughout (遍及贯穿)",
    "meaning": "遍及贯穿",
    "example": "It rained throughout the day."
  },
  {
    "word": "thunder",
    "phonetic": "[ˈθʌndə(r)]",
    "root": "thunder (& v. 雷声打雷)",
    "meaning": "& v. 雷声打雷",
    "example": "Look at the thunder."
  },
  {
    "word": "thunderstorm",
    "phonetic": "[ˈθʌndəstɔːm]",
    "root": "thunderstorm (雷电交加暴风雨)",
    "meaning": "雷电交加暴风雨",
    "example": "I can see the thunderstorm."
  },
  {
    "word": "thursday",
    "phonetic": "[ˈθɜːzdeɪ]",
    "root": "thursday (星期四)",
    "meaning": "星期四",
    "example": "This is the thursday."
  },
  {
    "word": "thus",
    "phonetic": "[ðʌs]",
    "root": "thus (这样因而)",
    "meaning": "这样因而",
    "example": "They worked thus."
  },
  {
    "word": "tibet",
    "phonetic": "[ti'bet]",
    "root": "tibet (西藏)",
    "meaning": "西藏",
    "example": "Look at the tibet."
  },
  {
    "word": "tibeta",
    "phonetic": "[ti'betən]",
    "root": "tibeta (西藏人西藏语)",
    "meaning": "西藏人西藏语",
    "example": "I can see the tibeta."
  },
  {
    "word": "tick",
    "phonetic": "[tɪk]",
    "root": "tick (作记号)",
    "meaning": "作记号",
    "example": "We tick it."
  },
  {
    "word": "ticket",
    "phonetic": "[ˈtɪkɪt]",
    "root": "ticket (票卷)",
    "meaning": "票卷",
    "example": "Look at the ticket."
  },
  {
    "word": "tidy",
    "phonetic": "[ˈtɪkɪt]",
    "root": "tidy (整洁的干净的 vt. 弄)",
    "meaning": "整洁的干净的 vt. 弄整洁弄干净",
    "example": "It looks tidy."
  },
  {
    "word": "tie",
    "phonetic": "[taɪ]",
    "root": "tie (（用绳线）系拴扎 n. )",
    "meaning": "（用绳线）系拴扎 n. 领带绳子结关系",
    "example": "I tie it."
  },
  {
    "word": "tiger",
    "phonetic": "[ˈtaɪɡə(r)]",
    "root": "tiger (老虎)",
    "meaning": "老虎",
    "example": "The tiger lives in the forest."
  },
  {
    "word": "tight",
    "phonetic": "[taɪt]",
    "root": "tight (紧的)",
    "meaning": "紧的",
    "example": "It looks tight."
  },
  {
    "word": "till",
    "phonetic": "[tɪl]",
    "root": "till (& prep.直到 直到)",
    "meaning": "& prep.直到,直到…为止",
    "example": "Stay till I return."
  },
  {
    "word": "time",
    "phonetic": "[taɪm]",
    "root": "time (时间 时期 钟点 次 回)",
    "meaning": "时间;时期;钟点,次,回 vt.测定…的时间,记录…的时间",
    "example": "I can see the time."
  },
  {
    "word": "timetable",
    "phonetic": "[ˈtaɪmteɪb(ə)l]",
    "root": "timetable (（火车公共汽车等）时间表)",
    "meaning": "（火车公共汽车等）时间表（学校）课表",
    "example": "I can see the timetable."
  },
  {
    "word": "tin",
    "phonetic": "[tɪn]",
    "root": "tin (（英）罐头听头)",
    "meaning": "（英）罐头听头",
    "example": "I can see the tin."
  },
  {
    "word": "tiny",
    "phonetic": "[ˈtaɪnɪ]",
    "root": "tiny (tinier tinie)",
    "meaning": "tinier, tiniest a. 极小的微小的",
    "example": "It is very tiny."
  },
  {
    "word": "tip",
    "phonetic": "[tɪp]",
    "root": "tip (& v.顶端尖端告诫 提)",
    "meaning": "& v.顶端尖端告诫 提示 (给)小费",
    "example": "I like the tip."
  },
  {
    "word": "tire",
    "phonetic": "[ˈtaɪə(r)]",
    "root": "tire (使疲劳)",
    "meaning": "使疲劳",
    "example": "I tire it."
  },
  {
    "word": "tired",
    "phonetic": "[ˈtaɪəd]",
    "root": "tired (疲劳的累的)",
    "meaning": "疲劳的累的",
    "example": "I am tired."
  },
  {
    "word": "tissue",
    "phonetic": "[ˈtɪʃuː, ˈtɪsjuː]",
    "root": "tissue (（人动植物的）组织纸巾)",
    "meaning": "（人动植物的）组织纸巾",
    "example": "I can see the tissue."
  },
  {
    "word": "title",
    "phonetic": "[ˈtɪʃuː, ˈtɪsjuː]",
    "root": "title (标题题目)",
    "meaning": "标题题目",
    "example": "Look at the title."
  },
  {
    "word": "to",
    "phonetic": "[tʊ, tuː]",
    "root": "to (（动词不定式符号无词义）)",
    "meaning": "（动词不定式符号无词义）（表示接受动作的人或物）给对向到在…之前",
    "example": "I go to school."
  },
  {
    "word": "toast",
    "phonetic": "[təʊst]",
    "root": "toast (/ n. 烤)",
    "meaning": "/ n. 烤",
    "example": "Please toast it."
  },
  {
    "word": "tobacco",
    "phonetic": "[təʊst]",
    "root": "tobacco (烟草烟叶)",
    "meaning": "烟草烟叶",
    "example": "I can see the tobacco."
  },
  {
    "word": "today",
    "phonetic": "[təʊst]",
    "root": "today (& n.今天 现在 当前)",
    "meaning": "& n.今天;现在,当前",
    "example": "It is sunny today."
  },
  {
    "word": "together",
    "phonetic": "[təʊst]",
    "root": "together (一起共同)",
    "meaning": "一起共同",
    "example": "We worked together."
  },
  {
    "word": "toilet",
    "phonetic": "[ˈtɔɪlɪt]",
    "root": "toilet (厕所)",
    "meaning": "厕所",
    "example": "I can see the toilet."
  },
  {
    "word": "tokyo",
    "phonetic": "[ˈtəʊkjəʊ]",
    "root": "tokyo (东京)",
    "meaning": "东京",
    "example": "This is the tokyo."
  },
  {
    "word": "tolerate",
    "phonetic": "[ˈtɔləreɪt]",
    "root": "tolerate (容许允许忍受)",
    "meaning": "容许允许忍受",
    "example": "I tolerate it."
  },
  {
    "word": "tomato",
    "phonetic": "[təˈmɑːtəʊ; (US) təˈmeɪtəʊ]",
    "root": "tomato (西红柿番茄)",
    "meaning": "西红柿番茄",
    "example": "This is the tomato."
  },
  {
    "word": "tomb",
    "phonetic": "[tuːm]",
    "root": "tomb (坟墓)",
    "meaning": "坟墓",
    "example": "Look at the tomb."
  },
  {
    "word": "tomorrow",
    "phonetic": "[təˈmɔrəʊ]",
    "root": "tomorrow (& n.明天)",
    "meaning": "& n.明天",
    "example": "I will call you tomorrow."
  },
  {
    "word": "ton",
    "phonetic": "[təˈmɔrəʊ]",
    "root": "ton (（重量单位）吨)",
    "meaning": "（重量单位）吨",
    "example": "I like the ton."
  },
  {
    "word": "tongue",
    "phonetic": "[tʌŋ]",
    "root": "tongue (舌舌头)",
    "meaning": "舌舌头",
    "example": "Look at the tongue."
  },
  {
    "word": "tonight",
    "phonetic": "[təˈnaɪt]",
    "root": "tonight (& n. 今晚今夜)",
    "meaning": "& n. 今晚今夜",
    "example": "She spoke tonight."
  },
  {
    "word": "too",
    "phonetic": "[təˈnaɪt]",
    "root": "too (也 还 又 太 过分 很)",
    "meaning": "也,还,又,太,过分,很,非常",
    "example": "The bag is too heavy."
  },
  {
    "word": "tool",
    "phonetic": "[tuːl]",
    "root": "tool (工具器具)",
    "meaning": "工具器具",
    "example": "Look at the tool."
  },
  {
    "word": "toothache",
    "phonetic": "[ˈtuːθeɪk]",
    "root": "toothache (牙痛)",
    "meaning": "牙痛",
    "example": "I like the toothache."
  },
  {
    "word": "toothbrush",
    "phonetic": "[ˈtuːθbrʌʃ]",
    "root": "tooth(牙) + brush(刷)",
    "meaning": "牙刷",
    "example": "I brush my teeth with a toothbrush."
  },
  {
    "word": "toothpaste",
    "phonetic": "[ˈtuːθpeɪst]",
    "root": "toothpaste (牙膏)",
    "meaning": "牙膏",
    "example": "I like the toothpaste."
  },
  {
    "word": "top",
    "phonetic": "[tɔp]",
    "root": "top (顶部 （物体的）上面)",
    "meaning": "顶部,（物体的）上面",
    "example": "I can see the top."
  },
  {
    "word": "topic",
    "phonetic": "[ˈtɔpɪk]",
    "root": "top(顶部) + -ic(...的)",
    "meaning": "题目话题",
    "example": "I like the topic."
  },
  {
    "word": "tortoise",
    "phonetic": "[ˈtɔpɪk]",
    "root": "词根 tort(扭)",
    "meaning": "乌龟",
    "example": "I can see the tortoise."
  },
  {
    "word": "total",
    "phonetic": "[ˈtəʊt(ə)l]",
    "root": "total (总数的 总括的 完全的 )",
    "meaning": "总数的;总括的;完全的,全然的 n.合计,总计 v.合计为",
    "example": "It is very total."
  },
  {
    "word": "totally",
    "phonetic": "[ˈtɔt(ə)lɪ]",
    "root": "total(总数的 总括的 完全的 ) + -ly(副词（...地）)",
    "meaning": "总合地完全地",
    "example": "She spoke totally."
  },
  {
    "word": "touch",
    "phonetic": "[tʌtʃ]",
    "root": "touch (触摸接触)",
    "meaning": "触摸接触",
    "example": "Please touch it."
  },
  {
    "word": "tough",
    "phonetic": "[ˈtɔt(ə)lɪ]",
    "root": "tough (坚硬的结实的棘手的难解的)",
    "meaning": "坚硬的结实的棘手的难解的",
    "example": "It is tough."
  },
  {
    "word": "tour",
    "phonetic": "[tʊə(r)]",
    "root": "tour (参观 观光 旅行)",
    "meaning": "参观, 观光, 旅行",
    "example": "Look at the tour."
  },
  {
    "word": "tourism",
    "phonetic": "[ˈtʊərɪz(ə)m]",
    "root": "tour(参观 观光 旅行) + -ism(主义/学说)",
    "meaning": "旅游业观光",
    "example": "I like the tourism."
  },
  {
    "word": "tourist",
    "phonetic": "[ˈtʊərɪst]",
    "root": "tour(参观 观光 旅行) + -ist(人（...家/主义者）)",
    "meaning": "旅行者观光者",
    "example": "This is the tourist."
  },
  {
    "word": "tournament",
    "phonetic": "[ˈtʊənəmənt; (US) ˈtɜːrn-]",
    "root": "tournament (锦标赛联赛)",
    "meaning": "锦标赛联赛",
    "example": "I can see the tournament."
  },
  {
    "word": "towel",
    "phonetic": "[ˈtaʊəl]",
    "root": "towel (毛巾)",
    "meaning": "毛巾",
    "example": "I like the towel."
  },
  {
    "word": "tower",
    "phonetic": "[ˈtaʊə(r)]",
    "root": "tow(&n.拖引 牵引) + -er(人/物/工具)",
    "meaning": "塔",
    "example": "I can see the tower."
  },
  {
    "word": "town",
    "phonetic": "[taʊn]",
    "root": "town (城镇城)",
    "meaning": "城镇城",
    "example": "This is the town."
  },
  {
    "word": "toy",
    "phonetic": "[tɔɪ]",
    "root": "toy (玩具 玩物)",
    "meaning": "玩具, 玩物",
    "example": "This is the toy."
  },
  {
    "word": "track",
    "phonetic": "[træk]",
    "root": "track (轨道田径)",
    "meaning": "轨道田径",
    "example": "I like the track."
  },
  {
    "word": "tractor",
    "phonetic": "[ˈtræktə(r)]",
    "root": "tract(传单 小册子 大片(土地) + -or(人/物)",
    "meaning": "拖拉机",
    "example": "I like the tractor."
  },
  {
    "word": "trade",
    "phonetic": "[treɪd]",
    "root": "trade (贸易 vt.用…进行交换)",
    "meaning": "贸易 vt.用…进行交换",
    "example": "Look at the trade."
  },
  {
    "word": "tradition",
    "phonetic": "[trəˈdɪʃ(ə)n]",
    "root": "tradition (传统风俗)",
    "meaning": "传统风俗",
    "example": "Look at the tradition."
  },
  {
    "word": "traditional",
    "phonetic": "[trəˈdɪʃ(ə)n]",
    "root": "tradition(传统风俗) + -al(...的)",
    "meaning": "传统的风俗的",
    "example": "It is traditional."
  },
  {
    "word": "traffic",
    "phonetic": "[ˈtræfɪk]",
    "root": "traffic (交通来往车辆)",
    "meaning": "交通来往车辆",
    "example": "I can see the traffic."
  },
  {
    "word": "traffic lights",
    "phonetic": "[ˈtræfɪk laɪts]",
    "root": "traffic lights (交通指挥灯红绿灯)",
    "meaning": "交通指挥灯红绿灯",
    "example": "Look at the traffic lights."
  },
  {
    "word": "train",
    "phonetic": "[treɪn]",
    "root": "train (火车 v. 培训 训练)",
    "meaning": "火车 v. 培训,训练",
    "example": "Look at the train."
  },
  {
    "word": "trainer",
    "phonetic": "[treɪˈnə(r)]",
    "root": "train(火车) + -er(人/物/工具)",
    "meaning": "训练人教练",
    "example": "I can see the trainer."
  },
  {
    "word": "training",
    "phonetic": "[ˈtreɪnɪŋ]",
    "root": "training (培训)",
    "meaning": "培训",
    "example": "This is the training."
  },
  {
    "word": "tram",
    "phonetic": "[træm]",
    "root": "tram (有轨电车)",
    "meaning": "有轨电车",
    "example": "This is the tram."
  },
  {
    "word": "transform",
    "phonetic": "[trænsˈfɔːm]",
    "root": "trans-(横跨/转移) + form(表格)",
    "meaning": "使改变形态,使改观",
    "example": "I transform it."
  },
  {
    "word": "translate",
    "phonetic": "[trænsˈleɪt]",
    "root": "trans-(横跨/转移) + late(& adv 迟的(地) )",
    "meaning": "翻译",
    "example": "You can translate it."
  },
  {
    "word": "translation",
    "phonetic": "[trænsˈleɪʃ(ə)n]",
    "root": "translation (翻译译文)",
    "meaning": "翻译译文",
    "example": "I can see the translation."
  },
  {
    "word": "transparent",
    "phonetic": "[trænsˈpærənt]",
    "root": "trans-(横跨/转移) + parent(父(母)亲)",
    "meaning": "透明的清澈的",
    "example": "It looks transparent."
  },
  {
    "word": "translator",
    "phonetic": "[træns'leitə]",
    "root": "translator (翻译家译者)",
    "meaning": "翻译家译者",
    "example": "This is the translator."
  },
  {
    "word": "transport",
    "phonetic": "[trænsˈpɔːt]",
    "root": "trans-(横跨/转移) + port(港口码头)",
    "meaning": "& vt.运输",
    "example": "I can see the transport."
  },
  {
    "word": "trap",
    "phonetic": "[træp]",
    "root": "trap (陷阱 vt. 使陷入困境)",
    "meaning": "陷阱 vt. 使陷入困境",
    "example": "I can see the trap."
  },
  {
    "word": "travel",
    "phonetic": "[ˈtræv(ə)l]",
    "root": "travel (& vi.旅行)",
    "meaning": "& vi.旅行",
    "example": "We travel by train."
  },
  {
    "word": "traveler",
    "phonetic": "[ˈtrævələ(r)]",
    "root": "travel(& n 旅行) + -er(人/物/工具)",
    "meaning": "旅行者",
    "example": "I like the traveler."
  },
  {
    "word": "treasure",
    "phonetic": "[ˈtreʒə(r)]",
    "root": "treasure (金银财宝 财富)",
    "meaning": "金银财宝, 财富",
    "example": "I like the treasure."
  },
  {
    "word": "treat",
    "phonetic": "[triːt]",
    "root": "treat (对待看待)",
    "meaning": "对待看待",
    "example": "You can treat it."
  },
  {
    "word": "treatment",
    "phonetic": "[ˈtriːtmənt]",
    "root": "treat(治疗对待) + -ment(名词（行为/结果）)",
    "meaning": "治疗,疗法",
    "example": "Look at the treatment."
  },
  {
    "word": "tree",
    "phonetic": "[triː]",
    "root": "tree (树)",
    "meaning": "树",
    "example": "The tree is tall."
  },
  {
    "word": "tremble",
    "phonetic": "[ˈtremb(ə)l]",
    "root": "tremble (颤抖)",
    "meaning": "颤抖",
    "example": "We tremble it."
  },
  {
    "word": "trend",
    "phonetic": "[trend]",
    "root": "trend (趋势倾向动态)",
    "meaning": "趋势倾向动态",
    "example": "I can see the trend."
  },
  {
    "word": "trial",
    "phonetic": "[ˈtraɪəl]",
    "root": "trial (审判试验试用)",
    "meaning": "审判试验试用",
    "example": "This is the trial."
  },
  {
    "word": "triangle",
    "phonetic": "[ˈtraɪæŋɡ(ə)l]",
    "root": "tri-(三) + angle(角度)",
    "meaning": "& adj.三角形;三角形的",
    "example": "Look at the triangle."
  },
  {
    "word": "trick",
    "phonetic": "[trɪk]",
    "root": "trick (诡计把戏)",
    "meaning": "诡计把戏",
    "example": "I like the trick."
  },
  {
    "word": "trolley-bus",
    "phonetic": "[ˈtrɔlɪ- bʌs]",
    "root": "trolley + bus",
    "meaning": "无轨电车",
    "example": "Look at the trolley-bus."
  },
  {
    "word": "troop",
    "phonetic": "[truːp]",
    "root": "troop (部队)",
    "meaning": "部队",
    "example": "This is the troop."
  },
  {
    "word": "trouble",
    "phonetic": "[ˈtrʌb(ə)l]",
    "root": "trouble (使苦恼 使忧虑 使麻烦 )",
    "meaning": "使苦恼,使忧虑,使麻烦 n.问题,疾病,烦恼,麻烦",
    "example": "Please trouble it."
  },
  {
    "word": "troublesome",
    "phonetic": "[ˈtrʌb(ə)lsəm]",
    "root": "troublesome (令人烦恼 讨厌)",
    "meaning": "令人烦恼, 讨厌",
    "example": "It is troublesome."
  },
  {
    "word": "trousers",
    "phonetic": "[ˈtraʊzəz]",
    "root": "trousers (裤子长裤)",
    "meaning": "裤子长裤",
    "example": "I like the trousers."
  },
  {
    "word": "truck",
    "phonetic": "[trʌk]",
    "root": "truck (卡车 运货车车皮 v. )",
    "meaning": "卡车, 运货车车皮 v. 装车用货车运",
    "example": "I like the truck."
  },
  {
    "word": "true",
    "phonetic": "[truː]",
    "root": "true (真的真实的忠诚的)",
    "meaning": "真的真实的忠诚的",
    "example": "It looks true."
  },
  {
    "word": "truly",
    "phonetic": "[ˈtruːlɪ]",
    "root": "truly (真正地真实地)",
    "meaning": "真正地真实地",
    "example": "He did it truly."
  },
  {
    "word": "trunk",
    "phonetic": "[trʌŋk]",
    "root": "trunk (树干大箱子)",
    "meaning": "树干大箱子",
    "example": "Look at the trunk."
  },
  {
    "word": "trust",
    "phonetic": "[trʌst]",
    "root": "trust (相信信任信赖)",
    "meaning": "相信信任信赖",
    "example": "I trust it."
  },
  {
    "word": "truth",
    "phonetic": "[truːθ]",
    "root": "truth (真理 事实 真相 实际)",
    "meaning": "真理,事实,真相,实际",
    "example": "I like the truth."
  },
  {
    "word": "try",
    "phonetic": "[truːθ]",
    "root": "try (试试图努力)",
    "meaning": "试试图努力",
    "example": "Try your best."
  },
  {
    "word": "t-shirt",
    "phonetic": "[tiː- ʃɜːt]",
    "root": "t + shirt",
    "meaning": "T恤衫",
    "example": "I can see the t-shirt."
  },
  {
    "word": "tube",
    "phonetic": "[tjuːb; (US) tuːb]",
    "root": "tube (管管状物)",
    "meaning": "管管状物",
    "example": "Look at the tube."
  },
  {
    "word": "tune",
    "phonetic": "[tjuːn; (US) tuːn]",
    "root": "tune (曲调曲子)",
    "meaning": "曲调曲子",
    "example": "Look at the tune."
  },
  {
    "word": "tuesday",
    "phonetic": "[ˈtjuːzdeɪ]",
    "root": "tuesday (星期二)",
    "meaning": "星期二",
    "example": "I can see the tuesday."
  },
  {
    "word": "turkey",
    "phonetic": "[ˈtɜːkɪ]",
    "root": "turkey (火鸡)",
    "meaning": "火鸡",
    "example": "We eat turkey on Thanksgiving."
  },
  {
    "word": "turn",
    "phonetic": "[tɜːn]",
    "root": "turn (旋转翻转转变转弯 n. )",
    "meaning": "旋转翻转转变转弯 n. 轮流（轮流的）顺序",
    "example": "Turn left."
  },
  {
    "word": "tutor",
    "phonetic": "[ˈtjuːtə(r)]",
    "root": "tutor (家庭教师私人教师导师)",
    "meaning": "家庭教师私人教师导师",
    "example": "This is the tutor."
  },
  {
    "word": "twelfth",
    "phonetic": "[twelfθ]",
    "root": "twelfth (第十二)",
    "meaning": "第十二",
    "example": "December is the twelfth month."
  },
  {
    "word": "twelve",
    "phonetic": "[twelv]",
    "root": "twelve (十二)",
    "meaning": "十二",
    "example": "There are twelve months in a year."
  },
  {
    "word": "twenty",
    "phonetic": "[ˈtwentɪ]",
    "root": "twenty (二十)",
    "meaning": "二十",
    "example": "I have twenty books."
  },
  {
    "word": "twenty-first",
    "phonetic": "[ˈtwentɪ- [fɜːst]",
    "root": "twenty + first",
    "meaning": "第二十一",
    "example": "There are twenty-first apples."
  },
  {
    "word": "twenty-one",
    "phonetic": "[ˈtwentɪ- wʌn]",
    "root": "twenty + one",
    "meaning": "二十一",
    "example": "There are twenty-one apples."
  },
  {
    "word": "twice",
    "phonetic": "[twaɪs]",
    "root": "twice (两次两倍)",
    "meaning": "两次两倍",
    "example": "He did it twice."
  },
  {
    "word": "twin",
    "phonetic": "[twɪst]",
    "root": "twin (双胞胎之一)",
    "meaning": "双胞胎之一",
    "example": "They are twin brothers."
  },
  {
    "word": "twist",
    "phonetic": "[twɪst]",
    "root": "twist (/ n. 使弯曲转动)",
    "meaning": "/ n. 使弯曲转动",
    "example": "Please twist it."
  },
  {
    "word": "two",
    "phonetic": "[tuː]",
    "root": "two (二)",
    "meaning": "二",
    "example": "I have two eyes."
  },
  {
    "word": "type",
    "phonetic": "[ˈtaɪp]",
    "root": "type (打字)",
    "meaning": "打字",
    "example": "You can type it."
  },
  {
    "word": "typewriter",
    "phonetic": "[ˈtaɪpraɪtə(r)]",
    "root": "typewriter (打字机)",
    "meaning": "打字机",
    "example": "I can see the typewriter."
  },
  {
    "word": "typical",
    "phonetic": "[ˈtɪpɪk(ə)l]",
    "root": "typical (典型的有代表性的特有的)",
    "meaning": "典型的有代表性的特有的",
    "example": "It is very typical."
  },
  {
    "word": "typhoon",
    "phonetic": "[taɪˈfuːn]",
    "root": "typhoon (台风)",
    "meaning": "台风",
    "example": "I can see the typhoon."
  },
  {
    "word": "typist",
    "phonetic": "[ˈtaɪpɪst]",
    "root": "typist (打字员)",
    "meaning": "打字员",
    "example": "I like the typist."
  },
  {
    "word": "ugly",
    "phonetic": "[ˈʌɡlɪ]",
    "root": "ugly (丑陋的难看的)",
    "meaning": "丑陋的难看的",
    "example": "It is ugly."
  },
  {
    "word": "umbrella",
    "phonetic": "[ʌmˈbrelə]",
    "root": "umbrella (雨伞)",
    "meaning": "雨伞",
    "example": "Look at the umbrella."
  },
  {
    "word": "unable",
    "phonetic": "[juː ˈən]",
    "root": "un-(不/相反) + able(有能力的能干的)",
    "meaning": "不能的不能胜任的",
    "example": "I was unable to come."
  },
  {
    "word": "unbearable",
    "phonetic": "[ʌnˈbeərəb(ə)l]",
    "root": "unbearable (难耐得 无法接受的)",
    "meaning": "难耐得,无法接受的",
    "example": "It is unbearable."
  },
  {
    "word": "unbelievable",
    "phonetic": "[ʌnbɪˈliːvəb(ə)l]",
    "root": "unbelievable (难以置信的)",
    "meaning": "难以置信的",
    "example": "It is very unbelievable."
  },
  {
    "word": "uncertain",
    "phonetic": "[ˈsɜːt(ə)n]",
    "root": "un-(不/相反) + certain(（未指明真实名称的）某…)",
    "meaning": "不确定的",
    "example": "This is very uncertain."
  },
  {
    "word": "uncle",
    "phonetic": "[ˈʌŋk(ə)l]",
    "root": "uncle (叔 伯 舅 姑夫 姨父)",
    "meaning": "叔,伯,舅,姑夫,姨父",
    "example": "I like the uncle."
  },
  {
    "word": "uncomfortable",
    "phonetic": "[ʌnˈkʌmftəb(ə)l]",
    "root": "un-(不/相反) + comfortable(舒适的舒服的)",
    "meaning": "令人不舒服的",
    "example": "This is very uncomfortable."
  },
  {
    "word": "unconditional",
    "phonetic": "[ʌnkənˈdɪʃən(ə)l]",
    "root": "unconditional (无条件绝对的)",
    "meaning": "无条件绝对的",
    "example": "This is very unconditional."
  },
  {
    "word": "unconscious",
    "phonetic": "[ʌnˈkɔnʃəs]",
    "root": "un-(不/相反) + conscious(意识到的 有意的)",
    "meaning": "昏迷,不省人事的",
    "example": "This is very unconscious."
  },
  {
    "word": "under",
    "phonetic": "[ˈʌndə(r)]",
    "root": "under (& prep.在…下面向)",
    "meaning": "& prep.在…下面向…下面",
    "example": "The cat is under the table."
  },
  {
    "word": "underground",
    "phonetic": "[ʌndəˈɡraʊnd]",
    "root": "under-(在下/不足) + ground(地面 土地)",
    "meaning": "地下的 n. 地铁",
    "example": "It is underground."
  },
  {
    "word": "underline",
    "phonetic": "[ʌndəˈlaɪn]",
    "root": "under-(在下/不足) + line(线 绳索)",
    "meaning": "在…下划线",
    "example": "I underline it."
  },
  {
    "word": "understanding",
    "phonetic": "[ʌndəˈstændɪŋ]",
    "root": "understanding (领会 理解)",
    "meaning": "领会;理解",
    "example": "Look at the understanding."
  },
  {
    "word": "underwear",
    "phonetic": "[ˈʌndəweə(r)]",
    "root": "under-(在下/不足) + wear(穿)",
    "meaning": "内衣",
    "example": "I like the underwear."
  },
  {
    "word": "undivided",
    "phonetic": "[ʌndɪˈvaɪdɪd]",
    "root": "undivided (没分开的专一的 专心的)",
    "meaning": "没分开的专一的 专心的",
    "example": "It looks undivided."
  },
  {
    "word": "undo",
    "phonetic": "[ʌnˈduː]",
    "root": "undo (解开松开)",
    "meaning": "解开松开",
    "example": "I undo it."
  },
  {
    "word": "unemployment",
    "phonetic": "[ʌnɪmˈplɔɪmənt]",
    "root": "un-(不/相反) + employment(工业 雇用 使用)",
    "meaning": "失业,失业状态",
    "example": "I can see the unemployment."
  },
  {
    "word": "unfair",
    "phonetic": "[ʌnˈfeə(r)]",
    "root": "un-(不/相反) + fair(公平的合理的 a. (肤)",
    "meaning": "不公平的不公正的",
    "example": "This is very unfair."
  },
  {
    "word": "unfit",
    "phonetic": "[ʌnˈfɪt]",
    "root": "un-(不/相反) + fit(& v 健康的适合的（使)",
    "meaning": "不合宜的不相宜的",
    "example": "It is very unfit."
  },
  {
    "word": "unfold",
    "phonetic": "[ʌnˈfəʊld]",
    "root": "un-(不/相反) + fold(折叠合拢)",
    "meaning": "展开打开",
    "example": "You can unfold it."
  },
  {
    "word": "unfortunate",
    "phonetic": "[ʌnˈfəʊld]",
    "root": "un-(不/相反) + fortunate(幸运的 侥幸的)",
    "meaning": "不幸的",
    "example": "This is very unfortunate."
  },
  {
    "word": "unfortunately",
    "phonetic": "[ʌnˈfɔːtjʊnətlɪ]",
    "root": "un-(不/相反) + fortunately(幸运地 幸亏)",
    "meaning": "不幸地",
    "example": "They worked unfortunately."
  },
  {
    "word": "unhappy",
    "phonetic": "[ʌnˈfɔːtjʊnətlɪ]",
    "root": "un-(不/相反) + happy(高兴的)",
    "meaning": "不高兴的,伤心的",
    "example": "It is unhappy."
  },
  {
    "word": "unhealthy",
    "phonetic": "[ʌnˈhelθɪ]",
    "root": "un-(不/相反) + healthy(健康的)",
    "meaning": "不健康的,不卫生的",
    "example": "It is very unhealthy."
  },
  {
    "word": "uniform",
    "phonetic": "[ˈjuːnɪfɔːm]",
    "root": "uni-(一/单) + form(表格)",
    "meaning": "制服",
    "example": "Look at the uniform."
  },
  {
    "word": "unimportant",
    "phonetic": "[ʌnɪmˈpɔːt(e)nt]",
    "root": "un-(不/相反) + important(重要的)",
    "meaning": "不重要的,无意义",
    "example": "This is very unimportant."
  },
  {
    "word": "union",
    "phonetic": "[ˈjuːnjən]",
    "root": "union (联合 联盟工会)",
    "meaning": "联合,联盟工会",
    "example": "I like the union."
  },
  {
    "word": "unique",
    "phonetic": "[jʊˈniːk]",
    "root": "unique (惟一的 独一无二的)",
    "meaning": "惟一的,独一无二的",
    "example": "This is very unique."
  },
  {
    "word": "unit",
    "phonetic": "[ˈjuːnɪt]",
    "root": "unit (单元单位)",
    "meaning": "单元单位",
    "example": "Look at the unit."
  },
  {
    "word": "unite",
    "phonetic": "[jʊˈnaɪt]",
    "root": "unite (联合团结)",
    "meaning": "联合团结",
    "example": "We unite it."
  },
  {
    "word": "universal",
    "phonetic": "[juːnɪˈvɜːs(ə)l]",
    "root": "universal (普遍的全体的)",
    "meaning": "普遍的全体的",
    "example": "It is universal."
  },
  {
    "word": "universe",
    "phonetic": "[ˈjuːnɪvɜːs]",
    "root": "uni-(一/单) + verse(诗 韵文 诗行)",
    "meaning": "宇宙",
    "example": "I can see the universe."
  },
  {
    "word": "university",
    "phonetic": "[juːnɪˈvɜːsɪtɪ]",
    "root": "university (大学)",
    "meaning": "大学",
    "example": "This is the university."
  },
  {
    "word": "unknown",
    "phonetic": "[juːnɪˈvɜːsɪtɪ]",
    "root": "unknown (不知道的)",
    "meaning": "不知道的",
    "example": "It looks unknown."
  },
  {
    "word": "unless",
    "phonetic": "[ʌnˈles]",
    "root": "un-(不/相反) + less(更少的 ad.更少地)",
    "meaning": "如果不除非",
    "example": "I won't go unless you come."
  },
  {
    "word": "unlike",
    "phonetic": "[ʌnˈlaɪk]",
    "root": "un-(不/相反) + like(喜欢)",
    "meaning": "不像和…不同",
    "example": "The book is unlike the table."
  },
  {
    "word": "unmarried",
    "phonetic": "[ʌnˈmærɪd]",
    "root": "un-(不/相反) + married(已婚的)",
    "meaning": "未婚的独身的",
    "example": "It is unmarried."
  },
  {
    "word": "unpleasant",
    "phonetic": "[ʌnˈplez(ə)nt]",
    "root": "un-(不/相反) + pleasant(愉快的 快乐的)",
    "meaning": "使人不愉快的",
    "example": "This is very unpleasant."
  },
  {
    "word": "unrest",
    "phonetic": "[ʌnˈrest]",
    "root": "un-(不/相反) + rest(休息)",
    "meaning": "不安骚动",
    "example": "I can see the unrest."
  },
  {
    "word": "unsafe",
    "phonetic": "[ʌnˈseɪf]",
    "root": "un-(不/相反) + safe(安全的 平安的)",
    "meaning": "不安全的危险的",
    "example": "It looks unsafe."
  },
  {
    "word": "unsuccessful",
    "phonetic": "[ʌnsəkˈsesfʊl]",
    "root": "un-(不/相反) + successful(成功的 有成就的)",
    "meaning": "不成功,失败的",
    "example": "It is unsuccessful."
  },
  {
    "word": "until",
    "phonetic": "[ʌnˈtɪl]",
    "root": "until (& conj.直到…为止)",
    "meaning": "& conj.直到…为止",
    "example": "Wait until I come back."
  },
  {
    "word": "untrue",
    "phonetic": "[ʌnˈtruː]",
    "root": "un-(不/相反) + true(真的 真实的)",
    "meaning": "不真实的假的",
    "example": "It is untrue."
  },
  {
    "word": "unusual",
    "phonetic": "[ʌnˈjuːʒʊəl]",
    "root": "un-(不/相反) + usual(通常的 平常的)",
    "meaning": "不平常的异常的",
    "example": "This is very unusual."
  },
  {
    "word": "unwilling",
    "phonetic": "[ʌnˈwɪlɪŋ]",
    "root": "un-(不/相反) + willing(乐意的 愿意的)",
    "meaning": "不愿意的勉强的",
    "example": "It is unwilling."
  },
  {
    "word": "up",
    "phonetic": "[ʌp]",
    "root": "up (向上在上方起来在…以上 )",
    "meaning": "向上在上方起来在…以上 a. 上面的向上的上行的 n. 上升上坡上行繁荣 v. 举起拿起提高 pre",
    "example": "Stand up, please."
  },
  {
    "word": "upon",
    "phonetic": "[əˈpɔn]",
    "root": "upon (在……上面)",
    "meaning": "在……上面",
    "example": "Once upon a time."
  },
  {
    "word": "upper",
    "phonetic": "[ˈʌpə(r)]",
    "root": "upper (较高的较上的)",
    "meaning": "较高的较上的",
    "example": "It looks upper."
  },
  {
    "word": "upset",
    "phonetic": "[ʌpˈset]",
    "root": "upset (心烦的苦恼的)",
    "meaning": "心烦的苦恼的",
    "example": "It is upset."
  },
  {
    "word": "upstairs",
    "phonetic": "[ʌpˈsteəz]",
    "root": "upstairs (在楼上到楼上)",
    "meaning": "在楼上到楼上",
    "example": "This is very upstairs."
  },
  {
    "word": "upward",
    "phonetic": "[ˈʌpwəd]",
    "root": "upward (向上往上)",
    "meaning": "向上往上",
    "example": "He ran upward."
  },
  {
    "word": "urban",
    "phonetic": "[ˈɜːbən]",
    "root": "词根 urb(城市)",
    "meaning": "城市的都市的",
    "example": "It looks urban."
  },
  {
    "word": "urge",
    "phonetic": "[ɜːdʒ]",
    "root": "urge (敦促催促力劝)",
    "meaning": "敦促催促力劝",
    "example": "Please urge it."
  },
  {
    "word": "urgent",
    "phonetic": "[ˈɜːdʒənt]",
    "root": "urgent (紧急的紧迫的)",
    "meaning": "紧急的紧迫的",
    "example": "This is very urgent."
  },
  {
    "word": "use",
    "phonetic": "[juːz]",
    "root": "use (& vt.利用 使用 应)",
    "meaning": "& vt.利用,使用,应用",
    "example": "I use a pen."
  },
  {
    "word": "useful",
    "phonetic": "[ˈjuːsfʊl]",
    "root": "use(用) + -ful(充满...的)",
    "meaning": "有用的有益的",
    "example": "It looks useful."
  },
  {
    "word": "useless",
    "phonetic": "[ˈjuːslɪs]",
    "root": "use(用) + -less(无...的)",
    "meaning": "无用的",
    "example": "It is very useless."
  },
  {
    "word": "user",
    "phonetic": "[ˈjuːzə]",
    "root": "user (使用者用户)",
    "meaning": "使用者用户",
    "example": "I like the user."
  },
  {
    "word": "usual",
    "phonetic": "[ˈjuːʒʊəl]",
    "root": "usual (通常的平常的)",
    "meaning": "通常的平常的",
    "example": "It looks usual."
  },
  {
    "word": "usually",
    "phonetic": "[ˈjuːʒʊəlɪ]",
    "root": "usual(通常的 平常的) + -ly(副词（...地）)",
    "meaning": "通常经常",
    "example": "I usually walk to school."
  },
  {
    "word": "vacation",
    "phonetic": "[vəˈkeɪʃ(ə)n]",
    "root": "词根 vac(空)",
    "meaning": "假期休假",
    "example": "I can see the vacation."
  },
  {
    "word": "vacant",
    "phonetic": "[ˈveɪkənt]",
    "root": "词根 vac(空)",
    "meaning": "空缺的未被占用的",
    "example": "It is vacant."
  },
  {
    "word": "vague",
    "phonetic": "[veɪɡ]",
    "root": "vague (含糊的紧迫的)",
    "meaning": "含糊的紧迫的",
    "example": "It is very vague."
  },
  {
    "word": "vain",
    "phonetic": "[veɪn]",
    "root": "vain (自负的自视过高的徒劳的无)",
    "meaning": "自负的自视过高的徒劳的无效的",
    "example": "Look at the vain."
  },
  {
    "word": "valid",
    "phonetic": "[ˈvælɪd]",
    "root": "词根 val(价值/强)",
    "meaning": "有效的,合理的,有根据的",
    "example": "It is very valid."
  },
  {
    "word": "valley",
    "phonetic": "[ˈvælɪ]",
    "root": "词根 val(价值/强)",
    "meaning": "山谷, 溪谷",
    "example": "I like the valley."
  },
  {
    "word": "valuable",
    "phonetic": "[ˈvæljʊəb(ə)l]",
    "root": "词根 val(价值/强)",
    "meaning": "值钱的贵重的",
    "example": "It looks valuable."
  },
  {
    "word": "value",
    "phonetic": "[ˈvæljuː]",
    "root": "词根 val(价值/强)",
    "meaning": "价值益处",
    "example": "I can see the value."
  },
  {
    "word": "vanilla",
    "phonetic": "[vəˈnɪlə]",
    "root": "vanilla (香草)",
    "meaning": "香草",
    "example": "I like the vanilla."
  },
  {
    "word": "variety",
    "phonetic": "[vəˈraɪətɪ]",
    "root": "词根 var(变化)",
    "meaning": "种种种类",
    "example": "Look at the variety."
  },
  {
    "word": "various",
    "phonetic": "[ˈveərɪəs]",
    "root": "词根 var(变化)",
    "meaning": "各种各样的不同的",
    "example": "It is various."
  },
  {
    "word": "vase",
    "phonetic": "[vɑːz; (US) veɪs]",
    "root": "vase (（花）瓶瓶饰)",
    "meaning": "（花）瓶瓶饰",
    "example": "I can see the vase."
  },
  {
    "word": "vast",
    "phonetic": "[vɑːst; (US) væst]",
    "root": "vast (巨大的广阔的)",
    "meaning": "巨大的广阔的",
    "example": "It is very vast."
  },
  {
    "word": "veal",
    "phonetic": "[viːl]",
    "root": "veal (（食用）小牛肉)",
    "meaning": "（食用）小牛肉",
    "example": "This is the veal."
  },
  {
    "word": "vegetable",
    "phonetic": "[ˈvedʒɪtəb(ə)l]",
    "root": "vegetable (蔬菜)",
    "meaning": "蔬菜",
    "example": "Eat more vegetables."
  },
  {
    "word": "vehicle",
    "phonetic": "[ˈviːɪk(ə)l; (US) ˈviːhɪkl]",
    "root": "vehicle (交通工具车辆)",
    "meaning": "交通工具车辆",
    "example": "Look at the vehicle."
  },
  {
    "word": "version",
    "phonetic": "[ˈvɜːʃ(ə)n; (US) ˈvərʒn]",
    "root": "词根 vers(转)",
    "meaning": "变体变种改写本",
    "example": "Look at the version."
  },
  {
    "word": "vertical",
    "phonetic": "[ˈvɜːtɪk(ə)l]",
    "root": "词根 vert(转)",
    "meaning": "垂直的纵向的",
    "example": "It looks vertical."
  },
  {
    "word": "very",
    "phonetic": "[ˈverɪ]",
    "root": "very (很非常)",
    "meaning": "很非常",
    "example": "The film is very good."
  },
  {
    "word": "vest",
    "phonetic": "[vest]",
    "root": "vest (背心内衣)",
    "meaning": "背心内衣",
    "example": "Look at the vest."
  },
  {
    "word": "via",
    "phonetic": "[ˈvaɪə]",
    "root": "via (经过（某地）通过)",
    "meaning": "经过（某地）通过",
    "example": "We flew to Paris via London."
  },
  {
    "word": "vice",
    "phonetic": "[vaɪs]",
    "root": "vice (罪行不道德行为)",
    "meaning": "罪行不道德行为",
    "example": "I can see the vice."
  },
  {
    "word": "victim",
    "phonetic": "[ˈvɪktɪm]",
    "root": "词根 vict(征服)",
    "meaning": "受害者牺牲品",
    "example": "Look at the victim."
  },
  {
    "word": "victory",
    "phonetic": "[ˈvɪktərɪ]",
    "root": "词根 vict(征服)",
    "meaning": "胜利",
    "example": "This is the victory."
  },
  {
    "word": "video",
    "phonetic": "[ˈvɪdɪəʊ]",
    "root": "词根 vid(看)",
    "meaning": "录像视频",
    "example": "I like the video."
  },
  {
    "word": "videophone",
    "phonetic": "['vidiəʊfəʊn]",
    "root": "词根 vid(看)",
    "meaning": "可视电话",
    "example": "I like the videophone."
  },
  {
    "word": "view",
    "phonetic": "[vjuː]",
    "root": "view (看法 见解 风景 景色)",
    "meaning": "看法,见解;风景,景色",
    "example": "I can see the view."
  },
  {
    "word": "viewer",
    "phonetic": "[ˈvjuːə(r)]",
    "root": "view(看法 见解 风景 景色) + -er(人/物/工具)",
    "meaning": "观看者",
    "example": "This is the viewer."
  },
  {
    "word": "village",
    "phonetic": "[ˈvɪlɪdʒ]",
    "root": "village (村庄乡村)",
    "meaning": "村庄乡村",
    "example": "Look at the village."
  },
  {
    "word": "villager",
    "phonetic": "['vilidʒə]",
    "root": "villager (村民)",
    "meaning": "村民",
    "example": "This is the villager."
  },
  {
    "word": "vinegar",
    "phonetic": "['vilidʒə]",
    "root": "vinegar (醋)",
    "meaning": "醋",
    "example": "This is the vinegar."
  },
  {
    "word": "violate",
    "phonetic": "[ˈvaɪəleɪt]",
    "root": "violate (违反（法律协议等）侵犯)",
    "meaning": "违反（法律协议等）侵犯",
    "example": "You can violate it."
  },
  {
    "word": "violence",
    "phonetic": "[ˈvaɪələns]",
    "root": "violence (暴力行为)",
    "meaning": "暴力行为",
    "example": "I like the violence."
  },
  {
    "word": "violent",
    "phonetic": "[ˈvaɪələnt]",
    "root": "violent (暴力的)",
    "meaning": "暴力的",
    "example": "It is violent."
  },
  {
    "word": "violin",
    "phonetic": "[vaɪəˈlɪn]",
    "root": "violin (小提琴)",
    "meaning": "小提琴",
    "example": "She plays the violin."
  },
  {
    "word": "violinist",
    "phonetic": "[vaɪəˈlɪnɪst]",
    "root": "violin(小提琴) + -ist(人（...家/主义者）)",
    "meaning": "提琴家提琴手",
    "example": "I can see the violinist."
  },
  {
    "word": "virtue",
    "phonetic": "[ˈvɜːtjuː]",
    "root": "virtue (美德 正直的品行 德行)",
    "meaning": "美德,正直的品行,德行",
    "example": "I can see the virtue."
  },
  {
    "word": "virus",
    "phonetic": "[ˈvaɪərəs]",
    "root": "virus (病毒)",
    "meaning": "病毒",
    "example": "I can see the virus."
  },
  {
    "word": "visa",
    "phonetic": "[ˈviːzə]",
    "root": "visa (签证背签)",
    "meaning": "签证背签",
    "example": "I can see the visa."
  },
  {
    "word": "visit",
    "phonetic": "[ˈviːzə]",
    "root": "词根 vis(看)",
    "meaning": "& vt. 参观访问拜访",
    "example": "I like the visit."
  },
  {
    "word": "visitor",
    "phonetic": "[ˈvɪzɪtə(r)]",
    "root": "visit(访问 参观 拜访) + -or(人/物)",
    "meaning": "访问者参观者",
    "example": "This is the visitor."
  },
  {
    "word": "visual",
    "phonetic": "[ˈvɪʒjʊəl]",
    "root": "词根 vis(看)",
    "meaning": "视力的视觉的",
    "example": "It is very visual."
  },
  {
    "word": "vital",
    "phonetic": "[ˈvaɪt(ə)l]",
    "root": "词根 vit(生命)",
    "meaning": "必不可少的对…极重要的",
    "example": "It is very vital."
  },
  {
    "word": "vivid",
    "phonetic": "[ˈvɪvɪd]",
    "root": "词根 viv(生命)",
    "meaning": "生动逼真的鲜明的",
    "example": "It looks vivid."
  },
  {
    "word": "vocabulary",
    "phonetic": "[vəˈkæbjʊlərɪ]",
    "root": "词根 voc(声音/喊)",
    "meaning": "词汇, 词汇表",
    "example": "This is the vocabulary."
  },
  {
    "word": "voice",
    "phonetic": "[vɔɪs]",
    "root": "voice (说话声 语态)",
    "meaning": "说话声; 语态",
    "example": "This is the voice."
  },
  {
    "word": "volcano",
    "phonetic": "[vɔlˈkeɪnəʊ]",
    "root": "词根 vol(意志)",
    "meaning": "火山",
    "example": "This is the volcano."
  },
  {
    "word": "volleyball",
    "phonetic": "[vɔlˈkeɪnəʊ]",
    "root": "词根 vol(意志)",
    "meaning": "排球",
    "example": "Look at the volleyball."
  },
  {
    "word": "voluntary",
    "phonetic": "[ˈvɔləntərɪ]",
    "root": "词根 vol(意志)",
    "meaning": "自愿的主动的",
    "example": "It is very voluntary."
  },
  {
    "word": "volunteer",
    "phonetic": "[vɔlənˈtɪə(r)]",
    "root": "词根 vol(意志)",
    "meaning": "/ v. 义工自愿者无偿做",
    "example": "This is the volunteer."
  },
  {
    "word": "vote",
    "phonetic": "[vəʊt]",
    "root": "vote (选举投票)",
    "meaning": "选举投票",
    "example": "You can vote it."
  },
  {
    "word": "voyage",
    "phonetic": "[ˈvɔɪɪdʒ]",
    "root": "voyage (航行旅行)",
    "meaning": "航行旅行",
    "example": "I like the voyage."
  },
  {
    "word": "wag",
    "phonetic": "[ˈvɔɪɪdʒ]",
    "root": "wag (摇动摆动)",
    "meaning": "摇动摆动",
    "example": "We wag it."
  },
  {
    "word": "wage",
    "phonetic": "[weɪdʒ]",
    "root": "wage (工资工钱报酬)",
    "meaning": "工资工钱报酬",
    "example": "Look at the wage."
  },
  {
    "word": "waist",
    "phonetic": "[weɪst]",
    "root": "waist (腰腰部腰围)",
    "meaning": "腰腰部腰围",
    "example": "Look at the waist."
  },
  {
    "word": "wait",
    "phonetic": "[weɪt]",
    "root": "wait (等等候)",
    "meaning": "等等候",
    "example": "Wait for me."
  },
  {
    "word": "waiter",
    "phonetic": "[ˈweɪtə(r)]",
    "root": "wait(等) + -er(人/物/工具)",
    "meaning": "（餐厅）男服务员",
    "example": "This is the waiter."
  },
  {
    "word": "waiting -room",
    "phonetic": "[ˈweɪtɪŋ- rʊm]",
    "root": "waiting  + room",
    "meaning": "候诊室,候车室",
    "example": "I can see the waiting -room."
  },
  {
    "word": "waitress",
    "phonetic": "[tres]",
    "root": "waitress (女服务员)",
    "meaning": "女服务员",
    "example": "Look at the waitress."
  },
  {
    "word": "walk",
    "phonetic": "[wɔːk]",
    "root": "walk (& v. 步行散步)",
    "meaning": "& v. 步行散步",
    "example": "We walk to the park."
  },
  {
    "word": "walkman",
    "phonetic": "[ˈwɔːkmən]",
    "root": "walk(走路) + man(人，随身听)",
    "meaning": "随身听",
    "example": "He listens with his walkman."
  },
  {
    "word": "wall",
    "phonetic": "[wɔːl]",
    "root": "wall (墙)",
    "meaning": "墙",
    "example": "This is the wall."
  },
  {
    "word": "wallet",
    "phonetic": "[ˈwɔlɪt]",
    "root": "wallet ((放钱 证件等的)皮夹)",
    "meaning": "(放钱,证件等的)皮夹",
    "example": "I can see the wallet."
  },
  {
    "word": "walnut",
    "phonetic": "[ˈwɔːlnʌt]",
    "root": "walnut (核桃胡桃)",
    "meaning": "核桃胡桃",
    "example": "I like the walnut."
  },
  {
    "word": "wander",
    "phonetic": "[ˈwɔndə(r)]",
    "root": "wander (漫游 游荡 漫步 流浪)",
    "meaning": "漫游,游荡,漫步,流浪",
    "example": "We wander it."
  },
  {
    "word": "want",
    "phonetic": "[wɔnt; (US) wɔːnt]",
    "root": "want (想 想要 需要 必要)",
    "meaning": "想,想要,需要,必要",
    "example": "I want an apple."
  },
  {
    "word": "war",
    "phonetic": "[wɔː(r)]",
    "root": "war (战争)",
    "meaning": "战争",
    "example": "Look at the war."
  },
  {
    "word": "ward",
    "phonetic": "[wɔːd]",
    "root": "ward (保卫 看护 病房 收容所)",
    "meaning": "保卫,看护,病房,收容所",
    "example": "Look at the ward."
  },
  {
    "word": "warehouse",
    "phonetic": "[ˈweəhaʊs]",
    "root": "warehouse (仓库货栈)",
    "meaning": "仓库货栈",
    "example": "I like the warehouse."
  },
  {
    "word": "warm",
    "phonetic": "[wɔːm]",
    "root": "warm (暖和的 温暖的 热情的)",
    "meaning": "暖和的,温暖的;热情的",
    "example": "This is very warm."
  },
  {
    "word": "warm-hearted",
    "phonetic": "[wɔːm- hɑːt]",
    "root": "warm + hearted",
    "meaning": "热心的",
    "example": "This is very warm-hearted."
  },
  {
    "word": "warmth",
    "phonetic": "[wɔːmθ]",
    "root": "warm(温暖的) + -th(名词（性质）)",
    "meaning": "暖和温暖",
    "example": "I can see the warmth."
  },
  {
    "word": "warning",
    "phonetic": "[ˈwɔːnɪŋ]",
    "root": "warning (警报)",
    "meaning": "警报",
    "example": "Look at the warning."
  },
  {
    "word": "wash",
    "phonetic": "[ˈwɔːnɪŋ]",
    "root": "wash (洗(涤)冲洗 洗剂 泼溅)",
    "meaning": "洗(涤)冲洗,洗剂,泼溅,洗的衣服 v.洗(涤),冲洗,流过,弄湿",
    "example": "I like the wash."
  },
  {
    "word": "washing -machine",
    "phonetic": "[ˈwɔʃɪŋ- məˈʃiːn]",
    "root": "washing  + machine",
    "meaning": "洗衣机",
    "example": "I like the washing -machine."
  },
  {
    "word": "washroom",
    "phonetic": "[ˈwɔʃrʊm, ˈwɔʃruːm]",
    "root": "wash(洗) + room(房间)",
    "meaning": "盥洗室",
    "example": "The washroom is over there."
  },
  {
    "word": "waste",
    "phonetic": "[weɪst]",
    "root": "waste (& vt. 浪费)",
    "meaning": "& vt. 浪费",
    "example": "It looks waste."
  },
  {
    "word": "watch",
    "phonetic": "[wɔtʃ]",
    "root": "watch (观看注视当心注意 n. )",
    "meaning": "观看注视当心注意 n. 手表表",
    "example": "I watch TV."
  },
  {
    "word": "water",
    "phonetic": "[ˈwɔːtə(r)]",
    "root": "water (水v. 浇水)",
    "meaning": "水v. 浇水",
    "example": "I like the water."
  },
  {
    "word": "watermelon",
    "phonetic": "[ˈwɔːtəmelən]",
    "root": "water(水) + melon(瓜)",
    "meaning": "西瓜",
    "example": "The watermelon is big and sweet."
  },
  {
    "word": "wave",
    "phonetic": "[weɪv]",
    "root": "wave (（热光声等的）波波浪 v)",
    "meaning": "（热光声等的）波波浪 v. 挥手挥动波动",
    "example": "I can see the wave."
  },
  {
    "word": "wax",
    "phonetic": "[wæks]",
    "root": "wax (蜡)",
    "meaning": "蜡",
    "example": "This is the wax."
  },
  {
    "word": "way",
    "phonetic": "[weɪ]",
    "root": "way (路路线方式手段)",
    "meaning": "路路线方式手段",
    "example": "I like the way."
  },
  {
    "word": "wayside",
    "phonetic": "[weɪ]",
    "root": "wayside (路边的)",
    "meaning": "路边的",
    "example": "It looks wayside."
  },
  {
    "word": "we",
    "phonetic": "[wiː, wɪ]",
    "root": "we (我们)",
    "meaning": "我们",
    "example": "We are good friends."
  },
  {
    "word": "web",
    "phonetic": "[web]",
    "root": "web (网网状物)",
    "meaning": "网网状物",
    "example": "Look at the web."
  },
  {
    "word": "website",
    "phonetic": "[websaɪt]",
    "root": "website (网络)",
    "meaning": "网络",
    "example": "I like the website."
  },
  {
    "word": "weak",
    "phonetic": "[wiːk]",
    "root": "weak (差的弱的淡的)",
    "meaning": "差的弱的淡的",
    "example": "It is very weak."
  },
  {
    "word": "weakness",
    "phonetic": "[ˈwiːknɪs]",
    "root": "weak(弱的 差的) + -ness(名词（性质/状态）)",
    "meaning": "软弱",
    "example": "I like the weakness."
  },
  {
    "word": "wealth",
    "phonetic": "[welθ]",
    "root": "wealth (财产财富)",
    "meaning": "财产财富",
    "example": "I can see the wealth."
  },
  {
    "word": "wealthy",
    "phonetic": "[ˈwelθɪ]",
    "root": "wealthy (富的)",
    "meaning": "富的",
    "example": "It is very wealthy."
  },
  {
    "word": "weather",
    "phonetic": "[weə(r)]",
    "root": "weather (天气)",
    "meaning": "天气",
    "example": "Look at the weather."
  },
  {
    "word": "wedding",
    "phonetic": "[ˈwedɪŋ]",
    "root": "wedding (婚礼 结婚)",
    "meaning": "婚礼,结婚",
    "example": "Look at the wedding."
  },
  {
    "word": "wednesday",
    "phonetic": "[ˈwenzdeɪ]",
    "root": "wednesday (星期三)",
    "meaning": "星期三",
    "example": "This is the wednesday."
  },
  {
    "word": "weed",
    "phonetic": "[wiːd]",
    "root": "weed (杂草野草)",
    "meaning": "杂草野草",
    "example": "I can see the weed."
  },
  {
    "word": "week",
    "phonetic": "[wiːk]",
    "root": "week (星期周)",
    "meaning": "星期周",
    "example": "Look at the week."
  },
  {
    "word": "weekday",
    "phonetic": "[ˈwiːkdeɪ]",
    "root": "weekday (平日)",
    "meaning": "平日",
    "example": "Look at the weekday."
  },
  {
    "word": "weekend",
    "phonetic": "[wiːkˈend, ˈwiːkend]",
    "root": "week(周) + end(末尾)",
    "meaning": "周末",
    "example": "We rest on the weekend."
  },
  {
    "word": "weekly",
    "phonetic": "[ˈwiːklɪ]",
    "root": "week(周 星期) + -ly(副词（...地）)",
    "meaning": "每周的",
    "example": "This is very weekly."
  },
  {
    "word": "weep",
    "phonetic": "[wiːp]",
    "root": "weep (哭泣流泪)",
    "meaning": "哭泣流泪",
    "example": "We weep it."
  },
  {
    "word": "weigh",
    "phonetic": "[weɪ]",
    "root": "weigh (称…的重量重（若干）)",
    "meaning": "称…的重量重（若干）",
    "example": "I weigh it."
  },
  {
    "word": "weight",
    "phonetic": "[weɪt]",
    "root": "weight (重重量)",
    "meaning": "重重量",
    "example": "Look at the weight."
  },
  {
    "word": "welcome",
    "phonetic": "[ˈwelkəm]",
    "root": "welcome (& v.欢迎 a. 受欢)",
    "meaning": "n. & v.欢迎 a. 受欢迎的",
    "example": "Welcome to our school."
  },
  {
    "word": "welfare",
    "phonetic": "[ˈwelfeə(r)]",
    "root": "welfare (幸福福利)",
    "meaning": "幸福福利",
    "example": "Look at the welfare."
  },
  {
    "word": "well-known",
    "phonetic": "[wel- nəʊn]",
    "root": "well + known",
    "meaning": "出名,众所周知的",
    "example": "It is very well-known."
  },
  {
    "word": "west",
    "phonetic": "[west]",
    "root": "west ((在)西向西 从西来的 )",
    "meaning": "(在)西向西,从西来的 ad. 在西方,向西方 n.西部西方",
    "example": "It is west."
  },
  {
    "word": "western",
    "phonetic": "[ˈwest(ə)n]",
    "root": "western (西方的西部的)",
    "meaning": "西方的西部的",
    "example": "It looks western."
  },
  {
    "word": "westerner",
    "phonetic": "['westənə]",
    "root": "western(西方的西部的) + -er(人/物/工具)",
    "meaning": "西方人",
    "example": "I like the westerner."
  },
  {
    "word": "westwards",
    "phonetic": "[ˈwestwədz]",
    "root": "westwards (向西)",
    "meaning": "向西",
    "example": "He did it westwards."
  },
  {
    "word": "wet",
    "phonetic": "[wet]",
    "root": "wet (湿的 潮的 多雨的)",
    "meaning": "湿的,潮的,多雨的",
    "example": "It looks wet."
  },
  {
    "word": "whale",
    "phonetic": "[weɪl; (US) hweɪl]",
    "root": "whale (鲸)",
    "meaning": "鲸",
    "example": "I can see the whale."
  },
  {
    "word": "what",
    "phonetic": "[wɔt; (US) hwɑt]",
    "root": "what (什么 怎么样 a. 多么)",
    "meaning": "什么,怎么样 a. 多么何等什么",
    "example": "What is this?"
  },
  {
    "word": "whatever",
    "phonetic": "[wɔtˈevə(r)]",
    "root": "whatever (& pron.无论什么不)",
    "meaning": "& pron.无论什么不管什么",
    "example": "I like tea whatever coffee."
  },
  {
    "word": "wheat",
    "phonetic": "[wiːt; (US) hwiːt]",
    "root": "wheat (小麦)",
    "meaning": "小麦",
    "example": "I like the wheat."
  },
  {
    "word": "wheel",
    "phonetic": "[wiːl; (US) hwiːl]",
    "root": "wheel (轮机轮)",
    "meaning": "轮机轮",
    "example": "I like the wheel."
  },
  {
    "word": "when",
    "phonetic": "[wen]",
    "root": "when (当…的时候 ad. 什么)",
    "meaning": "当…的时候 ad. 什么时候何时",
    "example": "Call me when you arrive."
  },
  {
    "word": "whenever",
    "phonetic": "[wenˈevə(r)]",
    "root": "whenever (每当无论何时)",
    "meaning": "每当无论何时",
    "example": "I like tea whenever coffee."
  },
  {
    "word": "where",
    "phonetic": "[weə(r); (US) hweər]",
    "root": "where (在哪里往哪里)",
    "meaning": "在哪里往哪里",
    "example": "This is where I live."
  },
  {
    "word": "wherever",
    "phonetic": "[weərˈevə(r)]",
    "root": "wherever (无论在哪里)",
    "meaning": "无论在哪里",
    "example": "I like tea wherever coffee."
  },
  {
    "word": "whether",
    "phonetic": "[ˈweðə(r); (US) ˈhweðər]",
    "root": "whether (是否)",
    "meaning": "是否",
    "example": "I don't know whether he came."
  },
  {
    "word": "which",
    "phonetic": "[wɪtʃ; (US) hwɪtʃ]",
    "root": "which (那(哪)一个那(哪)一些)",
    "meaning": "那(哪)一个那(哪)一些 a.这(哪)个这(哪)些无论哪个(些)",
    "example": "Which one do you like?"
  },
  {
    "word": "whichever",
    "phonetic": "[wɪtʃˈevə(r)]",
    "root": "whichever (无论哪个 无论哪些)",
    "meaning": "无论哪个;无论哪些",
    "example": "I like the whichever."
  },
  {
    "word": "while",
    "phonetic": "[waɪl; (US) hwaɪl]",
    "root": "while (在…的时候 和…同时 n)",
    "meaning": "在…的时候,和…同时 n. 一会儿一段时间",
    "example": "I read while he slept."
  },
  {
    "word": "whisper",
    "phonetic": "[ˈwɪspə(r)]",
    "root": "whisper (低语私下说)",
    "meaning": "低语私下说",
    "example": "You can whisper it."
  },
  {
    "word": "whistle",
    "phonetic": "[waɪt; (US) hwaɪt]",
    "root": "whistle (口哨口哨声)",
    "meaning": "口哨口哨声",
    "example": "This is the whistle."
  },
  {
    "word": "white",
    "phonetic": "[waɪt; (US) hwaɪt]",
    "root": "white (白色的 n. 白色)",
    "meaning": "白色的 n. 白色",
    "example": "This is very white."
  },
  {
    "word": "who",
    "phonetic": "[huː]",
    "root": "who (谁)",
    "meaning": "谁",
    "example": "Who is that girl?"
  },
  {
    "word": "whole",
    "phonetic": "[həʊl]",
    "root": "whole (整个的)",
    "meaning": "整个的",
    "example": "It is whole."
  },
  {
    "word": "whom",
    "phonetic": "[huːm]",
    "root": "whom ((who的宾格 ))",
    "meaning": "(who的宾格 )",
    "example": "Whom did you meet?"
  },
  {
    "word": "whose",
    "phonetic": "[huːz]",
    "root": "whose (谁的)",
    "meaning": "谁的",
    "example": "Whose book is this?"
  },
  {
    "word": "why",
    "phonetic": "[waɪ; (US) hwaɪ]",
    "root": "why (/ int. 为什么 你)",
    "meaning": "/ int. 为什么, 你难道不知道（表示反驳不耐烦等）",
    "example": "He did it why."
  },
  {
    "word": "wide",
    "phonetic": "[weə(r); (US) hweər]",
    "root": "wide (宽阔的)",
    "meaning": "宽阔的",
    "example": "It is wide."
  },
  {
    "word": "widespread",
    "phonetic": "[ˈwaɪdspred, -ˈspred]",
    "root": "widespread (分布广的 普遍的)",
    "meaning": "分布广的,普遍的",
    "example": "It looks widespread."
  },
  {
    "word": "wife",
    "phonetic": "[waɪf]",
    "root": "wife (妻子)",
    "meaning": "妻子",
    "example": "His wife is a doctor."
  },
  {
    "word": "wild",
    "phonetic": "[waɪld]",
    "root": "wild (未开发的荒凉的野生的野的)",
    "meaning": "未开发的荒凉的野生的野的",
    "example": "It looks wild."
  },
  {
    "word": "wildlife",
    "phonetic": "[ˈwaɪldlaɪf]",
    "root": "wildlife (野生动物)",
    "meaning": "野生动物",
    "example": "This is the wildlife."
  },
  {
    "word": "will",
    "phonetic": "[wɪl]",
    "root": "will (意志 遗嘱)",
    "meaning": "意志, 遗嘱",
    "example": "I will come."
  },
  {
    "word": "willing",
    "phonetic": "[ˈwɪlɪŋ]",
    "root": "willing (乐意的 愿意的)",
    "meaning": "乐意的 愿意的",
    "example": "It is very willing."
  },
  {
    "word": "willingly",
    "phonetic": "['wiliŋli]",
    "root": "willing(乐意的 愿意的) + -ly(副词（...地）)",
    "meaning": "乐意地",
    "example": "She spoke willingly."
  },
  {
    "word": "willingness",
    "phonetic": "['wiliŋnis]",
    "root": "willing(乐意的 愿意的) + -ness(名词（性质/状态）)",
    "meaning": "意愿 愿望",
    "example": "I like the willingness."
  },
  {
    "word": "wind",
    "phonetic": "[wɪnd]",
    "root": "wind (风 )",
    "meaning": "风 ",
    "example": "Look at the wind."
  },
  {
    "word": "windbreaker",
    "phonetic": "['wind,breikә]",
    "root": "windbreaker (风衣 防风(皮)夹克)",
    "meaning": "风衣,防风(皮)夹克",
    "example": "Look at the windbreaker."
  },
  {
    "word": "window",
    "phonetic": "[ˈwɪndəʊ]",
    "root": "window (窗户计算机的窗)",
    "meaning": "窗户计算机的窗",
    "example": "Look at the window."
  },
  {
    "word": "windy",
    "phonetic": "[ˈwɪndɪ]",
    "root": "windy (有风的多风的)",
    "meaning": "有风的多风的",
    "example": "This is very windy."
  },
  {
    "word": "wine",
    "phonetic": "[waɪn]",
    "root": "wine (酒)",
    "meaning": "酒",
    "example": "I can see the wine."
  },
  {
    "word": "wing",
    "phonetic": "[wɪŋ]",
    "root": "wing (机翼翅膀)",
    "meaning": "机翼翅膀",
    "example": "I like the wing."
  },
  {
    "word": "winner",
    "phonetic": "[ˈwɪnə(r)]",
    "root": "winner (获胜者)",
    "meaning": "获胜者",
    "example": "I like the winner."
  },
  {
    "word": "winter",
    "phonetic": "[ˈwɪntə(r)]",
    "root": "winter (冬天冬季)",
    "meaning": "冬天冬季",
    "example": "I can see the winter."
  },
  {
    "word": "wipe",
    "phonetic": "[waɪp]",
    "root": "wipe (擦擦净擦干)",
    "meaning": "擦擦净擦干",
    "example": "Please wipe it."
  },
  {
    "word": "wire",
    "phonetic": "[ˈwaɪə(r)]",
    "root": "wire (电线)",
    "meaning": "电线",
    "example": "I can see the wire."
  },
  {
    "word": "wisdom",
    "phonetic": "[ˈwɪzdəm]",
    "root": "wisdom (智慧)",
    "meaning": "智慧",
    "example": "I can see the wisdom."
  },
  {
    "word": "wise",
    "phonetic": "[waɪz]",
    "root": "wise (聪明 英明的 有见识的)",
    "meaning": "聪明,英明的,有见识的",
    "example": "It is very wise."
  },
  {
    "word": "wish",
    "phonetic": "[wɪʃ]",
    "root": "wish (愿望祝愿 vt. 希望想)",
    "meaning": "愿望祝愿 vt. 希望想要祝愿",
    "example": "I wish you luck."
  },
  {
    "word": "with",
    "phonetic": "[wɪʃ]",
    "root": "with (关于 带有 以 和 用 )",
    "meaning": "关于,带有,以,和,用,有",
    "example": "I play with my friend."
  },
  {
    "word": "withdraw",
    "phonetic": "[wɪðˈdrɔː]",
    "root": "withdraw (撤回撤离)",
    "meaning": "撤回撤离",
    "example": "You can withdraw it."
  },
  {
    "word": "within",
    "phonetic": "[wɪˈðɪn]",
    "root": "within (在……里面)",
    "meaning": "在……里面",
    "example": "Finish it within a week."
  },
  {
    "word": "without",
    "phonetic": "[wɪˈðaʊt]",
    "root": "without (没有)",
    "meaning": "没有",
    "example": "I can't live without you."
  },
  {
    "word": "witness",
    "phonetic": "[ˈwɪtnɪs]",
    "root": "wit(智力 才智 智能) + -ness(名词（性质/状态）)",
    "meaning": "/ n. 目击者见证人",
    "example": "We witness it."
  },
  {
    "word": "wonder",
    "phonetic": "[ˈwʌndə(r)]",
    "root": "wonder (对…疑惑感到惊奇 想知道)",
    "meaning": "对…疑惑感到惊奇,想知道 n. 惊讶,惊叹;奇迹",
    "example": "Please wonder it."
  },
  {
    "word": "wonderful",
    "phonetic": "[ˈwʌndəfʊl]",
    "root": "wonder(惊奇惊讶 （对...）感) + -ful(充满...的)",
    "meaning": "美妙的精彩的了不起的太好了",
    "example": "It looks wonderful."
  },
  {
    "word": "wood",
    "phonetic": "[ˈwʌndəfʊl]",
    "root": "wood (木头 木材 (复)树木 )",
    "meaning": "木头,木材,(复)树木,森林",
    "example": "I can see the wood."
  },
  {
    "word": "wooden",
    "phonetic": "[ˈwʊd(ə)n]",
    "root": "wood(木头木材) + -en(使成为/...的)",
    "meaning": "木制的",
    "example": "It looks wooden."
  },
  {
    "word": "woo",
    "phonetic": "[wʊl]",
    "root": "woo (羊毛羊绒)",
    "meaning": "n. 羊毛羊绒",
    "example": "I like the woo."
  },
  {
    "word": "woollen",
    "phonetic": "['wulin]",
    "root": "woollen (羊毛的羊毛制的)",
    "meaning": "羊毛的羊毛制的",
    "example": "It is very woollen."
  },
  {
    "word": "word",
    "phonetic": "[wɜːd]",
    "root": "word (词单词话)",
    "meaning": "词单词话",
    "example": "This is the word."
  },
  {
    "word": "work",
    "phonetic": "[wɜːk]",
    "root": "work (工作 劳动 事情 vi.)",
    "meaning": "工作,劳动,事情 vi. 工作;(机器器官等)运转,活动",
    "example": "My father works hard."
  },
  {
    "word": "workday",
    "phonetic": "['wə:kdei]",
    "root": "workday (工作日)",
    "meaning": "工作日",
    "example": "I like the workday."
  },
  {
    "word": "worker",
    "phonetic": "[ˈwɜːkə(r)]",
    "root": "work(& n 工作) + -er(人/物/工具)",
    "meaning": "工人工作者",
    "example": "This is the worker."
  },
  {
    "word": "workforce",
    "phonetic": "['wə:kfɔ:s]",
    "root": "workforce (劳动力)",
    "meaning": "劳动力",
    "example": "This is the workforce."
  },
  {
    "word": "workmate",
    "phonetic": "['wə:kfɔ:s]",
    "root": "workmate (同事工友)",
    "meaning": "同事工友",
    "example": "This is the workmate."
  },
  {
    "word": "workplace",
    "phonetic": "[wɜːkpleɪs]",
    "root": "workplace (工作场所车间)",
    "meaning": "工作场所车间",
    "example": "This is the workplace."
  },
  {
    "word": "works",
    "phonetic": "[wɜːks]",
    "root": "works (著作作品)",
    "meaning": "著作作品",
    "example": "This is the works."
  },
  {
    "word": "world",
    "phonetic": "[wɜːld]",
    "root": "world (世界)",
    "meaning": "世界",
    "example": "This is the world."
  },
  {
    "word": "world-famous",
    "phonetic": "[wɜːld- ˈfeɪməs]",
    "root": "world + famous",
    "meaning": "世界闻名的",
    "example": "It looks world-famous."
  },
  {
    "word": "worldwide",
    "phonetic": "[ˈwɜːldwaɪd, -ˈwaɪd]",
    "root": "worldwide (遍及全球的世界范围的)",
    "meaning": "遍及全球的世界范围的",
    "example": "This is very worldwide."
  },
  {
    "word": "worm",
    "phonetic": "[wɜːm]",
    "root": "worm (软体虫 蠕虫(尤指蚯蚓))",
    "meaning": "软体虫,蠕虫(尤指蚯蚓)",
    "example": "I like the worm."
  },
  {
    "word": "worn",
    "phonetic": "[wɜrn /wɜːm]",
    "root": "worn (用坏 用旧的 疲惫的)",
    "meaning": "用坏,用旧的,疲惫的",
    "example": "It is very worn."
  },
  {
    "word": "worried",
    "phonetic": "['wɜrɪd /'wʌ-]",
    "root": "worried (担心的烦恼的)",
    "meaning": "担心的烦恼的",
    "example": "It is very worried."
  },
  {
    "word": "worry",
    "phonetic": "[ˈwʌrɪ]",
    "root": "worry (& v.烦恼 担忧 发怒)",
    "meaning": "& v.烦恼,担忧,发怒,困扰",
    "example": "I can see the worry."
  },
  {
    "word": "worse",
    "phonetic": "[wɜːs]",
    "root": "worse ((bad的比较级)更坏的)",
    "meaning": "(bad的比较级)更坏的",
    "example": "It is very worse."
  },
  {
    "word": "worst",
    "phonetic": "[wɜːst]",
    "root": "worst ((bad的最高级)最坏的)",
    "meaning": "(bad的最高级)最坏的",
    "example": "It is worst."
  },
  {
    "word": "worth",
    "phonetic": "[wɜːθ]",
    "root": "worth (有…的价值 值得…的)",
    "meaning": "有…的价值,值得…的",
    "example": "The book is worth reading."
  },
  {
    "word": "worthless",
    "phonetic": "[ˈwɜːθlɪs]",
    "root": "worth(有…的价值值得) + -less(无...的)",
    "meaning": "没有价值,没有用的",
    "example": "It is worthless."
  },
  {
    "word": "worthwhile",
    "phonetic": "[wɜːθˈwaɪl]",
    "root": "worthwhile (值得做的)",
    "meaning": "值得做的",
    "example": "It is worthwhile."
  },
  {
    "word": "worthy",
    "phonetic": "[wɜːθˈwaɪl]",
    "root": "worthy (值得的)",
    "meaning": "值得的",
    "example": "It is worthy."
  },
  {
    "word": "would",
    "phonetic": "[wəd, wʊd]",
    "root": "would (（will的过去时）将会)",
    "meaning": "v.（will的过去时）将会打算想要过去常常",
    "example": "I would like tea."
  },
  {
    "word": "wound",
    "phonetic": "[wuːnd]",
    "root": "wound (伤 伤害 n.创伤 伤口)",
    "meaning": "伤,伤害 n.创伤,伤口",
    "example": "Please wound it."
  },
  {
    "word": "wounded",
    "phonetic": "[wuːndɪd]",
    "root": "wounded (受伤的)",
    "meaning": "受伤的",
    "example": "It looks wounded."
  },
  {
    "word": "wrestle",
    "phonetic": "[ˈres(ə)l]",
    "root": "wrestle (摔跤)",
    "meaning": "摔跤",
    "example": "I wrestle it."
  },
  {
    "word": "wrinkle",
    "phonetic": "[ˈrɪŋk(ə)l]",
    "root": "wrinkle (皱纹)",
    "meaning": "皱纹",
    "example": "Look at the wrinkle."
  },
  {
    "word": "wrist",
    "phonetic": "[rɪst]",
    "root": "wrist (手腕腕关节)",
    "meaning": "手腕腕关节",
    "example": "I like the wrist."
  },
  {
    "word": "writing",
    "phonetic": "[raɪt]",
    "root": "writing (书写写)",
    "meaning": "书写写",
    "example": "Look at the writing."
  },
  {
    "word": "wrong",
    "phonetic": "[rɔŋ; (US) rɔːŋ]",
    "root": "wrong (错误 不正常 有毛病的)",
    "meaning": "错误,不正常,有毛病的",
    "example": "This is very wrong."
  },
  {
    "word": "x-ray",
    "phonetic": "[eks-reɪ]",
    "root": "x + ray",
    "meaning": "X射线X光",
    "example": "I can see the x-ray."
  },
  {
    "word": "yard",
    "phonetic": "[jɑːd]",
    "root": "yard (码院子场地)",
    "meaning": "码院子场地",
    "example": "This is the yard."
  },
  {
    "word": "yawn",
    "phonetic": "[jɔːn]",
    "root": "yawn (打哈欠)",
    "meaning": "打哈欠",
    "example": "Please yawn it."
  },
  {
    "word": "year",
    "phonetic": "[jɪə(r), jəː(r)]",
    "root": "year (年)",
    "meaning": "年",
    "example": "I can see the year."
  },
  {
    "word": "yell",
    "phonetic": "[jel]",
    "root": "yell (叫喊吼叫)",
    "meaning": "叫喊吼叫",
    "example": "I yell it."
  },
  {
    "word": "yellow",
    "phonetic": "[ˈjeləʊ]",
    "root": "yellow (黄色的)",
    "meaning": "黄色的",
    "example": "It is very yellow."
  },
  {
    "word": "yes",
    "phonetic": "[jes]",
    "root": "yes (是好同意)",
    "meaning": "是好同意",
    "example": "Yes, I agree."
  },
  {
    "word": "yesterday",
    "phonetic": "[ˈjestədeɪ]",
    "root": "yesterday (& ad. 昨天)",
    "meaning": "& ad. 昨天",
    "example": "I saw him yesterday."
  },
  {
    "word": "yet",
    "phonetic": "[jet]",
    "root": "yet (尚还仍然)",
    "meaning": "尚还仍然",
    "example": "I tried, yet I failed."
  },
  {
    "word": "yoghurt",
    "phonetic": "['jɔgət,'jəʊ-]",
    "root": "yoghurt (酸奶)",
    "meaning": "酸奶",
    "example": "Look at the yoghurt."
  },
  {
    "word": "you",
    "phonetic": "[juː, jʊ]",
    "root": "you (你/你们)",
    "meaning": "你你们",
    "example": "You are my friend."
  },
  {
    "word": "young",
    "phonetic": "[jʌŋ]",
    "root": "young (年轻的)",
    "meaning": "年轻的",
    "example": "It is very young."
  },
  {
    "word": "your",
    "phonetic": "[jʌŋ]",
    "root": "your (你的/你们的)",
    "meaning": "你的你们的",
    "example": "Is this your pen?"
  },
  {
    "word": "yours",
    "phonetic": "[jɔːz, jʊəz]",
    "root": "yours (你的你们的)",
    "meaning": "你的你们的",
    "example": "This is yours."
  },
  {
    "word": "yourself",
    "phonetic": "[jɔːˈself; (US) jʊərˈself]",
    "root": "yourself (你自己)",
    "meaning": "你自己",
    "example": "I like the yourself."
  },
  {
    "word": "yourselves",
    "phonetic": "[jɔːˈself; (US) jʊərˈself]",
    "root": "yourselves (你们自己)",
    "meaning": "你们自己",
    "example": "I can see the yourselves."
  },
  {
    "word": "youth",
    "phonetic": "[juːθ]",
    "root": "you(你你们) + -th(名词（性质）)",
    "meaning": "青春青年",
    "example": "I like the youth."
  },
  {
    "word": "yummy",
    "phonetic": "[ˈjʌmɪ]",
    "root": "yummy (很好吃的)",
    "meaning": "很好吃的",
    "example": "This is very yummy."
  },
  {
    "word": "zebra",
    "phonetic": "[ˈzebrə, ˈziːbrə]",
    "root": "zebra (斑马)",
    "meaning": "斑马",
    "example": "The zebra has black and white stripes."
  },
  {
    "word": "zero",
    "phonetic": "[ˈzɪərəʊ]",
    "root": "zero (& num.零 零度 零)",
    "meaning": "& num.零,零度,零点",
    "example": "There are zero apples."
  },
  {
    "word": "zip",
    "phonetic": "[zɪp]",
    "root": "zip (& n.拉开(或扣上)…)",
    "meaning": "& n.拉开(或扣上)……的拉链拉链",
    "example": "We zip it."
  },
  {
    "word": "zipper",
    "phonetic": "[ˈzɪpə(r)]",
    "root": "zipper (拉链)",
    "meaning": "拉链",
    "example": "The zipper is broken."
  },
  {
    "word": "zone",
    "phonetic": "[zuː]",
    "root": "zone (区域范围)",
    "meaning": "区域范围",
    "example": "Look at the zone."
  },
  {
    "word": "zoo",
    "phonetic": "[zuː]",
    "root": "zoo (动物园)",
    "meaning": "动物园",
    "example": "We see animals at the zoo."
  },
  {
    "word": "zoom",
    "phonetic": "[zuːm]",
    "root": "zoom (快速移动迅速前往猛涨)",
    "meaning": "快速移动迅速前往猛涨",
    "example": "Please zoom it."
  }
];
