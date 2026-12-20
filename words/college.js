// college 词库数据
const collegeWords = [
  {
    "word": "abandon",
    "phonetic": "/'bændon/",
    "root": "abandon (丢弃 放弃 抛弃)",
    "meaning": "丢弃；放弃，抛弃",
    "example": "We abandon it."
  },
  {
    "word": "aboard",
    "phonetic": "/ə'bɔ :d/",
    "root": "aboard (在船(车)上 上船)",
    "meaning": "在船(车)上；上船",
    "example": "The book is aboard the table."
  },
  {
    "word": "absolute",
    "phonetic": "/'æbsɔ lu:t/",
    "root": "absolute (绝对的 纯粹的)",
    "meaning": "绝对的；纯粹的",
    "example": "It is absolute."
  },
  {
    "word": "absolutely",
    "phonetic": "/'æbsə lu:tli/",
    "root": "absolute(完全全部绝对的) + -ly(副词（...地）)",
    "meaning": "完全地；绝对地",
    "example": "He did it absolutely."
  },
  {
    "word": "absorb",
    "phonetic": "/ɔb'sɔ :b/",
    "root": "absorb (吸收 使专心)",
    "meaning": "吸收；使专心",
    "example": "We absorb it."
  },
  {
    "word": "abstract",
    "phonetic": "/'æbstrækt/",
    "root": "abstract (摘要)",
    "meaning": "摘要",
    "example": "It looks abstract."
  },
  {
    "word": "abundant",
    "phonetic": "/ə'bAndont/",
    "root": "abundant (丰富的 大量的)",
    "meaning": "丰富的；大量的",
    "example": "This is very abundant."
  },
  {
    "word": "abuse",
    "phonetic": "/ə'bju:z,ə'bju:s/",
    "root": "abuse (滥用 虐待 n.滥用)",
    "meaning": "滥用；虐待 n.滥用",
    "example": "You can abuse it."
  },
  {
    "word": "academic",
    "phonetic": "/ækə'demik/",
    "root": "academic (学院的 学术的)",
    "meaning": "学院的；学术的",
    "example": "It is academic."
  },
  {
    "word": "accelerate",
    "phonetic": "/æk'seləreit/",
    "root": "accelerate ((使)加快 促进)",
    "meaning": "(使)加快；促进",
    "example": "We accelerate it."
  },
  {
    "word": "access",
    "phonetic": "/'ækses/",
    "root": "access (接近 通道 入口)",
    "meaning": "接近；通道，入口",
    "example": "Look at the access."
  },
  {
    "word": "accidental",
    "phonetic": "/æksi'dentl/",
    "root": "accident(事故 灾难) + -al(...的)",
    "meaning": "偶然的；非本质的",
    "example": "It looks accidental."
  },
  {
    "word": "accommodate",
    "phonetic": "/ə'kɔmodeit/",
    "root": "accommodate (容纳 供应 供给)",
    "meaning": "容纳；供应，供给",
    "example": "Please accommodate it."
  },
  {
    "word": "accommodation",
    "phonetic": "/ɔ,kɔmə'deiʃən/",
    "root": "accommodation (招待设备 预定铺位)",
    "meaning": "招待设备；预定铺位",
    "example": "This is the accommodation."
  },
  {
    "word": "accompany",
    "phonetic": "/ə'kAmpəni/",
    "root": "accompany (陪伴 陪同 伴随)",
    "meaning": "陪伴，陪同；伴随",
    "example": "Please accompany it."
  },
  {
    "word": "accomplish",
    "phonetic": "/ə'kɔmplif/",
    "root": "accomplish (达到(目的) 完成)",
    "meaning": "达到(目的);完成",
    "example": "Please accomplish it."
  },
  {
    "word": "accordance",
    "phonetic": "/ɔ'kɔr:dons/",
    "root": "accord(一致(～with) 给予) + -ance(名词（性质/状态）)",
    "meaning": "一致；和谐；授予",
    "example": "I like the accordance."
  },
  {
    "word": "accordingly",
    "phonetic": "/a'kɔr:diŋ li/",
    "root": "accordingly (因此 所以 照着)",
    "meaning": "因此，所以；照着",
    "example": "He ran accordingly."
  },
  {
    "word": "account",
    "phonetic": "/'kaunt/",
    "root": "account (记述 解释 帐目)",
    "meaning": "记述；解释；帐目",
    "example": "I can see the account."
  },
  {
    "word": "accumulate",
    "phonetic": "/ə'kju:mjuleit/",
    "root": "accumulate (积累 vi.堆积)",
    "meaning": "积累 vi.堆积",
    "example": "You can accumulate it."
  },
  {
    "word": "accuracy",
    "phonetic": "/'ækjurosi/",
    "root": "accuracy (准确(性) 准确度)",
    "meaning": "准确(性);准确度",
    "example": "I can see the accuracy."
  },
  {
    "word": "accurate",
    "phonetic": "/'ækjurit/",
    "root": "accurate (准确的 正确无误的)",
    "meaning": "准确的，正确无误的",
    "example": "It is very accurate."
  },
  {
    "word": "accustomed",
    "phonetic": "/ə'kAstɔmd/",
    "root": "accustomed (惯常的 习惯的)",
    "meaning": "惯常的；习惯的",
    "example": "It looks accustomed."
  },
  {
    "word": "acid",
    "phonetic": "/'æsid/",
    "root": "acid (酸 酸的 酸性的)",
    "meaning": "酸；酸的，酸性的",
    "example": "This is very acid."
  },
  {
    "word": "acquaintance",
    "phonetic": "/ə'kweintɔns/",
    "root": "acquaint(使认识 使了解) + -ance(名词（性质/状态）)",
    "meaning": "认识；了解；熟人",
    "example": "I like the acquaintance."
  },
  {
    "word": "acquire",
    "phonetic": "/ə'kwaiə/",
    "root": "acquire (取得 获得 学到)",
    "meaning": "取得；获得；学到",
    "example": "You can acquire it."
  },
  {
    "word": "acre",
    "phonetic": "/'eikə/",
    "root": "acre (英亩(=6.07亩))",
    "meaning": "英亩(=6.07亩)",
    "example": "I can see the acre."
  },
  {
    "word": "adapt",
    "phonetic": "/ɔ'dæpt/",
    "root": "adapt (使适应 改编)",
    "meaning": "使适应；改编",
    "example": "You can adapt it."
  },
  {
    "word": "addition",
    "phonetic": "/ɔ'diʃən/",
    "root": "add(添加增加) + -ition(名词后缀（行为/状态）)",
    "meaning": "加，加法；附加物",
    "example": "Look at the addition."
  },
  {
    "word": "additional",
    "phonetic": "/ə'diʃonl/",
    "root": "addition(增加 （算数用语）加) + -al(...的)",
    "meaning": "附加的，追加的",
    "example": "It is additional."
  },
  {
    "word": "address",
    "phonetic": "/ə'dres/",
    "root": "address (地址 演说 谈吐)",
    "meaning": "地址；演说；谈吐",
    "example": "Look at the address."
  },
  {
    "word": "adequate",
    "phonetic": "/'ædikwit/",
    "root": "adequate (足够的 可以胜任的)",
    "meaning": "足够的；可以胜任的",
    "example": "It is very adequate."
  },
  {
    "word": "adjust",
    "phonetic": "/ə'd3Ast/",
    "root": "adjust (调整 调节 校正)",
    "meaning": "调整，调节；校正",
    "example": "Please adjust it."
  },
  {
    "word": "administration",
    "phonetic": "/odminis'treiʃən/",
    "root": "administration (管理 管理部门 admi)",
    "meaning": "管理；管理部门 admission/od'miʃən/ n.允许进入；承认",
    "example": "This is the administration."
  },
  {
    "word": "admit",
    "phonetic": "/od'mit/",
    "root": "admit (承认 准许 …进入)",
    "meaning": "承认；准许 …进入",
    "example": "We admit it."
  },
  {
    "word": "advance",
    "phonetic": "/od'va:ns/",
    "root": "advance (前进 提高 n.进展)",
    "meaning": "前进；提高 n.进展",
    "example": "You can advance it."
  },
  {
    "word": "advanced",
    "phonetic": "/od'va:nst/",
    "root": "advanced (先进的 高级的)",
    "meaning": "先进的；高级的",
    "example": "It looks advanced."
  },
  {
    "word": "adventure",
    "phonetic": "/ɔd'ventʃə/",
    "root": "adventure (冒险 惊险活动)",
    "meaning": "冒险；惊险活动",
    "example": "Look at the adventure."
  },
  {
    "word": "advisable",
    "phonetic": "/od'vaizobl/",
    "root": "advisable (明智的 可取的)",
    "meaning": "明智的；可取的",
    "example": "I like the advisable."
  },
  {
    "word": "affair",
    "phonetic": "/ɔ'feə/",
    "root": "affair (事情 事件 事务)",
    "meaning": "事情，事件；事务",
    "example": "I can see the affair."
  },
  {
    "word": "affect",
    "phonetic": "/ə'fekt/",
    "root": "affect (影响 感动)",
    "meaning": "影响；感动",
    "example": "We affect it."
  },
  {
    "word": "affection",
    "phonetic": "/ə'fekʃən/",
    "root": "affection (慈爱 爱 爱慕)",
    "meaning": "慈爱，爱；爱慕",
    "example": "I like the affection."
  },
  {
    "word": "afford",
    "phonetic": "/ə'for:d/",
    "root": "afford (担负得起 … 提供)",
    "meaning": "担负得起 … ;提供",
    "example": "I afford it."
  },
  {
    "word": "afterward",
    "phonetic": "/'a:ftowod(z)/",
    "root": "after(在...以后 在...后) + -ward(向...)",
    "meaning": "后来，以后",
    "example": "He did it afterward."
  },
  {
    "word": "age",
    "phonetic": "/eid3/",
    "root": "age (变老)",
    "meaning": "变老",
    "example": "I like the age."
  },
  {
    "word": "aggressive",
    "phonetic": "/ə'gresiv/",
    "root": "aggressive (侵略的 好斗的)",
    "meaning": "侵略的；好斗的",
    "example": "It is very aggressive."
  },
  {
    "word": "aircraft",
    "phonetic": "/'eəokra:ft/",
    "root": "aircraft (飞机 飞行器)",
    "meaning": "飞机，飞行器",
    "example": "This is the aircraft."
  },
  {
    "word": "alarm",
    "phonetic": "/ə'la:m/",
    "root": "alarm (惊恐 忧虑 警报)",
    "meaning": "惊恐，忧虑；警报",
    "example": "I can see the alarm."
  },
  {
    "word": "alcohol",
    "phonetic": "/'ælkəhɔ l/",
    "root": "alcohol (酒精 乙醇)",
    "meaning": "酒精，乙醇",
    "example": "This is the alcohol."
  },
  {
    "word": "alike",
    "phonetic": "/ə'laik/",
    "root": "alike (同样的 相同的)",
    "meaning": "同样的，相同的",
    "example": "The twins look alike."
  },
  {
    "word": "alloy",
    "phonetic": "/'ælɔ i,a'loi/",
    "root": "alloy (合金 (金属的)成色 a)",
    "meaning": "合金；(金属的)成色 alphabet/'ælfobit/ n.字母表，字母系统  alter/'ɔ",
    "example": "I like the alloy."
  },
  {
    "word": "alternative",
    "phonetic": "/ɔ :l'tə :nətiv/",
    "root": "alternative (替换物 取舍 抉择)",
    "meaning": "替换物；取舍，抉择",
    "example": "This is very alternative."
  },
  {
    "word": "altitude",
    "phonetic": "/'æltitju:d/",
    "root": "altitude (高 高度 高处)",
    "meaning": "高，高度；高处",
    "example": "This is the altitude."
  },
  {
    "word": "aluminium",
    "phonetic": "/ælju'minjəm/",
    "root": "aluminium (铝)",
    "meaning": "铝",
    "example": "I can see the aluminium."
  },
  {
    "word": "amaze",
    "phonetic": "/ə'meiz/",
    "root": "amaze (使惊奇 使惊愕)",
    "meaning": "使惊奇，使惊愕",
    "example": "I amaze it."
  },
  {
    "word": "ambulance",
    "phonetic": "/'æmbjulons/",
    "root": "ambulance (救护车 野战医院 amo)",
    "meaning": "救护车；野战医院 amongst/ə'mAŋ st/prep在…之中(=among)",
    "example": "Look at the ambulance."
  },
  {
    "word": "amuse",
    "phonetic": "/ə'mju:z/",
    "root": "amuse (逗 …乐 给…娱乐)",
    "meaning": "逗 …乐；给…娱乐",
    "example": "Please amuse it."
  },
  {
    "word": "analyse",
    "phonetic": "/'ænə laiz/",
    "root": "analyse (分析 分解 解析 ana)",
    "meaning": "分析，分解，解析 analysis/o'næləsis/ n.分析，分解，解析 ancestor/'",
    "example": "Please analyse it."
  },
  {
    "word": "anchor",
    "phonetic": "/'æŋkə/",
    "root": "anchor (锚 vi.抛锚 停泊)",
    "meaning": "锚 vi.抛锚，停泊",
    "example": "I can see the anchor."
  },
  {
    "word": "ancient",
    "phonetic": "/'einʃənt/",
    "root": "ancient (古代的 古老的)",
    "meaning": "古代的，古老的",
    "example": "It is very ancient."
  },
  {
    "word": "ankle",
    "phonetic": "/'æŋkl/",
    "root": "ankle (踝 踝节部)",
    "meaning": "踝，踝节部",
    "example": "I like the ankle."
  },
  {
    "word": "announce",
    "phonetic": "/ə'nauns/",
    "root": "announce (宣布 宣告 发表 ann)",
    "meaning": "宣布，宣告，发表 annoy/ə'noi/ vt.使恼怒；打搅",
    "example": "We announce it."
  },
  {
    "word": "annual",
    "phonetic": "/'ænjuə l/",
    "root": "annual (每年的 n.年报)",
    "meaning": "每年的 n.年报",
    "example": "It is annual."
  },
  {
    "word": "anticipate",
    "phonetic": "/æn'tisipeit/",
    "root": "anticipate (预料 预期 期望 anx)",
    "meaning": "预料，预期，期望 anxiety/æŋg'zaioti/ n.焦虑，忧虑；渴望",
    "example": "You can anticipate it."
  },
  {
    "word": "anxious",
    "phonetic": "/'æŋkʃos/",
    "root": "anxious (忧虑的 渴望的)",
    "meaning": "忧虑的；渴望的",
    "example": "It is anxious."
  },
  {
    "word": "apart",
    "phonetic": "/ə'pa:t/",
    "root": "apart (相隔 分开 除去)",
    "meaning": "相隔；分开；除去",
    "example": "It is very apart."
  },
  {
    "word": "apologize",
    "phonetic": "/ə'polədsaiz/",
    "root": "apologize (道歉 谢罪 认错 app)",
    "meaning": "道歉，谢罪，认错 apparatus/,æpo'reitəs/ n.器械，仪器；器官  appeal",
    "example": "I apologize it."
  },
  {
    "word": "appetite",
    "phonetic": "/'æpitait/",
    "root": "appetite (食欲 胃口 欲望)",
    "meaning": "食欲，胃口；欲望",
    "example": "This is the appetite."
  },
  {
    "word": "appliance",
    "phonetic": "/ə'plaions/",
    "root": "appliance (用具 器具 器械 app)",
    "meaning": "用具，器具，器械  applicable/'æplikobl/ a.能应用的；适当的",
    "example": "I can see the appliance."
  },
  {
    "word": "application",
    "phonetic": "/æpli'keiʃən/",
    "root": "application (请求 申请 施用 app)",
    "meaning": "请求，申请；施用 appɔ int/ɔ'pɔ int/ vt.任命，委任；约定",
    "example": "Look at the application."
  },
  {
    "word": "appreciate",
    "phonetic": "/ə'pri:fieit/",
    "root": "appreciate (欣赏 领会 感谢)",
    "meaning": "欣赏；领会；感谢",
    "example": "I appreciate it."
  },
  {
    "word": "approval",
    "phonetic": "/ə'pru:və l/",
    "root": "approval (赞成 同意 批准)",
    "meaning": "赞成，同意；批准",
    "example": "I like the approval."
  },
  {
    "word": "approve",
    "phonetic": "/ə'pru:v/",
    "root": "approve (赞成 称许 批准)",
    "meaning": "赞成，称许；批准",
    "example": "We approve it."
  },
  {
    "word": "approximate",
    "phonetic": "/ə'prɔksimit/",
    "root": "approximate (近似的 vt.近似 ar)",
    "meaning": "近似的 vt.近似 arbitrary/'a:bitrəri/a.随心所欲的；专断的",
    "example": "It is very approximate."
  },
  {
    "word": "architecture",
    "phonetic": "/'a:kitektʃə/",
    "root": "architect(建筑师设计师) + -ure(名词)",
    "meaning": "建筑学；建筑式样 argue/'a:gju:/ vi.争论，争辩，辩论",
    "example": "I like the architecture."
  },
  {
    "word": "argument",
    "phonetic": "/'a:gju:mont/",
    "root": "argument (争论 辩论 理由 ari)",
    "meaning": "争论，辩论；理由 arise/ɔ'raiz/ vi.出现；由… 引起",
    "example": "I can see the argument."
  },
  {
    "word": "arithmetic",
    "phonetic": "/ə'riθmɔtik/",
    "root": "arithmetic (算术 四则运算 arou)",
    "meaning": "算术，四则运算 arouse/ɔ'rauz/ vt.引起，唤起；唤醒",
    "example": "This is the arithmetic."
  },
  {
    "word": "article",
    "phonetic": "/'a:tikl/",
    "root": "article (条款 物品)",
    "meaning": "条款；物品",
    "example": "This is the article."
  },
  {
    "word": "artificial",
    "phonetic": "/a:ti'fiʃəl/",
    "root": "artificial (人工的 娇揉造作的 ar)",
    "meaning": "人工的；娇揉造作的 artistic/ a:'tistik/ a.艺术的；艺术家的",
    "example": "It looks artificial."
  },
  {
    "word": "ash",
    "phonetic": "/æf/",
    "root": "ash (灰 灰末 骨灰)",
    "meaning": "灰，灰末；骨灰",
    "example": "This is the ash."
  },
  {
    "word": "ashamed",
    "phonetic": "/ɔ'ʃeimd/",
    "root": "ashamed (惭愧(的) 羞耻(的))",
    "meaning": "惭愧(的);羞耻(的)",
    "example": "This is very ashamed."
  },
  {
    "word": "aspect",
    "phonetic": "/'æspekt/",
    "root": "aspect (方面 样子 外表)",
    "meaning": "方面；样子，外表",
    "example": "Look at the aspect."
  },
  {
    "word": "assemble",
    "phonetic": "/ə'sembl/",
    "root": "assemble (集合 召集 装配)",
    "meaning": "集合，召集；装配",
    "example": "You can assemble it."
  },
  {
    "word": "assembly",
    "phonetic": "/ə'sembli/",
    "root": "assembly (集合 集会 装配)",
    "meaning": "集合；集会；装配",
    "example": "This is the assembly."
  },
  {
    "word": "assess",
    "phonetic": "/ə'ses/",
    "root": "assess (对(财产等)估价)",
    "meaning": "对(财产等)估价",
    "example": "I assess it."
  },
  {
    "word": "assign",
    "phonetic": "/'sain/",
    "root": "assign (指派 分配 指定)",
    "meaning": "指派；分配；指定",
    "example": "Please assign it."
  },
  {
    "word": "assist",
    "phonetic": "/a'sist/",
    "root": "assist (援助 帮助 搀扶)",
    "meaning": "援助，帮助；搀扶",
    "example": "We assist it."
  },
  {
    "word": "assistance",
    "phonetic": "/ə'sistəns/",
    "root": "assist(帮助协助) + -ance(名词（性质/状态）)",
    "meaning": "协助，援助",
    "example": "Look at the assistance."
  },
  {
    "word": "associate",
    "phonetic": "/ə'səufieit/",
    "root": "associate (交往 n.伙伴 同事)",
    "meaning": "交往 n.伙伴，同事",
    "example": "You can associate it."
  },
  {
    "word": "association",
    "phonetic": "/ɔ sɔusi'eiʃon/",
    "root": "association (协会 团体 联合)",
    "meaning": "协会，团体；联合",
    "example": "I can see the association."
  },
  {
    "word": "assume",
    "phonetic": "/ə'sju:m/",
    "root": "assume (假定 承担 呈现)",
    "meaning": "假定；承担；呈现",
    "example": "I assume it."
  },
  {
    "word": "assure",
    "phonetic": "/ə'fuə/",
    "root": "assure (使确信 向…保证)",
    "meaning": "使确信；向…保证",
    "example": "Please assure it."
  },
  {
    "word": "astonish",
    "phonetic": "/əs'tɔnif/",
    "root": "astonish (使惊讶 使吃惊)",
    "meaning": "使惊讶，使吃惊",
    "example": "We astonish it."
  },
  {
    "word": "astronaut",
    "phonetic": "/'æstʃɔunɔ :t/",
    "root": "astronaut (宇宙航行员 宇航员)",
    "meaning": "宇宙航行员，宇航员",
    "example": "I can see the astronaut."
  },
  {
    "word": "atom",
    "phonetic": "/'ætəm/",
    "root": "atom (原子 微粒 微量)",
    "meaning": "原子；微粒；微量",
    "example": "I can see the atom."
  },
  {
    "word": "atomic",
    "phonetic": "/ə'tɔmik/",
    "root": "atom(原子微粒) + -ic(...的)",
    "meaning": "原子的；原子能的",
    "example": "It is atomic."
  },
  {
    "word": "attach",
    "phonetic": "/ə'tætʃ/",
    "root": "attach (缚 系 贴 附加)",
    "meaning": "缚，系，贴；附加",
    "example": "We attach it."
  },
  {
    "word": "attain",
    "phonetic": "/'tein/",
    "root": "attain (达到 获得 完成)",
    "meaning": "达到，获得，完成",
    "example": "We attain it."
  },
  {
    "word": "attempt",
    "phonetic": "/ə'tempt/",
    "root": "attempt (尝试 试图 n.企图)",
    "meaning": "尝试，试图 n.企图",
    "example": "We attempt it."
  },
  {
    "word": "attend",
    "phonetic": "/ɔ'tend/",
    "root": "attend (出席 照顾 护理)",
    "meaning": "出席；照顾，护理",
    "example": "You can attend it."
  },
  {
    "word": "attribute",
    "phonetic": "/'ætribju:t/",
    "root": "attribute (把 …归因于 n.属性)",
    "meaning": "把 …归因于 n.属性",
    "example": "I attribute it."
  },
  {
    "word": "audience",
    "phonetic": "/'ɔ :djons/",
    "root": "词根 aud(听)",
    "meaning": "听众，观众，读者",
    "example": "Look at the audience."
  },
  {
    "word": "authority",
    "phonetic": "/ɔ :'θɔriti/",
    "root": "author(作者作家) + -ity(名词（性质/状态）)",
    "meaning": "当局，官方；权力",
    "example": "I like the authority."
  },
  {
    "word": "automatic",
    "phonetic": "/ɔ :to'metik/",
    "root": "automatic (自动的 机械的)",
    "meaning": "自动的；机械的",
    "example": "It is automatic."
  },
  {
    "word": "automobile",
    "phonetic": "/'ɔ :təmobi:l/",
    "root": "auto-(自动/自身) + mobile(可移动的)",
    "meaning": "汽车，机动车",
    "example": "I can see the automobile."
  },
  {
    "word": "auxiliary",
    "phonetic": "/ɔ :g'ziljpri/",
    "root": "auxiliary (辅助的 附属的)",
    "meaning": "辅助的；附属的",
    "example": "It looks auxiliary."
  },
  {
    "word": "available",
    "phonetic": "/ɔ'veilobl/",
    "root": "avail(有益于 n.效用) + -able(可...的)",
    "meaning": "可利用的；通用的",
    "example": "This is very available."
  },
  {
    "word": "avenue",
    "phonetic": "/'ævinju:/",
    "root": "avenue (林荫道 道路 大街)",
    "meaning": "林荫道，道路；大街",
    "example": "This is the avenue."
  },
  {
    "word": "await",
    "phonetic": "/ɔ'weit/",
    "root": "await (等候 期待)",
    "meaning": "等候，期待",
    "example": "You can await it."
  },
  {
    "word": "awake",
    "phonetic": "/ə'weik/",
    "root": "awake (醒着的 vt.唤醒)",
    "meaning": "醒着的 vt.唤醒",
    "example": "I am still awake."
  },
  {
    "word": "award",
    "phonetic": "/'wɔ :d/",
    "root": "award (奖 奖品 判定)",
    "meaning": "奖，奖品；判定",
    "example": "I can see the award."
  },
  {
    "word": "aware",
    "phonetic": "/ɔ'weə/",
    "root": "aware (知道的 意识到的)",
    "meaning": "知道的，意识到的",
    "example": "I am aware of the risk."
  },
  {
    "word": "awful",
    "phonetic": "/'ɔ :ful/",
    "root": "awful (令人不愉快的)",
    "meaning": "令人不愉快的",
    "example": "It is awful."
  },
  {
    "word": "awkward",
    "phonetic": "/'ɔ :kwəd/",
    "root": "awkward (笨拙的 尴尬的)",
    "meaning": "笨拙的；尴尬的",
    "example": "This is very awkward."
  },
  {
    "word": "ax",
    "phonetic": "/æks/",
    "root": "ax (斧子)",
    "meaning": "斧子",
    "example": "I like the ax."
  },
  {
    "word": "baby",
    "phonetic": "/'beibi/",
    "root": "baby (婴儿 孩子气的人)",
    "meaning": "婴儿；孩子气的人",
    "example": "This is the baby."
  },
  {
    "word": "back",
    "phonetic": "/bæk/",
    "root": "back (在后 回原处 回)",
    "meaning": "在后；回原处；回",
    "example": "He ran back."
  },
  {
    "word": "background",
    "phonetic": "/'bækgraund/",
    "root": "background (背景 后景 经历)",
    "meaning": "背景，后景，经历",
    "example": "This is the background."
  },
  {
    "word": "backward",
    "phonetic": "/'bækwod/",
    "root": "back(回(原处) 向后) + -ward(向...)",
    "meaning": "向后的；倒的 ad.倒",
    "example": "It is backward."
  },
  {
    "word": "bacteria",
    "phonetic": "/bæk'tioriə/",
    "root": "bacteria (细菌)",
    "meaning": "细菌",
    "example": "I can see the bacteria."
  },
  {
    "word": "bad",
    "phonetic": "/bæd/",
    "root": "bad (坏的 恶的 严重的)",
    "meaning": "坏的，恶的；严重的",
    "example": "This is very bad."
  },
  {
    "word": "badly",
    "phonetic": "/'bædli/",
    "root": "bad(坏的) + -ly(副词（...地）)",
    "meaning": "坏，差；严重地",
    "example": "They worked badly."
  },
  {
    "word": "bag",
    "phonetic": "/bæg/",
    "root": "bag (袋 包 钱包 背包)",
    "meaning": "袋，包，钱包，背包",
    "example": "Look at the bag."
  },
  {
    "word": "baggage",
    "phonetic": "/'bægid3/",
    "root": "baggage (行李)",
    "meaning": "行李",
    "example": "Look at the baggage."
  },
  {
    "word": "bake",
    "phonetic": "/beik/",
    "root": "bake (烤 烘 焙 烧硬)",
    "meaning": "烤，烘，焙；烧硬",
    "example": "We bake it."
  },
  {
    "word": "balance",
    "phonetic": "/'bælons/",
    "root": "balance (使平衡 称 n.天平)",
    "meaning": "使平衡；称 n.天平",
    "example": "Look at the balance."
  },
  {
    "word": "ball",
    "phonetic": "/bɔ :l/",
    "root": "ball (球 球状物 舞会)",
    "meaning": "球，球状物；舞会",
    "example": "I like the ball."
  },
  {
    "word": "balloon",
    "phonetic": "/bə'lu:n/",
    "root": "balloon (气球 玩具气球)",
    "meaning": "气球，玩具气球",
    "example": "I like the balloon."
  },
  {
    "word": "banana",
    "phonetic": "/bə'na:nə/",
    "root": "banana (香蕉 芭蕉属植物)",
    "meaning": "香蕉；芭蕉属植物",
    "example": "I can see the banana."
  },
  {
    "word": "band",
    "phonetic": "/bænd/",
    "root": "band (乐队 带 波段)",
    "meaning": "乐队；带；波段",
    "example": "I can see the band."
  },
  {
    "word": "bang",
    "phonetic": "/bæp/",
    "root": "bang (巨响 枪声 猛击)",
    "meaning": "巨响，枪声；猛击",
    "example": "Look at the bang."
  },
  {
    "word": "bank",
    "phonetic": "/bæŋk/",
    "root": "bank (银行 库 岩 堤)",
    "meaning": "银行；库；岩，堤",
    "example": "Look at the bank."
  },
  {
    "word": "bar",
    "phonetic": "/ba:/",
    "root": "bar (酒吧间 条 杆 栅)",
    "meaning": "酒吧间；条，杆；栅",
    "example": "I like the bar."
  },
  {
    "word": "barber",
    "phonetic": "/'ba:bə/",
    "root": "barber (理发师)",
    "meaning": "理发师",
    "example": "Look at the barber."
  },
  {
    "word": "bare",
    "phonetic": "/beə/",
    "root": "bare (赤裸的 仅仅的)",
    "meaning": "赤裸的；仅仅的",
    "example": "It looks bare."
  },
  {
    "word": "bargain",
    "phonetic": "/'ba:gin/",
    "root": "bargain (交易 vi.议价 成交)",
    "meaning": "交易 vi.议价；成交",
    "example": "This is the bargain."
  },
  {
    "word": "barrel",
    "phonetic": "/'bærə l/",
    "root": "barrel (桶 圆筒 枪管)",
    "meaning": "桶；圆筒；枪管",
    "example": "This is the barrel."
  },
  {
    "word": "barrier",
    "phonetic": "/'bæriə/",
    "root": "barrier (栅栏 屏障 障碍)",
    "meaning": "栅栏，屏障；障碍",
    "example": "I like the barrier."
  },
  {
    "word": "base",
    "phonetic": "/beis/",
    "root": "base (基础 底层 基地)",
    "meaning": "基础，底层；基地",
    "example": "I can see the base."
  },
  {
    "word": "basic",
    "phonetic": "/'beisik/",
    "root": "basic (基本的 基础的)",
    "meaning": "基本的，基础的",
    "example": "It looks basic."
  },
  {
    "word": "basically",
    "phonetic": "/'beisikɔ li/",
    "root": "basically (基本上)",
    "meaning": "基本上",
    "example": "They worked basically."
  },
  {
    "word": "basin",
    "phonetic": "/'beisn/",
    "root": "basin (盆 洗脸盆 盆地)",
    "meaning": "盆，洗脸盆；盆地",
    "example": "I can see the basin."
  },
  {
    "word": "basis",
    "phonetic": "/'beisis/",
    "root": "basis (基础 根据)",
    "meaning": "基础，根据",
    "example": "This is the basis."
  },
  {
    "word": "basket",
    "phonetic": "/'ba:skit/",
    "root": "basket (篮 篓 筐)",
    "meaning": "篮，篓，筐",
    "example": "This is the basket."
  },
  {
    "word": "basketball",
    "phonetic": "/'ba:skitbɔ :l/",
    "root": "basketball (篮球 篮球运动)",
    "meaning": "篮球；篮球运动",
    "example": "I can see the basketball."
  },
  {
    "word": "bath",
    "phonetic": "/ba:θ/",
    "root": "bath (浴 洗澡 浴缸)",
    "meaning": "浴，洗澡；浴缸",
    "example": "I like the bath."
  },
  {
    "word": "bathe",
    "phonetic": "/beið/",
    "root": "bathe (给 …洗澡 弄湿)",
    "meaning": "给 …洗澡；弄湿",
    "example": "You can bathe it."
  },
  {
    "word": "bathroom",
    "phonetic": "/'ba:θrum/",
    "root": "bathroom (浴室 盥洗室)",
    "meaning": "浴室；盥洗室",
    "example": "This is the bathroom."
  },
  {
    "word": "battery",
    "phonetic": "/'bætəri/",
    "root": "battery (电池 一套 一组)",
    "meaning": "电池； 一套， 一组",
    "example": "I can see the battery."
  },
  {
    "word": "battle",
    "phonetic": "/'bætl/",
    "root": "battle (战役 斗争 vi.作战)",
    "meaning": "战役；斗争 vi.作战",
    "example": "Look at the battle."
  },
  {
    "word": "bay",
    "phonetic": "/bei/",
    "root": "bay (湾 山脉中的凹处)",
    "meaning": "湾；山脉中的凹处",
    "example": "This is the bay."
  },
  {
    "word": "be",
    "phonetic": "/bi:/",
    "root": "be (&vi.是 在 做)",
    "meaning": "v.&vi.是，在，做",
    "example": "Please be quiet."
  },
  {
    "word": "beach",
    "phonetic": "/bi:tʃ/",
    "root": "beach (海滩 湖滩 河滩)",
    "meaning": "海滩，湖滩，河滩",
    "example": "I like the beach."
  },
  {
    "word": "beam",
    "phonetic": "/bi:m/",
    "root": "beam (梁 横梁 束 柱)",
    "meaning": "梁；横梁；束，柱",
    "example": "I like the beam."
  },
  {
    "word": "bean",
    "phonetic": "/bi:n/",
    "root": "bean (豆 蚕豆)",
    "meaning": "豆，蚕豆",
    "example": "Look at the bean."
  },
  {
    "word": "bear",
    "phonetic": "/beə/",
    "root": "bear (熊 粗鲁的人)",
    "meaning": "熊；粗鲁的人",
    "example": "I bear it."
  },
  {
    "word": "beard",
    "phonetic": "/biod/",
    "root": "beard (胡须 络腮胡子)",
    "meaning": "胡须，络腮胡子",
    "example": "Look at the beard."
  },
  {
    "word": "beast",
    "phonetic": "/bi:st/",
    "root": "beast (兽 野兽 牲畜)",
    "meaning": "兽，野兽；牲畜",
    "example": "I like the beast."
  },
  {
    "word": "beat",
    "phonetic": "/bi:t/",
    "root": "beat (&vi.打 敲 打败)",
    "meaning": "&vi.打，敲；打败",
    "example": "You can beat it."
  },
  {
    "word": "beautiful",
    "phonetic": "/'bju:tiful/",
    "root": "beautiful (美的 美丽的)",
    "meaning": "美的，美丽的",
    "example": "This is very beautiful."
  },
  {
    "word": "beauty",
    "phonetic": "/‘bju:ti/",
    "root": "beauty (美 美丽 美人)",
    "meaning": "美，美丽；美人",
    "example": "Look at the beauty."
  },
  {
    "word": "because",
    "phonetic": "/bi'kɔz/",
    "root": "because (由于 因为)",
    "meaning": "由于，因为",
    "example": "I stayed home because it rained."
  },
  {
    "word": "become",
    "phonetic": "/bi'kAm/",
    "root": "become (变成 成为 变得)",
    "meaning": "变成；成为，变得",
    "example": "She became a teacher."
  },
  {
    "word": "bed",
    "phonetic": "/bed/",
    "root": "bed (床 床位 圃 河床)",
    "meaning": "床，床位；圃；河床",
    "example": "I can see the bed."
  },
  {
    "word": "bee",
    "phonetic": "/bi:/",
    "root": "bee (蜂 密蜂 忙碌的人)",
    "meaning": "蜂，密蜂；忙碌的人",
    "example": "This is the bee."
  },
  {
    "word": "beef",
    "phonetic": "/bi:f/",
    "root": "beef (牛肉 菜牛)",
    "meaning": "牛肉；菜牛",
    "example": "Look at the beef."
  },
  {
    "word": "beer",
    "phonetic": "/biə/",
    "root": "beer (啤酒)",
    "meaning": "啤酒",
    "example": "Look at the beer."
  },
  {
    "word": "before",
    "phonetic": "/bi'fɔ :/",
    "root": "before (在 … 以前 向…)",
    "meaning": "在 … 以前；向…",
    "example": "Wash your hands before dinner."
  },
  {
    "word": "beg",
    "phonetic": "/beg/",
    "root": "beg (&vi.乞求 请求)",
    "meaning": "&vi.乞求；请求",
    "example": "I beg it."
  },
  {
    "word": "begin",
    "phonetic": "/bi'gin/",
    "root": "begin (开始 vt.开始)",
    "meaning": "开始 vt.开始",
    "example": "The show begins at eight."
  },
  {
    "word": "beginning",
    "phonetic": "/bi'giniŋ/",
    "root": "beginning (开始 开端 起源)",
    "meaning": "开始，开端；起源",
    "example": "I can see the beginning."
  },
  {
    "word": "behalf",
    "phonetic": "/bi'ha:f/",
    "root": "behalf (利益 维护 支持)",
    "meaning": "利益，维护，支持",
    "example": "This is the behalf."
  },
  {
    "word": "behave",
    "phonetic": "/bi'heiv/",
    "root": "behave (表现 举止 运转)",
    "meaning": "表现，举止；运转",
    "example": "Please behave it."
  },
  {
    "word": "behavior",
    "phonetic": "/bi'heivjə/",
    "root": "behavior (行为 举止 态度)",
    "meaning": "行为，举止，态度",
    "example": "This is the behavior."
  },
  {
    "word": "behind",
    "phonetic": "/bi'haind/",
    "root": "behind (在 …后面)",
    "meaning": "在 …后面",
    "example": "The dog is behind the door."
  },
  {
    "word": "being",
    "phonetic": "/'bi:in/",
    "root": "being (存在 生物 生命)",
    "meaning": "存在；生物；生命",
    "example": "She is being kind."
  },
  {
    "word": "belief",
    "phonetic": "/bi'li:f/",
    "root": "belief (信任 相信 信念)",
    "meaning": "信任，相信；信念",
    "example": "I can see the belief."
  },
  {
    "word": "believe",
    "phonetic": "/bi'li:v/",
    "root": "believe (相信 认为)",
    "meaning": "相信；认为",
    "example": "I believe you."
  },
  {
    "word": "bell",
    "phonetic": "/bel/",
    "root": "bell (钟 铃 门铃 钟声)",
    "meaning": "钟，铃，门铃；钟声",
    "example": "I like the bell."
  },
  {
    "word": "belong",
    "phonetic": "/bi'lon/",
    "root": "belong (属于 附属)",
    "meaning": "属于，附属",
    "example": "This book belongs to me."
  },
  {
    "word": "below",
    "phonetic": "/bi'ləu/",
    "root": "below (在.下面(以下))",
    "meaning": "在.下面(以下)",
    "example": "The fish swims below the surface."
  },
  {
    "word": "belt",
    "phonetic": "/belt/",
    "root": "belt (带 腰带 皮带 区)",
    "meaning": "带，腰带；皮带；区",
    "example": "I like the belt."
  },
  {
    "word": "bench",
    "phonetic": "/bentʃ/",
    "root": "bench (长凳 条凳 工作台)",
    "meaning": "长凳，条凳；工作台",
    "example": "Look at the bench."
  },
  {
    "word": "bend",
    "phonetic": "/bend/",
    "root": "bend (使弯曲 vi.弯曲)",
    "meaning": "使弯曲 vi.弯曲",
    "example": "We bend it."
  },
  {
    "word": "beneath",
    "phonetic": "/bi'ni:0/",
    "root": "词根 bene(好)",
    "meaning": "在 …下方",
    "example": "The book is beneath the table."
  },
  {
    "word": "beneficial",
    "phonetic": "/beni'fiʃɔ l/",
    "root": "词根 bene(好)",
    "meaning": "有利的，有益的",
    "example": "It looks beneficial."
  },
  {
    "word": "benefit",
    "phonetic": "/'benifit/",
    "root": "词根 bene(好)",
    "meaning": "利益；恩惠；津贴",
    "example": "I like the benefit."
  },
  {
    "word": "beside",
    "phonetic": "/bi'said/",
    "root": "beside (在 …旁边)",
    "meaning": "在 …旁边",
    "example": "She sat beside me."
  },
  {
    "word": "besides",
    "phonetic": "/bi'saidz/",
    "root": "besides (而且prep.除 …之外)",
    "meaning": "而且prep.除 …之外",
    "example": "The book is besides the table."
  },
  {
    "word": "best",
    "phonetic": "/best/",
    "root": "best (最好的 最大的)",
    "meaning": "最好的；最大的",
    "example": "It is very best."
  },
  {
    "word": "bet",
    "phonetic": "/bet/",
    "root": "bet (&vi.&n.打赌)",
    "meaning": "&vi.&n.打赌",
    "example": "We bet it."
  },
  {
    "word": "better",
    "phonetic": "/'betɔ/",
    "root": "better (较好的 ad.更好地)",
    "meaning": "较好的 ad.更好地",
    "example": "It is very better."
  },
  {
    "word": "between",
    "phonetic": "/bi'twi:n/",
    "root": "between (在 … 中间)",
    "meaning": "在 … 中间",
    "example": "The ball is between the boxes."
  },
  {
    "word": "beyond",
    "phonetic": "/bi'jpnd/",
    "root": "beyond (在 … 的那边)",
    "meaning": "在 … 的那边",
    "example": "The village is beyond the hill."
  },
  {
    "word": "bible",
    "phonetic": "/‘baibl/",
    "root": "bible (基督教《圣经》)",
    "meaning": "基督教《圣经》",
    "example": "Look at the bible."
  },
  {
    "word": "bicycle",
    "phonetic": "/'baisikl/",
    "root": "bi-(二/双) + cycle(骑自行车)",
    "meaning": "自行车，脚踏车",
    "example": "I like the bicycle."
  },
  {
    "word": "big",
    "phonetic": "/big/",
    "root": "big (大的 巨大的)",
    "meaning": "大的，巨大的",
    "example": "It is very big."
  },
  {
    "word": "bike",
    "phonetic": "/baik/",
    "root": "bike (自行车 vi.骑自行车)",
    "meaning": "自行车 vi.骑自行车",
    "example": "I can see the bike."
  },
  {
    "word": "bill",
    "phonetic": "/bil/",
    "root": "bill (账单 招贴 票据)",
    "meaning": "账单；招贴；票据",
    "example": "I like the bill."
  },
  {
    "word": "billion",
    "phonetic": "/'biljɔn/",
    "root": "billion (万亿(英))",
    "meaning": "万亿(英)",
    "example": "A billion people live on Earth."
  },
  {
    "word": "bind",
    "phonetic": "/baind/",
    "root": "bind (捆绑 包扎 装钉)",
    "meaning": "捆绑；包扎；装钉",
    "example": "We bind it."
  },
  {
    "word": "biology",
    "phonetic": "/bai'ɔ lədsi/",
    "root": "词根 bio(生命)",
    "meaning": "生物学；生态学",
    "example": "I can see the biology."
  },
  {
    "word": "bird",
    "phonetic": "/bɔ :d/",
    "root": "bird (鸟 禽)",
    "meaning": "鸟，禽",
    "example": "I can see the bird."
  },
  {
    "word": "birth",
    "phonetic": "/bə :θ/",
    "root": "birth (分娩 出生 出身)",
    "meaning": "分娩，出生；出身",
    "example": "I like the birth."
  },
  {
    "word": "birthday",
    "phonetic": "/'bə :θdi/",
    "root": "birthday (生日 诞生的日期)",
    "meaning": "生日，诞生的日期",
    "example": "I can see the birthday."
  },
  {
    "word": "biscuit",
    "phonetic": "/'biskit/",
    "root": "biscuit ((英)饼干 (美)软饼)",
    "meaning": "(英)饼干；(美)软饼",
    "example": "I can see the biscuit."
  },
  {
    "word": "bit",
    "phonetic": "/bit/",
    "root": "bit (一点 一些 小片)",
    "meaning": "一点， 一些，小片",
    "example": "I can see the bit."
  },
  {
    "word": "bite",
    "phonetic": "/bait/",
    "root": "bite (咬 叮 螫 剌穿)",
    "meaning": "咬，叮，螫；剌穿",
    "example": "I bite it."
  },
  {
    "word": "bitter",
    "phonetic": "/'bitə/",
    "root": "bitter (痛苦的 严寒的)",
    "meaning": "痛苦的；严寒的",
    "example": "It is very bitter."
  },
  {
    "word": "black",
    "phonetic": "/blæk/",
    "root": "black (黑色的 黑暗的)",
    "meaning": "黑色的；黑暗的",
    "example": "It is black."
  },
  {
    "word": "blackboard",
    "phonetic": "/'blækbɔ :d/",
    "root": "black(黑) + board(板)",
    "meaning": "黑板",
    "example": "Write it on the blackboard."
  },
  {
    "word": "blade",
    "phonetic": "/bleid/",
    "root": "blade (刀刃 刀片 叶片)",
    "meaning": "刀刃，刀片；叶片",
    "example": "Look at the blade."
  },
  {
    "word": "blame",
    "phonetic": "/bleim/",
    "root": "blame (责备 把…归咎于)",
    "meaning": "责备，把…归咎于",
    "example": "I like the blame."
  },
  {
    "word": "blank",
    "phonetic": "/blæŋk/",
    "root": "blank (空白的 n.空白)",
    "meaning": "空白的 n.空白",
    "example": "Look at the blank."
  },
  {
    "word": "blanket",
    "phonetic": "/'blæŋkit/",
    "root": "blanket (毛毯 毯子 羊毛毯)",
    "meaning": "毛毯，毯子，羊毛毯",
    "example": "I like the blanket."
  },
  {
    "word": "blast",
    "phonetic": "/bla:st/",
    "root": "blast (爆炸 冲击波 vt.炸)",
    "meaning": "爆炸，冲击波 vt.炸",
    "example": "Look at the blast."
  },
  {
    "word": "bleed",
    "phonetic": "/bli:d/",
    "root": "bleed (出血 流血 泌脂)",
    "meaning": "出血，流血；泌脂",
    "example": "You can bleed it."
  },
  {
    "word": "blend",
    "phonetic": "/blend/",
    "root": "blend (&vi.&n.混和)",
    "meaning": "&vi.&n.混和",
    "example": "We blend it."
  },
  {
    "word": "blind",
    "phonetic": "/blaind/",
    "root": "blind (瞎的 盲目的)",
    "meaning": "瞎的；盲目的",
    "example": "This is very blind."
  },
  {
    "word": "block",
    "phonetic": "/blok/",
    "root": "block (街区 vt.堵塞 拦阻)",
    "meaning": "街区 vt.堵塞，拦阻",
    "example": "I can see the block."
  },
  {
    "word": "blood",
    "phonetic": "/blAd/",
    "root": "blood (血 血液 血统)",
    "meaning": "血，血液；血统",
    "example": "This is the blood."
  },
  {
    "word": "bloom",
    "phonetic": "/blu:m/",
    "root": "bloom (花 开花 开花期)",
    "meaning": "花；开花，开花期",
    "example": "I like the bloom."
  },
  {
    "word": "blow",
    "phonetic": "/blou/",
    "root": "blow (吹 吹动 吹响)",
    "meaning": "吹，吹动；吹响",
    "example": "This is the blow."
  },
  {
    "word": "blue",
    "phonetic": "/blu:/",
    "root": "blue (蓝色的 n.蓝色)",
    "meaning": "蓝色的 n.蓝色",
    "example": "It looks blue."
  },
  {
    "word": "board",
    "phonetic": "/bɔ :d/",
    "root": "board (板 vt.上(船、车等))",
    "meaning": "板 vt.上(船、车等)",
    "example": "This is the board."
  },
  {
    "word": "boast",
    "phonetic": "/bɔust/",
    "root": "boast (自夸 vt.吹嘘)",
    "meaning": "自夸 vt.吹嘘",
    "example": "We boast it."
  },
  {
    "word": "boat",
    "phonetic": "/bout/",
    "root": "boat (小船 艇 渔船)",
    "meaning": "小船，艇；渔船",
    "example": "Look at the boat."
  },
  {
    "word": "body",
    "phonetic": "/'bɔdi/",
    "root": "body (身体 主体 尸体)",
    "meaning": "身体；主体；尸体",
    "example": "This is the body."
  },
  {
    "word": "bold",
    "phonetic": "/bəuld/",
    "root": "bold (大胆的 冒失的)",
    "meaning": "大胆的；冒失的",
    "example": "This is very bold."
  },
  {
    "word": "bolt",
    "phonetic": "/boult/",
    "root": "bolt (螺栓 插销 vt.闩门)",
    "meaning": "螺栓；插销 vt.闩门",
    "example": "I can see the bolt."
  },
  {
    "word": "bomb",
    "phonetic": "/bɔm/",
    "root": "bomb (炸弹 vt.轰炸)",
    "meaning": "炸弹 vt.轰炸",
    "example": "This is the bomb."
  },
  {
    "word": "bond",
    "phonetic": "/bɔnd/",
    "root": "bond (联结 联系 公债)",
    "meaning": "联结，联系；公债",
    "example": "I like the bond."
  },
  {
    "word": "bone",
    "phonetic": "/bɔun/",
    "root": "bone (骨 骨骼)",
    "meaning": "骨，骨骼",
    "example": "Look at the bone."
  },
  {
    "word": "book",
    "phonetic": "/buk/",
    "root": "book (书 书籍 vt.预定)",
    "meaning": "书，书籍 vt.预定",
    "example": "I can see the book."
  },
  {
    "word": "boot",
    "phonetic": "/bu:t/",
    "root": "boot (靴子 长统靴)",
    "meaning": "靴子，长统靴",
    "example": "This is the boot."
  },
  {
    "word": "border",
    "phonetic": "/'bɔ :də/",
    "root": "border (边 边缘 边界)",
    "meaning": "边，边缘；边界",
    "example": "Look at the border."
  },
  {
    "word": "bore",
    "phonetic": "/bɔ :/",
    "root": "bore (使厌烦 钻 挖)",
    "meaning": "使厌烦；钻，挖",
    "example": "I bore it."
  },
  {
    "word": "born",
    "phonetic": "/bɔ :n/",
    "root": "born (天生的 出生的)",
    "meaning": "天生的；出生的",
    "example": "This is very born."
  },
  {
    "word": "borrow",
    "phonetic": "/'bɔrəu/",
    "root": "borrow (借 借用 借人)",
    "meaning": "借，借用，借人",
    "example": "We borrow it."
  },
  {
    "word": "boss",
    "phonetic": "/bɔ s/",
    "root": "boss (老板 上司 vt.指挥)",
    "meaning": "老板，上司 vt.指挥",
    "example": "I can see the boss."
  },
  {
    "word": "both",
    "phonetic": "/bəuθ/",
    "root": "both (两者(都))",
    "meaning": "两者(都)",
    "example": "This is very both."
  },
  {
    "word": "bother",
    "phonetic": "/‘bɔðə/",
    "root": "both(& pron 两个(人.) + -er(人/物/工具)",
    "meaning": "烦扰，迷惑 n.麻烦",
    "example": "You can bother it."
  },
  {
    "word": "bottle",
    "phonetic": "/'bɔtl/",
    "root": "bottle (瓶 酒瓶 一瓶)",
    "meaning": "瓶，酒瓶； 一瓶",
    "example": "This is the bottle."
  },
  {
    "word": "bottom",
    "phonetic": "/'bɔtəm/",
    "root": "bottom (底 底部 根基)",
    "meaning": "底，底部，根基",
    "example": "I like the bottom."
  },
  {
    "word": "bounce",
    "phonetic": "/bauns/",
    "root": "bounce (反跳 弹起 跳起)",
    "meaning": "反跳，弹起；跳起",
    "example": "I bounce it."
  },
  {
    "word": "bound",
    "phonetic": "/baund/",
    "root": "bound (一定的 有义务的)",
    "meaning": "一定的；有义务的",
    "example": "It looks bound."
  },
  {
    "word": "boundary",
    "phonetic": "/'baundɔri/",
    "root": "bound(被束缚的被绑的有义务的 ) + -ary(...的/场所)",
    "meaning": "分界线，办界",
    "example": "This is the boundary."
  },
  {
    "word": "bow",
    "phonetic": "/bau/",
    "root": "bow (弓 蝴蝶结 鞠躬)",
    "meaning": "弓；蝴蝶结；鞠躬",
    "example": "You can bow it."
  },
  {
    "word": "bowl",
    "phonetic": "/boul/",
    "root": "bowl (碗 钵 碗状物)",
    "meaning": "碗，钵；碗状物",
    "example": "This is the bowl."
  },
  {
    "word": "box",
    "phonetic": "/bɔks/",
    "root": "box (箱 盒 包箱)",
    "meaning": "箱，盒；包箱",
    "example": "I like the box."
  },
  {
    "word": "boy",
    "phonetic": "/bɔ i/",
    "root": "boy (男孩 少年 家伙)",
    "meaning": "男孩，少年；家伙",
    "example": "Look at the boy."
  },
  {
    "word": "brain",
    "phonetic": "/brein/",
    "root": "brain (脑 脑髓 脑力)",
    "meaning": "脑，脑髓；脑力",
    "example": "This is the brain."
  },
  {
    "word": "brake",
    "phonetic": "/breik/",
    "root": "brake (闸 刹车 vi.制动)",
    "meaning": "闸，刹车 vi.制动",
    "example": "I like the brake."
  },
  {
    "word": "branch",
    "phonetic": "/bra:ntʃ/",
    "root": "branch (树枝 分部 分科)",
    "meaning": "树枝；分部；分科",
    "example": "This is the branch."
  },
  {
    "word": "brand",
    "phonetic": "/brænd/",
    "root": "brand (商品 烙印 vt.铭刻)",
    "meaning": "商品；烙印 vt.铭刻",
    "example": "I like the brand."
  },
  {
    "word": "brass",
    "phonetic": "/bra:s/",
    "root": "brass (黄铜 黄铜器)",
    "meaning": "黄铜；黄铜器",
    "example": "I can see the brass."
  },
  {
    "word": "brave",
    "phonetic": "/breiv/",
    "root": "brave (勇敢的 华丽的)",
    "meaning": "勇敢的，华丽的",
    "example": "It is very brave."
  },
  {
    "word": "bread",
    "phonetic": "/bred/",
    "root": "bread (面包 食物 粮食)",
    "meaning": "面包；食物，粮食",
    "example": "Look at the bread."
  },
  {
    "word": "breadth",
    "phonetic": "/bredð/",
    "root": "bread(面包) + -th(名词（性质）)",
    "meaning": "宽度，幅度；幅面",
    "example": "Look at the breadth."
  },
  {
    "word": "break",
    "phonetic": "/breik/",
    "root": "break (打破 损坏 破坏)",
    "meaning": "打破；损坏；破坏",
    "example": "I like the break."
  },
  {
    "word": "breakfast",
    "phonetic": "/'brekfost/",
    "root": "breakfast (早饭 早餐)",
    "meaning": "早饭，早餐",
    "example": "I like the breakfast."
  },
  {
    "word": "breast",
    "phonetic": "/brest/",
    "root": "breast (乳房 胸脯 胸膛)",
    "meaning": "乳房；胸脯，胸膛",
    "example": "I can see the breast."
  },
  {
    "word": "breath",
    "phonetic": "/breθ/",
    "root": "breath (气息 呼吸 气味)",
    "meaning": "气息，呼吸；气味",
    "example": "Look at the breath."
  },
  {
    "word": "breathe",
    "phonetic": "/bri:ō/",
    "root": "breathe (呼吸 vt.呼吸)",
    "meaning": "呼吸 vt.呼吸",
    "example": "We breathe it."
  },
  {
    "word": "breed",
    "phonetic": "/bri:d/",
    "root": "breed (品种 vt.使繁殖)",
    "meaning": "品种 vt.使繁殖",
    "example": "Look at the breed."
  },
  {
    "word": "breeze",
    "phonetic": "/bri:z/",
    "root": "breeze (微风 和风)",
    "meaning": "微风，和风",
    "example": "I like the breeze."
  },
  {
    "word": "brick",
    "phonetic": "/brik/",
    "root": "brick (砖 砖块 砖状物)",
    "meaning": "砖，砖块；砖状物",
    "example": "I can see the brick."
  },
  {
    "word": "bride",
    "phonetic": "/braid/",
    "root": "bride (新娘)",
    "meaning": "新娘",
    "example": "This is the bride."
  },
  {
    "word": "bridge",
    "phonetic": "/brid3/",
    "root": "bridge (桥 桥梁 桥牌)",
    "meaning": "桥，桥梁；桥牌",
    "example": "I can see the bridge."
  },
  {
    "word": "brief",
    "phonetic": "/bri:f/",
    "root": "brief (简短的 短暂的)",
    "meaning": "简短的；短暂的",
    "example": "It looks brief."
  },
  {
    "word": "bright",
    "phonetic": "/brait/",
    "root": "bright (明亮的 聪明的)",
    "meaning": "明亮的；聪明的",
    "example": "It looks bright."
  },
  {
    "word": "brilliant",
    "phonetic": "/'briljənt/",
    "root": "brilliant (光辉的 卓越的)",
    "meaning": "光辉的；卓越的",
    "example": "It is brilliant."
  },
  {
    "word": "bring",
    "phonetic": "/brig/",
    "root": "bring (带来 引出 促使)",
    "meaning": "带来；引出；促使",
    "example": "Bring your homework."
  },
  {
    "word": "british",
    "phonetic": "/‘britif/",
    "root": "british (不列颠的 英联邦的)",
    "meaning": "不列颠的，英联邦的",
    "example": "It is british."
  },
  {
    "word": "broad",
    "phonetic": "/brɔ :d/",
    "root": "broad (宽的 阔的 广泛的)",
    "meaning": "宽的，阔的；广泛的",
    "example": "It looks broad."
  },
  {
    "word": "broadcast",
    "phonetic": "/'brɔ :dka:st/",
    "root": "broadcast (广播 播音)",
    "meaning": "广播，播音",
    "example": "I can see the broadcast."
  },
  {
    "word": "brother",
    "phonetic": "/‘brAðɔ/",
    "root": "brother (兄弟 同事 同胞)",
    "meaning": "兄弟；同事，同胞",
    "example": "Look at the brother."
  },
  {
    "word": "brow",
    "phonetic": "/brau/",
    "root": "brow (额 眉 眉毛)",
    "meaning": "额；眉，眉毛",
    "example": "Look at the brow."
  },
  {
    "word": "brown",
    "phonetic": "/braun/",
    "root": "brown (褐色 棕色)",
    "meaning": "褐色，棕色",
    "example": "It looks brown."
  },
  {
    "word": "brush",
    "phonetic": "/brAʃ/",
    "root": "brush (刷子 毛刷 画笔)",
    "meaning": "刷子，毛刷；画笔",
    "example": "You can brush it."
  },
  {
    "word": "bubble",
    "phonetic": "/'bAbl/",
    "root": "bubble (泡 vi.冒泡 沸腾)",
    "meaning": "泡 vi.冒泡，沸腾",
    "example": "Look at the bubble."
  },
  {
    "word": "bucket",
    "phonetic": "/'bAkit/",
    "root": "bucket (水桶 吊桶 铲斗)",
    "meaning": "水桶；吊桶；铲斗",
    "example": "This is the bucket."
  },
  {
    "word": "build",
    "phonetic": "/bild/",
    "root": "build (建筑 建立 创立)",
    "meaning": "建筑；建立；创立",
    "example": "You can build it."
  },
  {
    "word": "building",
    "phonetic": "/'bildin/",
    "root": "building (建筑物 大楼 建筑)",
    "meaning": "建筑物，大楼；建筑",
    "example": "Look at the building."
  },
  {
    "word": "bulb",
    "phonetic": "/bAlb/",
    "root": "bulb (电灯泡 球状物)",
    "meaning": "电灯泡；球状物",
    "example": "I can see the bulb."
  },
  {
    "word": "bulk",
    "phonetic": "/bAlk/",
    "root": "bulk (物体 容积 大批)",
    "meaning": "物体，容积，大批",
    "example": "This is the bulk."
  },
  {
    "word": "bullet",
    "phonetic": "/'bulit/",
    "root": "bullet (枪弹 子弹 弹丸)",
    "meaning": "枪弹，子弹，弹丸",
    "example": "This is the bullet."
  },
  {
    "word": "bundle",
    "phonetic": "/'bAndl/",
    "root": "bundle (捆 包 束 包袱)",
    "meaning": "捆，包，束；包袱",
    "example": "This is the bundle."
  },
  {
    "word": "burden",
    "phonetic": "/'bɔ :dn/",
    "root": "burden (担子 重担 装载量)",
    "meaning": "担子，重担；装载量",
    "example": "This is the burden."
  },
  {
    "word": "bureau",
    "phonetic": "/'bjuərəu/",
    "root": "bureau (局 司 处 社 所)",
    "meaning": "局，司，处；社，所",
    "example": "This is the bureau."
  },
  {
    "word": "burn",
    "phonetic": "/bɔ :n/",
    "root": "burn (烧 燃烧 n.烧伤)",
    "meaning": "烧，燃烧 n.烧伤",
    "example": "Please burn it."
  },
  {
    "word": "burst",
    "phonetic": "/bə :st/",
    "root": "burst (使爆裂 vi.&n.爆炸)",
    "meaning": "使爆裂 vi.&n.爆炸",
    "example": "I burst it."
  },
  {
    "word": "bury",
    "phonetic": "/'beri/",
    "root": "bury (埋葬 葬 埋藏)",
    "meaning": "埋葬，葬；埋藏",
    "example": "You can bury it."
  },
  {
    "word": "bus",
    "phonetic": "/bAs/",
    "root": "bus (公共汽车)",
    "meaning": "公共汽车",
    "example": "We go to school by bus."
  },
  {
    "word": "bush",
    "phonetic": "/buʃ/",
    "root": "bush (灌木 灌木丛 矮树)",
    "meaning": "灌木，灌木丛，矮树",
    "example": "Look at the bush."
  },
  {
    "word": "business",
    "phonetic": "/'biznis/",
    "root": "business (商业 生意 事务)",
    "meaning": "商业，生意；事务",
    "example": "Look at the business."
  },
  {
    "word": "busy",
    "phonetic": "/‘bizi/",
    "root": "busy (忙的 繁忙的)",
    "meaning": "忙的，繁忙的",
    "example": "I am busy now."
  },
  {
    "word": "but",
    "phonetic": "/bAt/",
    "root": "but (但是 可是)",
    "meaning": "但是，可是",
    "example": "I like it but it is small."
  },
  {
    "word": "butter",
    "phonetic": "/'bAtə/",
    "root": "butter (黄油 奶油)",
    "meaning": "黄油；奶油",
    "example": "Look at the butter."
  },
  {
    "word": "button",
    "phonetic": "/'bAtn/",
    "root": "button (扣子 按钮 vt.扣紧)",
    "meaning": "扣子；按钮 vt.扣紧",
    "example": "This is the button."
  },
  {
    "word": "buy",
    "phonetic": "/bai/",
    "root": "buy (买 购买 vi.买)",
    "meaning": "买，购买 vi.买",
    "example": "I buy a pen."
  },
  {
    "word": "by",
    "phonetic": "/bai/",
    "root": "by (在 …旁 被 由)",
    "meaning": "在 …旁；被，由",
    "example": "I go to school by bus."
  },
  {
    "word": "cabbage",
    "phonetic": "/'kæbids/",
    "root": "cabbage (洋白菜 卷心菜)",
    "meaning": "洋白菜，卷心菜",
    "example": "I can see the cabbage."
  },
  {
    "word": "cabin",
    "phonetic": "/'kæbin/",
    "root": "cabin (小屋 船舱 机舱)",
    "meaning": "小屋；船舱，机舱",
    "example": "I can see the cabin."
  },
  {
    "word": "cabinet",
    "phonetic": "/'kæbinit/",
    "root": "cabinet (橱 柜 内阁)",
    "meaning": "橱，柜；内阁",
    "example": "Look at the cabinet."
  },
  {
    "word": "cable",
    "phonetic": "/'keibl/",
    "root": "cable (缆 索 电缆 电报)",
    "meaning": "缆，索；电缆；电报",
    "example": "I can see the cable."
  },
  {
    "word": "cafe",
    "phonetic": "/'kefei,ko'fei/",
    "root": "cafe (咖啡馆 小餐厅)",
    "meaning": "咖啡馆；小餐厅",
    "example": "I can see the cafe."
  },
  {
    "word": "cage",
    "phonetic": "/keid3/",
    "root": "cage (笼 鸟笼 囚笼)",
    "meaning": "笼；鸟笼，囚笼",
    "example": "Look at the cage."
  },
  {
    "word": "cake",
    "phonetic": "/keik/",
    "root": "cake (饼 糕 蛋糕)",
    "meaning": "饼，糕，蛋糕",
    "example": "Look at the cake."
  },
  {
    "word": "calculate",
    "phonetic": "/'kælkjuleit/",
    "root": "calculate (计算 估计 计划)",
    "meaning": "计算；估计；计划",
    "example": "You can calculate it."
  },
  {
    "word": "calculator",
    "phonetic": "/'kælkjuleitə/",
    "root": "calculator (计算器 计算者)",
    "meaning": "计算器，计算者",
    "example": "This is the calculator."
  },
  {
    "word": "calendar",
    "phonetic": "/'kælində/",
    "root": "calendar (日历 历书 历法)",
    "meaning": "日历，历书；历法",
    "example": "This is the calendar."
  },
  {
    "word": "call",
    "phonetic": "/kɔ :l/",
    "root": "call (把 … 叫做 叫 喊)",
    "meaning": "把 … 叫做；叫，喊",
    "example": "Call me tonight."
  },
  {
    "word": "calm",
    "phonetic": "/ka:m/",
    "root": "calm (静的 平静的)",
    "meaning": "静的，平静的",
    "example": "It is calm."
  },
  {
    "word": "camel",
    "phonetic": "/'kæmə l/",
    "root": "camel (骆驼)",
    "meaning": "骆驼",
    "example": "This is the camel."
  },
  {
    "word": "camera",
    "phonetic": "/'kæməra/",
    "root": "camera (照相机 摄影机)",
    "meaning": "照相机，摄影机",
    "example": "I can see the camera."
  },
  {
    "word": "camp",
    "phonetic": "/kæmp/",
    "root": "camp (野营 营地 兵营)",
    "meaning": "野营，营地，兵营",
    "example": "I can see the camp."
  },
  {
    "word": "campaign",
    "phonetic": "/kæm'pein/",
    "root": "campaign (战役 运动)",
    "meaning": "战役；运动",
    "example": "Look at the campaign."
  },
  {
    "word": "campus",
    "phonetic": "/'kempə s/",
    "root": "campus (校园 学校场地)",
    "meaning": "校园，学校场地",
    "example": "I like the campus."
  },
  {
    "word": "can",
    "phonetic": "/ken/",
    "root": "can (能 会 可能)",
    "meaning": "v.能，会，可能",
    "example": "I can swim."
  },
  {
    "word": "canadian",
    "phonetic": "/kə'neidjɔn/",
    "root": "canadian (加拿大的)",
    "meaning": "加拿大的",
    "example": "It is canadian."
  },
  {
    "word": "canal",
    "phonetic": "/kə'næl/",
    "root": "can(能 会 可能) + -al(...的)",
    "meaning": "运河；沟渠；管",
    "example": "I like the canal."
  },
  {
    "word": "cancel",
    "phonetic": "/'kænsə l/",
    "root": "cancel (取消 撤消 删去)",
    "meaning": "取消，撤消；删去",
    "example": "You can cancel it."
  },
  {
    "word": "cancer",
    "phonetic": "/'kensə/",
    "root": "cancer (癌 癌症 肿瘤)",
    "meaning": "癌，癌症，肿瘤",
    "example": "Look at the cancer."
  },
  {
    "word": "candidate",
    "phonetic": "/'kændidit/",
    "root": "candidate (候选人 投考者)",
    "meaning": "候选人；投考者",
    "example": "I like the candidate."
  },
  {
    "word": "candle",
    "phonetic": "/'kændl/",
    "root": "candle (蜡烛 烛形物 烛光)",
    "meaning": "蜡烛；烛形物；烛光",
    "example": "I can see the candle."
  },
  {
    "word": "cap",
    "phonetic": "/kæp/",
    "root": "cap (帽子 便帽 帽状物)",
    "meaning": "帽子，便帽；帽状物",
    "example": "This is the cap."
  },
  {
    "word": "capable",
    "phonetic": "/'keipəbl/",
    "root": "cap(无边帽) + -able(可...的)",
    "meaning": "有能力的，有才能的",
    "example": "It is very capable."
  },
  {
    "word": "capacity",
    "phonetic": "/kə'pæsiti/",
    "root": "词根 cap(拿/取)",
    "meaning": "容量；能力；能量",
    "example": "This is the capacity."
  },
  {
    "word": "capital",
    "phonetic": "/'kæpitl/",
    "root": "词根 cap(拿/取)",
    "meaning": "资本，资金；首都",
    "example": "Look at the capital."
  },
  {
    "word": "captain",
    "phonetic": "/'kæptin/",
    "root": "词根 cap(拿/取)",
    "meaning": "陆军上尉；队长",
    "example": "Look at the captain."
  },
  {
    "word": "capture",
    "phonetic": "/'kæptʃə/",
    "root": "cap(无边帽) + -ture(名词)",
    "meaning": "捕获，俘获；夺得",
    "example": "You can capture it."
  },
  {
    "word": "car",
    "phonetic": "/ka:/",
    "root": "car (汽车 小汽车 轿车)",
    "meaning": "汽车，小汽车，轿车",
    "example": "Look at the car."
  },
  {
    "word": "carbon",
    "phonetic": "/'ka:bən/",
    "root": "carbon (碳)",
    "meaning": "碳",
    "example": "I can see the carbon."
  },
  {
    "word": "card",
    "phonetic": "/ka:d/",
    "root": "card (卡 卡片 名片)",
    "meaning": "卡，卡片，名片",
    "example": "Look at the card."
  },
  {
    "word": "care",
    "phonetic": "/keɔ/",
    "root": "care (关心 介意 n.小心)",
    "meaning": "关心，介意 n.小心",
    "example": "I can see the care."
  },
  {
    "word": "career",
    "phonetic": "/kə'riə/",
    "root": "care(介意 在乎 关心) + -er(人/物/工具)",
    "meaning": "生涯，职业，经历",
    "example": "This is the career."
  },
  {
    "word": "careful",
    "phonetic": "/'keɔful/",
    "root": "care(介意 在乎 关心) + -ful(充满...的)",
    "meaning": "仔细的；细致的",
    "example": "It is very careful."
  },
  {
    "word": "careless",
    "phonetic": "/'keə lis/",
    "root": "care(介意 在乎 关心) + -less(无...的)",
    "meaning": "粗心的，漫不经心的",
    "example": "It looks careless."
  },
  {
    "word": "cargo",
    "phonetic": "/'ka:gou/",
    "root": "cargo (船货 货物)",
    "meaning": "船货，货物",
    "example": "Look at the cargo."
  },
  {
    "word": "carpenter",
    "phonetic": "/'ka:pintə/",
    "root": "carpenter (木工 木匠)",
    "meaning": "木工，木匠",
    "example": "Look at the carpenter."
  },
  {
    "word": "carpet",
    "phonetic": "/'ka:pit/",
    "root": "carpet (地毯 毡毯 毛毯)",
    "meaning": "地毯，毡毯，毛毯",
    "example": "I like the carpet."
  },
  {
    "word": "carriage",
    "phonetic": "/'kærid3/",
    "root": "carriage (客车厢 四轮马车)",
    "meaning": "客车厢；四轮马车",
    "example": "Look at the carriage."
  },
  {
    "word": "carrier",
    "phonetic": "/'kærio/",
    "root": "carrier (运输工具 运载工具)",
    "meaning": "运输工具；运载工具",
    "example": "Look at the carrier."
  },
  {
    "word": "carry",
    "phonetic": "/'kæri/",
    "root": "carry (携带 运载 传送)",
    "meaning": "携带；运载；传送",
    "example": "I carry the bag."
  },
  {
    "word": "cart",
    "phonetic": "/ka:t/",
    "root": "cart (二轮运货马车)",
    "meaning": "二轮运货马车",
    "example": "Look at the cart."
  },
  {
    "word": "case",
    "phonetic": "/keis/",
    "root": "case (情况 事实 病例)",
    "meaning": "情况；事实；病例",
    "example": "Look at the case."
  },
  {
    "word": "cash",
    "phonetic": "/kæʃ/",
    "root": "cash (现金 现款)",
    "meaning": "现金，现款",
    "example": "I like the cash."
  },
  {
    "word": "cassette",
    "phonetic": "/ka:'set/",
    "root": "cassette (盒式录音带 盒子)",
    "meaning": "盒式录音带；盒子",
    "example": "This is the cassette."
  },
  {
    "word": "cast",
    "phonetic": "/ka:st/",
    "root": "cast (投 扔 抛 浇铸)",
    "meaning": "投，扔，抛；浇铸",
    "example": "Please cast it."
  },
  {
    "word": "castle",
    "phonetic": "/'ka:sl/",
    "root": "castle (城堡 巨大建筑物)",
    "meaning": "城堡；巨大建筑物",
    "example": "Look at the castle."
  },
  {
    "word": "casual",
    "phonetic": "/'ke3juə l/",
    "root": "casual (偶然的 随便的)",
    "meaning": "偶然的；随便的",
    "example": "It is casual."
  },
  {
    "word": "cat",
    "phonetic": "/kæt/",
    "root": "cat (猫 猫科 猫皮)",
    "meaning": "猫，猫科，猫皮",
    "example": "This is the cat."
  },
  {
    "word": "catalog",
    "phonetic": "/'kætolɔg/",
    "root": "catalog (目录 目录册)",
    "meaning": "目录，目录册",
    "example": "I can see the catalog."
  },
  {
    "word": "catch",
    "phonetic": "/kætʃ/",
    "root": "catch (捉住 赶上 领会)",
    "meaning": "捉住；赶上；领会",
    "example": "Please catch it."
  },
  {
    "word": "cattle",
    "phonetic": "/'ketl/",
    "root": "cattle (牛 牲口 家畜)",
    "meaning": "牛；牲口，家畜",
    "example": "I like the cattle."
  },
  {
    "word": "cause",
    "phonetic": "/kɔ :z/",
    "root": "cause (原因 理由 事业)",
    "meaning": "原因，理由；事业",
    "example": "I can see the cause."
  },
  {
    "word": "cave",
    "phonetic": "/keiv/",
    "root": "cave (山洞 洞穴 窑洞)",
    "meaning": "山洞，洞穴，窑洞",
    "example": "I can see the cave."
  },
  {
    "word": "cease",
    "phonetic": "/si:s/",
    "root": "cease (&vi.&n.停止 停息)",
    "meaning": "&vi.&n.停止，停息",
    "example": "We cease it."
  },
  {
    "word": "ceiling",
    "phonetic": "/'si:liŋ/",
    "root": "ceiling (天花板 顶蓬)",
    "meaning": "天花板，顶蓬",
    "example": "I can see the ceiling."
  },
  {
    "word": "celebrate",
    "phonetic": "/'selibreit/",
    "root": "celebrate (庆祝 歌颂 赞美)",
    "meaning": "庆祝；歌颂，赞美",
    "example": "Please celebrate it."
  },
  {
    "word": "cell",
    "phonetic": "/sel/",
    "root": "cell (细胞 小房间)",
    "meaning": "细胞；小房间",
    "example": "This is the cell."
  },
  {
    "word": "cement",
    "phonetic": "/si'ment/",
    "root": "cement (水泥 胶泥 vt.粘结)",
    "meaning": "水泥；胶泥 vt.粘结",
    "example": "Look at the cement."
  },
  {
    "word": "cent",
    "phonetic": "/sent/",
    "root": "cent (分 分币 百)",
    "meaning": "分；分币；百",
    "example": "Look at the cent."
  },
  {
    "word": "centimetre",
    "phonetic": "/'sentimi:tə/",
    "root": "centimetre (公分 厘米)",
    "meaning": "公分，厘米",
    "example": "This is the centimetre."
  },
  {
    "word": "central",
    "phonetic": "/'sentrə l/",
    "root": "central (中心的 主要的)",
    "meaning": "中心的；主要的",
    "example": "This is very central."
  },
  {
    "word": "centre",
    "phonetic": "/'sentə/",
    "root": "centre (中心 中枢 vt.集中)",
    "meaning": "中心；中枢 vt.集中",
    "example": "I like the centre."
  },
  {
    "word": "century",
    "phonetic": "/'sentʃuri/",
    "root": "century (世纪 百年)",
    "meaning": "世纪，百年",
    "example": "Look at the century."
  },
  {
    "word": "ceremony",
    "phonetic": "/'serimoni/",
    "root": "ceremony (典礼 仪式 礼节)",
    "meaning": "典礼，仪式；礼节",
    "example": "This is the ceremony."
  },
  {
    "word": "certain",
    "phonetic": "/'sə :ton/",
    "root": "certain (确实的 肯定的)",
    "meaning": "确实的；肯定的",
    "example": "It looks certain."
  },
  {
    "word": "certainly",
    "phonetic": "/'sə :tonli/",
    "root": "certain(（未指明真实名称的）某…) + -ly(副词（...地）)",
    "meaning": "一定，必定；当然",
    "example": "He ran certainly."
  },
  {
    "word": "certificate",
    "phonetic": "/ss'tifikit/",
    "root": "certificate (证书 证件 执照)",
    "meaning": "证书，证件，执照",
    "example": "I like the certificate."
  },
  {
    "word": "chain",
    "phonetic": "/tʃein/",
    "root": "chain (链 链条 项圈)",
    "meaning": "链，链条，项圈",
    "example": "I can see the chain."
  },
  {
    "word": "chair",
    "phonetic": "/tʃeə/",
    "root": "chair (椅子 主席)",
    "meaning": "椅子；主席",
    "example": "I can see the chair."
  },
  {
    "word": "chairman",
    "phonetic": "/'tʃeəmən/",
    "root": "chairman (主席 议长 会长)",
    "meaning": "主席；议长，会长",
    "example": "I can see the chairman."
  },
  {
    "word": "chalk",
    "phonetic": "/tfɔ :k/",
    "root": "chalk (白垩 粉笔)",
    "meaning": "白垩；粉笔",
    "example": "I like the chalk."
  },
  {
    "word": "challenge",
    "phonetic": "/'tfælənd3/",
    "root": "challenge (挑战 要求 需要)",
    "meaning": "挑战；要求，需要",
    "example": "I like the challenge."
  },
  {
    "word": "chamber",
    "phonetic": "/'tʃeimbə/",
    "root": "chamber (会议室 房间 腔)",
    "meaning": "会议室；房间；腔",
    "example": "This is the chamber."
  },
  {
    "word": "champion",
    "phonetic": "/'tʃæmpjɔn/",
    "root": "champion (冠军 得胜者)",
    "meaning": "冠军，得胜者",
    "example": "I can see the champion."
  },
  {
    "word": "chance",
    "phonetic": "/tʃa:ns/",
    "root": "chance (机会 机遇 可能性)",
    "meaning": "机会，机遇；可能性",
    "example": "Look at the chance."
  },
  {
    "word": "change",
    "phonetic": "/tʃeind3/",
    "root": "change (改变 变化 零钱)",
    "meaning": "改变，变化；零钱",
    "example": "Look at the change."
  },
  {
    "word": "channel",
    "phonetic": "/'tʃænl/",
    "root": "channel (海峡 渠道 频道)",
    "meaning": "海峡；渠道；频道",
    "example": "I like the channel."
  },
  {
    "word": "chapter",
    "phonetic": "/'tʃæptə/",
    "root": "chapter (章 回 篇)",
    "meaning": "章，回，篇",
    "example": "I can see the chapter."
  },
  {
    "word": "character",
    "phonetic": "/'kæriktə/",
    "root": "character (性格 特性 角色)",
    "meaning": "性格；特性；角色",
    "example": "I can see the character."
  },
  {
    "word": "characteristic",
    "phonetic": "/kæriktə'ristik/",
    "root": "characteristic (特有的 n.特性)",
    "meaning": "特有的 n.特性",
    "example": "It is characteristic."
  },
  {
    "word": "charge",
    "phonetic": "/tʃa:ds/",
    "root": "charge (索价 控告 n.费用)",
    "meaning": "索价；控告 n.费用",
    "example": "I charge it."
  },
  {
    "word": "chart",
    "phonetic": "/tfa:t/",
    "root": "chart (图 图表 海图)",
    "meaning": "图，图表；海图",
    "example": "This is the chart."
  },
  {
    "word": "chase",
    "phonetic": "/tʃeis/",
    "root": "chase (追逐 追赶 追求)",
    "meaning": "追逐，追赶，追求",
    "example": "This is the chase."
  },
  {
    "word": "cheap",
    "phonetic": "/tfi:p/",
    "root": "cheap (廉价的 劣质的)",
    "meaning": "廉价的；劣质的",
    "example": "It is cheap."
  },
  {
    "word": "cheat",
    "phonetic": "/tʃi:t/",
    "root": "cheat (骗取 哄 vi.行骗)",
    "meaning": "骗取；哄 vi.行骗",
    "example": "I like the cheat."
  },
  {
    "word": "check",
    "phonetic": "/tʃek/",
    "root": "check (检查 制止 n.检查)",
    "meaning": "检查；制止 n.检查",
    "example": "Look at the check."
  },
  {
    "word": "cheek",
    "phonetic": "/tfi:k/",
    "root": "cheek (面颊 脸蛋)",
    "meaning": "面颊，脸蛋",
    "example": "This is the cheek."
  },
  {
    "word": "cheer",
    "phonetic": "/tfiə/",
    "root": "cheer (使振作 欢呼)",
    "meaning": "使振作；欢呼",
    "example": "I can see the cheer."
  },
  {
    "word": "cheerful",
    "phonetic": "/'tfioful/",
    "root": "cheer(& vi.欢呼 喝彩) + -ful(充满...的)",
    "meaning": "快乐的，愉快的",
    "example": "It is very cheerful."
  },
  {
    "word": "cheese",
    "phonetic": "/tʃi:z/",
    "root": "cheese (乳酪 干酪)",
    "meaning": "乳酪，干酪",
    "example": "I like the cheese."
  },
  {
    "word": "chemical",
    "phonetic": "/'kemikl/",
    "root": "chemical (化学的 n.化学制品)",
    "meaning": "化学的 n.化学制品",
    "example": "It looks chemical."
  },
  {
    "word": "chemist",
    "phonetic": "/'kemist/",
    "root": "chemist (化学家 药剂师)",
    "meaning": "化学家；药剂师",
    "example": "I can see the chemist."
  },
  {
    "word": "chemistry",
    "phonetic": "/'kemistri/",
    "root": "chemistry (化学)",
    "meaning": "化学",
    "example": "Look at the chemistry."
  },
  {
    "word": "cheque",
    "phonetic": "/tʃek/",
    "root": "cheque (支票)",
    "meaning": "支票",
    "example": "I can see the cheque."
  },
  {
    "word": "chess",
    "phonetic": "/tʃes/",
    "root": "chess (棋 国际象棋)",
    "meaning": "棋；国际象棋",
    "example": "Look at the chess."
  },
  {
    "word": "chest",
    "phonetic": "/tʃest/",
    "root": "chest (胸腔 胸膛 箱子)",
    "meaning": "胸腔，胸膛；箱子",
    "example": "I can see the chest."
  },
  {
    "word": "chew",
    "phonetic": "/tʃu:/",
    "root": "chew (咀嚼 嚼碎)",
    "meaning": "咀嚼，嚼碎",
    "example": "Please chew it."
  },
  {
    "word": "chicken",
    "phonetic": "/'tʃikin/",
    "root": "chick(小鸡) + -en(使成为/...的)",
    "meaning": "小鸡，小鸟；鸡肉",
    "example": "I can see the chicken."
  },
  {
    "word": "chief",
    "phonetic": "/tfi:f/",
    "root": "chief (主要的 首席的)",
    "meaning": "主要的；首席的",
    "example": "This is very chief."
  },
  {
    "word": "child",
    "phonetic": "/tfaild/",
    "root": "child (小孩 儿童 儿子)",
    "meaning": "小孩，儿童；儿子",
    "example": "Look at the child."
  },
  {
    "word": "childhood",
    "phonetic": "/'tʃaildhud/",
    "root": "child(小孩) + -hood(时期/身份/状态)",
    "meaning": "童年，幼年；早期",
    "example": "Look at the childhood."
  },
  {
    "word": "chill",
    "phonetic": "/tʃil/",
    "root": "chill (使变冷 n.寒冷)",
    "meaning": "使变冷 n.寒冷",
    "example": "I chill it."
  },
  {
    "word": "chimney",
    "phonetic": "/'tfimni/",
    "root": "chimney (烟囱 烟筒 玻璃罩)",
    "meaning": "烟囱，烟筒；玻璃罩",
    "example": "I can see the chimney."
  },
  {
    "word": "chin",
    "phonetic": "/tfin/",
    "root": "chin (颏 下巴)",
    "meaning": "颏，下巴",
    "example": "This is the chin."
  },
  {
    "word": "china",
    "phonetic": "/'tʃainə/",
    "root": "China (中国)",
    "meaning": "中国",
    "example": "China is a great country."
  },
  {
    "word": "chinese",
    "phonetic": "/'tʃai'ni:z/",
    "root": "chinese (中国的 n.中国人)",
    "meaning": "中国的 n.中国人",
    "example": "This is very chinese."
  },
  {
    "word": "chocolate",
    "phonetic": "/'tʃɔkolit/",
    "root": "chocolate (巧克力 巧克力糖)",
    "meaning": "巧克力；巧克力糖",
    "example": "Look at the chocolate."
  },
  {
    "word": "choice",
    "phonetic": "/tfɔ is/",
    "root": "choice (选择 抉择)",
    "meaning": "选择，抉择",
    "example": "I can see the choice."
  },
  {
    "word": "choke",
    "phonetic": "/tʃəuk/",
    "root": "choke (使窒息 塞满)",
    "meaning": "使窒息；塞满",
    "example": "Look at the choke."
  },
  {
    "word": "choose",
    "phonetic": "/tʃu:z/",
    "root": "choose (选择 挑选 情愿)",
    "meaning": "选择，挑选；情愿",
    "example": "Please choose it."
  },
  {
    "word": "chop",
    "phonetic": "/tʃɔp/",
    "root": "chop (砍 劈 切细 vi.砍)",
    "meaning": "砍，劈；切细 vi.砍",
    "example": "You can chop it."
  },
  {
    "word": "christian",
    "phonetic": "/'kristiɔn/",
    "root": "christian (基督教徒 信徒)",
    "meaning": "基督教徒；信徒",
    "example": "I can see the christian."
  },
  {
    "word": "christmas",
    "phonetic": "/'krismɔ s/",
    "root": "christmas (圣诞节)",
    "meaning": "圣诞节",
    "example": "This is the christmas."
  },
  {
    "word": "church",
    "phonetic": "/tʃə :tf/",
    "root": "church (教堂 礼拜堂 教会)",
    "meaning": "教堂，礼拜堂；教会",
    "example": "I like the church."
  },
  {
    "word": "cigarette",
    "phonetic": "/sigə'ret/",
    "root": "cigarette (香烟 纸烟 卷烟)",
    "meaning": "香烟，纸烟，卷烟",
    "example": "This is the cigarette."
  },
  {
    "word": "cinema",
    "phonetic": "/'sinimə/",
    "root": "cinema (电影院 电影 影片)",
    "meaning": "电影院；电影，影片",
    "example": "I can see the cinema."
  },
  {
    "word": "circle",
    "phonetic": "/'sɔ :kl/",
    "root": "circle (圆 圆周 圈子)",
    "meaning": "圆，圆周；圈子",
    "example": "Look at the circle."
  },
  {
    "word": "circuit",
    "phonetic": "/'sə :kit/",
    "root": "circuit (电路 环行 巡行)",
    "meaning": "电路；环行；巡行",
    "example": "I can see the circuit."
  },
  {
    "word": "circular",
    "phonetic": "/'sə :kjulə/",
    "root": "circular (圆的 循环的)",
    "meaning": "圆的；循环的",
    "example": "It is circular."
  },
  {
    "word": "circulate",
    "phonetic": "/'sə :kjuleit/",
    "root": "circulate (使循环 vi.循环)",
    "meaning": "使循环 vi.循环",
    "example": "I circulate it."
  },
  {
    "word": "circumference",
    "phonetic": "/sə'kAmforəns/",
    "root": "circumference (圆周 周长 圆周线 ci)",
    "meaning": "圆周，周长，圆周线 circumstance/'sɔ :kɔmstəns/ n.情况，条件；境遇",
    "example": "I like the circumference."
  },
  {
    "word": "citizen",
    "phonetic": "/'sitizn/",
    "root": "citizen (公民 市民 居民)",
    "meaning": "公民；市民，居民",
    "example": "Look at the citizen."
  },
  {
    "word": "city",
    "phonetic": "/'siti/",
    "root": "city (城市 都市)",
    "meaning": "城市，都市",
    "example": "I like the city."
  },
  {
    "word": "civil",
    "phonetic": "/'sivl/",
    "root": "civil (公民的 文职的)",
    "meaning": "公民的；文职的",
    "example": "It is civil."
  },
  {
    "word": "civilization",
    "phonetic": "/sivilai'zeiʃən/",
    "root": "civilization (文明 文化 开化)",
    "meaning": "文明，文化；开化",
    "example": "I can see the civilization."
  },
  {
    "word": "civilize",
    "phonetic": "/'sivilaiz/",
    "root": "civil(国内的平民（非军人）的民) + -ize(使...化)",
    "meaning": "使文明；教育",
    "example": "We civilize it."
  },
  {
    "word": "claim",
    "phonetic": "/kleim/",
    "root": "claim (声称 主张 索取)",
    "meaning": "声称，主张；索取",
    "example": "I claim it."
  },
  {
    "word": "clap",
    "phonetic": "/klæp/",
    "root": "clap (拍手 vt.拍 轻拍)",
    "meaning": "拍手 vt.拍，轻拍",
    "example": "I clap it."
  },
  {
    "word": "clarify",
    "phonetic": "/'klærifai/",
    "root": "clarify (澄清 阐明)",
    "meaning": "澄清，阐明",
    "example": "You can clarify it."
  },
  {
    "word": "class",
    "phonetic": "/kla:s/",
    "root": "class (班 班级 阶级)",
    "meaning": "班，班级；阶级",
    "example": "Look at the class."
  },
  {
    "word": "classical",
    "phonetic": "/'klæsikol/",
    "root": "classic(一流的典型的有代表性的) + -al(...的)",
    "meaning": "古典的；经典的",
    "example": "This is very classical."
  },
  {
    "word": "classification",
    "phonetic": "/klæsifi'keiʃon/",
    "root": "classification (分类 分级 分类法 cl)",
    "meaning": "分类；分级；分类法 classify/'klæsifai/ vt.把 …分类",
    "example": "This is the classification."
  },
  {
    "word": "classmate",
    "phonetic": "/'kla:smeit/",
    "root": "class(班级) + mate(同伴)",
    "meaning": "同班同学",
    "example": "He is my classmate."
  },
  {
    "word": "classroom",
    "phonetic": "/'kla:srum/",
    "root": "classroom (教室 课堂)",
    "meaning": "教室，课堂",
    "example": "I like the classroom."
  },
  {
    "word": "claw",
    "phonetic": "/klɔ :/",
    "root": "claw (爪 脚爪 螫)",
    "meaning": "爪，脚爪，螫",
    "example": "I like the claw."
  },
  {
    "word": "clay",
    "phonetic": "/klei/",
    "root": "clay (粘土 泥土 肉体)",
    "meaning": "粘土，泥土；肉体",
    "example": "I can see the clay."
  },
  {
    "word": "clean",
    "phonetic": "/kli:n/",
    "root": "clean (清洁的 纯洁的)",
    "meaning": "清洁的；纯洁的",
    "example": "This is very clean."
  },
  {
    "word": "clear",
    "phonetic": "/kliə/",
    "root": "clear (清晰的 vt.清除)",
    "meaning": "清晰的 vt.清除",
    "example": "This is very clear."
  },
  {
    "word": "clerk",
    "phonetic": "/kla:k,klə :k/",
    "root": "clerk (店员 办事员 职员)",
    "meaning": "店员；办事员，职员",
    "example": "I can see the clerk."
  },
  {
    "word": "clever",
    "phonetic": "/'klevə/",
    "root": "clever (聪明的 机敏的)",
    "meaning": "聪明的；机敏的",
    "example": "It is clever."
  },
  {
    "word": "cliff",
    "phonetic": "/klif/",
    "root": "cliff (悬崖 峭壁)",
    "meaning": "悬崖，峭壁",
    "example": "Look at the cliff."
  },
  {
    "word": "climate",
    "phonetic": "/'klaimit/",
    "root": "climate (气候 风土 地带)",
    "meaning": "气候；风土，地带",
    "example": "I can see the climate."
  },
  {
    "word": "climb",
    "phonetic": "/klaim/",
    "root": "climb (攀登 爬 vt.爬)",
    "meaning": "攀登，爬 vt.爬",
    "example": "We climb it."
  },
  {
    "word": "clock",
    "phonetic": "/klɔk/",
    "root": "clock (钟 仪表)",
    "meaning": "钟，仪表",
    "example": "This is the clock."
  },
  {
    "word": "close",
    "phonetic": "/klɔuz, klous/",
    "root": "close (关 闭 结束)",
    "meaning": "关，闭；结束",
    "example": "Close the window."
  },
  {
    "word": "cloth",
    "phonetic": "/klɔ :θ/",
    "root": "cloth (布 衣料 桌布)",
    "meaning": "布；衣料；桌布",
    "example": "This is the cloth."
  },
  {
    "word": "clothe",
    "phonetic": "/klouð/",
    "root": "clothe (给.…穿衣服)",
    "meaning": "给.…穿衣服",
    "example": "Please clothe it."
  },
  {
    "word": "clothes",
    "phonetic": "/klouðz/",
    "root": "clothes (衣服 服装 被褥)",
    "meaning": "衣服，服装；被褥",
    "example": "Look at the clothes."
  },
  {
    "word": "clothing",
    "phonetic": "/'klouoin/",
    "root": "clothing (衣服 被褥)",
    "meaning": "衣服，被褥",
    "example": "Look at the clothing."
  },
  {
    "word": "cloud",
    "phonetic": "/klaud/",
    "root": "cloud (云 云状物 阴影)",
    "meaning": "云；云状物；阴影",
    "example": "I can see the cloud."
  },
  {
    "word": "cloudy",
    "phonetic": "/klaudi/",
    "root": "cloudy (多云的 云一般的)",
    "meaning": "多云的；云一般的",
    "example": "It is very cloudy."
  },
  {
    "word": "club",
    "phonetic": "/kIAb/",
    "root": "club (俱乐部 夜总会)",
    "meaning": "俱乐部，夜总会",
    "example": "This is the club."
  },
  {
    "word": "clue",
    "phonetic": "/klu:/",
    "root": "clue (线索 暗示 提示)",
    "meaning": "线索，暗示，提示",
    "example": "I can see the clue."
  },
  {
    "word": "clumsy",
    "phonetic": "/'klAmzi/",
    "root": "clumsy (笨拙的 愚笨的)",
    "meaning": "笨拙的；愚笨的",
    "example": "It is clumsy."
  },
  {
    "word": "coach",
    "phonetic": "/kəutʃ/",
    "root": "coach (长途公共汽车)",
    "meaning": "长途公共汽车",
    "example": "This is the coach."
  },
  {
    "word": "coal",
    "phonetic": "/kəul/",
    "root": "coal (煤 煤块)",
    "meaning": "煤，煤块",
    "example": "I like the coal."
  },
  {
    "word": "coarse",
    "phonetic": "/kɔ :s/",
    "root": "coarse (粗的 粗糙的)",
    "meaning": "粗的，粗糙的",
    "example": "It is coarse."
  },
  {
    "word": "coast",
    "phonetic": "/kɔust/",
    "root": "coast (海岸 海滨(地区))",
    "meaning": "海岸，海滨(地区)",
    "example": "This is the coast."
  },
  {
    "word": "coat",
    "phonetic": "/kout/",
    "root": "coat (外套 上衣 表皮)",
    "meaning": "外套，上衣；表皮",
    "example": "I like the coat."
  },
  {
    "word": "cock",
    "phonetic": "/kɔk/",
    "root": "cock (公鸡 雄禽 旋塞)",
    "meaning": "公鸡；雄禽；旋塞",
    "example": "Look at the cock."
  },
  {
    "word": "code",
    "phonetic": "/kəud/",
    "root": "code (准则 法典 代码)",
    "meaning": "准则；法典；代码",
    "example": "I can see the code."
  },
  {
    "word": "coffee",
    "phonetic": "/'kɔfi/",
    "root": "coffee (咖啡 咖啡茶)",
    "meaning": "咖啡，咖啡茶",
    "example": "Look at the coffee."
  },
  {
    "word": "cold",
    "phonetic": "/kould/",
    "root": "cold (冷的 冷淡的 n.冷)",
    "meaning": "冷的；冷淡的 n.冷",
    "example": "It is very cold."
  },
  {
    "word": "collapse",
    "phonetic": "/kə'læps/",
    "root": "collapse (倒坍 崩溃 瓦解)",
    "meaning": "倒坍；崩溃，瓦解",
    "example": "We collapse it."
  },
  {
    "word": "collar",
    "phonetic": "/'kɔ lə/",
    "root": "collar (衣领 项圈)",
    "meaning": "衣领，项圈",
    "example": "I can see the collar."
  },
  {
    "word": "colleague",
    "phonetic": "/'koli:g/",
    "root": "colleague (同事 同僚)",
    "meaning": "同事，同僚",
    "example": "I like the colleague."
  },
  {
    "word": "collect",
    "phonetic": "/kə'lekt/",
    "root": "collect (收集 vi.收款)",
    "meaning": "收集 vi.收款",
    "example": "You can collect it."
  },
  {
    "word": "collection",
    "phonetic": "/kə'lekʃən/",
    "root": "collection (搜集 收集 收藏品)",
    "meaning": "搜集，收集；收藏品",
    "example": "This is the collection."
  },
  {
    "word": "collective",
    "phonetic": "/kə'lektiv/",
    "root": "collect(收集搜集) + -ive(有...性质的)",
    "meaning": "集体的；集合性的",
    "example": "It looks collective."
  },
  {
    "word": "college",
    "phonetic": "/'kɔ lid3/",
    "root": "college (学院 大学)",
    "meaning": "学院；大学",
    "example": "I like the college."
  },
  {
    "word": "collision",
    "phonetic": "/kɔ'li3(o)n/",
    "root": "collision (碰撞 冲突)",
    "meaning": "碰撞；冲突",
    "example": "This is the collision."
  },
  {
    "word": "colony",
    "phonetic": "/'kɔ loni/",
    "root": "colony (殖民地 侨居地)",
    "meaning": "殖民地；侨居地",
    "example": "This is the colony."
  },
  {
    "word": "color",
    "phonetic": "/'kAlə/",
    "root": "color (颜色 彩色 颜料)",
    "meaning": "颜色，彩色；颜料",
    "example": "I like the color."
  },
  {
    "word": "column",
    "phonetic": "/'kɔ lɔm/",
    "root": "column (柱 支柱 圆柱)",
    "meaning": "柱，支柱，圆柱",
    "example": "This is the column."
  },
  {
    "word": "comb",
    "phonetic": "/kəum/",
    "root": "comb (梳子 vt.梳理)",
    "meaning": "梳子 vt.梳理",
    "example": "I can see the comb."
  },
  {
    "word": "combination",
    "phonetic": "/kɔmbi'neifən/",
    "root": "combination (结合 联合 化合)",
    "meaning": "结合，联合；化合",
    "example": "I like the combination."
  },
  {
    "word": "combine",
    "phonetic": "/kɔm'bain/",
    "root": "combine (使结合 兼有)",
    "meaning": "使结合；兼有",
    "example": "Please combine it."
  },
  {
    "word": "come",
    "phonetic": "/kAm/",
    "root": "come (来 来到 出现)",
    "meaning": "来，来到；出现",
    "example": "Please come here."
  },
  {
    "word": "comfort",
    "phonetic": "/'kAmfot/",
    "root": "comfort (舒适 安慰 vt.安慰)",
    "meaning": "舒适；安慰 vt.安慰",
    "example": "Look at the comfort."
  },
  {
    "word": "comfortable",
    "phonetic": "/'kAmfotəbl/",
    "root": "comfort(安慰 慰问) + -able(可...的)",
    "meaning": "舒适的，安慰的",
    "example": "It looks comfortable."
  },
  {
    "word": "command",
    "phonetic": "/kɔ'ma:nd/",
    "root": "command (命令 指挥 控制)",
    "meaning": "命令，指挥；控制",
    "example": "I like the command."
  },
  {
    "word": "commander",
    "phonetic": "/kə'ma:ndə/",
    "root": "command(& v. 命令) + -er(人/物/工具)",
    "meaning": "司令官，指挥员",
    "example": "Look at the commander."
  },
  {
    "word": "comment",
    "phonetic": "/'kɔment/",
    "root": "comment (评论 意见 注释)",
    "meaning": "评论，意见；注释",
    "example": "I like the comment."
  },
  {
    "word": "commerce",
    "phonetic": "/'kɔmə (:)s/",
    "root": "commerce (商业 贸易 社交)",
    "meaning": "商业，贸易；社交",
    "example": "I like the commerce."
  },
  {
    "word": "commercial",
    "phonetic": "/kə'mɔ :ʃə l/",
    "root": "commercial (商业的 商品化的)",
    "meaning": "商业的；商品化的",
    "example": "It looks commercial."
  },
  {
    "word": "commission",
    "phonetic": "/kɔ'mifən/",
    "root": "commission (委任状 委员会)",
    "meaning": "委任状；委员会",
    "example": "I like the commission."
  },
  {
    "word": "commit",
    "phonetic": "/kə'mit/",
    "root": "commit (犯(错误) 干(坏事))",
    "meaning": "犯(错误);干(坏事)",
    "example": "Please commit it."
  },
  {
    "word": "committee",
    "phonetic": "/kə'miti/",
    "root": "committee (委员会 全体委员)",
    "meaning": "委员会；全体委员",
    "example": "I can see the committee."
  },
  {
    "word": "common",
    "phonetic": "/'kɔmən/",
    "root": "common (普通的 共同的)",
    "meaning": "普通的；共同的",
    "example": "It is common."
  },
  {
    "word": "communicate",
    "phonetic": "/kə'mju:nikeit/",
    "root": "communicate (通讯 传达 传播)",
    "meaning": "通讯；传达；传播",
    "example": "Please communicate it."
  },
  {
    "word": "communication",
    "phonetic": "/kə'mju:nikeifon/",
    "root": "communication (通讯 传达 交通)",
    "meaning": "通讯；传达；交通",
    "example": "This is the communication."
  },
  {
    "word": "communism",
    "phonetic": "/'kɔmjunizɔm/",
    "root": "communism (共产主义)",
    "meaning": "共产主义",
    "example": "This is the communism."
  },
  {
    "word": "communist",
    "phonetic": "/'kɔmjunist/",
    "root": "communist (共产党员)",
    "meaning": "共产党员",
    "example": "I can see the communist."
  },
  {
    "word": "community",
    "phonetic": "/kə'mju:niti/",
    "root": "community (社区 社会 公社)",
    "meaning": "社区；社会；公社",
    "example": "I can see the community."
  },
  {
    "word": "companion",
    "phonetic": "/kɔm'pæniɔn/",
    "root": "companion (同伴 共事者 伴侣)",
    "meaning": "同伴；共事者；伴侣",
    "example": "Look at the companion."
  },
  {
    "word": "company",
    "phonetic": "/'kAmponi/",
    "root": "company (公司 商号 同伴)",
    "meaning": "公司，商号；同伴",
    "example": "I can see the company."
  },
  {
    "word": "comparative",
    "phonetic": "/kɔm'pærətiv/",
    "root": "comparative (比较的 相对的)",
    "meaning": "比较的，相对的",
    "example": "This is very comparative."
  },
  {
    "word": "compare",
    "phonetic": "/kɔm'peə/",
    "root": "compare (比较 对照 比作)",
    "meaning": "比较，对照；比作",
    "example": "We compare it."
  },
  {
    "word": "comparison",
    "phonetic": "/kɔm'pærisn/",
    "root": "comparison (比较 对照 比似)",
    "meaning": "比较，对照；比似",
    "example": "I can see the comparison."
  },
  {
    "word": "compass",
    "phonetic": "/'kAmpə s/",
    "root": "compass (罗盘 指南针 圆规)",
    "meaning": "罗盘，指南针；圆规",
    "example": "This is the compass."
  },
  {
    "word": "compel",
    "phonetic": "/kɔm'pel/",
    "root": "compel (强迫 迫使屈服)",
    "meaning": "强迫，迫使屈服",
    "example": "You can compel it."
  },
  {
    "word": "compete",
    "phonetic": "/kəm'pi:t/",
    "root": "compete (比赛 竞争 对抗)",
    "meaning": "比赛；竞争；对抗",
    "example": "Please compete it."
  },
  {
    "word": "competent",
    "phonetic": "/'kɔmpitont/",
    "root": "competent (有能力的 应该做的)",
    "meaning": "有能力的；应该做的",
    "example": "This is very competent."
  },
  {
    "word": "competition",
    "phonetic": "/kɔmpə'tifən/",
    "root": "competition (竞争 比赛)",
    "meaning": "竞争，比赛",
    "example": "I like the competition."
  },
  {
    "word": "complain",
    "phonetic": "/kɔm'plein/",
    "root": "complain (抱怨 拆苦 控告)",
    "meaning": "抱怨，拆苦；控告",
    "example": "We complain it."
  },
  {
    "word": "complaint",
    "phonetic": "/kəm'pleint/",
    "root": "complaint (抱怨 怨言 控告)",
    "meaning": "抱怨；怨言；控告",
    "example": "I like the complaint."
  },
  {
    "word": "complete",
    "phonetic": "/kɔm'pli:t/",
    "root": "complete (完整的 完成的)",
    "meaning": "完整的；完成的",
    "example": "This is very complete."
  },
  {
    "word": "complex",
    "phonetic": "/'kɔmpleks/",
    "root": "complex (结合的 复杂的)",
    "meaning": "结合的；复杂的",
    "example": "It is very complex."
  },
  {
    "word": "complicated",
    "phonetic": "/'kɔmplikeitid/",
    "root": "complicated (复杂的 难懂的)",
    "meaning": "复杂的，难懂的",
    "example": "This is very complicated."
  },
  {
    "word": "component",
    "phonetic": "/kəm'pəunənt/",
    "root": "component (组成部分 分 组件 co)",
    "meaning": "组成部分；分；组件 compose/kɔm'pəuz/ vt.组成，构成；创作",
    "example": "I can see the component."
  },
  {
    "word": "composition",
    "phonetic": "/kɔmpə'ziʃən/",
    "root": "composition (构成 作品 写作)",
    "meaning": "构成；作品；写作",
    "example": "This is the composition."
  },
  {
    "word": "compound",
    "phonetic": "/'kɔmpaund, kəm'paund/",
    "root": "compound (化合物 复合词 comp)",
    "meaning": "化合物；复合词 comprehension/ kɔmpri'henfən/ n.理解，理解力；领悟",
    "example": "I like the compound."
  },
  {
    "word": "comprehensive",
    "phonetic": "/kɔmpri'hensiv/",
    "root": "comprehensive (广泛的 理解的 comp)",
    "meaning": "广泛的；理解的 compress/kɔm'pres/ vt.压紧，压缩",
    "example": "It is very comprehensive."
  },
  {
    "word": "comprise",
    "phonetic": "/kɔm'praiz/",
    "root": "comprise (包含 包括 构成)",
    "meaning": "包含，包括；构成",
    "example": "I comprise it."
  },
  {
    "word": "compromise",
    "phonetic": "/'kɔmprɔmaiz/",
    "root": "compromise (妥协 和解)",
    "meaning": "妥协，和解",
    "example": "You can compromise it."
  },
  {
    "word": "compute",
    "phonetic": "/kɔm'pju:t/",
    "root": "compute (计算 估计 估算)",
    "meaning": "计算，估计，估算",
    "example": "Please compute it."
  },
  {
    "word": "computer",
    "phonetic": "/kɔm'pju:tə/",
    "root": "computer (计算机 电脑)",
    "meaning": "计算机，电脑",
    "example": "I like the computer."
  },
  {
    "word": "conceal",
    "phonetic": "/kɔn'si:l/",
    "root": "conceal (把…隐藏起来)",
    "meaning": "把…隐藏起来",
    "example": "Please conceal it."
  },
  {
    "word": "concentrate",
    "phonetic": "/'kɔnsəntreit/",
    "root": "concentrate (集中 聚集 浓缩)",
    "meaning": "集中；聚集；浓缩",
    "example": "You can concentrate it."
  },
  {
    "word": "concentration",
    "phonetic": "/kɔnsən'treiʃən/",
    "root": "concentration (集中 专注 浓缩)",
    "meaning": "集中；专注；浓缩",
    "example": "I can see the concentration."
  },
  {
    "word": "concept",
    "phonetic": "/'kɔnsept/",
    "root": "concept (概念 观念 设想)",
    "meaning": "概念，观念，设想",
    "example": "Look at the concept."
  },
  {
    "word": "concern",
    "phonetic": "/kɔn'sɔ :n/",
    "root": "concern (关心 挂念 关系)",
    "meaning": "关心，挂念；关系",
    "example": "I concern it."
  },
  {
    "word": "concerning",
    "phonetic": "/kon'so:ninŋ/",
    "root": "concerning (关于)",
    "meaning": "关于",
    "example": "She asked concerning the plan."
  },
  {
    "word": "concert",
    "phonetic": "/'kɔnsɔt/",
    "root": "concert (音乐会 演奏会)",
    "meaning": "音乐会，演奏会",
    "example": "This is the concert."
  },
  {
    "word": "conclude",
    "phonetic": "/kən'klu:d/",
    "root": "conclude (推断出 结束)",
    "meaning": "推断出；结束",
    "example": "Please conclude it."
  },
  {
    "word": "conclusion",
    "phonetic": "/kən'klu:3ɔn/",
    "root": "conclusion (结论 推论 结尾)",
    "meaning": "结论，推论；结尾",
    "example": "I like the conclusion."
  },
  {
    "word": "concrete",
    "phonetic": "/'kɔnkri:t/",
    "root": "concrete (混凝土 具体物)",
    "meaning": "混凝土；具体物",
    "example": "This is very concrete."
  },
  {
    "word": "condemn",
    "phonetic": "/kɔn'dem/",
    "root": "condemn (谴责 指责 判刑)",
    "meaning": "谴责，指责；判刑",
    "example": "I condemn it."
  },
  {
    "word": "condense",
    "phonetic": "/kən'dens/",
    "root": "condense (压缩 使缩短)",
    "meaning": "压缩，使缩短",
    "example": "We condense it."
  },
  {
    "word": "condition",
    "phonetic": "/kən'diʃən/",
    "root": "condition (状况 状态 环境)",
    "meaning": "状况，状态；环境",
    "example": "I like the condition."
  },
  {
    "word": "conduct",
    "phonetic": "/'kɔndokt, kon'dAkt/",
    "root": "conduct (举止 行为 指导 con)",
    "meaning": "举止，行为；指导 conductor/ kən'dAktə/ n.售票员；(乐队)指挥",
    "example": "I conduct it."
  },
  {
    "word": "conference",
    "phonetic": "/'kɔnforəns/",
    "root": "confer(赠予 协议 vi.协商) + -ence(名词（性质/状态）)",
    "meaning": "会议，讨论会",
    "example": "Look at the conference."
  },
  {
    "word": "confess",
    "phonetic": "/kɔn'fes/",
    "root": "confess (供认 承认 坦白)",
    "meaning": "供认，承认；坦白",
    "example": "We confess it."
  },
  {
    "word": "confidence",
    "phonetic": "/'kɔnfidɔns/",
    "root": "confidence (信任 信赖 信心)",
    "meaning": "信任；信赖；信心",
    "example": "This is the confidence."
  },
  {
    "word": "confident",
    "phonetic": "/'kɔnfidont/",
    "root": "confident (确信的 自信的)",
    "meaning": "确信的，自信的",
    "example": "It is very confident."
  },
  {
    "word": "confine",
    "phonetic": "/kon'fain/",
    "root": "confine (限制 禁闭)",
    "meaning": "限制；禁闭",
    "example": "I confine it."
  },
  {
    "word": "confirm",
    "phonetic": "/kon'fə :m/",
    "root": "confirm (证实 肯定 批准)",
    "meaning": "证实，肯定；批准",
    "example": "I confirm it."
  },
  {
    "word": "conflict",
    "phonetic": "/'kɔnflikt, kən'flikt/",
    "root": "conflict (争论 冲突 斗争 con)",
    "meaning": "争论；冲突；斗争 confuse/kɔn'fju:z/ vt.使混乱，混淆",
    "example": "This is the conflict."
  },
  {
    "word": "congratulate",
    "phonetic": "/kon'grætjuleit/",
    "root": "congratulate (祝贺 向…道喜 cong)",
    "meaning": "祝贺，向…道喜 congress/'kɔngres/ n.大会；国会，议会",
    "example": "Please congratulate it."
  },
  {
    "word": "conjunction",
    "phonetic": "/kɔn'd3Aŋkʃən/",
    "root": "conjunction (接合 连接 连接词 co)",
    "meaning": "接合，连接；连接词 connect/ kə'nekt/ vt.连接，连结；联系",
    "example": "This is the conjunction."
  },
  {
    "word": "connection",
    "phonetic": "/kə'nekʃən/",
    "root": "connection (连接 联系 连贯性)",
    "meaning": "连接，联系；连贯性",
    "example": "This is the connection."
  },
  {
    "word": "conquer",
    "phonetic": "/'kɔŋkə/",
    "root": "conquer (征服 战胜 破除)",
    "meaning": "征服，战胜；破除",
    "example": "Please conquer it."
  },
  {
    "word": "conquest",
    "phonetic": "/'koŋkwest/",
    "root": "conquest (攻取 征服 克服)",
    "meaning": "攻取，征服；克服",
    "example": "Look at the conquest."
  },
  {
    "word": "conscience",
    "phonetic": "/'kɔnʃəns/",
    "root": "conscience (良心 道德心)",
    "meaning": "良心，道德心",
    "example": "This is the conscience."
  },
  {
    "word": "conscious",
    "phonetic": "/'kɔnʃɔ s/",
    "root": "conscious (意识到的 有意的)",
    "meaning": "意识到的；有意的",
    "example": "It looks conscious."
  },
  {
    "word": "consciousness",
    "phonetic": "/'kɔnʃə snis/",
    "root": "conscious(意识到的 有意的) + -ness(名词（性质/状态）)",
    "meaning": "意识，觉悟；知觉",
    "example": "I can see the consciousness."
  },
  {
    "word": "consent",
    "phonetic": "/kɔn'sent/",
    "root": "consent (同意 赞成 vi.同意)",
    "meaning": "同意，赞成 vi.同意",
    "example": "This is the consent."
  },
  {
    "word": "consequence",
    "phonetic": "/'kɔnsikwəns/",
    "root": "consequence (结果 后果)",
    "meaning": "结果，后果",
    "example": "I like the consequence."
  },
  {
    "word": "consequently",
    "phonetic": "/'kɔnsikwəntli/",
    "root": "consequent(作为结果的 必然的 co) + -ly(副词（...地）)",
    "meaning": "因此，因而，所以 conservation/kɔnsə (:)'veiʃən/ n.保存，保护；守恒",
    "example": "He did it consequently."
  },
  {
    "word": "consider",
    "phonetic": "/kən'sidə/",
    "root": "consider (认为 考虑 关心)",
    "meaning": "认为；考虑；关心",
    "example": "We consider it."
  },
  {
    "word": "considerable",
    "phonetic": "/kɔn'sidorəbl/",
    "root": "consider(考虑) + -able(可...的)",
    "meaning": "相当大的；重要的",
    "example": "It is considerable."
  },
  {
    "word": "considerate",
    "phonetic": "/kən'sidorit/",
    "root": "considerate (考虑周到的 体谅的)",
    "meaning": "考虑周到的；体谅的",
    "example": "This is very considerate."
  },
  {
    "word": "consideration",
    "phonetic": "/kənsidə'reifən/",
    "root": "consider(考虑) + -ation(名词后缀（行为/状态）)",
    "meaning": "考虑，思考；体贴 consist/ kən'sist/ vi.由 …组成；在于",
    "example": "Look at the consideration."
  },
  {
    "word": "consistent",
    "phonetic": "/kon'sistənt/",
    "root": "consist(包含组成构成) + -ent(...的/人/物)",
    "meaning": "坚持的， 一贯的",
    "example": "It looks consistent."
  },
  {
    "word": "constant",
    "phonetic": "/'kɔnstont/",
    "root": "constant (经常的 永恒的)",
    "meaning": "经常的；永恒的",
    "example": "It is very constant."
  },
  {
    "word": "constitute",
    "phonetic": "/'kɔnstitju:t/",
    "root": "constitute (构成 组成 任命)",
    "meaning": "构成，组成，任命",
    "example": "I constitute it."
  },
  {
    "word": "constitution",
    "phonetic": "/kɔnsti'tju:ʃon/",
    "root": "constitution (章程 体质 构造)",
    "meaning": "章程；体质；构造",
    "example": "I like the constitution."
  },
  {
    "word": "construct",
    "phonetic": "/kən'strAkt/",
    "root": "construct (建造 建设 构筑)",
    "meaning": "建造；建设；构筑",
    "example": "Please construct it."
  },
  {
    "word": "construction",
    "phonetic": "/kɔn'strAkʃən/",
    "root": "construction (建造 建筑 建筑物 co)",
    "meaning": "建造；建筑；建筑物 consult/ kən'sAlt/ vt.请教，查阅",
    "example": "I can see the construction."
  },
  {
    "word": "consume",
    "phonetic": "/kən'sju:m/",
    "root": "consume (消耗 消费 消灭)",
    "meaning": "消耗，消费；消灭",
    "example": "I consume it."
  },
  {
    "word": "consumption",
    "phonetic": "/kən'sAmpfən/",
    "root": "consumption (消耗量 消耗)",
    "meaning": "消耗量；消耗",
    "example": "I like the consumption."
  },
  {
    "word": "contact",
    "phonetic": "/'kɔntækt, kən'tækt/",
    "root": "contact (使接触 与…联系 con)",
    "meaning": "使接触；与…联系 contain/ kən'tein/ vt.包含，容纳；等于",
    "example": "I contact it."
  },
  {
    "word": "container",
    "phonetic": "/kən'teinə/",
    "root": "contain(包含包括能容纳) + -er(人/物/工具)",
    "meaning": "容器；集装箱",
    "example": "I can see the container."
  },
  {
    "word": "contemporary",
    "phonetic": "/kon'tempɔrɔri/",
    "root": "contemporary (当代的 同时代的)",
    "meaning": "当代的，同时代的",
    "example": "It is contemporary."
  },
  {
    "word": "contempt",
    "phonetic": "/kən'tempt/",
    "root": "contempt (轻蔑 藐视 受辱)",
    "meaning": "轻蔑；藐视；受辱",
    "example": "This is the contempt."
  },
  {
    "word": "content",
    "phonetic": "/'kɔntent,kən'tent/",
    "root": "content (内容 目录 容量)",
    "meaning": "内容，目录；容量",
    "example": "This is very content."
  },
  {
    "word": "contest",
    "phonetic": "/kon'test,'kɔntest/",
    "root": "contest (争夺 争取 辩驳)",
    "meaning": "争夺，争取；辩驳",
    "example": "I contest it."
  },
  {
    "word": "continent",
    "phonetic": "/'kɔntinont/",
    "root": "continent (大陆 陆地 洲)",
    "meaning": "大陆；陆地；洲",
    "example": "Look at the continent."
  },
  {
    "word": "continual",
    "phonetic": "/kən'tinjuə l/",
    "root": "continual (不断的 连续的)",
    "meaning": "不断的；连续的",
    "example": "This is very continual."
  },
  {
    "word": "continue",
    "phonetic": "/kɔn'inju(:)/",
    "root": "continue (继续 连续 延伸)",
    "meaning": "继续，连续；延伸",
    "example": "Please continue."
  },
  {
    "word": "continuous",
    "phonetic": "/kɔn'tinjuɔs/",
    "root": "continuous (连续不断的 持续的)",
    "meaning": "连续不断的，持续的",
    "example": "It is continuous."
  },
  {
    "word": "contract",
    "phonetic": "/'kɔntrækt, kon'trækt/",
    "root": "contract (契约 合同 婚约 con)",
    "meaning": "契约，合同；婚约  contradiction/kɔntrə'dikʃən/n.矛盾，不一致；否认",
    "example": "This is the contract."
  },
  {
    "word": "contrary",
    "phonetic": "/'kɔntrəri/",
    "root": "contrary (相反的 n.相反)",
    "meaning": "相反的 n.相反",
    "example": "Look at the contrary."
  },
  {
    "word": "contrast",
    "phonetic": "/'kɔntrest, kən'træst/",
    "root": "contrast (对比 对照 悬殊 con)",
    "meaning": "对比，对照，悬殊 contribute/ kɔn'tribju(:)t/ vt.捐献，捐助；投稿",
    "example": "This is the contrast."
  },
  {
    "word": "control",
    "phonetic": "/kən'troul/",
    "root": "control (控制 克制 n.控制)",
    "meaning": "控制，克制 n.控制",
    "example": "We control it."
  },
  {
    "word": "convenience",
    "phonetic": "/kon'vi:njons/",
    "root": "convenience (便利 方便 厕所)",
    "meaning": "便利，方便；厕所",
    "example": "I like the convenience."
  },
  {
    "word": "convenient",
    "phonetic": "/kən'vi:njont/",
    "root": "convenient (便利的 近便的)",
    "meaning": "便利的；近便的",
    "example": "It is convenient."
  },
  {
    "word": "convention",
    "phonetic": "/kən'venʃən/",
    "root": "convention (习俗 惯例 公约)",
    "meaning": "习俗，惯例；公约",
    "example": "I can see the convention."
  },
  {
    "word": "conventional",
    "phonetic": "/kən'venʃənl/",
    "root": "convention(习俗 惯例 公约) + -al(...的)",
    "meaning": "普通的；习惯的",
    "example": "It is very conventional."
  },
  {
    "word": "conversation",
    "phonetic": "/kɔnvə'seiʃon/",
    "root": "conversation (会话 非正式会谈)",
    "meaning": "会话，非正式会谈",
    "example": "I like the conversation."
  },
  {
    "word": "conversely",
    "phonetic": "/'kɔnvə :sli/",
    "root": "conversely (相反地)",
    "meaning": "相反地",
    "example": "He did it conversely."
  },
  {
    "word": "conversion",
    "phonetic": "/kən'vɔ :ʃɔn/",
    "root": "conversion (转变 转化 改变)",
    "meaning": "转变，转化；改变",
    "example": "This is the conversion."
  },
  {
    "word": "convert",
    "phonetic": "/kən'və :t,'kɔnvə :t/",
    "root": "convert (使转变 使改变)",
    "meaning": "使转变；使改变",
    "example": "Please convert it."
  },
  {
    "word": "convey",
    "phonetic": "/kən'vei/",
    "root": "convey (传送 运送 传播)",
    "meaning": "传送；运送；传播",
    "example": "I convey it."
  },
  {
    "word": "convince",
    "phonetic": "/kən'vins/",
    "root": "convince (使确信 使信服)",
    "meaning": "使确信，使信服",
    "example": "Please convince it."
  },
  {
    "word": "cook",
    "phonetic": "/kuk/",
    "root": "cook (烹调 煮 vt.烧菜)",
    "meaning": "烹调，煮 vt.烧菜",
    "example": "Look at the cook."
  },
  {
    "word": "cool",
    "phonetic": "/ku:l/",
    "root": "cool (凉的 冷静的)",
    "meaning": "凉的，冷静的",
    "example": "This is very cool."
  },
  {
    "word": "cooperate",
    "phonetic": "/kou'ɔpəreit/",
    "root": "cooperate (合作 协作 配合)",
    "meaning": "合作，协作；配合",
    "example": "I cooperate it."
  },
  {
    "word": "coordinate",
    "phonetic": "/kou'ɔdinit/",
    "root": "coordinate (使协调 调节)",
    "meaning": "使协调，调节",
    "example": "I coordinate it."
  },
  {
    "word": "cope",
    "phonetic": "/kɔup/",
    "root": "cope (对付 应付)",
    "meaning": "对付，应付",
    "example": "We cope it."
  },
  {
    "word": "copper",
    "phonetic": "/'kɔpə/",
    "root": "copper (铜 铜币 铜制器)",
    "meaning": "铜；铜币，铜制器",
    "example": "I can see the copper."
  },
  {
    "word": "copy",
    "phonetic": "/'kɔpi/",
    "root": "copy (抄件 vt.抄写 复制)",
    "meaning": "抄件 vt.抄写，复制",
    "example": "I can see the copy."
  },
  {
    "word": "cord",
    "phonetic": "/kɔ :d/",
    "root": "cord (细绳 粗线 索)",
    "meaning": "细绳，粗线，索",
    "example": "This is the cord."
  },
  {
    "word": "core",
    "phonetic": "/kɔ :/",
    "root": "core (果实的心 核心)",
    "meaning": "果实的心，核心",
    "example": "I like the core."
  },
  {
    "word": "corn",
    "phonetic": "/kɔ :n/",
    "root": "corn (谷物 (英)小麦)",
    "meaning": "谷物；(英)小麦",
    "example": "Look at the corn."
  },
  {
    "word": "corner",
    "phonetic": "/'kɔ :nə/",
    "root": "corn((美)玉米 谷类庄稼) + -er(人/物/工具)",
    "meaning": "角；犄角；边远地区",
    "example": "I can see the corner."
  },
  {
    "word": "corporation",
    "phonetic": "/kɔ :pə'reiʃən/",
    "root": "词根 corp(身体)",
    "meaning": "公司，企业；社团 correct/kə'rekt/ a.正确的 vt.纠正",
    "example": "Look at the corporation."
  },
  {
    "word": "correspond",
    "phonetic": "/kɔris'pɔnd/",
    "root": "correspond (相符合 相当)",
    "meaning": "相符合；相当",
    "example": "Please correspond it."
  },
  {
    "word": "corresponding",
    "phonetic": "/kɔris'pondin/",
    "root": "corresponding (相应的 符合的 corr)",
    "meaning": "相应的；符合的 corridor/'kɔridɔ :/ n.走廊，回廊，通路",
    "example": "It is corresponding."
  },
  {
    "word": "cost",
    "phonetic": "/kɔst/",
    "root": "cost (价格 代价 成本)",
    "meaning": "价格，代价；成本",
    "example": "I can see the cost."
  },
  {
    "word": "costly",
    "phonetic": "/'kɔstli/",
    "root": "cost(价钱为花费（金钱时间等）) + -ly(副词（...地）)",
    "meaning": "昂贵的；价值高的",
    "example": "It looks costly."
  },
  {
    "word": "cottage",
    "phonetic": "/'kɔtid3/",
    "root": "cottage (村舍 小屋)",
    "meaning": "村舍，小屋",
    "example": "I like the cottage."
  },
  {
    "word": "cotton",
    "phonetic": "/'kɔtn/",
    "root": "cotton (棉 棉线 棉布)",
    "meaning": "棉；棉线；棉布",
    "example": "I like the cotton."
  },
  {
    "word": "cough",
    "phonetic": "/kɔf/",
    "root": "cough (咳 咳嗽 n.咳嗽)",
    "meaning": "咳，咳嗽 n.咳嗽",
    "example": "This is the cough."
  },
  {
    "word": "could",
    "phonetic": "/kud, kod/",
    "root": "could ((can的过去式))",
    "meaning": "v.(can的过去式)",
    "example": "I could help you."
  },
  {
    "word": "council",
    "phonetic": "/'kaunsil/",
    "root": "council (理事会 委员会)",
    "meaning": "理事会，委员会",
    "example": "I can see the council."
  },
  {
    "word": "count",
    "phonetic": "/kaunt/",
    "root": "count (计算 vi.数 计数)",
    "meaning": "计算 vi.数，计数",
    "example": "Please count it."
  },
  {
    "word": "counter",
    "phonetic": "/'kauntə/",
    "root": "count(数 点数) + -er(人/物/工具)",
    "meaning": "柜台；计数器",
    "example": "Look at the counter."
  },
  {
    "word": "country",
    "phonetic": "/'kAntri/",
    "root": "country (国家 国土 农村)",
    "meaning": "国家，国土；农村",
    "example": "This is the country."
  },
  {
    "word": "countryside",
    "phonetic": "/'kAntrisaid/",
    "root": "countryside (乡下 农村)",
    "meaning": "乡下，农村",
    "example": "I can see the countryside."
  },
  {
    "word": "county",
    "phonetic": "/'kaunti/",
    "root": "county (英国的郡 美国的县)",
    "meaning": "英国的郡，美国的县",
    "example": "This is the county."
  },
  {
    "word": "couple",
    "phonetic": "/'kApl/",
    "root": "couple (夫妇 (一)对 几个)",
    "meaning": "夫妇；(一)对；几个",
    "example": "Look at the couple."
  },
  {
    "word": "courage",
    "phonetic": "/'kArid3/",
    "root": "courage (勇气 胆量 胆识)",
    "meaning": "勇气，胆量，胆识",
    "example": "This is the courage."
  },
  {
    "word": "course",
    "phonetic": "/kɔ :s/",
    "root": "course (课程 过程 一道菜)",
    "meaning": "课程；过程； 一道菜",
    "example": "I like the course."
  },
  {
    "word": "court",
    "phonetic": "/kɔ :t/",
    "root": "court (法院 法庭 庭院)",
    "meaning": "法院，法庭；庭院",
    "example": "I like the court."
  },
  {
    "word": "cousin",
    "phonetic": "/'kAzn/",
    "root": "cousin (堂(或表)兄弟(姐妹))",
    "meaning": "堂(或表)兄弟(姐妹)",
    "example": "I like the cousin."
  },
  {
    "word": "cover",
    "phonetic": "/'kAvə/",
    "root": "cover (盖 包括 n.盖子)",
    "meaning": "盖，包括 n.盖子",
    "example": "I like the cover."
  },
  {
    "word": "cow",
    "phonetic": "/kau/",
    "root": "cow (母牛 奶牛 母兽)",
    "meaning": "母牛，奶牛；母兽",
    "example": "I like the cow."
  },
  {
    "word": "crack",
    "phonetic": "/kræk/",
    "root": "crack (裂缝 裂纹 vi.爆裂)",
    "meaning": "裂缝，裂纹 vi.爆裂",
    "example": "This is the crack."
  },
  {
    "word": "craft",
    "phonetic": "/kra:ft/",
    "root": "craft (工艺 手艺 行业)",
    "meaning": "工艺；手艺，行业",
    "example": "Look at the craft."
  },
  {
    "word": "crane",
    "phonetic": "/krein/",
    "root": "crane (起重机 摄影升降机)",
    "meaning": "起重机，摄影升降机",
    "example": "I can see the crane."
  },
  {
    "word": "crash",
    "phonetic": "/kræʃ/",
    "root": "crash (碰撞 坠落 n.碰撞)",
    "meaning": "碰撞，坠落 n.碰撞",
    "example": "Please crash it."
  },
  {
    "word": "crawl",
    "phonetic": "/krɔ :l/",
    "root": "crawl (爬 爬行)",
    "meaning": "爬，爬行",
    "example": "Please crawl it."
  },
  {
    "word": "crazy",
    "phonetic": "/'kreizi/",
    "root": "crazy (疯狂的 荒唐的)",
    "meaning": "疯狂的，荒唐的",
    "example": "This is very crazy."
  },
  {
    "word": "cream",
    "phonetic": "/kri:m/",
    "root": "cream (奶油 乳脂 奶油色)",
    "meaning": "奶油，乳脂；奶油色",
    "example": "This is the cream."
  },
  {
    "word": "create",
    "phonetic": "/kri(:)'eit/",
    "root": "create (创造 引起 产生)",
    "meaning": "创造；引起，产生",
    "example": "I create it."
  },
  {
    "word": "creative",
    "phonetic": "/kri(:)'eitiv/",
    "root": "creative (创造性的 创作的)",
    "meaning": "创造性的，创作的",
    "example": "It is creative."
  },
  {
    "word": "creature",
    "phonetic": "/'kri:tʃə/",
    "root": "creature (生物 动物 家畜)",
    "meaning": "生物，动物，家畜",
    "example": "I like the creature."
  },
  {
    "word": "credit",
    "phonetic": "/'kredit/",
    "root": "词根 cred(相信)",
    "meaning": "信用贷款；信用",
    "example": "I can see the credit."
  },
  {
    "word": "creep",
    "phonetic": "/kri:p/",
    "root": "creep (爬行 缓慢地行进)",
    "meaning": "爬行；缓慢地行进",
    "example": "We creep it."
  },
  {
    "word": "crew",
    "phonetic": "/kru:/",
    "root": "crew (全体船员)",
    "meaning": "全体船员",
    "example": "I can see the crew."
  },
  {
    "word": "crime",
    "phonetic": "/kraim/",
    "root": "crime (罪 罪行 犯罪)",
    "meaning": "罪，罪行；犯罪",
    "example": "This is the crime."
  },
  {
    "word": "criminal",
    "phonetic": "/'kriminl/",
    "root": "criminal (犯人 罪犯 刑事犯)",
    "meaning": "犯人，罪犯，刑事犯",
    "example": "I like the criminal."
  },
  {
    "word": "crisis",
    "phonetic": "/'kraisis/",
    "root": "crisis (危机 存亡之际)",
    "meaning": "危机；存亡之际",
    "example": "I like the crisis."
  },
  {
    "word": "critic",
    "phonetic": "/'kritik/",
    "root": "critic (批评家 爱挑剔的人)",
    "meaning": "批评家，爱挑剔的人",
    "example": "Look at the critic."
  },
  {
    "word": "critical",
    "phonetic": "/'kritikəl/",
    "root": "critic(批评家 爱挑剔的人) + -al(...的)",
    "meaning": "决定性的；批评的",
    "example": "It is critical."
  },
  {
    "word": "criticism",
    "phonetic": "/'kritisizəm/",
    "root": "critic(批评家 爱挑剔的人) + -ism(主义/学说)",
    "meaning": "批评；批判；评论",
    "example": "I like the criticism."
  },
  {
    "word": "criticize",
    "phonetic": "/'kritisaiz/",
    "root": "critic(批评家 爱挑剔的人) + -ize(使...化)",
    "meaning": "批评；评论；非难",
    "example": "I criticize it."
  },
  {
    "word": "crop",
    "phonetic": "/krɔp/",
    "root": "crop (农作物 庄稼 一熟)",
    "meaning": "农作物，庄稼； 一熟",
    "example": "Look at the crop."
  },
  {
    "word": "cross",
    "phonetic": "/krɔs/",
    "root": "cross (穿过 使交叉)",
    "meaning": "穿过；使交叉",
    "example": "It is very cross."
  },
  {
    "word": "crowd",
    "phonetic": "/kraud/",
    "root": "crowd (群 大众 一伙人)",
    "meaning": "群；大众； 一伙人",
    "example": "I can see the crowd."
  },
  {
    "word": "crown",
    "phonetic": "/kraun/",
    "root": "crown (王冠 冕 花冠)",
    "meaning": "王冠，冕；花冠",
    "example": "I like the crown."
  },
  {
    "word": "crude",
    "phonetic": "/kru:d/",
    "root": "crude (简陋的 天然的)",
    "meaning": "简陋的；天然的",
    "example": "It is crude."
  },
  {
    "word": "cruel",
    "phonetic": "/'kruɔ l/",
    "root": "cruel (残忍的 残酷的)",
    "meaning": "残忍的，残酷的",
    "example": "This is very cruel."
  },
  {
    "word": "crush",
    "phonetic": "/krAʃ/",
    "root": "crush (压碎 碾碎 镇压)",
    "meaning": "压碎，碾碎；镇压",
    "example": "Please crush it."
  },
  {
    "word": "crust",
    "phonetic": "/krAst/",
    "root": "crust (面包皮 硬外皮)",
    "meaning": "面包皮；硬外皮",
    "example": "I like the crust."
  },
  {
    "word": "cry",
    "phonetic": "/krai/",
    "root": "cry (哭 哭泣 叫喊)",
    "meaning": "哭，哭泣；叫喊",
    "example": "The baby cried."
  },
  {
    "word": "crystal",
    "phonetic": "/'kristl/",
    "root": "crystal (水晶 结晶体 晶粒)",
    "meaning": "水晶，结晶体；晶粒",
    "example": "This is the crystal."
  },
  {
    "word": "cube",
    "phonetic": "/kju:b/",
    "root": "cube (立方形 立方)",
    "meaning": "立方形；立方",
    "example": "I can see the cube."
  },
  {
    "word": "cubic",
    "phonetic": "/'kju:bik/",
    "root": "cubic (立方形的 立方的)",
    "meaning": "立方形的；立方的",
    "example": "It looks cubic."
  },
  {
    "word": "cultivate",
    "phonetic": "/'kAltiveit/",
    "root": "cultivate (耕 种植 培养)",
    "meaning": "耕；种植；培养",
    "example": "Please cultivate it."
  },
  {
    "word": "culture",
    "phonetic": "/'kAltʃə/",
    "root": "culture (文化 文明 教养)",
    "meaning": "文化，文明；教养",
    "example": "This is the culture."
  },
  {
    "word": "cup",
    "phonetic": "/kAp/",
    "root": "cup (杯子 (一)杯 奖杯)",
    "meaning": "杯子；(一)杯；奖杯",
    "example": "This is the cup."
  },
  {
    "word": "cupboard",
    "phonetic": "/'kAbəd/",
    "root": "cupboard (碗柜 碗碟橱 食橱)",
    "meaning": "碗柜，碗碟橱；食橱",
    "example": "Look at the cupboard."
  },
  {
    "word": "cure",
    "phonetic": "/kjuə/",
    "root": "cure (医治 消除 n.治愈)",
    "meaning": "医治；消除 n.治愈",
    "example": "I can see the cure."
  },
  {
    "word": "curiosity",
    "phonetic": "/kjuɔri'ositi/",
    "root": "词根 cur(跑)",
    "meaning": "好奇，好奇心；珍品",
    "example": "I can see the curiosity."
  },
  {
    "word": "curious",
    "phonetic": "/'kjuɔrios/",
    "root": "词根 cur(跑)",
    "meaning": "好奇的；稀奇古怪的",
    "example": "It is very curious."
  },
  {
    "word": "current",
    "phonetic": "/'kArənt/",
    "root": "词根 cur(跑)",
    "meaning": "当前的；通用的",
    "example": "This is very current."
  },
  {
    "word": "curse",
    "phonetic": "/kə :s/",
    "root": "词根 cur(跑)",
    "meaning": "诅咒，咒骂；天谴",
    "example": "This is the curse."
  },
  {
    "word": "curtain",
    "phonetic": "/'kɔ :tn/",
    "root": "词根 cur(跑)",
    "meaning": "帘，窗帘；幕(布)",
    "example": "This is the curtain."
  },
  {
    "word": "curve",
    "phonetic": "/kɔ :v/",
    "root": "词根 cur(跑)",
    "meaning": "曲线；弯 vt.弄弯",
    "example": "I like the curve."
  },
  {
    "word": "cushion",
    "phonetic": "/'kufən/",
    "root": "cushion (垫子 坐垫 靠垫)",
    "meaning": "垫子，坐垫，靠垫",
    "example": "I can see the cushion."
  },
  {
    "word": "custom",
    "phonetic": "/'kAstɔm/",
    "root": "custom (习惯 风俗 海关)",
    "meaning": "习惯，风俗；海关",
    "example": "I can see the custom."
  },
  {
    "word": "customer",
    "phonetic": "/'kAstəmɔ/",
    "root": "custom(习惯习俗风俗习惯) + -er(人/物/工具)",
    "meaning": "顾客，主顾",
    "example": "This is the customer."
  },
  {
    "word": "cut",
    "phonetic": "/kAt/",
    "root": "cut (切 割 剪 减少)",
    "meaning": "切，割，剪；减少",
    "example": "You can cut it."
  },
  {
    "word": "cycle",
    "phonetic": "/'saikl/",
    "root": "cycle (自行车 循环)",
    "meaning": "自行车，循环",
    "example": "You can cycle it."
  },
  {
    "word": "dairy",
    "phonetic": "/deri/",
    "root": "dairy (牛奶场 乳制品)",
    "meaning": "牛奶场；乳制品",
    "example": "I like the dairy."
  },
  {
    "word": "dam",
    "phonetic": "/dam/",
    "root": "dam (水坝 水堤 障碍物)",
    "meaning": "水坝，水堤；障碍物",
    "example": "Look at the dam."
  },
  {
    "word": "damp",
    "phonetic": "/damp/",
    "root": "damp (潮湿的 有湿气的)",
    "meaning": "潮湿的，有湿气的",
    "example": "It is very damp."
  },
  {
    "word": "dance",
    "phonetic": "/da:ns/",
    "root": "dance (跳舞 摇晃 n.舞)",
    "meaning": "跳舞；摇晃 n.舞",
    "example": "I like the dance."
  },
  {
    "word": "danger",
    "phonetic": "/deindve/",
    "root": "danger (危险 危险事物)",
    "meaning": "危险；危险事物",
    "example": "I like the danger."
  },
  {
    "word": "dangerous",
    "phonetic": "/deindvres/",
    "root": "danger(危险) + -ous(有...性质的)",
    "meaning": "危险的，不安全的",
    "example": "It looks dangerous."
  },
  {
    "word": "dark",
    "phonetic": "/da:k/",
    "root": "dark (暗的 黑色的)",
    "meaning": "暗的；黑色的",
    "example": "It looks dark."
  },
  {
    "word": "darling",
    "phonetic": "/da:lin/",
    "root": "darling (亲爱的人 宠儿)",
    "meaning": "亲爱的人；宠儿",
    "example": "I like the darling."
  },
  {
    "word": "data",
    "phonetic": "/deite/",
    "root": "data (数据 资料)",
    "meaning": "数据；资料",
    "example": "This is the data."
  },
  {
    "word": "date",
    "phonetic": "/deit/",
    "root": "date (日期 vt.注 … 日期)",
    "meaning": "日期 vt.注 … 日期",
    "example": "This is the date."
  },
  {
    "word": "daughter",
    "phonetic": "/dr:te/",
    "root": "daughter (女儿)",
    "meaning": "女儿",
    "example": "Their daughter is lovely."
  },
  {
    "word": "dawn",
    "phonetic": "/don/",
    "root": "dawn (黎明 开端 vi.破晓)",
    "meaning": "黎明；开端 vi.破晓",
    "example": "Look at the dawn."
  },
  {
    "word": "day",
    "phonetic": "/dei/",
    "root": "day ((一)天 白昼 白天)",
    "meaning": "(一)天，白昼，白天",
    "example": "Look at the day."
  },
  {
    "word": "daylight",
    "phonetic": "/deilait/",
    "root": "daylight (白昼 日光 黎明)",
    "meaning": "白昼，日光；黎明",
    "example": "This is the daylight."
  },
  {
    "word": "dead",
    "phonetic": "/ded/",
    "root": "dead (死的 无生命的)",
    "meaning": "死的，无生命的",
    "example": "It is very dead."
  },
  {
    "word": "deaf",
    "phonetic": "/def/",
    "root": "deaf (聋的 不愿听的)",
    "meaning": "聋的；不愿听的",
    "example": "It looks deaf."
  },
  {
    "word": "deal",
    "phonetic": "/di:l/",
    "root": "deal (买卖 待遇 vt.给予)",
    "meaning": "买卖；待遇 vt.给予",
    "example": "Look at the deal."
  },
  {
    "word": "dear",
    "phonetic": "/die/",
    "root": "dear (亲爱的 int.啊)",
    "meaning": "亲爱的 int.啊",
    "example": "This is the dear."
  },
  {
    "word": "death",
    "phonetic": "/deθ/",
    "root": "death (死 死亡 灭亡)",
    "meaning": "死，死亡；灭亡",
    "example": "Look at the death."
  },
  {
    "word": "debate",
    "phonetic": "/dibeit/",
    "root": "debate (&vi.争论 辩论)",
    "meaning": "&vi.争论，辩论",
    "example": "I can see the debate."
  },
  {
    "word": "debt",
    "phonetic": "/det/",
    "root": "debt (债 债务 欠债)",
    "meaning": "债，债务，欠债",
    "example": "I like the debt."
  },
  {
    "word": "decay",
    "phonetic": "/dikei/",
    "root": "decay (腐烂 衰败 n.腐烂)",
    "meaning": "腐烂；衰败 n.腐烂",
    "example": "You can decay it."
  },
  {
    "word": "deceive",
    "phonetic": "/disi:v/",
    "root": "deceive (欺骗 蒙蔽 行骗)",
    "meaning": "欺骗，蒙蔽，行骗",
    "example": "We deceive it."
  },
  {
    "word": "december",
    "phonetic": "/disembe/",
    "root": "december (十二月)",
    "meaning": "十二月",
    "example": "I can see the december."
  },
  {
    "word": "decide",
    "phonetic": "/disaid/",
    "root": "decide (决定 决心 解决)",
    "meaning": "决定，决心；解决",
    "example": "I decide it."
  },
  {
    "word": "decision",
    "phonetic": "/disiven/",
    "root": "decision (决定 决心 果断)",
    "meaning": "决定，决心；果断",
    "example": "Look at the decision."
  },
  {
    "word": "deck",
    "phonetic": "/dek/",
    "root": "deck (甲板 舱面 层面)",
    "meaning": "甲板；舱面；层面",
    "example": "I can see the deck."
  },
  {
    "word": "declare",
    "phonetic": "/diklze/",
    "root": "declare (断言 声明 表明)",
    "meaning": "断言；声明；表明",
    "example": "You can declare it."
  },
  {
    "word": "decorate",
    "phonetic": "/dekereit/",
    "root": "decorate (装饰 装璜 修饰)",
    "meaning": "装饰，装璜，修饰",
    "example": "We decorate it."
  },
  {
    "word": "decrease",
    "phonetic": "/dikri:s,di:kri:s/",
    "root": "decrease (&n.减少 减少)",
    "meaning": "&n.减少，减少",
    "example": "You can decrease it."
  },
  {
    "word": "deduce",
    "phonetic": "/didju:s/",
    "root": "deduce (演绎 推论 推断)",
    "meaning": "演绎，推论，推断",
    "example": "I deduce it."
  },
  {
    "word": "deed",
    "phonetic": "/di:d/",
    "root": "deed (行为 功绩 契约)",
    "meaning": "行为；功绩；契约",
    "example": "Look at the deed."
  },
  {
    "word": "deep",
    "phonetic": "/di:p/",
    "root": "deep (深的 纵深的)",
    "meaning": "深的；纵深的",
    "example": "It is very deep."
  },
  {
    "word": "deer",
    "phonetic": "/die/",
    "root": "deer (鹿)",
    "meaning": "鹿",
    "example": "The deer runs away."
  },
  {
    "word": "defeat",
    "phonetic": "/difi:t/",
    "root": "defeat (战胜 击败 挫败)",
    "meaning": "战胜，击败；挫败",
    "example": "Please defeat it."
  },
  {
    "word": "defect",
    "phonetic": "/difekt/",
    "root": "defect (缺点 缺陷 欠缺)",
    "meaning": "缺点，缺陷，欠缺",
    "example": "I can see the defect."
  },
  {
    "word": "defence",
    "phonetic": "/difens/",
    "root": "defence (防御 防务 辩护)",
    "meaning": "防御；防务；辩护",
    "example": "Look at the defence."
  },
  {
    "word": "defend",
    "phonetic": "/difend/",
    "root": "defend (保卫 防守)",
    "meaning": "保卫，防守",
    "example": "You can defend it."
  },
  {
    "word": "define",
    "phonetic": "/difain/",
    "root": "define (给 …下定义 限定)",
    "meaning": "给 …下定义；限定",
    "example": "Please define it."
  },
  {
    "word": "definite",
    "phonetic": "/definit/",
    "root": "definite (明确的 肯定的)",
    "meaning": "明确的；肯定的",
    "example": "It is very definite."
  },
  {
    "word": "definitely",
    "phonetic": "/definitli/",
    "root": "definite(明确的 肯定的) + -ly(副词（...地）)",
    "meaning": "一定地，明确地",
    "example": "She spoke definitely."
  },
  {
    "word": "definition",
    "phonetic": "/definifen/",
    "root": "definition (定义 释义 定界)",
    "meaning": "定义，释义；定界",
    "example": "I like the definition."
  },
  {
    "word": "degree",
    "phonetic": "/digri:/",
    "root": "degree (程度 度 学位)",
    "meaning": "程度；度；学位",
    "example": "Look at the degree."
  },
  {
    "word": "delay",
    "phonetic": "/dilei/",
    "root": "delay (推迟 耽搁 延误)",
    "meaning": "推迟；耽搁；延误",
    "example": "Please delay it."
  },
  {
    "word": "delete",
    "phonetic": "/dili:t/",
    "root": "delete (删除 擦掉)",
    "meaning": "删除；擦掉",
    "example": "Please delete it."
  },
  {
    "word": "delicate",
    "phonetic": "/delikit/",
    "root": "delicate (纤细的 易碎的)",
    "meaning": "纤细的；易碎的",
    "example": "This is very delicate."
  },
  {
    "word": "delicious",
    "phonetic": "/dilifes/",
    "root": "delicious (美味的 怡人的)",
    "meaning": "美味的，怡人的",
    "example": "This is very delicious."
  },
  {
    "word": "delight",
    "phonetic": "/dilait/",
    "root": "delight (快乐 vt.使高兴)",
    "meaning": "快乐 vt.使高兴",
    "example": "I can see the delight."
  },
  {
    "word": "deliver",
    "phonetic": "/dilive/",
    "root": "deliver (投递 送交 发表)",
    "meaning": "投递，送交；发表",
    "example": "We deliver it."
  },
  {
    "word": "delivery",
    "phonetic": "/diliveri/",
    "root": "delivery (投递 交付 分娩)",
    "meaning": "投递；交付；分娩",
    "example": "Look at the delivery."
  },
  {
    "word": "demand",
    "phonetic": "/dima:nd/",
    "root": "词根 dem(人民)",
    "meaning": "要求；需要；询问",
    "example": "Please demand it."
  },
  {
    "word": "democracy",
    "phonetic": "/dimrkresi/",
    "root": "词根 dem(人民)",
    "meaning": "民主，民主制",
    "example": "I can see the democracy."
  },
  {
    "word": "democratic",
    "phonetic": "/demkratik/",
    "root": "词根 dem(人民)",
    "meaning": "民主的，民主政体的 demonstrate/demenstreit/vt.说明；论证；表露 dens",
    "example": "It is democratic."
  },
  {
    "word": "density",
    "phonetic": "/densiti/",
    "root": "density (密集 稠密 密度)",
    "meaning": "密集，稠密；密度",
    "example": "Look at the density."
  },
  {
    "word": "deny",
    "phonetic": "/dinai/",
    "root": "deny (否定 拒绝相信)",
    "meaning": "否定；拒绝相信",
    "example": "I deny it."
  },
  {
    "word": "depart",
    "phonetic": "/dipa:t/",
    "root": "depart (离开 起程 出发)",
    "meaning": "离开，起程；出发",
    "example": "I depart it."
  },
  {
    "word": "department",
    "phonetic": "/dipa:tment/",
    "root": "depart(离开 起程 出发) + -ment(名词（行为/结果）)",
    "meaning": "部，司，局，处，系 departure/dipa:tfe/n.离开，出发，起程",
    "example": "This is the department."
  },
  {
    "word": "depend",
    "phonetic": "/dipend/",
    "root": "depend (依靠 依赖 相信)",
    "meaning": "依靠，依赖；相信",
    "example": "It depends on you."
  },
  {
    "word": "dependent",
    "phonetic": "/dipendent/",
    "root": "depend(依靠依赖指望取决于) + -ent(...的/人/物)",
    "meaning": "依靠的，依赖的",
    "example": "It is dependent."
  },
  {
    "word": "deposit",
    "phonetic": "/diprzit/",
    "root": "deposit (使沉淀 存放)",
    "meaning": "使沉淀；存放",
    "example": "You can deposit it."
  },
  {
    "word": "depress",
    "phonetic": "/dipres/",
    "root": "depress (使沮丧 按下)",
    "meaning": "使沮丧；按下",
    "example": "You can depress it."
  },
  {
    "word": "depth",
    "phonetic": "/depw/",
    "root": "depth (深度 深厚 深处)",
    "meaning": "深度；深厚；深处",
    "example": "I like the depth."
  },
  {
    "word": "derive",
    "phonetic": "/diraiv/",
    "root": "derive (取得 vi.起源)",
    "meaning": "取得 vi.起源",
    "example": "Please derive it."
  },
  {
    "word": "descend",
    "phonetic": "/disend/",
    "root": "descend (下来 下降 下倾)",
    "meaning": "下来，下降；下倾",
    "example": "You can descend it."
  },
  {
    "word": "describe",
    "phonetic": "/diskraib/",
    "root": "describe (形容 描写 描绘)",
    "meaning": "形容；描写，描绘",
    "example": "Please describe it."
  },
  {
    "word": "description",
    "phonetic": "/diskripfen/",
    "root": "description (描写 形容 种类)",
    "meaning": "描写，形容；种类",
    "example": "Look at the description."
  },
  {
    "word": "desert",
    "phonetic": "/dezet,dize:t/",
    "root": "desert (沙漠 vt.离弃 擅离)",
    "meaning": "沙漠 vt.离弃；擅离",
    "example": "I can see the desert."
  },
  {
    "word": "deserve",
    "phonetic": "/dize:v/",
    "root": "deserve (应受 值得)",
    "meaning": "应受，值得",
    "example": "You can deserve it."
  },
  {
    "word": "design",
    "phonetic": "/dizain/",
    "root": "design (设计 n.设计 图样)",
    "meaning": "设计 n.设计；图样",
    "example": "This is the design."
  },
  {
    "word": "desirable",
    "phonetic": "/dizaierebl/",
    "root": "desirable (值得相望的 可取的)",
    "meaning": "值得相望的；可取的",
    "example": "This is very desirable."
  },
  {
    "word": "desire",
    "phonetic": "/dizaie/",
    "root": "desire (相望 要求 n.愿望)",
    "meaning": "相望；要求 n.愿望",
    "example": "You can desire it."
  },
  {
    "word": "desk",
    "phonetic": "/desk/",
    "root": "desk (书桌 办公桌)",
    "meaning": "书桌，办公桌",
    "example": "I can see the desk."
  },
  {
    "word": "despair",
    "phonetic": "/dispze/",
    "root": "despair (绝望 vi.绝望)",
    "meaning": "绝望 vi.绝望",
    "example": "Look at the despair."
  },
  {
    "word": "desperate",
    "phonetic": "/desperit/",
    "root": "desperate (拼死的 绝望的)",
    "meaning": "拼死的；绝望的",
    "example": "It is desperate."
  },
  {
    "word": "despite",
    "phonetic": "/dispait/",
    "root": "despite (不管 不顾)",
    "meaning": "不管，不顾",
    "example": "We went out despite the rain."
  },
  {
    "word": "destination",
    "phonetic": "/destineifen/",
    "root": "destination (目的地 终点 目标)",
    "meaning": "目的地，终点；目标",
    "example": "This is the destination."
  },
  {
    "word": "destroy",
    "phonetic": "/distrri/",
    "root": "destroy (破坏 消灭 打破)",
    "meaning": "破坏；消灭；打破",
    "example": "You can destroy it."
  },
  {
    "word": "destruction",
    "phonetic": "/distrqkfen/",
    "root": "destruction (破坏 毁灭 消灭)",
    "meaning": "破坏，毁灭，消灭",
    "example": "This is the destruction."
  },
  {
    "word": "detail",
    "phonetic": "/di:teil/",
    "root": "detail (细节 枝节 零件)",
    "meaning": "细节；枝节；零件",
    "example": "I can see the detail."
  },
  {
    "word": "detect",
    "phonetic": "/ditekt/",
    "root": "detect (察觉 发觉 侦察)",
    "meaning": "察觉，发觉；侦察",
    "example": "Please detect it."
  },
  {
    "word": "detection",
    "phonetic": "/ditekfen/",
    "root": "detection (察觉 发觉 侦察)",
    "meaning": "察觉，发觉；侦察",
    "example": "I can see the detection."
  },
  {
    "word": "determination",
    "phonetic": "/dite:mineifen/",
    "root": "determination (决心 决定 确定)",
    "meaning": "决心；决定；确定",
    "example": "I like the determination."
  },
  {
    "word": "determine",
    "phonetic": "/dite:min/",
    "root": "determine (决定 查明 决心)",
    "meaning": "决定；查明；决心",
    "example": "Please determine it."
  },
  {
    "word": "develop",
    "phonetic": "/divelep/",
    "root": "develop (发展 形成 开发)",
    "meaning": "发展；形成；开发",
    "example": "We develop it."
  },
  {
    "word": "development",
    "phonetic": "/divelepment/",
    "root": "develop(发展 研制 开发) + -ment(名词（行为/结果）)",
    "meaning": "发展；开发；生长",
    "example": "I like the development."
  },
  {
    "word": "device",
    "phonetic": "/divais/",
    "root": "device (器械 装置 设计)",
    "meaning": "器械，装置；设计",
    "example": "This is the device."
  },
  {
    "word": "devil",
    "phonetic": "/devl/",
    "root": "devil (魔鬼 恶魔)",
    "meaning": "魔鬼，恶魔",
    "example": "Look at the devil."
  },
  {
    "word": "devise",
    "phonetic": "/divaiz/",
    "root": "devise (设计 发明)",
    "meaning": "设计，发明",
    "example": "You can devise it."
  },
  {
    "word": "devote",
    "phonetic": "/diveut/",
    "root": "devote (将 …奉献 致力于)",
    "meaning": "将 …奉献，致力于",
    "example": "Please devote it."
  },
  {
    "word": "diagram",
    "phonetic": "/daiegram/",
    "root": "diagram (图解 图表 简图)",
    "meaning": "图解，图表，简图",
    "example": "I like the diagram."
  },
  {
    "word": "dial",
    "phonetic": "/daiel/",
    "root": "dial (钟面 拨号盘 vt.拨)",
    "meaning": "钟面；拨号盘 vt.拨",
    "example": "I dial it."
  },
  {
    "word": "dialect",
    "phonetic": "/daielekt/",
    "root": "dialect (方言 土语 地方话)",
    "meaning": "方言，土语，地方话",
    "example": "This is the dialect."
  },
  {
    "word": "dialog",
    "phonetic": "/daielrg/",
    "root": "dialog (对话 对白)",
    "meaning": "对话，对白",
    "example": "Look at the dialog."
  },
  {
    "word": "diameter",
    "phonetic": "/daiamite/",
    "root": "diameter (直径)",
    "meaning": "直径",
    "example": "I can see the diameter."
  },
  {
    "word": "diamond",
    "phonetic": "/daiemend/",
    "root": "diamond (金钢石 钻石 菱形)",
    "meaning": "金钢石，钻石；菱形",
    "example": "Look at the diamond."
  },
  {
    "word": "diary",
    "phonetic": "/daieri/",
    "root": "diary (日记 日记簿)",
    "meaning": "日记，日记簿",
    "example": "I like the diary."
  },
  {
    "word": "dictate",
    "phonetic": "/dikteit/",
    "root": "词根 dict(说)",
    "meaning": "&vi.口授；命令",
    "example": "I dictate it."
  },
  {
    "word": "dictation",
    "phonetic": "/dikteifen/",
    "root": "词根 dict(说)",
    "meaning": "口授笔录，听写",
    "example": "I like the dictation."
  },
  {
    "word": "dictionary",
    "phonetic": "/dikfeneri/",
    "root": "词根 dict(说)",
    "meaning": "词典，字典",
    "example": "This is the dictionary."
  },
  {
    "word": "die",
    "phonetic": "/dai/",
    "root": "die (死 死亡 灭亡)",
    "meaning": "死，死亡；灭亡",
    "example": "Flowers die in winter."
  },
  {
    "word": "differ",
    "phonetic": "/dife/",
    "root": "differ (不同 相异)",
    "meaning": "不同，相异",
    "example": "You can differ it."
  },
  {
    "word": "difference",
    "phonetic": "/difrens/",
    "root": "differ(相异有区别) + -ence(名词（性质/状态）)",
    "meaning": "差别；差；分歧",
    "example": "I can see the difference."
  },
  {
    "word": "different",
    "phonetic": "/difrent/",
    "root": "differ(相异有区别) + -ent(...的/人/物)",
    "meaning": "差异的；各种的",
    "example": "This is very different."
  },
  {
    "word": "difficult",
    "phonetic": "/difikelt/",
    "root": "difficult (困难的 难对付的)",
    "meaning": "困难的；难对付的",
    "example": "It looks difficult."
  },
  {
    "word": "difficulty",
    "phonetic": "/difikelti/",
    "root": "difficulty (困难 难事 困境)",
    "meaning": "困难；难事；困境",
    "example": "I like the difficulty."
  },
  {
    "word": "dig",
    "phonetic": "/dig/",
    "root": "dig (掘 挖 采掘)",
    "meaning": "掘，挖；采掘",
    "example": "You can dig it."
  },
  {
    "word": "digest",
    "phonetic": "/didvest,daidvest/",
    "root": "digest (消化 领会 n.文摘)",
    "meaning": "消化；领会 n.文摘",
    "example": "I digest it."
  },
  {
    "word": "digital",
    "phonetic": "/didvitl/",
    "root": "digital (数字的 计数的)",
    "meaning": "数字的，计数的",
    "example": "It is very digital."
  },
  {
    "word": "dim",
    "phonetic": "/dim/",
    "root": "dim (昏暗的 朦胧的)",
    "meaning": "昏暗的；朦胧的",
    "example": "It is very dim."
  },
  {
    "word": "dimension",
    "phonetic": "/d'menʃn/",
    "root": "dimension (尺寸 尺度 面积)",
    "meaning": "尺寸，尺度；面积",
    "example": "This is the dimension."
  },
  {
    "word": "dinner",
    "phonetic": "/dine/",
    "root": "dinner (正餐 主餐 宴会)",
    "meaning": "正餐，主餐；宴会",
    "example": "This is the dinner."
  },
  {
    "word": "dip",
    "phonetic": "/dip/",
    "root": "dip (浸 蘸 vi.浸一浸)",
    "meaning": "浸，蘸 vi.浸一浸",
    "example": "Please dip it."
  },
  {
    "word": "direct",
    "phonetic": "/direkt/",
    "root": "direct (直接的 直率的)",
    "meaning": "直接的；直率的",
    "example": "This is very direct."
  },
  {
    "word": "direction",
    "phonetic": "/direkfen/",
    "root": "direction (方向 方位 指导)",
    "meaning": "方向，方位；指导",
    "example": "I like the direction."
  },
  {
    "word": "directly",
    "phonetic": "/direktli/",
    "root": "direct(/ vt. 直接的直达的) + -ly(副词（...地）)",
    "meaning": "直接地；立即",
    "example": "They worked directly."
  },
  {
    "word": "director",
    "phonetic": "/direkte/",
    "root": "direct(/ vt. 直接的直达的) + -or(人/物)",
    "meaning": "指导者；理事；导演",
    "example": "Look at the director."
  },
  {
    "word": "dirt",
    "phonetic": "/de:t/",
    "root": "dirt (尘 土 污物 污垢)",
    "meaning": "尘，土；污物，污垢",
    "example": "I like the dirt."
  },
  {
    "word": "dirty",
    "phonetic": "/de:ti/",
    "root": "dirty (脏的 下流的)",
    "meaning": "脏的；下流的",
    "example": "It looks dirty."
  },
  {
    "word": "disadvantage",
    "phonetic": "/disedva:ntidv/",
    "root": "dis-(不/分离) + advantage(优点 好处)",
    "meaning": "不利，不利地位 disagree/disgri:/vi.有分歧；不一致",
    "example": "I can see the disadvantage."
  },
  {
    "word": "disappear",
    "phonetic": "/dispie/",
    "root": "dis-(不/分离) + appear(出现露面)",
    "meaning": "不见，失踪；消失",
    "example": "The sun disappeared behind clouds."
  },
  {
    "word": "disappoint",
    "phonetic": "/disprint/",
    "root": "dis-(不/分离) + appoint(任命委任安排确定（时间地)",
    "meaning": "使失望，使受挫折",
    "example": "Please disappoint it."
  },
  {
    "word": "disaster",
    "phonetic": "/diza:ste/",
    "root": "disaster (灾难 灾祸 天灾)",
    "meaning": "灾难，灾祸；天灾",
    "example": "I can see the disaster."
  },
  {
    "word": "disk",
    "phonetic": "/disk/",
    "root": "disk (圆盘 唱片 磁盘)",
    "meaning": "圆盘，唱片；磁盘",
    "example": "I can see the disk."
  },
  {
    "word": "disc",
    "phonetic": "/disk/",
    "root": "disc (圆盘 唱片 磁盘)",
    "meaning": "圆盘，唱片；磁盘",
    "example": "I can see the disc."
  },
  {
    "word": "discard",
    "phonetic": "/diska:d/",
    "root": "dis-(不/分离) + card(纸牌 卡片)",
    "meaning": "丢弃，抛弃，遗弃",
    "example": "You can discard it."
  },
  {
    "word": "discharge",
    "phonetic": "/distfa:dv/",
    "root": "dis-(不/分离) + charge(要求收费索价将(电池)充)",
    "meaning": "释放；排出n.释放",
    "example": "You can discharge it."
  },
  {
    "word": "discipline",
    "phonetic": "/disiplin/",
    "root": "discipline (纪律 训练 vt.训练)",
    "meaning": "纪律；训练 vt.训练",
    "example": "Look at the discipline."
  },
  {
    "word": "discourage",
    "phonetic": "/diskqridv/",
    "root": "dis-(不/分离) + courage(勇气 胆略)",
    "meaning": "使泄气，使灰心",
    "example": "I discourage it."
  },
  {
    "word": "discover",
    "phonetic": "/diskqve/",
    "root": "dis-(不/分离) + cover(覆盖)",
    "meaning": "发现；暴露，显示",
    "example": "We discover it."
  },
  {
    "word": "discovery",
    "phonetic": "/diskqveri/",
    "root": "discovery (发现 被发现的事物)",
    "meaning": "发现；被发现的事物",
    "example": "Look at the discovery."
  },
  {
    "word": "discuss",
    "phonetic": "/diskqs/",
    "root": "discuss (讨论 谈论 论述)",
    "meaning": "讨论，谈论；论述",
    "example": "I discuss it."
  },
  {
    "word": "discussion",
    "phonetic": "/diskqfen/",
    "root": "discussion (讨论 谈论 论述)",
    "meaning": "讨论，谈论；论述",
    "example": "Look at the discussion."
  },
  {
    "word": "disease",
    "phonetic": "/dizi:z/",
    "root": "dis-(不/分离) + ease(减轻缓解（难度或严重程度)",
    "meaning": "病，疾病；病害",
    "example": "Look at the disease."
  },
  {
    "word": "disgust",
    "phonetic": "/disgqst/",
    "root": "disgust (厌恶 憎恶)",
    "meaning": "厌恶，憎恶",
    "example": "I can see the disgust."
  },
  {
    "word": "dish",
    "phonetic": "/dif/",
    "root": "dish (碟 盘子 菜肴)",
    "meaning": "碟，盘子；菜肴",
    "example": "This is the dish."
  },
  {
    "word": "dislike",
    "phonetic": "/dislaik/",
    "root": "dis-(不/分离) + like(喜欢)",
    "meaning": "&n.不喜爱，厌恶",
    "example": "We dislike it."
  },
  {
    "word": "dismiss",
    "phonetic": "/dismis/",
    "root": "dis-(不/分离) + miss(错过)",
    "meaning": "不再考虑；解雇",
    "example": "You can dismiss it."
  },
  {
    "word": "disorder",
    "phonetic": "/disr:de/",
    "root": "dis-(不/分离) + order(顺序)",
    "meaning": "混乱，杂乱；骚乱",
    "example": "Look at the disorder."
  },
  {
    "word": "display",
    "phonetic": "/displei/",
    "root": "dis-(不/分离) + play(玩)",
    "meaning": "陈列，展览；显示",
    "example": "You can display it."
  },
  {
    "word": "disposal",
    "phonetic": "/dispeuzel/",
    "root": "disposal (丢掉 处理 销毁)",
    "meaning": "丢掉，处理，销毁",
    "example": "I can see the disposal."
  },
  {
    "word": "dispose",
    "phonetic": "/dispeuz/",
    "root": "dispose (去掉 丢掉 销毁 处置)",
    "meaning": "去掉，丢掉；销毁  处置",
    "example": "Please dispose it."
  },
  {
    "word": "dispute",
    "phonetic": "/dispju:t/",
    "root": "dispute (争论 争执 n.争论)",
    "meaning": "争论，争执 n.争论",
    "example": "I dispute it."
  },
  {
    "word": "dissolve",
    "phonetic": "/dizrlv/",
    "root": "dis-(不/分离) + solve(解决 解答)",
    "meaning": "使溶解；解散",
    "example": "We dissolve it."
  },
  {
    "word": "distance",
    "phonetic": "/distens/",
    "root": "distance (距离 间距 远处)",
    "meaning": "距离，间距；远处",
    "example": "I can see the distance."
  },
  {
    "word": "distant",
    "phonetic": "/distent/",
    "root": "distant (在远处的 疏远的)",
    "meaning": "在远处的，疏远的",
    "example": "This is very distant."
  },
  {
    "word": "distinct",
    "phonetic": "/distinkt/",
    "root": "distinct (与其他不同的)",
    "meaning": "与其他不同的",
    "example": "It is very distinct."
  },
  {
    "word": "distinction",
    "phonetic": "/distinkfen/",
    "root": "distinction (差别 不同 区分)",
    "meaning": "差别，不同，区分",
    "example": "Look at the distinction."
  },
  {
    "word": "distinguish",
    "phonetic": "/distingwif/",
    "root": "distinguish (区别 辨别 认别)",
    "meaning": "区别，辨别，认别",
    "example": "We distinguish it."
  },
  {
    "word": "distress",
    "phonetic": "/distres/",
    "root": "distress (忧虑 悲伤 不幸)",
    "meaning": "忧虑，悲伤；不幸",
    "example": "I can see the distress."
  },
  {
    "word": "distribute",
    "phonetic": "/distribju:t/",
    "root": "dis-(不/分离) + tribute(贡物 献礼 贡献)",
    "meaning": "分发，分送；分布",
    "example": "We distribute it."
  },
  {
    "word": "distribution",
    "phonetic": "/distribju:fen/",
    "root": "distribution (分发 分配 分布 dis)",
    "meaning": "分发，分配；分布 district/distrikt/n.区；地区，区域",
    "example": "Look at the distribution."
  },
  {
    "word": "disturb",
    "phonetic": "/diste:b/",
    "root": "disturb (打扰 扰乱 弄乱)",
    "meaning": "打扰，扰乱；弄乱",
    "example": "Please disturb it."
  },
  {
    "word": "ditch",
    "phonetic": "/ditf/",
    "root": "ditch (沟 沟渠 渠道)",
    "meaning": "沟，沟渠，渠道",
    "example": "Look at the ditch."
  },
  {
    "word": "dive",
    "phonetic": "/daiv/",
    "root": "dive (跳水 潜水 俯冲)",
    "meaning": "跳水；潜水；俯冲",
    "example": "I dive it."
  },
  {
    "word": "diverse",
    "phonetic": "/daive:s/",
    "root": "diverse (不一样的 相异的)",
    "meaning": "不一样的，相异的",
    "example": "I diverse it."
  },
  {
    "word": "divide",
    "phonetic": "/divaid/",
    "root": "divide (分 分配 分开)",
    "meaning": "分；分配；分开",
    "example": "We divide it."
  },
  {
    "word": "division",
    "phonetic": "/diviven/",
    "root": "division (分 分配 除法)",
    "meaning": "分，分配；除法",
    "example": "I can see the division."
  },
  {
    "word": "divorce",
    "phonetic": "/divr:s/",
    "root": "divorce (离婚 离异 vi.离婚)",
    "meaning": "离婚，离异 vi.离婚",
    "example": "You can divorce it."
  },
  {
    "word": "do",
    "phonetic": "/du:,du/",
    "root": "do (vt.做 干 办)",
    "meaning": "v.vt.做，干，办",
    "example": "I do my homework."
  },
  {
    "word": "doctor",
    "phonetic": "/drkte/",
    "root": "doctor (医生 医师 博士)",
    "meaning": "医生，医师；博士",
    "example": "I like the doctor."
  },
  {
    "word": "document",
    "phonetic": "/drkjument/",
    "root": "document (公文 文件 证件)",
    "meaning": "公文，文件；证件",
    "example": "I like the document."
  },
  {
    "word": "dog",
    "phonetic": "/drg/",
    "root": "dog (狗 犬 犬科动物)",
    "meaning": "狗，犬，犬科动物",
    "example": "Look at the dog."
  },
  {
    "word": "dollar",
    "phonetic": "/drle/",
    "root": "dollar (元(货币单位))",
    "meaning": "元(货币单位)",
    "example": "Look at the dollar."
  },
  {
    "word": "domestic",
    "phonetic": "/dmestik/",
    "root": "domestic (本国的 家庭的)",
    "meaning": "本国的；家庭的",
    "example": "It looks domestic."
  },
  {
    "word": "donkey",
    "phonetic": "/drnki/",
    "root": "donkey (驴 笨蛋)",
    "meaning": "驴；笨蛋",
    "example": "Look at the donkey."
  },
  {
    "word": "door",
    "phonetic": "/dr:/",
    "root": "door (门 通道 一家)",
    "meaning": "门，通道； 一家",
    "example": "This is the door."
  },
  {
    "word": "dorm",
    "phonetic": "/dr:m/",
    "root": "dorm (宿舍)",
    "meaning": "宿舍",
    "example": "This is the dorm."
  },
  {
    "word": "dormitory",
    "phonetic": "/dr:mitri/",
    "root": "dormitory (集体寝室 宿舍)",
    "meaning": "集体寝室；宿舍",
    "example": "I can see the dormitory."
  },
  {
    "word": "dose",
    "phonetic": "/deus/",
    "root": "dose (剂量 用量 一剂)",
    "meaning": "剂量，用量； 一剂",
    "example": "I can see the dose."
  },
  {
    "word": "dot",
    "phonetic": "/drt/",
    "root": "dot (点 圆点 vt.打点于)",
    "meaning": "点，圆点 vt.打点于",
    "example": "I can see the dot."
  },
  {
    "word": "double",
    "phonetic": "/dqbl/",
    "root": "double (两倍的 双的)",
    "meaning": "两倍的；双的",
    "example": "This is very double."
  },
  {
    "word": "doubt",
    "phonetic": "/daut/",
    "root": "doubt (怀疑 疑虑 vt.怀疑)",
    "meaning": "怀疑；疑虑 vt.怀疑",
    "example": "Look at the doubt."
  },
  {
    "word": "doubtful",
    "phonetic": "/dautful/",
    "root": "doubt(& v. 怀疑疑惑) + -ful(充满...的)",
    "meaning": "难以预测的；怀疑的",
    "example": "This is very doubtful."
  },
  {
    "word": "down",
    "phonetic": "/daun/",
    "root": "down (向下 在下面)",
    "meaning": "向下，在下面",
    "example": "Sit down, please."
  },
  {
    "word": "downstairs",
    "phonetic": "/daunstzez/",
    "root": "downstairs (在楼下 a.楼下的)",
    "meaning": "在楼下 a.楼下的",
    "example": "It is very downstairs."
  },
  {
    "word": "downward",
    "phonetic": "/daunwed/",
    "root": "down(向下) + -ward(向...)",
    "meaning": "向下的ad.向下地",
    "example": "They worked downward."
  },
  {
    "word": "dozen",
    "phonetic": "/dqzn/",
    "root": "dozen (一打 十二个)",
    "meaning": "一打，十二个",
    "example": "Look at the dozen."
  },
  {
    "word": "draft",
    "phonetic": "/dra:ft/",
    "root": "draft (草稿 汇票 vt.起草)",
    "meaning": "草稿；汇票 vt.起草",
    "example": "I can see the draft."
  },
  {
    "word": "drag",
    "phonetic": "/drag/",
    "root": "drag (拖 拉 拖曳)",
    "meaning": "拖，拉；拖曳",
    "example": "I drag it."
  },
  {
    "word": "drain",
    "phonetic": "/drein/",
    "root": "drain (排去 放水n.耗竭)",
    "meaning": "排去；放水n.耗竭",
    "example": "I drain it."
  },
  {
    "word": "drama",
    "phonetic": "/dra:me/",
    "root": "drama (一出戏剧 剧本)",
    "meaning": "一出戏剧，剧本",
    "example": "I like the drama."
  },
  {
    "word": "dramatic",
    "phonetic": "/drmatik/",
    "root": "dramatic (引人注目的 戏剧的)",
    "meaning": "引人注目的，戏剧的",
    "example": "It is dramatic."
  },
  {
    "word": "draw",
    "phonetic": "/drr:/",
    "root": "draw (画 划 拖 拨出)",
    "meaning": "画，划；拖；拨出",
    "example": "I draw it."
  },
  {
    "word": "drawer",
    "phonetic": "/drr:/",
    "root": "draw(画 绘制) + -er(人/物/工具)",
    "meaning": "抽 屉",
    "example": "I can see the drawer."
  },
  {
    "word": "drawing",
    "phonetic": "/drr:in/",
    "root": "drawing (图画 素描 绘图)",
    "meaning": "图画，素描；绘图",
    "example": "This is the drawing."
  },
  {
    "word": "dream",
    "phonetic": "/dri:m/",
    "root": "dream (梦 梦想 vi.做梦)",
    "meaning": "梦；梦想 vi.做梦",
    "example": "I like the dream."
  },
  {
    "word": "dress",
    "phonetic": "/dres/",
    "root": "dress (女服 童装 服装)",
    "meaning": "女服，童装；服装",
    "example": "I like the dress."
  },
  {
    "word": "drift",
    "phonetic": "/drift/",
    "root": "drift (漂流 漂泊 n.漂流)",
    "meaning": "漂流，漂泊 n.漂流",
    "example": "We drift it."
  },
  {
    "word": "drill",
    "phonetic": "/dril/",
    "root": "drill (钻头 操练 vi.钻孔)",
    "meaning": "钻头；操练 vi.钻孔",
    "example": "I like the drill."
  },
  {
    "word": "drink",
    "phonetic": "/drink/",
    "root": "drink (饮 vi.喝 n.饮料)",
    "meaning": "饮 vi.喝 n.饮料",
    "example": "I drink water."
  },
  {
    "word": "drip",
    "phonetic": "/drip/",
    "root": "drip (滴下 漏水 n.水滴)",
    "meaning": "滴下；漏水 n.水滴",
    "example": "We drip it."
  },
  {
    "word": "drive",
    "phonetic": "/draiv/",
    "root": "drive (驾驶 打入 驱)",
    "meaning": "驾驶；打入；驱",
    "example": "You can drive it."
  },
  {
    "word": "driver",
    "phonetic": "/draive/",
    "root": "driver (驾驶员 司机)",
    "meaning": "驾驶员，司机",
    "example": "Look at the driver."
  },
  {
    "word": "drop",
    "phonetic": "/drrp/",
    "root": "drop (使落下 降低)",
    "meaning": "使落下；降低",
    "example": "I like the drop."
  },
  {
    "word": "drown",
    "phonetic": "/draun/",
    "root": "drown (淹死 溺死)",
    "meaning": "淹死，溺死",
    "example": "I drown it."
  },
  {
    "word": "drug",
    "phonetic": "/drqg/",
    "root": "drug (药 药物 药材)",
    "meaning": "药，药物，药材",
    "example": "Look at the drug."
  },
  {
    "word": "drum",
    "phonetic": "/drqm/",
    "root": "drum (鼓 鼓状物 圆桶)",
    "meaning": "鼓；鼓状物，圆桶",
    "example": "This is the drum."
  },
  {
    "word": "drunk",
    "phonetic": "/drqnk/",
    "root": "drunk (醉的 陶醉的)",
    "meaning": "醉的；陶醉的",
    "example": "It is very drunk."
  },
  {
    "word": "dry",
    "phonetic": "/drai/",
    "root": "dry (干的 干燥的)",
    "meaning": "干的，干燥的",
    "example": "It is dry."
  },
  {
    "word": "duck",
    "phonetic": "/dqk/",
    "root": "duck (鸭 雌鸭 鸭肉)",
    "meaning": "鸭，雌鸭；鸭肉",
    "example": "I can see the duck."
  },
  {
    "word": "due",
    "phonetic": "/dju:/",
    "root": "due (预期的 应给的)",
    "meaning": "预期的；应给的",
    "example": "It is very due."
  },
  {
    "word": "dull",
    "phonetic": "/dql/",
    "root": "dull (枯燥的 不鲜明的)",
    "meaning": "枯燥的；不鲜明的",
    "example": "This is very dull."
  },
  {
    "word": "dumb",
    "phonetic": "/dʌm/",
    "root": "dumb (哑的 无言的)",
    "meaning": "哑的；无言的",
    "example": "It looks dumb."
  },
  {
    "word": "dump",
    "phonetic": "/dqmp/",
    "root": "dump (倾卸 倾倒 倾销)",
    "meaning": "倾卸，倾倒；倾销",
    "example": "I dump it."
  },
  {
    "word": "durable",
    "phonetic": "/djuerebl/",
    "root": "词根 dur(持久)",
    "meaning": "耐久的，耐用的",
    "example": "It is durable."
  },
  {
    "word": "duration",
    "phonetic": "/djureifen/",
    "root": "词根 dur(持久)",
    "meaning": "持续时间，持久",
    "example": "Look at the duration."
  },
  {
    "word": "during",
    "phonetic": "/djuerin/",
    "root": "词根 dur(持久)",
    "meaning": "在 …期间",
    "example": "It rained during the night."
  },
  {
    "word": "dusk",
    "phonetic": "/dqsk/",
    "root": "dusk (薄暮 黄昏 幽暗)",
    "meaning": "薄暮，黄昏，幽暗",
    "example": "I can see the dusk."
  },
  {
    "word": "dust",
    "phonetic": "/dqst/",
    "root": "dust (尘土 灰尘)",
    "meaning": "尘土，灰尘",
    "example": "This is the dust."
  },
  {
    "word": "duty",
    "phonetic": "/dju:ti/",
    "root": "duty (职责 责任 税)",
    "meaning": "职责；责任；税",
    "example": "This is the duty."
  },
  {
    "word": "dye",
    "phonetic": "/dai/",
    "root": "dye (染 n.染料 染色)",
    "meaning": "染 n.染料；染色",
    "example": "I dye it."
  },
  {
    "word": "dynamic",
    "phonetic": "/dainamik/",
    "root": "dynamic (有活力的 动力的)",
    "meaning": "有活力的；动力的",
    "example": "It is dynamic."
  },
  {
    "word": "each",
    "phonetic": "/i:tʃ/",
    "root": "each (各 各自 a.各)",
    "meaning": "各，各自 a.各",
    "example": "She spoke each."
  },
  {
    "word": "eager",
    "phonetic": "/'i:gə/",
    "root": "eager (渴望的 热切的)",
    "meaning": "渴望的，热切的",
    "example": "It is very eager."
  },
  {
    "word": "eagle",
    "phonetic": "/'i:gl/",
    "root": "eagle (鹰)",
    "meaning": "鹰",
    "example": "Look at the eagle."
  },
  {
    "word": "ear",
    "phonetic": "/iə/",
    "root": "ear (耳朵 听力 听觉)",
    "meaning": "耳朵；听力，听觉",
    "example": "This is the ear."
  },
  {
    "word": "early",
    "phonetic": "/'ə :li/",
    "root": "ear(耳朵) + -ly(副词（...地）)",
    "meaning": "早 a.早的，早期的",
    "example": "I get up early."
  },
  {
    "word": "earn",
    "phonetic": "/ɔ :n/",
    "root": "earn (赚得 挣得 获得)",
    "meaning": "赚得，挣得；获得",
    "example": "I earn it."
  },
  {
    "word": "earnest",
    "phonetic": "/'ɔ :nist/",
    "root": "earnest (认真的 诚恳的)",
    "meaning": "认真的，诚恳的",
    "example": "It looks earnest."
  },
  {
    "word": "earth",
    "phonetic": "/ɔ :0/",
    "root": "ear(耳朵) + -th(名词（性质）)",
    "meaning": "地球；陆地，地面",
    "example": "This is the earth."
  },
  {
    "word": "earthquake",
    "phonetic": "/'ə :θkweik/",
    "root": "earthquake (地震 大震荡)",
    "meaning": "地震；大震荡",
    "example": "I can see the earthquake."
  },
  {
    "word": "ease",
    "phonetic": "/i:z/",
    "root": "ease (容易 舒适 vt.缓和)",
    "meaning": "容易，舒适 vt.缓和",
    "example": "You can ease it."
  },
  {
    "word": "east",
    "phonetic": "/i:st/",
    "root": "east (东 东部 ad.在东方)",
    "meaning": "东；东部 ad.在东方",
    "example": "This is very east."
  },
  {
    "word": "eastern",
    "phonetic": "/'i:ston/",
    "root": "eastern (东方的 朝东的)",
    "meaning": "东方的；朝东的",
    "example": "It is very eastern."
  },
  {
    "word": "easy",
    "phonetic": "/'i:zi/",
    "root": "easy (容易的 安逸的)",
    "meaning": "容易的；安逸的",
    "example": "It looks easy."
  },
  {
    "word": "eat",
    "phonetic": "/i:t/",
    "root": "eat (吃 喝 vi.吃饭)",
    "meaning": "吃，喝 vi.吃饭",
    "example": "I eat an apple."
  },
  {
    "word": "echo",
    "phonetic": "/'ekou/",
    "root": "echo (回声 反响 vi.重复)",
    "meaning": "回声，反响 vi.重复",
    "example": "I can see the echo."
  },
  {
    "word": "economical",
    "phonetic": "/i:kə'nɔmikə l/",
    "root": "economical (节约的 经济学的 eco)",
    "meaning": "节约的；经济学的 economy/ i(:)'konɔmi/ n.经济；节约，节省",
    "example": "It is very economical."
  },
  {
    "word": "edge",
    "phonetic": "/ed3/",
    "root": "edge (边缘 边 刀口)",
    "meaning": "边缘，边；刀口",
    "example": "I can see the edge."
  },
  {
    "word": "edition",
    "phonetic": "/i'diʃən/",
    "root": "edition (版 版本 版次)",
    "meaning": "版，版本，版次",
    "example": "This is the edition."
  },
  {
    "word": "editor",
    "phonetic": "/'editə/",
    "root": "edit(编辑 编纂 校订) + -or(人/物)",
    "meaning": "编辑，编者，校订者",
    "example": "I can see the editor."
  },
  {
    "word": "educate",
    "phonetic": "/'edju(:)keit/",
    "root": "educate (教育 培养 训练)",
    "meaning": "教育；培养；训练",
    "example": "We educate it."
  },
  {
    "word": "education",
    "phonetic": "/edju:'keiʃon/",
    "root": "education (教育 训导 教育学)",
    "meaning": "教育；训导；教育学",
    "example": "Look at the education."
  },
  {
    "word": "effect",
    "phonetic": "/i'fekt/",
    "root": "effect (结果 效果 效力)",
    "meaning": "结果；效果，效力",
    "example": "I can see the effect."
  },
  {
    "word": "effective",
    "phonetic": "/i'fektiv/",
    "root": "effect(效果作用) + -ive(有...性质的)",
    "meaning": "有效的；有影响的",
    "example": "It is effective."
  },
  {
    "word": "efficiency",
    "phonetic": "/i'fiʃonsi/",
    "root": "efficiency (效率 功效 效能)",
    "meaning": "效率；功效，效能",
    "example": "I can see the efficiency."
  },
  {
    "word": "efficient",
    "phonetic": "/i'fiʃont/",
    "root": "efficient (效率高的 有能力的)",
    "meaning": "效率高的，有能力的",
    "example": "This is very efficient."
  },
  {
    "word": "effort",
    "phonetic": "/'efot/",
    "root": "effort (努力 努力的成果)",
    "meaning": "努力；努力的成果",
    "example": "Look at the effort."
  },
  {
    "word": "egg",
    "phonetic": "/eg/",
    "root": "egg (蛋 鸡蛋 卵)",
    "meaning": "蛋，鸡蛋，卵",
    "example": "I can see the egg."
  },
  {
    "word": "eight",
    "phonetic": "/eit/",
    "root": "eight (八 八个 第八)",
    "meaning": "八，八个，第八",
    "example": "There are eight apples."
  },
  {
    "word": "eighteen",
    "phonetic": "/'ei'ti:n/",
    "root": "eighteen (十八 十八个)",
    "meaning": "十八，十八个",
    "example": "She is eighteen."
  },
  {
    "word": "eighth",
    "phonetic": "/eitθ/",
    "root": "eighth (第八 n.八分之一)",
    "meaning": "第八 n.八分之一",
    "example": "This is the eighth day."
  },
  {
    "word": "eighty",
    "phonetic": "/'eiti/",
    "root": "eighty (八十 八十个)",
    "meaning": "八十，八十个",
    "example": "He is eighty years old."
  },
  {
    "word": "either",
    "phonetic": "/‘aiðo,'i:ðo/",
    "root": "either ((两者)任何一个)",
    "meaning": "(两者)任何一个",
    "example": "She spoke either."
  },
  {
    "word": "elaborate",
    "phonetic": "/i'læborit/",
    "root": "elaborate (复杂的 精心制作的)",
    "meaning": "复杂的；精心制作的",
    "example": "It is elaborate."
  },
  {
    "word": "elastic",
    "phonetic": "/i'læstik/",
    "root": "elastic (松紧带 a.有弹性的)",
    "meaning": "松紧带 a.有弹性的",
    "example": "I can see the elastic."
  },
  {
    "word": "elder",
    "phonetic": "/'eldə/",
    "root": "elder (年龄较大的 n.长者)",
    "meaning": "年龄较大的 n.长者",
    "example": "This is the elder."
  },
  {
    "word": "elect",
    "phonetic": "/i'lekt/",
    "root": "elect (选举 推选 选择)",
    "meaning": "选举，推选；选择",
    "example": "Please elect it."
  },
  {
    "word": "election",
    "phonetic": "/i'lekʃən/",
    "root": "election (选举 选择权 当选)",
    "meaning": "选举，选择权；当选",
    "example": "I can see the election."
  },
  {
    "word": "electric",
    "phonetic": "/i'lektrik/",
    "root": "electric (电的 电动的)",
    "meaning": "电的，电动的",
    "example": "This is very electric."
  },
  {
    "word": "electrical",
    "phonetic": "/i'lektrikə l/",
    "root": "electric(电的) + -al(...的)",
    "meaning": "电的，电气科学的",
    "example": "It is very electrical."
  },
  {
    "word": "electricity",
    "phonetic": "/ilek'trisiti/",
    "root": "electric(电的) + -ity(名词（性质/状态）)",
    "meaning": "电，电学；电流",
    "example": "I can see the electricity."
  },
  {
    "word": "electron",
    "phonetic": "/i'lektrɔn/",
    "root": "electron (电子)",
    "meaning": "电子",
    "example": "This is the electron."
  },
  {
    "word": "electronic",
    "phonetic": "/ilek'tronik/",
    "root": "electron(电子) + -ic(...的)",
    "meaning": "电子的",
    "example": "It is very electronic."
  },
  {
    "word": "element",
    "phonetic": "/'elimont/",
    "root": "element (成分 要素 元素)",
    "meaning": "成分；要素；元素",
    "example": "Look at the element."
  },
  {
    "word": "elementary",
    "phonetic": "/eli'mentəri/",
    "root": "element(成分 要素 元素) + -ary(...的/场所)",
    "meaning": "基本的；初级的",
    "example": "It is very elementary."
  },
  {
    "word": "elephant",
    "phonetic": "/'elifənt/",
    "root": "elephant (象)",
    "meaning": "象",
    "example": "I can see the elephant."
  },
  {
    "word": "elevator",
    "phonetic": "/'eliveitə/",
    "root": "elevator (电梯 升降机)",
    "meaning": "电梯；升降机",
    "example": "This is the elevator."
  },
  {
    "word": "eleven",
    "phonetic": "/i'levn/",
    "root": "eleven (十一 十一个)",
    "meaning": "十一，十一个",
    "example": "There are eleven players."
  },
  {
    "word": "eliminate",
    "phonetic": "/i'limineit/",
    "root": "eliminate (消灭 消除 排除)",
    "meaning": "消灭，消除，排除",
    "example": "You can eliminate it."
  },
  {
    "word": "else",
    "phonetic": "/els/",
    "root": "else (其它 另外 a.别的)",
    "meaning": "其它，另外 a.别的",
    "example": "She spoke else."
  },
  {
    "word": "elsewhere",
    "phonetic": "/els'weə/",
    "root": "elsewhere (在别处 向别处)",
    "meaning": "在别处，向别处",
    "example": "They worked elsewhere."
  },
  {
    "word": "embarrass",
    "phonetic": "/im'bærə s/",
    "root": "embarrass (使窘迫 使为难)",
    "meaning": "使窘迫，使为难",
    "example": "You can embarrass it."
  },
  {
    "word": "embrace",
    "phonetic": "/im'breis/",
    "root": "embrace (拥抱 包括 包围)",
    "meaning": "拥抱；包括；包围",
    "example": "Please embrace it."
  },
  {
    "word": "emerge",
    "phonetic": "/i'mɔ :d3/",
    "root": "emerge (出现 涌现 冒出)",
    "meaning": "出现，涌现；冒出",
    "example": "Please emerge it."
  },
  {
    "word": "emergency",
    "phonetic": "/i'mɔ :dsonsi/",
    "root": "emergency (紧急情况 突然事件)",
    "meaning": "紧急情况，突然事件",
    "example": "I can see the emergency."
  },
  {
    "word": "emit",
    "phonetic": "/i'mit/",
    "root": "emit (散发 发射 发表)",
    "meaning": "散发；发射；发表",
    "example": "Please emit it."
  },
  {
    "word": "emotion",
    "phonetic": "/i'moufən/",
    "root": "emotion (情感 感情 激动)",
    "meaning": "情感，感情；激动",
    "example": "I like the emotion."
  },
  {
    "word": "emotional",
    "phonetic": "/i'mouʃonl/",
    "root": "emotion(情感 感情 激动) + -al(...的)",
    "meaning": "感情的，情绪的",
    "example": "It looks emotional."
  },
  {
    "word": "emperor",
    "phonetic": "/'empərə/",
    "root": "emperor (皇帝)",
    "meaning": "皇帝",
    "example": "Look at the emperor."
  },
  {
    "word": "emphasis",
    "phonetic": "/'emfosis/",
    "root": "emphasis (强调 重点 重要性)",
    "meaning": "强调，重点，重要性",
    "example": "Look at the emphasis."
  },
  {
    "word": "emphasize",
    "phonetic": "/'emfəsaiz/",
    "root": "emphasize (强调 着重)",
    "meaning": "强调，着重",
    "example": "You can emphasize it."
  },
  {
    "word": "empire",
    "phonetic": "/'empaiə/",
    "root": "empire (帝国)",
    "meaning": "帝国",
    "example": "Look at the empire."
  },
  {
    "word": "employ",
    "phonetic": "/im'ploi/",
    "root": "employ (雇用 用 使忙于)",
    "meaning": "雇用；用；使忙于",
    "example": "You can employ it."
  },
  {
    "word": "employee",
    "phonetic": "/emploi'i:/",
    "root": "employ(雇佣) + -ee(被...的人)",
    "meaning": "受雇者，雇员，雇工",
    "example": "This is the employee."
  },
  {
    "word": "employer",
    "phonetic": "/im'ploiə/",
    "root": "employ(雇佣) + -er(人/物/工具)",
    "meaning": "雇佣者，雇主",
    "example": "I like the employer."
  },
  {
    "word": "employment",
    "phonetic": "/im'ploimont/",
    "root": "employ(雇佣) + -ment(名词（行为/结果）)",
    "meaning": "工业；雇用；使用",
    "example": "Look at the employment."
  },
  {
    "word": "empty",
    "phonetic": "/'empti/",
    "root": "empty (空的 空洞的)",
    "meaning": "空的；空洞的",
    "example": "This is very empty."
  },
  {
    "word": "enable",
    "phonetic": "/i'neibl/",
    "root": "enable (使能够 使可能)",
    "meaning": "使能够，使可能",
    "example": "Please enable it."
  },
  {
    "word": "enclose",
    "phonetic": "/in'klouz/",
    "root": "enclose (围住 圈起 附上)",
    "meaning": "围住，圈起；附上",
    "example": "Please enclose it."
  },
  {
    "word": "encounter",
    "phonetic": "/in'kauntə/",
    "root": "encounter (遭遇 遇到 n.遭遇)",
    "meaning": "遭遇，遇到 n.遭遇",
    "example": "Please encounter it."
  },
  {
    "word": "encourage",
    "phonetic": "/in'kArid3/",
    "root": "encourage (鼓励 支持 助长)",
    "meaning": "鼓励，支持，助长",
    "example": "We encourage it."
  },
  {
    "word": "end",
    "phonetic": "/end/",
    "root": "end (末端 目标 vt.结束)",
    "meaning": "末端；目标 vt.结束",
    "example": "I like the end."
  },
  {
    "word": "ending",
    "phonetic": "/'ending/",
    "root": "ending (结尾 结局 死亡)",
    "meaning": "结尾，结局；死亡",
    "example": "I like the ending."
  },
  {
    "word": "endless",
    "phonetic": "/'endlis/",
    "root": "end(& v 末端 终点 结束) + -less(无...的)",
    "meaning": "无止境的",
    "example": "It is very endless."
  },
  {
    "word": "endure",
    "phonetic": "/in'djuə/",
    "root": "end(& v 末端 终点 结束) + -ure(名词)",
    "meaning": "忍受；容忍",
    "example": "We endure it."
  },
  {
    "word": "enemy",
    "phonetic": "/'enimi/",
    "root": "enemy (敌人 仇敌 敌兵)",
    "meaning": "敌人；仇敌；敌兵",
    "example": "Look at the enemy."
  },
  {
    "word": "energy",
    "phonetic": "/'enod3i/",
    "root": "energy (活力 精力 能)",
    "meaning": "活力；精力；能",
    "example": "Look at the energy."
  },
  {
    "word": "enforce",
    "phonetic": "/in'fɔ :s/",
    "root": "enforce (实施 执行 强制)",
    "meaning": "实施，执行；强制",
    "example": "You can enforce it."
  },
  {
    "word": "engage",
    "phonetic": "/in'geid3/",
    "root": "engage (使从事于 聘用)",
    "meaning": "使从事于；聘用",
    "example": "We engage it."
  },
  {
    "word": "engine",
    "phonetic": "/'endsin/",
    "root": "engine (发动机 引擎 机车)",
    "meaning": "发动机，引擎；机车",
    "example": "This is the engine."
  },
  {
    "word": "engineer",
    "phonetic": "/end3i'niə/",
    "root": "engine(发动机引擎) + -er(人/物/工具)",
    "meaning": "工程师，技师",
    "example": "I like the engineer."
  },
  {
    "word": "engineering",
    "phonetic": "/endsi'niərig/",
    "root": "engineering (工程 工程学)",
    "meaning": "工程，工程学",
    "example": "I like the engineering."
  },
  {
    "word": "enlarge",
    "phonetic": "/in'la:d3/",
    "root": "enlarge (扩大 扩展 放大)",
    "meaning": "扩大，扩展；放大",
    "example": "You can enlarge it."
  },
  {
    "word": "enormous",
    "phonetic": "/i'no:mə s/",
    "root": "enormous (巨大的 庞大的)",
    "meaning": "巨大的，庞大的",
    "example": "It is very enormous."
  },
  {
    "word": "enough",
    "phonetic": "/i'nAf/",
    "root": "enough (足够的 ad.足够地)",
    "meaning": "足够的 ad.足够地",
    "example": "It is very enough."
  },
  {
    "word": "enquire",
    "phonetic": "/in'kwaiə/",
    "root": "enquire (询问)",
    "meaning": "vt. 询问",
    "example": "Please enquire it."
  },
  {
    "word": "ensure",
    "phonetic": "/in'ʃuə/",
    "root": "ensure (保证 保护 赋予)",
    "meaning": "保证；保护；赋予",
    "example": "You can ensure it."
  },
  {
    "word": "entertain",
    "phonetic": "/entə'tein/",
    "root": "entertain (使欢乐 招待)",
    "meaning": "使欢乐；招待",
    "example": "You can entertain it."
  },
  {
    "word": "enthusiasm",
    "phonetic": "/in'θju:ziæzəm/",
    "root": "enthusiasm (热情 热心 热忱 ent)",
    "meaning": "热情，热心，热忱 entitle/ in'taitl/ vt.给 …权利(或资格)",
    "example": "I can see the enthusiasm."
  },
  {
    "word": "entry",
    "phonetic": "/'entri/",
    "root": "entry (入口处 登记 进入)",
    "meaning": "入口处；登记；进入",
    "example": "This is the entry."
  },
  {
    "word": "environment",
    "phonetic": "/in'vaiɔrənmɔnt/",
    "root": "environment (环境 外界 围绕 env)",
    "meaning": "环境，外界；围绕 envy/'envi/ vt.&n.妒忌；羡慕",
    "example": "I like the environment."
  },
  {
    "word": "equal",
    "phonetic": "/'i:kwə l/",
    "root": "词根 equ(相等)",
    "meaning": "相等的；平等的",
    "example": "It is very equal."
  },
  {
    "word": "equality",
    "phonetic": "/i(:)'kwoliti/",
    "root": "equal(平等的 vt.等于使等于) + -ity(名词（性质/状态）)",
    "meaning": "等同，平等；相等",
    "example": "This is the equality."
  },
  {
    "word": "equation",
    "phonetic": "/i'kweifon/",
    "root": "词根 equ(相等)",
    "meaning": "方程(式);等式",
    "example": "Look at the equation."
  },
  {
    "word": "equip",
    "phonetic": "/i'kwip/",
    "root": "词根 equ(相等)",
    "meaning": "装备，配备",
    "example": "I equip it."
  },
  {
    "word": "equipment",
    "phonetic": "/i'kwipmənt/",
    "root": "equip(提供设备装备配备) + -ment(名词（行为/结果）)",
    "meaning": "装备，设备，配备",
    "example": "This is the equipment."
  },
  {
    "word": "equivalent",
    "phonetic": "/i'kwivə lont/",
    "root": "词根 equ(相等)",
    "meaning": "相等的；等量的",
    "example": "It looks equivalent."
  },
  {
    "word": "era",
    "phonetic": "/'iorə/",
    "root": "era (时代 年代 纪元)",
    "meaning": "时代，年代；纪元",
    "example": "Look at the era."
  },
  {
    "word": "erect",
    "phonetic": "/i'rekt/",
    "root": "erect (建造 使竖立)",
    "meaning": "建造；使竖立",
    "example": "We erect it."
  },
  {
    "word": "error",
    "phonetic": "/'erə/",
    "root": "error (错误 谬误 差错)",
    "meaning": "错误，谬误；差错",
    "example": "Look at the error."
  },
  {
    "word": "escape",
    "phonetic": "/is'keip/",
    "root": "escape (逃跑 逸出 n.逃跑)",
    "meaning": "逃跑；逸出 n.逃跑",
    "example": "I can see the escape."
  },
  {
    "word": "especially",
    "phonetic": "/is'peʃoli/",
    "root": "especially (特别 尤其 格外)",
    "meaning": "特别，尤其，格外",
    "example": "She spoke especially."
  },
  {
    "word": "essay",
    "phonetic": "/'esei/",
    "root": "essay (短文 散文 小品文)",
    "meaning": "短文，散文，小品文",
    "example": "I can see the essay."
  },
  {
    "word": "essential",
    "phonetic": "/i'senʃol/",
    "root": "essential (必要的 本质的)",
    "meaning": "必要的，本质的",
    "example": "It looks essential."
  },
  {
    "word": "establish",
    "phonetic": "/is'tæbliʃ/",
    "root": "establish (建立 设立 确立)",
    "meaning": "建立，设立；确立",
    "example": "We establish it."
  },
  {
    "word": "establishment",
    "phonetic": "/is'tæbliʃmənt/",
    "root": "establish(建立 设立 确立) + -ment(名词（行为/结果）)",
    "meaning": "建立，设立，确立 estimate/'estimit,'estimeit/ vt.估计，评价 n.估",
    "example": "I like the establishment."
  },
  {
    "word": "ouropean",
    "phonetic": "/juərə'pi:ən/",
    "root": "ouropean (欧洲的 n.欧洲人)",
    "meaning": "欧洲的 n.欧洲人",
    "example": "This is very ouropean."
  },
  {
    "word": "evaluate",
    "phonetic": "/i'væljueit/",
    "root": "evaluate (评价 估… 的价)",
    "meaning": "评价，估… 的价",
    "example": "We evaluate it."
  },
  {
    "word": "evaporate",
    "phonetic": "/i'væporeit/",
    "root": "evaporate (使蒸发 vi.蒸发)",
    "meaning": "使蒸发 vi.蒸发",
    "example": "Please evaporate it."
  },
  {
    "word": "eve",
    "phonetic": "/i:v/",
    "root": "eve (前夜 前夕 前一刻)",
    "meaning": "前夜，前夕，前一刻",
    "example": "Look at the eve."
  },
  {
    "word": "even",
    "phonetic": "/'i:vən/",
    "root": "even (甚至 甚至更 还)",
    "meaning": "甚至；甚至更，还",
    "example": "They worked even."
  },
  {
    "word": "evening",
    "phonetic": "/'i:vniŋ/",
    "root": "evening (傍晚 黄昏 晚上)",
    "meaning": "傍晚，黄昏，晚上",
    "example": "Look at the evening."
  },
  {
    "word": "event",
    "phonetic": "/i'vent/",
    "root": "event (事件 大事 事变)",
    "meaning": "事件，大事；事变",
    "example": "This is the event."
  },
  {
    "word": "eventually",
    "phonetic": "/i'ventjuə li/",
    "root": "eventually (终于 最后)",
    "meaning": "终于；最后",
    "example": "He ran eventually."
  },
  {
    "word": "ever",
    "phonetic": "/'evə/",
    "root": "ever (在任何时候 曾经)",
    "meaning": "在任何时候；曾经",
    "example": "They worked ever."
  },
  {
    "word": "every",
    "phonetic": "/'evri/",
    "root": "every (每一的 每隔… 的)",
    "meaning": "每一的；每隔… 的",
    "example": "It is every."
  },
  {
    "word": "everybody",
    "phonetic": "/'evribodi/",
    "root": "everybody (每人 人人)",
    "meaning": "每人，人人",
    "example": "Everybody likes music."
  },
  {
    "word": "everyday",
    "phonetic": "/'evridei/",
    "root": "everyday (每天的 日常的)",
    "meaning": "每天的，日常的",
    "example": "This is very everyday."
  },
  {
    "word": "everyone",
    "phonetic": "/'evriwAn/",
    "root": "everyone (每人 人人)",
    "meaning": "每人，人人",
    "example": "Everyone is here."
  },
  {
    "word": "everything",
    "phonetic": "/'evriθiŋ/",
    "root": "everything (每件事 事事)",
    "meaning": "每件事，事事",
    "example": "Everything is fine."
  },
  {
    "word": "everywhere",
    "phonetic": "/'evriweə/",
    "root": "everywhere (到处 处处)",
    "meaning": "到处，处处",
    "example": "He did it everywhere."
  },
  {
    "word": "evidence",
    "phonetic": "/'evidons/",
    "root": "evidence (根据 证据 证人)",
    "meaning": "根据；证据，证人",
    "example": "I like the evidence."
  },
  {
    "word": "evident",
    "phonetic": "/'evidont/",
    "root": "evident (明显的 明白的)",
    "meaning": "明显的，明白的",
    "example": "It is evident."
  },
  {
    "word": "evil",
    "phonetic": "/'i:vl/",
    "root": "evil (邪恶 祸害 a.坏的)",
    "meaning": "邪恶；祸害 a.坏的",
    "example": "Look at the evil."
  },
  {
    "word": "evolution",
    "phonetic": "/i:və'lju:ʃən/",
    "root": "evolution (进化 演化 发展)",
    "meaning": "进化，演化；发展",
    "example": "I like the evolution."
  },
  {
    "word": "evolve",
    "phonetic": "/i'volv/",
    "root": "evolve (使进化 使发展)",
    "meaning": "使进化；使发展",
    "example": "We evolve it."
  },
  {
    "word": "exact",
    "phonetic": "/ig'zækt/",
    "root": "exact (确切的 精确的)",
    "meaning": "确切的；精确的",
    "example": "It is exact."
  },
  {
    "word": "exaggerate",
    "phonetic": "/ig'zædʒoreit/",
    "root": "exaggerate (& vi.夸大 夸张)",
    "meaning": "& vi.夸大，夸张",
    "example": "Please exaggerate it."
  },
  {
    "word": "exam",
    "phonetic": "/ig'zæm/",
    "root": "exam (考试 检查 细查)",
    "meaning": "考试；检查，细查",
    "example": "I like the exam."
  },
  {
    "word": "examination",
    "phonetic": "/igzæmi'neifən/",
    "root": "examination (考试 检查 细查)",
    "meaning": "考试；检查，细查",
    "example": "I can see the examination."
  },
  {
    "word": "examine",
    "phonetic": "/ig'zæmin/",
    "root": "examine (检查 仔细观察)",
    "meaning": "检查，仔细观察",
    "example": "We examine it."
  },
  {
    "word": "example",
    "phonetic": "/ig'za:mpl/",
    "root": "example (例子 实例 模范)",
    "meaning": "例子，实例；模范",
    "example": "This is the example."
  },
  {
    "word": "exceed",
    "phonetic": "/ik'si:d/",
    "root": "exceed (超过 胜过 超出)",
    "meaning": "超过，胜过；超出",
    "example": "I exceed it."
  },
  {
    "word": "exceedingly",
    "phonetic": "/ik'si:digli/",
    "root": "exceedingly (极端地 非常)",
    "meaning": "极端地，非常",
    "example": "He ran exceedingly."
  },
  {
    "word": "excellent",
    "phonetic": "/'eksolont/",
    "root": "excellent (优秀的 杰出的)",
    "meaning": "优秀的，杰出的",
    "example": "It looks excellent."
  },
  {
    "word": "except",
    "phonetic": "/ik'sept/",
    "root": "except (除 …之外)",
    "meaning": "除 …之外",
    "example": "Everyone came except Tom."
  },
  {
    "word": "exception",
    "phonetic": "/ik'sepfən/",
    "root": "exception (例外 除外)",
    "meaning": "例外，除外",
    "example": "I like the exception."
  },
  {
    "word": "excess",
    "phonetic": "/ik'ses,'ckses/",
    "root": "excess (超越 过量 过度)",
    "meaning": "超越；过量；过度",
    "example": "I can see the excess."
  },
  {
    "word": "excessive",
    "phonetic": "/ik'sesiv/",
    "root": "excess(超越 过量 过度) + -ive(有...性质的)",
    "meaning": "过多的，极度的",
    "example": "It is excessive."
  },
  {
    "word": "exchange",
    "phonetic": "/iks'tfeind3/",
    "root": "exchange (交换 交流 n.交换)",
    "meaning": "交换；交流 n.交换",
    "example": "I like the exchange."
  },
  {
    "word": "excite",
    "phonetic": "/ik'sait/",
    "root": "excite (使激动 引起)",
    "meaning": "使激动；引起",
    "example": "You can excite it."
  },
  {
    "word": "exciting",
    "phonetic": "/ik'saitiŋ/",
    "root": "exciting (令人兴奋的)",
    "meaning": "令人兴奋的",
    "example": "It is exciting."
  },
  {
    "word": "exclaim",
    "phonetic": "/iks'kleim/",
    "root": "exclaim (呼喊 惊叫)",
    "meaning": "呼喊；惊叫",
    "example": "We exclaim it."
  },
  {
    "word": "exclude",
    "phonetic": "/iks'klu:d/",
    "root": "exclude (把 …排除在外)",
    "meaning": "把 …排除在外",
    "example": "You can exclude it."
  },
  {
    "word": "exclusively",
    "phonetic": "/iks'klu:sivli/",
    "root": "exclusive(排外的 孤傲的) + -ly(副词（...地）)",
    "meaning": "专门地",
    "example": "He ran exclusively."
  },
  {
    "word": "excursion",
    "phonetic": "/iks'kɔ :fon/",
    "root": "excursion (远足 短途旅行)",
    "meaning": "远足；短途旅行",
    "example": "This is the excursion."
  },
  {
    "word": "excuse",
    "phonetic": "/iks'kju:z,iks'kju:s/",
    "root": "excuse (原谅 免除 n.借口)",
    "meaning": "原谅；免除 n.借口",
    "example": "Excuse me, please."
  },
  {
    "word": "execute",
    "phonetic": "/'eksikju:t/",
    "root": "execute (将 …处死 实施)",
    "meaning": "将 …处死；实施",
    "example": "We execute it."
  },
  {
    "word": "executive",
    "phonetic": "/ig'zekjutiv/",
    "root": "executive (执行的 n.执行者)",
    "meaning": "执行的 n.执行者",
    "example": "It is very executive."
  },
  {
    "word": "exercise",
    "phonetic": "/'eksəsaiz/",
    "root": "exercise (锻炼 训练 vi.练习)",
    "meaning": "锻炼，训练 vi.练习",
    "example": "Look at the exercise."
  },
  {
    "word": "exert",
    "phonetic": "/ig'zɔ :t/",
    "root": "exert (尽(力) 运用)",
    "meaning": "尽(力),运用",
    "example": "I exert it."
  },
  {
    "word": "exhaust",
    "phonetic": "/ig'zo:st/",
    "root": "exhaust (使筋疲力尽 用尽)",
    "meaning": "使筋疲力尽；用尽",
    "example": "You can exhaust it."
  },
  {
    "word": "exhibit",
    "phonetic": "/ig'zibit/",
    "root": "exhibit (显示 陈列 展览)",
    "meaning": "显示；陈列，展览",
    "example": "We exhibit it."
  },
  {
    "word": "exhibition",
    "phonetic": "/eksi'biʃon/",
    "root": "exhibition (展览 陈列 展览会)",
    "meaning": "展览，陈列；展览会",
    "example": "I like the exhibition."
  },
  {
    "word": "exist",
    "phonetic": "/ig'zist/",
    "root": "exist (存在 生存 生活)",
    "meaning": "存在；生存，生活",
    "example": "Dinosaurs no longer exist."
  },
  {
    "word": "existence",
    "phonetic": "/ig'zistons/",
    "root": "exist(存在) + -ence(名词（性质/状态）)",
    "meaning": "存在，实在；生存",
    "example": "This is the existence."
  },
  {
    "word": "exit",
    "phonetic": "/'eksit/",
    "root": "exit (出口 退场 vi.退出)",
    "meaning": "出口；退场 vi.退出",
    "example": "This is the exit."
  },
  {
    "word": "expand",
    "phonetic": "/iks'pænd/",
    "root": "expand (扩大 使膨胀)",
    "meaning": "扩大；使膨胀",
    "example": "You can expand it."
  },
  {
    "word": "expansion",
    "phonetic": "/iks'pænʃon/",
    "root": "expansion (扩大 扩充 扩张)",
    "meaning": "扩大，扩充；扩张",
    "example": "I like the expansion."
  },
  {
    "word": "expect",
    "phonetic": "/iks'pekt/",
    "root": "expect (预料 预期 等待)",
    "meaning": "预料，预期；等待",
    "example": "We expect it."
  },
  {
    "word": "expectation",
    "phonetic": "/ekspek'teiʃon/",
    "root": "expect(期望预期) + -ation(名词后缀（行为/状态）)",
    "meaning": "期待，期望，预期",
    "example": "Look at the expectation."
  },
  {
    "word": "expense",
    "phonetic": "/iks'pens/",
    "root": "expense (花费 消费 费用)",
    "meaning": "花费，消费；费用",
    "example": "Look at the expense."
  },
  {
    "word": "expensive",
    "phonetic": "/iks'pensiv/",
    "root": "expensive (昂贵的 花钱多的)",
    "meaning": "昂贵的，花钱多的",
    "example": "It is expensive."
  },
  {
    "word": "experience",
    "phonetic": "/iks'piorions/",
    "root": "experience (经验 感受 经历)",
    "meaning": "经验，感受；经历",
    "example": "This is the experience."
  },
  {
    "word": "experiment",
    "phonetic": "/iks'perimont/",
    "root": "experiment (实验 试验)",
    "meaning": "实验；试验",
    "example": "I can see the experiment."
  },
  {
    "word": "experimental",
    "phonetic": "/iksperi'mentl/",
    "root": "experiment(实验) + -al(...的)",
    "meaning": "实验的，试验的",
    "example": "It is very experimental."
  },
  {
    "word": "expert",
    "phonetic": "/'ekspə :t/",
    "root": "expert (专家 a.熟练的)",
    "meaning": "专家 a.熟练的",
    "example": "This is the expert."
  },
  {
    "word": "explain",
    "phonetic": "/iks'plein/",
    "root": "explain (解释 为..辩解)",
    "meaning": "解释；为..辩解",
    "example": "Please explain it."
  },
  {
    "word": "explanation",
    "phonetic": "/eksplə'neifən/",
    "root": "explanation (解释 说明 辩解)",
    "meaning": "解释，说明；辩解",
    "example": "I can see the explanation."
  },
  {
    "word": "explode",
    "phonetic": "/iks'ploud/",
    "root": "explode (使爆炸 vi.爆炸)",
    "meaning": "使爆炸 vi.爆炸",
    "example": "We explode it."
  },
  {
    "word": "exploit",
    "phonetic": "/'eksplɔ it,iks'ploit/",
    "root": "exploit (剥削 利用 开拓)",
    "meaning": "剥削；利用；开拓",
    "example": "Please exploit it."
  },
  {
    "word": "explore",
    "phonetic": "/iks'plɔ :/",
    "root": "explore (&vi.探险 探索)",
    "meaning": "&vi.探险，探索",
    "example": "Please explore it."
  },
  {
    "word": "explosion",
    "phonetic": "/iks'plou3on/",
    "root": "explosion (爆炸 爆发 炸裂)",
    "meaning": "爆炸，爆发，炸裂",
    "example": "I can see the explosion."
  },
  {
    "word": "explosive",
    "phonetic": "/iks'pləusiv/",
    "root": "explosive (炸药 a.爆炸的)",
    "meaning": "炸药 a.爆炸的",
    "example": "I can see the explosive."
  },
  {
    "word": "export",
    "phonetic": "/eks'po:t,'ekspɔ :t/",
    "root": "export (输出 出口 运走)",
    "meaning": "输出，出口；运走",
    "example": "I export it."
  },
  {
    "word": "expose",
    "phonetic": "/iks'pəuz/",
    "root": "expose (使暴露 揭露)",
    "meaning": "使暴露；揭露",
    "example": "I expose it."
  },
  {
    "word": "exposure",
    "phonetic": "/iks'pəu3ə/",
    "root": "exposure (暴露 揭露 曝光)",
    "meaning": "暴露；揭露；曝光",
    "example": "I like the exposure."
  },
  {
    "word": "express",
    "phonetic": "/iks'pres/",
    "root": "express (表示 n.快车 快递)",
    "meaning": "表示 n.快车，快递",
    "example": "I express it."
  },
  {
    "word": "expression",
    "phonetic": "/iks'preʃən/",
    "root": "expression (词句 表达 表情)",
    "meaning": "词句；表达；表情",
    "example": "Look at the expression."
  },
  {
    "word": "extend",
    "phonetic": "/iks'tend/",
    "root": "extend (延长 扩大 致)",
    "meaning": "延长；扩大；致",
    "example": "You can extend it."
  },
  {
    "word": "extension",
    "phonetic": "/iks'tenʃən/",
    "root": "extension (延长部分 伸展)",
    "meaning": "延长部分；伸展",
    "example": "I like the extension."
  },
  {
    "word": "extensive",
    "phonetic": "/iks'tensiv/",
    "root": "extensive (广阔的 广泛的)",
    "meaning": "广阔的；广泛的",
    "example": "It is extensive."
  },
  {
    "word": "extent",
    "phonetic": "/iks'tent/",
    "root": "extent (广度 范围 程度)",
    "meaning": "广度；范围；程度",
    "example": "This is the extent."
  },
  {
    "word": "exterior",
    "phonetic": "/eks'tiɔriə/",
    "root": "exterior (外部的 对外的)",
    "meaning": "外部的；对外的",
    "example": "It looks exterior."
  },
  {
    "word": "external",
    "phonetic": "/eks'tɔ :nl/",
    "root": "external (外部的 外面的)",
    "meaning": "外部的，外面的",
    "example": "It is external."
  },
  {
    "word": "extra",
    "phonetic": "/'ekstrə/",
    "root": "extra (额外的 ad.特别地)",
    "meaning": "额外的 ad.特别地",
    "example": "It is very extra."
  },
  {
    "word": "extraordinary",
    "phonetic": "/iks'trɔ :dinəri/",
    "root": "extra-(额外/超出) + ordinary(普通的通常的)",
    "meaning": "非同寻常的，特别的 extreme/ iks'tri:m/ a.极度的；尽头的",
    "example": "It looks extraordinary."
  },
  {
    "word": "eye",
    "phonetic": "/ai/",
    "root": "eye (眼睛 眼力 鉴赏力)",
    "meaning": "眼睛；眼力；鉴赏力",
    "example": "I can see the eye."
  },
  {
    "word": "eyesight",
    "phonetic": "/'aisait/",
    "root": "eyesight (视力 目力)",
    "meaning": "视力，目力",
    "example": "Look at the eyesight."
  },
  {
    "word": "fabric",
    "phonetic": "/'fæbrik/",
    "root": "fabric (织物 纺织品 结构)",
    "meaning": "织物，纺织品；结构",
    "example": "I can see the fabric."
  },
  {
    "word": "face",
    "phonetic": "/feis/",
    "root": "face (脸 表面 外表)",
    "meaning": "脸；表面；外表",
    "example": "I can see the face."
  },
  {
    "word": "facility",
    "phonetic": "/fə'siliti/",
    "root": "facility (设备 容易 便利)",
    "meaning": "设备；容易；便利",
    "example": "I like the facility."
  },
  {
    "word": "fact",
    "phonetic": "/fækt/",
    "root": "fact (事实 实际 实情)",
    "meaning": "事实；实际，实情",
    "example": "Look at the fact."
  },
  {
    "word": "factor",
    "phonetic": "/'fektə/",
    "root": "fact(事实 实际) + -or(人/物)",
    "meaning": "因素；因子，系数",
    "example": "I like the factor."
  },
  {
    "word": "factory",
    "phonetic": "/'fæktəri/",
    "root": "fact(事实 实际) + -ory(...的/场所)",
    "meaning": "工厂，制造厂",
    "example": "This is the factory."
  },
  {
    "word": "faculty",
    "phonetic": "/'fækə lti/",
    "root": "faculty (才能 能力 系 科)",
    "meaning": "才能，能力；系，科",
    "example": "Look at the faculty."
  },
  {
    "word": "fade",
    "phonetic": "/feid/",
    "root": "fade (褪色 逐渐消失)",
    "meaning": "褪色；逐渐消失",
    "example": "I fade it."
  },
  {
    "word": "fail",
    "phonetic": "/feil/",
    "root": "fail (失败 失灵 不能)",
    "meaning": "失败；失灵；不能",
    "example": "He failed the exam."
  },
  {
    "word": "failure",
    "phonetic": "/'feiljə/",
    "root": "fail(失败不及格) + -ure(名词)",
    "meaning": "失败；失败的人",
    "example": "This is the failure."
  },
  {
    "word": "faint",
    "phonetic": "/feint/",
    "root": "faint (微弱的 虚弱的)",
    "meaning": "微弱的；虚弱的",
    "example": "It is very faint."
  },
  {
    "word": "fair",
    "phonetic": "/feə/",
    "root": "fair (公平的 相当的)",
    "meaning": "公平的；相当的",
    "example": "It is very fair."
  },
  {
    "word": "fairly",
    "phonetic": "/'feə li/",
    "root": "fair(公平的合理的 a. (肤) + -ly(副词（...地）)",
    "meaning": "相当；公平地",
    "example": "She spoke fairly."
  },
  {
    "word": "faith",
    "phonetic": "/feiθ/",
    "root": "faith (信任 信心 信仰)",
    "meaning": "信任，信心；信仰",
    "example": "This is the faith."
  },
  {
    "word": "faithful",
    "phonetic": "/'feiθful/",
    "root": "faith(信仰信念) + -ful(充满...的)",
    "meaning": "忠诚的；如实的",
    "example": "It is faithful."
  },
  {
    "word": "fall",
    "phonetic": "/fɔ :l/",
    "root": "fall (落下 跌倒 陷落)",
    "meaning": "落下；跌倒；陷落",
    "example": "Leaves fall in autumn."
  },
  {
    "word": "false",
    "phonetic": "/fɔ :ls/",
    "root": "false (不真实的 伪造的)",
    "meaning": "不真实的；伪造的",
    "example": "It is false."
  },
  {
    "word": "fame",
    "phonetic": "/feim/",
    "root": "fame (名声 名望)",
    "meaning": "名声，名望",
    "example": "I like the fame."
  },
  {
    "word": "familiar",
    "phonetic": "/fə'miljə/",
    "root": "familiar (熟悉的 冒昧的)",
    "meaning": "熟悉的；冒昧的",
    "example": "This is very familiar."
  },
  {
    "word": "family",
    "phonetic": "/'fæmili/",
    "root": "family (家 家庭 家族)",
    "meaning": "家，家庭；家族",
    "example": "Look at the family."
  },
  {
    "word": "famine",
    "phonetic": "/'fæmin/",
    "root": "famine (饥荒 严重的缺乏)",
    "meaning": "饥荒；严重的缺乏",
    "example": "This is the famine."
  },
  {
    "word": "famous",
    "phonetic": "/'feimos/",
    "root": "famous (著名的 出名的)",
    "meaning": "著名的，出名的",
    "example": "It is famous."
  },
  {
    "word": "fan",
    "phonetic": "/fæn/",
    "root": "fan ((运动等)狂热爱好者)",
    "meaning": "(运动等)狂热爱好者",
    "example": "I like the fan."
  },
  {
    "word": "fancy",
    "phonetic": "/'fænsi/",
    "root": "fan(风扇) + -cy(名词（状态）)",
    "meaning": "想象力；设想；爱好",
    "example": "This is very fancy."
  },
  {
    "word": "far",
    "phonetic": "/fa:/",
    "root": "far (远的 ad.远 遥远)",
    "meaning": "远的 ad.远，遥远",
    "example": "It is far."
  },
  {
    "word": "fare",
    "phonetic": "/feə/",
    "root": "fare (车费 船费 票价)",
    "meaning": "车费，船费，票价",
    "example": "This is the fare."
  },
  {
    "word": "farewell",
    "phonetic": "/'feə'wel/",
    "root": "farewell (再会 n.告别)",
    "meaning": "再会 n.告别",
    "example": "Look at the farewell."
  },
  {
    "word": "farm",
    "phonetic": "/fa:m/",
    "root": "farm (农场 农庄 饲养场)",
    "meaning": "农场，农庄；饲养场",
    "example": "This is the farm."
  },
  {
    "word": "farmer",
    "phonetic": "/'fa:mə/",
    "root": "farm(农场) + -er(人/物/工具)",
    "meaning": "农民，农夫；农场主",
    "example": "I like the farmer."
  },
  {
    "word": "farther",
    "phonetic": "/‘fa:ðə/",
    "root": "farther (更远地 a.更远的)",
    "meaning": "更远地 a.更远的",
    "example": "It is very farther."
  },
  {
    "word": "fashion",
    "phonetic": "/'fæʃɔn/",
    "root": "fashion (样子 方式 风尚)",
    "meaning": "样子，方式；风尚",
    "example": "Look at the fashion."
  },
  {
    "word": "fashionable",
    "phonetic": "/'fæʃənəbl/",
    "root": "fashion(样子 方式 风尚) + -able(可...的)",
    "meaning": "流行的，时髦的",
    "example": "It looks fashionable."
  },
  {
    "word": "fast",
    "phonetic": "/fa:st/",
    "root": "fast (快的 偏快的 ad.快)",
    "meaning": "快的；偏快的 ad.快",
    "example": "He runs fast."
  },
  {
    "word": "fasten",
    "phonetic": "/'fa:sn/",
    "root": "fast(& adv 快的(地) ) + -en(使成为/...的)",
    "meaning": "扎牢，扣住",
    "example": "We fasten it."
  },
  {
    "word": "fat",
    "phonetic": "/fæt/",
    "root": "fat (脂肪 肥肉 a.肥胖的)",
    "meaning": "脂肪，肥肉 a.肥胖的",
    "example": "This is very fat."
  },
  {
    "word": "fatal",
    "phonetic": "/'feitl/",
    "root": "fat(胖的) + -al(...的)",
    "meaning": "致命的；命运的",
    "example": "It is very fatal."
  },
  {
    "word": "fate",
    "phonetic": "/feit/",
    "root": "fate (命运 天数)",
    "meaning": "命运，天数",
    "example": "Look at the fate."
  },
  {
    "word": "father",
    "phonetic": "/‘fa:ðə/",
    "root": "father (父亲 神父 创始人)",
    "meaning": "父亲；神父；创始人",
    "example": "Look at the father."
  },
  {
    "word": "fatigue",
    "phonetic": "/fə'ti:g/",
    "root": "fatigue (疲劳 劳累)",
    "meaning": "疲劳，劳累",
    "example": "I like the fatigue."
  },
  {
    "word": "fault",
    "phonetic": "/fɔ :lt/",
    "root": "fault (缺点 过失 故障)",
    "meaning": "缺点；过失；故障",
    "example": "This is the fault."
  },
  {
    "word": "faulty",
    "phonetic": "/'fɔ :lti/",
    "root": "faulty (有错误的 有缺点的)",
    "meaning": "有错误的，有缺点的",
    "example": "It is faulty."
  },
  {
    "word": "favour",
    "phonetic": "/'feivə/",
    "root": "favour (好感 赞同 恩惠)",
    "meaning": "好感；赞同；恩惠",
    "example": "I can see the favour."
  },
  {
    "word": "favourable",
    "phonetic": "/'feivərəbl/",
    "root": "favour(好感 赞同 恩惠) + -able(可...的)",
    "meaning": "有利的；赞成的",
    "example": "It is favourable."
  },
  {
    "word": "favourite",
    "phonetic": "/'feivərit/",
    "root": "favourite (特别受喜爱的)",
    "meaning": "特别受喜爱的",
    "example": "This is very favourite."
  },
  {
    "word": "fear",
    "phonetic": "/fio/",
    "root": "fear (害怕 担心 vt.害怕)",
    "meaning": "害怕；担心 vt.害怕",
    "example": "Look at the fear."
  },
  {
    "word": "fearful",
    "phonetic": "/'fioful/",
    "root": "fear(害怕恐惧 担忧) + -ful(充满...的)",
    "meaning": "害怕的，可怕的",
    "example": "This is very fearful."
  },
  {
    "word": "feasible",
    "phonetic": "/'fi:zobl/",
    "root": "feasible (可行的 可能的)",
    "meaning": "可行的；可能的",
    "example": "It is feasible."
  },
  {
    "word": "feather",
    "phonetic": "/‘feðɔ/",
    "root": "feather (羽毛 翎毛 羽状物)",
    "meaning": "羽毛；翎毛；羽状物",
    "example": "I like the feather."
  },
  {
    "word": "feature",
    "phonetic": "/'fi:tʃə/",
    "root": "feature (特征 特色 面貌)",
    "meaning": "特征，特色；面貌",
    "example": "This is the feature."
  },
  {
    "word": "federal",
    "phonetic": "/'fedɔrol/",
    "root": "federal (联邦的 联盟的)",
    "meaning": "联邦的；联盟的",
    "example": "This is very federal."
  },
  {
    "word": "fee",
    "phonetic": "/fi:/",
    "root": "fee (费 酬金 赏金)",
    "meaning": "费，酬金；赏金",
    "example": "This is the fee."
  },
  {
    "word": "feed",
    "phonetic": "/fi:d/",
    "root": "feed (喂(养) vi.吃饲料)",
    "meaning": "喂(养) vi.吃饲料",
    "example": "You can feed it."
  },
  {
    "word": "feedback",
    "phonetic": "/'fi:dbæk/",
    "root": "feedback (回授 反馈 反应)",
    "meaning": "回授，反馈，反应",
    "example": "I can see the feedback."
  },
  {
    "word": "feel",
    "phonetic": "/fi:l/",
    "root": "feel (有知觉 vt.触 摸)",
    "meaning": "有知觉 vt.触，摸",
    "example": "I feel happy."
  },
  {
    "word": "feeling",
    "phonetic": "/'fi:lip/",
    "root": "feeling (感情 感觉 知觉)",
    "meaning": "感情；感觉，知觉",
    "example": "Look at the feeling."
  },
  {
    "word": "fellow",
    "phonetic": "/'feləu/",
    "root": "fellow (人 家伙 伙伴)",
    "meaning": "人，家伙；伙伴",
    "example": "I like the fellow."
  },
  {
    "word": "female",
    "phonetic": "/'fi:meil/",
    "root": "female (雌性的动物 女子)",
    "meaning": "雌性的动物；女子",
    "example": "It is very female."
  },
  {
    "word": "fence",
    "phonetic": "/fens/",
    "root": "fence (栅栏)",
    "meaning": "栅栏",
    "example": "I can see the fence."
  },
  {
    "word": "fertile",
    "phonetic": "/'fo:tail/",
    "root": "词根 fer(带来/承受)",
    "meaning": "肥沃的；多产的",
    "example": "This is very fertile."
  },
  {
    "word": "fertilizer",
    "phonetic": "/'fo:tilaizə/",
    "root": "词根 fer(带来/承受)",
    "meaning": "肥料",
    "example": "This is the fertilizer."
  },
  {
    "word": "festival",
    "phonetic": "/'festəvə l/",
    "root": "festival (节日 音乐节)",
    "meaning": "节日；音乐节",
    "example": "It is very festival."
  },
  {
    "word": "fetch",
    "phonetic": "/fetʃ/",
    "root": "fetch (拿来 请来 接去)",
    "meaning": "拿来；请来，接去",
    "example": "You can fetch it."
  },
  {
    "word": "fever",
    "phonetic": "/'fi:və/",
    "root": "fever (发热 发烧 狂热)",
    "meaning": "发热，发烧；狂热",
    "example": "Look at the fever."
  },
  {
    "word": "few",
    "phonetic": "/fju:/",
    "root": "few (很少的 少数的)",
    "meaning": "很少的；少数的",
    "example": "It is very few."
  },
  {
    "word": "fibre",
    "phonetic": "/'faibə/",
    "root": "fibre (纤维 纤维质)",
    "meaning": "纤维，纤维质",
    "example": "This is the fibre."
  },
  {
    "word": "fiction",
    "phonetic": "/'fikʃən/",
    "root": "fiction (小说 虚构 杜撰)",
    "meaning": "小说；虚构，杜撰",
    "example": "Look at the fiction."
  },
  {
    "word": "field",
    "phonetic": "/fi:ld/",
    "root": "field (田野 田 运动场)",
    "meaning": "田野；田；运动场",
    "example": "This is the field."
  },
  {
    "word": "fierce",
    "phonetic": "/fiɔs/",
    "root": "fierce (凶猛的 狂热的)",
    "meaning": "凶猛的，狂热的",
    "example": "It looks fierce."
  },
  {
    "word": "fifteen",
    "phonetic": "/'fif'ti:n/",
    "root": "fifteen (十五 十五个)",
    "meaning": "十五；十五个",
    "example": "He is fifteen."
  },
  {
    "word": "fifth",
    "phonetic": "/fifθ/",
    "root": "fifth (第五 n.五分之一)",
    "meaning": "第五 n.五分之一",
    "example": "This is the fifth floor."
  },
  {
    "word": "fifty",
    "phonetic": "/'fifti/",
    "root": "fifty (五十 五十个)",
    "meaning": "五十，五十个",
    "example": "There are fifty stars."
  },
  {
    "word": "fight",
    "phonetic": "/fait/",
    "root": "fight (打(仗) 斗争)",
    "meaning": "打(仗);斗争",
    "example": "Look at the fight."
  },
  {
    "word": "figure",
    "phonetic": "/'figə/",
    "root": "figure (数字 外形 人物)",
    "meaning": "数字；外形；人物",
    "example": "Look at the figure."
  },
  {
    "word": "file",
    "phonetic": "/fail/",
    "root": "file (档案 vt.把 … 归档)",
    "meaning": "档案 vt.把 … 归档",
    "example": "Look at the file."
  },
  {
    "word": "fill",
    "phonetic": "/fil/",
    "root": "fill (装满 盛满 占满)",
    "meaning": "装满，盛满；占满",
    "example": "Please fill it."
  },
  {
    "word": "film",
    "phonetic": "/film/",
    "root": "film (影片 胶卷 薄层)",
    "meaning": "影片；胶卷；薄层",
    "example": "Look at the film."
  },
  {
    "word": "filter",
    "phonetic": "/'filtə/",
    "root": "filter (过滤 n.滤纸)",
    "meaning": "过滤 n.滤纸",
    "example": "I filter it."
  },
  {
    "word": "final",
    "phonetic": "/'fainl/",
    "root": "词根 fin(结束/界限)",
    "meaning": "最后的；决定性的",
    "example": "It looks final."
  },
  {
    "word": "finally",
    "phonetic": "/'fainoli/",
    "root": "final(最后的) + -ly(副词（...地）)",
    "meaning": "最后；不可更改的",
    "example": "He ran finally."
  },
  {
    "word": "finance",
    "phonetic": "/fai'næns,fi-/",
    "root": "词根 fin(结束/界限)",
    "meaning": "财政，金融；财源",
    "example": "This is the finance."
  },
  {
    "word": "financial",
    "phonetic": "/fai'nenʃə l, fi-/",
    "root": "词根 fin(结束/界限)",
    "meaning": "财政的，金融的",
    "example": "This is very financial."
  },
  {
    "word": "find",
    "phonetic": "/faind/",
    "root": "find (找到 发觉 找出)",
    "meaning": "找到；发觉；找出",
    "example": "I find my key."
  },
  {
    "word": "finding",
    "phonetic": "/faindiy/",
    "root": "词根 fin(结束/界限)",
    "meaning": "发现；调查的结果",
    "example": "I can see the finding."
  },
  {
    "word": "fine",
    "phonetic": "/fain/",
    "root": "fine (美好的 纤细的)",
    "meaning": "美好的；纤细的",
    "example": "It looks fine."
  },
  {
    "word": "finger",
    "phonetic": "/'fiŋgə/",
    "root": "词根 fin(结束/界限)",
    "meaning": "手指；指状物",
    "example": "I can see the finger."
  },
  {
    "word": "finish",
    "phonetic": "/'finiʃ/",
    "root": "词根 fin(结束/界限)",
    "meaning": "完成，结束 n.结束",
    "example": "I finish my work."
  },
  {
    "word": "fire",
    "phonetic": "/'faiɔ/",
    "root": "fire (火 火灾 vi.开火)",
    "meaning": "火；火灾 vi.开火",
    "example": "This is the fire."
  },
  {
    "word": "fireman",
    "phonetic": "/'faiomən/",
    "root": "fireman (消防队员 司炉工)",
    "meaning": "消防队员；司炉工",
    "example": "Look at the fireman."
  },
  {
    "word": "firm",
    "phonetic": "/fə :m/",
    "root": "firm (商行 商号 公司)",
    "meaning": "商行，商号，公司",
    "example": "This is the firm."
  },
  {
    "word": "first",
    "phonetic": "/fə :st/",
    "root": "first (第一 ad.最初)",
    "meaning": "第一 ad.最初",
    "example": "He came first."
  },
  {
    "word": "fish",
    "phonetic": "/fiʃ/",
    "root": "fish (鱼 鱼肉 vi.钓鱼)",
    "meaning": "鱼，鱼肉 vi.钓鱼",
    "example": "Look at the fish."
  },
  {
    "word": "fisherman",
    "phonetic": "/'fiʃɔmɔn/",
    "root": "fisherman (渔民 渔夫 打鱼人)",
    "meaning": "渔民，渔夫，打鱼人",
    "example": "I can see the fisherman."
  },
  {
    "word": "fit",
    "phonetic": "/fit/",
    "root": "fit (适合 安装 vi.适合)",
    "meaning": "适合；安装 vi.适合",
    "example": "This is very fit."
  },
  {
    "word": "five",
    "phonetic": "/faiv/",
    "root": "five (五 五个 第五)",
    "meaning": "五，五个，第五",
    "example": "I have five fingers."
  },
  {
    "word": "fix",
    "phonetic": "/fiks/",
    "root": "fix (使固定 决定)",
    "meaning": "使固定；决定",
    "example": "We fix it."
  },
  {
    "word": "flag",
    "phonetic": "/flæg/",
    "root": "flag (旗 旗帜 旗舰旗)",
    "meaning": "旗，旗帜；旗舰旗",
    "example": "Look at the flag."
  },
  {
    "word": "flame",
    "phonetic": "/fleim/",
    "root": "flame (火焰 光辉 热情)",
    "meaning": "火焰；光辉；热情",
    "example": "I like the flame."
  },
  {
    "word": "flash",
    "phonetic": "/flæʃ/",
    "root": "flash (闪光 vi.闪 闪烁)",
    "meaning": "闪光 vi.闪，闪烁",
    "example": "Look at the flash."
  },
  {
    "word": "flat",
    "phonetic": "/flæt/",
    "root": "flat (平的 扁平的)",
    "meaning": "平的，扁平的",
    "example": "This is very flat."
  },
  {
    "word": "flavour",
    "phonetic": "/'fleivə/",
    "root": "flavour (味 味道 风味)",
    "meaning": "味，味道；风味",
    "example": "I can see the flavour."
  },
  {
    "word": "fleet",
    "phonetic": "/fli:t/",
    "root": "fleet (舰队 船队 机群)",
    "meaning": "舰队；船队，机群",
    "example": "This is the fleet."
  },
  {
    "word": "flesh",
    "phonetic": "/fleʃ/",
    "root": "flesh (肉 肌肉 肉体)",
    "meaning": "肉，肌肉；肉体",
    "example": "Look at the flesh."
  },
  {
    "word": "flexible",
    "phonetic": "/'fleksɔbl/",
    "root": "flexible (易弯曲的 灵活的)",
    "meaning": "易弯曲的；灵活的",
    "example": "It is flexible."
  },
  {
    "word": "flight",
    "phonetic": "/flait/",
    "root": "flight (航班 飞行 逃跑)",
    "meaning": "航班；飞行；逃跑",
    "example": "Look at the flight."
  },
  {
    "word": "float",
    "phonetic": "/flout/",
    "root": "float (漂浮 vt.使漂浮)",
    "meaning": "漂浮 vt.使漂浮",
    "example": "I float it."
  },
  {
    "word": "flock",
    "phonetic": "/flok/",
    "root": "flock (羊群 群 大量)",
    "meaning": "羊群，群；大量",
    "example": "I can see the flock."
  },
  {
    "word": "flood",
    "phonetic": "/flAd/",
    "root": "flood (洪水 vt.淹没)",
    "meaning": "洪水 vt.淹没",
    "example": "This is the flood."
  },
  {
    "word": "floor",
    "phonetic": "/flɔ :/",
    "root": "floor (地板 楼层)",
    "meaning": "地板；楼层",
    "example": "Look at the floor."
  },
  {
    "word": "flour",
    "phonetic": "/'flauə/",
    "root": "flour (面粉 粉 粉状物质)",
    "meaning": "面粉，粉；粉状物质",
    "example": "This is the flour."
  },
  {
    "word": "flourish",
    "phonetic": "/'flArif/",
    "root": "flour(面粉粉) + -ish(有点...的)",
    "meaning": "繁荣，茂盛，兴旺",
    "example": "I flourish it."
  },
  {
    "word": "flow",
    "phonetic": "/flou/",
    "root": "flow (流动 飘垂 涨潮)",
    "meaning": "流动；飘垂；涨潮",
    "example": "You can flow it."
  },
  {
    "word": "flower",
    "phonetic": "/'flauə/",
    "root": "flow(流动) + -er(人/物/工具)",
    "meaning": "花，花卉；开花",
    "example": "I like the flower."
  },
  {
    "word": "fluent",
    "phonetic": "/'flu(:)ənt/",
    "root": "flu(流行性感冒) + -ent(...的/人/物)",
    "meaning": "流利的，流畅的",
    "example": "It is very fluent."
  },
  {
    "word": "fluid",
    "phonetic": "/'flu(:)id/",
    "root": "词根 flu(流)",
    "meaning": "流体，液体",
    "example": "This is the fluid."
  },
  {
    "word": "fly",
    "phonetic": "/flai/",
    "root": "fly (蝇 苍蝇 vi.飞行)",
    "meaning": "蝇，苍蝇 vi.飞行",
    "example": "Birds fly in the sky."
  },
  {
    "word": "focus",
    "phonetic": "/'foukos/",
    "root": "focus (聚焦 注视 n.焦点)",
    "meaning": "聚焦，注视 n.焦点",
    "example": "I focus it."
  },
  {
    "word": "fog",
    "phonetic": "/fog/",
    "root": "fog (雾 烟雾 尘雾)",
    "meaning": "雾；烟雾，尘雾",
    "example": "This is the fog."
  },
  {
    "word": "fold",
    "phonetic": "/fould/",
    "root": "fold (折叠 合拢 n.褶)",
    "meaning": "折叠；合拢 n.褶",
    "example": "We fold it."
  },
  {
    "word": "folk",
    "phonetic": "/foulk/",
    "root": "folk (人们 家属 亲属)",
    "meaning": "人们，家属，亲属",
    "example": "It is very folk."
  },
  {
    "word": "follow",
    "phonetic": "/'foləu/",
    "root": "follow (跟随 结果是)",
    "meaning": "跟随；结果是",
    "example": "We follow it."
  },
  {
    "word": "following",
    "phonetic": "/'folouiŋ/",
    "root": "following (接着的 下列的)",
    "meaning": "接着的；下列的",
    "example": "This is very following."
  },
  {
    "word": "fond",
    "phonetic": "/fond/",
    "root": "fond (喜爱的 溺爱的)",
    "meaning": "喜爱的；溺爱的",
    "example": "It is fond."
  },
  {
    "word": "food",
    "phonetic": "/fu:d/",
    "root": "food (食物 食品 养料)",
    "meaning": "食物，食品，养料",
    "example": "This is the food."
  },
  {
    "word": "fool",
    "phonetic": "/fu:l/",
    "root": "fool (蠢人 傻子 vt.欺骗)",
    "meaning": "蠢人，傻子 vt.欺骗",
    "example": "This is the fool."
  },
  {
    "word": "foolish",
    "phonetic": "/'fu:lif/",
    "root": "fool(傻子蠢人) + -ish(有点...的)",
    "meaning": "愚蠢的；鲁莽的",
    "example": "It is very foolish."
  },
  {
    "word": "foot",
    "phonetic": "/fut/",
    "root": "foot (脚 最下部 英尺)",
    "meaning": "脚；最下部；英尺",
    "example": "This is the foot."
  },
  {
    "word": "football",
    "phonetic": "/'futbɔ :l/",
    "root": "football (足球比赛 足球)",
    "meaning": "足球比赛；足球",
    "example": "I can see the football."
  },
  {
    "word": "footstep",
    "phonetic": "/'futstep/",
    "root": "footstep (脚步 脚步声 足迹)",
    "meaning": "脚步；脚步声；足迹",
    "example": "This is the footstep."
  },
  {
    "word": "for",
    "phonetic": "/fɔ ;, fə/",
    "root": "for (为 给 因为)",
    "meaning": "为；给；因为",
    "example": "This gift is for you."
  },
  {
    "word": "forbid",
    "phonetic": "/fə'bid/",
    "root": "forbid (禁止 不许 阻止)",
    "meaning": "禁止，不许；阻止",
    "example": "I forbid it."
  },
  {
    "word": "force",
    "phonetic": "/fɔ :s/",
    "root": "force (强迫 n.力 力量)",
    "meaning": "强迫 n.力，力量",
    "example": "Please force it."
  },
  {
    "word": "forecast",
    "phonetic": "/'fɔ :ka:st/",
    "root": "fore-(前/预先) + cast(投 扔 抛 浇铸)",
    "meaning": "预测，预报 vt.预示",
    "example": "I like the forecast."
  },
  {
    "word": "forehead",
    "phonetic": "/'fɔrid,'fɔ :hed/",
    "root": "fore-(前/预先) + head(头 头部)",
    "meaning": "额头，前部",
    "example": "Look at the forehead."
  },
  {
    "word": "foreign",
    "phonetic": "/'forin/",
    "root": "foreign (外国的 外来的)",
    "meaning": "外国的；外来的",
    "example": "It is very foreign."
  },
  {
    "word": "foreigner",
    "phonetic": "/'fɔrinə/",
    "root": "foreign(外国的) + -er(人/物/工具)",
    "meaning": "外国人",
    "example": "I can see the foreigner."
  },
  {
    "word": "forest",
    "phonetic": "/'forist/",
    "root": "forest (森林 森林地带)",
    "meaning": "森林；森林地带",
    "example": "I can see the forest."
  },
  {
    "word": "forever",
    "phonetic": "/fo'revə/",
    "root": "forever (永远 总是 老是)",
    "meaning": "永远，总是，老是",
    "example": "He ran forever."
  },
  {
    "word": "forge",
    "phonetic": "/fɔ :d3/",
    "root": "forge (熔炉 铁工厂 vt.打制)",
    "meaning": "熔炉，铁工厂 vt.打制，锻造，伪造",
    "example": "I like the forge."
  },
  {
    "word": "forget",
    "phonetic": "/fə'get/",
    "root": "forget (忘记 遗忘)",
    "meaning": "忘记，遗忘",
    "example": "Don't forget me."
  },
  {
    "word": "forgive",
    "phonetic": "/fo'giv/",
    "root": "forgive (原谅 饶恕 宽恕)",
    "meaning": "原谅，饶恕，宽恕",
    "example": "You can forgive it."
  },
  {
    "word": "fork",
    "phonetic": "/fɔ :k/",
    "root": "fork (餐叉 叉 分叉)",
    "meaning": "餐叉；叉；分叉",
    "example": "This is the fork."
  },
  {
    "word": "form",
    "phonetic": "/fɔ :m/",
    "root": "form (形式 形状 vt.形成)",
    "meaning": "形式；形状 vt.形成",
    "example": "Look at the form."
  },
  {
    "word": "formal",
    "phonetic": "/'fɔ :mə l/",
    "root": "form(表格) + -al(...的)",
    "meaning": "正式的；礼仪上的",
    "example": "It is formal."
  },
  {
    "word": "formation",
    "phonetic": "/fɔ :'meiʃɔn/",
    "root": "form(表格) + -ation(名词后缀（行为/状态）)",
    "meaning": "形成；构成；形成物",
    "example": "I can see the formation."
  },
  {
    "word": "former",
    "phonetic": "/'fɔ :mə/",
    "root": "form(表格) + -er(人/物/工具)",
    "meaning": "在前的 n.前者",
    "example": "This is very former."
  },
  {
    "word": "formula",
    "phonetic": "/'fɔ :mjulə/",
    "root": "词根 form(形状)",
    "meaning": "公式，式",
    "example": "This is the formula."
  },
  {
    "word": "forth",
    "phonetic": "/fɔ :θ/",
    "root": "for(为 给) + -th(名词（性质）)",
    "meaning": "向前；向外，往外",
    "example": "She spoke forth."
  },
  {
    "word": "fortnight",
    "phonetic": "/'fɔ :tnait/",
    "root": "词根 fort(强)",
    "meaning": "两星期，十四天",
    "example": "I can see the fortnight."
  },
  {
    "word": "fortunate",
    "phonetic": "/'fɔ :tʃonit/",
    "root": "词根 fort(强)",
    "meaning": "幸运的，侥幸的",
    "example": "It looks fortunate."
  },
  {
    "word": "fortunately",
    "phonetic": "/'fɔ :tfonitli/",
    "root": "fortunate(幸运的 侥幸的) + -ly(副词（...地）)",
    "meaning": "幸运地，幸亏",
    "example": "He ran fortunately."
  },
  {
    "word": "fortune",
    "phonetic": "/'fɔ :tʃən/",
    "root": "词根 fort(强)",
    "meaning": "命运，运气；财产",
    "example": "I can see the fortune."
  },
  {
    "word": "forty",
    "phonetic": "/'fɔ :ti/",
    "root": "forty (四十 第四十)",
    "meaning": "四十，第四十",
    "example": "The class has forty pupils."
  },
  {
    "word": "forward",
    "phonetic": "/'fɔ :wod/",
    "root": "for(为 给) + -ward(向...)",
    "meaning": "向前；今后，往后",
    "example": "She spoke forward."
  },
  {
    "word": "found",
    "phonetic": "/faund/",
    "root": "found (创立 创办 建立)",
    "meaning": "创立，创办；建立",
    "example": "You can found it."
  },
  {
    "word": "foundation",
    "phonetic": "/faun'deifon/",
    "root": "found(成立建立) + -ation(名词后缀（行为/状态）)",
    "meaning": "基础；地基；基金",
    "example": "I like the foundation."
  },
  {
    "word": "fountain",
    "phonetic": "/'fauntin/",
    "root": "fountain (泉水 喷泉 源泉)",
    "meaning": "泉水，喷泉；源泉",
    "example": "Look at the fountain."
  },
  {
    "word": "four",
    "phonetic": "/fɔ :/",
    "root": "four (四 四个 第四)",
    "meaning": "四，四个，第四",
    "example": "A table has four legs."
  },
  {
    "word": "fourteen",
    "phonetic": "/'fɔ :'ti:n/",
    "root": "fourteen (十四 第十四)",
    "meaning": "十四，第十四",
    "example": "She is fourteen."
  },
  {
    "word": "fox",
    "phonetic": "/foks/",
    "root": "fox (狐狸 狡猾的人)",
    "meaning": "狐狸；狡猾的人",
    "example": "I like the fox."
  },
  {
    "word": "fraction",
    "phonetic": "/'frækʃon/",
    "root": "词根 fract(破碎)",
    "meaning": "小部分；片断；分数",
    "example": "This is the fraction."
  },
  {
    "word": "fragment",
    "phonetic": "/'frægmont/",
    "root": "词根 frag(破碎)",
    "meaning": "碎片，破片，碎块",
    "example": "Look at the fragment."
  },
  {
    "word": "frame",
    "phonetic": "/freim/",
    "root": "frame (框架 框子 构架)",
    "meaning": "框架，框子；构架",
    "example": "I can see the frame."
  },
  {
    "word": "framework",
    "phonetic": "/'freimwə :k/",
    "root": "framework (框架 构架 结构)",
    "meaning": "框架，构架，结构",
    "example": "This is the framework."
  },
  {
    "word": "frank",
    "phonetic": "/fræŋk/",
    "root": "frank (坦白的 直率的)",
    "meaning": "坦白的，直率的",
    "example": "It looks frank."
  },
  {
    "word": "free",
    "phonetic": "/fri:/",
    "root": "free (自由的 空闲的)",
    "meaning": "自由的；空闲的",
    "example": "I am free tonight."
  },
  {
    "word": "freedom",
    "phonetic": "/'fri:dɔm/",
    "root": "free(自由的 空闲的) + -dom(领域/状态)",
    "meaning": "自由；自主",
    "example": "This is the freedom."
  },
  {
    "word": "freeze",
    "phonetic": "/fri:z/",
    "root": "freeze (冻 结冻vt.使结冰)",
    "meaning": "冻；结冻vt.使结冰",
    "example": "Please freeze it."
  },
  {
    "word": "freight",
    "phonetic": "/freit/",
    "root": "freight (货运 货物 运费)",
    "meaning": "货运；货物；运费",
    "example": "I like the freight."
  },
  {
    "word": "french",
    "phonetic": "/frentʃ/",
    "root": "french (法国的 n.法国人)",
    "meaning": "法国的 n.法国人",
    "example": "This is the french."
  },
  {
    "word": "frequency",
    "phonetic": "/'fri:kwənsi/",
    "root": "frequency (屡次 次数 频率)",
    "meaning": "屡次；次数；频率",
    "example": "Look at the frequency."
  },
  {
    "word": "frequent",
    "phonetic": "/'fri:kwənt/",
    "root": "frequent (时常发生的 经常的)",
    "meaning": "时常发生的；经常的",
    "example": "It looks frequent."
  },
  {
    "word": "fresh",
    "phonetic": "/freʃ/",
    "root": "fresh (新的 新鲜的)",
    "meaning": "新的；新鲜的",
    "example": "It looks fresh."
  },
  {
    "word": "friction",
    "phonetic": "/'frikʃən/",
    "root": "friction (摩擦 摩擦力)",
    "meaning": "摩擦，摩擦力",
    "example": "This is the friction."
  },
  {
    "word": "fridge",
    "phonetic": "/frid₃/",
    "root": "fridge (电冰箱)",
    "meaning": "电冰箱",
    "example": "I can see the fridge."
  },
  {
    "word": "friend",
    "phonetic": "/frend/",
    "root": "friend (朋友 友人)",
    "meaning": "朋友，友人",
    "example": "This is the friend."
  },
  {
    "word": "friendly",
    "phonetic": "/'frendli/",
    "root": "friend(朋友) + -ly(副词（...地）)",
    "meaning": "友好的，友谊的",
    "example": "It is friendly."
  },
  {
    "word": "friendship",
    "phonetic": "/'frendʃip/",
    "root": "friend(朋友) + -ship(身份/关系/状态)",
    "meaning": "友谊，友好",
    "example": "This is the friendship."
  },
  {
    "word": "frighten",
    "phonetic": "/'fraitn/",
    "root": "fright(惊恐恐吓) + -en(使成为/...的)",
    "meaning": "使惊恐，吓唬",
    "example": "Please frighten it."
  },
  {
    "word": "frog",
    "phonetic": "/frɔg/",
    "root": "frog (蛙)",
    "meaning": "蛙",
    "example": "Look at the frog."
  },
  {
    "word": "from",
    "phonetic": "/frɔm,frəm,frm/",
    "root": "from (从 …来 离开)",
    "meaning": "从 …来；离开",
    "example": "I am from China."
  },
  {
    "word": "front",
    "phonetic": "/frAnt/",
    "root": "front (前面的 n.前部)",
    "meaning": "前面的 n.前部",
    "example": "This is very front."
  },
  {
    "word": "frontier",
    "phonetic": "/'frAntjə/",
    "root": "frontier (边境 边疆 新领域)",
    "meaning": "边境；边疆；新领域",
    "example": "I can see the frontier."
  },
  {
    "word": "frost",
    "phonetic": "/frɔst/",
    "root": "frost (冰冻 严寒 霜)",
    "meaning": "冰冻，严寒；霜",
    "example": "Look at the frost."
  },
  {
    "word": "frown",
    "phonetic": "/fraun/",
    "root": "frown (皱眉 蹙额)",
    "meaning": "皱眉，蹙额",
    "example": "You can frown it."
  },
  {
    "word": "fruit",
    "phonetic": "/fru:t/",
    "root": "fruit (水果 果实 成果)",
    "meaning": "水果；果实；成果",
    "example": "Look at the fruit."
  },
  {
    "word": "fruitful",
    "phonetic": "/'fru:tful/",
    "root": "fruit(水果) + -ful(充满...的)",
    "meaning": "多产的；肥沃的",
    "example": "This is very fruitful."
  },
  {
    "word": "fry",
    "phonetic": "/frai/",
    "root": "fry (油煎 油炸 油炒)",
    "meaning": "油煎，油炸，油炒",
    "example": "We fry it."
  },
  {
    "word": "fuel",
    "phonetic": "/fjuə l/",
    "root": "fuel (燃料 vt.给 …加燃料)",
    "meaning": "燃料 vt.给 …加燃料",
    "example": "This is the fuel."
  },
  {
    "word": "fulfil",
    "phonetic": "/ful'fil/",
    "root": "fulfil (履行 满足 完成)",
    "meaning": "履行；满足；完成",
    "example": "I fulfil it."
  },
  {
    "word": "full",
    "phonetic": "/ful/",
    "root": "full (满的 完全的)",
    "meaning": "满的；完全的",
    "example": "The glass is full."
  },
  {
    "word": "fun",
    "phonetic": "/fAn/",
    "root": "fun (乐趣 娱乐 玩笑)",
    "meaning": "乐趣，娱乐；玩笑",
    "example": "It is fun."
  },
  {
    "word": "function",
    "phonetic": "/'fAŋkʃən/",
    "root": "function (功能 职务 函数)",
    "meaning": "功能；职务；函数",
    "example": "Look at the function."
  },
  {
    "word": "fund",
    "phonetic": "/fAnd/",
    "root": "fund (资金 基金 存款)",
    "meaning": "资金；基金；存款",
    "example": "I can see the fund."
  },
  {
    "word": "fundamental",
    "phonetic": "/fAndɔ'mentl/",
    "root": "fundamental (基础的 基本的)",
    "meaning": "基础的，基本的",
    "example": "This is very fundamental."
  },
  {
    "word": "funeral",
    "phonetic": "/'fju:nɔrə l/",
    "root": "funeral (葬礼 丧礼 丧葬)",
    "meaning": "葬礼，丧礼，丧葬",
    "example": "I like the funeral."
  },
  {
    "word": "funny",
    "phonetic": "/'fAni/",
    "root": "funny (古怪的 滑稽的)",
    "meaning": "古怪的；滑稽的",
    "example": "It looks funny."
  },
  {
    "word": "fur",
    "phonetic": "/fə :/",
    "root": "fur (软毛 毛皮 裘皮)",
    "meaning": "软毛；毛皮，裘皮",
    "example": "I like the fur."
  },
  {
    "word": "furnace",
    "phonetic": "/'fə :nis/",
    "root": "furnace (炉子 熔炉 鼓风炉)",
    "meaning": "炉子，熔炉；鼓风炉",
    "example": "Look at the furnace."
  },
  {
    "word": "furnish",
    "phonetic": "/'fɔ :nif/",
    "root": "furnish (供应 提供 装备)",
    "meaning": "供应，提供；装备",
    "example": "Please furnish it."
  },
  {
    "word": "furniture",
    "phonetic": "/'fə :nitʃə/",
    "root": "furniture (家具 装置 设备)",
    "meaning": "家具；装置，设备",
    "example": "This is the furniture."
  },
  {
    "word": "further",
    "phonetic": "/'fɔ :ðo/",
    "root": "further (更远地 a.更远的)",
    "meaning": "更远地 a.更远的",
    "example": "He did it further."
  },
  {
    "word": "furthermore",
    "phonetic": "/‘fɔ :ðo'mɔ :/",
    "root": "furthermore (而且 此外)",
    "meaning": "而且，此外",
    "example": "She spoke furthermore."
  },
  {
    "word": "future",
    "phonetic": "/'fju:tʃə/",
    "root": "future (将来 未来 前途)",
    "meaning": "将来，未来；前途",
    "example": "I like the future."
  },
  {
    "word": "gain",
    "phonetic": "/gein/",
    "root": "gain (获得 增加 n.增进)",
    "meaning": "获得；增加 n.增进",
    "example": "Please gain it."
  },
  {
    "word": "gallon",
    "phonetic": "/'gælon/",
    "root": "gallon (加仑)",
    "meaning": "加仑",
    "example": "I can see the gallon."
  },
  {
    "word": "game",
    "phonetic": "/geim/",
    "root": "game (游戏 比赛 猎物)",
    "meaning": "游戏；比赛；猎物",
    "example": "This is the game."
  },
  {
    "word": "gap",
    "phonetic": "/gæp/",
    "root": "gap (缺口 间隔 差距)",
    "meaning": "缺口；间隔；差距",
    "example": "This is the gap."
  },
  {
    "word": "garage",
    "phonetic": "/'gera:3/",
    "root": "garage (车库 加油站)",
    "meaning": "车库；加油站",
    "example": "I like the garage."
  },
  {
    "word": "garden",
    "phonetic": "/'ga:dn/",
    "root": "garden (花园 菜园 公园)",
    "meaning": "花园，菜园；公园",
    "example": "I can see the garden."
  },
  {
    "word": "gardener",
    "phonetic": "/'ga:dnə/",
    "root": "garden(花园) + -er(人/物/工具)",
    "meaning": "园丁，花匠",
    "example": "This is the gardener."
  },
  {
    "word": "gas",
    "phonetic": "/gæs/",
    "root": "gas (煤气 气体 汽油)",
    "meaning": "煤气；气体；汽油",
    "example": "I can see the gas."
  },
  {
    "word": "gaseous",
    "phonetic": "/'geizjos/",
    "root": "gaseous (气体的 气态的)",
    "meaning": "气体的，气态的",
    "example": "This is very gaseous."
  },
  {
    "word": "gasoline",
    "phonetic": "/'gæsə li:n/",
    "root": "gasoline ((美)汽油)",
    "meaning": "(美)汽油",
    "example": "This is the gasoline."
  },
  {
    "word": "gate",
    "phonetic": "/geit/",
    "root": "gate (大门 篱笆门)",
    "meaning": "大门；篱笆门",
    "example": "I like the gate."
  },
  {
    "word": "gather",
    "phonetic": "/'gæðo/",
    "root": "gather (聚集 集合 vt.收集)",
    "meaning": "聚集；集合 vt.收集",
    "example": "Please gather it."
  },
  {
    "word": "gauge",
    "phonetic": "/geid3/",
    "root": "gauge (量 测量 n.量器)",
    "meaning": "量，测量 n.量器",
    "example": "We gauge it."
  },
  {
    "word": "gay",
    "phonetic": "/gei/",
    "root": "gay (快乐的 鲜明的)",
    "meaning": "快乐的；鲜明的",
    "example": "It is gay."
  },
  {
    "word": "gaze",
    "phonetic": "/geiz/",
    "root": "gaze (凝视 盯 注视)",
    "meaning": "凝视，盯，注视",
    "example": "We gaze it."
  },
  {
    "word": "general",
    "phonetic": "/'d3enɔrə l/",
    "root": "词根 gen(产生/种族)",
    "meaning": "总的； 一般的 n.将军",
    "example": "It is very general."
  },
  {
    "word": "generally",
    "phonetic": "/'d3enorə li/",
    "root": "general(大体笼统的总的) + -ly(副词（...地）)",
    "meaning": "一般地；通常地",
    "example": "She spoke generally."
  },
  {
    "word": "generate",
    "phonetic": "/'dsenɔreit/",
    "root": "词根 gen(产生/种族)",
    "meaning": "发生；引起；生殖",
    "example": "We generate it."
  },
  {
    "word": "generation",
    "phonetic": "/dsenə'reiʃən/",
    "root": "词根 gen(产生/种族)",
    "meaning": "一代， 一代人；产生 generator/'dsenɔreitə/ n.发电机；发生者",
    "example": "Look at the generation."
  },
  {
    "word": "generous",
    "phonetic": "/'dsenərə s/",
    "root": "词根 gen(产生/种族)",
    "meaning": "慷慨的；宽厚的",
    "example": "It is very generous."
  },
  {
    "word": "genius",
    "phonetic": "/'d3i:njəs/",
    "root": "词根 gen(产生/种族)",
    "meaning": "天才，天赋，天资",
    "example": "I like the genius."
  },
  {
    "word": "gentle",
    "phonetic": "/'dsentl/",
    "root": "词根 gen(产生/种族)",
    "meaning": "和蔼的；轻柔的",
    "example": "This is very gentle."
  },
  {
    "word": "gentleman",
    "phonetic": "/'dsentlmɔn/",
    "root": "词根 gen(产生/种族)",
    "meaning": "绅士；有教养的人",
    "example": "I can see the gentleman."
  },
  {
    "word": "genuine",
    "phonetic": "/'d5enjuin/",
    "root": "词根 gen(产生/种族)",
    "meaning": "真的；真正的",
    "example": "It is genuine."
  },
  {
    "word": "geography",
    "phonetic": "/d3i'ɔgrəfi/",
    "root": "词根 geo(地球/土地)",
    "meaning": "地理，地理学",
    "example": "Look at the geography."
  },
  {
    "word": "geometry",
    "phonetic": "/dsi'ɔmitri/",
    "root": "词根 geo(地球/土地)",
    "meaning": "几何，几何学",
    "example": "This is the geometry."
  },
  {
    "word": "germ",
    "phonetic": "/d3ɔ :m/",
    "root": "germ (微生物 细菌 幼芽)",
    "meaning": "微生物，细菌，幼芽",
    "example": "I can see the germ."
  },
  {
    "word": "german",
    "phonetic": "/'d3ɔ :mən/",
    "root": "german (德国的 n.德国人)",
    "meaning": "德国的 n.德国人",
    "example": "It looks german."
  },
  {
    "word": "gesture",
    "phonetic": "/'dsestʃə/",
    "root": "gesture (姿势 手势 姿态)",
    "meaning": "姿势，手势；姿态",
    "example": "I can see the gesture."
  },
  {
    "word": "get",
    "phonetic": "/get/",
    "root": "get (变得 成为 到达)",
    "meaning": "变得，成为；到达",
    "example": "I get up early."
  },
  {
    "word": "ghost",
    "phonetic": "/gəust/",
    "root": "ghost (鬼 灵魂 鬼魂)",
    "meaning": "鬼，灵魂；鬼魂",
    "example": "I like the ghost."
  },
  {
    "word": "giant",
    "phonetic": "/'dʒaiɔnt/",
    "root": "giant (巨人 巨物)",
    "meaning": "巨人；巨物",
    "example": "I can see the giant."
  },
  {
    "word": "gift",
    "phonetic": "/gift/",
    "root": "gift (礼物 赠品 天赋)",
    "meaning": "礼物，赠品；天赋",
    "example": "Look at the gift."
  },
  {
    "word": "girl",
    "phonetic": "/gə :l/",
    "root": "girl (女孩子 姑娘 女儿)",
    "meaning": "女孩子，姑娘；女儿",
    "example": "Look at the girl."
  },
  {
    "word": "give",
    "phonetic": "/giv/",
    "root": "give (做 作 送给)",
    "meaning": "做，作；送给",
    "example": "Give me a pen."
  },
  {
    "word": "glad",
    "phonetic": "/gled/",
    "root": "glad (高兴的 乐意的)",
    "meaning": "高兴的；乐意的",
    "example": "I am glad to see you."
  },
  {
    "word": "glance",
    "phonetic": "/gla:ns/",
    "root": "glance (看一下 n.一瞥)",
    "meaning": "看一下 n.一瞥",
    "example": "I glance it."
  },
  {
    "word": "glass",
    "phonetic": "/gla:s/",
    "root": "glass (玻璃 玻璃杯)",
    "meaning": "玻璃；玻璃杯",
    "example": "Look at the glass."
  },
  {
    "word": "glimpse",
    "phonetic": "/glimps/",
    "root": "glimpse (瞥见 n.一瞥 一看)",
    "meaning": "瞥见 n.一瞥， 一看",
    "example": "We glimpse it."
  },
  {
    "word": "globe",
    "phonetic": "/gləub/",
    "root": "globe (地球 世界 地界仪)",
    "meaning": "地球，世界；地界仪",
    "example": "I can see the globe."
  },
  {
    "word": "glorious",
    "phonetic": "/'glɔ :rios/",
    "root": "glorious (光荣的 壮丽的)",
    "meaning": "光荣的；壮丽的",
    "example": "It is very glorious."
  },
  {
    "word": "glory",
    "phonetic": "/'glɔ :ri/",
    "root": "glory (光荣 荣誉的事)",
    "meaning": "光荣；荣誉的事",
    "example": "I can see the glory."
  },
  {
    "word": "glove",
    "phonetic": "/glAv/",
    "root": "glove (手套)",
    "meaning": "手套",
    "example": "I can see the glove."
  },
  {
    "word": "glow",
    "phonetic": "/glou/",
    "root": "glow (白热光 vi.发白热光)",
    "meaning": "白热光 vi.发白热光",
    "example": "I can see the glow."
  },
  {
    "word": "glue",
    "phonetic": "/glu:/",
    "root": "glue (胶 胶水 vt.胶合)",
    "meaning": "胶，胶水 vt.胶合",
    "example": "I can see the glue."
  },
  {
    "word": "go",
    "phonetic": "/gəu/",
    "root": "go (去 走 变为)",
    "meaning": "去；走；变为",
    "example": "I go to school every day."
  },
  {
    "word": "goal",
    "phonetic": "/goul/",
    "root": "goal (球门 得分 目的)",
    "meaning": "球门；得分；目的",
    "example": "I like the goal."
  },
  {
    "word": "goat",
    "phonetic": "/gout/",
    "root": "goat (山羊)",
    "meaning": "山羊",
    "example": "The goat climbs the hill."
  },
  {
    "word": "god",
    "phonetic": "/gɔd/",
    "root": "god (神 神像 上帝)",
    "meaning": "神，神像；上帝",
    "example": "Look at the god."
  },
  {
    "word": "gold",
    "phonetic": "/gəuld/",
    "root": "gold (金 钱财 a.金制的)",
    "meaning": "金；钱财 a.金制的",
    "example": "Look at the gold."
  },
  {
    "word": "golden",
    "phonetic": "/'gɔuldɔn/",
    "root": "gold(黄金 a 金的黄金的) + -en(使成为/...的)",
    "meaning": "金色的；极好的",
    "example": "This is very golden."
  },
  {
    "word": "good",
    "phonetic": "/gud/",
    "root": "good (好的 有本事的)",
    "meaning": "好的；有本事的",
    "example": "This is very good."
  },
  {
    "word": "goods",
    "phonetic": "/gudz/",
    "root": "goods (货物 商品)",
    "meaning": "货物，商品",
    "example": "This is the goods."
  },
  {
    "word": "goose",
    "phonetic": "/gu:s/",
    "root": "goose (鹅 雌鹅)",
    "meaning": "鹅，雌鹅",
    "example": "I can see the goose."
  },
  {
    "word": "govern",
    "phonetic": "/'gAvən/",
    "root": "govern (统治 治理 支配)",
    "meaning": "统治，治理；支配",
    "example": "Please govern it."
  },
  {
    "word": "government",
    "phonetic": "/'gAvənmɔnt/",
    "root": "govern(统治管理) + -ment(名词（行为/结果）)",
    "meaning": "政府；治理；政治",
    "example": "I can see the government."
  },
  {
    "word": "governor",
    "phonetic": "/'gAvənə/",
    "root": "govern(统治管理) + -or(人/物)",
    "meaning": "州长；主管人员",
    "example": "This is the governor."
  },
  {
    "word": "grace",
    "phonetic": "/greis/",
    "root": "grace (优美 文雅 雅致)",
    "meaning": "优美，文雅；雅致",
    "example": "Look at the grace."
  },
  {
    "word": "graceful",
    "phonetic": "/'greisful/",
    "root": "grace(优美 文雅 雅致) + -ful(充满...的)",
    "meaning": "优美的，优雅的",
    "example": "This is very graceful."
  },
  {
    "word": "grade",
    "phonetic": "/greid/",
    "root": "grade (给..分等级 n.等级)",
    "meaning": "给..分等级 n.等级",
    "example": "I like the grade."
  },
  {
    "word": "gradual",
    "phonetic": "/'grædjuə l/",
    "root": "词根 grad(走/步)",
    "meaning": "逐渐的；渐进的",
    "example": "It looks gradual."
  },
  {
    "word": "graduate",
    "phonetic": "/'grædjueit/",
    "root": "词根 grad(走/步)",
    "meaning": "毕业生 vi.大学毕业",
    "example": "Please graduate it."
  },
  {
    "word": "grain",
    "phonetic": "/'grein/",
    "root": "grain (谷物 谷粒 颗粒)",
    "meaning": "谷物，谷粒；颗粒",
    "example": "I like the grain."
  },
  {
    "word": "gram",
    "phonetic": "/græm/",
    "root": "gram (克)",
    "meaning": "克",
    "example": "I like the gram."
  },
  {
    "word": "grammar",
    "phonetic": "/'græmə/",
    "root": "词根 gram(写/画)",
    "meaning": "语法；语法书",
    "example": "I like the grammar."
  },
  {
    "word": "grammatical",
    "phonetic": "/grə'mætikə l/",
    "root": "词根 gram(写/画)",
    "meaning": "语法上的",
    "example": "It looks grammatical."
  },
  {
    "word": "gramme",
    "phonetic": "/græm/",
    "root": "词根 gram(写/画)",
    "meaning": "克",
    "example": "I like the gramme."
  },
  {
    "word": "grand",
    "phonetic": "/grænd/",
    "root": "grand (宏伟的 重大的)",
    "meaning": "宏伟的；重大的",
    "example": "It is very grand."
  },
  {
    "word": "grandfather",
    "phonetic": "/'grændfa:ðɔ/",
    "root": "grandfather (祖父 外祖父)",
    "meaning": "祖父；外祖父",
    "example": "Look at the grandfather."
  },
  {
    "word": "grandmother",
    "phonetic": "/'grændmAðo/",
    "root": "grandmother (祖母 外祖母)",
    "meaning": "祖母，外祖母",
    "example": "I like the grandmother."
  },
  {
    "word": "grant",
    "phonetic": "/gra:nt/",
    "root": "grant (授给物 vt.授予)",
    "meaning": "授给物 vt.授予",
    "example": "Look at the grant."
  },
  {
    "word": "grape",
    "phonetic": "/greip/",
    "root": "grape (葡萄 葡萄藤)",
    "meaning": "葡萄；葡萄藤",
    "example": "I like the grape."
  },
  {
    "word": "graph",
    "phonetic": "/græf/",
    "root": "graph ((曲线)图 图表)",
    "meaning": "(曲线)图，图表",
    "example": "This is the graph."
  },
  {
    "word": "grasp",
    "phonetic": "/gra:sp/",
    "root": "grasp (抓紧 掌握 n.抓)",
    "meaning": "抓紧；掌握 n.抓",
    "example": "Please grasp it."
  },
  {
    "word": "grass",
    "phonetic": "/gra:s/",
    "root": "grass (草 牧草 草地)",
    "meaning": "草；牧草；草地",
    "example": "This is the grass."
  },
  {
    "word": "grateful",
    "phonetic": "/'greitful/",
    "root": "词根 grat(感激)",
    "meaning": "感激的；令人愉快的",
    "example": "It looks grateful."
  },
  {
    "word": "gratitude",
    "phonetic": "/'grætitju:d/",
    "root": "词根 grat(感激)",
    "meaning": "感激，感谢，感恩",
    "example": "This is very gratitude."
  },
  {
    "word": "grave",
    "phonetic": "/greiv/",
    "root": "grave (坟墓 a.严重的)",
    "meaning": "坟墓 a.严重的",
    "example": "I can see the grave."
  },
  {
    "word": "gravity",
    "phonetic": "/'græviti/",
    "root": "gravity (重力 引力 严重性)",
    "meaning": "重力，引力；严重性",
    "example": "This is the gravity."
  },
  {
    "word": "gray",
    "phonetic": "/grei/",
    "root": "gray (灰色的 n.灰色)",
    "meaning": "灰色的 n.灰色",
    "example": "It is gray."
  },
  {
    "word": "great",
    "phonetic": "/greit/",
    "root": "great (大的 伟大的)",
    "meaning": "大的；伟大的",
    "example": "She spoke great."
  },
  {
    "word": "greedy",
    "phonetic": "/'gri:di/",
    "root": "greedy (贪吃的 贪婪的)",
    "meaning": "贪吃的；贪婪的",
    "example": "It is very greedy."
  },
  {
    "word": "greek",
    "phonetic": "/gri:k/",
    "root": "greek (希腊的 n.希腊人)",
    "meaning": "希腊的 n.希腊人",
    "example": "It is very greek."
  },
  {
    "word": "green",
    "phonetic": "/gri:n/",
    "root": "green (绿色的 n.绿色)",
    "meaning": "绿色的 n.绿色",
    "example": "It is green."
  },
  {
    "word": "greet",
    "phonetic": "/gri:t/",
    "root": "greet (问候 招呼 反应)",
    "meaning": "问候，招呼；反应",
    "example": "We greet it."
  },
  {
    "word": "greeting",
    "phonetic": "/'gri:tiŋ/",
    "root": "greeting (问候 招呼 致敬)",
    "meaning": "问候，招呼，致敬",
    "example": "I can see the greeting."
  },
  {
    "word": "grey",
    "phonetic": "/grei/",
    "root": "grey (灰色的 n.灰色)",
    "meaning": "灰色的 n.灰色",
    "example": "It is grey."
  },
  {
    "word": "grind",
    "phonetic": "/graind/",
    "root": "grind (磨(碎) 磨快)",
    "meaning": "磨(碎);磨快",
    "example": "I grind it."
  },
  {
    "word": "grip",
    "phonetic": "/grip/",
    "root": "grip (握紧 抓牢 n.紧握)",
    "meaning": "握紧，抓牢 n.紧握",
    "example": "You can grip it."
  },
  {
    "word": "grocer",
    "phonetic": "/'grɔusə/",
    "root": "grocer (食品商 杂货商)",
    "meaning": "食品商；杂货商",
    "example": "Look at the grocer."
  },
  {
    "word": "gross",
    "phonetic": "/grəus/",
    "root": "gross (总的 严重的)",
    "meaning": "总的；严重的",
    "example": "It is very gross."
  },
  {
    "word": "ground",
    "phonetic": "/graund/",
    "root": "ground (地 场地 根据)",
    "meaning": "地；场地；根据",
    "example": "I like the ground."
  },
  {
    "word": "group",
    "phonetic": "/gru:p/",
    "root": "group (小组 群 vi.聚集)",
    "meaning": "小组，群 vi.聚集",
    "example": "I like the group."
  },
  {
    "word": "grow",
    "phonetic": "/grəu/",
    "root": "grow (生长 变得 增长)",
    "meaning": "生长；变得；增长",
    "example": "Trees grow slowly."
  },
  {
    "word": "growth",
    "phonetic": "/grəuθ/",
    "root": "grow(种植 生长) + -th(名词（性质）)",
    "meaning": "增长；增长量；生长",
    "example": "I like the growth."
  },
  {
    "word": "guarantee",
    "phonetic": "/gærən'ti:/",
    "root": "guarantee (保证 担保物)",
    "meaning": "保证；担保物",
    "example": "I guarantee it."
  },
  {
    "word": "guard",
    "phonetic": "/ga:d/",
    "root": "guard (守卫 看守 n.卫兵)",
    "meaning": "守卫；看守 n.卫兵",
    "example": "I can see the guard."
  },
  {
    "word": "guess",
    "phonetic": "/ges/",
    "root": "guess (&vi.&n.猜测 推测)",
    "meaning": "&vi.&n.猜测，推测",
    "example": "Please guess it."
  },
  {
    "word": "guest",
    "phonetic": "/gest/",
    "root": "guest (客人 宾客 旅客)",
    "meaning": "客人，宾客；旅客",
    "example": "Look at the guest."
  },
  {
    "word": "guidance",
    "phonetic": "/'gaidons/",
    "root": "guidance (引导 指导 领导)",
    "meaning": "引导，指导，领导",
    "example": "Look at the guidance."
  },
  {
    "word": "guide",
    "phonetic": "/gaid/",
    "root": "guide (导游者 vt.给 …导游)",
    "meaning": "导游者 vt.给 …导游",
    "example": "Look at the guide."
  },
  {
    "word": "guilty",
    "phonetic": "/'gilti/",
    "root": "guilty (内疚的 有罪的)",
    "meaning": "内疚的；有罪的",
    "example": "It looks guilty."
  },
  {
    "word": "gulf",
    "phonetic": "/gAlf/",
    "root": "gulf (海湾)",
    "meaning": "海湾",
    "example": "Look at the gulf."
  },
  {
    "word": "gum",
    "phonetic": "/gAm/",
    "root": "gum (口香糖 树胶)",
    "meaning": "口香糖；树胶",
    "example": "I like the gum."
  },
  {
    "word": "gun",
    "phonetic": "/gAn/",
    "root": "gun (枪 炮 手枪)",
    "meaning": "枪，炮，手枪",
    "example": "Look at the gun."
  },
  {
    "word": "gym",
    "phonetic": "/d3im/",
    "root": "gym (体育馆 健身房)",
    "meaning": "体育馆，健身房",
    "example": "I like the gym."
  },
  {
    "word": "gymnasium",
    "phonetic": "/dsim'neizjɔəm/",
    "root": "gymnasium (体育馆 健身房)",
    "meaning": "体育馆，健身房",
    "example": "Look at the gymnasium."
  },
  {
    "word": "habit",
    "phonetic": "/'hæbit/",
    "root": "habit (习惯 习性)",
    "meaning": "习惯；习性",
    "example": "Look at the habit."
  },
  {
    "word": "hair",
    "phonetic": "/heə/",
    "root": "hair (头发 毛发 毛)",
    "meaning": "头发，毛发；毛",
    "example": "This is the hair."
  },
  {
    "word": "half",
    "phonetic": "/ha:f/",
    "root": "half (半 一半 a.一半的)",
    "meaning": "半， 一半 a.一半的",
    "example": "It is half."
  },
  {
    "word": "hall",
    "phonetic": "/hɔ :l/",
    "root": "hall (门厅 过道 会堂)",
    "meaning": "门厅；过道；会堂",
    "example": "I can see the hall."
  },
  {
    "word": "halt",
    "phonetic": "/hɔ :lt/",
    "root": "halt (停止 立定 n.停住)",
    "meaning": "停止；立定 n.停住",
    "example": "We halt it."
  },
  {
    "word": "hammer",
    "phonetic": "/'hæmə/",
    "root": "hammer (锤 榔头 vt.锤击)",
    "meaning": "锤，榔头 vt.锤击",
    "example": "This is the hammer."
  },
  {
    "word": "hand",
    "phonetic": "/hænd/",
    "root": "hand (手 人手 指针)",
    "meaning": "手；人手；指针",
    "example": "I like the hand."
  },
  {
    "word": "handful",
    "phonetic": "/hændful/",
    "root": "hand(手) + -ful(充满...的)",
    "meaning": "一把；少数， 一小撮",
    "example": "This is the handful."
  },
  {
    "word": "handkerchief",
    "phonetic": "/'hæŋkətfif/",
    "root": "handkerchief (手帕)",
    "meaning": "手帕",
    "example": "Look at the handkerchief."
  },
  {
    "word": "handle",
    "phonetic": "/'hændl/",
    "root": "handle (柄 把手 vt.拿 触)",
    "meaning": "柄，把手 vt.拿，触",
    "example": "Look at the handle."
  },
  {
    "word": "handsome",
    "phonetic": "/'hendsɔm/",
    "root": "handsome (英俊的 相当大的)",
    "meaning": "英俊的；相当大的",
    "example": "It is handsome."
  },
  {
    "word": "handwriting",
    "phonetic": "/'hendraitiŋ/",
    "root": "handwriting (笔迹 手迹 书法)",
    "meaning": "笔迹，手迹，书法",
    "example": "I can see the handwriting."
  },
  {
    "word": "handy",
    "phonetic": "/'hændi/",
    "root": "handy (手边的 便于使用的)",
    "meaning": "手边的；便于使用的",
    "example": "It looks handy."
  },
  {
    "word": "hang",
    "phonetic": "/hæp/",
    "root": "hang (挂 悬 吊死)",
    "meaning": "挂，悬；吊死",
    "example": "You can hang it."
  },
  {
    "word": "happen",
    "phonetic": "/'hæpən/",
    "root": "happen (发生 碰巧 恰好)",
    "meaning": "发生；碰巧，恰好",
    "example": "What happened?"
  },
  {
    "word": "happy",
    "phonetic": "/'hæpi/",
    "root": "happy (快乐的 幸福的)",
    "meaning": "快乐的；幸福的",
    "example": "It is very happy."
  },
  {
    "word": "harbour",
    "phonetic": "/‘ha:bə/",
    "root": "harbour (海港 港口 vt.庇护)",
    "meaning": "海港，港口 vt.庇护",
    "example": "I like the harbour."
  },
  {
    "word": "hard",
    "phonetic": "/'ha:d/",
    "root": "hard (硬的 困难的)",
    "meaning": "硬的；困难的",
    "example": "He studies hard."
  },
  {
    "word": "harden",
    "phonetic": "/'ha:dn/",
    "root": "hard(困难的) + -en(使成为/...的)",
    "meaning": "使变硬 vi.变硬",
    "example": "I harden it."
  },
  {
    "word": "hardly",
    "phonetic": "/'ha:dli/",
    "root": "hard(困难的) + -ly(副词（...地）)",
    "meaning": "几乎不，简直不",
    "example": "He did it hardly."
  },
  {
    "word": "hardship",
    "phonetic": "/'ha:dfip/",
    "root": "hard(困难的) + -ship(身份/关系/状态)",
    "meaning": "艰难，困苦",
    "example": "I like the hardship."
  },
  {
    "word": "hardware",
    "phonetic": "/'ha:dweə/",
    "root": "hardware (五金器具 硬件)",
    "meaning": "五金器具；硬件",
    "example": "Look at the hardware."
  },
  {
    "word": "harm",
    "phonetic": "/ha:m/",
    "root": "harm (伤害 损害 vt.损害)",
    "meaning": "伤害，损害 vt.损害",
    "example": "Look at the harm."
  },
  {
    "word": "harmony",
    "phonetic": "/'ha:mɔni/",
    "root": "harmony (调合 协调 和谐)",
    "meaning": "调合，协调，和谐",
    "example": "This is the harmony."
  },
  {
    "word": "harness",
    "phonetic": "/'ha:nis/",
    "root": "harness (治理 n.马具 挽具)",
    "meaning": "治理 n.马具，挽具",
    "example": "I harness it."
  },
  {
    "word": "harsh",
    "phonetic": "/ha:ʃ/",
    "root": "harsh (严厉的 刺耳的)",
    "meaning": "严厉的；刺耳的",
    "example": "It looks harsh."
  },
  {
    "word": "harvest",
    "phonetic": "/'ha:vist/",
    "root": "harvest (收获 收成 vt.收割)",
    "meaning": "收获，收成 vt.收割",
    "example": "I can see the harvest."
  },
  {
    "word": "haste",
    "phonetic": "/heist/",
    "root": "haste (急速 急忙 草率)",
    "meaning": "急速，急忙；草率",
    "example": "I like the haste."
  },
  {
    "word": "hat",
    "phonetic": "/hæt/",
    "root": "hat (帽子(一般指有边的))",
    "meaning": "帽子(一般指有边的)",
    "example": "I like the hat."
  },
  {
    "word": "hate",
    "phonetic": "/heit/",
    "root": "hate (恨 憎恨 不喜欢)",
    "meaning": "恨，憎恨；不喜欢",
    "example": "I hate lies."
  },
  {
    "word": "hatred",
    "phonetic": "/'heitrid/",
    "root": "hatred (憎恶 憎恨 仇恨)",
    "meaning": "憎恶，憎恨，仇恨",
    "example": "This is the hatred."
  },
  {
    "word": "have",
    "phonetic": "/hæv, həv/",
    "root": "have (已经 vt.有 吃)",
    "meaning": "aux.已经 vt.有；吃",
    "example": "I have a book."
  },
  {
    "word": "hay",
    "phonetic": "/hei/",
    "root": "hay (干草)",
    "meaning": "干草",
    "example": "Look at the hay."
  },
  {
    "word": "hazard",
    "phonetic": "/'hæzəd/",
    "root": "hazard (危险 公害)",
    "meaning": "危险；公害",
    "example": "This is the hazard."
  },
  {
    "word": "he",
    "phonetic": "/hi:/",
    "root": "he ((主格)他)",
    "meaning": "(主格)他",
    "example": "He is tall."
  },
  {
    "word": "head",
    "phonetic": "/hed/",
    "root": "head (头 上端 vt.率领)",
    "meaning": "头；上端 vt.率领",
    "example": "Look at the head."
  },
  {
    "word": "headache",
    "phonetic": "/'hedeik/",
    "root": "headache (头痛 头痛的事)",
    "meaning": "头痛；头痛的事",
    "example": "I like the headache."
  },
  {
    "word": "heading",
    "phonetic": "/'hediŋ/",
    "root": "heading (标题 题词 题名)",
    "meaning": "标题，题词，题名",
    "example": "This is the heading."
  },
  {
    "word": "headline",
    "phonetic": "/'hedlain/",
    "root": "headline (大字标题 新闻提要)",
    "meaning": "大字标题；新闻提要",
    "example": "Look at the headline."
  },
  {
    "word": "headquarters",
    "phonetic": "/'hed'kwɔ :toz/",
    "root": "headquarters (司令部 总部)",
    "meaning": "司令部；总部",
    "example": "I like the headquarters."
  },
  {
    "word": "health",
    "phonetic": "/helθ/",
    "root": "heal(使（伤病）痊愈) + -th(名词（性质）)",
    "meaning": "健康，健康状况",
    "example": "Look at the health."
  },
  {
    "word": "healthy",
    "phonetic": "/'helθi/",
    "root": "healthy (健康的 有益健康的)",
    "meaning": "健康的；有益健康的",
    "example": "This is very healthy."
  },
  {
    "word": "heap",
    "phonetic": "/hi:p/",
    "root": "heap ((一)堆 大量)",
    "meaning": "(一)堆；大量",
    "example": "Look at the heap."
  },
  {
    "word": "hear",
    "phonetic": "/hiə/",
    "root": "hear (听见 审讯 听说)",
    "meaning": "听见；审讯；听说",
    "example": "I hear a sound."
  },
  {
    "word": "heart",
    "phonetic": "/ha:t/",
    "root": "heart (心 内心 勇气)",
    "meaning": "心，内心；勇气",
    "example": "This is the heart."
  },
  {
    "word": "heat",
    "phonetic": "/hi:t/",
    "root": "heat (热 炎热 vi.变热)",
    "meaning": "热，炎热 vi.变热",
    "example": "Look at the heat."
  },
  {
    "word": "heaven",
    "phonetic": "/'hevn/",
    "root": "heaven (天堂 天 天空)",
    "meaning": "天堂；天，天空",
    "example": "I like the heaven."
  },
  {
    "word": "heavy",
    "phonetic": "/'hevi/",
    "root": "heavy (重的 大的 充满的)",
    "meaning": "重的；大的；充满的",
    "example": "It is heavy."
  },
  {
    "word": "hedge",
    "phonetic": "/hed5/",
    "root": "hedge (篱笆 树篱 障碍物)",
    "meaning": "篱笆，树篱；障碍物",
    "example": "I can see the hedge."
  },
  {
    "word": "heel",
    "phonetic": "/hi:l/",
    "root": "heel (脚后跟 踵 后跟)",
    "meaning": "脚后跟，踵，后跟",
    "example": "Look at the heel."
  },
  {
    "word": "height",
    "phonetic": "/hait/",
    "root": "height (高 高度 高处)",
    "meaning": "高，高度；高处",
    "example": "I like the height."
  },
  {
    "word": "helicopter",
    "phonetic": "/'helikɔptə/",
    "root": "helicopter (直升机)",
    "meaning": "直升机",
    "example": "I like the helicopter."
  },
  {
    "word": "hell",
    "phonetic": "/hel/",
    "root": "hell (地狱 极大的痛苦)",
    "meaning": "地狱；极大的痛苦",
    "example": "I can see the hell."
  },
  {
    "word": "hello",
    "phonetic": "/'hə'lou/",
    "root": "hello (喂)",
    "meaning": "喂",
    "example": "Hello, how are you?"
  },
  {
    "word": "help",
    "phonetic": "/help/",
    "root": "help (帮助 援助 n.帮手)",
    "meaning": "帮助；援助 n.帮手",
    "example": "Can you help me?"
  },
  {
    "word": "helpful",
    "phonetic": "/'helpful/",
    "root": "help(帮助) + -ful(充满...的)",
    "meaning": "给予帮助的；有用的",
    "example": "It is very helpful."
  },
  {
    "word": "helpless",
    "phonetic": "/'helplis/",
    "root": "help(帮助) + -less(无...的)",
    "meaning": "无助的；无能的",
    "example": "It looks helpless."
  },
  {
    "word": "hen",
    "phonetic": "/hen/",
    "root": "hen (母鸡 雌禽)",
    "meaning": "母鸡，雌禽",
    "example": "I can see the hen."
  },
  {
    "word": "hence",
    "phonetic": "/hens/",
    "root": "hence (因此 所以 今后)",
    "meaning": "因此，所以；今后",
    "example": "He ran hence."
  },
  {
    "word": "her",
    "phonetic": "/hə :, hə/",
    "root": "her ((宾格)她 她的)",
    "meaning": "(宾格)她；她的",
    "example": "I called her."
  },
  {
    "word": "herd",
    "phonetic": "/hə :d/",
    "root": "herd (兽群 牧群 vt.放牧)",
    "meaning": "兽群，牧群 vt.放牧",
    "example": "I like the herd."
  },
  {
    "word": "here",
    "phonetic": "/hiə/",
    "root": "here (这里 向这里)",
    "meaning": "这里；向这里",
    "example": "Come here, please."
  },
  {
    "word": "hero",
    "phonetic": "/'hiɔrəu/",
    "root": "hero (男主角 英雄 勇士)",
    "meaning": "男主角；英雄；勇士",
    "example": "This is the hero."
  },
  {
    "word": "hers",
    "phonetic": "/hə :z/",
    "root": "hers (她的(所有物))",
    "meaning": "她的(所有物)",
    "example": "The bag is hers."
  },
  {
    "word": "herself",
    "phonetic": "/hə :'self/",
    "root": "herself (她自己 她亲自)",
    "meaning": "她自己；她亲自",
    "example": "I can see the herself."
  },
  {
    "word": "hesitate",
    "phonetic": "/'heziteit/",
    "root": "hesitate (犹豫 踌躇 含糊)",
    "meaning": "犹豫，踌躇；含糊",
    "example": "We hesitate it."
  },
  {
    "word": "hi",
    "phonetic": "/hai/",
    "root": "hi (嗨(表示问候等))",
    "meaning": "嗨(表示问候等)",
    "example": "Hi, nice to meet you."
  },
  {
    "word": "hide",
    "phonetic": "/haid/",
    "root": "hide (把 …藏起来 隐瞒)",
    "meaning": "把 …藏起来；隐瞒",
    "example": "You can hide it."
  },
  {
    "word": "high",
    "phonetic": "/hai/",
    "root": "high (高的 高级的 ad.高)",
    "meaning": "高的；高级的 ad.高",
    "example": "It looks high."
  },
  {
    "word": "highly",
    "phonetic": "/'haili/",
    "root": "high(高的) + -ly(副词（...地）)",
    "meaning": "高度地，很，非常",
    "example": "He ran highly."
  },
  {
    "word": "highway",
    "phonetic": "/'haiwei/",
    "root": "highway (公路 大路)",
    "meaning": "公路；大路",
    "example": "I can see the highway."
  },
  {
    "word": "hill",
    "phonetic": "/hil/",
    "root": "hill (小山 山岗 丘陵)",
    "meaning": "小山，山岗；丘陵",
    "example": "I can see the hill."
  },
  {
    "word": "hillside",
    "phonetic": "/'hil'said/",
    "root": "hillside ((小山)山腰 山坡)",
    "meaning": "(小山)山腰，山坡",
    "example": "Look at the hillside."
  },
  {
    "word": "him",
    "phonetic": "/him/",
    "root": "him ((宾格)他)",
    "meaning": "(宾格)他",
    "example": "I saw him."
  },
  {
    "word": "himself",
    "phonetic": "/him'self/",
    "root": "himself (他自己 他亲自)",
    "meaning": "他自己；他亲自",
    "example": "Look at the himself."
  },
  {
    "word": "hint",
    "phonetic": "/hint/",
    "root": "hint (暗示 示意 建议)",
    "meaning": "暗示，示意；建议",
    "example": "I like the hint."
  },
  {
    "word": "hire",
    "phonetic": "/'haiə/",
    "root": "hire (租借 n.租用 雇用)",
    "meaning": "租借 n.租用，雇用",
    "example": "I hire it."
  },
  {
    "word": "his",
    "phonetic": "/his/",
    "root": "his (他的 他的东西)",
    "meaning": "他的，他的东西",
    "example": "This is his bike."
  },
  {
    "word": "historical",
    "phonetic": "/his'tɔrikəl/",
    "root": "historic(历史的 历史性的) + -al(...的)",
    "meaning": "历史的，有关历史的",
    "example": "It looks historical."
  },
  {
    "word": "history",
    "phonetic": "/'histəri/",
    "root": "history (历史 个人经历)",
    "meaning": "历史；个人经历",
    "example": "Look at the history."
  },
  {
    "word": "hit",
    "phonetic": "/hit/",
    "root": "hit (打 碰撞 n.击)",
    "meaning": "打；碰撞 n.击",
    "example": "Please hit it."
  },
  {
    "word": "hobby",
    "phonetic": "/'hɔbi/",
    "root": "hobby (业余爱好 癖好)",
    "meaning": "业余爱好，癖好",
    "example": "This is the hobby."
  },
  {
    "word": "hold",
    "phonetic": "/hould/",
    "root": "hold (拿住 掌握 拥有)",
    "meaning": "拿住；掌握；拥有",
    "example": "Hold my hand."
  },
  {
    "word": "hole",
    "phonetic": "/hɔul/",
    "root": "hole (洞 孔眼 裂开处)",
    "meaning": "洞；孔眼，裂开处",
    "example": "Look at the hole."
  },
  {
    "word": "holiday",
    "phonetic": "/'holədi/",
    "root": "holiday (假日 节日 假期)",
    "meaning": "假日，节日；假期",
    "example": "Look at the holiday."
  },
  {
    "word": "hollow",
    "phonetic": "/'hɔ lou/",
    "root": "hollow (空的 空洞的)",
    "meaning": "空的；空洞的",
    "example": "It is hollow."
  },
  {
    "word": "holy",
    "phonetic": "/'həuli/",
    "root": "holy (神圣的 圣洁的)",
    "meaning": "神圣的；圣洁的",
    "example": "It is very holy."
  },
  {
    "word": "home",
    "phonetic": "/houm/",
    "root": "home (家 家乡 a.家庭的)",
    "meaning": "家；家乡 a.家庭的",
    "example": "I like the home."
  },
  {
    "word": "honest",
    "phonetic": "/'ɔnist/",
    "root": "honest (诚实的 可敬的)",
    "meaning": "诚实的；可敬的",
    "example": "It is honest."
  },
  {
    "word": "honey",
    "phonetic": "/'hAni/",
    "root": "honey (蜜 蜂蜜 甜 甜蜜)",
    "meaning": "蜜， 蜂蜜；甜，甜蜜",
    "example": "I like the honey."
  },
  {
    "word": "honour",
    "phonetic": "/'ɔnə/",
    "root": "honour (光荣 尊敬 敬意)",
    "meaning": "光荣；尊敬，敬意",
    "example": "I can see the honour."
  },
  {
    "word": "honourable",
    "phonetic": "/'ɔnərobl/",
    "root": "honour(光荣 尊敬 敬意) + -able(可...的)",
    "meaning": "诚实的；光荣的",
    "example": "It is honourable."
  },
  {
    "word": "hook",
    "phonetic": "/huk/",
    "root": "hook (钩 挂钩 vt.钩住)",
    "meaning": "钩，挂钩 vt.钩住",
    "example": "I like the hook."
  },
  {
    "word": "hope",
    "phonetic": "/həup/",
    "root": "hope (&vt.&vi.希望)",
    "meaning": "&vt.&vi.希望",
    "example": "I hope so."
  },
  {
    "word": "hopeful",
    "phonetic": "/'houpful/",
    "root": "hope(希望) + -ful(充满...的)",
    "meaning": "有希望的",
    "example": "This is very hopeful."
  },
  {
    "word": "hopeless",
    "phonetic": "/'houplis/",
    "root": "hope(希望) + -less(无...的)",
    "meaning": "没有希望的，绝望的",
    "example": "This is very hopeless."
  },
  {
    "word": "horizon",
    "phonetic": "/hə'raizn/",
    "root": "horizon (地平线 眼界 见识)",
    "meaning": "地平线；眼界，见识",
    "example": "I like the horizon."
  },
  {
    "word": "horizontal",
    "phonetic": "/hɔri'zɔntl/",
    "root": "horizontal (地平的 水平的)",
    "meaning": "地平的；水平的",
    "example": "It is very horizontal."
  },
  {
    "word": "horn",
    "phonetic": "/hɔ :n/",
    "root": "horn (号角 警报器 角)",
    "meaning": "号角；警报器；角",
    "example": "I like the horn."
  },
  {
    "word": "horror",
    "phonetic": "/‘hɔrə/",
    "root": "horror (恐怖 战栗 憎恶)",
    "meaning": "恐怖；战栗；憎恶",
    "example": "This is the horror."
  },
  {
    "word": "horse",
    "phonetic": "/hɔ :s/",
    "root": "horse (马 马科动物)",
    "meaning": "马；马科动物",
    "example": "I can see the horse."
  },
  {
    "word": "horsepower",
    "phonetic": "/‘hɔ :spauə/",
    "root": "horsepower (马力)",
    "meaning": "马力",
    "example": "Look at the horsepower."
  },
  {
    "word": "hospital",
    "phonetic": "/'hɔspitl/",
    "root": "hospital (医院)",
    "meaning": "医院",
    "example": "This is the hospital."
  },
  {
    "word": "host",
    "phonetic": "/həust/",
    "root": "host (主人 东道主)",
    "meaning": "主人；东道主",
    "example": "Look at the host."
  },
  {
    "word": "hostile",
    "phonetic": "/'hɔstail/",
    "root": "hostile (敌方的 不友善的)",
    "meaning": "敌方的；不友善的",
    "example": "It looks hostile."
  },
  {
    "word": "hot",
    "phonetic": "/hɔt/",
    "root": "hot (热的 刺激的 辣的)",
    "meaning": "热的；刺激的；辣的",
    "example": "This is very hot."
  },
  {
    "word": "hotel",
    "phonetic": "/hɔu'tel/",
    "root": "hotel (旅馆)",
    "meaning": "旅馆",
    "example": "Look at the hotel."
  },
  {
    "word": "hour",
    "phonetic": "/'auɔ/",
    "root": "hour (小时 时间 时刻)",
    "meaning": "小时；时间，时刻",
    "example": "Look at the hour."
  },
  {
    "word": "house",
    "phonetic": "/haus/",
    "root": "house (房屋 住宅 商号)",
    "meaning": "房屋，住宅；商号",
    "example": "Look at the house."
  },
  {
    "word": "household",
    "phonetic": "/'haushould/",
    "root": "household (家庭 户 家务)",
    "meaning": "家庭，户；家务",
    "example": "I like the household."
  },
  {
    "word": "housewife",
    "phonetic": "/'hauswaif/",
    "root": "housewife (家庭主妇)",
    "meaning": "家庭主妇",
    "example": "I can see the housewife."
  },
  {
    "word": "how",
    "phonetic": "/hau/",
    "root": "how (怎么 怎样 多少)",
    "meaning": "怎么；怎样；多少",
    "example": "He did it how."
  },
  {
    "word": "however",
    "phonetic": "/hau'evə/",
    "root": "however (然而 不管怎样)",
    "meaning": "然而；不管怎样",
    "example": "I like tea however coffee."
  },
  {
    "word": "huge",
    "phonetic": "/hju:d3/",
    "root": "huge (巨大的 庞大的)",
    "meaning": "巨大的，庞大的",
    "example": "It is huge."
  },
  {
    "word": "human",
    "phonetic": "/'hju:mɔn/",
    "root": "human (人的 人类的 n.人)",
    "meaning": "人的，人类的 n.人",
    "example": "This is very human."
  },
  {
    "word": "humble",
    "phonetic": "/‘hAmbl/",
    "root": "humble (谦逊的 地位低下的)",
    "meaning": "谦逊的；地位低下的",
    "example": "It is humble."
  },
  {
    "word": "humorous",
    "phonetic": "/'hju:mɔrə s/",
    "root": "humorous (富于幽默的 诙谐的)",
    "meaning": "富于幽默的，诙谐的",
    "example": "It looks humorous."
  },
  {
    "word": "humour",
    "phonetic": "/‘hju:mo/",
    "root": "humour (幽默 诙谐 幽默感)",
    "meaning": "幽默，诙谐，幽默感",
    "example": "Look at the humour."
  },
  {
    "word": "hundred",
    "phonetic": "/'hAndrid/",
    "root": "hundred (百 百个 n.许多)",
    "meaning": "百，百个 n.许多",
    "example": "A hundred students joined."
  },
  {
    "word": "hunger",
    "phonetic": "/'hAŋgə/",
    "root": "hunger (饿 饥饿 渴望)",
    "meaning": "饿，饥饿；渴望",
    "example": "I like the hunger."
  },
  {
    "word": "hungry",
    "phonetic": "/'hAŋgri/",
    "root": "hungry (饥饿的 渴望的)",
    "meaning": "饥饿的；渴望的",
    "example": "This is very hungry."
  },
  {
    "word": "hunt",
    "phonetic": "/hAnt/",
    "root": "hunt (打猎 搜寻 vt.追猎)",
    "meaning": "打猎；搜寻 vt.追猎",
    "example": "Please hunt it."
  },
  {
    "word": "hurry",
    "phonetic": "/'hAri/",
    "root": "hurry (赶紧 vt.催促)",
    "meaning": "赶紧 vt.催促",
    "example": "I hurry it."
  },
  {
    "word": "hurt",
    "phonetic": "/hə :t/",
    "root": "hurt (使受伤 使痛心)",
    "meaning": "使受伤；使痛心",
    "example": "Please hurt it."
  },
  {
    "word": "husband",
    "phonetic": "/'hAzbənd/",
    "root": "husband (丈夫)",
    "meaning": "丈夫",
    "example": "Her husband is a teacher."
  },
  {
    "word": "hut",
    "phonetic": "/hAt/",
    "root": "hut (小屋 棚屋)",
    "meaning": "小屋，棚屋",
    "example": "I like the hut."
  },
  {
    "word": "hydrogen",
    "phonetic": "/'haidrid3ɔn/",
    "root": "词根 hydr(水)",
    "meaning": "氢",
    "example": "Look at the hydrogen."
  },
  {
    "word": "i",
    "phonetic": "/ai/",
    "root": "i ((主格)我)",
    "meaning": "(主格)我",
    "example": "I like English."
  },
  {
    "word": "ice",
    "phonetic": "/ais/",
    "root": "ice (冰 冰块 vt.冰镇)",
    "meaning": "冰，冰块 vt.冰镇",
    "example": "I like the ice."
  },
  {
    "word": "ice-cream",
    "phonetic": "/'ais'kri:m/",
    "root": "ice(冰) + cream(奶油)",
    "meaning": "冰淇淋",
    "example": "I like ice-cream in summer."
  },
  {
    "word": "idea",
    "phonetic": "/ai'dio/",
    "root": "idea (想法 思想 意见)",
    "meaning": "想法；思想；意见",
    "example": "I like the idea."
  },
  {
    "word": "ideal",
    "phonetic": "/ai'diol/",
    "root": "ideal (理想的 观念的)",
    "meaning": "理想的；观念的",
    "example": "This is very ideal."
  },
  {
    "word": "identical",
    "phonetic": "/ai'dentikə l/",
    "root": "identical (完全相同的 同一的)",
    "meaning": "完全相同的；同一的",
    "example": "This is very identical."
  },
  {
    "word": "identify",
    "phonetic": "/ai'dentifai/",
    "root": "identify (认出 识别 鉴定)",
    "meaning": "认出，识别，鉴定",
    "example": "I identify it."
  },
  {
    "word": "idle",
    "phonetic": "/'aidl/",
    "root": "idle (空闲的 懒散的)",
    "meaning": "空闲的；懒散的",
    "example": "It is very idle."
  },
  {
    "word": "if",
    "phonetic": "/if/",
    "root": "if (假如 如果)",
    "meaning": "假如，如果",
    "example": "If it rains, we will stay home."
  },
  {
    "word": "ignorant",
    "phonetic": "/'ignərənt/",
    "root": "ignorant (不知道的 无知的)",
    "meaning": "不知道的；无知的",
    "example": "It is very ignorant."
  },
  {
    "word": "ignore",
    "phonetic": "/ig'nɔ :/",
    "root": "ignore (不顾 不理 忽视)",
    "meaning": "不顾，不理，忽视",
    "example": "You can ignore it."
  },
  {
    "word": "ill",
    "phonetic": "/il/",
    "root": "ill (有病的 坏的 ad.坏)",
    "meaning": "有病的；坏的 ad.坏",
    "example": "She is ill today."
  },
  {
    "word": "illegal",
    "phonetic": "/i'li:gəl/",
    "root": "illegal (不合法的 非法的)",
    "meaning": "不合法的，非法的",
    "example": "It looks illegal."
  },
  {
    "word": "illness",
    "phonetic": "/'ilnis/",
    "root": "ill(病的 不健康的) + -ness(名词（性质/状态）)",
    "meaning": "病，疾病",
    "example": "Look at the illness."
  },
  {
    "word": "illustrate",
    "phonetic": "/'iləstreit/",
    "root": "illustrate ((用图等)说明)",
    "meaning": "(用图等)说明",
    "example": "We illustrate it."
  },
  {
    "word": "illustration",
    "phonetic": "/iləs'treifon/",
    "root": "illustration (说明 图解 例证)",
    "meaning": "说明，图解；例证",
    "example": "Look at the illustration."
  },
  {
    "word": "image",
    "phonetic": "/'imid3/",
    "root": "image (像 形象 映象)",
    "meaning": "像；形象；映象",
    "example": "I like the image."
  },
  {
    "word": "imaginary",
    "phonetic": "/i'mædsinori/",
    "root": "imaginary (想象中的 假想的)",
    "meaning": "想象中的，假想的",
    "example": "This is very imaginary."
  },
  {
    "word": "imagination",
    "phonetic": "/imedsi'neiʃon/",
    "root": "imagination (想象 想象力 空想 im)",
    "meaning": "想象；想象力；空想 imagine/i'mædsin/ vt.想象，设想；料想",
    "example": "This is the imagination."
  },
  {
    "word": "imitate",
    "phonetic": "/'imiteit/",
    "root": "imitate (模仿 仿效 仿制)",
    "meaning": "模仿，仿效；仿制",
    "example": "Please imitate it."
  },
  {
    "word": "immediate",
    "phonetic": "/i'mi:djət/",
    "root": "immediate (立即的 直接的)",
    "meaning": "立即的；直接的",
    "example": "This is very immediate."
  },
  {
    "word": "immense",
    "phonetic": "/i'mens/",
    "root": "immense (巨大的 极好的)",
    "meaning": "巨大的；极好的",
    "example": "It is very immense."
  },
  {
    "word": "immigrant",
    "phonetic": "/'imigrənt/",
    "root": "immigrant (移民 a.移民的)",
    "meaning": "移民 a.移民的",
    "example": "Look at the immigrant."
  },
  {
    "word": "impact",
    "phonetic": "/'impækt/",
    "root": "impact (影响 作用 冲击)",
    "meaning": "影响，作用；冲击",
    "example": "This is the impact."
  },
  {
    "word": "impatient",
    "phonetic": "/im'peifənt/",
    "root": "impatient (不耐烦的 急躁的)",
    "meaning": "不耐烦的，急躁的",
    "example": "This is very impatient."
  },
  {
    "word": "implication",
    "phonetic": "/impli'keiʃɔn/",
    "root": "implication (含义 暗示 暗指 imp)",
    "meaning": "含义，暗示，暗指 imply/ im'plai/ vt.暗示，意指",
    "example": "I like the implication."
  },
  {
    "word": "import",
    "phonetic": "/im'pɔ :t 'impɔ :t/",
    "root": "import (&n.输入 进口)",
    "meaning": "&n.输入，进口",
    "example": "We import it."
  },
  {
    "word": "importance",
    "phonetic": "/im'pɔ :təns/",
    "root": "import(& n. 进口输入) + -ance(名词（性质/状态）)",
    "meaning": "重要；重要性",
    "example": "Look at the importance."
  },
  {
    "word": "important",
    "phonetic": "/im'pɔ :tənt/",
    "root": "import(& n. 进口输入) + -ant(...的/人/物)",
    "meaning": "重要的；有势力的",
    "example": "It looks important."
  },
  {
    "word": "impose",
    "phonetic": "/im'pəuz/",
    "root": "impose (把 …强加 征(税))",
    "meaning": "把 …强加；征(税)",
    "example": "We impose it."
  },
  {
    "word": "impossible",
    "phonetic": "/im'pɔ səbl/",
    "root": "impossible (不可能的 办不到的)",
    "meaning": "不可能的，办不到的",
    "example": "This is very impossible."
  },
  {
    "word": "impress",
    "phonetic": "/im'pres,‘impres/",
    "root": "impress (给.深刻印象)",
    "meaning": "给.深刻印象",
    "example": "Please impress it."
  },
  {
    "word": "impression",
    "phonetic": "/im'prefən/",
    "root": "impression (印 印象 印记)",
    "meaning": "印；印象；印记",
    "example": "I can see the impression."
  },
  {
    "word": "impressive",
    "phonetic": "/im'presiv/",
    "root": "impress(留下极深的印象) + -ive(有...性质的)",
    "meaning": "给人印象深刻的",
    "example": "This is very impressive."
  },
  {
    "word": "improve",
    "phonetic": "/im'pru:v/",
    "root": "improve (使更好 vi.改善)",
    "meaning": "使更好 vi.改善",
    "example": "I improve it."
  },
  {
    "word": "improvement",
    "phonetic": "/im'pru:vmɔnt/",
    "root": "improve(提高 改善) + -ment(名词（行为/结果）)",
    "meaning": "改进，改善；改进处 in/ in/ prep.在 …里 ad.进，入",
    "example": "This is the improvement."
  },
  {
    "word": "inch",
    "phonetic": "/intʃ/",
    "root": "inch (英寸)",
    "meaning": "英寸",
    "example": "This is the inch."
  },
  {
    "word": "incident",
    "phonetic": "/'insidənt/",
    "root": "incident (发生的事 事件)",
    "meaning": "发生的事；事件",
    "example": "This is the incident."
  },
  {
    "word": "incline",
    "phonetic": "/in'klain/",
    "root": "incline (斜坡 vt.使倾斜)",
    "meaning": "斜坡 vt.使倾斜",
    "example": "This is the incline."
  },
  {
    "word": "include",
    "phonetic": "/in'klu:d/",
    "root": "include (包括 包含)",
    "meaning": "包括，包含",
    "example": "I include it."
  },
  {
    "word": "income",
    "phonetic": "/'inkAm/",
    "root": "income (收入 收益 进款)",
    "meaning": "收入；收益；进款",
    "example": "I can see the income."
  },
  {
    "word": "increase",
    "phonetic": "/in'kri:s,'inkri:s/",
    "root": "increase (&vi.&n.增加)",
    "meaning": "&vi.&n.增加",
    "example": "You can increase it."
  },
  {
    "word": "increasingly",
    "phonetic": "/in'kri:siŋ li/",
    "root": "increasingly (日益 越来越多地)",
    "meaning": "日益，越来越多地",
    "example": "He did it increasingly."
  },
  {
    "word": "indeed",
    "phonetic": "/in'di:d/",
    "root": "indeed (真正地 确实)",
    "meaning": "真正地；确实",
    "example": "This is very indeed."
  },
  {
    "word": "independence",
    "phonetic": "/indi'pendons/",
    "root": "independence (独立 自主 自立 ind)",
    "meaning": "独立，自主，自立 independent/ indi'pendənt/ a.独立的；自主的",
    "example": "Look at the independence."
  },
  {
    "word": "index",
    "phonetic": "/'indeks/",
    "root": "index (索引 指数 指标)",
    "meaning": "索引；指数；指标",
    "example": "This is the index."
  },
  {
    "word": "indian",
    "phonetic": "/'indiən/",
    "root": "indian (印度的 n.印度人)",
    "meaning": "印度的 n.印度人",
    "example": "It is indian."
  },
  {
    "word": "indicate",
    "phonetic": "/'indikeit/",
    "root": "indicate (标示 表示 表明)",
    "meaning": "标示，表示；表明",
    "example": "We indicate it."
  },
  {
    "word": "indication",
    "phonetic": "/indi'keiʃən/",
    "root": "indication (指示 表示 表明)",
    "meaning": "指示；表示；表明",
    "example": "Look at the indication."
  },
  {
    "word": "indifferent",
    "phonetic": "/in'difront/",
    "root": "indifferent (冷漠的 不积极的)",
    "meaning": "冷漠的；不积极的",
    "example": "It is very indifferent."
  },
  {
    "word": "indirect",
    "phonetic": "/indi'rekt/",
    "root": "indirect (间接的 不坦率的)",
    "meaning": "间接的；不坦率的",
    "example": "It looks indirect."
  },
  {
    "word": "indispensable",
    "phonetic": "/indis'penssbl/",
    "root": "indispensable (必不可少的 必需的 in)",
    "meaning": "必不可少的，必需的 individual/ indi'vidjuə l/ a.个别的；独特的",
    "example": "This is very indispensable."
  },
  {
    "word": "indoors",
    "phonetic": "/in'dɔ :z/",
    "root": "indoors (在室内 在屋里)",
    "meaning": "在室内，在屋里",
    "example": "He did it indoors."
  },
  {
    "word": "industrial",
    "phonetic": "/in'dAstriol/",
    "root": "industrial (工业的 产业的)",
    "meaning": "工业的；产业的",
    "example": "This is very industrial."
  },
  {
    "word": "industrialize",
    "phonetic": "/in'dAstriolaiz/",
    "root": "industrial(工业的 产业的) + -ize(使...化)",
    "meaning": "使工业化",
    "example": "Please industrialize it."
  },
  {
    "word": "industry",
    "phonetic": "/'indostri/",
    "root": "industry (工业 产业 勤劳)",
    "meaning": "工业，产业；勤劳",
    "example": "This is the industry."
  },
  {
    "word": "inevitable",
    "phonetic": "/in'evitobl/",
    "root": "inevitable (不可避免的 必然的)",
    "meaning": "不可避免的，必然的",
    "example": "It is inevitable."
  },
  {
    "word": "infant",
    "phonetic": "/'infont/",
    "root": "infant (婴儿 a.婴儿的)",
    "meaning": "婴儿 a.婴儿的",
    "example": "This is the infant."
  },
  {
    "word": "infect",
    "phonetic": "/in'fekt/",
    "root": "infect (传染 感染)",
    "meaning": "传染；感染",
    "example": "We infect it."
  },
  {
    "word": "infer",
    "phonetic": "/in'fɔ :/",
    "root": "infer (推论 推断 猜想)",
    "meaning": "推论，推断；猜想",
    "example": "You can infer it."
  },
  {
    "word": "inferior",
    "phonetic": "/in'fiɔriə/",
    "root": "inferior (下等的 劣等的)",
    "meaning": "下等的；劣等的",
    "example": "It looks inferior."
  },
  {
    "word": "infinite",
    "phonetic": "/'infinit/",
    "root": "infinite (无限的 无数的)",
    "meaning": "无限的；无数的",
    "example": "It is very infinite."
  },
  {
    "word": "influence",
    "phonetic": "/'influəns/",
    "root": "influence (影响 势力 vt.影响)",
    "meaning": "影响；势力 vt.影响",
    "example": "I can see the influence."
  },
  {
    "word": "influential",
    "phonetic": "/influ'enʃə l/",
    "root": "influential (有影响的 有权势的)",
    "meaning": "有影响的；有权势的",
    "example": "It is influential."
  },
  {
    "word": "inform",
    "phonetic": "/in'fɔ :m/",
    "root": "inform (通知 向..报告)",
    "meaning": "通知，向..报告",
    "example": "We inform it."
  },
  {
    "word": "information",
    "phonetic": "/infə'meifən/",
    "root": "inform(告诉 通知) + -ation(名词后缀（行为/状态）)",
    "meaning": "消息，信息；通知",
    "example": "Look at the information."
  },
  {
    "word": "inhabitant",
    "phonetic": "/in'hæbitənt/",
    "root": "inhabit(居住于 栖息于) + -ant(...的/人/物)",
    "meaning": "居民，住户",
    "example": "Look at the inhabitant."
  },
  {
    "word": "inherit",
    "phonetic": "/in'herit/",
    "root": "inherit (继承(传统等))",
    "meaning": "继承(传统等)",
    "example": "Please inherit it."
  },
  {
    "word": "initial",
    "phonetic": "/i'niʃɔ l/",
    "root": "initial (最初的 词首的)",
    "meaning": "最初的；词首的",
    "example": "It is very initial."
  },
  {
    "word": "injection",
    "phonetic": "/in'dsekʃən/",
    "root": "injection (注射 注入 充满)",
    "meaning": "注射，注入；充满",
    "example": "I like the injection."
  },
  {
    "word": "injure",
    "phonetic": "/'ind3ə/",
    "root": "injure (伤害 损害 损伤)",
    "meaning": "伤害，损害，损伤",
    "example": "Please injure it."
  },
  {
    "word": "injury",
    "phonetic": "/'indsɔri/",
    "root": "injury (损害 伤害 受伤处)",
    "meaning": "损害，伤害；受伤处",
    "example": "I like the injury."
  },
  {
    "word": "ink",
    "phonetic": "/iŋk/",
    "root": "ink (墨水 油墨)",
    "meaning": "墨水，油墨",
    "example": "This is the ink."
  },
  {
    "word": "inn",
    "phonetic": "/in/",
    "root": "inn (小旅店 小酒店)",
    "meaning": "小旅店；小酒店",
    "example": "I can see the inn."
  },
  {
    "word": "inner",
    "phonetic": "/'inə/",
    "root": "inn(小旅店小饭店) + -er(人/物/工具)",
    "meaning": "内部的；内心的",
    "example": "It looks inner."
  },
  {
    "word": "innocent",
    "phonetic": "/'inɔsnt/",
    "root": "innocent (清白的 幼稚的)",
    "meaning": "清白的，幼稚的",
    "example": "It looks innocent."
  },
  {
    "word": "input",
    "phonetic": "/'input/",
    "root": "input (输入 投入的资金)",
    "meaning": "输入；投入的资金",
    "example": "This is the input."
  },
  {
    "word": "inquire",
    "phonetic": "/in'kwaiə/",
    "root": "inquire (打听 询问 调查)",
    "meaning": "打听，询问；调查",
    "example": "Please inquire it."
  },
  {
    "word": "inquiry",
    "phonetic": "/in'kwaiəri/",
    "root": "inquiry (询问 打听 调查)",
    "meaning": "询问，打听；调查",
    "example": "I like the inquiry."
  },
  {
    "word": "insect",
    "phonetic": "/'insekt/",
    "root": "insect (昆虫 虫)",
    "meaning": "昆虫，虫",
    "example": "Look at the insect."
  },
  {
    "word": "insert",
    "phonetic": "/in'sɔ :t,'insɔ :t/",
    "root": "insert (插入 嵌入 登载)",
    "meaning": "插入；嵌入；登载",
    "example": "We insert it."
  },
  {
    "word": "inside",
    "phonetic": "/in'said/",
    "root": "inside (在 …里面 n.内部)",
    "meaning": "在 …里面 n.内部",
    "example": "The key is inside the box."
  },
  {
    "word": "insist",
    "phonetic": "/in'sist/",
    "root": "insist (坚持 坚持要求)",
    "meaning": "坚持；坚持要求",
    "example": "I insist it."
  },
  {
    "word": "inspect",
    "phonetic": "/in'spekt/",
    "root": "inspect (检查 审查 检阅)",
    "meaning": "检查，审查；检阅",
    "example": "I inspect it."
  },
  {
    "word": "inspire",
    "phonetic": "/in'spaiə/",
    "root": "inspire (鼓舞 给… 以灵感)",
    "meaning": "鼓舞；给… 以灵感",
    "example": "You can inspire it."
  },
  {
    "word": "install",
    "phonetic": "/in'stɔ :l/",
    "root": "install (安装 设置)",
    "meaning": "安装，设置",
    "example": "Please install it."
  },
  {
    "word": "installation",
    "phonetic": "/instɔ'leiʃon/",
    "root": "install(安装 设置) + -ation(名词后缀（行为/状态）)",
    "meaning": "安装；装置；设施",
    "example": "This is the installation."
  },
  {
    "word": "instance",
    "phonetic": "/'instons/",
    "root": "instance (例子 实例 事例)",
    "meaning": "例子，实例，事例",
    "example": "I can see the instance."
  },
  {
    "word": "instant",
    "phonetic": "/'instont/",
    "root": "instant (瞬间 a.立即的)",
    "meaning": "瞬间 a.立即的",
    "example": "This is very instant."
  },
  {
    "word": "instead",
    "phonetic": "/in'sted/",
    "root": "instead (代替 顶替 反而)",
    "meaning": "代替，顶替；反而",
    "example": "They worked instead."
  },
  {
    "word": "instinct",
    "phonetic": "/'instiŋkt/",
    "root": "instinct (本能 直觉 生性)",
    "meaning": "本能；直觉；生性",
    "example": "Look at the instinct."
  },
  {
    "word": "institute",
    "phonetic": "/'institju:t/",
    "root": "institute (研究所 学院)",
    "meaning": "研究所；学院",
    "example": "I can see the institute."
  },
  {
    "word": "institution",
    "phonetic": "/insti'tju:ʃɔn/",
    "root": "institution (协会 制度 习俗)",
    "meaning": "协会；制度，习俗",
    "example": "Look at the institution."
  },
  {
    "word": "instruct",
    "phonetic": "/in'strAkt/",
    "root": "instruct (教 指示 通知)",
    "meaning": "教；指示；通知",
    "example": "You can instruct it."
  },
  {
    "word": "instruction",
    "phonetic": "/in'strAkʃən/",
    "root": "instruction (命令 教学 教训)",
    "meaning": "命令；教学；教训",
    "example": "This is the instruction."
  },
  {
    "word": "instrument",
    "phonetic": "/'instrumənt/",
    "root": "instrument (仪器 工具 乐器)",
    "meaning": "仪器；工具；乐器",
    "example": "I like the instrument."
  },
  {
    "word": "insult",
    "phonetic": "/'insAlt,in'sAlt/",
    "root": "insult (&n.侮辱 凌辱)",
    "meaning": "&n.侮辱，凌辱",
    "example": "Please insult it."
  },
  {
    "word": "insurance",
    "phonetic": "/in'ʃuɔrəns/",
    "root": "insurance (保险 保险费)",
    "meaning": "保险；保险费",
    "example": "This is the insurance."
  },
  {
    "word": "insure",
    "phonetic": "/in'ʃuə/",
    "root": "insure (给 …保险 确保)",
    "meaning": "给 …保险；确保",
    "example": "You can insure it."
  },
  {
    "word": "intellectual",
    "phonetic": "/inti'lektjuəl/",
    "root": "intellectual (知识分子 a.智力的)",
    "meaning": "知识分子 a.智力的",
    "example": "Look at the intellectual."
  },
  {
    "word": "intelligence",
    "phonetic": "/in'telid3ons/",
    "root": "intelligence (智力 理解力 情报)",
    "meaning": "智力；理解力；情报",
    "example": "I like the intelligence."
  },
  {
    "word": "intelligent",
    "phonetic": "/in'telidsont/",
    "root": "intelligent (聪明的 理智的)",
    "meaning": "聪明的；理智的",
    "example": "It is intelligent."
  },
  {
    "word": "intend",
    "phonetic": "/in'tend/",
    "root": "intend (想要 打算 意指)",
    "meaning": "想要，打算；意指",
    "example": "I intend it."
  },
  {
    "word": "intense",
    "phonetic": "/in'tens/",
    "root": "intense (强烈的 紧张的)",
    "meaning": "强烈的；紧张的",
    "example": "It looks intense."
  },
  {
    "word": "intensity",
    "phonetic": "/in'tensiti/",
    "root": "intensity (强烈 剧烈 强度)",
    "meaning": "强烈，剧烈；强度",
    "example": "I like the intensity."
  },
  {
    "word": "intensive",
    "phonetic": "/in'tensiv/",
    "root": "intensive (加强的 精耕细作的)",
    "meaning": "加强的；精耕细作的",
    "example": "This is very intensive."
  },
  {
    "word": "intention",
    "phonetic": "/in'tenʃən/",
    "root": "intention (意图 意向 目的)",
    "meaning": "意图，意向，目的",
    "example": "Look at the intention."
  },
  {
    "word": "interaction",
    "phonetic": "/into'rækʃən/",
    "root": "inter-(相互/之间) + action(行动)",
    "meaning": "相互作用；干扰",
    "example": "This is the interaction."
  },
  {
    "word": "interest",
    "phonetic": "/'intrist/",
    "root": "interest (兴趣 利益 利息)",
    "meaning": "兴趣；利益；利息",
    "example": "This is the interest."
  },
  {
    "word": "interesting",
    "phonetic": "/'intristiŋ/",
    "root": "interesting (有趣的 引人入胜的)",
    "meaning": "有趣的，引人入胜的",
    "example": "It is very interesting."
  },
  {
    "word": "interfere",
    "phonetic": "/intɔ'fiɔ/",
    "root": "interfere (干涉 干预 妨碍)",
    "meaning": "干涉，干预；妨碍",
    "example": "You can interfere it."
  },
  {
    "word": "interference",
    "phonetic": "/intə'fiorəns/",
    "root": "interference (干涉 干预 阻碍)",
    "meaning": "干涉，干预；阻碍",
    "example": "This is the interference."
  },
  {
    "word": "interior",
    "phonetic": "/in'tioriə/",
    "root": "interior (内的 内地的n.内部)",
    "meaning": "内的；内地的n.内部",
    "example": "It is very interior."
  },
  {
    "word": "intermediate",
    "phonetic": "/into'mi:djot/",
    "root": "inter-(相互/之间) + mediate(居间的 间接的 vt.斡)",
    "meaning": "中间的；中级的",
    "example": "This is very intermediate."
  },
  {
    "word": "internal",
    "phonetic": "/in'tə :nl/",
    "root": "internal (内的 国内的)",
    "meaning": "内的；国内的",
    "example": "This is very internal."
  },
  {
    "word": "international",
    "phonetic": "/into(:)'næʃɔnl/",
    "root": "inter-(相互/之间) + national(国家的 全国性的民族的)",
    "meaning": "国际的，世界(性)的",
    "example": "It looks international."
  },
  {
    "word": "interpret",
    "phonetic": "/in'tə :prit/",
    "root": "interpret (解释 说明 口译)",
    "meaning": "解释，说明；口译",
    "example": "We interpret it."
  },
  {
    "word": "interpretation",
    "phonetic": "/intɔ :pri'teifən/",
    "root": "interpret(解释 说明 口译) + -ation(名词后缀（行为/状态）)",
    "meaning": "解释；口译",
    "example": "Look at the interpretation."
  },
  {
    "word": "interrupt",
    "phonetic": "/inte'rApt/",
    "root": "interrupt (打断 打扰 中止)",
    "meaning": "打断，打扰；中止",
    "example": "Please interrupt it."
  },
  {
    "word": "interval",
    "phonetic": "/'intəvə l/",
    "root": "interval (间隔 休息 间距)",
    "meaning": "间隔；休息；间距",
    "example": "I can see the interval."
  },
  {
    "word": "interview",
    "phonetic": "/'intəvju:/",
    "root": "inter-(相互/之间) + view(看法 见解 风景 景色)",
    "meaning": "接见；会见；面谈",
    "example": "I can see the interview."
  },
  {
    "word": "intimate",
    "phonetic": "/'intimit/",
    "root": "intimate (亲密的 个人的)",
    "meaning": "亲密的；个人的",
    "example": "It is intimate."
  },
  {
    "word": "into",
    "phonetic": "/'intu,'intə/",
    "root": "into (进 入 进入到)",
    "meaning": "进，入；进入到",
    "example": "He walked into the room."
  },
  {
    "word": "introduce",
    "phonetic": "/'intrə'dju:s/",
    "root": "introduce (介绍 引进 传入)",
    "meaning": "介绍；引进，传入",
    "example": "Please introduce it."
  },
  {
    "word": "introduction",
    "phonetic": "/intrə'dAkʃɔn/",
    "root": "introduction (介绍 引进 引言)",
    "meaning": "介绍；引进；引言",
    "example": "This is the introduction."
  },
  {
    "word": "invade",
    "phonetic": "/in'veid/",
    "root": "invade (入侵 侵略 侵袭)",
    "meaning": "入侵，侵略；侵袭",
    "example": "We invade it."
  },
  {
    "word": "invasion",
    "phonetic": "/in'vei3ən/",
    "root": "invasion (入侵 侵略 侵犯)",
    "meaning": "入侵，侵略；侵犯",
    "example": "I can see the invasion."
  },
  {
    "word": "invent",
    "phonetic": "/in'vent/",
    "root": "invent (发明 创造 捏造)",
    "meaning": "发明，创造；捏造",
    "example": "You can invent it."
  },
  {
    "word": "invention",
    "phonetic": "/in'venʃən/",
    "root": "invention (发明 创造 捏造)",
    "meaning": "发明，创造；捏造",
    "example": "This is the invention."
  },
  {
    "word": "inventor",
    "phonetic": "/in'ventə/",
    "root": "invent(发明 创造) + -or(人/物)",
    "meaning": "发明者；发明家",
    "example": "I can see the inventor."
  },
  {
    "word": "invest",
    "phonetic": "/in'vest/",
    "root": "invest (投资 投入)",
    "meaning": "投资；投入",
    "example": "We invest it."
  },
  {
    "word": "investigate",
    "phonetic": "/in'vestigeit/",
    "root": "investigate (&vi.调查)",
    "meaning": "&vi.调查",
    "example": "Please investigate it."
  },
  {
    "word": "investment",
    "phonetic": "/in'vestmɔnt/",
    "root": "invest(投资 投入) + -ment(名词（行为/结果）)",
    "meaning": "投资，投资额，投入 invisible/in'vizobl/ a.看不见的，无形的",
    "example": "I like the investment."
  },
  {
    "word": "invitation",
    "phonetic": "/invi'teiʃɔn/",
    "root": "invitation (邀请 招待 请束)",
    "meaning": "邀请，招待；请束",
    "example": "I can see the invitation."
  },
  {
    "word": "invite",
    "phonetic": "/in'vait/",
    "root": "invite (邀请 聘请 招待)",
    "meaning": "邀请，聘请；招待",
    "example": "We invite it."
  },
  {
    "word": "involve",
    "phonetic": "/in'vɔ lv/",
    "root": "involve (使卷入 牵涉)",
    "meaning": "使卷入；牵涉",
    "example": "We involve it."
  },
  {
    "word": "inward",
    "phonetic": "/'inwod/",
    "root": "inward (里面的 ad.向内)",
    "meaning": "里面的 ad.向内",
    "example": "This is very inward."
  },
  {
    "word": "iron",
    "phonetic": "/'aiən/",
    "root": "iron (铁 烙铁 vt.烫(衣))",
    "meaning": "铁；烙铁 vt.烫(衣)",
    "example": "Look at the iron."
  },
  {
    "word": "island",
    "phonetic": "/'ailond/",
    "root": "island (岛 岛屿)",
    "meaning": "岛，岛屿",
    "example": "I can see the island."
  },
  {
    "word": "isolate",
    "phonetic": "/'aisoleit/",
    "root": "isolate (使隔离 使孤立)",
    "meaning": "使隔离，使孤立",
    "example": "Please isolate it."
  },
  {
    "word": "issue",
    "phonetic": "/'ifu:/",
    "root": "issue (问题 发行 vt.发行)",
    "meaning": "问题；发行 vt.发行",
    "example": "I can see the issue."
  },
  {
    "word": "it",
    "phonetic": "/it/",
    "root": "it (这 那 它)",
    "meaning": "这，那，它",
    "example": "It is a cat."
  },
  {
    "word": "italian",
    "phonetic": "/i'tæljon/",
    "root": "italian (意大利的n.意大利人)",
    "meaning": "意大利的n.意大利人",
    "example": "It is very italian."
  },
  {
    "word": "item",
    "phonetic": "/'aitəm/",
    "root": "item (条 条款 一条)",
    "meaning": "条，条款； 一条",
    "example": "I like the item."
  },
  {
    "word": "its",
    "phonetic": "/its/",
    "root": "its (它的)",
    "meaning": "它的",
    "example": "The cat is licking its paw."
  },
  {
    "word": "itself",
    "phonetic": "/it'self/",
    "root": "itself (它自己 自身)",
    "meaning": "它自己；自身",
    "example": "I like the itself."
  },
  {
    "word": "jacket",
    "phonetic": "/'d3ækit/",
    "root": "jacket (短上衣 茄克衫)",
    "meaning": "短上衣，茄克衫",
    "example": "This is the jacket."
  },
  {
    "word": "jam",
    "phonetic": "/dsæm/",
    "root": "jam (果酱)",
    "meaning": "果酱",
    "example": "I like jam on bread."
  },
  {
    "word": "japanese",
    "phonetic": "/dsæpɔ'ni:z/",
    "root": "japanese (日本的 n.日本人)",
    "meaning": "日本的 n.日本人",
    "example": "This is very japanese."
  },
  {
    "word": "jar",
    "phonetic": "/d3a:/",
    "root": "jar (罐子 坛子 广口瓶)",
    "meaning": "罐子，坛子，广口瓶",
    "example": "I like the jar."
  },
  {
    "word": "jaw",
    "phonetic": "/d3ɔ :/",
    "root": "jaw (颌 颚)",
    "meaning": "颌，颚",
    "example": "Look at the jaw."
  },
  {
    "word": "jazz",
    "phonetic": "/d3æz/",
    "root": "jazz (爵士音乐 爵士舞曲)",
    "meaning": "爵士音乐，爵士舞曲",
    "example": "I like the jazz."
  },
  {
    "word": "jealous",
    "phonetic": "/'d3eləs/",
    "root": "jealous (妒忌的 猜疑的)",
    "meaning": "妒忌的；猜疑的",
    "example": "It is jealous."
  },
  {
    "word": "jet",
    "phonetic": "/d3et/",
    "root": "jet (喷气式飞机 喷嘴)",
    "meaning": "喷气式飞机；喷嘴",
    "example": "I can see the jet."
  },
  {
    "word": "jewel",
    "phonetic": "/'d3u:ə l/",
    "root": "jewel (宝石 宝石饰物)",
    "meaning": "宝石；宝石饰物",
    "example": "I like the jewel."
  },
  {
    "word": "job",
    "phonetic": "/d3ob/",
    "root": "job (职业 工作 零活)",
    "meaning": "职业；工作；零活",
    "example": "I can see the job."
  },
  {
    "word": "jpint",
    "phonetic": "/dsoint/",
    "root": "jpint (接头 接缝 关节)",
    "meaning": "接头，接缝；关节",
    "example": "I can see the jpint."
  },
  {
    "word": "joke",
    "phonetic": "/dSəuk/",
    "root": "joke (笑话 vi.说笑话)",
    "meaning": "笑话 vi.说笑话",
    "example": "I like the joke."
  },
  {
    "word": "journal",
    "phonetic": "/'d3ɔ :nl/",
    "root": "journal (日报 杂志 日志)",
    "meaning": "日报，杂志；日志",
    "example": "I like the journal."
  },
  {
    "word": "journey",
    "phonetic": "/'dsə :ni/",
    "root": "journey (旅行 旅程 n.旅行)",
    "meaning": "旅行，旅程 n.旅行",
    "example": "Look at the journey."
  },
  {
    "word": "joy",
    "phonetic": "/d3ɔ i/",
    "root": "joy (欢乐 喜悦 乐事)",
    "meaning": "欢乐，喜悦；乐事",
    "example": "Look at the joy."
  },
  {
    "word": "judge",
    "phonetic": "/d3Ad3/",
    "root": "词根 jud(判断)",
    "meaning": "法官；裁判员",
    "example": "I like the judge."
  },
  {
    "word": "judgement",
    "phonetic": "/'d3Ad3mɔnt/",
    "root": "judge(裁判审判员法官vt. 判) + -ment(名词（行为/结果）)",
    "meaning": "意见；审判；判断",
    "example": "I can see the judgement."
  },
  {
    "word": "juice",
    "phonetic": "/dsu:s/",
    "root": "juice ((水果等)汁 液)",
    "meaning": "(水果等)汁，液",
    "example": "Look at the juice."
  },
  {
    "word": "july",
    "phonetic": "/dsu:'lai/",
    "root": "july (七月)",
    "meaning": "七月",
    "example": "Look at the july."
  },
  {
    "word": "jump",
    "phonetic": "/d3Amp/",
    "root": "jump (跳 暴涨 vt.跳过)",
    "meaning": "跳；暴涨 vt.跳过",
    "example": "This is the jump."
  },
  {
    "word": "june",
    "phonetic": "/d3u:n/",
    "root": "june (六月)",
    "meaning": "六月",
    "example": "This is the june."
  },
  {
    "word": "jungle",
    "phonetic": "/'d3Aŋgl/",
    "root": "jungle (丛林 密林 莽丛)",
    "meaning": "丛林，密林，莽丛",
    "example": "I can see the jungle."
  },
  {
    "word": "junior",
    "phonetic": "/'d3u:njə/",
    "root": "junior (年少的 n.晚辈)",
    "meaning": "年少的 n.晚辈",
    "example": "This is very junior."
  },
  {
    "word": "jury",
    "phonetic": "/'dsuəri/",
    "root": "jury (陪审团 评奖团)",
    "meaning": "陪审团；评奖团",
    "example": "This is the jury."
  },
  {
    "word": "just",
    "phonetic": "/dsAst/",
    "root": "just (刚才 只是 正好)",
    "meaning": "刚才；只是；正好",
    "example": "I just finished my homework."
  },
  {
    "word": "justice",
    "phonetic": "/'d3Astis/",
    "root": "词根 jus(法律/公正)",
    "meaning": "正义，公正；司法",
    "example": "I like the justice."
  },
  {
    "word": "justify",
    "phonetic": "/'d3Astifai/",
    "root": "just(刚刚 方才) + -ify(使...化)",
    "meaning": "证明…是正当的",
    "example": "I justify it."
  },
  {
    "word": "keen",
    "phonetic": "/ki:n/",
    "root": "keen (热心的 激烈的)",
    "meaning": "热心的；激烈的",
    "example": "It is keen."
  },
  {
    "word": "keep",
    "phonetic": "/ki:p/",
    "root": "keep (保持 坚持)",
    "meaning": "保持；坚持",
    "example": "Keep the change."
  },
  {
    "word": "kettle",
    "phonetic": "/'ketl/",
    "root": "kettle (水壶 水锅)",
    "meaning": "水壶，水锅",
    "example": "I like the kettle."
  },
  {
    "word": "key",
    "phonetic": "/ki:/",
    "root": "key (钥匙 键 答案)",
    "meaning": "钥匙；键；答案",
    "example": "I like the key."
  },
  {
    "word": "keyboard",
    "phonetic": "/'kibɔ :d/",
    "root": "key(键) + board(板)",
    "meaning": "键盘",
    "example": "I type on the keyboard."
  },
  {
    "word": "kick",
    "phonetic": "/kik/",
    "root": "kick (&vt.&n.踢)",
    "meaning": "&vt.&n.踢",
    "example": "You can kick it."
  },
  {
    "word": "kid",
    "phonetic": "/kid/",
    "root": "kid (小孩 儿童 少年)",
    "meaning": "小孩，儿童，少年",
    "example": "This is the kid."
  },
  {
    "word": "kill",
    "phonetic": "/kil/",
    "root": "kill (杀死 扼杀 消磨)",
    "meaning": "杀死；扼杀；消磨",
    "example": "You can kill it."
  },
  {
    "word": "kilogram",
    "phonetic": "/'kilogrem/",
    "root": "kilo-(千) + gram(克(重量单位))",
    "meaning": "千克，公斤",
    "example": "Look at the kilogram."
  },
  {
    "word": "kilometer",
    "phonetic": "/'kilɔmi:tə/",
    "root": "kilo-(千) + meter(计量器 计 表)",
    "meaning": "千米，公里",
    "example": "Look at the kilometer."
  },
  {
    "word": "kind",
    "phonetic": "/kaind/",
    "root": "kind (种类)",
    "meaning": "种类",
    "example": "It is very kind."
  },
  {
    "word": "kindness",
    "phonetic": "/'kaindnis/",
    "root": "kind(善良的) + -ness(名词（性质/状态）)",
    "meaning": "仁慈，好意",
    "example": "I like the kindness."
  },
  {
    "word": "king",
    "phonetic": "/kig/",
    "root": "king (国王 君主)",
    "meaning": "国王，君主",
    "example": "I like the king."
  },
  {
    "word": "kingdom",
    "phonetic": "/'kiŋdəm/",
    "root": "king(国王) + -dom(领域/状态)",
    "meaning": "王国；领域，界",
    "example": "I like the kingdom."
  },
  {
    "word": "kiss",
    "phonetic": "/kis/",
    "root": "kiss (吻 vi.接吻 n.吻)",
    "meaning": "吻 vi.接吻 n.吻",
    "example": "This is the kiss."
  },
  {
    "word": "kitchen",
    "phonetic": "/'kitʃin/",
    "root": "kitchen (厨房 灶间)",
    "meaning": "厨房，灶间",
    "example": "Look at the kitchen."
  },
  {
    "word": "knee",
    "phonetic": "/ni:/",
    "root": "knee (膝 膝盖 膝关节)",
    "meaning": "膝，膝盖，膝关节",
    "example": "I like the knee."
  },
  {
    "word": "kneel",
    "phonetic": "/ni:l/",
    "root": "kneel (跪 跪下 跪着)",
    "meaning": "跪，跪下，跪着",
    "example": "We kneel it."
  },
  {
    "word": "knife",
    "phonetic": "/naif/",
    "root": "knife (小刀 刀 餐刀)",
    "meaning": "小刀，刀，餐刀",
    "example": "I can see the knife."
  },
  {
    "word": "knock",
    "phonetic": "/nɔk/",
    "root": "knock (&vt.&n.敲 击 打)",
    "meaning": "&vt.&n.敲，击，打",
    "example": "Look at the knock."
  },
  {
    "word": "knot",
    "phonetic": "/nɔt/",
    "root": "knot ((绳的)结 (树的)节)",
    "meaning": "(绳的)结，(树的)节",
    "example": "Look at the knot."
  },
  {
    "word": "know",
    "phonetic": "/nou/",
    "root": "know (知道 认识 通晓)",
    "meaning": "知道；认识；通晓",
    "example": "I know the answer."
  },
  {
    "word": "knowledge",
    "phonetic": "/'nɔ lid3/",
    "root": "knowledge (知识 学识 知道)",
    "meaning": "知识，学识；知道",
    "example": "This is the knowledge."
  },
  {
    "word": "lab",
    "phonetic": "/læb/",
    "root": "lab (实验室 研究室)",
    "meaning": "实验室，研究室",
    "example": "I can see the lab."
  },
  {
    "word": "label",
    "phonetic": "/'leibl/",
    "root": "label (标签 标记 符号)",
    "meaning": "标签；标记，符号",
    "example": "Look at the label."
  },
  {
    "word": "laboratory",
    "phonetic": "/lo'bɔrətri/",
    "root": "laboratory (实验室 研究室)",
    "meaning": "实验室，研究室",
    "example": "I like the laboratory."
  },
  {
    "word": "labour",
    "phonetic": "/'leibə/",
    "root": "labour (劳动 工作 劳工)",
    "meaning": "劳动；工作；劳工",
    "example": "I like the labour."
  },
  {
    "word": "lack",
    "phonetic": "/læk/",
    "root": "lack (&vi.&n.缺乏 不足)",
    "meaning": "&vi.&n.缺乏，不足",
    "example": "I can see the lack."
  },
  {
    "word": "ladder",
    "phonetic": "/'ledə/",
    "root": "ladder (梯子 梯状物)",
    "meaning": "梯子，梯状物",
    "example": "This is the ladder."
  },
  {
    "word": "lady",
    "phonetic": "/'leidi/",
    "root": "lady (女士 夫人 贵妇人)",
    "meaning": "女士，夫人；贵妇人",
    "example": "This is the lady."
  },
  {
    "word": "lag",
    "phonetic": "/læg/",
    "root": "lag (走得慢 n.落后)",
    "meaning": "走得慢 n.落后",
    "example": "You can lag it."
  },
  {
    "word": "lake",
    "phonetic": "/leik/",
    "root": "lake (湖)",
    "meaning": "湖",
    "example": "I like the lake."
  },
  {
    "word": "lamp",
    "phonetic": "/læmp/",
    "root": "lamp (灯)",
    "meaning": "灯",
    "example": "Look at the lamp."
  },
  {
    "word": "land",
    "phonetic": "/lænd/",
    "root": "land (陆地 土地 vi.上岸)",
    "meaning": "陆地；土地 vi.上岸",
    "example": "I like the land."
  },
  {
    "word": "landlord",
    "phonetic": "/'lændlɔ :d/",
    "root": "landlord (地主 房东 店主)",
    "meaning": "地主；房东，店主",
    "example": "Look at the landlord."
  },
  {
    "word": "lane",
    "phonetic": "/lein/",
    "root": "lane ((乡间)小路 跑道)",
    "meaning": "(乡间)小路；跑道",
    "example": "Look at the lane."
  },
  {
    "word": "language",
    "phonetic": "/'læŋgwid3/",
    "root": "language (语言 语言课程)",
    "meaning": "语言，语言课程",
    "example": "Look at the language."
  },
  {
    "word": "lap",
    "phonetic": "/læp/",
    "root": "lap (膝部 一卷)",
    "meaning": "膝部； 一卷",
    "example": "I like the lap."
  },
  {
    "word": "large",
    "phonetic": "/la:d3/",
    "root": "large (大的 巨大的)",
    "meaning": "大的；巨大的",
    "example": "It is large."
  },
  {
    "word": "largely",
    "phonetic": "/'la:dsli/",
    "root": "large(大的 (数量)多的) + -ly(副词（...地）)",
    "meaning": "大部分；大量地",
    "example": "He did it largely."
  },
  {
    "word": "laser",
    "phonetic": "/'leizə/",
    "root": "laser (激光)",
    "meaning": "激光",
    "example": "I like the laser."
  },
  {
    "word": "last",
    "phonetic": "/la:st/",
    "root": "last (最后的 ad.最后)",
    "meaning": "最后的 ad.最后",
    "example": "It looks last."
  },
  {
    "word": "late",
    "phonetic": "/leit/",
    "root": "late (迟的 ad.迟 晚)",
    "meaning": "迟的 ad.迟，晚",
    "example": "Don't be late."
  },
  {
    "word": "lately",
    "phonetic": "/'leitli/",
    "root": "late(& adv 迟的(地) ) + -ly(副词（...地）)",
    "meaning": "最近，不久前",
    "example": "He ran lately."
  },
  {
    "word": "later",
    "phonetic": "/'leitə/",
    "root": "later (后来 过一会儿)",
    "meaning": "后来；过一会儿",
    "example": "He did it later."
  },
  {
    "word": "latin",
    "phonetic": "/'lætin/",
    "root": "latin (拉丁的 n.拉丁语)",
    "meaning": "拉丁的 n.拉丁语",
    "example": "It is very latin."
  },
  {
    "word": "latter",
    "phonetic": "/'lætə/",
    "root": "latter ((两者中)后者的)",
    "meaning": "(两者中)后者的",
    "example": "This is the latter."
  },
  {
    "word": "laugh",
    "phonetic": "/la:f/",
    "root": "laugh (笑 发笑 n.笑)",
    "meaning": "笑，发笑 n.笑",
    "example": "We all laughed."
  },
  {
    "word": "laughter",
    "phonetic": "/la:ftə/",
    "root": "laughter (笑 笑声)",
    "meaning": "笑，笑声",
    "example": "Look at the laughter."
  },
  {
    "word": "launch",
    "phonetic": "/lɔ :ntʃ/",
    "root": "launch (发射 投射 发动)",
    "meaning": "发射，投射；发动",
    "example": "Please launch it."
  },
  {
    "word": "laundry",
    "phonetic": "/'lɔ :ndri/",
    "root": "laundry (洗衣房 洗衣店)",
    "meaning": "洗衣房，洗衣店",
    "example": "I can see the laundry."
  },
  {
    "word": "lavatory",
    "phonetic": "/'levətəri/",
    "root": "lavatory (盥洗室 厕所)",
    "meaning": "盥洗室，厕所",
    "example": "This is the lavatory."
  },
  {
    "word": "law",
    "phonetic": "/lɔ :/",
    "root": "law (法律 法令 法则)",
    "meaning": "法律，法令；法则",
    "example": "This is the law."
  },
  {
    "word": "lawn",
    "phonetic": "/lɔ :n/",
    "root": "lawn (草地 草坪 草场)",
    "meaning": "草地，草坪，草场",
    "example": "Look at the lawn."
  },
  {
    "word": "lawyer",
    "phonetic": "/'lɔ :jə/",
    "root": "lawyer (律师 法学家)",
    "meaning": "律师；法学家",
    "example": "Look at the lawyer."
  },
  {
    "word": "lay",
    "phonetic": "/lei/",
    "root": "lay (置放 铺设 设置)",
    "meaning": "置放；铺设；设置",
    "example": "I lay it."
  },
  {
    "word": "layer",
    "phonetic": "/'leiə/",
    "root": "lay(下蛋 产蛋) + -er(人/物/工具)",
    "meaning": "层，层次；铺设者",
    "example": "I can see the layer."
  },
  {
    "word": "layout",
    "phonetic": "/'leiaut/",
    "root": "layout (布局 安排 设计)",
    "meaning": "布局，安排，设计",
    "example": "This is the layout."
  },
  {
    "word": "lazy",
    "phonetic": "/'leizi/",
    "root": "lazy (懒惰的 懒散的)",
    "meaning": "懒惰的，懒散的",
    "example": "It is very lazy."
  },
  {
    "word": "lead",
    "phonetic": "/li:d/",
    "root": "lead (为 …带路 领导)",
    "meaning": "为 …带路；领导",
    "example": "I lead it."
  },
  {
    "word": "leader",
    "phonetic": "/'li:dɔ/",
    "root": "lead(为 …带路 领导) + -er(人/物/工具)",
    "meaning": "领袖，领导人；首领",
    "example": "I can see the leader."
  },
  {
    "word": "leadership",
    "phonetic": "/'li:dəʃip/",
    "root": "leader(领袖领导人) + -ship(身份/关系/状态)",
    "meaning": "领导",
    "example": "I can see the leadership."
  },
  {
    "word": "leading",
    "phonetic": "/'li:diŋ/",
    "root": "leading (指导的 最主要的)",
    "meaning": "指导的；最主要的",
    "example": "It looks leading."
  },
  {
    "word": "leaf",
    "phonetic": "/li:f/",
    "root": "leaf (叶 叶子)",
    "meaning": "叶，叶子",
    "example": "This is the leaf."
  },
  {
    "word": "league",
    "phonetic": "/li:g/",
    "root": "league (同盟 联盟 联合会)",
    "meaning": "同盟，联盟；联合会",
    "example": "I like the league."
  },
  {
    "word": "leak",
    "phonetic": "/li:k/",
    "root": "leak (漏 泄露 n.漏洞)",
    "meaning": "漏；泄露 n.漏洞",
    "example": "Please leak it."
  },
  {
    "word": "lean",
    "phonetic": "/li:n/",
    "root": "lean (倾斜 屈身 靠)",
    "meaning": "倾斜，屈身；靠",
    "example": "You can lean it."
  },
  {
    "word": "leap",
    "phonetic": "/li:p/",
    "root": "leap (跳 跃 n.跳跃)",
    "meaning": "跳，跃 n.跳跃",
    "example": "I leap it."
  },
  {
    "word": "learn",
    "phonetic": "/lɔ :n/",
    "root": "learn (&vt.学 学习)",
    "meaning": "&vt.学，学习",
    "example": "I learn English."
  },
  {
    "word": "learned",
    "phonetic": "/'lɔ :nid/",
    "root": "learned (有学问的 学术上的)",
    "meaning": "有学问的；学术上的",
    "example": "It is learned."
  },
  {
    "word": "learning",
    "phonetic": "/'lə :niŋ/",
    "root": "learning (学习 学问 知识)",
    "meaning": "学习；学问，知识",
    "example": "This is the learning."
  },
  {
    "word": "least",
    "phonetic": "/li:st/",
    "root": "least (最少的 ad.最少)",
    "meaning": "最少的 ad.最少",
    "example": "This is the least I can do."
  },
  {
    "word": "leather",
    "phonetic": "/‘leðə/",
    "root": "leather (皮革 皮革制品)",
    "meaning": "皮革；皮革制品",
    "example": "I can see the leather."
  },
  {
    "word": "leave",
    "phonetic": "/li:v/",
    "root": "leave (离去 vt.离开)",
    "meaning": "离去 vt.离开",
    "example": "I leave at seven."
  },
  {
    "word": "lecture",
    "phonetic": "/'lektʃə/",
    "root": "词根 lect(选/读)",
    "meaning": "&vi.演讲，讲课",
    "example": "This is the lecture."
  },
  {
    "word": "left",
    "phonetic": "/left/",
    "root": "left (左边的 ad.在左边)",
    "meaning": "左边的 ad.在左边",
    "example": "It is left."
  },
  {
    "word": "leg",
    "phonetic": "/leg/",
    "root": "leg (腿 腿部)",
    "meaning": "腿，腿部",
    "example": "This is the leg."
  },
  {
    "word": "legal",
    "phonetic": "/'li:gl/",
    "root": "leg(腿) + -al(...的)",
    "meaning": "法律的；合法的",
    "example": "This is very legal."
  },
  {
    "word": "leisure",
    "phonetic": "/'le3ə/",
    "root": "leisure (空闲时间 悠闲)",
    "meaning": "空闲时间；悠闲",
    "example": "I can see the leisure."
  },
  {
    "word": "lend",
    "phonetic": "/lend/",
    "root": "lend (把 …借给 贷(款))",
    "meaning": "把 …借给，贷(款)",
    "example": "Please lend it."
  },
  {
    "word": "length",
    "phonetic": "/lerθ/",
    "root": "length (长 长度 一段)",
    "meaning": "长，长度； 一段",
    "example": "This is the length."
  },
  {
    "word": "lens",
    "phonetic": "/lenz/",
    "root": "lens (透镜 镜片 镜头)",
    "meaning": "透镜，镜片；镜头",
    "example": "This is the lens."
  },
  {
    "word": "less",
    "phonetic": "/les/",
    "root": "less (更少的 ad.更少地)",
    "meaning": "更少的 ad.更少地",
    "example": "Eat less sugar."
  },
  {
    "word": "lessen",
    "phonetic": "/'lesn/",
    "root": "less(更少的 ad.更少地) + -en(使成为/...的)",
    "meaning": "减少，减轻；缩小",
    "example": "You can lessen it."
  },
  {
    "word": "lesson",
    "phonetic": "/'lesn/",
    "root": "lesson (功课 课 课程)",
    "meaning": "功课，课；课程",
    "example": "Look at the lesson."
  },
  {
    "word": "lest",
    "phonetic": "/lest/",
    "root": "lest (惟恐 以免)",
    "meaning": "惟恐，以免",
    "example": "I like tea lest coffee."
  },
  {
    "word": "let",
    "phonetic": "/let/",
    "root": "let (允许 让 使)",
    "meaning": "允许，让；使",
    "example": "Let me help you."
  },
  {
    "word": "letter",
    "phonetic": "/'letɔ/",
    "root": "letter (信 证书 字母)",
    "meaning": "信；证书；字母",
    "example": "This is the letter."
  },
  {
    "word": "level",
    "phonetic": "/'levl/",
    "root": "level (水平面 a.水平的)",
    "meaning": "水平面 a.水平的",
    "example": "Look at the level."
  },
  {
    "word": "lever",
    "phonetic": "/'li:və/",
    "root": "lever (杆 杠杆 控制杆)",
    "meaning": "杆，杠杆；控制杆",
    "example": "This is the lever."
  },
  {
    "word": "liable",
    "phonetic": "/'laiobl/",
    "root": "liable (易于… 的 可能的)",
    "meaning": "易于… 的；可能的",
    "example": "It is liable."
  },
  {
    "word": "liberal",
    "phonetic": "/'libərə l/",
    "root": "liberal (心胸宽大的 慷慨的)",
    "meaning": "心胸宽大的；慷慨的",
    "example": "This is very liberal."
  },
  {
    "word": "liberate",
    "phonetic": "/'liboreit/",
    "root": "liberate (解放 释放)",
    "meaning": "解放；释放",
    "example": "I liberate it."
  },
  {
    "word": "liberty",
    "phonetic": "/'libəti/",
    "root": "liberty (自由 释放 许可)",
    "meaning": "自由；释放；许可",
    "example": "I like the liberty."
  },
  {
    "word": "librarian",
    "phonetic": "/lai'breərion/",
    "root": "librarian (图书馆馆长)",
    "meaning": "图书馆馆长",
    "example": "Look at the librarian."
  },
  {
    "word": "library",
    "phonetic": "/'laibrəri/",
    "root": "library (图书馆 藏书)",
    "meaning": "图书馆；藏书",
    "example": "I like the library."
  },
  {
    "word": "license",
    "phonetic": "/'laisəns/",
    "root": "license (许可 执照 vt.准许)",
    "meaning": "许可；执照 vt.准许",
    "example": "I can see the license."
  },
  {
    "word": "lid",
    "phonetic": "/lid/",
    "root": "lid (盖子 盖 囊盖)",
    "meaning": "盖子，盖，囊盖",
    "example": "I like the lid."
  },
  {
    "word": "lie",
    "phonetic": "/lai/",
    "root": "lie (躺 平放 位于)",
    "meaning": "躺，平放；位于",
    "example": "I lie on the grass."
  },
  {
    "word": "life",
    "phonetic": "/laif/",
    "root": "life (生命 一生 寿命)",
    "meaning": "生命； 一生；寿命",
    "example": "Look at the life."
  },
  {
    "word": "lifetime",
    "phonetic": "/'laiftaim/",
    "root": "lifetime (一生 终身)",
    "meaning": "一生，终身",
    "example": "I can see the lifetime."
  },
  {
    "word": "lift",
    "phonetic": "/lift/",
    "root": "lift (提起 提高 n.电梯)",
    "meaning": "提起，提高 n.电梯",
    "example": "Please lift it."
  },
  {
    "word": "light",
    "phonetic": "/lait/",
    "root": "light (光 光线 灯 光源)",
    "meaning": "光，光线；灯，光源",
    "example": "It looks light."
  },
  {
    "word": "lightning",
    "phonetic": "/'laitniŋ/",
    "root": "lightning (闪电 闪电放电)",
    "meaning": "闪电，闪电放电",
    "example": "This is the lightning."
  },
  {
    "word": "like",
    "phonetic": "/laik/",
    "root": "like (喜欢 喜爱 希望)",
    "meaning": "喜欢；喜爱；希望",
    "example": "I like music."
  },
  {
    "word": "likely",
    "phonetic": "/'laikli/",
    "root": "like(喜欢) + -ly(副词（...地）)",
    "meaning": "可能的 ad.很可能",
    "example": "It is very likely."
  },
  {
    "word": "likewise",
    "phonetic": "/'laikwaiz/",
    "root": "likewise (同样地 也 又)",
    "meaning": "同样地；也，又",
    "example": "He ran likewise."
  },
  {
    "word": "limb",
    "phonetic": "/lim/",
    "root": "limb (肢 臂 翼 树枝)",
    "meaning": "肢，臂，翼；树枝",
    "example": "This is the limb."
  },
  {
    "word": "lime",
    "phonetic": "/laim/",
    "root": "lime (石灰)",
    "meaning": "石灰",
    "example": "I can see the lime."
  },
  {
    "word": "limit",
    "phonetic": "/'limit/",
    "root": "limit (限度 限制 范围)",
    "meaning": "限度；限制；范围",
    "example": "Please limit it."
  },
  {
    "word": "limitation",
    "phonetic": "/limi'teiʃon/",
    "root": "limit(限制减少) + -ation(名词后缀（行为/状态）)",
    "meaning": "限制；限度，局限",
    "example": "This is the limitation."
  },
  {
    "word": "limited",
    "phonetic": "/'limitid/",
    "root": "limited (有限的)",
    "meaning": "有限的",
    "example": "It looks limited."
  },
  {
    "word": "line",
    "phonetic": "/lain/",
    "root": "line (线 排 路线 线条)",
    "meaning": "线；排；路线；线条",
    "example": "Look at the line."
  },
  {
    "word": "link",
    "phonetic": "/liŋk/",
    "root": "link (有环连接 n.环)",
    "meaning": "有环连接 n.环",
    "example": "You can link it."
  },
  {
    "word": "lion",
    "phonetic": "/'laion/",
    "root": "lion (狮子 勇猛的人)",
    "meaning": "狮子；勇猛的人",
    "example": "Look at the lion."
  },
  {
    "word": "lip",
    "phonetic": "/lip/",
    "root": "lip (嘴唇)",
    "meaning": "嘴唇",
    "example": "I like the lip."
  },
  {
    "word": "liquid",
    "phonetic": "/'likwid/",
    "root": "liquid (液体 a.液体的)",
    "meaning": "液体 a.液体的",
    "example": "Look at the liquid."
  },
  {
    "word": "liquor",
    "phonetic": "/'likə/",
    "root": "liquor (酒 溶液 液剂)",
    "meaning": "酒；溶液，液剂",
    "example": "Look at the liquor."
  },
  {
    "word": "list",
    "phonetic": "/list/",
    "root": "list (表 目录 n.列举)",
    "meaning": "表，目录 n.列举",
    "example": "This is the list."
  },
  {
    "word": "listen",
    "phonetic": "/'lisn/",
    "root": "list(清单 一览表 名单 目录) + -en(使成为/...的)",
    "meaning": "听，留神听；听从",
    "example": "Listen to the teacher."
  },
  {
    "word": "liter",
    "phonetic": "/'li:tə/",
    "root": "liter (公升)",
    "meaning": "公升",
    "example": "Look at the liter."
  },
  {
    "word": "litre",
    "phonetic": "/'li:tə/",
    "root": "litre (公升)",
    "meaning": "公升",
    "example": "This is the litre."
  },
  {
    "word": "literary",
    "phonetic": "/'litɔrəri/",
    "root": "liter(公升) + -ary(...的/场所)",
    "meaning": "文学(上)的",
    "example": "It is very literary."
  },
  {
    "word": "literature",
    "phonetic": "/'litəritʃə/",
    "root": "literature (文学 文献)",
    "meaning": "文学；文献",
    "example": "I can see the literature."
  },
  {
    "word": "little",
    "phonetic": "/'litl/",
    "root": "little (小的 少 幼小的)",
    "meaning": "小的；少；幼小的",
    "example": "It looks little."
  },
  {
    "word": "live",
    "phonetic": "/liv laiv/",
    "root": "live (居住 活 a.活的)",
    "meaning": "居住；活 a.活的",
    "example": "I live in Beijing."
  },
  {
    "word": "lively",
    "phonetic": "/'laivli/",
    "root": "live(居住) + -ly(副词（...地）)",
    "meaning": "活泼的；逼真的",
    "example": "This is very lively."
  },
  {
    "word": "liver",
    "phonetic": "/'livə/",
    "root": "liver (肝 肝脏)",
    "meaning": "肝；肝脏",
    "example": "This is the liver."
  },
  {
    "word": "living",
    "phonetic": "/'liviŋ/",
    "root": "living (活的 n.生活 生计)",
    "meaning": "活的 n.生活，生计",
    "example": "This is very living."
  },
  {
    "word": "living-room",
    "phonetic": "/'livig’ru:m/",
    "root": "living + room",
    "meaning": "起居室",
    "example": "I like the living-room."
  },
  {
    "word": "load",
    "phonetic": "/loud/",
    "root": "load (装 装满 n.负载)",
    "meaning": "装；装满 n.负载",
    "example": "This is the load."
  },
  {
    "word": "loaf",
    "phonetic": "/ləuf/",
    "root": "loaf (一条面包 一个面包)",
    "meaning": "一条面包， 一个面包",
    "example": "Look at the loaf."
  },
  {
    "word": "loan",
    "phonetic": "/lɔun/",
    "root": "loan (贷款 暂借 vt.借出)",
    "meaning": "贷款；暂借 vt.借出",
    "example": "Look at the loan."
  },
  {
    "word": "local",
    "phonetic": "/'loukol/",
    "root": "词根 loc(地方)",
    "meaning": "地方的；局部的",
    "example": "It is local."
  },
  {
    "word": "locate",
    "phonetic": "/lou'keit/",
    "root": "词根 loc(地方)",
    "meaning": "探明，找出，查出",
    "example": "You can locate it."
  },
  {
    "word": "location",
    "phonetic": "/lou'keiʃən/",
    "root": "词根 loc(地方)",
    "meaning": "位置，场所",
    "example": "I can see the location."
  },
  {
    "word": "lock",
    "phonetic": "/lok/",
    "root": "lock (锁 vt.锁上 锁住)",
    "meaning": "锁 vt.锁上，锁住",
    "example": "I like the lock."
  },
  {
    "word": "lodge",
    "phonetic": "/lɔd3/",
    "root": "lodge (暂住 借宿 投宿)",
    "meaning": "暂住，借宿，投宿",
    "example": "Please lodge it."
  },
  {
    "word": "log",
    "phonetic": "/lɔg/",
    "root": "log (原木 木料)",
    "meaning": "原木，木料",
    "example": "Look at the log."
  },
  {
    "word": "logic",
    "phonetic": "/'lɔd3ik/",
    "root": "log(原木 木料) + -ic(...的)",
    "meaning": "逻辑，推理；逻辑性",
    "example": "This is the logic."
  },
  {
    "word": "logical",
    "phonetic": "/'lɔdsikə l/",
    "root": "logic(逻辑 推理 逻辑性) + -al(...的)",
    "meaning": "逻辑的；符合逻辑的",
    "example": "This is very logical."
  },
  {
    "word": "lonely",
    "phonetic": "/'lounli/",
    "root": "lonely (孤独的 荒凉的)",
    "meaning": "孤独的；荒凉的",
    "example": "It is lonely."
  },
  {
    "word": "long",
    "phonetic": "/lɔn/",
    "root": "long (长的 远的 ad.长久)",
    "meaning": "长的；远的 ad.长久",
    "example": "It is very long."
  },
  {
    "word": "look",
    "phonetic": "/luk/",
    "root": "look (看 显得 n.看)",
    "meaning": "看，显得 n.看",
    "example": "Look at the picture."
  },
  {
    "word": "loop",
    "phonetic": "/lu:p/",
    "root": "loop (圈 环 环孔)",
    "meaning": "圈，环，环孔",
    "example": "Look at the loop."
  },
  {
    "word": "loose",
    "phonetic": "/lu:s/",
    "root": "loose (松的 宽松的)",
    "meaning": "松的；宽松的",
    "example": "It looks loose."
  },
  {
    "word": "loosen",
    "phonetic": "/'lu:sn/",
    "root": "loosen (解开 使松驰)",
    "meaning": "解开；使松驰",
    "example": "I loosen it."
  },
  {
    "word": "lord",
    "phonetic": "/lɔ :d/",
    "root": "lord (贵族 上帝 基督)",
    "meaning": "贵族；上帝，基督",
    "example": "I can see the lord."
  },
  {
    "word": "lorry",
    "phonetic": "/'lɔri/",
    "root": "lorry (运货汽车 卡车)",
    "meaning": "运货汽车，卡车",
    "example": "This is the lorry."
  },
  {
    "word": "lose",
    "phonetic": "/lu:z/",
    "root": "lose (失去 迷失 输掉)",
    "meaning": "失去；迷失；输掉",
    "example": "Don't lose hope."
  },
  {
    "word": "loss",
    "phonetic": "/lɔs/",
    "root": "loss (遗失 损失 失败)",
    "meaning": "遗失；损失；失败",
    "example": "I like the loss."
  },
  {
    "word": "lot",
    "phonetic": "/lɔt/",
    "root": "lot (许多 大量 签 阉)",
    "meaning": "许多，大量；签，阉",
    "example": "I can see the lot."
  },
  {
    "word": "loud",
    "phonetic": "/laud/",
    "root": "loud (响亮的 吵闹的)",
    "meaning": "响亮的；吵闹的",
    "example": "It looks loud."
  },
  {
    "word": "love",
    "phonetic": "/1Av/",
    "root": "love (爱 喜欢 n.爱)",
    "meaning": "爱，喜欢 n.爱",
    "example": "I love my family."
  },
  {
    "word": "lovely",
    "phonetic": "/'IAvli/",
    "root": "love(爱 喜爱) + -ly(副词（...地）)",
    "meaning": "可爱的；令人愉快的",
    "example": "It is lovely."
  },
  {
    "word": "lover",
    "phonetic": "/1Avə/",
    "root": "lover (爱好者 情人 情侣)",
    "meaning": "爱好者；情人；情侣",
    "example": "Look at the lover."
  },
  {
    "word": "low",
    "phonetic": "/lou/",
    "root": "low (低的 矮的 低下的)",
    "meaning": "低的，矮的；低下的",
    "example": "It is very low."
  },
  {
    "word": "lower",
    "phonetic": "/'louə/",
    "root": "low(低的 浅 矮的) + -er(人/物/工具)",
    "meaning": "较低的 vt.放下",
    "example": "This is very lower."
  },
  {
    "word": "loyal",
    "phonetic": "/'lɔ iə l/",
    "root": "loyal (忠诚的 忠心的)",
    "meaning": "忠诚的，忠心的",
    "example": "This is very loyal."
  },
  {
    "word": "loyalty",
    "phonetic": "/'loiolti/",
    "root": "loyalty (忠诚 忠心)",
    "meaning": "忠诚，忠心",
    "example": "This is the loyalty."
  },
  {
    "word": "luck",
    "phonetic": "/lAk/",
    "root": "luck (运气 好运 幸运)",
    "meaning": "运气；好运，幸运",
    "example": "I can see the luck."
  },
  {
    "word": "lucky",
    "phonetic": "/'lAki/",
    "root": "词根 luc(光)",
    "meaning": "幸运的；吉祥的",
    "example": "It is very lucky."
  },
  {
    "word": "luggage",
    "phonetic": "/'lAgid3/",
    "root": "luggage (行李 皮箱 皮包)",
    "meaning": "行李；皮箱，皮包",
    "example": "This is the luggage."
  },
  {
    "word": "lump",
    "phonetic": "/IAmp/",
    "root": "lump (团 块 肿块)",
    "meaning": "团，块；肿块",
    "example": "Look at the lump."
  },
  {
    "word": "lunch",
    "phonetic": "/IAntʃ/",
    "root": "lunch (午餐 (美)便餐)",
    "meaning": "午餐，(美)便餐",
    "example": "This is the lunch."
  },
  {
    "word": "lung",
    "phonetic": "/IAŋ/",
    "root": "lung (肺脏 肺)",
    "meaning": "肺脏，肺",
    "example": "This is the lung."
  },
  {
    "word": "luxury",
    "phonetic": "/'IAkʃɔri/",
    "root": "luxury (奢侈 奢华 奢侈品)",
    "meaning": "奢侈，奢华；  奢侈品",
    "example": "I can see the luxury."
  },
  {
    "word": "machine",
    "phonetic": "/mə'Ji:n/",
    "root": "machine (机器 机械)",
    "meaning": "机器；机械",
    "example": "I like the machine."
  },
  {
    "word": "machinery",
    "phonetic": "/mə'ʃi:nəri/",
    "root": "machinery (机器 机关 结构)",
    "meaning": "机器，机关，结构",
    "example": "This is the machinery."
  },
  {
    "word": "mad",
    "phonetic": "/mæd/",
    "root": "mad (发疯的 恼火的)",
    "meaning": "发疯的；恼火的",
    "example": "It is very mad."
  },
  {
    "word": "magazine",
    "phonetic": "/mægə'zi:n/",
    "root": "magazine (杂志 期刊)",
    "meaning": "杂志，期刊",
    "example": "Look at the magazine."
  },
  {
    "word": "magic",
    "phonetic": "/'mædsik/",
    "root": "magic (魔法 巫术 戏法)",
    "meaning": "魔法，巫术；戏法",
    "example": "This is very magic."
  },
  {
    "word": "magnet",
    "phonetic": "/'mægnit/",
    "root": "词根 magn(大)",
    "meaning": "磁铁，磁石，磁体",
    "example": "This is the magnet."
  },
  {
    "word": "magnetic",
    "phonetic": "/mæg'netik/",
    "root": "magnet(磁铁 磁石 磁体) + -ic(...的)",
    "meaning": "磁的，有吸引力的",
    "example": "It is very magnetic."
  },
  {
    "word": "magnificent",
    "phonetic": "/mæg'nifisnt/",
    "root": "词根 magn(大)",
    "meaning": "壮丽的；华丽的",
    "example": "I can see the magnificent."
  },
  {
    "word": "maid",
    "phonetic": "/meid/",
    "root": "maid (女佣 女仆 少女)",
    "meaning": "女佣，女仆；少女",
    "example": "I like the maid."
  },
  {
    "word": "mail",
    "phonetic": "/meil/",
    "root": "mail (邮件 vt.邮寄)",
    "meaning": "邮件 vt.邮寄",
    "example": "I like the mail."
  },
  {
    "word": "main",
    "phonetic": "/mein/",
    "root": "main (主要的 最重要的)",
    "meaning": "主要的，最重要的",
    "example": "This is very main."
  },
  {
    "word": "mainland",
    "phonetic": "/'meinlænd/",
    "root": "mainland (大陆)",
    "meaning": "大陆",
    "example": "Look at the mainland."
  },
  {
    "word": "maintain",
    "phonetic": "/mein'tein/",
    "root": "maintain (维持 赡养 维修)",
    "meaning": "维持；赡养；维修",
    "example": "Please maintain it."
  },
  {
    "word": "maintenance",
    "phonetic": "/'meintinons/",
    "root": "maintenance (维持 保持 维修)",
    "meaning": "维持，保持；维修",
    "example": "I like the maintenance."
  },
  {
    "word": "major",
    "phonetic": "/'meid3ə/",
    "root": "major (较大的 n.专业)",
    "meaning": "较大的 n.专业",
    "example": "This is very major."
  },
  {
    "word": "majority",
    "phonetic": "/mə'dsoriti/",
    "root": "major(较大的主要的) + -ity(名词（性质/状态）)",
    "meaning": "多数，大多数",
    "example": "I can see the majority."
  },
  {
    "word": "make",
    "phonetic": "/meik/",
    "root": "make (使 做 制造)",
    "meaning": "使；做，制造",
    "example": "She makes a cake."
  },
  {
    "word": "male",
    "phonetic": "/meil/",
    "root": "male (男的 雄的 n.男子)",
    "meaning": "男的，雄的 n.男子",
    "example": "This is very male."
  },
  {
    "word": "man",
    "phonetic": "/mæn/",
    "root": "man (男人 人 人类)",
    "meaning": "男人；人；人类",
    "example": "This is the man."
  },
  {
    "word": "manage",
    "phonetic": "/'mænids/",
    "root": "man(男人) + -age(名词（行为/状态）)",
    "meaning": "管理；设法；对付",
    "example": "We manage it."
  },
  {
    "word": "management",
    "phonetic": "/'menid3mənt/",
    "root": "manage(管理设法对付) + -ment(名词（行为/结果）)",
    "meaning": "管理；经营，处理 manager/'mænid3ə/ n.经理，管理人",
    "example": "I like the management."
  },
  {
    "word": "mankind",
    "phonetic": "/men'kaind/",
    "root": "mankind (人类)",
    "meaning": "人类",
    "example": "This is the mankind."
  },
  {
    "word": "manner",
    "phonetic": "/'mænə/",
    "root": "manner (方式 态度 礼貌)",
    "meaning": "方式；态度；礼貌",
    "example": "I can see the manner."
  },
  {
    "word": "manual",
    "phonetic": "/'mænjuə l/",
    "root": "词根 manu(手)",
    "meaning": "体力的 n.手册",
    "example": "It looks manual."
  },
  {
    "word": "manufacture",
    "phonetic": "/mænju'fektʃə/",
    "root": "词根 manu(手)",
    "meaning": "制造 n.制造；产品 manufacturer/ mænju'fæktʃɔrə/ n.制造商；制造厂",
    "example": "We manufacture it."
  },
  {
    "word": "map",
    "phonetic": "/mæp/",
    "root": "map (地图 图 天体图)",
    "meaning": "地图；图；天体图",
    "example": "Look at the map."
  },
  {
    "word": "march",
    "phonetic": "/ma:tʃ/",
    "root": "march (三月)",
    "meaning": "三月",
    "example": "I like the march."
  },
  {
    "word": "margin",
    "phonetic": "/'ma:dsin/",
    "root": "margin (页边的空白 边缘)",
    "meaning": "页边的空白；边缘",
    "example": "This is the margin."
  },
  {
    "word": "marine",
    "phonetic": "/mə'ri:n/",
    "root": "marine (海的 海上的)",
    "meaning": "海的；海上的",
    "example": "It looks marine."
  },
  {
    "word": "mark",
    "phonetic": "/ma:k/",
    "root": "mark (斑点 记号 vt.标明)",
    "meaning": "斑点；记号 vt.标明",
    "example": "I can see the mark."
  },
  {
    "word": "market",
    "phonetic": "/'ma:kit/",
    "root": "market (市场 集市 销路)",
    "meaning": "市场；集市；销路",
    "example": "Look at the market."
  },
  {
    "word": "marriage",
    "phonetic": "/'mærid3/",
    "root": "marriage (结婚 婚姻 婚礼)",
    "meaning": "结婚，婚姻；婚礼",
    "example": "This is the marriage."
  },
  {
    "word": "married",
    "phonetic": "/'mærid/",
    "root": "married (已婚的 婚姻的)",
    "meaning": "已婚的；婚姻的",
    "example": "It is very married."
  },
  {
    "word": "marry",
    "phonetic": "/'mæri/",
    "root": "marry (娶 嫁 vi.结婚)",
    "meaning": "娶，嫁 vi.结婚",
    "example": "We marry it."
  },
  {
    "word": "marvelous",
    "phonetic": "/'ma:vilɔ s/",
    "root": "marvelous (奇迹般的 了不起的)",
    "meaning": "奇迹般的；了不起的",
    "example": "It looks marvelous."
  },
  {
    "word": "marxist",
    "phonetic": "/'ma:ksist/",
    "root": "marxist (马克思主义的)",
    "meaning": "马克思主义的",
    "example": "It is very marxist."
  },
  {
    "word": "mask",
    "phonetic": "/ma:sk/",
    "root": "mask (面具 伪装 vt.掩饰)",
    "meaning": "面具；伪装 vt.掩饰",
    "example": "Look at the mask."
  },
  {
    "word": "mass",
    "phonetic": "/mæs/",
    "root": "mass (众多 团 群众)",
    "meaning": "众多；团；群众",
    "example": "Look at the mass."
  },
  {
    "word": "master",
    "phonetic": "/'ma:stə/",
    "root": "master (主人 能手 硕士)",
    "meaning": "主人；能手；硕士",
    "example": "You can master it."
  },
  {
    "word": "mat",
    "phonetic": "/mæt/",
    "root": "mat (席子 草席 垫子)",
    "meaning": "席子；草席；垫子",
    "example": "Look at the mat."
  },
  {
    "word": "match",
    "phonetic": "/mætʃ/",
    "root": "match (比赛 竞赛 对手)",
    "meaning": "比赛，竞赛；对手",
    "example": "We match it."
  },
  {
    "word": "mate",
    "phonetic": "/meit/",
    "root": "mate (伙伴 同事 配偶)",
    "meaning": "伙伴，同事；配偶",
    "example": "I can see the mate."
  },
  {
    "word": "material",
    "phonetic": "/mə'tiɔriol/",
    "root": "material (材料 素材 a.物质的)",
    "meaning": "材料；素材 a.物质的",
    "example": "I like the material."
  },
  {
    "word": "mathematical",
    "phonetic": "/mæθi'mætikə l/",
    "root": "mathematical (数学的 数学上的 mat)",
    "meaning": "数学的，数学上的 mathematics/ meθi'metiks/ n.数学",
    "example": "It is very mathematical."
  },
  {
    "word": "maths",
    "phonetic": "/mæ0s/",
    "root": "maths ((英)数学)",
    "meaning": "(英)数学",
    "example": "I like the maths."
  },
  {
    "word": "matter",
    "phonetic": "/'metə/",
    "root": "matter (事情 物质 vi.要紧)",
    "meaning": "事情；物质 vi.要紧",
    "example": "It doesn't matter."
  },
  {
    "word": "mature",
    "phonetic": "/mə'tjuə/",
    "root": "mat(垫子) + -ure(名词)",
    "meaning": "成熟的 vt.使成熟",
    "example": "It is very mature."
  },
  {
    "word": "maximum",
    "phonetic": "/'mæksiməm/",
    "root": "maximum (最大量 a.最大的)",
    "meaning": "最大量 a.最大的",
    "example": "It is very maximum."
  },
  {
    "word": "may",
    "phonetic": "/mei/",
    "root": "may (五月)",
    "meaning": "五月",
    "example": "You may go now."
  },
  {
    "word": "maybe",
    "phonetic": "/'meibi:/",
    "root": "maybe (大概 或许 也许)",
    "meaning": "大概，或许；也许",
    "example": "He did it maybe."
  },
  {
    "word": "mayor",
    "phonetic": "/'meə/",
    "root": "may(五月) + -or(人/物)",
    "meaning": "市长",
    "example": "Look at the mayor."
  },
  {
    "word": "me",
    "phonetic": "/mi:,mi/",
    "root": "me ((宾格)我)",
    "meaning": "(宾格)我",
    "example": "Please help me."
  },
  {
    "word": "meal",
    "phonetic": "/mi:l/",
    "root": "meal (膳食 一餐)",
    "meaning": "膳食， 一餐",
    "example": "I like the meal."
  },
  {
    "word": "mean",
    "phonetic": "/mi:n/",
    "root": "mean (作 …解释 意指)",
    "meaning": "作 …解释；意指",
    "example": "We mean it."
  },
  {
    "word": "meaning",
    "phonetic": "/'mi:niŋ/",
    "root": "meaning (意义 意思 意图)",
    "meaning": "意义，意思；意图",
    "example": "I can see the meaning."
  },
  {
    "word": "means",
    "phonetic": "/mi:nz/",
    "root": "means (方法 手段 工具)",
    "meaning": "方法，手段，工具",
    "example": "This is the means."
  },
  {
    "word": "meantime",
    "phonetic": "/'mi:n'taim/",
    "root": "meantime (其时 其间 ad.当时)",
    "meaning": "其时，其间 ad.当时",
    "example": "This is the meantime."
  },
  {
    "word": "meanwhile",
    "phonetic": "/'mi:n'wail/",
    "root": "meanwhile (同时 当时)",
    "meaning": "同时，当时",
    "example": "He did it meanwhile."
  },
  {
    "word": "measure",
    "phonetic": "/'me3ə/",
    "root": "measure (量 测量 n.分量)",
    "meaning": "量，测量 n.分量",
    "example": "You can measure it."
  },
  {
    "word": "measurement",
    "phonetic": "/'me3ɔmont/",
    "root": "measure(量) + -ment(名词（行为/结果）)",
    "meaning": "衡量，测量；尺寸 meat/ mi:t/ n.肉",
    "example": "Look at the measurement."
  },
  {
    "word": "mechanic",
    "phonetic": "/mi'kænik/",
    "root": "mechanic (技工 机械 机修工)",
    "meaning": "技工，机械，机修工",
    "example": "Look at the mechanic."
  },
  {
    "word": "mechanical",
    "phonetic": "/mi'kænikə l/",
    "root": "mechanic(技工 机械 机修工) + -al(...的)",
    "meaning": "机械的；力学的",
    "example": "It is mechanical."
  },
  {
    "word": "mechanics",
    "phonetic": "/mi'kæniks/",
    "root": "mechanics (力学 技术性细节)",
    "meaning": "力学；技术性细节",
    "example": "I like the mechanics."
  },
  {
    "word": "medical",
    "phonetic": "/'medikə l/",
    "root": "词根 med(中间)",
    "meaning": "医学的；内科的",
    "example": "This is very medical."
  },
  {
    "word": "medicine",
    "phonetic": "/'medisin/",
    "root": "词根 med(中间)",
    "meaning": "内服药；医学",
    "example": "This is the medicine."
  },
  {
    "word": "medium",
    "phonetic": "/'mi:djom/",
    "root": "词根 med(中间)",
    "meaning": "媒质；中间 a.中等的",
    "example": "I can see the medium."
  },
  {
    "word": "meet",
    "phonetic": "/mi:t/",
    "root": "meet (遇见 vi.相遇)",
    "meaning": "遇见 vi.相遇",
    "example": "Nice to meet you."
  },
  {
    "word": "meeting",
    "phonetic": "/mi:tin/",
    "root": "meeting (聚集 会合 会见)",
    "meaning": "聚集，会合，会见",
    "example": "I like the meeting."
  },
  {
    "word": "melt",
    "phonetic": "/melt/",
    "root": "melt (融化 vt.使融化)",
    "meaning": "融化 vt.使融化",
    "example": "I melt it."
  },
  {
    "word": "member",
    "phonetic": "/'membɔ/",
    "root": "member (成员 会员)",
    "meaning": "成员，会员",
    "example": "This is the member."
  },
  {
    "word": "memorial",
    "phonetic": "/mi'mɔ :riol/",
    "root": "词根 memor(记忆)",
    "meaning": "纪念的；记忆的",
    "example": "Look at the memorial."
  },
  {
    "word": "memory",
    "phonetic": "/'memɔri/",
    "root": "memory (记忆 回忆 存储)",
    "meaning": "记忆；回忆；存储",
    "example": "I can see the memory."
  },
  {
    "word": "mend",
    "phonetic": "/mend/",
    "root": "mend (修理 修补 缝补)",
    "meaning": "修理，修补，缝补",
    "example": "You can mend it."
  },
  {
    "word": "mental",
    "phonetic": "/'mentl/",
    "root": "mental (智力的 精神的)",
    "meaning": "智力的；精神的",
    "example": "This is very mental."
  },
  {
    "word": "mention",
    "phonetic": "/'menʃən/",
    "root": "men(man的缩写形式) + -tion(名词后缀（行为/状态）)",
    "meaning": "&n.提及，说起",
    "example": "This is the mention."
  },
  {
    "word": "menu",
    "phonetic": "/'menju:/",
    "root": "menu (菜单 饭菜 菜肴)",
    "meaning": "菜单；饭菜，菜肴",
    "example": "I like the menu."
  },
  {
    "word": "merchant",
    "phonetic": "/'mɔ :tʃont/",
    "root": "merchant (商人 零售商)",
    "meaning": "商人；零售商",
    "example": "It is very merchant."
  },
  {
    "word": "mercury",
    "phonetic": "/'mɔ :kjuri/",
    "root": "mercury (水银 汞)",
    "meaning": "水银，汞",
    "example": "I like the mercury."
  },
  {
    "word": "mercy",
    "phonetic": "/'mɔ :si/",
    "root": "mercy (仁慈 慈悲 恩惠)",
    "meaning": "仁慈，慈悲，恩惠",
    "example": "Look at the mercy."
  },
  {
    "word": "mere",
    "phonetic": "/miə/",
    "root": "mere (仅仅的 纯粹的)",
    "meaning": "仅仅的；纯粹的",
    "example": "It is mere."
  },
  {
    "word": "merely",
    "phonetic": "/'mioli/",
    "root": "mere(仅仅的 纯粹的) + -ly(副词（...地）)",
    "meaning": "仅仅，只不过",
    "example": "He did it merely."
  },
  {
    "word": "merit",
    "phonetic": "/'merit/",
    "root": "merit (长处 优点 功过)",
    "meaning": "长处，优点；功过",
    "example": "I can see the merit."
  },
  {
    "word": "merry",
    "phonetic": "/'meri/",
    "root": "merry (欢乐的 愉快的)",
    "meaning": "欢乐的，愉快的",
    "example": "This is very merry."
  },
  {
    "word": "message",
    "phonetic": "/'mesid3/",
    "root": "mess(凌乱) + -age(名词（行为/状态）)",
    "meaning": "信息，消息；启示",
    "example": "I like the message."
  },
  {
    "word": "metal",
    "phonetic": "/'metl/",
    "root": "metal (金属 金属制品)",
    "meaning": "金属，金属制品",
    "example": "I like the metal."
  },
  {
    "word": "meter",
    "phonetic": "/'mi:tə/",
    "root": "meter (计量器 计 表)",
    "meaning": "计量器，计，表",
    "example": "I can see the meter."
  },
  {
    "word": "method",
    "phonetic": "/'me0ɔd/",
    "root": "method (方法 办法 教学法)",
    "meaning": "方法，办法；教学法",
    "example": "I can see the method."
  },
  {
    "word": "metre",
    "phonetic": "/'mi:tə/",
    "root": "metre (米 公尺)",
    "meaning": "米，公尺",
    "example": "I like the metre."
  },
  {
    "word": "metric",
    "phonetic": "/'metrik/",
    "root": "词根 metr(测量)",
    "meaning": "公制的，米制的",
    "example": "It is very metric."
  },
  {
    "word": "microphone",
    "phonetic": "/'maikrəfoun/",
    "root": "micro-(微小) + phone(电话)",
    "meaning": "话筒，麦克风",
    "example": "This is the microphone."
  },
  {
    "word": "microscope",
    "phonetic": "/'maikrə skoup/",
    "root": "microscope (显微镜)",
    "meaning": "显微镜",
    "example": "Look at the microscope."
  },
  {
    "word": "middle",
    "phonetic": "/'midl/",
    "root": "middle (中部 a.中部的)",
    "meaning": "中部 a.中部的",
    "example": "This is very middle."
  },
  {
    "word": "midnight",
    "phonetic": "/'midnait/",
    "root": "mid-(中) + night(夜夜间)",
    "meaning": "午夜，子夜，夜半",
    "example": "Look at the midnight."
  },
  {
    "word": "might",
    "phonetic": "/mait/",
    "root": "might (可能 会 也许)",
    "meaning": "aux.可能，会，也许",
    "example": "It might rain."
  },
  {
    "word": "mild",
    "phonetic": "/maild/",
    "root": "mild (和缓的 温柔的)",
    "meaning": "和缓的；温柔的",
    "example": "It is very mild."
  },
  {
    "word": "mile",
    "phonetic": "/mail/",
    "root": "mile (英里)",
    "meaning": "英里",
    "example": "I can see the mile."
  },
  {
    "word": "military",
    "phonetic": "/'militəri/",
    "root": "military (军事的 军人的)",
    "meaning": "军事的；军人的",
    "example": "This is very military."
  },
  {
    "word": "milk",
    "phonetic": "/milk/",
    "root": "milk (乳 牛奶 vt.挤(奶))",
    "meaning": "乳，牛奶 vt.挤(奶)",
    "example": "I like the milk."
  },
  {
    "word": "mill",
    "phonetic": "/mil/",
    "root": "mill (磨坊 制造厂)",
    "meaning": "磨坊；制造厂",
    "example": "Look at the mill."
  },
  {
    "word": "millimetre",
    "phonetic": "/'milimi:tə/",
    "root": "millimetre (毫米)",
    "meaning": "毫米",
    "example": "This is the millimetre."
  },
  {
    "word": "million",
    "phonetic": "/'miljɔn/",
    "root": "million (百万 n.许多)",
    "meaning": "百万 n.许多",
    "example": "A million stars shone."
  },
  {
    "word": "mind",
    "phonetic": "/maind/",
    "root": "mind (头脑 理智 记忆)",
    "meaning": "头脑；理智；记忆",
    "example": "This is the mind."
  },
  {
    "word": "mine",
    "phonetic": "/main/",
    "root": "mine (我的)",
    "meaning": "我的",
    "example": "This pen is mine."
  },
  {
    "word": "mineral",
    "phonetic": "/'minərə l/",
    "root": "词根 min(小)",
    "meaning": "矿物 a.矿物的",
    "example": "This is the mineral."
  },
  {
    "word": "minimum",
    "phonetic": "/'minimɔm/",
    "root": "mini-(小) + mum((口语)妈妈)",
    "meaning": "最小量 a.最小的",
    "example": "It looks minimum."
  },
  {
    "word": "minister",
    "phonetic": "/'ministə/",
    "root": "词根 min(小)",
    "meaning": "部长，大臣；公使",
    "example": "I can see the minister."
  },
  {
    "word": "ministry",
    "phonetic": "/'ministri/",
    "root": "词根 min(小)",
    "meaning": "(政府的)部",
    "example": "I like the ministry."
  },
  {
    "word": "minor",
    "phonetic": "/'mainə/",
    "root": "词根 min(小)",
    "meaning": "较小的；较次要的",
    "example": "This is very minor."
  },
  {
    "word": "minority",
    "phonetic": "/mai'nɔriti/",
    "root": "minor(较小的 较次要的) + -ity(名词（性质/状态）)",
    "meaning": "少数；少数民族",
    "example": "I can see the minority."
  },
  {
    "word": "minus",
    "phonetic": "/'mainɔ s/",
    "root": "词根 min(小)",
    "meaning": "负的 prep.减(去)",
    "example": "Five minus three is two."
  },
  {
    "word": "minute",
    "phonetic": "/'minit,mai'nju:t/",
    "root": "词根 min(小)",
    "meaning": "分，分钟； 一会儿",
    "example": "Look at the minute."
  },
  {
    "word": "miracle",
    "phonetic": "/'mirokl/",
    "root": "miracle (奇迹 令人惊奇的人)",
    "meaning": "奇迹，令人惊奇的人",
    "example": "I can see the miracle."
  },
  {
    "word": "mirror",
    "phonetic": "/'mirə/",
    "root": "mirror (镜子 vt.反映 反射)",
    "meaning": "镜子 vt.反映，反射",
    "example": "I like the mirror."
  },
  {
    "word": "miserable",
    "phonetic": "/'mizərobl/",
    "root": "miserable (痛苦的 悲惨的)",
    "meaning": "痛苦的，悲惨的",
    "example": "It looks miserable."
  },
  {
    "word": "mislead",
    "phonetic": "/mis'li:d/",
    "root": "mis-(错误) + lead(为 …带路 领导)",
    "meaning": "使误入岐途",
    "example": "Please mislead it."
  },
  {
    "word": "miss",
    "phonetic": "/mis/",
    "root": "miss (小姐)",
    "meaning": "小姐",
    "example": "I miss it."
  },
  {
    "word": "missile",
    "phonetic": "/'misail/",
    "root": "词根 miss(送)",
    "meaning": "发射物；导弹",
    "example": "This is the missile."
  },
  {
    "word": "missing",
    "phonetic": "/'misiŋ/",
    "root": "mis-(错误) + sing(唱歌)",
    "meaning": "缺掉的，失去的",
    "example": "It looks missing."
  },
  {
    "word": "mission",
    "phonetic": "/'miʃɔn/",
    "root": "词根 miss(送)",
    "meaning": "使命，任务；使团",
    "example": "Look at the mission."
  },
  {
    "word": "mist",
    "phonetic": "/mist/",
    "root": "mist (薄雾)",
    "meaning": "薄雾",
    "example": "I can see the mist."
  },
  {
    "word": "mistake",
    "phonetic": "/mis'teik/",
    "root": "mis-(错误) + take(拍（照）带)",
    "meaning": "错误 vi.误解，弄错",
    "example": "This is the mistake."
  },
  {
    "word": "misunderstand",
    "phonetic": "/misAndɔ'stænd/",
    "root": "mis-(错误) + understand(懂得 理解)",
    "meaning": "误解，误会，曲解 mix/ miks/ vt.使混合，混淆",
    "example": "We misunderstand it."
  },
  {
    "word": "mixture",
    "phonetic": "/'mikstʃə/",
    "root": "mix(混合搅拌) + -ture(名词)",
    "meaning": "混合；混合物",
    "example": "Look at the mixture."
  },
  {
    "word": "mobile",
    "phonetic": "/'moubail/",
    "root": "词根 mob(移动)",
    "meaning": "运动的；流动的",
    "example": "It looks mobile."
  },
  {
    "word": "mode",
    "phonetic": "/moud/",
    "root": "mode (方式 样式)",
    "meaning": "方式，样式",
    "example": "I like the mode."
  },
  {
    "word": "model",
    "phonetic": "/'mɔdl/",
    "root": "model (模型 模式 模特儿)",
    "meaning": "模型；模式；模特儿",
    "example": "I can see the model."
  },
  {
    "word": "moderate",
    "phonetic": "/'modorit/",
    "root": "moderate (温和的 有节制的)",
    "meaning": "温和的；有节制的",
    "example": "It is moderate."
  },
  {
    "word": "modern",
    "phonetic": "/'mɔdɔn/",
    "root": "modern (现代的 近代的)",
    "meaning": "现代的，近代的",
    "example": "It is modern."
  },
  {
    "word": "modest",
    "phonetic": "/'mɔdist/",
    "root": "modest (有节制的 谦虚的)",
    "meaning": "有节制的；谦虚的",
    "example": "It is very modest."
  },
  {
    "word": "modify",
    "phonetic": "/'mɔdifai/",
    "root": "modify (更改 修改 修饰)",
    "meaning": "更改，修改；修饰",
    "example": "You can modify it."
  },
  {
    "word": "molecule",
    "phonetic": "/'mɔ likju:l/",
    "root": "molecule (分子 克分子)",
    "meaning": "分子，克分子",
    "example": "This is the molecule."
  },
  {
    "word": "moment",
    "phonetic": "/'moumənt/",
    "root": "moment (片刻 瞬间 时刻)",
    "meaning": "片刻，瞬间，时刻",
    "example": "Look at the moment."
  },
  {
    "word": "monday",
    "phonetic": "/'mAndi/",
    "root": "monday (星期一)",
    "meaning": "星期一",
    "example": "Look at the monday."
  },
  {
    "word": "money",
    "phonetic": "/'mAni/",
    "root": "money (货币 金钱 财富)",
    "meaning": "货币；金钱，财富",
    "example": "Look at the money."
  },
  {
    "word": "monitor",
    "phonetic": "/'mɔnitə/",
    "root": "monitor (班长 监视器)",
    "meaning": "班长；监视器",
    "example": "This is the monitor."
  },
  {
    "word": "monkey",
    "phonetic": "/'mAŋki/",
    "root": "monkey (猴子 猿)",
    "meaning": "猴子，猿",
    "example": "I like the monkey."
  },
  {
    "word": "month",
    "phonetic": "/mAnθ/",
    "root": "month (月 月份)",
    "meaning": "月，月份",
    "example": "Look at the month."
  },
  {
    "word": "monthly",
    "phonetic": "/'mAnθli/",
    "root": "month(月) + -ly(副词（...地）)",
    "meaning": "每月的 ad.每月",
    "example": "This is very monthly."
  },
  {
    "word": "monument",
    "phonetic": "/'mɔnjumɔnt/",
    "root": "monument (纪念碑 纪念馆)",
    "meaning": "纪念碑；纪念馆",
    "example": "I like the monument."
  },
  {
    "word": "mood",
    "phonetic": "/mu:d/",
    "root": "mood (心情 情绪 语气)",
    "meaning": "心情，情绪；语气",
    "example": "I like the mood."
  },
  {
    "word": "moon",
    "phonetic": "/mu:n/",
    "root": "moon (月球 月亮 卫星)",
    "meaning": "月球，月亮；卫星",
    "example": "I can see the moon."
  },
  {
    "word": "moral",
    "phonetic": "/'mɔrə l/",
    "root": "moral (道德的 合乎道德的)",
    "meaning": "道德的；合乎道德的",
    "example": "It is moral."
  },
  {
    "word": "more",
    "phonetic": "/mɔ :/",
    "root": "more (更多的 ad.更)",
    "meaning": "更多的 ad.更",
    "example": "I need more water."
  },
  {
    "word": "moreover",
    "phonetic": "/mɔ :'rɔuvə/",
    "root": "moreover (再者 加之 此外)",
    "meaning": "再者，加之，此外",
    "example": "She spoke moreover."
  },
  {
    "word": "morning",
    "phonetic": "/'mɔ :niŋ/",
    "root": "morning (早晨 上午)",
    "meaning": "早晨，上午",
    "example": "Look at the morning."
  },
  {
    "word": "mosquito",
    "phonetic": "/mɔs'ki:tou/",
    "root": "mosquito (蚊子)",
    "meaning": "蚊子",
    "example": "I like the mosquito."
  },
  {
    "word": "most",
    "phonetic": "/mɔust/",
    "root": "most (最多的 ad.最 很)",
    "meaning": "最多的 ad.最，很",
    "example": "I like this one most."
  },
  {
    "word": "mostly",
    "phonetic": "/'moustli/",
    "root": "most(大部分 大多数) + -ly(副词（...地）)",
    "meaning": "主要的，大部分",
    "example": "He did it mostly."
  },
  {
    "word": "mother",
    "phonetic": "/'mAðɔ/",
    "root": "词根 mot(移动)",
    "meaning": "母亲，妈妈",
    "example": "I like the mother."
  },
  {
    "word": "motion",
    "phonetic": "/‘məuʃən/",
    "root": "词根 mot(移动)",
    "meaning": "运动；手势；提议",
    "example": "This is the motion."
  },
  {
    "word": "motivate",
    "phonetic": "/'moutiveit/",
    "root": "词根 mot(移动)",
    "meaning": "促动；激励，激发",
    "example": "Please motivate it."
  },
  {
    "word": "motive",
    "phonetic": "/'moutiv/",
    "root": "词根 mot(移动)",
    "meaning": "动机，目的",
    "example": "This is the motive."
  },
  {
    "word": "motor",
    "phonetic": "/'moutə/",
    "root": "词根 mot(移动)",
    "meaning": "发动机；机动车",
    "example": "I can see the motor."
  },
  {
    "word": "mould",
    "phonetic": "/mɔuld/",
    "root": "mould (模子 模型 vt.浇铸)",
    "meaning": "模子，模型 vt.浇铸",
    "example": "I like the mould."
  },
  {
    "word": "mount",
    "phonetic": "/maunt/",
    "root": "mount (登上 爬上 n.… 山)",
    "meaning": "登上，爬上 n.… 山",
    "example": "We mount it."
  },
  {
    "word": "mountain",
    "phonetic": "/'mauntin/",
    "root": "mountain (山 山岳 山脉)",
    "meaning": "山，山岳；山脉",
    "example": "I can see the mountain."
  },
  {
    "word": "mouse",
    "phonetic": "/maus/",
    "root": "mouse (鼠 耗子)",
    "meaning": "鼠，耗子",
    "example": "I can see the mouse."
  },
  {
    "word": "mouth",
    "phonetic": "/mauθ/",
    "root": "mouth (嘴 口 口腔)",
    "meaning": "嘴，口，口腔",
    "example": "I like the mouth."
  },
  {
    "word": "move",
    "phonetic": "/mu:v/",
    "root": "move (移动 感动 n.动)",
    "meaning": "移动；感动 n.动",
    "example": "Move the chair."
  },
  {
    "word": "movement",
    "phonetic": "/'mu:vmənt/",
    "root": "move(移动 搬动 搬家) + -ment(名词（行为/结果）)",
    "meaning": "动作，活动；移动",
    "example": "I like the movement."
  },
  {
    "word": "movie",
    "phonetic": "/'mu:vi/",
    "root": "词根 mov(移动)",
    "meaning": "电影；电影院",
    "example": "Look at the movie."
  },
  {
    "word": "much",
    "phonetic": "/mAtJ/",
    "root": "much (非常 很 a.许多的)",
    "meaning": "非常，很 a.许多的",
    "example": "I don't have much time."
  },
  {
    "word": "mud",
    "phonetic": "/mAd/",
    "root": "mud (软泥 泥浆)",
    "meaning": "软泥，泥浆",
    "example": "Look at the mud."
  },
  {
    "word": "multiple",
    "phonetic": "/'mAltipl/",
    "root": "multiple (复合的 并联的)",
    "meaning": "复合的；并联的",
    "example": "It is very multiple."
  },
  {
    "word": "multiply",
    "phonetic": "/'mAltiplai/",
    "root": "multiply (使增加 乘)",
    "meaning": "使增加；乘",
    "example": "I multiply it."
  },
  {
    "word": "murder",
    "phonetic": "/'mɔ :dɔ/",
    "root": "murder (&vi.谋杀 凶杀)",
    "meaning": "&vi.谋杀，凶杀",
    "example": "Please murder it."
  },
  {
    "word": "muscle",
    "phonetic": "/'mAsl/",
    "root": "muscle (肌肉 肌 体力)",
    "meaning": "肌肉，肌；体力",
    "example": "I can see the muscle."
  },
  {
    "word": "museum",
    "phonetic": "/mju:'ziɔm/",
    "root": "museum (博物馆 展览馆)",
    "meaning": "博物馆；展览馆",
    "example": "This is the museum."
  },
  {
    "word": "music",
    "phonetic": "/'mju:zik/",
    "root": "music (音乐 乐曲 乐谱)",
    "meaning": "音乐，乐曲，乐谱",
    "example": "I can see the music."
  },
  {
    "word": "musical",
    "phonetic": "/'mju:zikə l/",
    "root": "music(音乐 乐曲) + -al(...的)",
    "meaning": "音乐的；和谐的",
    "example": "It is very musical."
  },
  {
    "word": "musician",
    "phonetic": "/mju:'ziʃɔn/",
    "root": "music(音乐 乐曲) + -ian(人)",
    "meaning": "音乐家；作曲家",
    "example": "I can see the musician."
  },
  {
    "word": "must",
    "phonetic": "/mAst/",
    "root": "must (必须 必然要)",
    "meaning": "aux.必须；必然要",
    "example": "You must study hard."
  },
  {
    "word": "mutual",
    "phonetic": "/'mju:tjuə l/",
    "root": "mutual (相互的 共同的)",
    "meaning": "相互的；共同的",
    "example": "It is very mutual."
  },
  {
    "word": "my",
    "phonetic": "/mai/",
    "root": "my (我的)",
    "meaning": "我的",
    "example": "This is my book."
  },
  {
    "word": "myself",
    "phonetic": "/mai'self/",
    "root": "myself (我自己 我亲自)",
    "meaning": "我自己；我亲自",
    "example": "Look at the myself."
  },
  {
    "word": "mysterious",
    "phonetic": "/mis'tiorios/",
    "root": "mysterious (神秘的 难以理解的 my)",
    "meaning": "神秘的；难以理解的 mystery/'mistəri/ n.神秘；神秘的事物",
    "example": "It looks mysterious."
  },
  {
    "word": "nail",
    "phonetic": "/neil/",
    "root": "nail (钉 指甲 vt.钉)",
    "meaning": "钉；指甲 vt.钉",
    "example": "This is the nail."
  },
  {
    "word": "naked",
    "phonetic": "/'neikid/",
    "root": "naked (裸体的 无遮敝的)",
    "meaning": "裸体的；无遮敝的",
    "example": "It is naked."
  },
  {
    "word": "name",
    "phonetic": "/'neim/",
    "root": "name (名字 名誉 vt.说出)",
    "meaning": "名字；名誉 vt.说出",
    "example": "I like the name."
  },
  {
    "word": "namely",
    "phonetic": "/'neimli/",
    "root": "name(名字) + -ly(副词（...地）)",
    "meaning": "即，也就是",
    "example": "He did it namely."
  },
  {
    "word": "narrow",
    "phonetic": "/'nerəu/",
    "root": "narrow (狭的 狭窄的)",
    "meaning": "狭的，狭窄的",
    "example": "It is narrow."
  },
  {
    "word": "nation",
    "phonetic": "/'neiʃən/",
    "root": "nation (民族 国家)",
    "meaning": "民族；国家",
    "example": "I like the nation."
  },
  {
    "word": "national",
    "phonetic": "/'næʃɔnl/",
    "root": "nation(民族国家) + -al(...的)",
    "meaning": "民族的；国家的",
    "example": "It looks national."
  },
  {
    "word": "nationality",
    "phonetic": "/næʃə'næliti/",
    "root": "national(国家的 全国性的民族的) + -ity(名词（性质/状态）)",
    "meaning": "国籍；民族，族",
    "example": "Look at the nationality."
  },
  {
    "word": "native",
    "phonetic": "/'neitiv/",
    "root": "native (本土的 n.本地人)",
    "meaning": "本土的 n.本地人",
    "example": "It is native."
  },
  {
    "word": "natural",
    "phonetic": "/'netfərə l/",
    "root": "natural (自然界的 天然的)",
    "meaning": "自然界的；天然的",
    "example": "This is very natural."
  },
  {
    "word": "naturally",
    "phonetic": "/'nætʃərə li/",
    "root": "natural(自然界的天然的) + -ly(副词（...地）)",
    "meaning": "自然地；天然地",
    "example": "They worked naturally."
  },
  {
    "word": "nature",
    "phonetic": "/'neitʃə/",
    "root": "nature (大自然 本性 性质)",
    "meaning": "大自然；本性；性质",
    "example": "I like the nature."
  },
  {
    "word": "naval",
    "phonetic": "/'neivol/",
    "root": "词根 nav(航行)",
    "meaning": "海军的，军舰的",
    "example": "This is the naval."
  },
  {
    "word": "navigation",
    "phonetic": "/nævi'geifən/",
    "root": "词根 nav(航行)",
    "meaning": "航行；航海术；导航",
    "example": "Look at the navigation."
  },
  {
    "word": "navy",
    "phonetic": "/'neivi/",
    "root": "navy (海军)",
    "meaning": "海军",
    "example": "This is the navy."
  },
  {
    "word": "near",
    "phonetic": "/niɔ/",
    "root": "near (近 接近 a.近的)",
    "meaning": "近，接近 a.近的",
    "example": "My house is near the park."
  },
  {
    "word": "nearby",
    "phonetic": "/'niobai/",
    "root": "nearby (附近的 ad.在附近)",
    "meaning": "附近的 ad.在附近",
    "example": "He ran nearby."
  },
  {
    "word": "nearly",
    "phonetic": "/'nioli/",
    "root": "near(在……附近) + -ly(副词（...地）)",
    "meaning": "差不多；密切地",
    "example": "She spoke nearly."
  },
  {
    "word": "neat",
    "phonetic": "/ni:t/",
    "root": "neat (整洁的 熟练的)",
    "meaning": "整洁的；熟练的",
    "example": "It looks neat."
  },
  {
    "word": "necessarily",
    "phonetic": "/'nesisərili/",
    "root": "necessarily (必然 必定)",
    "meaning": "必然，必定",
    "example": "He did it necessarily."
  },
  {
    "word": "necessary",
    "phonetic": "/'nesisəri/",
    "root": "necessary (必要的 必然的)",
    "meaning": "必要的；必然的",
    "example": "It is necessary."
  },
  {
    "word": "necessity",
    "phonetic": "/ni'sesiti/",
    "root": "necessity (必要性 必然性)",
    "meaning": "必要性；必然性",
    "example": "I can see the necessity."
  },
  {
    "word": "neck",
    "phonetic": "/nek/",
    "root": "neck (颈 脖子)",
    "meaning": "颈，脖子",
    "example": "I like the neck."
  },
  {
    "word": "need",
    "phonetic": "/ni:d/",
    "root": "need (需要 v.aux.需要)",
    "meaning": "需要 v.aux.需要",
    "example": "I need your help."
  },
  {
    "word": "needle",
    "phonetic": "/'ni:dl/",
    "root": "needle (针 缝补 编织针)",
    "meaning": "针，缝补，编织针",
    "example": "I like the needle."
  },
  {
    "word": "negative",
    "phonetic": "/'negətiv/",
    "root": "negative (否定的 消极的)",
    "meaning": "否定的；消极的",
    "example": "This is very negative."
  },
  {
    "word": "neglect",
    "phonetic": "/ni'glekt/",
    "root": "neglect (忽视 忽略 疏忽)",
    "meaning": "忽视，忽略；疏忽",
    "example": "You can neglect it."
  },
  {
    "word": "neighbour",
    "phonetic": "/'neibə/",
    "root": "neighbour (邻居 邻国 邻人)",
    "meaning": "邻居，邻国，邻人",
    "example": "I can see the neighbour."
  },
  {
    "word": "neighbourhood",
    "phonetic": "/'neibɔhud/",
    "root": "neighbour(邻居) + -hood(时期/身份/状态)",
    "meaning": "邻居关系；邻近",
    "example": "I can see the neighbourhood."
  },
  {
    "word": "neither",
    "phonetic": "/‘naiāo,‘ni:ðo/",
    "root": "neither ((两者)都不的)",
    "meaning": "(两者)都不的",
    "example": "Neither answer is right."
  },
  {
    "word": "nephew",
    "phonetic": "/'nevju:/",
    "root": "nephew (侄子 外甥)",
    "meaning": "侄子，外甥",
    "example": "I can see the nephew."
  },
  {
    "word": "nerve",
    "phonetic": "/nə :v/",
    "root": "nerve (神经 勇敢 胆量)",
    "meaning": "神经；勇敢，胆量",
    "example": "This is the nerve."
  },
  {
    "word": "nervous",
    "phonetic": "/'nɔ :vəs/",
    "root": "nervous (神经的 易激动的)",
    "meaning": "神经的；易激动的",
    "example": "It looks nervous."
  },
  {
    "word": "nest",
    "phonetic": "/nest/",
    "root": "nest (巢 窝 穴)",
    "meaning": "巢，窝，穴",
    "example": "Look at the nest."
  },
  {
    "word": "net",
    "phonetic": "/net/",
    "root": "net (网 网状物 通信网)",
    "meaning": "网，网状物；通信网",
    "example": "I can see the net."
  },
  {
    "word": "network",
    "phonetic": "/'netwə :k/",
    "root": "network (网状物 网络)",
    "meaning": "网状物；网络",
    "example": "This is the network."
  },
  {
    "word": "neutral",
    "phonetic": "/'nju:trə l/",
    "root": "neutral (中立的 中性的)",
    "meaning": "中立的；中性的",
    "example": "It is neutral."
  },
  {
    "word": "never",
    "phonetic": "/'nevə/",
    "root": "never (永不 决不 不)",
    "meaning": "永不，决不；不",
    "example": "I never tell lies."
  },
  {
    "word": "nevertheless",
    "phonetic": "/nevaðoles/",
    "root": "nevertheless (然而 ad.仍然)",
    "meaning": "然而 ad.仍然",
    "example": "I like tea nevertheless coffee."
  },
  {
    "word": "new",
    "phonetic": "/nju:/",
    "root": "new (新的 新近出现的)",
    "meaning": "新的；新近出现的",
    "example": "It is very new."
  },
  {
    "word": "news",
    "phonetic": "/nju:z/",
    "root": "news (新闻 消息)",
    "meaning": "新闻，消息",
    "example": "I like the news."
  },
  {
    "word": "newspaper",
    "phonetic": "/‘nju:zpeipə/",
    "root": "newspaper (报纸 报)",
    "meaning": "报纸，报",
    "example": "I can see the newspaper."
  },
  {
    "word": "next",
    "phonetic": "/nekst/",
    "root": "next (紧接的 贴近的)",
    "meaning": "紧接的；贴近的",
    "example": "It is next."
  },
  {
    "word": "nice",
    "phonetic": "/'nais/",
    "root": "nice (美好的 令人愉快的)",
    "meaning": "美好的，令人愉快的",
    "example": "This is very nice."
  },
  {
    "word": "niece",
    "phonetic": "/ni:s/",
    "root": "niece (侄女 外甥女)",
    "meaning": "侄女，外甥女",
    "example": "Look at the niece."
  },
  {
    "word": "night",
    "phonetic": "/nait/",
    "root": "night (夜 夜间)",
    "meaning": "夜，夜间",
    "example": "Look at the night."
  },
  {
    "word": "nine",
    "phonetic": "/nain/",
    "root": "nine (九 九个)",
    "meaning": "九，九个",
    "example": "I have nine pencils."
  },
  {
    "word": "nineteen",
    "phonetic": "/'nain'ti:n/",
    "root": "nineteen (十九 十九个)",
    "meaning": "十九，十九个",
    "example": "He is nineteen."
  },
  {
    "word": "ninety",
    "phonetic": "/'nainti/",
    "root": "ninety (九十 九十个)",
    "meaning": "九十，九十个",
    "example": "There are ninety pages."
  },
  {
    "word": "ninth",
    "phonetic": "/nainθ/",
    "root": "ninth (第九 九分之一)",
    "meaning": "第九；九分之一",
    "example": "He is in ninth grade."
  },
  {
    "word": "nitrogen",
    "phonetic": "/'naitridsən/",
    "root": "nitrogen (氮)",
    "meaning": "氮",
    "example": "This is the nitrogen."
  },
  {
    "word": "no",
    "phonetic": "/nəu/",
    "root": "no (不 并不 a.没有)",
    "meaning": "不；并不 a.没有",
    "example": "No, thank you."
  },
  {
    "word": "noble",
    "phonetic": "/'nɔubl/",
    "root": "noble (贵族的 高尚的)",
    "meaning": "贵族的；高尚的",
    "example": "It looks noble."
  },
  {
    "word": "nobody",
    "phonetic": "/'nəubədi/",
    "root": "nobody (谁也不 无人)",
    "meaning": "谁也不；无人",
    "example": "Nobody knows the answer."
  },
  {
    "word": "nod",
    "phonetic": "/nɔd/",
    "root": "nod (点(头) 点头表示)",
    "meaning": "点(头);点头表示",
    "example": "Please nod it."
  },
  {
    "word": "noisy",
    "phonetic": "/'nɔ izi/",
    "root": "noisy (嘈杂的 喧闹的)",
    "meaning": "嘈杂的；喧闹的",
    "example": "It looks noisy."
  },
  {
    "word": "none",
    "phonetic": "/nAn/",
    "root": "none (没有人 ad.毫不)",
    "meaning": "没有人 ad.毫不",
    "example": "None of them came."
  },
  {
    "word": "nonsense",
    "phonetic": "/'nɔnsəns/",
    "root": "non-(非/无) + sense(感觉意识)",
    "meaning": "胡说，废话",
    "example": "I can see the nonsense."
  },
  {
    "word": "noon",
    "phonetic": "/nu:n/",
    "root": "noon (正午 中午)",
    "meaning": "正午，中午",
    "example": "Look at the noon."
  },
  {
    "word": "nor",
    "phonetic": "/nɔ :/",
    "root": "nor (也不 不)",
    "meaning": "也不；不",
    "example": "I like neither tea nor coffee."
  },
  {
    "word": "normal",
    "phonetic": "/'nɔ :mɔ li/",
    "root": "normal (正常的 普通的)",
    "meaning": "正常的，普通的",
    "example": "I like the normal."
  },
  {
    "word": "normally",
    "phonetic": "/'nɔ :mə li/",
    "root": "normal(& a. 正常的（状态）) + -ly(副词（...地）)",
    "meaning": "通常，正常地",
    "example": "He did it normally."
  },
  {
    "word": "north",
    "phonetic": "/nɔ :0/",
    "root": "nor(也不) + -th(名词（性质）)",
    "meaning": "北，北方 a.北方的",
    "example": "This is very north."
  },
  {
    "word": "northeast",
    "phonetic": "/'nɔ :θ'i:st/",
    "root": "northeast (东北 a.位于东北的)",
    "meaning": "东北 a.位于东北的",
    "example": "This is the northeast."
  },
  {
    "word": "northern",
    "phonetic": "/'nɔ :ðon/",
    "root": "northern (北方的 北部的)",
    "meaning": "北方的，北部的",
    "example": "It is very northern."
  },
  {
    "word": "northwest",
    "phonetic": "/'nɔ :θ'west/",
    "root": "northwest (西北 a.位于西北的)",
    "meaning": "西北 a.位于西北的",
    "example": "Look at the northwest."
  },
  {
    "word": "nose",
    "phonetic": "/nɔuz/",
    "root": "nose (鼻子 突出部分)",
    "meaning": "鼻子；突出部分",
    "example": "I like the nose."
  },
  {
    "word": "not",
    "phonetic": "/not/",
    "root": "not (不 没有)",
    "meaning": "不，没有",
    "example": "I do not know."
  },
  {
    "word": "note",
    "phonetic": "/nout/",
    "root": "note (笔记 便条 注释)",
    "meaning": "笔记；便条；注释",
    "example": "This is the note."
  },
  {
    "word": "notebook",
    "phonetic": "/'noutbuk/",
    "root": "notebook (笔记本 期票簿)",
    "meaning": "笔记本，期票簿",
    "example": "I like the notebook."
  },
  {
    "word": "nothing",
    "phonetic": "/'nAθin/",
    "root": "nothing (没有东西 ad.毫不)",
    "meaning": "没有东西 ad.毫不",
    "example": "Nothing is impossible."
  },
  {
    "word": "notice",
    "phonetic": "/'noutis/",
    "root": "notice (注意 n.通知 注意)",
    "meaning": "注意 n.通知；注意",
    "example": "Look at the notice."
  },
  {
    "word": "noticeable",
    "phonetic": "/'noutisəbl/",
    "root": "notice(通告布告) + -able(可...的)",
    "meaning": "显而易见的；重要的",
    "example": "It looks noticeable."
  },
  {
    "word": "noun",
    "phonetic": "/naun/",
    "root": "noun (名词)",
    "meaning": "名词",
    "example": "This is the noun."
  },
  {
    "word": "novel",
    "phonetic": "/'nɔvol/",
    "root": "词根 nov(新)",
    "meaning": "小说 a.新的",
    "example": "Look at the novel."
  },
  {
    "word": "now",
    "phonetic": "/nau/",
    "root": "now (现在 立刻 于是)",
    "meaning": "现在；立刻；于是",
    "example": "I am busy now."
  },
  {
    "word": "nowadays",
    "phonetic": "/'nauodeiz/",
    "root": "nowadays (现今 现在)",
    "meaning": "现今，现在",
    "example": "They worked nowadays."
  },
  {
    "word": "nowhere",
    "phonetic": "/'nouhweə/",
    "root": "nowhere (任何地方都不)",
    "meaning": "任何地方都不",
    "example": "They worked nowhere."
  },
  {
    "word": "nuclear",
    "phonetic": "/'nju:kliə/",
    "root": "nuclear (原子核的 核心的)",
    "meaning": "原子核的；核心的",
    "example": "It looks nuclear."
  },
  {
    "word": "nucleus",
    "phonetic": "/'nju:kliɔs/",
    "root": "nucleus (核 核心 (原子)核)",
    "meaning": "核，核心；(原子)核",
    "example": "I like the nucleus."
  },
  {
    "word": "nuisance",
    "phonetic": "/'nju:sns/",
    "root": "nuisance (讨厌的东西)",
    "meaning": "讨厌的东西",
    "example": "Look at the nuisance."
  },
  {
    "word": "number",
    "phonetic": "/'nAmbə/",
    "root": "numb(麻木的失去知觉的迟钝的) + -er(人/物/工具)",
    "meaning": "数，数字；号码",
    "example": "I can see the number."
  },
  {
    "word": "numerous",
    "phonetic": "/'nju:mɔrə s/",
    "root": "词根 numer(数)",
    "meaning": "为数众多的；许多",
    "example": "It looks numerous."
  },
  {
    "word": "nurse",
    "phonetic": "/nɔ :s/",
    "root": "nurse (保姆 护士 vt.看护)",
    "meaning": "保姆；护士 vt.看护",
    "example": "I can see the nurse."
  },
  {
    "word": "nursery",
    "phonetic": "/'nɔ :sɔri/",
    "root": "nursery (托儿所 苗圃)",
    "meaning": "托儿所；苗圃",
    "example": "Look at the nursery."
  },
  {
    "word": "nut",
    "phonetic": "/nAt/",
    "root": "nut (坚果 干果 螺母)",
    "meaning": "坚果，干果；螺母",
    "example": "I can see the nut."
  },
  {
    "word": "nylon",
    "phonetic": "/'nailən/",
    "root": "nylon (尼龙 耐纶)",
    "meaning": "尼龙，耐纶",
    "example": "Look at the nylon."
  },
  {
    "word": "obey",
    "phonetic": "/ə'bei/",
    "root": "obey (顺从 vi.服从)",
    "meaning": "顺从 vi.服从",
    "example": "Please obey it."
  },
  {
    "word": "object",
    "phonetic": "/'obdsikt ab'dsekt/",
    "root": "object (物 物体 目的)",
    "meaning": "物，物体；目的",
    "example": "I like the object."
  },
  {
    "word": "objection",
    "phonetic": "/ɔb'd3ekʃən/",
    "root": "objection (反对 异议 不喜欢)",
    "meaning": "反对，异议；不喜欢",
    "example": "I can see the objection."
  },
  {
    "word": "objective",
    "phonetic": "/ob'd3ektiv/",
    "root": "object(物体) + -ive(有...性质的)",
    "meaning": "客观的；无偏见的",
    "example": "This is very objective."
  },
  {
    "word": "oblige",
    "phonetic": "/ɔ'blaid3/",
    "root": "oblige (迫使 施恩惠于)",
    "meaning": "迫使；施恩惠于",
    "example": "You can oblige it."
  },
  {
    "word": "observation",
    "phonetic": "/obzə :'veiʃən/",
    "root": "observation (注意 观察 观察力 ob)",
    "meaning": "注意；观察；观察力 observe/ab'zɔ :v/ vt.遵守；看到；说",
    "example": "Look at the observation."
  },
  {
    "word": "observer",
    "phonetic": "/ɔb'zɔ :və/",
    "root": "observer (观察员 观测者)",
    "meaning": "观察员，观测者",
    "example": "This is the observer."
  },
  {
    "word": "obstacle",
    "phonetic": "/'obstokl/",
    "root": "obstacle (障碍 障碍物 妨害)",
    "meaning": "障碍，障碍物，妨害",
    "example": "I like the obstacle."
  },
  {
    "word": "obtain",
    "phonetic": "/ob'tein/",
    "root": "obtain (获得 得到 买到)",
    "meaning": "获得，得到，买到",
    "example": "We obtain it."
  },
  {
    "word": "obvious",
    "phonetic": "/'obviəs/",
    "root": "obvious (明显的 显而易见的)",
    "meaning": "明显的，显而易见的",
    "example": "It is obvious."
  },
  {
    "word": "occasion",
    "phonetic": "/'kei3ɔn/",
    "root": "occasion (场合 时刻 时机)",
    "meaning": "场合，时刻；时机",
    "example": "I like the occasion."
  },
  {
    "word": "occasional",
    "phonetic": "/ə'kei3ənol/",
    "root": "occasion(场合 时刻 时机) + -al(...的)",
    "meaning": "偶然的；临时的",
    "example": "It looks occasional."
  },
  {
    "word": "occupation",
    "phonetic": "/okju'peifənl/",
    "root": "occupation (占领 占据 职业)",
    "meaning": "占领，占据；职业",
    "example": "I like the occupation."
  },
  {
    "word": "occupy",
    "phonetic": "/'ɔkjupɔai/",
    "root": "occupy (占领 占 占有)",
    "meaning": "占领；占，占有",
    "example": "Please occupy it."
  },
  {
    "word": "occur",
    "phonetic": "/ə'kə :/",
    "root": "occur (发生 出现 存在)",
    "meaning": "发生；出现，存在",
    "example": "The accident occurred at noon."
  },
  {
    "word": "occurrence",
    "phonetic": "/ə'kArəns/",
    "root": "occurrence (发生 出现 事件)",
    "meaning": "发生，出现；事件",
    "example": "I can see the occurrence."
  },
  {
    "word": "ocean",
    "phonetic": "/'ouʃon/",
    "root": "ocean (海洋 洋)",
    "meaning": "海洋；洋",
    "example": "This is the ocean."
  },
  {
    "word": "october",
    "phonetic": "/ɔk'toubə/",
    "root": "october (十月)",
    "meaning": "十月",
    "example": "Look at the october."
  },
  {
    "word": "odd",
    "phonetic": "/od/",
    "root": "odd (奇数的 单只的)",
    "meaning": "奇数的；单只的",
    "example": "It is odd."
  },
  {
    "word": "off",
    "phonetic": "/ɔ :f/",
    "root": "off ((离)开 (停)止)",
    "meaning": "(离)开；(停)止",
    "example": "Turn off the light."
  },
  {
    "word": "offend",
    "phonetic": "/ə'fend/",
    "root": "offend (冒犯 vi.犯过错)",
    "meaning": "冒犯 vi.犯过错",
    "example": "I offend it."
  },
  {
    "word": "offer",
    "phonetic": "/'ɔfə/",
    "root": "off(离开 脱离 （走）开) + -er(人/物/工具)",
    "meaning": "提供；提出 n.提供",
    "example": "I offer it."
  },
  {
    "word": "office",
    "phonetic": "/'ɔfis/",
    "root": "office (办公室 处 局 社)",
    "meaning": "办公室；处，局，社",
    "example": "Look at the office."
  },
  {
    "word": "officer",
    "phonetic": "/'ɔfisə/",
    "root": "officer (官员 干事 军官)",
    "meaning": "官员；干事；军官",
    "example": "This is the officer."
  },
  {
    "word": "official",
    "phonetic": "/ɔ'fiʃol/",
    "root": "official (官员的 官方的)",
    "meaning": "官员的；官方的",
    "example": "I like the official."
  },
  {
    "word": "often",
    "phonetic": "/'ɔ :fn/",
    "root": "often (经常 常常)",
    "meaning": "经常，常常",
    "example": "We often play basketball."
  },
  {
    "word": "oh",
    "phonetic": "/ɔu/",
    "root": "oh (畸 哦 唉呀)",
    "meaning": "畸，哦，唉呀",
    "example": "Oh, I see."
  },
  {
    "word": "old",
    "phonetic": "/ɔuld/",
    "root": "old (老的 …岁的)",
    "meaning": "老的； …岁的",
    "example": "It is old."
  },
  {
    "word": "omit",
    "phonetic": "/ou'mit/",
    "root": "omit (省略 省去 遗漏)",
    "meaning": "省略，省去；遗漏",
    "example": "We omit it."
  },
  {
    "word": "on",
    "phonetic": "/on/",
    "root": "on (在 …上 在…旁)",
    "meaning": "在 …上；在…旁",
    "example": "The book is on the desk."
  },
  {
    "word": "once",
    "phonetic": "/wAns/",
    "root": "once (一次 曾经 n.一次)",
    "meaning": "一次；曾经 n.一次",
    "example": "She spoke once."
  },
  {
    "word": "one",
    "phonetic": "/wAn/",
    "root": "one (一 pron一个人)",
    "meaning": "一 pron一个人",
    "example": "I have one sister."
  },
  {
    "word": "oneself",
    "phonetic": "/wAn'self/",
    "root": "oneself (自己 亲自)",
    "meaning": "自己；亲自",
    "example": "This is the oneself."
  },
  {
    "word": "onion",
    "phonetic": "/'Anjən/",
    "root": "onion (洋葱 洋葱头)",
    "meaning": "洋葱，洋葱头",
    "example": "I can see the onion."
  },
  {
    "word": "only",
    "phonetic": "/'ɔunli/",
    "root": "only (只 仅仅 a.唯一的)",
    "meaning": "只，仅仅 a.唯一的",
    "example": "He did it only."
  },
  {
    "word": "onto",
    "phonetic": "/'ontu/",
    "root": "onto (到 ….上)",
    "meaning": "到 ….上",
    "example": "The cat jumped onto the sofa."
  },
  {
    "word": "open",
    "phonetic": "/'əupən/",
    "root": "open (开的 开放的 vt.开)",
    "meaning": "开的；开放的 vt.开",
    "example": "Open the door."
  },
  {
    "word": "opening",
    "phonetic": "/'ouponin/",
    "root": "opening (开始的 n.开始)",
    "meaning": "开始的 n.开始",
    "example": "Look at the opening."
  },
  {
    "word": "opera",
    "phonetic": "/'ɔpərə/",
    "root": "opera (歌 剧)",
    "meaning": "歌 剧",
    "example": "I like the opera."
  },
  {
    "word": "operate",
    "phonetic": "/'opəreit/",
    "root": "词根 oper(工作)",
    "meaning": "操作；施行手术",
    "example": "I operate it."
  },
  {
    "word": "operation",
    "phonetic": "/ɔpə'reifən/",
    "root": "opera(歌剧) + -tion(名词后缀（行为/状态）)",
    "meaning": "操作；手术；运算",
    "example": "I like the operation."
  },
  {
    "word": "operational",
    "phonetic": "/opə'reiʃonl/",
    "root": "operation(手术操作) + -al(...的)",
    "meaning": "操作上的；可使用的",
    "example": "It looks operational."
  },
  {
    "word": "operator",
    "phonetic": "/'ɔpəreitə/",
    "root": "词根 oper(工作)",
    "meaning": "操作人员，接线员",
    "example": "Look at the operator."
  },
  {
    "word": "opinion",
    "phonetic": "/ə'pinjon/",
    "root": "opinion (意见 看法 主张)",
    "meaning": "意见，看法，主张",
    "example": "This is the opinion."
  },
  {
    "word": "opponent",
    "phonetic": "/ɔ'pounont/",
    "root": "opponent (对手 敌手 对抗者)",
    "meaning": "对手，敌手；对抗者",
    "example": "I can see the opponent."
  },
  {
    "word": "opportunity",
    "phonetic": "/po'tju:niti/",
    "root": "opportunity (机会 良机)",
    "meaning": "机会，良机",
    "example": "I like the opportunity."
  },
  {
    "word": "oppose",
    "phonetic": "/ə'pouz/",
    "root": "oppose (反对 反抗)",
    "meaning": "反对；反抗",
    "example": "You can oppose it."
  },
  {
    "word": "opposite",
    "phonetic": "/'ɔpəzit/",
    "root": "opposite (对面的 n.对立物)",
    "meaning": "对面的 n.对立物",
    "example": "It is opposite."
  },
  {
    "word": "optical",
    "phonetic": "/'ɔptikə l/",
    "root": "optical (眼的 光学的)",
    "meaning": "眼的；光学的",
    "example": "It is very optical."
  },
  {
    "word": "optimistic",
    "phonetic": "/ɔptimistik/",
    "root": "optimistic (乐观的 乐观主义的)",
    "meaning": "乐观的；乐观主义的",
    "example": "This is very optimistic."
  },
  {
    "word": "optional",
    "phonetic": "/'ɔpfənl/",
    "root": "option(选择 取舍) + -al(...的)",
    "meaning": "可以任意选择的",
    "example": "It is very optional."
  },
  {
    "word": "or",
    "phonetic": "/ɔ :,ə/",
    "root": "or (或 或者 即)",
    "meaning": "或，或者；即",
    "example": "Do you want tea or coffee?"
  },
  {
    "word": "oral",
    "phonetic": "/'ɔ :rə l/",
    "root": "oral (口头的 口的)",
    "meaning": "口头的；口的",
    "example": "It looks oral."
  },
  {
    "word": "orange",
    "phonetic": "/'orind3/",
    "root": "orange (橙(树) 柑(树))",
    "meaning": "橙(树);柑(树)",
    "example": "It looks orange."
  },
  {
    "word": "orbit",
    "phonetic": "/'ɔ :bit/",
    "root": "orbit (运行轨道 vt.环绕)",
    "meaning": "运行轨道 vt.环绕",
    "example": "This is the orbit."
  },
  {
    "word": "orchestra",
    "phonetic": "/'ɔ :kistrə/",
    "root": "orchestra (管弦乐队)",
    "meaning": "管弦乐队",
    "example": "I can see the orchestra."
  },
  {
    "word": "order",
    "phonetic": "/'ɔ :dɔ/",
    "root": "词根 ord(顺序)",
    "meaning": "次序；整齐 vt.命令",
    "example": "This is the order."
  },
  {
    "word": "orderly",
    "phonetic": "/'ɔ :də li/",
    "root": "order(顺序) + -ly(副词（...地）)",
    "meaning": "整洁的；有秩序的",
    "example": "It is orderly."
  },
  {
    "word": "ordinary",
    "phonetic": "/'ɔ :dinəri/",
    "root": "词根 ord(顺序)",
    "meaning": "平常的；平凡的",
    "example": "It looks ordinary."
  },
  {
    "word": "ore",
    "phonetic": "/ɔ :/",
    "root": "ore (矿 矿石 矿砂)",
    "meaning": "矿，矿石，矿砂",
    "example": "This is the ore."
  },
  {
    "word": "organ",
    "phonetic": "/'ɔ :gən/",
    "root": "organ (器官 机构 管风琴)",
    "meaning": "器官；机构；管风琴",
    "example": "I can see the organ."
  },
  {
    "word": "organic",
    "phonetic": "/ɔ :'gænik/",
    "root": "organ(（人动物）器官) + -ic(...的)",
    "meaning": "有机体的；器官的",
    "example": "It is organic."
  },
  {
    "word": "organism",
    "phonetic": "/'ɔ :gənizəm/",
    "root": "organ(（人动物）器官) + -ism(主义/学说)",
    "meaning": "生物体；有机体",
    "example": "This is the organism."
  },
  {
    "word": "organization",
    "phonetic": "/ɔ :gənai'zeiʃən/",
    "root": "organization (组织 团体 机构 org)",
    "meaning": "组织；团体，机构 organize/'ɔ :gənaiz/ vt.组织，编组",
    "example": "I like the organization."
  },
  {
    "word": "origin",
    "phonetic": "/'oridsin/",
    "root": "origin (起源 由来 出身)",
    "meaning": "起源，由来；出身",
    "example": "This is the origin."
  },
  {
    "word": "original",
    "phonetic": "/ə'rid3onə l/",
    "root": "origin(起源由来) + -al(...的)",
    "meaning": "最初的；新颖的",
    "example": "This is very original."
  },
  {
    "word": "other",
    "phonetic": "/'Aðɔ/",
    "root": "other (另外的 其余的)",
    "meaning": "另外的；其余的",
    "example": "It is very other."
  },
  {
    "word": "otherwise",
    "phonetic": "/'Aowaiz/",
    "root": "otherwise (另外 要不然)",
    "meaning": "另外；要不然",
    "example": "He did it otherwise."
  },
  {
    "word": "ought",
    "phonetic": "/ɔ :t/",
    "root": "ought (应当 应该)",
    "meaning": "aux.应当，应该",
    "example": "We ought it."
  },
  {
    "word": "ounce",
    "phonetic": "/auns/",
    "root": "ounce (盎司 英两)",
    "meaning": "盎司，英两",
    "example": "This is the ounce."
  },
  {
    "word": "our",
    "phonetic": "/'auə/",
    "root": "our (我们的)",
    "meaning": "我们的",
    "example": "This is our classroom."
  },
  {
    "word": "ours",
    "phonetic": "/'auɔz/",
    "root": "ours (我们的)",
    "meaning": "我们的",
    "example": "The victory is ours."
  },
  {
    "word": "ourselves",
    "phonetic": "/auɔ'selvz/",
    "root": "ourselves (我们自己)",
    "meaning": "我们自己",
    "example": "This is the ourselves."
  },
  {
    "word": "out",
    "phonetic": "/aut/",
    "root": "out (出 在外 现出来)",
    "meaning": "出，在外；现出来",
    "example": "They worked out."
  },
  {
    "word": "outcome",
    "phonetic": "/'autkəm/",
    "root": "out-(向外/超过) + come(来)",
    "meaning": "结果，后果，成果",
    "example": "This is the outcome."
  },
  {
    "word": "outdoors",
    "phonetic": "/'aut'dɔ :z/",
    "root": "outdoors (在户外 在野外)",
    "meaning": "在户外，在野外",
    "example": "He ran outdoors."
  },
  {
    "word": "outer",
    "phonetic": "/'autə/",
    "root": "out(在外) + -er(人/物/工具)",
    "meaning": "外部的，外面的",
    "example": "It is outer."
  },
  {
    "word": "outlet",
    "phonetic": "/'aut-let/",
    "root": "out-(向外/超过) + let(让)",
    "meaning": "出口，出路；排遣",
    "example": "I can see the outlet."
  },
  {
    "word": "outline",
    "phonetic": "/'aut-lain/",
    "root": "out-(向外/超过) + line(线 绳索)",
    "meaning": "轮廓；略图；大纲",
    "example": "This is the outline."
  },
  {
    "word": "outlook",
    "phonetic": "/'aut-luk/",
    "root": "out-(向外/超过) + look(看)",
    "meaning": "观点，看法；展望",
    "example": "I can see the outlook."
  },
  {
    "word": "output",
    "phonetic": "/'autput/",
    "root": "out-(向外/超过) + put(放)",
    "meaning": "产量；输出量；输出",
    "example": "I can see the output."
  },
  {
    "word": "outset",
    "phonetic": "/'aut-set/",
    "root": "out-(向外/超过) + set(使开始 安置)",
    "meaning": "开始，开端",
    "example": "Look at the outset."
  },
  {
    "word": "outside",
    "phonetic": "/'aut'said/",
    "root": "out-(向外/超过) + side(边 面)",
    "meaning": "外部；外表 a.外部的",
    "example": "The cat is outside."
  },
  {
    "word": "outstanding",
    "phonetic": "/aut'stændiy/",
    "root": "outstanding (突出的 杰出的)",
    "meaning": "突出的，杰出的",
    "example": "It looks outstanding."
  },
  {
    "word": "outward",
    "phonetic": "/'autwod/",
    "root": "out-(向外/超过) + ward(保卫 看护 病房 收容所)",
    "meaning": "外面的；向外的",
    "example": "It looks outward."
  },
  {
    "word": "oven",
    "phonetic": "/'Avn/",
    "root": "oven (炉 灶 烘箱)",
    "meaning": "炉，灶；烘箱",
    "example": "Look at the oven."
  },
  {
    "word": "over",
    "phonetic": "/'ouvə/",
    "root": "over (在 …上方 超过)",
    "meaning": "在 …上方；超过",
    "example": "The plane flies over the city."
  },
  {
    "word": "overall",
    "phonetic": "/'əuvərɔ :l/",
    "root": "over-(过度/在上) + all(都 完全)",
    "meaning": "工装裤 a.全面的",
    "example": "I can see the overall."
  },
  {
    "word": "overcoat",
    "phonetic": "/'ouvokəut/",
    "root": "over-(过度/在上) + coat(外套)",
    "meaning": "外衣，大衣",
    "example": "I like the overcoat."
  },
  {
    "word": "overcome",
    "phonetic": "/ɔuvə'kAm/",
    "root": "over-(过度/在上) + come(来)",
    "meaning": "战胜，克服",
    "example": "I overcome it."
  },
  {
    "word": "overhead",
    "phonetic": "/'ouvɔ'hed,'ouvohed/",
    "root": "over-(过度/在上) + head(头 头部)",
    "meaning": "在头顶上的；架空的 overlook/ouvə'luk/ vt.眺望；看漏；放任",
    "example": "It is very overhead."
  },
  {
    "word": "overnight",
    "phonetic": "/'ouvənait/",
    "root": "over-(过度/在上) + night(夜夜间)",
    "meaning": "一夜；突然",
    "example": "He did it overnight."
  },
  {
    "word": "overseas",
    "phonetic": "/'ouve'si:z/",
    "root": "overseas (海外 a.在海外的)",
    "meaning": "海外 a.在海外的",
    "example": "He did it overseas."
  },
  {
    "word": "overtake",
    "phonetic": "/ouvə'teik/",
    "root": "over-(过度/在上) + take(拍（照）带)",
    "meaning": "追上，赶上；压倒",
    "example": "Please overtake it."
  },
  {
    "word": "owe",
    "phonetic": "/ɔu/",
    "root": "owe (欠 应把 …归功于)",
    "meaning": "欠；应把 …归功于",
    "example": "We owe it."
  },
  {
    "word": "owl",
    "phonetic": "/aul/",
    "root": "owl (猫头鹰 枭)",
    "meaning": "猫头鹰，枭",
    "example": "Look at the owl."
  },
  {
    "word": "own",
    "phonetic": "/ɔun/",
    "root": "own (自己的 vt.有 拥有)",
    "meaning": "自己的 vt.有，拥有",
    "example": "It looks own."
  },
  {
    "word": "owner",
    "phonetic": "/'əunə/",
    "root": "own(自己的) + -er(人/物/工具)",
    "meaning": "物主，所有人",
    "example": "I like the owner."
  },
  {
    "word": "ownership",
    "phonetic": "/'ɔunəfip/",
    "root": "owner(拥有者所有者) + -ship(身份/关系/状态)",
    "meaning": "所有(权),所有制",
    "example": "I like the ownership."
  },
  {
    "word": "ox",
    "phonetic": "/ɔks/",
    "root": "ox (牛 公牛 阉牛)",
    "meaning": "牛；公牛，阉牛",
    "example": "I can see the ox."
  },
  {
    "word": "oxygen",
    "phonetic": "/'ɔksid3ɔn/",
    "root": "oxygen (氧气)",
    "meaning": "氧气",
    "example": "Look at the oxygen."
  },
  {
    "word": "pace",
    "phonetic": "/peis/",
    "root": "pace (步 步速 vi.踱步)",
    "meaning": "步，步速 vi.踱步",
    "example": "I like the pace."
  },
  {
    "word": "pacific",
    "phonetic": "/pə'sifik/",
    "root": "pacific (和平的 n.太平洋)",
    "meaning": "和平的 n.太平洋",
    "example": "This is very pacific."
  },
  {
    "word": "pack",
    "phonetic": "/pæk/",
    "root": "pack (捆扎 挤满 n.包)",
    "meaning": "捆扎；挤满 n.包",
    "example": "I can see the pack."
  },
  {
    "word": "package",
    "phonetic": "/'pekid3/",
    "root": "pack(打包 打行李) + -age(名词（行为/状态）)",
    "meaning": "包裹，包，捆",
    "example": "This is the package."
  },
  {
    "word": "packet",
    "phonetic": "/'pækit/",
    "root": "packet (小包(裹) 小捆)",
    "meaning": "小包(裹),小捆",
    "example": "Look at the packet."
  },
  {
    "word": "pad",
    "phonetic": "/pæd/",
    "root": "pad (垫 本子 vt.填塞)",
    "meaning": "垫；本子 vt.填塞",
    "example": "I like the pad."
  },
  {
    "word": "page",
    "phonetic": "/peids/",
    "root": "page (页)",
    "meaning": "页",
    "example": "I like the page."
  },
  {
    "word": "pain",
    "phonetic": "/pein/",
    "root": "pain (痛 疼痛 辛苦)",
    "meaning": "痛，疼痛；辛苦",
    "example": "This is the pain."
  },
  {
    "word": "painful",
    "phonetic": "/'peinful/",
    "root": "pain(疼痛 疼) + -ful(充满...的)",
    "meaning": "使痛的；费力的",
    "example": "It is painful."
  },
  {
    "word": "paint",
    "phonetic": "/peint/",
    "root": "paint (画 油漆 vi.绘画)",
    "meaning": "画；油漆 vi.绘画",
    "example": "This is the paint."
  },
  {
    "word": "painter",
    "phonetic": "/'peintə/",
    "root": "paint(画画) + -er(人/物/工具)",
    "meaning": "漆工，画家，绘画者",
    "example": "I like the painter."
  },
  {
    "word": "painting",
    "phonetic": "/'peintiŋ/",
    "root": "painting (油画 绘画 着色)",
    "meaning": "油画；绘画；着色",
    "example": "Look at the painting."
  },
  {
    "word": "pair",
    "phonetic": "/pea/",
    "root": "pair (一对 vi.成对 配对)",
    "meaning": "一对 vi.成对，配对",
    "example": "This is the pair."
  },
  {
    "word": "palace",
    "phonetic": "/'pelis/",
    "root": "palace (宫 宫殿)",
    "meaning": "宫，宫殿",
    "example": "Look at the palace."
  },
  {
    "word": "pale",
    "phonetic": "/peil/",
    "root": "pale (苍白的 浅的)",
    "meaning": "苍白的；浅的",
    "example": "It looks pale."
  },
  {
    "word": "palm",
    "phonetic": "/pa:m/",
    "root": "palm (手掌 手心 掌状物)",
    "meaning": "手掌，手心；掌状物",
    "example": "This is the palm."
  },
  {
    "word": "pan",
    "phonetic": "/pæn/",
    "root": "pan (平底锅 盘子)",
    "meaning": "平底锅，盘子",
    "example": "I can see the pan."
  },
  {
    "word": "panel",
    "phonetic": "/'penl/",
    "root": "panel (专门小组 面 板)",
    "meaning": "专门小组；面，板",
    "example": "Look at the panel."
  },
  {
    "word": "paper",
    "phonetic": "/'peipə/",
    "root": "paper (纸 官方文件 文章)",
    "meaning": "纸；官方文件；文章",
    "example": "Look at the paper."
  },
  {
    "word": "parade",
    "phonetic": "/pə'reid/",
    "root": "parade (游行 检阅 vi.游行)",
    "meaning": "游行；检阅 vi.游行",
    "example": "I can see the parade."
  },
  {
    "word": "paragraph",
    "phonetic": "/'pærɔgra:f/",
    "root": "paragraph ((文章的)段 节)",
    "meaning": "(文章的)段，节",
    "example": "This is the paragraph."
  },
  {
    "word": "parallel",
    "phonetic": "/'pærə lel/",
    "root": "parallel (平行的 相同的)",
    "meaning": "平行的；相同的",
    "example": "It is parallel."
  },
  {
    "word": "parcel",
    "phonetic": "/'pa:sl/",
    "root": "parcel (包裹 小包 邮包)",
    "meaning": "包裹，小包，邮包",
    "example": "I can see the parcel."
  },
  {
    "word": "pardon",
    "phonetic": "/'pa:dn/",
    "root": "pardon (原谅 赦免 vt.原谅)",
    "meaning": "原谅；赦免 vt.原谅",
    "example": "This is the pardon."
  },
  {
    "word": "parent",
    "phonetic": "/'peɔrənt/",
    "root": "parent (父亲 母亲 双亲)",
    "meaning": "父亲，母亲，双亲",
    "example": "This is the parent."
  },
  {
    "word": "park",
    "phonetic": "/pa:k/",
    "root": "park (公园 停车场)",
    "meaning": "公园；停车场",
    "example": "This is the park."
  },
  {
    "word": "parliament",
    "phonetic": "/'pa:lɔmɔnt/",
    "root": "parliament (议会 国会)",
    "meaning": "议会，国会",
    "example": "I can see the parliament."
  },
  {
    "word": "part",
    "phonetic": "/pa:t/",
    "root": "part (一部分 零件 本份)",
    "meaning": "一部分；零件；本份",
    "example": "I like the part."
  },
  {
    "word": "partial",
    "phonetic": "/'pa:ʃfə l/",
    "root": "part(部分) + -ial(...的)",
    "meaning": "部分的；不公平的",
    "example": "This is very partial."
  },
  {
    "word": "participate",
    "phonetic": "/pa:'tisipeit/",
    "root": "词根 part(部分)",
    "meaning": "参与，参加；分享",
    "example": "You can participate it."
  },
  {
    "word": "particle",
    "phonetic": "/'pa:tikl/",
    "root": "词根 part(部分)",
    "meaning": "粒子，微粒",
    "example": "This is the particle."
  },
  {
    "word": "particular",
    "phonetic": "/pə'tikjulə/",
    "root": "词根 part(部分)",
    "meaning": "特殊的；特定的",
    "example": "This is very particular."
  },
  {
    "word": "particularly",
    "phonetic": "/pə'tikjulə li/",
    "root": "particular(特殊的个别的) + -ly(副词（...地）)",
    "meaning": "特别，尤其，格外",
    "example": "They worked particularly."
  },
  {
    "word": "partly",
    "phonetic": "/'pa:tli/",
    "root": "part(部分) + -ly(副词（...地）)",
    "meaning": "部分地，不完全地",
    "example": "He did it partly."
  },
  {
    "word": "partner",
    "phonetic": "/'pa:tnə/",
    "root": "词根 part(部分)",
    "meaning": "伙伴；搭挡；配偶",
    "example": "Look at the partner."
  },
  {
    "word": "party",
    "phonetic": "/'pa:ti/",
    "root": "party (党 党派 聚会)",
    "meaning": "党，党派；聚会",
    "example": "This is the party."
  },
  {
    "word": "pass",
    "phonetic": "/pa:s/",
    "root": "pass (经过 通过 度过)",
    "meaning": "经过；通过；度过",
    "example": "We pass it."
  },
  {
    "word": "passage",
    "phonetic": "/'pæsid3/",
    "root": "pass(传递) + -age(名词（行为/状态）)",
    "meaning": "通过；通路，通道",
    "example": "This is the passage."
  },
  {
    "word": "passenger",
    "phonetic": "/'pæsind3ə/",
    "root": "词根 pass(通过)",
    "meaning": "乘客，旅客，过路人",
    "example": "This is the passenger."
  },
  {
    "word": "passion",
    "phonetic": "/'pæʃən/",
    "root": "词根 pass(通过)",
    "meaning": "激情，热情；爱好",
    "example": "I like the passion."
  },
  {
    "word": "passive",
    "phonetic": "/'pæesiv/",
    "root": "pass(传递) + -ive(有...性质的)",
    "meaning": "被动的；消极的",
    "example": "It is passive."
  },
  {
    "word": "passport",
    "phonetic": "/'pa:spɔ :t/",
    "root": "词根 pass(通过)",
    "meaning": "护照",
    "example": "This is the passport."
  },
  {
    "word": "past",
    "phonetic": "/past/",
    "root": "past (过去的 n.过去)",
    "meaning": "过去的 n.过去",
    "example": "He walked past me."
  },
  {
    "word": "paste",
    "phonetic": "/peist/",
    "root": "paste (糊 酱 浆湖)",
    "meaning": "糊，酱；浆湖",
    "example": "I like the paste."
  },
  {
    "word": "pat",
    "phonetic": "/pæt/",
    "root": "pat (&vt.&n.轻拍)",
    "meaning": "&vt.&n.轻拍",
    "example": "I like the pat."
  },
  {
    "word": "patch",
    "phonetic": "/pætʃ/",
    "root": "patch (补钉 碎片 vt.补缀)",
    "meaning": "补钉；碎片 vt.补缀",
    "example": "Look at the patch."
  },
  {
    "word": "path",
    "phonetic": "/pa:θ/",
    "root": "path (路 小道 道路)",
    "meaning": "路，小道；道路",
    "example": "I can see the path."
  },
  {
    "word": "patience",
    "phonetic": "/'peiʃɔns/",
    "root": "patience (忍耐 容忍 耐心)",
    "meaning": "忍耐，容忍，耐心",
    "example": "I can see the patience."
  },
  {
    "word": "patient",
    "phonetic": "/'peifənt/",
    "root": "patient (忍耐的 n.病人)",
    "meaning": "忍耐的 n.病人",
    "example": "I can see the patient."
  },
  {
    "word": "pattern",
    "phonetic": "/'pætən/",
    "root": "pattern (型 式样 模 模型)",
    "meaning": "型，式样，模，模型",
    "example": "Look at the pattern."
  },
  {
    "word": "pause",
    "phonetic": "/pɔ :z/",
    "root": "pause (&vi.中止 暂停)",
    "meaning": "&vi.中止，暂停",
    "example": "This is the pause."
  },
  {
    "word": "paw",
    "phonetic": "/pɔ :/",
    "root": "paw (脚爪 爪子)",
    "meaning": "脚爪，爪子",
    "example": "This is the paw."
  },
  {
    "word": "pay",
    "phonetic": "/pei/",
    "root": "pay (支付 付给 给予)",
    "meaning": "支付；付给；给予",
    "example": "I pay it."
  },
  {
    "word": "payment",
    "phonetic": "/'peimɔnt/",
    "root": "pay(支付 付给 给予) + -ment(名词（行为/结果）)",
    "meaning": "支付，支付的款项",
    "example": "This is the payment."
  },
  {
    "word": "pea",
    "phonetic": "/pi:/",
    "root": "pea (豌豆 豌豆属植物)",
    "meaning": "豌豆；豌豆属植物",
    "example": "Look at the pea."
  },
  {
    "word": "peace",
    "phonetic": "/pi:s/",
    "root": "peace (和平 和睦 平静)",
    "meaning": "和平；和睦；平静",
    "example": "This is the peace."
  },
  {
    "word": "peaceful",
    "phonetic": "/'pi:sful/",
    "root": "peace(和平) + -ful(充满...的)",
    "meaning": "和平的；安静的",
    "example": "It is peaceful."
  },
  {
    "word": "peach",
    "phonetic": "/pi:tf/",
    "root": "peach (桃子 桃树)",
    "meaning": "桃子，桃树",
    "example": "I can see the peach."
  },
  {
    "word": "peak",
    "phonetic": "/pi:k/",
    "root": "peak (山顶 巅 a.最高的)",
    "meaning": "山顶，巅 a.最高的",
    "example": "I like the peak."
  },
  {
    "word": "pear",
    "phonetic": "/pea/",
    "root": "pear (梨子 梨树)",
    "meaning": "梨子，梨树",
    "example": "This is the pear."
  },
  {
    "word": "peasant",
    "phonetic": "/'pezɔnt/",
    "root": "peasant (农民)",
    "meaning": "农民",
    "example": "Look at the peasant."
  },
  {
    "word": "peculiar",
    "phonetic": "/pi'kju:ljə/",
    "root": "peculiar (特有的 特别的)",
    "meaning": "特有的；特别的",
    "example": "This is very peculiar."
  },
  {
    "word": "pen",
    "phonetic": "/pen/",
    "root": "pen (钢笔 自来水笔)",
    "meaning": "钢笔，自来水笔",
    "example": "I can see the pen."
  },
  {
    "word": "pencil",
    "phonetic": "/'pensl/",
    "root": "pen(笔) + -cil(小)",
    "meaning": "铅笔",
    "example": "She writes with a pencil."
  },
  {
    "word": "penetrate",
    "phonetic": "/'penitreit/",
    "root": "penetrate (穿过 vi.穿入)",
    "meaning": "穿过 vi.穿入",
    "example": "I penetrate it."
  },
  {
    "word": "penny",
    "phonetic": "/'peni/",
    "root": "penny ((英)便士 (美)分)",
    "meaning": "(英)便士；(美)分",
    "example": "Look at the penny."
  },
  {
    "word": "people",
    "phonetic": "/'pi:pl/",
    "root": "people (人民 民族 人)",
    "meaning": "人民，民族；人",
    "example": "I like the people."
  },
  {
    "word": "per",
    "phonetic": "/pɔ :/",
    "root": "per (每)",
    "meaning": "每",
    "example": "It costs ten yuan per kilo."
  },
  {
    "word": "perceive",
    "phonetic": "/po'si:v/",
    "root": "perceive (察觉 发觉 理解)",
    "meaning": "察觉，发觉；理解",
    "example": "We perceive it."
  },
  {
    "word": "percent",
    "phonetic": "/pə'sent/",
    "root": "percent (百分之.)",
    "meaning": "百分之.",
    "example": "I can see the percent."
  },
  {
    "word": "percentage",
    "phonetic": "/pə'sentid5/",
    "root": "percent(百分之……) + -age(名词（行为/状态）)",
    "meaning": "百分比，百分率",
    "example": "This is the percentage."
  },
  {
    "word": "perfect",
    "phonetic": "/'po:fikt,'pə :fekt/",
    "root": "perfect (完美的 完全的)",
    "meaning": "完美的；完全的",
    "example": "This is very perfect."
  },
  {
    "word": "perform",
    "phonetic": "/pə'fo:m/",
    "root": "perform (履行 执行 演出)",
    "meaning": "履行，执行；演出",
    "example": "We perform it."
  },
  {
    "word": "performance",
    "phonetic": "/po'fɔ :mɔns/",
    "root": "perform(表演履行行动) + -ance(名词（性质/状态）)",
    "meaning": "履行；演出；行为",
    "example": "Look at the performance."
  },
  {
    "word": "perhaps",
    "phonetic": "/pɔ'hæps/",
    "root": "perhaps (也许 可能 多半)",
    "meaning": "也许，可能，多半",
    "example": "She spoke perhaps."
  },
  {
    "word": "period",
    "phonetic": "/'pioriod/",
    "root": "period (时期 学时 句号)",
    "meaning": "时期；学时；句号",
    "example": "I can see the period."
  },
  {
    "word": "permanent",
    "phonetic": "/'pə :monənt/",
    "root": "permanent (永久的 持久的)",
    "meaning": "永久的，持久的",
    "example": "It looks permanent."
  },
  {
    "word": "permission",
    "phonetic": "/pə (:)'miʃɔn/",
    "root": "permission (允许 许可 同意)",
    "meaning": "允许，许可，同意",
    "example": "I like the permission."
  },
  {
    "word": "permit",
    "phonetic": "/pɔ :'mit,'pə :mit/",
    "root": "permit (允许 n.执照)",
    "meaning": "允许 n.执照",
    "example": "Please permit it."
  },
  {
    "word": "persist",
    "phonetic": "/pɔ :'sist/",
    "root": "persist (坚持 固执 持续)",
    "meaning": "坚持，固执；持续",
    "example": "I persist it."
  },
  {
    "word": "person",
    "phonetic": "/'po:sn/",
    "root": "person (人 人身 本人)",
    "meaning": "人；人身；本人",
    "example": "I can see the person."
  },
  {
    "word": "personal",
    "phonetic": "/'pə :sənl/",
    "root": "person(人) + -al(...的)",
    "meaning": "个人的；本人的",
    "example": "It is very personal."
  },
  {
    "word": "personnel",
    "phonetic": "/pə :sɔ'nel/",
    "root": "personnel (全体人员 全体职员)",
    "meaning": "全体人员，全体职员",
    "example": "Look at the personnel."
  },
  {
    "word": "perspective",
    "phonetic": "/pɔ :'spektiv/",
    "root": "perspective (透视 远景 观点)",
    "meaning": "透视；远景；观点",
    "example": "Look at the perspective."
  },
  {
    "word": "persuade",
    "phonetic": "/pə :'sweid/",
    "root": "persuade (说服 vi.被说服)",
    "meaning": "说服 vi.被说服",
    "example": "Please persuade it."
  },
  {
    "word": "pessimistic",
    "phonetic": "/pesi'mistik/",
    "root": "pessimistic (悲观的 厌世的)",
    "meaning": "悲观的；厌世的",
    "example": "It is pessimistic."
  },
  {
    "word": "pet",
    "phonetic": "/pet/",
    "root": "pet (爱畜 宠儿 a.宠爱的)",
    "meaning": "爱畜；宠儿 a.宠爱的",
    "example": "I like the pet."
  },
  {
    "word": "petrol",
    "phonetic": "/'petrə l/",
    "root": "petrol ((英)汽油)",
    "meaning": "(英)汽油",
    "example": "Look at the petrol."
  },
  {
    "word": "petroleum",
    "phonetic": "/pi'trəuljɔm/",
    "root": "petroleum (石油)",
    "meaning": "石油",
    "example": "I can see the petroleum."
  },
  {
    "word": "phase",
    "phonetic": "/feiz/",
    "root": "phase (阶段 方面 相位)",
    "meaning": "阶段；方面；相位",
    "example": "I like the phase."
  },
  {
    "word": "phenomenon",
    "phonetic": "/fi'nɔminən/",
    "root": "phenomenon (现象)",
    "meaning": "现象",
    "example": "I like the phenomenon."
  },
  {
    "word": "philosopher",
    "phonetic": "/fi'lɔsɔfɔ/",
    "root": "词根 phil(爱)",
    "meaning": "哲学家",
    "example": "I can see the philosopher."
  },
  {
    "word": "philosophy",
    "phonetic": "/fi'lɔsəfi/",
    "root": "词根 phil(爱)",
    "meaning": "哲学；哲理；人生观",
    "example": "I can see the philosophy."
  },
  {
    "word": "phone",
    "phonetic": "/fəun/",
    "root": "phone (电话 电话机 耳机)",
    "meaning": "电话，电话机；耳机",
    "example": "This is the phone."
  },
  {
    "word": "photo",
    "phonetic": "/'fəutəu/",
    "root": "photo (照片 相片)",
    "meaning": "照片，相片",
    "example": "This is the photo."
  },
  {
    "word": "photograph",
    "phonetic": "/'fəutəgra:f/",
    "root": "photograph (照片 相片)",
    "meaning": "照片，相片",
    "example": "Look at the photograph."
  },
  {
    "word": "phrase",
    "phonetic": "/freiz/",
    "root": "phrase (短语 习惯用语)",
    "meaning": "短语；习惯用语",
    "example": "I can see the phrase."
  },
  {
    "word": "physical",
    "phonetic": "/'fizikə l/",
    "root": "physical (物质的 物理的)",
    "meaning": "物质的；物理的",
    "example": "It is physical."
  },
  {
    "word": "physician",
    "phonetic": "/fi'ziʃɔn/",
    "root": "physician (医生 内科医生)",
    "meaning": "医生，内科医生",
    "example": "This is the physician."
  },
  {
    "word": "physicist",
    "phonetic": "/'fizisist/",
    "root": "physicist (物理学家)",
    "meaning": "物理学家",
    "example": "This is the physicist."
  },
  {
    "word": "physics",
    "phonetic": "/'fiziks/",
    "root": "physics (物理学)",
    "meaning": "物理学",
    "example": "I like the physics."
  },
  {
    "word": "piano",
    "phonetic": "/pi'ænou/",
    "root": "piano (钢琴)",
    "meaning": "钢琴",
    "example": "I can see the piano."
  },
  {
    "word": "pick",
    "phonetic": "/pik/",
    "root": "pick (镐 鹤嘴锄)",
    "meaning": "镐，鹤嘴锄",
    "example": "We pick it."
  },
  {
    "word": "picnic",
    "phonetic": "/'piknik/",
    "root": "picnic (郊游 野餐 vi.野餐)",
    "meaning": "郊游，野餐 vi.野餐",
    "example": "This is the picnic."
  },
  {
    "word": "picture",
    "phonetic": "/'piktʃə/",
    "root": "picture (画 图片 vt.画)",
    "meaning": "画，图片 vt.画",
    "example": "This is the picture."
  },
  {
    "word": "pie",
    "phonetic": "/pai/",
    "root": "pie ((西点)馅饼)",
    "meaning": "(西点)馅饼",
    "example": "Look at the pie."
  },
  {
    "word": "piece",
    "phonetic": "/pi:s/",
    "root": "piece (碎片 块 vt.拼合)",
    "meaning": "碎片，块 vt.拼合",
    "example": "This is the piece."
  },
  {
    "word": "pierce",
    "phonetic": "/piɔs/",
    "root": "pierce (刺穿 vi.穿入)",
    "meaning": "刺穿 vi.穿入",
    "example": "I pierce it."
  },
  {
    "word": "pig",
    "phonetic": "/pig/",
    "root": "pig (猪 小猪 野猪)",
    "meaning": "猪，小猪，野猪",
    "example": "This is the pig."
  },
  {
    "word": "pigeon",
    "phonetic": "/pidsin/",
    "root": "pigeon (鸽子)",
    "meaning": "鸽子",
    "example": "This is the pigeon."
  },
  {
    "word": "pile",
    "phonetic": "/pail/",
    "root": "pile (堆 vt.堆叠 累积)",
    "meaning": "堆 vt.堆叠，累积",
    "example": "This is the pile."
  },
  {
    "word": "pill",
    "phonetic": "/pil/",
    "root": "pill (药丸 丸剂)",
    "meaning": "药丸，丸剂",
    "example": "I can see the pill."
  },
  {
    "word": "pillar",
    "phonetic": "/'pilə/",
    "root": "pillar (柱 柱子 栋梁)",
    "meaning": "柱，柱子；栋梁",
    "example": "This is the pillar."
  },
  {
    "word": "pillow",
    "phonetic": "/'pilou/",
    "root": "pillow (枕头)",
    "meaning": "枕头",
    "example": "I can see the pillow."
  },
  {
    "word": "pilot",
    "phonetic": "/'pailət/",
    "root": "pilot (领航员 飞行员)",
    "meaning": "领航员；飞行员",
    "example": "Look at the pilot."
  },
  {
    "word": "pin",
    "phonetic": "/pin/",
    "root": "pin (针 饰针 n.别住)",
    "meaning": "针，饰针 n.别住",
    "example": "I can see the pin."
  },
  {
    "word": "pinch",
    "phonetic": "/pintʃ/",
    "root": "pinch (捏 拧 掐掉)",
    "meaning": "捏，拧，掐掉",
    "example": "You can pinch it."
  },
  {
    "word": "pine",
    "phonetic": "/pain/",
    "root": "pine (松树 松木)",
    "meaning": "松树，松木",
    "example": "Look at the pine."
  },
  {
    "word": "pink",
    "phonetic": "/piŋk/",
    "root": "pink (粉红色 a.粉红色的)",
    "meaning": "粉红色 a.粉红色的",
    "example": "It looks pink."
  },
  {
    "word": "pint",
    "phonetic": "/paint/",
    "root": "pint (品脱)",
    "meaning": "品脱",
    "example": "I like the pint."
  },
  {
    "word": "pioneer",
    "phonetic": "/paiɔ'niə/",
    "root": "pioneer (拓荒者 先驱者)",
    "meaning": "拓荒者；先驱者",
    "example": "This is the pioneer."
  },
  {
    "word": "pipe",
    "phonetic": "/paip/",
    "root": "pipe (管子 导管 烟斗)",
    "meaning": "管子，导管；烟斗",
    "example": "This is the pipe."
  },
  {
    "word": "pit",
    "phonetic": "/pit/",
    "root": "pit (坑 地坑 煤矿)",
    "meaning": "坑，地坑；煤矿",
    "example": "I like the pit."
  },
  {
    "word": "pitch",
    "phonetic": "/pitʃ/",
    "root": "pitch (沥青)",
    "meaning": "沥青",
    "example": "Look at the pitch."
  },
  {
    "word": "pity",
    "phonetic": "/'piti/",
    "root": "pity (怜悯 遗憾 vt.同情)",
    "meaning": "怜悯；遗憾 vt.同情",
    "example": "This is the pity."
  },
  {
    "word": "place",
    "phonetic": "/pleis/",
    "root": "place (地方 地点 住所)",
    "meaning": "地方，地点；住所",
    "example": "I like the place."
  },
  {
    "word": "plain",
    "phonetic": "/plein/",
    "root": "plain (平原 a.清楚的)",
    "meaning": "平原 a.清楚的",
    "example": "It looks plain."
  },
  {
    "word": "plan",
    "phonetic": "/plæn/",
    "root": "plan (&vt.计划 打算)",
    "meaning": "&vt.计划，打算",
    "example": "I can see the plan."
  },
  {
    "word": "plane",
    "phonetic": "/plein/",
    "root": "plane (平面 飞机)",
    "meaning": "平面；飞机",
    "example": "Look at the plane."
  },
  {
    "word": "planet",
    "phonetic": "/'plænit/",
    "root": "planet (行星)",
    "meaning": "行星",
    "example": "Look at the planet."
  },
  {
    "word": "plant",
    "phonetic": "/pla:nt/",
    "root": "plant (植物 工厂 vt.栽种)",
    "meaning": "植物；工厂 vt.栽种",
    "example": "Please plant it."
  },
  {
    "word": "plantation",
    "phonetic": "/plæn'teiʃɔn/",
    "root": "plant(植物) + -ation(名词后缀（行为/状态）)",
    "meaning": "种植园；栽植",
    "example": "This is the plantation."
  },
  {
    "word": "plastic",
    "phonetic": "/'plæstik/",
    "root": "plastic (可塑的 n.塑料)",
    "meaning": "可塑的 n.塑料",
    "example": "It is very plastic."
  },
  {
    "word": "plate",
    "phonetic": "/pleit/",
    "root": "plate (板 片 盘 vt.电镀)",
    "meaning": "板，片，盘 vt.电镀",
    "example": "This is the plate."
  },
  {
    "word": "platform",
    "phonetic": "/'plætfɔ :m/",
    "root": "platform (平台 站台 讲台)",
    "meaning": "平台；站台；讲台",
    "example": "I like the platform."
  },
  {
    "word": "play",
    "phonetic": "/plei/",
    "root": "play (玩 游戏 演奏)",
    "meaning": "玩，游戏；演奏",
    "example": "We play football."
  },
  {
    "word": "player",
    "phonetic": "/'pleiə/",
    "root": "play(玩) + -er(人/物/工具)",
    "meaning": "游戏的人；比赛者",
    "example": "I can see the player."
  },
  {
    "word": "playground",
    "phonetic": "/'pleigraund/",
    "root": "playground (操场 运动场)",
    "meaning": "操场，运动场",
    "example": "I like the playground."
  },
  {
    "word": "pleasant",
    "phonetic": "/'pleznt/",
    "root": "pleasant (令人愉快的 舒适的)",
    "meaning": "令人愉快的，舒适的",
    "example": "It is very pleasant."
  },
  {
    "word": "please",
    "phonetic": "/pli:z/",
    "root": "please (使高兴 请 vi.满意)",
    "meaning": "使高兴，请 vi.满意",
    "example": "Please sit down."
  },
  {
    "word": "pleasure",
    "phonetic": "/'ple3ə/",
    "root": "pleasure (愉快 快乐 乐事)",
    "meaning": "愉快，快乐；乐事",
    "example": "I can see the pleasure."
  },
  {
    "word": "plentiful",
    "phonetic": "/'plentiful/",
    "root": "plentiful (丰富的 富裕的)",
    "meaning": "丰富的，富裕的",
    "example": "It is plentiful."
  },
  {
    "word": "plenty",
    "phonetic": "/'plenti/",
    "root": "plenty (丰富 充足 大量)",
    "meaning": "丰富，充足，大量",
    "example": "This is the plenty."
  },
  {
    "word": "plot",
    "phonetic": "/plɔt/",
    "root": "plot (小块土地 vt.密谋)",
    "meaning": "小块土地 vt.密谋",
    "example": "We plot it."
  },
  {
    "word": "plough",
    "phonetic": "/plau/",
    "root": "plough (犁 vt.&vi.犁 耕)",
    "meaning": "犁 vt.&vi.犁，耕",
    "example": "I like the plough."
  },
  {
    "word": "plug",
    "phonetic": "/plAg/",
    "root": "plug (塞子 插头 vt.塞)",
    "meaning": "塞子；插头 vt.塞",
    "example": "This is the plug."
  },
  {
    "word": "plunge",
    "phonetic": "/plAnd3/",
    "root": "plunge (使投入 使陷入)",
    "meaning": "使投入；使陷入",
    "example": "Please plunge it."
  },
  {
    "word": "plural",
    "phonetic": "/'pluɔrə l/",
    "root": "plural (复数的 n.复数)",
    "meaning": "复数的 n.复数",
    "example": "It is very plural."
  },
  {
    "word": "plus",
    "phonetic": "/plAs/",
    "root": "plus (加 加上 a.正的)",
    "meaning": "加，加上 a.正的",
    "example": "Two plus two is four."
  },
  {
    "word": "pocket",
    "phonetic": "/'pɔkit/",
    "root": "pocket (衣袋 n.袖珍的)",
    "meaning": "衣袋 n.袖珍的",
    "example": "This is the pocket."
  },
  {
    "word": "poem",
    "phonetic": "/'pouim/",
    "root": "poem (诗 韵文 诗体文)",
    "meaning": "诗，韵文，诗体文",
    "example": "I like the poem."
  },
  {
    "word": "poet",
    "phonetic": "/pəuit/",
    "root": "poet (诗人)",
    "meaning": "诗人",
    "example": "This is the poet."
  },
  {
    "word": "poetry",
    "phonetic": "/'pouitri/",
    "root": "poetry (诗 诗歌 诗作)",
    "meaning": "诗，诗歌，诗作",
    "example": "I can see the poetry."
  },
  {
    "word": "pole",
    "phonetic": "/pəul/",
    "root": "pole (杆 柱)",
    "meaning": "杆，柱",
    "example": "Look at the pole."
  },
  {
    "word": "police",
    "phonetic": "/pə'li:s/",
    "root": "police (警察 警察当局)",
    "meaning": "警察；警察当局",
    "example": "This is the police."
  },
  {
    "word": "policeman",
    "phonetic": "/pɔ'li:smən/",
    "root": "policeman (警察)",
    "meaning": "警察",
    "example": "Look at the policeman."
  },
  {
    "word": "policy",
    "phonetic": "/'pɔ lisi/",
    "root": "policy (政策 方针)",
    "meaning": "政策，方针",
    "example": "This is the policy."
  },
  {
    "word": "polish",
    "phonetic": "/'pɔ liʃ/",
    "root": "polish (磨光 使优美)",
    "meaning": "磨光；使优美",
    "example": "We polish it."
  },
  {
    "word": "polite",
    "phonetic": "/pə'lait/",
    "root": "polite (有礼貌的 有教养的)",
    "meaning": "有礼貌的；有教养的",
    "example": "This is very polite."
  },
  {
    "word": "political",
    "phonetic": "/pə'litikə l/",
    "root": "political (政治的 政治上的)",
    "meaning": "政治的，政治上的",
    "example": "This is very political."
  },
  {
    "word": "politician",
    "phonetic": "/pɔ li'tifən/",
    "root": "politician (政治家 政客)",
    "meaning": "政治家；政客",
    "example": "Look at the politician."
  },
  {
    "word": "politics",
    "phonetic": "/'pɔ litiks/",
    "root": "politics (政治 政治学 政纲)",
    "meaning": "政治，政治学；政纲",
    "example": "I can see the politics."
  },
  {
    "word": "pollute",
    "phonetic": "/pɔ'lju:t/",
    "root": "pollute (弄脏 污染 沾污)",
    "meaning": "弄脏，污染，沾污",
    "example": "Please pollute it."
  },
  {
    "word": "pollution",
    "phonetic": "/pə'lu:ʃən/",
    "root": "pollution (污染)",
    "meaning": "污染",
    "example": "This is the pollution."
  },
  {
    "word": "pond",
    "phonetic": "/pɔnd/",
    "root": "pond (池塘)",
    "meaning": "池塘",
    "example": "I can see the pond."
  },
  {
    "word": "pool",
    "phonetic": "/pu:l/",
    "root": "pool (水塘 游泳池 水池)",
    "meaning": "水塘，游泳池，水池",
    "example": "Look at the pool."
  },
  {
    "word": "poor",
    "phonetic": "/puə/",
    "root": "poor (贫穷的 贫乏的)",
    "meaning": "贫穷的；贫乏的",
    "example": "It looks poor."
  },
  {
    "word": "pop",
    "phonetic": "/pop/",
    "root": "pop (流行音乐 流行歌曲)",
    "meaning": "流行音乐，流行歌曲",
    "example": "I can see the pop."
  },
  {
    "word": "popular",
    "phonetic": "/'popjulə/",
    "root": "词根 popul(人民)",
    "meaning": "民众的；流行的",
    "example": "This is very popular."
  },
  {
    "word": "population",
    "phonetic": "/popju'leiʃɔn/",
    "root": "词根 popul(人民)",
    "meaning": "人口；全体居民",
    "example": "I can see the population."
  },
  {
    "word": "pork",
    "phonetic": "/pɔ :k/",
    "root": "pork (猪肉)",
    "meaning": "猪肉",
    "example": "My mother cooks pork."
  },
  {
    "word": "port",
    "phonetic": "/pɔ :t/",
    "root": "port (港 港口)",
    "meaning": "港，港口",
    "example": "I can see the port."
  },
  {
    "word": "portable",
    "phonetic": "/'pɔ :təbl/",
    "root": "port(港口码头) + -able(可...的)",
    "meaning": "轻便的；手提的",
    "example": "It is portable."
  },
  {
    "word": "porter",
    "phonetic": "/'pɔ :tə/",
    "root": "port(港口码头) + -er(人/物/工具)",
    "meaning": "搬运工人",
    "example": "This is the porter."
  },
  {
    "word": "portion",
    "phonetic": "/'pɔ :ʃən/",
    "root": "词根 port(搬运)",
    "meaning": "一部分； 一分",
    "example": "I like the portion."
  },
  {
    "word": "portrait",
    "phonetic": "/'pɔ :trit/",
    "root": "词根 port(搬运)",
    "meaning": "消像，画像",
    "example": "I like the portrait."
  },
  {
    "word": "position",
    "phonetic": "/pə'ziʃən/",
    "root": "词根 pos(放)",
    "meaning": "位置；职位；姿势",
    "example": "I can see the position."
  },
  {
    "word": "positive",
    "phonetic": "/'pɔzɔtiv/",
    "root": "词根 pos(放)",
    "meaning": "确定的；积极的",
    "example": "This is very positive."
  },
  {
    "word": "possess",
    "phonetic": "/'pɔ'zes/",
    "root": "词根 pos(放)",
    "meaning": "占用，拥有(财产)",
    "example": "You can possess it."
  },
  {
    "word": "possession",
    "phonetic": "/pə'zeʃən/",
    "root": "词根 pos(放)",
    "meaning": "有，所有；占有物",
    "example": "This is the possession."
  },
  {
    "word": "possibility",
    "phonetic": "/pɔsə'biliti/",
    "root": "词根 pos(放)",
    "meaning": "可能；可能的事",
    "example": "I like the possibility."
  },
  {
    "word": "possible",
    "phonetic": "/'pɔsəbl/",
    "root": "词根 pos(放)",
    "meaning": "可能的；可能存在的",
    "example": "This is very possible."
  },
  {
    "word": "possibly",
    "phonetic": "/'pɔsɔbli/",
    "root": "词根 pos(放)",
    "meaning": "可能地；也许",
    "example": "She spoke possibly."
  },
  {
    "word": "post",
    "phonetic": "/pəust/",
    "root": "post (柱 桩 杆 vt.贴出)",
    "meaning": "柱，桩，杆 vt.贴出",
    "example": "Look at the post."
  },
  {
    "word": "postage",
    "phonetic": "/'poustid3/",
    "root": "post-(后) + age(年龄)",
    "meaning": "邮费，邮资",
    "example": "I like the postage."
  },
  {
    "word": "postman",
    "phonetic": "/'pəustmən/",
    "root": "post-(后) + man(男人)",
    "meaning": "邮递员",
    "example": "This is the postman."
  },
  {
    "word": "postpone",
    "phonetic": "/pəust'poun/",
    "root": "词根 pos(放)",
    "meaning": "延迟，推迟，延缓",
    "example": "You can postpone it."
  },
  {
    "word": "pot",
    "phonetic": "/pot/",
    "root": "pot (锅 壶 罐 盆)",
    "meaning": "锅，壶，罐，盆",
    "example": "I can see the pot."
  },
  {
    "word": "potato",
    "phonetic": "/pəu'teitɔu/",
    "root": "potato (马铃薯 土豆)",
    "meaning": "马铃薯，土豆",
    "example": "I like the potato."
  },
  {
    "word": "potential",
    "phonetic": "/pə'tenʃə l/",
    "root": "potential (潜在的 n.潜力)",
    "meaning": "潜在的 n.潜力",
    "example": "It looks potential."
  },
  {
    "word": "pound",
    "phonetic": "/paund/",
    "root": "pound (磅 英磅)",
    "meaning": "磅；英磅",
    "example": "Look at the pound."
  },
  {
    "word": "poverty",
    "phonetic": "/'pɔvəti/",
    "root": "poverty (贫穷 贫困)",
    "meaning": "贫穷，贫困",
    "example": "I can see the poverty."
  },
  {
    "word": "powder",
    "phonetic": "/'paudə/",
    "root": "powder (粉末 药粉 火药)",
    "meaning": "粉末；药粉；火药",
    "example": "I can see the powder."
  },
  {
    "word": "power",
    "phonetic": "/'pauə/",
    "root": "power (能力 力 权 幂)",
    "meaning": "能力；力；权；幂",
    "example": "I can see the power."
  },
  {
    "word": "powerful",
    "phonetic": "/'pauɔful/",
    "root": "power(力动力电力) + -ful(充满...的)",
    "meaning": "强有力的；有权威的",
    "example": "It is very powerful."
  },
  {
    "word": "practical",
    "phonetic": "/'præktikə l/",
    "root": "practical (实践的 实用的)",
    "meaning": "实践的；实用的",
    "example": "This is very practical."
  },
  {
    "word": "practically",
    "phonetic": "/'præktikə li/",
    "root": "practical(实际的适用的) + -ly(副词（...地）)",
    "meaning": "实际上；几乎",
    "example": "They worked practically."
  },
  {
    "word": "practice",
    "phonetic": "/'præktis/",
    "root": "practice (实践 练习 业务)",
    "meaning": "实践；练习；业务",
    "example": "I like the practice."
  },
  {
    "word": "practise",
    "phonetic": "/'præktis/",
    "root": "practise (练习 实习 训练)",
    "meaning": "练习，实习，训练",
    "example": "Please practise it."
  },
  {
    "word": "praise",
    "phonetic": "/preiz/",
    "root": "praise (赞扬 赞美 vi.赞扬)",
    "meaning": "赞扬，赞美 vi.赞扬",
    "example": "Look at the praise."
  },
  {
    "word": "pray",
    "phonetic": "/prei/",
    "root": "pray (&vi.请求 祈祷)",
    "meaning": "&vi.请求；祈祷",
    "example": "You can pray it."
  },
  {
    "word": "precaution",
    "phonetic": "/pri'kɔ :fon/",
    "root": "pre-(前/预先) + caution(谨慎小心警告)",
    "meaning": "预防；警惕",
    "example": "Look at the precaution."
  },
  {
    "word": "preceding",
    "phonetic": "/pri(:)'si:diŋ/",
    "root": "preceding (在前的 在先的)",
    "meaning": "在前的；在先的",
    "example": "It is preceding."
  },
  {
    "word": "precious",
    "phonetic": "/'preʃos/",
    "root": "precious (珍贵的 宝贵的)",
    "meaning": "珍贵的，宝贵的",
    "example": "It is very precious."
  },
  {
    "word": "precise",
    "phonetic": "/pri'sais/",
    "root": "precise (精确的 准确的)",
    "meaning": "精确的，准确的",
    "example": "It is precise."
  },
  {
    "word": "precision",
    "phonetic": "/pri'si3ɔn/",
    "root": "precision (精确 精密 精密度)",
    "meaning": "精确，精密，精密度",
    "example": "This is the precision."
  },
  {
    "word": "predict",
    "phonetic": "/pri'dikt/",
    "root": "predict (预言 预告 预测)",
    "meaning": "预言，预告，预测",
    "example": "We predict it."
  },
  {
    "word": "preface",
    "phonetic": "/'prefis/",
    "root": "pre-(前/预先) + face(脸)",
    "meaning": "序言，前言，引语",
    "example": "Look at the preface."
  },
  {
    "word": "prefer",
    "phonetic": "/pri'fə :/",
    "root": "prefer (宁可 宁愿)",
    "meaning": "宁可，宁愿",
    "example": "I prefer it."
  },
  {
    "word": "preferable",
    "phonetic": "/'prefɔrɔbl/",
    "root": "prefer(宁愿（选择）更喜欢) + -able(可...的)",
    "meaning": "更可取的，更好的",
    "example": "It looks preferable."
  },
  {
    "word": "preference",
    "phonetic": "/'preforəns/",
    "root": "prefer(宁愿（选择）更喜欢) + -ence(名词（性质/状态）)",
    "meaning": "偏爱，优先；优先权",
    "example": "I like the preference."
  },
  {
    "word": "prejudice",
    "phonetic": "/'pred3udis/",
    "root": "prejudice (偏见 成见)",
    "meaning": "偏见，成见",
    "example": "I can see the prejudice."
  },
  {
    "word": "preliminary",
    "phonetic": "/pri'liminəri/",
    "root": "preliminary (预备的 初步的)",
    "meaning": "预备的，初步的",
    "example": "It looks preliminary."
  },
  {
    "word": "preparation",
    "phonetic": "/prepə'reifən/",
    "root": "preparation (准备 预备 制备)",
    "meaning": "准备，预备；制备",
    "example": "I like the preparation."
  },
  {
    "word": "prepare",
    "phonetic": "/pri'peə/",
    "root": "prepare (&vi.准备 预备)",
    "meaning": "&vi.准备，预备",
    "example": "Please prepare it."
  },
  {
    "word": "preposition",
    "phonetic": "/prepo'ziʃən/",
    "root": "pre-(前/预先) + position(位置)",
    "meaning": "前置词，介词",
    "example": "Look at the preposition."
  },
  {
    "word": "prescribe",
    "phonetic": "/pris'kraib/",
    "root": "prescribe (命令 处(方))",
    "meaning": "命令；处(方)",
    "example": "We prescribe it."
  },
  {
    "word": "presence",
    "phonetic": "/'prezns/",
    "root": "presence (出席 到场 在)",
    "meaning": "出席，到场；在",
    "example": "I like the presence."
  },
  {
    "word": "present",
    "phonetic": "/'preznt/",
    "root": "present (现在的 n.目前)",
    "meaning": "现在的 n.目前",
    "example": "All students are present."
  },
  {
    "word": "presently",
    "phonetic": "/'prezɔntli/",
    "root": "present(/gift / gift) + -ly(副词（...地）)",
    "meaning": "一会儿；目前",
    "example": "He did it presently."
  },
  {
    "word": "preserve",
    "phonetic": "/pri'zɔ :v/",
    "root": "pre-(前/预先) + serve(上（酒菜等）开（饭）服务)",
    "meaning": "保护；保存；腌渍",
    "example": "I preserve it."
  },
  {
    "word": "president",
    "phonetic": "/'prezidənt/",
    "root": "president (总统 校长 会长)",
    "meaning": "总统；校长；会长",
    "example": "Look at the president."
  },
  {
    "word": "press",
    "phonetic": "/pres/",
    "root": "press (压 按 掀 催促)",
    "meaning": "压，按，掀；催促",
    "example": "Please press it."
  },
  {
    "word": "pressure",
    "phonetic": "/'preʃə/",
    "root": "press(按压) + -ure(名词)",
    "meaning": "压力；压力；压，按",
    "example": "I can see the pressure."
  },
  {
    "word": "pretend",
    "phonetic": "/pri'tend/",
    "root": "pre-(前/预先) + tend(往往会常常就倾向趋于)",
    "meaning": "假托，借口 vi.假装",
    "example": "You can pretend it."
  },
  {
    "word": "pretty",
    "phonetic": "/'priti/",
    "root": "pretty (漂亮的 标致的)",
    "meaning": "漂亮的，标致的",
    "example": "It looks pretty."
  },
  {
    "word": "prevail",
    "phonetic": "/pri'veil/",
    "root": "prevail (胜 优胜 流行)",
    "meaning": "胜，优胜；流行",
    "example": "We prevail it."
  },
  {
    "word": "prevent",
    "phonetic": "/pri'vent/",
    "root": "pre-(前/预先) + vent(排放口 通风口 vt. )",
    "meaning": "预防，防止；阻止",
    "example": "I prevent it."
  },
  {
    "word": "previous",
    "phonetic": "/'pri:vjəs/",
    "root": "previous (先的 前的 ad.在前)",
    "meaning": "先的；前的 ad.在前",
    "example": "It is previous."
  },
  {
    "word": "price",
    "phonetic": "/prais/",
    "root": "price (价格 价钱 代价)",
    "meaning": "价格，价钱；代价",
    "example": "I can see the price."
  },
  {
    "word": "pride",
    "phonetic": "/praid/",
    "root": "pride (骄傲 自豪 vt.自夸)",
    "meaning": "骄傲；自豪 vt.自夸",
    "example": "Look at the pride."
  },
  {
    "word": "primarily",
    "phonetic": "/'praimərili/",
    "root": "词根 prim(第一)",
    "meaning": "首先；主要地",
    "example": "He ran primarily."
  },
  {
    "word": "primary",
    "phonetic": "/'praiməri/",
    "root": "词根 prim(第一)",
    "meaning": "最初的；基本的",
    "example": "It looks primary."
  },
  {
    "word": "prime",
    "phonetic": "/praim/",
    "root": "prime (首要的 n.春 青春)",
    "meaning": "首要的 n.春，青春",
    "example": "It is prime."
  },
  {
    "word": "primitive",
    "phonetic": "/'primitiv/",
    "root": "词根 prim(第一)",
    "meaning": "原始的；粗糙的",
    "example": "It is primitive."
  },
  {
    "word": "prince",
    "phonetic": "/'prins/",
    "root": "prince (王子 亲王)",
    "meaning": "王子，亲王",
    "example": "I can see the prince."
  },
  {
    "word": "princess",
    "phonetic": "/prin'ses/",
    "root": "princess (公主 王妃)",
    "meaning": "公主，王妃",
    "example": "I can see the princess."
  },
  {
    "word": "principal",
    "phonetic": "/'prinsəpə l/",
    "root": "principal (主要的 n.负责人)",
    "meaning": "主要的 n.负责人",
    "example": "It looks principal."
  },
  {
    "word": "principle",
    "phonetic": "/'prinsəpl/",
    "root": "principle (原则 原理 主义)",
    "meaning": "原则，原理；主义",
    "example": "Look at the principle."
  },
  {
    "word": "print",
    "phonetic": "/print/",
    "root": "print (印刷 n.印刷 正片)",
    "meaning": "印刷 n.印刷；正片",
    "example": "We print it."
  },
  {
    "word": "prior",
    "phonetic": "/'praiə/",
    "root": "prior (在先的 优先的)",
    "meaning": "在先的；优先的",
    "example": "It looks prior."
  },
  {
    "word": "prison",
    "phonetic": "/'prizn/",
    "root": "prison (监狱 监禁)",
    "meaning": "监狱，监禁",
    "example": "I like the prison."
  },
  {
    "word": "prisoner",
    "phonetic": "/'priznə/",
    "root": "prison(监狱) + -er(人/物/工具)",
    "meaning": "囚犯",
    "example": "Look at the prisoner."
  },
  {
    "word": "private",
    "phonetic": "/'praivit/",
    "root": "private (私人的 私下的)",
    "meaning": "私人的；私下的",
    "example": "It is private."
  },
  {
    "word": "privilege",
    "phonetic": "/'privilid3/",
    "root": "privilege (特权 优惠)",
    "meaning": "特权，优惠",
    "example": "I can see the privilege."
  },
  {
    "word": "prize",
    "phonetic": "/praiz/",
    "root": "prize (奖赏 奖金 vt.珍视)",
    "meaning": "奖赏，奖金 vt.珍视",
    "example": "This is the prize."
  },
  {
    "word": "probability",
    "phonetic": "/prɔbə'biliti/",
    "root": "词根 prob(测试/证明)",
    "meaning": "可能性；概率",
    "example": "I can see the probability."
  },
  {
    "word": "probable",
    "phonetic": "/'prɔbəbl/",
    "root": "词根 prob(测试/证明)",
    "meaning": "或有的；大概的",
    "example": "It is probable."
  },
  {
    "word": "probably",
    "phonetic": "/'prɔbobli/",
    "root": "词根 prob(测试/证明)",
    "meaning": "或许，大概",
    "example": "He ran probably."
  },
  {
    "word": "problem",
    "phonetic": "/'prɔbləm/",
    "root": "词根 prob(测试/证明)",
    "meaning": "问题；习题，问题",
    "example": "I like the problem."
  },
  {
    "word": "procedure",
    "phonetic": "/prə'si:d3ə/",
    "root": "procedure (程序 手续 过程)",
    "meaning": "程序；手续；过程",
    "example": "I like the procedure."
  },
  {
    "word": "proceed",
    "phonetic": "/prɔ'si:d/",
    "root": "proceed (进行 继续进行)",
    "meaning": "进行；继续进行",
    "example": "You can proceed it."
  },
  {
    "word": "process",
    "phonetic": "/'prəuses/",
    "root": "process (过程 工序 vt.加工)",
    "meaning": "过程；工序 vt.加工",
    "example": "I like the process."
  },
  {
    "word": "procession",
    "phonetic": "/prə'seʃɔn/",
    "root": "procession (队伍 行列)",
    "meaning": "队伍，行列",
    "example": "I can see the procession."
  },
  {
    "word": "produce",
    "phonetic": "/prɔ'dju:s,'prɔdju:s/",
    "root": "produce (生产 产生 展现 pro)",
    "meaning": "生产；产生；展现 product/'prɔdɔkt/ n.产品，产物；(乘)积",
    "example": "I produce it."
  },
  {
    "word": "production",
    "phonetic": "/prɔ'dAkʃən/",
    "root": "production (生产 产品 总产量 pr)",
    "meaning": "生产；产品；总产量 profession/ prə'feʃən/ n.职业",
    "example": "I can see the production."
  },
  {
    "word": "professional",
    "phonetic": "/prə'feʃənl/",
    "root": "profession(（需要有高等教育学位的）) + -al(...的)",
    "meaning": "职业的 n.专业人员",
    "example": "It is professional."
  },
  {
    "word": "professor",
    "phonetic": "/prə'fesə/",
    "root": "professor (教授)",
    "meaning": "教授",
    "example": "I like the professor."
  },
  {
    "word": "profit",
    "phonetic": "/'prɔfit/",
    "root": "profit (益处 利润 vi.得益)",
    "meaning": "益处；利润 vi.得益",
    "example": "Look at the profit."
  },
  {
    "word": "program",
    "phonetic": "/'prɔugræm/",
    "root": "program (节目单 大纲 程序)",
    "meaning": "节目单；大纲；程序",
    "example": "Look at the program."
  },
  {
    "word": "progress",
    "phonetic": "/'prəugres, pr'gres/",
    "root": "progress (前进 进展 进步 pro)",
    "meaning": "前进，进展；进步 progressive/ prə'gresiv/ a.进步的；向前进的",
    "example": "I can see the progress."
  },
  {
    "word": "prohibit",
    "phonetic": "/prə'hibit/",
    "root": "prohibit (禁止 阻止)",
    "meaning": "禁止，阻止",
    "example": "Please prohibit it."
  },
  {
    "word": "project",
    "phonetic": "/prɔ'd3ekt,'prɔdʒekt/",
    "root": "project (方案 工程 vi.伸出)",
    "meaning": "方案，工程 vi.伸出",
    "example": "I can see the project."
  },
  {
    "word": "prominent",
    "phonetic": "/'prɔminɔnt/",
    "root": "prominent (实起的 突出的)",
    "meaning": "实起的；突出的",
    "example": "It looks prominent."
  },
  {
    "word": "promise",
    "phonetic": "/'prɔmis/",
    "root": "promise (诺言 指望 vt.允诺)",
    "meaning": "诺言；指望 vt.允诺",
    "example": "I like the promise."
  },
  {
    "word": "promote",
    "phonetic": "/prə'mout/",
    "root": "promote (促进 发扬 提升)",
    "meaning": "促进，发扬；提升",
    "example": "I promote it."
  },
  {
    "word": "prompt",
    "phonetic": "/prɔmpt/",
    "root": "prompt (及时的 vt.敦促)",
    "meaning": "及时的 vt.敦促",
    "example": "It is very prompt."
  },
  {
    "word": "pronoun",
    "phonetic": "/'prɔunaun/",
    "root": "pronoun (代名词)",
    "meaning": "代名词",
    "example": "I like the pronoun."
  },
  {
    "word": "pronounce",
    "phonetic": "/prə'nauns/",
    "root": "pronounce (发 … 的音 宣布)",
    "meaning": "发 … 的音；宣布",
    "example": "We pronounce it."
  },
  {
    "word": "pronunciation",
    "phonetic": "/prənAnsi'eiʃən/",
    "root": "pronunciation (发音 发音法 proof)",
    "meaning": "发音，发音法 proof/ pru:f/ n.证据；证明；校样",
    "example": "I can see the pronunciation."
  },
  {
    "word": "proper",
    "phonetic": "/'prɔpə/",
    "root": "proper (适合的 合乎体统的)",
    "meaning": "适合的；合乎体统的",
    "example": "It is very proper."
  },
  {
    "word": "property",
    "phonetic": "/'prɔpəti/",
    "root": "property (财产 资产 性质)",
    "meaning": "财产，资产；性质",
    "example": "I can see the property."
  },
  {
    "word": "proportion",
    "phonetic": "/prɔ'pɔ :ʃən/",
    "root": "proportion (比 比率 部分)",
    "meaning": "比，比率，部分",
    "example": "This is the proportion."
  },
  {
    "word": "proportional",
    "phonetic": "/prə'pɔ :fənl/",
    "root": "proportion(比 比率 部分) + -al(...的)",
    "meaning": "比例的；相称的",
    "example": "This is very proportional."
  },
  {
    "word": "proposal",
    "phonetic": "/prə'pəuzə l/",
    "root": "proposal (提议 建议 求婚)",
    "meaning": "提议，建议；求婚",
    "example": "This is the proposal."
  },
  {
    "word": "propose",
    "phonetic": "/prə'pəuz/",
    "root": "propose (提议 vi.求婚)",
    "meaning": "提议 vi.求婚",
    "example": "You can propose it."
  },
  {
    "word": "prospect",
    "phonetic": "/'prɔspekt, prəs'pekt/",
    "root": "prospect (展望 前景 前程)",
    "meaning": "展望；前景，前程",
    "example": "Look at the prospect."
  },
  {
    "word": "prosperity",
    "phonetic": "/prɔs'periti/",
    "root": "prosperity (繁荣 昌盛 兴旺)",
    "meaning": "繁荣；昌盛，兴旺",
    "example": "I like the prosperity."
  },
  {
    "word": "prosperous",
    "phonetic": "/'prɔspərəs/",
    "root": "prosperous (繁荣的 昌盛的)",
    "meaning": "繁荣的，昌盛的",
    "example": "It looks prosperous."
  },
  {
    "word": "protect",
    "phonetic": "/prə'tekt/",
    "root": "protect (保护 保卫 警戒)",
    "meaning": "保护，保卫，警戒",
    "example": "Please protect it."
  },
  {
    "word": "protection",
    "phonetic": "/prə'tekʃən/",
    "root": "protection (保护 警戒)",
    "meaning": "保护，警戒",
    "example": "I can see the protection."
  },
  {
    "word": "protective",
    "phonetic": "/prə'tektiv/",
    "root": "protect(保护) + -ive(有...性质的)",
    "meaning": "保护的，防护的",
    "example": "This is very protective."
  },
  {
    "word": "protein",
    "phonetic": "/'prəuti:n/",
    "root": "protein (蛋白质 朊)",
    "meaning": "蛋白质，朊",
    "example": "I like the protein."
  },
  {
    "word": "protest",
    "phonetic": "/prə'test,'proutest/",
    "root": "protest (&vi.&n.抗议)",
    "meaning": "&vi.&n.抗议",
    "example": "Please protest it."
  },
  {
    "word": "proud",
    "phonetic": "/praud/",
    "root": "proud (骄傲的 自豪的)",
    "meaning": "骄傲的；自豪的",
    "example": "It is very proud."
  },
  {
    "word": "prove",
    "phonetic": "/pru:v/",
    "root": "prove (证明 vi.结果是)",
    "meaning": "证明 vi.结果是",
    "example": "I prove it."
  },
  {
    "word": "provide",
    "phonetic": "/prɔ'vaid/",
    "root": "词根 prov(测试/证明)",
    "meaning": "提供；装备，供给",
    "example": "We provide it."
  },
  {
    "word": "provided",
    "phonetic": "/prɔ'vaidid/",
    "root": "词根 prov(测试/证明)",
    "meaning": "以 …为条件",
    "example": "I like tea provided coffee."
  },
  {
    "word": "province",
    "phonetic": "/'prɔvins/",
    "root": "词根 prov(测试/证明)",
    "meaning": "省；领域，部门",
    "example": "Look at the province."
  },
  {
    "word": "provision",
    "phonetic": "/prə'vi3on/",
    "root": "词根 prov(测试/证明)",
    "meaning": "供应；预备；存粮",
    "example": "I can see the provision."
  },
  {
    "word": "psychological",
    "phonetic": "/saikə'lɔdsikə l/",
    "root": "词根 psych(心理)",
    "meaning": "心理的，心理学的 public/'pAblik/ a.公众的 n.公众",
    "example": "This is very psychological."
  },
  {
    "word": "publication",
    "phonetic": "/pAbli'keiʃon/",
    "root": "public(公共的公众的) + -ation(名词后缀（行为/状态）)",
    "meaning": "公布；出版；出版物 publish/'pAblif/ vt.公布；发表；出版",
    "example": "Look at the publication."
  },
  {
    "word": "pull",
    "phonetic": "/pul/",
    "root": "pull (拉 拖 拉 拉力)",
    "meaning": "拉，拖；拉，拉力",
    "example": "I can see the pull."
  },
  {
    "word": "pulse",
    "phonetic": "/pAls/",
    "root": "pulse (脉搏 脉冲 脉动)",
    "meaning": "脉搏；脉冲，脉动",
    "example": "I can see the pulse."
  },
  {
    "word": "pump",
    "phonetic": "/pAmp/",
    "root": "pump (泵 vt.用抽机抽)",
    "meaning": "泵 vt.用抽机抽",
    "example": "Look at the pump."
  },
  {
    "word": "punch",
    "phonetic": "/pAntʃ/",
    "root": "punch (冲出 n.冲压机)",
    "meaning": "冲出 n.冲压机",
    "example": "You can punch it."
  },
  {
    "word": "punctual",
    "phonetic": "/'pAŋktjuə l/",
    "root": "punctual (严守时刻的 准时的)",
    "meaning": "严守时刻的；准时的",
    "example": "It looks punctual."
  },
  {
    "word": "punish",
    "phonetic": "/'pAniʃ/",
    "root": "punish (罚 惩罚 处罚)",
    "meaning": "罚，惩罚，处罚",
    "example": "We punish it."
  },
  {
    "word": "pupil",
    "phonetic": "/'pju:pl/",
    "root": "pupil (学生 小学生)",
    "meaning": "学生，小学生",
    "example": "This is the pupil."
  },
  {
    "word": "purchase",
    "phonetic": "/'pə :tfos/",
    "root": "purchase (买 购买 vt.买)",
    "meaning": "买，购买 vt.买",
    "example": "We purchase it."
  },
  {
    "word": "pure",
    "phonetic": "/pjuə/",
    "root": "pure (纯粹的 纯洁的)",
    "meaning": "纯粹的；纯洁的",
    "example": "It is very pure."
  },
  {
    "word": "purple",
    "phonetic": "/'pɔ :pl/",
    "root": "purple (紫色 a.紫的)",
    "meaning": "紫色 a.紫的",
    "example": "It is very purple."
  },
  {
    "word": "purpose",
    "phonetic": "/'pɔ :pos/",
    "root": "purpose (目的 意图 效果)",
    "meaning": "目的；意图；效果",
    "example": "This is the purpose."
  },
  {
    "word": "purse",
    "phonetic": "/pə :s/",
    "root": "purse (钱包 小钱袋 手袋)",
    "meaning": "钱包，小钱袋，手袋",
    "example": "I like the purse."
  },
  {
    "word": "pursue",
    "phonetic": "/pə'sju:/",
    "root": "pursue (追赶 追踪 进行)",
    "meaning": "追赶，追踪；进行",
    "example": "You can pursue it."
  },
  {
    "word": "push",
    "phonetic": "/pu/",
    "root": "push (推 逼迫 vi.推)",
    "meaning": "推，逼迫 vi.推",
    "example": "This is the push."
  },
  {
    "word": "put",
    "phonetic": "/put/",
    "root": "put (放 摆 使处于)",
    "meaning": "放，摆；使处于",
    "example": "Put it on the desk."
  },
  {
    "word": "puzzle",
    "phonetic": "/'pAzl/",
    "root": "puzzle (难题 谜 vi.使迷惑)",
    "meaning": "难题；谜 vi.使迷惑",
    "example": "This is the puzzle."
  },
  {
    "word": "qualify",
    "phonetic": "/'kwɔ lifai/",
    "root": "qualify (使具有资格)",
    "meaning": "使具有资格",
    "example": "We qualify it."
  },
  {
    "word": "quality",
    "phonetic": "/'kwɔ liti/",
    "root": "quality (质量 品质 特性)",
    "meaning": "质量；品质，特性",
    "example": "I like the quality."
  },
  {
    "word": "quantity",
    "phonetic": "/'kwɔntiti/",
    "root": "quantity (量 数量 分量)",
    "meaning": "量，数量，分量",
    "example": "I like the quantity."
  },
  {
    "word": "quarrel",
    "phonetic": "/'kwɔrə l/",
    "root": "quarrel (争吵 吵架 口角)",
    "meaning": "争吵，吵架，口角",
    "example": "I quarrel it."
  },
  {
    "word": "quarter",
    "phonetic": "/'kwɔ :tə/",
    "root": "quart(夸脱(=2品脱)) + -er(人/物/工具)",
    "meaning": "四分之一；一刻钟",
    "example": "Look at the quarter."
  },
  {
    "word": "queen",
    "phonetic": "/kwi:n/",
    "root": "queen (王后 女王)",
    "meaning": "王后；女王",
    "example": "This is the queen."
  },
  {
    "word": "question",
    "phonetic": "/'kwestʃən/",
    "root": "词根 quest(询问)",
    "meaning": "发问；问题；疑问",
    "example": "You can question it."
  },
  {
    "word": "queue",
    "phonetic": "/kju:/",
    "root": "queue (行列 vi.排队等候)",
    "meaning": "行列 vi.排队等候",
    "example": "I can see the queue."
  },
  {
    "word": "quick",
    "phonetic": "/kwik/",
    "root": "quick (快的 敏捷的)",
    "meaning": "快的；敏捷的",
    "example": "This is very quick."
  },
  {
    "word": "quiet",
    "phonetic": "/'kwaiot/",
    "root": "quiet (寂静的 安静的)",
    "meaning": "寂静的；安静的",
    "example": "It is very quiet."
  },
  {
    "word": "quit",
    "phonetic": "/kwit/",
    "root": "quit (离开 退出 停止)",
    "meaning": "离开，退出；停止",
    "example": "Please quit it."
  },
  {
    "word": "quite",
    "phonetic": "/kwait/",
    "root": "quite (完全 相当 的确)",
    "meaning": "完全；相当；的确",
    "example": "The task is quite easy."
  },
  {
    "word": "quotation",
    "phonetic": "/kwɔu'teiʃɔn/",
    "root": "quotation (引用 引文 报价单)",
    "meaning": "引用；引文；报价单",
    "example": "Look at the quotation."
  },
  {
    "word": "quote",
    "phonetic": "/kwəut/",
    "root": "quote (引用 引证 报价)",
    "meaning": "引用，引证；报价",
    "example": "I quote it."
  },
  {
    "word": "rabbit",
    "phonetic": "/'ræbit/",
    "root": "rabbit (兔子 野兔)",
    "meaning": "兔子，野兔",
    "example": "This is the rabbit."
  },
  {
    "word": "race",
    "phonetic": "/reis/",
    "root": "race (比赛 竞赛 竞争)",
    "meaning": "比赛，竞赛，竞争",
    "example": "I can see the race."
  },
  {
    "word": "racial",
    "phonetic": "/'reifə l/",
    "root": "racial (种族的 人种的)",
    "meaning": "种族的，人种的",
    "example": "It is very racial."
  },
  {
    "word": "rack",
    "phonetic": "/ræk/",
    "root": "rack (搁物架 行李架)",
    "meaning": "搁物架；行李架",
    "example": "I like the rack."
  },
  {
    "word": "radar",
    "phonetic": "/'reidə/",
    "root": "radar (雷达 无线电探测器)",
    "meaning": "雷达，无线电探测器",
    "example": "This is the radar."
  },
  {
    "word": "radiation",
    "phonetic": "/reidi'eifon/",
    "root": "radiation (放射 发射 辐射能)",
    "meaning": "放射，发射；辐射能",
    "example": "I can see the radiation."
  },
  {
    "word": "radio",
    "phonetic": "/'reidiou/",
    "root": "radio (无线电 收音机)",
    "meaning": "无线电；收音机",
    "example": "I like the radio."
  },
  {
    "word": "radioactive",
    "phonetic": "/reidiou'æktiv/",
    "root": "radioactive (放射性的)",
    "meaning": "放射性的",
    "example": "This is very radioactive."
  },
  {
    "word": "radius",
    "phonetic": "/'reidjɔs/",
    "root": "radius (半径)",
    "meaning": "半径",
    "example": "This is the radius."
  },
  {
    "word": "rag",
    "phonetic": "/ræg/",
    "root": "rag (破布 碎布 抹布)",
    "meaning": "破布，碎布，抹布",
    "example": "Look at the rag."
  },
  {
    "word": "rail",
    "phonetic": "/reil/",
    "root": "rail (横条 横杆 铁轨)",
    "meaning": "横条，横杆；铁轨",
    "example": "This is the rail."
  },
  {
    "word": "railroad",
    "phonetic": "/'reilrɔud/",
    "root": "railroad (铁路 vi.由铁路运输)",
    "meaning": "铁路 vi.由铁路运输",
    "example": "This is the railroad."
  },
  {
    "word": "railway",
    "phonetic": "/'reilwei/",
    "root": "railway (铁路 铁道)",
    "meaning": "铁路，铁道",
    "example": "I can see the railway."
  },
  {
    "word": "rain",
    "phonetic": "/rein/",
    "root": "rain (雨 雨水 vi.下雨)",
    "meaning": "雨，雨水 vi.下雨",
    "example": "Look at the rain."
  },
  {
    "word": "rainbow",
    "phonetic": "/'reinbəu/",
    "root": "rainbow (虹 彩虹)",
    "meaning": "虹，彩虹",
    "example": "This is the rainbow."
  },
  {
    "word": "rainy",
    "phonetic": "/'reini/",
    "root": "rainy (下雨的 多雨的)",
    "meaning": "下雨的，多雨的",
    "example": "This is very rainy."
  },
  {
    "word": "raise",
    "phonetic": "/'reiz/",
    "root": "raise (举起 引起 提高)",
    "meaning": "举起；引起；提高",
    "example": "I raise it."
  },
  {
    "word": "range",
    "phonetic": "/reind5/",
    "root": "range (排 行 山脉 范围)",
    "meaning": "排，行；山脉；范围",
    "example": "I can see the range."
  },
  {
    "word": "rank",
    "phonetic": "/ræŋk/",
    "root": "rank (排 横行 社会阶层)",
    "meaning": "排，横行；社会阶层",
    "example": "Look at the rank."
  },
  {
    "word": "rapid",
    "phonetic": "/'ræpid/",
    "root": "rapid (快的 n.急流)",
    "meaning": "快的 n.急流",
    "example": "It is very rapid."
  },
  {
    "word": "rare",
    "phonetic": "/reə/",
    "root": "rare (稀薄的 稀有的)",
    "meaning": "稀薄的；稀有的",
    "example": "It looks rare."
  },
  {
    "word": "rarely",
    "phonetic": "/'reə li/",
    "root": "rare(罕见的稀有的) + -ly(副词（...地）)",
    "meaning": "很少，难得",
    "example": "He ran rarely."
  },
  {
    "word": "rat",
    "phonetic": "/ræt/",
    "root": "rat (老鼠 耗子)",
    "meaning": "老鼠，耗子",
    "example": "I can see the rat."
  },
  {
    "word": "rate",
    "phonetic": "/reit/",
    "root": "rate (比率 速度 价格)",
    "meaning": "比率；速度；价格",
    "example": "Look at the rate."
  },
  {
    "word": "rather",
    "phonetic": "/'ra:ðo/",
    "root": "rather (宁可 宁愿 相当)",
    "meaning": "宁可，宁愿；相当",
    "example": "He did it rather."
  },
  {
    "word": "ratio",
    "phonetic": "/'reifiou/",
    "root": "ratio (比 比率)",
    "meaning": "比，比率",
    "example": "I like the ratio."
  },
  {
    "word": "rational",
    "phonetic": "/'ræʃənl/",
    "root": "rational (理性的 出于理性的)",
    "meaning": "理性的；出于理性的",
    "example": "It looks rational."
  },
  {
    "word": "raw",
    "phonetic": "/rɔ :/",
    "root": "raw (未煮过的 未加工的)",
    "meaning": "未煮过的；未加工的",
    "example": "It is very raw."
  },
  {
    "word": "ray",
    "phonetic": "/rei/",
    "root": "ray (光线 射线 辐射线)",
    "meaning": "光线，射线，辐射线",
    "example": "This is the ray."
  },
  {
    "word": "reach",
    "phonetic": "/ri:tʃ/",
    "root": "reach (抵达 伸出 vi.达到)",
    "meaning": "抵达；伸出 vi.达到",
    "example": "Please reach it."
  },
  {
    "word": "react",
    "phonetic": "/ri'ækt/",
    "root": "re-(再/重新) + act(法令条例 v. （戏）表)",
    "meaning": "起反应；有影响",
    "example": "Please react it."
  },
  {
    "word": "reaction",
    "phonetic": "/ri'ækʃən/",
    "root": "re-(再/重新) + action(行动)",
    "meaning": "反应；反作用",
    "example": "I can see the reaction."
  },
  {
    "word": "read",
    "phonetic": "/ri:d/",
    "root": "read (读 看懂 vi.读)",
    "meaning": "读，看懂 vi.读",
    "example": "I read a book."
  },
  {
    "word": "reader",
    "phonetic": "/'ri:də/",
    "root": "read(读看) + -er(人/物/工具)",
    "meaning": "读者；读物，读本",
    "example": "I like the reader."
  },
  {
    "word": "reading",
    "phonetic": "/'ri:diŋ/",
    "root": "reading (读 阅读 读书)",
    "meaning": "读，阅读；读书",
    "example": "Look at the reading."
  },
  {
    "word": "ready",
    "phonetic": "/'redi/",
    "root": "ready (准备好的 愿意的)",
    "meaning": "准备好的；愿意的",
    "example": "Dinner is ready."
  },
  {
    "word": "real",
    "phonetic": "/riol/",
    "root": "real (真的 现实的)",
    "meaning": "真的；现实的",
    "example": "It looks real."
  },
  {
    "word": "reality",
    "phonetic": "/ri'æliti/",
    "root": "real(真正的真实的) + -ity(名词（性质/状态）)",
    "meaning": "现实；真实",
    "example": "Look at the reality."
  },
  {
    "word": "realize",
    "phonetic": "/'riolaiz/",
    "root": "real(真正的真实的) + -ize(使...化)",
    "meaning": "实现；认识到",
    "example": "You can realize it."
  },
  {
    "word": "really",
    "phonetic": "/'riə li/",
    "root": "re-(再/重新) + ally(盟国 同盟者 伙伴)",
    "meaning": "真正地；实在",
    "example": "He ran really."
  },
  {
    "word": "realm",
    "phonetic": "/'relm/",
    "root": "realm (王国 国土 领域)",
    "meaning": "王国，国土；领域",
    "example": "I like the realm."
  },
  {
    "word": "rear",
    "phonetic": "/riə/",
    "root": "rear (后部 后面 背面)",
    "meaning": "后部，后面；背面",
    "example": "Look at the rear."
  },
  {
    "word": "reason",
    "phonetic": "/'ri:zn/",
    "root": "reason (理由 理性 vi.推理)",
    "meaning": "理由；理性 vi.推理",
    "example": "I reason it."
  },
  {
    "word": "reasonable",
    "phonetic": "/'ri:znɔbl/",
    "root": "reason(评理 劝说n.理由 原因) + -able(可...的)",
    "meaning": "合情合理的；公道的",
    "example": "It looks reasonable."
  },
  {
    "word": "rebel",
    "phonetic": "/'rebə l,ri'bel/",
    "root": "rebel (造反 n.造反者)",
    "meaning": "造反 n.造反者",
    "example": "You can rebel it."
  },
  {
    "word": "recall",
    "phonetic": "/ri'kɔ :l/",
    "root": "re-(再/重新) + call(喊叫电话通话 v. 称呼)",
    "meaning": "回想；叫回；收回",
    "example": "We recall it."
  },
  {
    "word": "receipt",
    "phonetic": "/ri'si:t/",
    "root": "receipt (收到 收条 收据)",
    "meaning": "收到；收条，收据",
    "example": "Look at the receipt."
  },
  {
    "word": "receive",
    "phonetic": "/ri'si:v/",
    "root": "receive (收到 得到 接待)",
    "meaning": "收到；得到；接待",
    "example": "Please receive it."
  },
  {
    "word": "receiver",
    "phonetic": "/ri'si:və/",
    "root": "receiver (收受者 收件人)",
    "meaning": "收受者，收件人",
    "example": "I like the receiver."
  },
  {
    "word": "recent",
    "phonetic": "/'ri:snt/",
    "root": "re-(再/重新) + cent((货币)分)",
    "meaning": "新近的，最近的",
    "example": "It is recent."
  },
  {
    "word": "recently",
    "phonetic": "/'ri:sntli/",
    "root": "recent(近来的最近的) + -ly(副词（...地）)",
    "meaning": "最近，新近",
    "example": "He did it recently."
  },
  {
    "word": "reception",
    "phonetic": "/ri'sepfən/",
    "root": "reception (接待 招待会 接受)",
    "meaning": "接待；招待会；接受",
    "example": "I like the reception."
  },
  {
    "word": "recognition",
    "phonetic": "/rekəg'nifən/",
    "root": "recognition (认出 识别 承认)",
    "meaning": "认出，识别；承认",
    "example": "I like the recognition."
  },
  {
    "word": "recognize",
    "phonetic": "/'rekəgnaiz/",
    "root": "recognize (认识 认出 承认)",
    "meaning": "认识，认出；承认",
    "example": "You can recognize it."
  },
  {
    "word": "recommend",
    "phonetic": "/rekə'mend/",
    "root": "re-(再/重新) + commend(称赞 表扬 推荐)",
    "meaning": "推荐，介绍；劝告",
    "example": "I recommend it."
  },
  {
    "word": "recommendation",
    "phonetic": "/rekɔmen'deifon/",
    "root": "recommend(推荐) + -ation(名词后缀（行为/状态）)",
    "meaning": "推荐，介绍；劝告 record/'rekɔ :d, ri'kɔ :d/ n.记录；履历 vt.记录",
    "example": "I can see the recommendation."
  },
  {
    "word": "recorder",
    "phonetic": "/ri'kɔ :də/",
    "root": "record(记录唱片) + -er(人/物/工具)",
    "meaning": "记录者；录音机",
    "example": "This is the recorder."
  },
  {
    "word": "recover",
    "phonetic": "/ri'kAvə/",
    "root": "re-(再/重新) + cover(覆盖)",
    "meaning": "重新获得；挽回",
    "example": "He recovered quickly."
  },
  {
    "word": "recovery",
    "phonetic": "/ri'kAvəri/",
    "root": "recovery (重获 痊愈 恢复)",
    "meaning": "重获；痊愈，恢复",
    "example": "I can see the recovery."
  },
  {
    "word": "red",
    "phonetic": "/red/",
    "root": "red (红色的 n.红色)",
    "meaning": "红色的 n.红色",
    "example": "This is very red."
  },
  {
    "word": "reduce",
    "phonetic": "/ri'dju:s/",
    "root": "reduce (减少 减小 简化)",
    "meaning": "减少，减小；简化",
    "example": "You can reduce it."
  },
  {
    "word": "reduction",
    "phonetic": "/ri'dAkʃɔn/",
    "root": "reduction (减少 减小 缩减)",
    "meaning": "减少，减小，缩减",
    "example": "I like the reduction."
  },
  {
    "word": "refer",
    "phonetic": "/ri'fə :/",
    "root": "refer (使求助于 vi.谈到)",
    "meaning": "使求助于 vi.谈到",
    "example": "I refer it."
  },
  {
    "word": "reference",
    "phonetic": "/'reforəns/",
    "root": "refer(谈到 提到 涉及 有关) + -ence(名词（性质/状态）)",
    "meaning": "参考；出处；提及",
    "example": "I like the reference."
  },
  {
    "word": "refine",
    "phonetic": "/ri'fain/",
    "root": "re-(再/重新) + fine(好的)",
    "meaning": "&vi.精炼，提纯",
    "example": "We refine it."
  },
  {
    "word": "reflect",
    "phonetic": "/ri'flekt/",
    "root": "reflect (反射 反映 思考)",
    "meaning": "反射；反映；思考",
    "example": "We reflect it."
  },
  {
    "word": "reflection",
    "phonetic": "/ri'flekʃən/",
    "root": "reflection (反射 映象 反映)",
    "meaning": "反射；映象；反映",
    "example": "I like the reflection."
  },
  {
    "word": "reflexion",
    "phonetic": "/ri'flekʃən/",
    "root": "reflexion (反射 映象 反映)",
    "meaning": "反射；映象；反映",
    "example": "Look at the reflexion."
  },
  {
    "word": "reform",
    "phonetic": "/ri'fɔ :m/",
    "root": "re-(再/重新) + form(表格)",
    "meaning": "&n.改革，改良",
    "example": "Please reform it."
  },
  {
    "word": "refresh",
    "phonetic": "/ri'freʃ/",
    "root": "re-(再/重新) + fresh(新鲜)",
    "meaning": "使清新 vi.恢复精神",
    "example": "Please refresh it."
  },
  {
    "word": "refrigerator",
    "phonetic": "/ri'fridsɔreitə/",
    "root": "refrigerator (冰箱 冷藏库)",
    "meaning": "冰箱，冷藏库",
    "example": "Look at the refrigerator."
  },
  {
    "word": "refusal",
    "phonetic": "/ri'fju:zəl/",
    "root": "refusal (拒绝)",
    "meaning": "拒绝",
    "example": "Look at the refusal."
  },
  {
    "word": "refuse",
    "phonetic": "/ri'fju:z/",
    "root": "re-(再/重新) + fuse(保险丝 导火线)",
    "meaning": "拒绝 vt.拒绝",
    "example": "I refuse it."
  },
  {
    "word": "regard",
    "phonetic": "/ri'ga:d/",
    "root": "词根 reg(统治/规则)",
    "meaning": "把 …看作；尊敬",
    "example": "Please regard it."
  },
  {
    "word": "regarding",
    "phonetic": "/ri'ga:diy/",
    "root": "词根 reg(统治/规则)",
    "meaning": "关于",
    "example": "I wrote regarding the job."
  },
  {
    "word": "regardless",
    "phonetic": "/ri'ga:dlis/",
    "root": "regard(看待当作) + -less(无...的)",
    "meaning": "不顾一切地",
    "example": "It is very regardless."
  },
  {
    "word": "region",
    "phonetic": "/'ri:d3ən/",
    "root": "词根 reg(统治/规则)",
    "meaning": "地区，地带；领域",
    "example": "Look at the region."
  },
  {
    "word": "register",
    "phonetic": "/'redsistə/",
    "root": "词根 reg(统治/规则)",
    "meaning": "&vt.登记，注册",
    "example": "I like the register."
  },
  {
    "word": "regret",
    "phonetic": "/ri'gret/",
    "root": "词根 reg(统治/规则)",
    "meaning": "懊悔；抱歉 n.懊悔",
    "example": "I can see the regret."
  },
  {
    "word": "regular",
    "phonetic": "/'regjulə/",
    "root": "词根 reg(统治/规则)",
    "meaning": "规则的；整齐的",
    "example": "It is very regular."
  },
  {
    "word": "regulate",
    "phonetic": "/'regjuleit/",
    "root": "词根 reg(统治/规则)",
    "meaning": "管理，控制；调整",
    "example": "Please regulate it."
  },
  {
    "word": "regulation",
    "phonetic": "/regju'leiʃon/",
    "root": "词根 reg(统治/规则)",
    "meaning": "规则，规章；管理",
    "example": "This is the regulation."
  },
  {
    "word": "reinforce",
    "phonetic": "/ri:in'fɔ :s/",
    "root": "reinforce (增援 支援 加强)",
    "meaning": "增援，支援；加强",
    "example": "Please reinforce it."
  },
  {
    "word": "reject",
    "phonetic": "/ri'd3ekt/",
    "root": "reject (拒绝 丢掉 驳回)",
    "meaning": "拒绝；丢掉；驳回",
    "example": "Please reject it."
  },
  {
    "word": "relate",
    "phonetic": "/ri'leit/",
    "root": "re-(再/重新) + late(& adv 迟的(地) )",
    "meaning": "叙述；使联系",
    "example": "We relate it."
  },
  {
    "word": "relation",
    "phonetic": "/ri'leifɔn/",
    "root": "relation (关系 联系 家属)",
    "meaning": "关系，联系；家属",
    "example": "Look at the relation."
  },
  {
    "word": "relationship",
    "phonetic": "/ri'leiʃənʃip/",
    "root": "relation(关系 亲属) + -ship(身份/关系/状态)",
    "meaning": "关系，联系",
    "example": "Look at the relationship."
  },
  {
    "word": "relative",
    "phonetic": "/'relotiv/",
    "root": "relative (有关系的 相对的)",
    "meaning": "有关系的；相对的",
    "example": "Look at the relative."
  },
  {
    "word": "relativity",
    "phonetic": "/relo'tiviti/",
    "root": "relativity (相关性 相对性)",
    "meaning": "相关性；相对性",
    "example": "I can see the relativity."
  },
  {
    "word": "relax",
    "phonetic": "/ri'læks/",
    "root": "relax (使松弛 vi.松弛)",
    "meaning": "使松弛 vi.松弛",
    "example": "I relax it."
  },
  {
    "word": "release",
    "phonetic": "/ri'li:s/",
    "root": "re-(再/重新) + lease(租约 契约 租契)",
    "meaning": "释放；放松；发表",
    "example": "Please release it."
  },
  {
    "word": "relevant",
    "phonetic": "/'relivənt/",
    "root": "relevant (有关的 贴切的)",
    "meaning": "有关的，贴切的",
    "example": "This is very relevant."
  },
  {
    "word": "reliability",
    "phonetic": "/rilaiə'biliti/",
    "root": "reliability (可靠性)",
    "meaning": "可靠性",
    "example": "This is the reliability."
  },
  {
    "word": "reliable",
    "phonetic": "/ri'laiɔbl/",
    "root": "re-(再/重新) + liable(易于… 的 可能的)",
    "meaning": "可靠的，可信赖的",
    "example": "It looks reliable."
  },
  {
    "word": "relief",
    "phonetic": "/ri'li:f/",
    "root": "relief (减轻 救济 援救)",
    "meaning": "减轻；救济；援救",
    "example": "I can see the relief."
  },
  {
    "word": "relieve",
    "phonetic": "/ri'li:v/",
    "root": "relieve (减轻 解除 救济)",
    "meaning": "减轻，解除；救济",
    "example": "I relieve it."
  },
  {
    "word": "religion",
    "phonetic": "/ri'lid3ən/",
    "root": "religion (宗教 宗教信仰)",
    "meaning": "宗教；宗教信仰",
    "example": "I can see the religion."
  },
  {
    "word": "religious",
    "phonetic": "/ri'lidsəs/",
    "root": "religious (宗教的 虔诚的)",
    "meaning": "宗教的；虔诚的",
    "example": "It is religious."
  },
  {
    "word": "reluctant",
    "phonetic": "/ri'lAktənt/",
    "root": "reluctant (不愿的 勉强的)",
    "meaning": "不愿的，勉强的",
    "example": "It looks reluctant."
  },
  {
    "word": "rely",
    "phonetic": "/ri'lai/",
    "root": "rely (依赖 依靠 信赖)",
    "meaning": "依赖，依靠；信赖",
    "example": "I rely it."
  },
  {
    "word": "remain",
    "phonetic": "/ri'mein/",
    "root": "re-(再/重新) + main(主要的)",
    "meaning": "剩下，余留；保持",
    "example": "Please remain seated."
  },
  {
    "word": "remark",
    "phonetic": "/ri'ma:k/",
    "root": "re-(再/重新) + mark(记号标记痕迹)",
    "meaning": "&vi.&n.评论，谈论",
    "example": "Look at the remark."
  },
  {
    "word": "remarkable",
    "phonetic": "/ri'ma:kobl/",
    "root": "remark(陈述话议论) + -able(可...的)",
    "meaning": "异常的，非凡的",
    "example": "It looks remarkable."
  },
  {
    "word": "remedy",
    "phonetic": "/'remidi/",
    "root": "remedy (&vt.治疗 补救)",
    "meaning": "&vt.治疗；补救",
    "example": "Look at the remedy."
  },
  {
    "word": "remember",
    "phonetic": "/ri'membɔ/",
    "root": "re-(再/重新) + member(成员)",
    "meaning": "记得，想起；记住",
    "example": "I remember your name."
  },
  {
    "word": "remind",
    "phonetic": "/ri'maind/",
    "root": "re-(再/重新) + mind(& v 思想想法关心介意)",
    "meaning": "提醒，使想起",
    "example": "We remind it."
  },
  {
    "word": "remote",
    "phonetic": "/ri'mout/",
    "root": "remote (相隔很远的 冷淡的)",
    "meaning": "相隔很远的；冷淡的",
    "example": "It looks remote."
  },
  {
    "word": "removal",
    "phonetic": "/ri'mu:və l/",
    "root": "removal (移动 迁移 除掉)",
    "meaning": "移动；迁移；除掉",
    "example": "Look at the removal."
  },
  {
    "word": "remove",
    "phonetic": "/ri'mu:v/",
    "root": "re-(再/重新) + move(移动 搬动 搬家)",
    "meaning": "移动，搬开；脱掉",
    "example": "I remove it."
  },
  {
    "word": "render",
    "phonetic": "/'rendə/",
    "root": "render (表示 给予 使得)",
    "meaning": "表示，给予；使得",
    "example": "You can render it."
  },
  {
    "word": "renew",
    "phonetic": "/ri'nju:/",
    "root": "re-(再/重新) + new(新的)",
    "meaning": "使更新 vi.更新",
    "example": "We renew it."
  },
  {
    "word": "rent",
    "phonetic": "/rent/",
    "root": "rent (租金 租 vi.出租)",
    "meaning": "租金，租 vi.出租",
    "example": "I can see the rent."
  },
  {
    "word": "repair",
    "phonetic": "/ri'peə/",
    "root": "re-(再/重新) + pair(一对 一双)",
    "meaning": "&n.修理，修补",
    "example": "I can see the repair."
  },
  {
    "word": "repeat",
    "phonetic": "/ri'pi:t/",
    "root": "repeat (重说 重做 n.重复)",
    "meaning": "重说，重做 n.重复",
    "example": "Please repeat it."
  },
  {
    "word": "repeatedly",
    "phonetic": "/ri'pi:tidli/",
    "root": "repeatedly (重复地 一再)",
    "meaning": "重复地； 一再",
    "example": "He ran repeatedly."
  },
  {
    "word": "repetition",
    "phonetic": "/repi'tifən/",
    "root": "re-(再/重新) + petition(请愿 vt.向 …请愿)",
    "meaning": "重复，反复",
    "example": "I can see the repetition."
  },
  {
    "word": "reply",
    "phonetic": "/ri'plai/",
    "root": "reply (&n.回答 答复)",
    "meaning": "&n.回答，答复",
    "example": "This is the reply."
  },
  {
    "word": "report",
    "phonetic": "/ri'pɔ :t/",
    "root": "re-(再/重新) + port(港口码头)",
    "meaning": "&vi.报告；汇报",
    "example": "Look at the report."
  },
  {
    "word": "reporter",
    "phonetic": "/ri'pɔ :tə/",
    "root": "re-(再/重新) + porter(（火车站或旅馆处的）搬运)",
    "meaning": "记者，通讯员",
    "example": "I can see the reporter."
  },
  {
    "word": "represent",
    "phonetic": "/repri'zent/",
    "root": "re-(再/重新) + present(/gift / gift)",
    "meaning": "描绘；代表；象征",
    "example": "I represent it."
  },
  {
    "word": "representative",
    "phonetic": "/repri'zentətiv/",
    "root": "represent(代表) + -ative(有...性质的)",
    "meaning": "代表性的 n. 代表 reproduce/ ri:prə'dju:s/ vt.&vi.繁殖，生殖",
    "example": "I can see the representative."
  },
  {
    "word": "republic",
    "phonetic": "/ri'pAblik/",
    "root": "re-(再/重新) + public(公共的公众的)",
    "meaning": "共和国，共和政体",
    "example": "Look at the republic."
  },
  {
    "word": "reputation",
    "phonetic": "/repju(:)'teifon/",
    "root": "reputation (名誉 名声 好名声)",
    "meaning": "名誉，名声；好名声",
    "example": "I can see the reputation."
  },
  {
    "word": "request",
    "phonetic": "/ri'kwest/",
    "root": "re-(再/重新) + quest(寻找 vi.追求)",
    "meaning": "&v.请求，要求",
    "example": "I like the request."
  },
  {
    "word": "require",
    "phonetic": "/ri'kwaiə/",
    "root": "require (需要 要求 命令)",
    "meaning": "需要；要求，命令",
    "example": "We require it."
  },
  {
    "word": "requirement",
    "phonetic": "/ri'kwaiɔmont/",
    "root": "require(需求要求) + -ment(名词（行为/结果）)",
    "meaning": "需要；要求",
    "example": "I like the requirement."
  },
  {
    "word": "rescue",
    "phonetic": "/'reskju:/",
    "root": "rescue (&n.援救 营救)",
    "meaning": "&n.援救，营救",
    "example": "Please rescue it."
  },
  {
    "word": "resemble",
    "phonetic": "/ri'zembl/",
    "root": "resemble (像 类似)",
    "meaning": "像，类似",
    "example": "Please resemble it."
  },
  {
    "word": "reserve",
    "phonetic": "/ri'zɔ :v/",
    "root": "re-(再/重新) + serve(上（酒菜等）开（饭）服务)",
    "meaning": "储备，保留；预定",
    "example": "Look at the reserve."
  },
  {
    "word": "residence",
    "phonetic": "/'rezidons/",
    "root": "residence (居住 驻扎 住处)",
    "meaning": "居住；驻扎；住处",
    "example": "This is the residence."
  },
  {
    "word": "resident",
    "phonetic": "/'rezidont/",
    "root": "resident (居住的 n.居民)",
    "meaning": "居住的 n.居民",
    "example": "It is very resident."
  },
  {
    "word": "resign",
    "phonetic": "/ri'zain/",
    "root": "re-(再/重新) + sign(标记 符号 痕迹)",
    "meaning": "放弃 vi.辞职",
    "example": "I resign it."
  },
  {
    "word": "resist",
    "phonetic": "/ri'zist/",
    "root": "resist (&vi.抵抗 抵制)",
    "meaning": "&vi.抵抗，抵制",
    "example": "You can resist it."
  },
  {
    "word": "resistance",
    "phonetic": "/ri'zistəns/",
    "root": "resist(抵抗挡开) + -ance(名词（性质/状态）)",
    "meaning": "抵抗；抵制；抵抗力",
    "example": "I can see the resistance."
  },
  {
    "word": "resistant",
    "phonetic": "/ri'zistənt/",
    "root": "resist(抵抗挡开) + -ant(...的/人/物)",
    "meaning": "抵抗的，反抗的",
    "example": "This is very resistant."
  },
  {
    "word": "resolution",
    "phonetic": "/rezə'lju:ʃən/",
    "root": "re-(再/重新) + solution(解决 解答 溶解)",
    "meaning": "坚决，坚定；决定",
    "example": "Look at the resolution."
  },
  {
    "word": "resolve",
    "phonetic": "/ri'zɔ lv/",
    "root": "re-(再/重新) + solve(解决 解答)",
    "meaning": "解决；决心 n.决心",
    "example": "I resolve it."
  },
  {
    "word": "resort",
    "phonetic": "/ri'zɔ :t/",
    "root": "re-(再/重新) + sort(种类 类别 vt.整理)",
    "meaning": "&n.求助，凭借；诉诸于(+to武力等)",
    "example": "We resort it."
  },
  {
    "word": "respectively",
    "phonetic": "/ris'pektivli/",
    "root": "respectively (各自地 分别地)",
    "meaning": "各自地，分别地",
    "example": "He ran respectively."
  },
  {
    "word": "respond",
    "phonetic": "/ris'pɔnd/",
    "root": "respond (作答 响应)",
    "meaning": "作答；响应",
    "example": "We respond it."
  },
  {
    "word": "response",
    "phonetic": "/ris'pɔns/",
    "root": "response (作答 回答 响应)",
    "meaning": "作答，回答；响应",
    "example": "I can see the response."
  },
  {
    "word": "restless",
    "phonetic": "/'restlis/",
    "root": "rest(休息) + -less(无...的)",
    "meaning": "不安定的，焦虑的",
    "example": "This is very restless."
  },
  {
    "word": "restore",
    "phonetic": "/ris'tɔ :/",
    "root": "re-(再/重新) + store((美)商店 大百货公司)",
    "meaning": "恢复；归还；修补",
    "example": "You can restore it."
  },
  {
    "word": "restrain",
    "phonetic": "/ris'trein/",
    "root": "re-(再/重新) + strain(拉紧 vi.尽力 swa)",
    "meaning": "抑制，遏制；限制",
    "example": "I restrain it."
  },
  {
    "word": "restraint",
    "phonetic": "/ris'treint/",
    "root": "restraint (抑制 遏制 克制)",
    "meaning": "抑制；遏制；克制",
    "example": "Look at the restraint."
  },
  {
    "word": "restrict",
    "phonetic": "/ris'trikt/",
    "root": "re-(再/重新) + strict(严格的严密的)",
    "meaning": "限制，限定，约束",
    "example": "I restrict it."
  },
  {
    "word": "resume",
    "phonetic": "/ri'zju:m/",
    "root": "resume (恢复 重新开始)",
    "meaning": "恢复；重新开始",
    "example": "We resume it."
  },
  {
    "word": "retain",
    "phonetic": "/ri'tein/",
    "root": "retain (保持 保留 保有)",
    "meaning": "保持，保留，保有",
    "example": "We retain it."
  },
  {
    "word": "retire",
    "phonetic": "/ri'taiɔ/",
    "root": "re-(再/重新) + tire(使疲劳)",
    "meaning": "退下；引退；就寝",
    "example": "Please retire it."
  },
  {
    "word": "retreat",
    "phonetic": "/ri'tri:t/",
    "root": "re-(再/重新) + treat(治疗对待)",
    "meaning": "(被迫)退却，后退",
    "example": "Please retreat it."
  },
  {
    "word": "reveal",
    "phonetic": "/ri'vi:l/",
    "root": "re-(再/重新) + veal(（食用）小牛肉)",
    "meaning": "展现；揭示，揭露",
    "example": "We reveal it."
  },
  {
    "word": "reverse",
    "phonetic": "/ri'və :s/",
    "root": "re-(再/重新) + verse(诗 韵文 诗行)",
    "meaning": "颠倒，翻转 n.背面",
    "example": "You can reverse it."
  },
  {
    "word": "review",
    "phonetic": "/ri'vju:/",
    "root": "re-(再/重新) + view(看法 见解 风景 景色)",
    "meaning": "再检查 n.复习",
    "example": "I review it."
  },
  {
    "word": "revise",
    "phonetic": "/ri'vaiz/",
    "root": "revise (修订 校订 修改)",
    "meaning": "修订，校订；修改",
    "example": "I revise it."
  },
  {
    "word": "revolt",
    "phonetic": "/ri'vəult/",
    "root": "re-(再/重新) + volt(伏特 伏)",
    "meaning": "&n.反抗，造反",
    "example": "I revolt it."
  },
  {
    "word": "revolution",
    "phonetic": "/revə'lu:ʃən/",
    "root": "revolution (革命 旋转 绕转)",
    "meaning": "革命；旋转，绕转",
    "example": "I can see the revolution."
  },
  {
    "word": "revolutionary",
    "phonetic": "/revə'lu:fonori/",
    "root": "revolution(革命变革) + -ary(...的/场所)",
    "meaning": "革命的 n.革命者",
    "example": "It is revolutionary."
  },
  {
    "word": "reward",
    "phonetic": "/ri'wɔ :d/",
    "root": "re-(再/重新) + ward(保卫 看护 病房 收容所)",
    "meaning": "报答；报酬 vt.报答",
    "example": "I like the reward."
  },
  {
    "word": "rhythm",
    "phonetic": "/'riðom/",
    "root": "rhythm (韵律 格律 节奏)",
    "meaning": "韵律，格律；节奏",
    "example": "This is the rhythm."
  },
  {
    "word": "rib",
    "phonetic": "/rib/",
    "root": "rib (肋 肋骨)",
    "meaning": "肋，肋骨",
    "example": "I like the rib."
  },
  {
    "word": "ribbon",
    "phonetic": "/'ribɔn/",
    "root": "ribbon (缎带 丝带 带)",
    "meaning": "缎带，丝带；带",
    "example": "This is the ribbon."
  },
  {
    "word": "rid",
    "phonetic": "/rid/",
    "root": "rid (使摆脱 使去掉)",
    "meaning": "使摆脱，使去掉",
    "example": "We rid it."
  },
  {
    "word": "ridge",
    "phonetic": "/rid3/",
    "root": "ridge (脊 岭 山脉 垄)",
    "meaning": "脊；岭，山脉；垄",
    "example": "I like the ridge."
  },
  {
    "word": "ridiculous",
    "phonetic": "/ri'dikjuləas/",
    "root": "ridiculous (荒谬的 可笑的)",
    "meaning": "荒谬的，可笑的",
    "example": "It is ridiculous."
  },
  {
    "word": "rifle",
    "phonetic": "/'raifl/",
    "root": "rifle (步枪 来复枪)",
    "meaning": "步枪，来复枪",
    "example": "Look at the rifle."
  },
  {
    "word": "rigid",
    "phonetic": "/'rid3id/",
    "root": "rigid (刚硬的 僵硬的)",
    "meaning": "刚硬的；僵硬的",
    "example": "It is rigid."
  },
  {
    "word": "ripe",
    "phonetic": "/raip/",
    "root": "ripe (熟的 时机成熟的)",
    "meaning": "熟的；时机成熟的",
    "example": "It is very ripe."
  },
  {
    "word": "risk",
    "phonetic": "/risk/",
    "root": "risk (风险 危险 冒险)",
    "meaning": "风险，危险，冒险",
    "example": "I like the risk."
  },
  {
    "word": "rival",
    "phonetic": "/'raivə l/",
    "root": "rival (竞争者 a.竞争的)",
    "meaning": "竞争者 a.竞争的",
    "example": "This is the rival."
  },
  {
    "word": "roar",
    "phonetic": "/rɔ :/",
    "root": "roar (吼叫 呼喊 n.吼)",
    "meaning": "吼叫；呼喊 n.吼",
    "example": "You can roar it."
  },
  {
    "word": "roast",
    "phonetic": "/rɔust/",
    "root": "roast (&vi.烤 炙 烘)",
    "meaning": "&vi.烤，炙，烘",
    "example": "We roast it."
  },
  {
    "word": "robot",
    "phonetic": "/'roubɔt/",
    "root": "robot (机器人 自动机)",
    "meaning": "机器人； 自动机",
    "example": "This is the robot."
  },
  {
    "word": "rocket",
    "phonetic": "/'rɔkit/",
    "root": "rocket (火箭 火箭发动机)",
    "meaning": "火箭，火箭发动机",
    "example": "Look at the rocket."
  },
  {
    "word": "rod",
    "phonetic": "/rɔd/",
    "root": "rod (杆 竿 棒)",
    "meaning": "杆，竿，棒",
    "example": "I like the rod."
  },
  {
    "word": "roll",
    "phonetic": "/rɔul/",
    "root": "roll (&vt.滚动 转动)",
    "meaning": "&vt.滚动；转动",
    "example": "We roll it."
  },
  {
    "word": "roller",
    "phonetic": "/'roulə/",
    "root": "roll(滚动 打滚 n. 面包圈) + -er(人/物/工具)",
    "meaning": "滚柱，滚筒，滚轴",
    "example": "This is the roller."
  },
  {
    "word": "ooman",
    "phonetic": "/'rəumən/",
    "root": "ooman (古罗马人 a.罗马的)",
    "meaning": "古罗马人 a.罗马的",
    "example": "This is the ooman."
  },
  {
    "word": "romantic",
    "phonetic": "/rou'mentik/",
    "root": "romantic (浪漫的 传奇的)",
    "meaning": "浪漫的；传奇的",
    "example": "This is very romantic."
  },
  {
    "word": "rotary",
    "phonetic": "/'routori/",
    "root": "rot(烂 腐败) + -ary(...的/场所)",
    "meaning": "旋转的，转动的",
    "example": "This is very rotary."
  },
  {
    "word": "rotate",
    "phonetic": "/rəu'teit/",
    "root": "rotate (旋转 vt.使旋转)",
    "meaning": "旋转 vt.使旋转",
    "example": "Please rotate it."
  },
  {
    "word": "rotation",
    "phonetic": "/rəu'teiʃɔn/",
    "root": "rot(烂 腐败) + -ation(名词后缀（行为/状态）)",
    "meaning": "旋转，转动；循环",
    "example": "This is the rotation."
  },
  {
    "word": "rotten",
    "phonetic": "/'rɔtn/",
    "root": "rotten (腐烂的 发臭的)",
    "meaning": "腐烂的，发臭的",
    "example": "It looks rotten."
  },
  {
    "word": "rough",
    "phonetic": "/rAf/",
    "root": "rough (表面不平的 粗略的)",
    "meaning": "表面不平的；粗略的",
    "example": "This is very rough."
  },
  {
    "word": "rouse",
    "phonetic": "/rauz/",
    "root": "rouse (唤醒 唤起 惊起)",
    "meaning": "唤醒，唤起；惊起",
    "example": "You can rouse it."
  },
  {
    "word": "route",
    "phonetic": "/ru:t/",
    "root": "route (路 路线 路程)",
    "meaning": "路，路线，路程",
    "example": "I can see the route."
  },
  {
    "word": "routine",
    "phonetic": "/ru:'ti:n/",
    "root": "routine (例行公事 a.日常的)",
    "meaning": "例行公事 a.日常的",
    "example": "Look at the routine."
  },
  {
    "word": "row",
    "phonetic": "/rəu/",
    "root": "row ((一)排 (一)行)",
    "meaning": "(一)排，(一)行",
    "example": "This is the row."
  },
  {
    "word": "royal",
    "phonetic": "/'rɔ iol/",
    "root": "royal (王的 皇家的)",
    "meaning": "王的；皇家的",
    "example": "It is royal."
  },
  {
    "word": "rug",
    "phonetic": "/rg/",
    "root": "rug (小地毯 毛毯)",
    "meaning": "小地毯；毛毯",
    "example": "Look at the rug."
  },
  {
    "word": "rural",
    "phonetic": "/'ruərə l/",
    "root": "rural (农村的 田园的)",
    "meaning": "农村的，田园的",
    "example": "It looks rural."
  },
  {
    "word": "rush",
    "phonetic": "/rAʃ/",
    "root": "rush (冲 奔 vt.催促)",
    "meaning": "冲，奔 vt.催促",
    "example": "I rush it."
  },
  {
    "word": "rust",
    "phonetic": "/rAst/",
    "root": "rust (锈 vi.生锈 氧化)",
    "meaning": "锈 vi.生锈，氧化",
    "example": "Look at the rust."
  },
  {
    "word": "sack",
    "phonetic": "/sæk/",
    "root": "sack (袋 麻袋 开除)",
    "meaning": "袋，麻袋；开除",
    "example": "This is the sack."
  },
  {
    "word": "sacrifice",
    "phonetic": "/'sækrifais/",
    "root": "sacrifice (&vt.牺牲 南祭)",
    "meaning": "&vt.牺牲；南祭",
    "example": "We sacrifice it."
  },
  {
    "word": "saddle",
    "phonetic": "/'sædl/",
    "root": "saddle (鞍子 马鞍)",
    "meaning": "鞍子，马鞍",
    "example": "I like the saddle."
  },
  {
    "word": "sail",
    "phonetic": "/seil/",
    "root": "sail (帆 船 vi.航行)",
    "meaning": "帆；船 vi.航行",
    "example": "I can see the sail."
  },
  {
    "word": "sake",
    "phonetic": "/seik/",
    "root": "sake (缘故 理由)",
    "meaning": "缘故，理由",
    "example": "Look at the sake."
  },
  {
    "word": "sample",
    "phonetic": "/'sa:mpl/",
    "root": "sample (样品 实例 标本)",
    "meaning": "样品；实例，标本",
    "example": "This is the sample."
  },
  {
    "word": "satellite",
    "phonetic": "/'sætolait/",
    "root": "词根 sat(足够)",
    "meaning": "卫星；人造卫星",
    "example": "I like the satellite."
  },
  {
    "word": "satisfactory",
    "phonetic": "/sætis'fæktəri/",
    "root": "词根 sat(足够)",
    "meaning": "令人满意的，良好的 saucer/'sɔ :sə/ n.茶托，浅碟",
    "example": "It looks satisfactory."
  },
  {
    "word": "sausage",
    "phonetic": "/'sɔsid3/",
    "root": "sausage (香肠 腊肠)",
    "meaning": "香肠，腊肠",
    "example": "I like the sausage."
  },
  {
    "word": "saw",
    "phonetic": "/sɔ :/",
    "root": "saw (锯子 vt.锯 锯开)",
    "meaning": "锯子 vt.锯，锯开",
    "example": "I can see the saw."
  },
  {
    "word": "say",
    "phonetic": "/sei/",
    "root": "say (比如说[用于举例])",
    "meaning": "比如说[用于举例]",
    "example": "Please say it again."
  },
  {
    "word": "scale",
    "phonetic": "/skeil/",
    "root": "scale (天平 磅秤 秤)",
    "meaning": "天平，磅秤，秤",
    "example": "This is the scale."
  },
  {
    "word": "scan",
    "phonetic": "/skæn/",
    "root": "scan (细看 浏览 扫描)",
    "meaning": "细看；浏览；扫描",
    "example": "We scan it."
  },
  {
    "word": "scarcely",
    "phonetic": "/'skeəsli/",
    "root": "scarcely (仅仅 几乎不)",
    "meaning": "仅仅；几乎不",
    "example": "He did it scarcely."
  },
  {
    "word": "scatter",
    "phonetic": "/'skætə/",
    "root": "scatter (使消散 撒 散播)",
    "meaning": "使消散；撒；散播",
    "example": "You can scatter it."
  },
  {
    "word": "scenery",
    "phonetic": "/'si:nɔri/",
    "root": "scenery (舞台布景 风景)",
    "meaning": "舞台布景；风景",
    "example": "I like the scenery."
  },
  {
    "word": "schedule",
    "phonetic": "/'fedju:l/",
    "root": "schedule (时间表 计划表)",
    "meaning": "时间表；计划表",
    "example": "I like the schedule."
  },
  {
    "word": "scheme",
    "phonetic": "/ski:m/",
    "root": "scheme (计划 规划 诡计)",
    "meaning": "计划，规划；诡计",
    "example": "I can see the scheme."
  },
  {
    "word": "scholar",
    "phonetic": "/'skɔ lə/",
    "root": "scholar (学者(尤指文学方面))",
    "meaning": "学者(尤指文学方面)",
    "example": "This is the scholar."
  },
  {
    "word": "scientific",
    "phonetic": "/saiən'tifik/",
    "root": "词根 sci(知道)",
    "meaning": "科学(上)的",
    "example": "This is very scientific."
  },
  {
    "word": "scissors",
    "phonetic": "/'sizɔz/",
    "root": "词根 sci(知道)",
    "meaning": "剪刀，剪子",
    "example": "I like the scissors."
  },
  {
    "word": "score",
    "phonetic": "/skɔ :/",
    "root": "score (得分 比数 成绩)",
    "meaning": "得分，比数，成绩",
    "example": "This is the score."
  },
  {
    "word": "scout",
    "phonetic": "/skaut/",
    "root": "scout (侦察员 侦察机)",
    "meaning": "侦察员，侦察机",
    "example": "This is the scout."
  },
  {
    "word": "scrape",
    "phonetic": "/skreip/",
    "root": "scrape (&vi.&n.刮 擦)",
    "meaning": "&vi.&n.刮，擦",
    "example": "I scrape it."
  },
  {
    "word": "scratch",
    "phonetic": "/skrætʃ/",
    "root": "scratch (&vi.&n.搔 抓)",
    "meaning": "&vi.&n.搔；抓",
    "example": "You can scratch it."
  },
  {
    "word": "screw",
    "phonetic": "/skru:/",
    "root": "screw (螺旋 螺丝 vt.拧紧)",
    "meaning": "螺旋，螺丝 vt.拧紧",
    "example": "Look at the screw."
  },
  {
    "word": "seal",
    "phonetic": "/'si:l/",
    "root": "seal (封蜡 印记 vt.封)",
    "meaning": "封蜡；印记 vt.封",
    "example": "I can see the seal."
  },
  {
    "word": "secondary",
    "phonetic": "/'sekɔndəri/",
    "root": "second(&adj 第二(的)) + -ary(...的/场所)",
    "meaning": "第二的；次要的",
    "example": "It is very secondary."
  },
  {
    "word": "secretary",
    "phonetic": "/'sekrotri/",
    "root": "secret(秘密) + -ary(...的/场所)",
    "meaning": "秘书；书记；大臣",
    "example": "Look at the secretary."
  },
  {
    "word": "section",
    "phonetic": "/'sekʃon/",
    "root": "section (切片 一段 部门)",
    "meaning": "切片； 一段；部门",
    "example": "I can see the section."
  },
  {
    "word": "secure",
    "phonetic": "/si'kjuə/",
    "root": "secure (安心的 安全的)",
    "meaning": "安心的；安全的",
    "example": "It is secure."
  },
  {
    "word": "security",
    "phonetic": "/si'kjuɔriti/",
    "root": "security (安全 安全感)",
    "meaning": "安全，安全感",
    "example": "Look at the security."
  },
  {
    "word": "seed",
    "phonetic": "/si:d/",
    "root": "seed (种(子) 籽 萌芽)",
    "meaning": "种(子),籽，萌芽",
    "example": "I can see the seed."
  },
  {
    "word": "seek",
    "phonetic": "/si:k/",
    "root": "seek (寻找 探索 试图)",
    "meaning": "寻找，探索；试图",
    "example": "I seek it."
  },
  {
    "word": "seize",
    "phonetic": "/si:z/",
    "root": "seize (抓住 逮捕 夺取)",
    "meaning": "抓住，逮捕；夺取",
    "example": "You can seize it."
  },
  {
    "word": "semiconductor",
    "phonetic": "/semikon'dAktə/",
    "root": "semi-(半) + conductor(管理人指导者（车上的）售)",
    "meaning": "半导体",
    "example": "I can see the semiconductor."
  },
  {
    "word": "senate",
    "phonetic": "/senit/",
    "root": "senate (参议院 上院)",
    "meaning": "参议院，上院",
    "example": "This is the senate."
  },
  {
    "word": "senior",
    "phonetic": "/'si:njə/",
    "root": "senior (年少的 地位较高的)",
    "meaning": "年少的；地位较高的",
    "example": "It is very senior."
  },
  {
    "word": "sensible",
    "phonetic": "/'sensɔbl/",
    "root": "词根 sens(感觉)",
    "meaning": "感觉得到的；明智的",
    "example": "This is very sensible."
  },
  {
    "word": "sensitive",
    "phonetic": "/'sensitiv/",
    "root": "词根 sens(感觉)",
    "meaning": "敏感的；灵敏的",
    "example": "It looks sensitive."
  },
  {
    "word": "separate",
    "phonetic": "/'sepəreit,'sepərit/",
    "root": "separate (分离的 个别的)",
    "meaning": "分离的；个别的",
    "example": "Please separate it."
  },
  {
    "word": "sequence",
    "phonetic": "/'si:kwəns/",
    "root": "sequence (连续 继续 次序)",
    "meaning": "连续，继续；次序",
    "example": "I can see the sequence."
  },
  {
    "word": "series",
    "phonetic": "/'siɔri:z/",
    "root": "series (连续 系列 丛书)",
    "meaning": "连续，系列；丛书",
    "example": "I like the series."
  },
  {
    "word": "serve",
    "phonetic": "/sɔ :v/",
    "root": "serve (为 …服务 招待)",
    "meaning": "为 …服务；招待",
    "example": "Please serve it."
  },
  {
    "word": "session",
    "phonetic": "/'seʃɔn/",
    "root": "词根 sess(坐)",
    "meaning": "会议， 一段时间",
    "example": "This is the session."
  },
  {
    "word": "setting",
    "phonetic": "/'setiŋ/",
    "root": "setting (安装 调整 环境)",
    "meaning": "安装，调整；环境",
    "example": "Look at the setting."
  },
  {
    "word": "settle",
    "phonetic": "/'setl/",
    "root": "settle (安排 安放 调停)",
    "meaning": "安排；安放；调停",
    "example": "Please settle it."
  },
  {
    "word": "settlement",
    "phonetic": "/'setlmənt/",
    "root": "settle(安家定居) + -ment(名词（行为/结果）)",
    "meaning": "解决；殖民，殖民地",
    "example": "I can see the settlement."
  },
  {
    "word": "severe",
    "phonetic": "/si'viə/",
    "root": "severe (严格的 严厉的)",
    "meaning": "严格的；严厉的",
    "example": "It is very severe."
  },
  {
    "word": "sew",
    "phonetic": "/sɔu/",
    "root": "sew (缝制 vi.缝纫)",
    "meaning": "缝制 vi.缝纫",
    "example": "We sew it."
  },
  {
    "word": "shade",
    "phonetic": "/ʃeid/",
    "root": "shade (荫 遮光物 vi.荫蔽)",
    "meaning": "荫；遮光物 vi.荫蔽",
    "example": "I can see the shade."
  },
  {
    "word": "shave",
    "phonetic": "/ʃeiv/",
    "root": "shave (剃 刮 vi.修 面)",
    "meaning": "剃 ， 刮 vi.修 面",
    "example": "Please shave it."
  },
  {
    "word": "shear",
    "phonetic": "/fiə/",
    "root": "shear (剪 剥夺 vi.剪)",
    "meaning": "剪；剥夺 vi.剪",
    "example": "We shear it."
  },
  {
    "word": "shed",
    "phonetic": "/ʃed/",
    "root": "shed (流出 散发 脱落)",
    "meaning": "流出；散发；脱落",
    "example": "I shed it."
  },
  {
    "word": "sheet",
    "phonetic": "/Ji:t/",
    "root": "sheet (被单 纸张 薄板)",
    "meaning": "被单；纸张；薄板",
    "example": "I like the sheet."
  },
  {
    "word": "shelf",
    "phonetic": "/ʃelf/",
    "root": "shelf (搁板 架子)",
    "meaning": "搁板，架子",
    "example": "This is the shelf."
  },
  {
    "word": "shelter",
    "phonetic": "/'ʃeltə/",
    "root": "shelter (隐蔽处 掩蔽 庇护)",
    "meaning": "隐蔽处；掩蔽，庇护",
    "example": "I can see the shelter."
  },
  {
    "word": "shield",
    "phonetic": "/Ji:ld/",
    "root": "shield (盾 防护物 vt.保护)",
    "meaning": "盾；防护物 vt.保护",
    "example": "I can see the shield."
  },
  {
    "word": "shift",
    "phonetic": "/fift/",
    "root": "shift (替换 转移 n.转换)",
    "meaning": "替换，转移 n.转换",
    "example": "You can shift it."
  },
  {
    "word": "shiver",
    "phonetic": "/'fivə/",
    "root": "shiver (颤抖 哆嗦 n.冷颤)",
    "meaning": "颤抖，哆嗦 n.冷颤",
    "example": "Please shiver it."
  },
  {
    "word": "shoot",
    "phonetic": "/ʃu:t/",
    "root": "shoot (发射 射中 n.发芽)",
    "meaning": "发射；射中 n.发芽",
    "example": "Please shoot it."
  },
  {
    "word": "shore",
    "phonetic": "/ʃɔ :/",
    "root": "shore (滨 岸)",
    "meaning": "滨，岸",
    "example": "I can see the shore."
  },
  {
    "word": "shortage",
    "phonetic": "/'fɔ :tid3/",
    "root": "short(短的) + -age(名词（行为/状态）)",
    "meaning": "不足，缺少，不足额",
    "example": "I like the shortage."
  },
  {
    "word": "shortly",
    "phonetic": "/'ʃɔ :tli/",
    "root": "short(短的) + -ly(副词（...地）)",
    "meaning": "立刻；简短地",
    "example": "She spoke shortly."
  },
  {
    "word": "shot",
    "phonetic": "/ʃɔt/",
    "root": "shot (发射 弹丸 射门)",
    "meaning": "发射；弹丸；射门",
    "example": "This is the shot."
  },
  {
    "word": "shower",
    "phonetic": "/'fouɔ,'fauə/",
    "root": "show(展示给……看) + -er(人/物/工具)",
    "meaning": "阵雨；(一)阵；淋浴",
    "example": "This is the shower."
  },
  {
    "word": "shriek",
    "phonetic": "/ʃri:k/",
    "root": "shriek (尖声喊叫 n.尖叫声)",
    "meaning": "尖声喊叫 n.尖叫声",
    "example": "You can shriek it."
  },
  {
    "word": "sideways",
    "phonetic": "/'saidweiz/",
    "root": "词根 sid(坐)",
    "meaning": "斜着，斜向一边地",
    "example": "He ran sideways."
  },
  {
    "word": "sightseeing",
    "phonetic": "/'saitsi:iŋ/",
    "root": "sightseeing (观光 游览)",
    "meaning": "观光，游览",
    "example": "Look at the sightseeing."
  },
  {
    "word": "sign",
    "phonetic": "/sain/",
    "root": "sign (符号 招牌 n.签名)",
    "meaning": "符号；招牌 n.签名",
    "example": "I can see the sign."
  },
  {
    "word": "signal",
    "phonetic": "/'signə l/",
    "root": "sign(标记 符号 痕迹) + -al(...的)",
    "meaning": "信号 vi.发信号",
    "example": "Look at the signal."
  },
  {
    "word": "signature",
    "phonetic": "/'signitʃə/",
    "root": "词根 sign(标记)",
    "meaning": "署名，签字，签名",
    "example": "Look at the signature."
  },
  {
    "word": "significance",
    "phonetic": "/sig'nifikɔns/",
    "root": "词根 sign(标记)",
    "meaning": "意义，意味；重要性",
    "example": "I like the significance."
  },
  {
    "word": "significant",
    "phonetic": "/sig'nifikont/",
    "root": "词根 sign(标记)",
    "meaning": "有意义的；重要的",
    "example": "I like the significant."
  },
  {
    "word": "silence",
    "phonetic": "/'sailəns/",
    "root": "silence (沉默 vt.使沉默)",
    "meaning": "沉默 vt.使沉默",
    "example": "I can see the silence."
  },
  {
    "word": "silent",
    "phonetic": "/'sailont/",
    "root": "silent (沉默的 寂静无声的)",
    "meaning": "沉默的；寂静无声的",
    "example": "This is very silent."
  },
  {
    "word": "silk",
    "phonetic": "/silk/",
    "root": "silk (蚕丝 丝 丝织品)",
    "meaning": "蚕丝，丝，丝织品",
    "example": "I can see the silk."
  },
  {
    "word": "silly",
    "phonetic": "/'sili/",
    "root": "silly (傻的 愚蠢的)",
    "meaning": "傻的，愚蠢的",
    "example": "It is silly."
  },
  {
    "word": "silver",
    "phonetic": "/'silvə/",
    "root": "silver (银 银子 银器)",
    "meaning": "银；银子；银器",
    "example": "I can see the silver."
  },
  {
    "word": "similar",
    "phonetic": "/'similə/",
    "root": "词根 simil(相似)",
    "meaning": "相似的，类似的",
    "example": "It is similar."
  },
  {
    "word": "similarly",
    "phonetic": "/'similoli/",
    "root": "similar(相似的像) + -ly(副词（...地）)",
    "meaning": "类似地，相似地",
    "example": "He did it similarly."
  },
  {
    "word": "simplicity",
    "phonetic": "/sim'plisiti/",
    "root": "simplicity (简单 简易 朴素)",
    "meaning": "简单，简易；朴素",
    "example": "I can see the simplicity."
  },
  {
    "word": "simplify",
    "phonetic": "/'simplifai/",
    "root": "simplify (简化 使单纯)",
    "meaning": "简化，使单纯",
    "example": "We simplify it."
  },
  {
    "word": "simply",
    "phonetic": "/'simpli/",
    "root": "simply (简单地 朴素地)",
    "meaning": "简单地；朴素地",
    "example": "They worked simply."
  },
  {
    "word": "sincere",
    "phonetic": "/sin'siə/",
    "root": "sincere (真诚的 真挚的)",
    "meaning": "真诚的；真挚的",
    "example": "This is very sincere."
  },
  {
    "word": "singular",
    "phonetic": "/'siŋgjulə/",
    "root": "singular (单一的 非凡的)",
    "meaning": "单一的；非凡的",
    "example": "It is singular."
  },
  {
    "word": "site",
    "phonetic": "/sait/",
    "root": "site (地点 地基 场所)",
    "meaning": "地点，地基；场所",
    "example": "I like the site."
  },
  {
    "word": "sketch",
    "phonetic": "/sketf/",
    "root": "sketch (略图 速写 概略)",
    "meaning": "略图；速写；概略",
    "example": "Look at the sketch."
  },
  {
    "word": "skilled",
    "phonetic": "/skild/",
    "root": "skilled (有技能的 熟练的)",
    "meaning": "有技能的，熟练的",
    "example": "It is very skilled."
  },
  {
    "word": "skillful",
    "phonetic": "/'skilful/",
    "root": "skill(技能技巧) + -ful(充满...的)",
    "meaning": "灵巧的，娴熟的",
    "example": "It is very skillful."
  },
  {
    "word": "skim",
    "phonetic": "/skim/",
    "root": "skim (掠过 擦过 略读)",
    "meaning": "掠过，擦过；略读",
    "example": "I skim it."
  },
  {
    "word": "slam",
    "phonetic": "/slæm/",
    "root": "slam (使劲关 砰地放下)",
    "meaning": "使劲关，砰地放下",
    "example": "We slam it."
  },
  {
    "word": "sleeve",
    "phonetic": "/sli:v/",
    "root": "sleeve (袖子 袖套)",
    "meaning": "袖子，袖套",
    "example": "Look at the sleeve."
  },
  {
    "word": "slender",
    "phonetic": "/'slendə/",
    "root": "slender (细长的 微薄的)",
    "meaning": "细长的；微薄的",
    "example": "It is slender."
  },
  {
    "word": "slice",
    "phonetic": "/slais/",
    "root": "slice (薄片 切片 部分)",
    "meaning": "薄片，切片；部分",
    "example": "This is the slice."
  },
  {
    "word": "slide",
    "phonetic": "/slaid/",
    "root": "slide (滑 vt.使滑动 n.滑)",
    "meaning": "滑 vt.使滑动 n.滑",
    "example": "I can see the slide."
  },
  {
    "word": "slippery",
    "phonetic": "/'slipori/",
    "root": "slippery (滑的 使人滑跤的)",
    "meaning": "滑的，使人滑跤的",
    "example": "It is very slippery."
  },
  {
    "word": "slit",
    "phonetic": "/slit/",
    "root": "slit (裂缝 vt.切开 撕开)",
    "meaning": "裂缝 vt.切开，撕开",
    "example": "Look at the slit."
  },
  {
    "word": "slope",
    "phonetic": "/sloup/",
    "root": "slope (倾斜 斜面 vi.倾斜)",
    "meaning": "倾斜；斜面 vi.倾斜",
    "example": "I like the slope."
  },
  {
    "word": "smart",
    "phonetic": "/sma:t/",
    "root": "smart (巧妙的 洒脱的)",
    "meaning": "巧妙的；洒脱的",
    "example": "This is very smart."
  },
  {
    "word": "soak",
    "phonetic": "/souk/",
    "root": "soak (浸 泡 vi.浸泡)",
    "meaning": "浸，泡 vi.浸泡",
    "example": "You can soak it."
  },
  {
    "word": "solar",
    "phonetic": "/'soulə/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "太阳的，日光的",
    "example": "This is very solar."
  },
  {
    "word": "sole",
    "phonetic": "/səul/",
    "root": "sole (脚底 鞋底 袜底)",
    "meaning": "脚底，鞋底，袜底",
    "example": "I can see the sole."
  },
  {
    "word": "solemn",
    "phonetic": "/'sɔ lɔm/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "庄严的；隆重的",
    "example": "It looks solemn."
  },
  {
    "word": "solid",
    "phonetic": "/'sɔ lid/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "固体的 n.固体",
    "example": "It is solid."
  },
  {
    "word": "soluble",
    "phonetic": "/'sɔ ljubl/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "可溶的；可以解决的",
    "example": "It looks soluble."
  },
  {
    "word": "solution",
    "phonetic": "/sə'lju:ʃɔn/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "解决，解答；溶解",
    "example": "I can see the solution."
  },
  {
    "word": "solve",
    "phonetic": "/'sɔ lv/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "解答，解释，解决",
    "example": "Please solve it."
  },
  {
    "word": "somebody",
    "phonetic": "/'sAmbədi/",
    "root": "somebody (某人 有人)",
    "meaning": "某人，有人",
    "example": "This is the somebody."
  },
  {
    "word": "somehow",
    "phonetic": "/'sAmhau/",
    "root": "somehow (由于某种原因)",
    "meaning": "由于某种原因",
    "example": "He did it somehow."
  },
  {
    "word": "sometime",
    "phonetic": "/'sAmtaim/",
    "root": "sometime (在某一时候 从前)",
    "meaning": "在某一时候；从前",
    "example": "She spoke sometime."
  },
  {
    "word": "somewhat",
    "phonetic": "/'sAmwɔt/",
    "root": "somewhat (一点儿 ad.有点)",
    "meaning": "一点儿 ad.有点",
    "example": "Look at the somewhat."
  },
  {
    "word": "sophisticated",
    "phonetic": "/sə'fistikeitid/",
    "root": "sophisticated (老于世故的 高级的 so)",
    "meaning": "老于世故的；高级的 sore/sɔ :/ a.痛的；恼火的 n.疮",
    "example": "It looks sophisticated."
  },
  {
    "word": "sorrow",
    "phonetic": "/'sɔrəu/",
    "root": "sorrow (悲痛 悲哀 悲伤)",
    "meaning": "悲痛，悲哀，悲伤",
    "example": "Look at the sorrow."
  },
  {
    "word": "sort",
    "phonetic": "/sɔ :t/",
    "root": "sort (种类 类别 vt.整理)",
    "meaning": "种类；类别 vt.整理",
    "example": "This is the sort."
  },
  {
    "word": "sound",
    "phonetic": "/saund/",
    "root": "sound (健康的 完好的)",
    "meaning": "健康的；完好的",
    "example": "Please sound it."
  },
  {
    "word": "sour",
    "phonetic": "/'sauə/",
    "root": "sour (酸的 脾气坏的)",
    "meaning": "酸的；脾气坏的",
    "example": "This is very sour."
  },
  {
    "word": "sow",
    "phonetic": "/səu/",
    "root": "sow (播(种) vi.播种)",
    "meaning": "播(种) vi.播种",
    "example": "Please sow it."
  },
  {
    "word": "spacecraft",
    "phonetic": "/'speiskra:ft/",
    "root": "spacecraft (航天器 宇宙飞船)",
    "meaning": "航天器，宇宙飞船",
    "example": "This is the spacecraft."
  },
  {
    "word": "spade",
    "phonetic": "/speid/",
    "root": "spade (铲 铁锹)",
    "meaning": "铲，铁锹",
    "example": "I can see the spade."
  },
  {
    "word": "span",
    "phonetic": "/spæn/",
    "root": "span (跨距 一段时间)",
    "meaning": "跨距； 一段时间",
    "example": "This is the span."
  },
  {
    "word": "spare",
    "phonetic": "/speə/",
    "root": "spare (节约 a.多余的)",
    "meaning": "节约 a.多余的",
    "example": "Please spare it."
  },
  {
    "word": "spark",
    "phonetic": "/spa:k/",
    "root": "spark (火花 火星)",
    "meaning": "火花， 火星",
    "example": "I can see the spark."
  },
  {
    "word": "specialist",
    "phonetic": "/speʃolist/",
    "root": "special(特别的特殊的) + -ist(人（...家/主义者）)",
    "meaning": "专家",
    "example": "I can see the specialist."
  },
  {
    "word": "specialize",
    "phonetic": "/'speʃə laiz/",
    "root": "special(特别的特殊的) + -ize(使...化)",
    "meaning": "成为...专家；专攻",
    "example": "Please specialize it."
  },
  {
    "word": "specific",
    "phonetic": "/spi'sifik/",
    "root": "specific (特有的 具体的)",
    "meaning": "特有的；具体的",
    "example": "It looks specific."
  },
  {
    "word": "specify",
    "phonetic": "/'spesifai/",
    "root": "specify (指定 详细说明)",
    "meaning": "指定，详细说明",
    "example": "We specify it."
  },
  {
    "word": "specimen",
    "phonetic": "/'spesimin/",
    "root": "specimen (样本 标本 样品)",
    "meaning": "样本，标本，样品",
    "example": "Look at the specimen."
  },
  {
    "word": "sphere",
    "phonetic": "/sfiə/",
    "root": "sphere (球 圆体 范围)",
    "meaning": "球，圆体；范围",
    "example": "I can see the sphere."
  },
  {
    "word": "spill",
    "phonetic": "/spil/",
    "root": "spill (使溢出 vi.溢出)",
    "meaning": "使溢出 vi.溢出",
    "example": "I spill it."
  },
  {
    "word": "spin",
    "phonetic": "/spin/",
    "root": "spin (纺 使旋转 n.旋转)",
    "meaning": "纺；使旋转 n.旋转",
    "example": "You can spin it."
  },
  {
    "word": "spite",
    "phonetic": "/spait/",
    "root": "spite (恶意 怨恨 不顾 vt.)",
    "meaning": "恶意，怨恨，不顾 vt.刁难，欺侮",
    "example": "I can see the spite."
  },
  {
    "word": "split",
    "phonetic": "/split/",
    "root": "split (劈开 vi.被劈开 st)",
    "meaning": "劈开 vi.被劈开\tstress/stres/ n.压力；重音 vt.着重",
    "example": "You can split it."
  },
  {
    "word": "spoil",
    "phonetic": "/spɔ il/",
    "root": "spoil (损坏 糟蹋 宠坏 str)",
    "meaning": "损坏，糟蹋；宠坏\tstretch/ stret/ vt.伸展 vi.伸 n.伸展",
    "example": "We spoil it."
  },
  {
    "word": "sponsor",
    "phonetic": "/'spɔnsə/",
    "root": "sponsor (发起者 vt.发起 st)",
    "meaning": "发起者 vt.发起\tstring/ strin/ n.线，细绳； 一串",
    "example": "This is the sponsor."
  },
  {
    "word": "sportsman",
    "phonetic": "/'spɔ :tsmən/",
    "root": "sportsman (运动员 strip/ s)",
    "meaning": "运动员\tstrip/ strip/ vt.剥；夺去 n.条带",
    "example": "I like the sportsman."
  },
  {
    "word": "spray",
    "phonetic": "/sprei/",
    "root": "spray (浪花 喷雾 vt.喷 s)",
    "meaning": "浪花；喷雾 vt.喷\tstripe/ straip/ n.条纹，条子",
    "example": "I can see the spray."
  },
  {
    "word": "spring",
    "phonetic": "/spriŋ/",
    "root": "spring (跳 跃 n.跳跃 泉 s)",
    "meaning": "跳，跃 n.跳跃；泉\tstroke/ strɔuk/ n.打，击；鸣声；中风",
    "example": "I can see the spring."
  },
  {
    "word": "spur",
    "phonetic": "/spə :/",
    "root": "spur (刺激物 vt.刺激 st)",
    "meaning": "刺激物 vt.刺激\tstroke/ strɔuk/ vt.&n.抚，摩，捋",
    "example": "This is the spur."
  },
  {
    "word": "square",
    "phonetic": "/skweə/",
    "root": "square (正方形 广场 struc)",
    "meaning": "正方形；广场\tstructural/'strAktʃərə l/ a.结构的，构造的",
    "example": "I can see the square."
  },
  {
    "word": "squeeze",
    "phonetic": "/'skwi:z/",
    "root": "squeeze (&vi.榨 挤 压榨 s)",
    "meaning": "&vi.榨，挤；压榨\tstuff/ stAf/ n.材料 vt.装，填，塞",
    "example": "You can squeeze it."
  },
  {
    "word": "stability",
    "phonetic": "/sto'biliti/",
    "root": "词根 sta(站)",
    "meaning": "稳定，稳定性，巩固\tsubmarine/'sAbmɔri:n/a.水下的 n.潜水艇",
    "example": "I can see the stability."
  },
  {
    "word": "stable",
    "phonetic": "/'steibl/",
    "root": "词根 sta(站)",
    "meaning": "稳定的，不变的\tsubmerge/ sAb'mɔ :d3/ vt.浸没 vi.潜入水中",
    "example": "It is stable."
  },
  {
    "word": "stack",
    "phonetic": "/stæk/",
    "root": "词根 sta(站)",
    "meaning": "堆，垛 vt.堆积\tsubsequent/'sAbsikwənt/ a.随后的，后来的",
    "example": "Look at the stack."
  },
  {
    "word": "staff",
    "phonetic": "/sta:f/",
    "root": "词根 sta(站)",
    "meaning": "工作人员；参谋\tsubstance/'sAbstəns/ n.物质；实质；本旨",
    "example": "Look at the staff."
  },
  {
    "word": "stage",
    "phonetic": "/steid3/",
    "root": "词根 sta(站)",
    "meaning": "舞台；戏剧；阶段\tsubstantial/ sob'stænʃɔ l/ a.物质的；坚固的",
    "example": "This is the stage."
  },
  {
    "word": "stain",
    "phonetic": "/stein/",
    "root": "词根 sta(站)",
    "meaning": "沾污；给..着色\tsubstitute/'sAbstitju:t/ n.代替人 vt.用 …代替",
    "example": "I can see the stain."
  },
  {
    "word": "stair",
    "phonetic": "/steə/",
    "root": "词根 sta(站)",
    "meaning": "楼梯\tsubtract/ sob'trækt/ vt.减，减去，去掉",
    "example": "I can see the stair."
  },
  {
    "word": "stake",
    "phonetic": "/steik/",
    "root": "词根 sta(站)",
    "meaning": "桩；赌金；奖品\tsubway/'sAbwei/ n.地道；地下铁路",
    "example": "This is the stake."
  },
  {
    "word": "stale",
    "phonetic": "/steil/",
    "root": "词根 sta(站)",
    "meaning": "陈腐的；走了气的\tsuccession/ sək'seʃon/ n.连续；继任，继承",
    "example": "I can see the stale."
  },
  {
    "word": "static",
    "phonetic": "/'stætikl/",
    "root": "词根 sta(站)",
    "meaning": "静的；静态的\tsuccessive/ sɔk'sesiv/ a.连续的；接连的",
    "example": "It looks static."
  },
  {
    "word": "statistical",
    "phonetic": "/sto'tistikl/",
    "root": "词根 sta(站)",
    "meaning": "统计的，统计学的\tsuck/ sAk/ vt.吸，吮，啜；吸收",
    "example": "It is statistical."
  },
  {
    "word": "statue",
    "phonetic": "/'stætju:/",
    "root": "词根 sta(站)",
    "meaning": "塑像，雕像，铸像\tsufficient/sɔ'fiʃont/ a.足够的，充分的",
    "example": "Look at the statue."
  },
  {
    "word": "status",
    "phonetic": "/'steitos/",
    "root": "词根 sta(站)",
    "meaning": "地位，身分\tsuit/sju:t/ n.起拆，诉讼【其动词形式为 sue】 vt.适合",
    "example": "This is the status."
  },
  {
    "word": "steady",
    "phonetic": "/'stedi/",
    "root": "steady (稳固的 vt.使稳定 s)",
    "meaning": "稳固的 vt.使稳定\tsulfur/'sAlfə/ n.硫(磺),硫黄",
    "example": "It looks steady."
  },
  {
    "word": "steam",
    "phonetic": "/sti:m/",
    "root": "steam (蒸汽 vi.蒸发 vt.)",
    "meaning": "蒸汽 vi.蒸发 vt.蒸\tsulphur/'sAlfə/ n.硫(磺),硫黄",
    "example": "Look at the steam."
  },
  {
    "word": "steamer",
    "phonetic": "/'sti:mə/",
    "root": "steam(汽水蒸气) + -er(人/物/工具)",
    "meaning": "轮船，汽船\tsum/sAm/n. 总数；金额 vi.共计",
    "example": "I can see the steamer."
  },
  {
    "word": "steel",
    "phonetic": "/'sti:l/",
    "root": "steel (钢 钢铁 summari)",
    "meaning": "钢，钢铁\tsummarize/'sAmɔraiz/ vt.概括，概述，总结",
    "example": "I like the steel."
  },
  {
    "word": "steep",
    "phonetic": "/sti:p/",
    "root": "steep (险峻的 陡峭的 supe)",
    "meaning": "险峻的，陡峭的\tsuperficial/ sju:po'fifə l/ a.表面的；肤浅的",
    "example": "It is steep."
  },
  {
    "word": "steer",
    "phonetic": "/stiə/",
    "root": "steer (&vi.驾驶 super)",
    "meaning": "&vi.驾驶\tsuperior/ sju:'piɔriə/ a.较高的；优越的",
    "example": "We steer it."
  },
  {
    "word": "stem",
    "phonetic": "/stem/",
    "root": "stem (茎 (树)干 vi.起源)",
    "meaning": "茎，(树)干 vi.起源\tsupplement/'sAplimont/ n.&vt.增补，补充",
    "example": "I can see the stem."
  },
  {
    "word": "sticky",
    "phonetic": "/'stiki/",
    "root": "sticky (粘性的 胶粘的 supp)",
    "meaning": "粘性的；胶粘的\tsuppose/ sə'pəuz/ vt.猜想；假定；让",
    "example": "This is very sticky."
  },
  {
    "word": "stiff",
    "phonetic": "/stif/",
    "root": "stiff (硬的 僵直的 supre)",
    "meaning": "硬的；僵直的\tsupreme/ sju:'pri:m/ a.最高的；最大的",
    "example": "It is very stiff."
  },
  {
    "word": "stimulate",
    "phonetic": "/'stimjuleit/",
    "root": "stimulate (刺激 激励 激发 sur)",
    "meaning": "刺激，激励，激发\tsurgery/'sə :d3ori/n.外科，外科手术",
    "example": "You can stimulate it."
  },
  {
    "word": "sting",
    "phonetic": "/stin/",
    "root": "sting (刺 刺痛 vi.&n.刺)",
    "meaning": "刺；刺痛 vi.&n.刺\tsurrender/ sə'rendə/ vt.交出 vi.投降",
    "example": "We sting it."
  },
  {
    "word": "stir",
    "phonetic": "/stɔ :/",
    "root": "stir (动 拨动 激动 surr)",
    "meaning": "动；拨动；激动\tsurroundings/ sə'raundiŋz/ n.周围的事物，环境",
    "example": "You can stir it."
  },
  {
    "word": "stock",
    "phonetic": "/stɔk/",
    "root": "stock (原料 库存品 股本 su)",
    "meaning": "原料；库存品；股本\tsurvey/ sɔ :'vei/ vt.俯瞰；检查；测量",
    "example": "This is the stock."
  },
  {
    "word": "stocking",
    "phonetic": "/'stɔkip/",
    "root": "stocking (长(统)袜 surviv)",
    "meaning": "长(统)袜\tsurvive/ sə'vaiv/ vt.幸免于 vi.活下来",
    "example": "Look at the stocking."
  },
  {
    "word": "stoop",
    "phonetic": "/stu:p/",
    "root": "stoop (俯身 弯身 n.弯腰 s)",
    "meaning": "俯身；弯身 n.弯腰\tsuspect/ səs'pekt,'sAspekt/ vt.怀疑 vi.疑心",
    "example": "Please stoop it."
  },
  {
    "word": "storage",
    "phonetic": "/'stɔ :rid5/",
    "root": "storage (贮藏 贮藏量 suspe)",
    "meaning": "贮藏；贮藏量\tsuspend/ səs'pend/ vt.吊，悬；推迟",
    "example": "I like the storage."
  },
  {
    "word": "store",
    "phonetic": "/stɔ :/",
    "root": "store (贮藏 贮存品 商店 su)",
    "meaning": "贮藏；贮存品；商店\tsuspicion/səs'pifɔn/ n.怀疑，疑心，猜疑",
    "example": "I can see the store."
  },
  {
    "word": "storey",
    "phonetic": "/'stɔ :ri/",
    "root": "storey ((层)楼 suspici)",
    "meaning": "(层)楼\tsuspicious / sɔs'pifəs/ adj.怀疑的；可疑的",
    "example": "Look at the storey."
  },
  {
    "word": "stove",
    "phonetic": "/stouv/",
    "root": "stove (炉 火炉 电炉 sust)",
    "meaning": "炉，火炉，电炉\tsustain/ sos'tein/ vt.支撑；供养；忍受",
    "example": "I can see the stove."
  },
  {
    "word": "strain",
    "phonetic": "/'strein/",
    "root": "strain (拉紧 vi.尽力 swa)",
    "meaning": "拉紧 vi.尽力\tswallow/'swɔ lou/ n.燕子",
    "example": "We strain it."
  },
  {
    "word": "strange",
    "phonetic": "/streind3/",
    "root": "strange (陌生的 奇怪的 swal)",
    "meaning": "陌生的；奇怪的\tswallow/'swɔ lou/ vt.&vi.吞下，咽下",
    "example": "It is very strange."
  },
  {
    "word": "stranger",
    "phonetic": "/'streindsə/",
    "root": "stranger (陌生人 新来者 sway)",
    "meaning": "陌生人；新来者\tsway/ swei/ vi.摇动 vt.摇；摇动",
    "example": "This is the stranger."
  },
  {
    "word": "strap",
    "phonetic": "/stræp/",
    "root": "strap (带子 vt.捆扎 swe)",
    "meaning": "带子 vt.捆扎\tswear/ sweə/ vt.宣(誓) vi.诅咒",
    "example": "Look at the strap."
  },
  {
    "word": "strategy",
    "phonetic": "/'strætidsi/",
    "root": "strategy (战略 策略 sweate)",
    "meaning": "战略；策略\tsweater/'swetə/ n.厚运动衫，毛线衫",
    "example": "I like the strategy."
  },
  {
    "word": "straw",
    "phonetic": "/strɔ :/",
    "root": "straw (稻草 麦杆吸管 swee)",
    "meaning": "稻草，麦杆吸管\tsweep/ swi:p/ vt.扫；刮起；扫过",
    "example": "I like the straw."
  },
  {
    "word": "strengthen",
    "phonetic": "/'streŋ θən/",
    "root": "strength(力量力气) + -en(使成为/...的)",
    "meaning": "加强，巩固\tswell/ swel/ vi.膨胀；隆起；增长",
    "example": "You can strengthen it."
  },
  {
    "word": "swift",
    "phonetic": "/swift/",
    "root": "swift (快的 反应快的)",
    "meaning": "快的；反应快的",
    "example": "It is swift."
  },
  {
    "word": "swing",
    "phonetic": "/swig/",
    "root": "swing (摇摆 回转 n.摇摆)",
    "meaning": "摇摆；回转 n.摇摆",
    "example": "You can swing it."
  },
  {
    "word": "switch",
    "phonetic": "/switʃ/",
    "root": "switch (开关 转换 vt.转换)",
    "meaning": "开关；转换 vt.转换",
    "example": "I switch it."
  },
  {
    "word": "sword",
    "phonetic": "/sɔ :d/",
    "root": "sword (剑 刀)",
    "meaning": "剑，刀",
    "example": "I can see the sword."
  },
  {
    "word": "symbol",
    "phonetic": "/'simbə l/",
    "root": "symbol (象征 符号 记号)",
    "meaning": "象征；符号，记号",
    "example": "Look at the symbol."
  },
  {
    "word": "sympathetic",
    "phonetic": "/simpə'θetik/",
    "root": "sympathetic (同情的 和谐的)",
    "meaning": "同情的；和谐的",
    "example": "This is very sympathetic."
  },
  {
    "word": "sympathize",
    "phonetic": "/'simpoθaiz/",
    "root": "sympathize (同情 同感 共鸣)",
    "meaning": "同情；同感，共鸣",
    "example": "I sympathize it."
  },
  {
    "word": "synthetic",
    "phonetic": "/sin'θetik/",
    "root": "synthetic (综合的 合成的)",
    "meaning": "综合的；合成的",
    "example": "This is very synthetic."
  },
  {
    "word": "tag",
    "phonetic": "/tæg/",
    "root": "tag (附加语 标签)",
    "meaning": "附加语；标签",
    "example": "This is the tag."
  },
  {
    "word": "tailor",
    "phonetic": "/'teilə/",
    "root": "tail(尾巴尾部) + -or(人/物)",
    "meaning": "裁缝 vt.裁制衣服",
    "example": "I like the tailor."
  },
  {
    "word": "tale",
    "phonetic": "/teil/",
    "root": "tale (故事 传说)",
    "meaning": "故事，传说",
    "example": "This is the tale."
  },
  {
    "word": "talent",
    "phonetic": "/'tælont/",
    "root": "talent (天才 才能 人才)",
    "meaning": "天才；才能；人才",
    "example": "Look at the talent."
  },
  {
    "word": "talk",
    "phonetic": "/tɔ :k/",
    "root": "talk (讲话 vt.谈论)",
    "meaning": "讲话 vt.谈论",
    "example": "They talked for an hour."
  },
  {
    "word": "tame",
    "phonetic": "/teim/",
    "root": "tame (驯服的 顺从的)",
    "meaning": "驯服的；顺从的",
    "example": "This is very tame."
  },
  {
    "word": "tank",
    "phonetic": "/tæŋk/",
    "root": "tank (坦克 大容器 槽)",
    "meaning": "坦克；大容器，槽",
    "example": "This is the tank."
  },
  {
    "word": "tap",
    "phonetic": "/tæp/",
    "root": "tap (&vi.&n.轻叩)",
    "meaning": "&vi.&n.轻叩",
    "example": "I like the tap."
  },
  {
    "word": "taste",
    "phonetic": "/teist/",
    "root": "taste (味觉 品味)",
    "meaning": "味觉，品味",
    "example": "I like the taste."
  },
  {
    "word": "technical",
    "phonetic": "/'teknikol/",
    "root": "technical (技术的 工艺的)",
    "meaning": "技术的，工艺的",
    "example": "This is very technical."
  },
  {
    "word": "technician",
    "phonetic": "/tek'niʃɔn/",
    "root": "technician (技术员 技师)",
    "meaning": "技术员，技师",
    "example": "Look at the technician."
  },
  {
    "word": "tedious",
    "phonetic": "/'ti:dios/",
    "root": "tedious (冗长乏味的 沉闷的)",
    "meaning": "冗长乏味的，沉闷的",
    "example": "It is tedious."
  },
  {
    "word": "telegram",
    "phonetic": "/'teligrem/",
    "root": "tele-(远) + gram(克(重量单位))",
    "meaning": "电报",
    "example": "I can see the telegram."
  },
  {
    "word": "telescope",
    "phonetic": "/'teliskoup/",
    "root": "telescope (望远镜)",
    "meaning": "望远镜",
    "example": "This is the telescope."
  },
  {
    "word": "temple",
    "phonetic": "/'templ/",
    "root": "temple (圣堂 神殿 庙宇)",
    "meaning": "圣堂，神殿，庙宇",
    "example": "I can see the temple."
  },
  {
    "word": "temporary",
    "phonetic": "/'tempərɔri/",
    "root": "词根 tempor(时间)",
    "meaning": "暂时的，临时的",
    "example": "This is very temporary."
  },
  {
    "word": "tempt",
    "phonetic": "/tempt/",
    "root": "tempt (引诱 诱惑 吸引)",
    "meaning": "引诱，诱惑；吸引",
    "example": "I tempt it."
  },
  {
    "word": "temptation",
    "phonetic": "/temp'teifən/",
    "root": "tempt(引诱 诱惑 吸引) + -ation(名词后缀（行为/状态）)",
    "meaning": "诱惑，引诱",
    "example": "I can see the temptation."
  },
  {
    "word": "tend",
    "phonetic": "/tend/",
    "root": "tend (照管 照料 护理)",
    "meaning": "照管，照料，护理",
    "example": "Please tend it."
  },
  {
    "word": "tendency",
    "phonetic": "/'tendonsi/",
    "root": "词根 ten(持有)",
    "meaning": "趋向，趋势，倾向",
    "example": "This is the tendency."
  },
  {
    "word": "tender",
    "phonetic": "/'tendə/",
    "root": "tend(往往会常常就倾向趋于) + -er(人/物/工具)",
    "meaning": "嫩的；脆弱的",
    "example": "It is very tender."
  },
  {
    "word": "tense",
    "phonetic": "/tens/",
    "root": "词根 ten(持有)",
    "meaning": "时态，时",
    "example": "It is tense."
  },
  {
    "word": "tension",
    "phonetic": "/'tenʃon/",
    "root": "ten(十) + -sion(名词后缀（行为/状态）)",
    "meaning": "紧张，不安，拉紧，张力",
    "example": "This is the tension."
  },
  {
    "word": "terminal",
    "phonetic": "/'tə :minl/",
    "root": "词根 termin(界限)",
    "meaning": "末端的 n.末端",
    "example": "It is very terminal."
  },
  {
    "word": "terrible",
    "phonetic": "/'terɔbl/",
    "root": "词根 terr(土地)",
    "meaning": "可怕的；极度的",
    "example": "It is terrible."
  },
  {
    "word": "territory",
    "phonetic": "/'teritori/",
    "root": "词根 terr(土地)",
    "meaning": "领土，版图；领域",
    "example": "This is the territory."
  },
  {
    "word": "terror",
    "phonetic": "/'terə/",
    "root": "词根 terr(土地)",
    "meaning": "恐怖，惊骇",
    "example": "Look at the terror."
  },
  {
    "word": "textile",
    "phonetic": "/'tekstail/",
    "root": "textile (纺织品 a.纺织的)",
    "meaning": "纺织品 a.纺织的",
    "example": "I can see the textile."
  },
  {
    "word": "theoretical",
    "phonetic": "/θiə'retikə l/",
    "root": "theoretical (理论(上)的)",
    "meaning": "理论(上)的",
    "example": "It is very theoretical."
  },
  {
    "word": "thereby",
    "phonetic": "/'ðeə'bai/",
    "root": "thereby (因此 从而 由此)",
    "meaning": "因此，从而，由此",
    "example": "He ran thereby."
  },
  {
    "word": "therefore",
    "phonetic": "/‘ðeofɔ :/",
    "root": "therefore (因此 所以【绝对不可以直)",
    "meaning": "因此，所以【绝对不可以直接连 接两个独立的句子】",
    "example": "He did it therefore."
  },
  {
    "word": "thermometer",
    "phonetic": "/θɔ'mɔmitə/",
    "root": "词根 therm(热)",
    "meaning": "温度计，寒暑表",
    "example": "This is the thermometer."
  },
  {
    "word": "thickness",
    "phonetic": "/'θiknis/",
    "root": "thick(厚的) + -ness(名词（性质/状态）)",
    "meaning": "厚(度);密(度)",
    "example": "Look at the thickness."
  },
  {
    "word": "thorough",
    "phonetic": "/'θArə/",
    "root": "thorough (彻底的 详尽的)",
    "meaning": "彻底的；详尽的",
    "example": "It looks thorough."
  },
  {
    "word": "thoughtful",
    "phonetic": "/'θɔ :tful/",
    "root": "thought(思考 思想 想法) + -ful(充满...的)",
    "meaning": "沉思的；体贴的",
    "example": "It is very thoughtful."
  },
  {
    "word": "thread",
    "phonetic": "/θred/",
    "root": "thread (线 丝 螺纹 头绪)",
    "meaning": "线；丝；螺纹；头绪",
    "example": "This is the thread."
  },
  {
    "word": "threat",
    "phonetic": "/θret/",
    "root": "threat (威胁 恐吓 凶兆)",
    "meaning": "威胁，恐吓，凶兆",
    "example": "This is the threat."
  },
  {
    "word": "threaten",
    "phonetic": "/'θretn/",
    "root": "threat(威胁 恐吓 凶兆) + -en(使成为/...的)",
    "meaning": "&vi.威胁，恐吓",
    "example": "Please threaten it."
  },
  {
    "word": "thrive",
    "phonetic": "/θraiv/",
    "root": "thrive (兴旺 繁荣 旺盛)",
    "meaning": "兴旺，繁荣，旺盛",
    "example": "You can thrive it."
  },
  {
    "word": "throat",
    "phonetic": "/θrəut/",
    "root": "throat (咽喉 喉咙 嗓音)",
    "meaning": "咽喉，喉咙；嗓音",
    "example": "Look at the throat."
  },
  {
    "word": "throughout",
    "phonetic": "/θru:'aut/",
    "root": "throughout (遍及 ad.到处)",
    "meaning": "遍及 ad.到处",
    "example": "It rained throughout the day."
  },
  {
    "word": "thrust",
    "phonetic": "/θrAst/",
    "root": "thrust (插 刺 n.插 讽刺)",
    "meaning": "插，刺 n.插；讽刺",
    "example": "I thrust it."
  },
  {
    "word": "thunder",
    "phonetic": "/'θAndə/",
    "root": "thunder (雷 vi.打雷 vt.吼)",
    "meaning": "雷 vi.打雷 vt.吼出",
    "example": "Look at the thunder."
  },
  {
    "word": "thus",
    "phonetic": "/ðAs/",
    "root": "thus (如此 这样 因而)",
    "meaning": "如此，这样；因而",
    "example": "They worked thus."
  },
  {
    "word": "tide",
    "phonetic": "/taid/",
    "root": "tide (潮 潮汐 潮流)",
    "meaning": "潮，潮汐；潮流",
    "example": "This is the tide."
  },
  {
    "word": "tidy",
    "phonetic": "/'taidi/",
    "root": "tidy (整洁的 整齐的)",
    "meaning": "整洁的；整齐的",
    "example": "It looks tidy."
  },
  {
    "word": "tin",
    "phonetic": "/tin/",
    "root": "tin (锡 罐头)",
    "meaning": "锡；罐头",
    "example": "I can see the tin."
  },
  {
    "word": "tip",
    "phonetic": "/tip/",
    "root": "tip (轻击 vi.给小费)",
    "meaning": "轻击 vi.给小费",
    "example": "I like the tip."
  },
  {
    "word": "tire",
    "phonetic": "/'taiə/",
    "root": "tire (疲劳 累 厌倦)",
    "meaning": "疲劳，累；厌倦",
    "example": "I tire it."
  },
  {
    "word": "tissue",
    "phonetic": "/'tisju:/",
    "root": "tissue (薄绢 薄纸 组织)",
    "meaning": "薄绢；薄纸；组织",
    "example": "I can see the tissue."
  },
  {
    "word": "toast",
    "phonetic": "/toust/",
    "root": "toast (烤面包 vt.烘 烤)",
    "meaning": "烤面包 vt.烘，烤",
    "example": "Please toast it."
  },
  {
    "word": "toe",
    "phonetic": "/təu/",
    "root": "toe (脚趾 足尖)",
    "meaning": "脚趾，足尖",
    "example": "This is the toe."
  },
  {
    "word": "tolerance",
    "phonetic": "/'tolərəns/",
    "root": "tolerance (忍受 容忍 公差)",
    "meaning": "忍受，容忍；公差",
    "example": "I can see the tolerance."
  },
  {
    "word": "tolerate",
    "phonetic": "/'tɔ loreit/",
    "root": "tolerate (忍受 容忍 宽恕)",
    "meaning": "忍受，容忍，宽恕",
    "example": "I tolerate it."
  },
  {
    "word": "tone",
    "phonetic": "/tɔun/",
    "root": "tone (音 腔调 声调)",
    "meaning": "音；腔调；声调",
    "example": "This is the tone."
  },
  {
    "word": "torch",
    "phonetic": "/tɔ :tʃ/",
    "root": "torch (火炬 火把 手电筒)",
    "meaning": "火炬，火把；手电筒",
    "example": "Look at the torch."
  },
  {
    "word": "torture",
    "phonetic": "/'tɔ :tʃə/",
    "root": "词根 tort(扭)",
    "meaning": "拷问；折磨 vt.拷打",
    "example": "I like the torture."
  },
  {
    "word": "total",
    "phonetic": "/'toutl/",
    "root": "total (总的 vi.合计 总共)",
    "meaning": "总的 vi.合计，总共",
    "example": "It is very total."
  },
  {
    "word": "touch",
    "phonetic": "/tAtʃ/",
    "root": "touch (触摸 触动 感动 n.触)",
    "meaning": "触摸；触动；感动 n.触",
    "example": "Please touch it."
  },
  {
    "word": "tough",
    "phonetic": "/tAf/",
    "root": "tough (坚韧的 健壮的)",
    "meaning": "坚韧的；健壮的",
    "example": "It is tough."
  },
  {
    "word": "tour",
    "phonetic": "/tuə/",
    "root": "tour (&vi.旅行 游历)",
    "meaning": "&vi.旅行，游历",
    "example": "Look at the tour."
  },
  {
    "word": "tourist",
    "phonetic": "/'tuɔrist/",
    "root": "tour(参观 观光 旅行) + -ist(人（...家/主义者）)",
    "meaning": "旅游者，观光者",
    "example": "This is the tourist."
  },
  {
    "word": "towel",
    "phonetic": "/'tauə l/",
    "root": "towel (毛巾 手巾)",
    "meaning": "毛巾，手巾",
    "example": "I like the towel."
  },
  {
    "word": "tower",
    "phonetic": "/'tauɔ/",
    "root": "tow(&n.拖引 牵引) + -er(人/物/工具)",
    "meaning": "塔 vi.屹立，高耸",
    "example": "I can see the tower."
  },
  {
    "word": "trace",
    "phonetic": "/treis/",
    "root": "trace (痕迹 丝毫 vt.跟踪)",
    "meaning": "痕迹；丝毫 vt.跟踪",
    "example": "I can see the trace."
  },
  {
    "word": "track",
    "phonetic": "/træk/",
    "root": "track (行踪 路径 轨道)",
    "meaning": "行踪；路径；轨道",
    "example": "I like the track."
  },
  {
    "word": "tractor",
    "phonetic": "/'træktə/",
    "root": "tract(传单 小册子 大片(土地) + -or(人/物)",
    "meaning": "拖拉机；牵引车",
    "example": "I like the tractor."
  },
  {
    "word": "trade",
    "phonetic": "/treid/",
    "root": "trade (贸易 职业 vi.交易)",
    "meaning": "贸易；职业 vi.交易",
    "example": "Look at the trade."
  },
  {
    "word": "traffic",
    "phonetic": "/'træfik/",
    "root": "traffic (交通 通行 交通量)",
    "meaning": "交通，通行；交通量",
    "example": "I can see the traffic."
  },
  {
    "word": "tragedy",
    "phonetic": "/'trædsidi/",
    "root": "tragedy (悲剧 惨事 惨案)",
    "meaning": "悲剧；惨事，惨案",
    "example": "This is the tragedy."
  },
  {
    "word": "trail",
    "phonetic": "/treil/",
    "root": "trail (痕迹 小径 vt.跟踪)",
    "meaning": "痕迹；小径 vt.跟踪",
    "example": "This is the trail."
  },
  {
    "word": "transfer",
    "phonetic": "/træns'fo:/",
    "root": "transfer (转移 调动 vi.转移)",
    "meaning": "转移；调动 vi.转移",
    "example": "Please transfer it."
  },
  {
    "word": "transform",
    "phonetic": "/træns'fɔ :m/",
    "root": "trans-(横跨/转移) + form(表格)",
    "meaning": "改变；改造；变换",
    "example": "I transform it."
  },
  {
    "word": "transformation",
    "phonetic": "/trænsfo'meifʃon/",
    "root": "trans-(横跨/转移) + formation(形成 构成 形成物)",
    "meaning": "变化；改造；转变 transformer/træns'fɔ :mə/ n.变压器，转换器",
    "example": "I can see the transformation."
  },
  {
    "word": "transistor",
    "phonetic": "/træn'sistə/",
    "root": "transistor (晶体管)",
    "meaning": "晶体管",
    "example": "I can see the transistor."
  },
  {
    "word": "transmission",
    "phonetic": "/trænz'miʃɔn/",
    "root": "trans-(横跨/转移) + mission(使命 任务 使团)",
    "meaning": "传送；传动；发射 transmit/trænz'mit/ vt.传送，传达；发射",
    "example": "Look at the transmission."
  },
  {
    "word": "transparent",
    "phonetic": "/træns'peərənt/",
    "root": "trans-(横跨/转移) + parent(父(母)亲)",
    "meaning": "透明的；易识破的 transport/ træns'pɔ :t/ vt.运输 n.运输",
    "example": "It looks transparent."
  },
  {
    "word": "transportation",
    "phonetic": "/trenspɔ :'teiʃən/",
    "root": "transport(& vt.运输) + -ation(名词后缀（行为/状态）)",
    "meaning": "运输，运送，客运 trap/ træp/ n.陷阱；诡计 vt.诱骗",
    "example": "Look at the transportation."
  },
  {
    "word": "tray",
    "phonetic": "/trei/",
    "root": "tray ((浅)盘 托盘 碟)",
    "meaning": "(浅)盘，托盘，碟",
    "example": "This is the tray."
  },
  {
    "word": "treasure",
    "phonetic": "/'tre5ə/",
    "root": "treasure (财富 珍宝 vt.珍视)",
    "meaning": "财富；珍宝 vt.珍视",
    "example": "I like the treasure."
  },
  {
    "word": "treat",
    "phonetic": "/tri:t/",
    "root": "treat (对待 处理 n.款待)",
    "meaning": "对待；处理 n.款待",
    "example": "You can treat it."
  },
  {
    "word": "treatment",
    "phonetic": "/'tri:tmənt/",
    "root": "treat(治疗对待) + -ment(名词（行为/结果）)",
    "meaning": "待遇；治疗，疗法",
    "example": "Look at the treatment."
  },
  {
    "word": "treaty",
    "phonetic": "/'tri:ti/",
    "root": "treaty (条约 协议 协定)",
    "meaning": "条约；协议，协定",
    "example": "I like the treaty."
  },
  {
    "word": "tremble",
    "phonetic": "/'trembl/",
    "root": "tremble (发抖 哆嗦 摇动)",
    "meaning": "发抖，哆嗦；摇动",
    "example": "We tremble it."
  },
  {
    "word": "tremendous",
    "phonetic": "/tri'mendos/",
    "root": "tremendous (极大的 非常的)",
    "meaning": "极大的，非常的",
    "example": "It is very tremendous."
  },
  {
    "word": "trend",
    "phonetic": "/trend/",
    "root": "trend (伸向 倾向 n.倾向)",
    "meaning": "伸向；倾向 n.倾向",
    "example": "I can see the trend."
  },
  {
    "word": "trial",
    "phonetic": "/'traiol/",
    "root": "trial (试 试验 审判)",
    "meaning": "试，试验；审判",
    "example": "This is the trial."
  },
  {
    "word": "triangle",
    "phonetic": "/'traiængl/",
    "root": "tri-(三) + angle(角度)",
    "meaning": "三角(形)",
    "example": "Look at the triangle."
  },
  {
    "word": "trick",
    "phonetic": "/trik/",
    "root": "trick (诡计 窍门 vt.哄骗)",
    "meaning": "诡计；窍门 vt.哄骗",
    "example": "I like the trick."
  },
  {
    "word": "trim",
    "phonetic": "/trim/",
    "root": "trim (整齐的 vt.使整齐)",
    "meaning": "整齐的 vt.使整齐",
    "example": "It looks trim."
  },
  {
    "word": "triumph",
    "phonetic": "/'traiɔmf/",
    "root": "triumph (凯旋 胜利 vi.成功)",
    "meaning": "凯旋；胜利 vi.成功",
    "example": "I like the triumph."
  },
  {
    "word": "troop",
    "phonetic": "/tru:p/",
    "root": "troop (军队 一群 大量)",
    "meaning": "军队； 一群，大量",
    "example": "This is the troop."
  },
  {
    "word": "tropical",
    "phonetic": "/'trɔpikə l/",
    "root": "tropical (热带的)",
    "meaning": "热带的",
    "example": "It is very tropical."
  },
  {
    "word": "troublesome",
    "phonetic": "/'trAblsɔm/",
    "root": "troublesome (令人烦恼的 麻烦的)",
    "meaning": "令人烦恼的；麻烦的",
    "example": "It is troublesome."
  },
  {
    "word": "trumpet",
    "phonetic": "/'trAmpit/",
    "root": "trumpet (喇叭 小号)",
    "meaning": "喇叭，小号",
    "example": "I can see the trumpet."
  },
  {
    "word": "trunk",
    "phonetic": "/trAŋk/",
    "root": "trunk (树干 大衣箱 皮箱)",
    "meaning": "树干；大衣箱，皮箱",
    "example": "Look at the trunk."
  },
  {
    "word": "trust",
    "phonetic": "/trAst/",
    "root": "trust (信任 vt.相信 委托)",
    "meaning": "信任 vt.相信；委托",
    "example": "I trust it."
  },
  {
    "word": "truth",
    "phonetic": "/tru:θ/",
    "root": "truth (真理 真实 真实性)",
    "meaning": "真理；真实；真实性",
    "example": "I like the truth."
  },
  {
    "word": "tube",
    "phonetic": "/tju:b/",
    "root": "tube (管 电子管 显像管)",
    "meaning": "管；电子管，显像管",
    "example": "Look at the tube."
  },
  {
    "word": "tune",
    "phonetic": "/tju:n/",
    "root": "tune (调子 和谐 vt.调谐)",
    "meaning": "调子；和谐 vt.调谐",
    "example": "Look at the tune."
  },
  {
    "word": "tunnel",
    "phonetic": "/'tAnl/",
    "root": "tunnel (隧道 坑道 地道)",
    "meaning": "隧道，坑道，地道",
    "example": "Look at the tunnel."
  },
  {
    "word": "turbine",
    "phonetic": "/'tə :bin/",
    "root": "词根 turb(扰乱)",
    "meaning": "叶轮机，汽轮机",
    "example": "I like the turbine."
  },
  {
    "word": "twin",
    "phonetic": "/twin/",
    "root": "twin (孪生的 n.孪生儿)",
    "meaning": "孪生的 n.孪生儿",
    "example": "Look at the twin."
  },
  {
    "word": "twist",
    "phonetic": "/twist/",
    "root": "twist (捻 拧 vi.&n.扭弯)",
    "meaning": "捻；拧 vi.&n.扭弯",
    "example": "Please twist it."
  },
  {
    "word": "type",
    "phonetic": "/taip/",
    "root": "type (型 类型 vi.打字)",
    "meaning": "型，类型 vi.打字",
    "example": "You can type it."
  },
  {
    "word": "typewriter",
    "phonetic": "/'taipraitə/",
    "root": "typewriter (打字机)",
    "meaning": "打字机",
    "example": "I can see the typewriter."
  },
  {
    "word": "typical",
    "phonetic": "/'tipikə l/",
    "root": "typical (典型的 代表性的)",
    "meaning": "典型的，代表性的",
    "example": "It is very typical."
  },
  {
    "word": "typist",
    "phonetic": "/'taipist/",
    "root": "typist (打字员)",
    "meaning": "打字员",
    "example": "I like the typist."
  },
  {
    "word": "tyre",
    "phonetic": "/'taiə/",
    "root": "tyre (轮胎 车胎)",
    "meaning": "轮胎，车胎",
    "example": "Look at the tyre."
  },
  {
    "word": "ultimate",
    "phonetic": "/'Altimit/",
    "root": "ultimate (最后的 最终的)",
    "meaning": "最后的，最终的",
    "example": "This is very ultimate."
  },
  {
    "word": "unconscious",
    "phonetic": "/An'kɔʃə s/",
    "root": "un-(不/相反) + conscious(意识到的 有意的)",
    "meaning": "不省人事的",
    "example": "This is very unconscious."
  },
  {
    "word": "uncover",
    "phonetic": "/An'kAvə/",
    "root": "un-(不/相反) + cover(覆盖)",
    "meaning": "揭开… 的盖子",
    "example": "You can uncover it."
  },
  {
    "word": "undergo",
    "phonetic": "/Ando'gəu/",
    "root": "undergo (经历 经受 忍受)",
    "meaning": "经历，经受，忍受",
    "example": "I undergo it."
  },
  {
    "word": "undergraduate",
    "phonetic": "/Andɔ'grædjuit/",
    "root": "under-(在下/不足) + graduate(毕业)",
    "meaning": "大学在校生",
    "example": "I like the undergraduate."
  },
  {
    "word": "underline",
    "phonetic": "/Andɔ'lain/",
    "root": "under-(在下/不足) + line(线 绳索)",
    "meaning": "划线于 …之下",
    "example": "I underline it."
  },
  {
    "word": "underneath",
    "phonetic": "/Andə'ni:θ/",
    "root": "underneath (在下面 在底下)",
    "meaning": "在下面，在底下",
    "example": "They worked underneath."
  },
  {
    "word": "undertake",
    "phonetic": "/Andɔ'teik/",
    "root": "under-(在下/不足) + take(拍（照）带)",
    "meaning": "从事；承担；保证",
    "example": "Please undertake it."
  },
  {
    "word": "undo",
    "phonetic": "/'An'du:/",
    "root": "undo (解开 打开 取消)",
    "meaning": "解开，打开；取消",
    "example": "I undo it."
  },
  {
    "word": "undoubtedly",
    "phonetic": "/An'dautidli/",
    "root": "undoubtedly (无容置疑 肯定地)",
    "meaning": "无容置疑，肯定地",
    "example": "He ran undoubtedly."
  },
  {
    "word": "uneasy",
    "phonetic": "/An'i:zi/",
    "root": "un-(不/相反) + easy(简单的)",
    "meaning": "心神不安的，忧虑的",
    "example": "It is uneasy."
  },
  {
    "word": "unexpected",
    "phonetic": "/'Aniks'pektid/",
    "root": "unexpected (想不到的 意外的)",
    "meaning": "想不到的，意外的",
    "example": "This is very unexpected."
  },
  {
    "word": "uniform",
    "phonetic": "/'ju:nifɔ :m/",
    "root": "uni-(一/单) + form(表格)",
    "meaning": "一样的 n.制服",
    "example": "Look at the uniform."
  },
  {
    "word": "union",
    "phonetic": "/'ju:njən/",
    "root": "union (联合 团结 协会)",
    "meaning": "联合；团结；协会",
    "example": "I like the union."
  },
  {
    "word": "unique",
    "phonetic": "/ju:'ni:k/",
    "root": "unique (唯一的 独一无二的)",
    "meaning": "唯一的，独一无二的",
    "example": "This is very unique."
  },
  {
    "word": "unit",
    "phonetic": "/'ju:nit/",
    "root": "unit (单位 单元 部件)",
    "meaning": "单位；单元；部件",
    "example": "Look at the unit."
  },
  {
    "word": "unite",
    "phonetic": "/ju'nait/",
    "root": "unite (联合 vt.使联合)",
    "meaning": "联合 vt.使联合",
    "example": "We unite it."
  },
  {
    "word": "unity",
    "phonetic": "/'ju:niti/",
    "root": "unity (单一 统一 团结)",
    "meaning": "单一；统一；团结",
    "example": "I can see the unity."
  },
  {
    "word": "universal",
    "phonetic": "/ju:ni'və :sə l/",
    "root": "universal (宇宙的 普遍的)",
    "meaning": "宇宙的；普遍的",
    "example": "It is universal."
  },
  {
    "word": "unknown",
    "phonetic": "/'An'nəun/",
    "root": "unknown (不知道的 未知的)",
    "meaning": "不知道的；未知的",
    "example": "It looks unknown."
  },
  {
    "word": "unless",
    "phonetic": "/'An'les/",
    "root": "un-(不/相反) + less(更少的 ad.更少地)",
    "meaning": "除非，如果不",
    "example": "I won't go unless you come."
  },
  {
    "word": "unlike",
    "phonetic": "/'An'laik/",
    "root": "un-(不/相反) + like(喜欢)",
    "meaning": "不同的 prep.不象…",
    "example": "The book is unlike the table."
  },
  {
    "word": "unlikely",
    "phonetic": "/An'laikli/",
    "root": "un-(不/相反) + likely(很可能的)",
    "meaning": "未必的，未必可能的",
    "example": "This is very unlikely."
  },
  {
    "word": "unload",
    "phonetic": "/An'loud/",
    "root": "un-(不/相反) + load(担子货物)",
    "meaning": "卸(货) vi.卸 货",
    "example": "Please unload it."
  },
  {
    "word": "upper",
    "phonetic": "/'Apə/",
    "root": "upper (上面的 地位较高的)",
    "meaning": "上面的；地位较高的",
    "example": "It looks upper."
  },
  {
    "word": "upright",
    "phonetic": "/'Aprait/",
    "root": "upright (垂直的 正直的)",
    "meaning": "垂直的；正直的",
    "example": "This is very upright."
  },
  {
    "word": "upset",
    "phonetic": "/Ap'set/",
    "root": "upset (弄翻 打翻 倾覆)",
    "meaning": "弄翻，打翻，倾覆",
    "example": "It is upset."
  },
  {
    "word": "up-to-date",
    "phonetic": "/'Aptə'deit/",
    "root": "up(向上) + to(到) + date(日期)",
    "meaning": "直到最近的，现代的",
    "example": "It looks up-to-date."
  },
  {
    "word": "upward",
    "phonetic": "/'Apwəd/",
    "root": "upward (向上的 上升的)",
    "meaning": "向上的，上升的",
    "example": "He ran upward."
  },
  {
    "word": "urban",
    "phonetic": "/'ɔ :bən/",
    "root": "词根 urb(城市)",
    "meaning": "都市的，住在都市的",
    "example": "It looks urban."
  },
  {
    "word": "urge",
    "phonetic": "/ɔ :d3/",
    "root": "urge (推进 催促 n.冲动)",
    "meaning": "推进；催促 n.冲动",
    "example": "Please urge it."
  },
  {
    "word": "urgent",
    "phonetic": "/'ə :d3ont/",
    "root": "urgent (紧急的 强求的)",
    "meaning": "紧急的；强求的",
    "example": "This is very urgent."
  },
  {
    "word": "usage",
    "phonetic": "/'ju:zid3/",
    "root": "usage (使用 对待 惯用法)",
    "meaning": "使用，对待；惯用法",
    "example": "I can see the usage."
  },
  {
    "word": "uility",
    "phonetic": "/ju:'tiliti/",
    "root": "uility (效用 有用 实用)",
    "meaning": "效用，有用，实用",
    "example": "This is the uility."
  },
  {
    "word": "utilize",
    "phonetic": "/'ju:tilaiz/",
    "root": "utilize (利用)",
    "meaning": "利用",
    "example": "You can utilize it."
  },
  {
    "word": "utmost",
    "phonetic": "/'Atmɔust/",
    "root": "utmost (最远的 n.极限)",
    "meaning": "最远的 n.极限",
    "example": "It looks utmost."
  },
  {
    "word": "utter",
    "phonetic": "/'Atə/",
    "root": "utter (完全的 彻底的)",
    "meaning": "完全的，彻底的",
    "example": "It looks utter."
  },
  {
    "word": "vacant",
    "phonetic": "/'veikont/",
    "root": "词根 vac(空)",
    "meaning": "空的；未被占用的",
    "example": "It is vacant."
  },
  {
    "word": "vacuum",
    "phonetic": "/'vækjuəm/",
    "root": "词根 vac(空)",
    "meaning": "真空；真空吸尘器",
    "example": "I can see the vacuum."
  },
  {
    "word": "vague",
    "phonetic": "/veig/",
    "root": "vague (模糊的 含糊的)",
    "meaning": "模糊的，含糊的",
    "example": "It is very vague."
  },
  {
    "word": "vain",
    "phonetic": "/vein/",
    "root": "vain (徒劳的 自负的)",
    "meaning": "徒劳的；自负的",
    "example": "Look at the vain."
  },
  {
    "word": "valid",
    "phonetic": "/'vælid/",
    "root": "词根 val(价值/强)",
    "meaning": "有效的；正当的",
    "example": "It is very valid."
  },
  {
    "word": "value",
    "phonetic": "/'vælju:/",
    "root": "词根 val(价值/强)",
    "meaning": "价值；价格 vt.评价",
    "example": "I can see the value."
  },
  {
    "word": "van",
    "phonetic": "/væn/",
    "root": "van (大篷车 运货车)",
    "meaning": "大篷车，运货车",
    "example": "I like the van."
  },
  {
    "word": "vanish",
    "phonetic": "/'vænif/",
    "root": "van(小货车) + -ish(有点...的)",
    "meaning": "突然不见，消失",
    "example": "Please vanish it."
  },
  {
    "word": "vapour",
    "phonetic": "/'veipə/",
    "root": "vapour (汽 蒸气)",
    "meaning": "汽，蒸气",
    "example": "I like the vapour."
  },
  {
    "word": "variable",
    "phonetic": "/'veəriobl/",
    "root": "词根 var(变化)",
    "meaning": "易变的 n.变量",
    "example": "It is very variable."
  },
  {
    "word": "variation",
    "phonetic": "/veəri'eifən/",
    "root": "词根 var(变化)",
    "meaning": "变化，变动；变异",
    "example": "I like the variation."
  },
  {
    "word": "variety",
    "phonetic": "/və'raioti/",
    "root": "词根 var(变化)",
    "meaning": "多样化；种类；变种",
    "example": "Look at the variety."
  },
  {
    "word": "various",
    "phonetic": "/'veərios/",
    "root": "词根 var(变化)",
    "meaning": "各种各样的，不同的",
    "example": "It is various."
  },
  {
    "word": "vary",
    "phonetic": "/'veəri/",
    "root": "vary (改变 使多样化)",
    "meaning": "改变；使多样化",
    "example": "You can vary it."
  },
  {
    "word": "vast",
    "phonetic": "/va:st/",
    "root": "vast (巨大的 大量的)",
    "meaning": "巨大的；大量的",
    "example": "It is very vast."
  },
  {
    "word": "vehicle",
    "phonetic": "/'vi:ikl/",
    "root": "vehicle (车辆 机动车)",
    "meaning": "车辆，机动车",
    "example": "Look at the vehicle."
  },
  {
    "word": "velocity",
    "phonetic": "/vi'lositi/",
    "root": "velocity (速度 速率)",
    "meaning": "速度，速率",
    "example": "I can see the velocity."
  },
  {
    "word": "venture",
    "phonetic": "/'ventʃə/",
    "root": "vent(排放口 通风口 vt. ) + -ure(名词)",
    "meaning": "&vi.冒险 vt.敢于",
    "example": "I like the venture."
  },
  {
    "word": "verify",
    "phonetic": "/'verifai/",
    "root": "verify (证实 查证 证明)",
    "meaning": "证实，查证；证明",
    "example": "We verify it."
  },
  {
    "word": "version",
    "phonetic": "/'vɔ :ʃon/",
    "root": "词根 vers(转)",
    "meaning": "译文；说法；改写本",
    "example": "Look at the version."
  },
  {
    "word": "vertical",
    "phonetic": "/'vɔ :tikə l/",
    "root": "词根 vert(转)",
    "meaning": "垂直的，竖式的",
    "example": "It looks vertical."
  },
  {
    "word": "vessel",
    "phonetic": "/'vesl/",
    "root": "vessel (容器 船 飞船 管)",
    "meaning": "容器；船，飞船；管",
    "example": "This is the vessel."
  },
  {
    "word": "veteran",
    "phonetic": "/'vetərən/",
    "root": "veteran (老兵 老手)",
    "meaning": "老兵，老手",
    "example": "I like the veteran."
  },
  {
    "word": "via",
    "phonetic": "/'vaiə/",
    "root": "via (经过 通过)",
    "meaning": "经过；通过",
    "example": "We flew to Paris via London."
  },
  {
    "word": "vibrate",
    "phonetic": "/vai'breit/",
    "root": "vibrate (使颤动 vi.颤动)",
    "meaning": "使颤动 vi.颤动",
    "example": "Please vibrate it."
  },
  {
    "word": "vice",
    "phonetic": "/vais/",
    "root": "vice (罪恶 恶习 缺点)",
    "meaning": "罪恶；恶习；缺点",
    "example": "I can see the vice."
  },
  {
    "word": "vigorous",
    "phonetic": "/'vigərɔ s/",
    "root": "vigorous (朝气蓬勃的)",
    "meaning": "朝气蓬勃的",
    "example": "It looks vigorous."
  },
  {
    "word": "vinegar",
    "phonetic": "/'vinigə/",
    "root": "vinegar (醋)",
    "meaning": "醋",
    "example": "This is the vinegar."
  },
  {
    "word": "violent",
    "phonetic": "/'vaiə lənt/",
    "root": "violent (猛烈的 狂暴的)",
    "meaning": "猛烈的；狂暴的",
    "example": "It is violent."
  },
  {
    "word": "violet",
    "phonetic": "/'vaiə lit/",
    "root": "violet (紫罗兰)",
    "meaning": "紫罗兰",
    "example": "I like the violet."
  },
  {
    "word": "virtually",
    "phonetic": "/'və :tjuə li/",
    "root": "virtual(实际上的 实质上的) + -ly(副词（...地）)",
    "meaning": "实际上，事实上",
    "example": "He did it virtually."
  },
  {
    "word": "virtue",
    "phonetic": "/'və :tju:/",
    "root": "virtue (善 美德 优点)",
    "meaning": "善；美德；优点",
    "example": "I can see the virtue."
  },
  {
    "word": "visible",
    "phonetic": "/'vizɔbl/",
    "root": "词根 vis(看)",
    "meaning": "可见的，看得见的",
    "example": "It looks visible."
  },
  {
    "word": "vision",
    "phonetic": "/'vi5ɔn/",
    "root": "词根 vis(看)",
    "meaning": "视；想象力；梦幻",
    "example": "Look at the vision."
  },
  {
    "word": "visual",
    "phonetic": "/'vizjuə l/",
    "root": "词根 vis(看)",
    "meaning": "看的；看得见的",
    "example": "It is very visual."
  },
  {
    "word": "vital",
    "phonetic": "/'vaitl/",
    "root": "词根 vit(生命)",
    "meaning": "生命的；有生命力的",
    "example": "It is very vital."
  },
  {
    "word": "vitamin",
    "phonetic": "/'vitəmin/",
    "root": "词根 vit(生命)",
    "meaning": "维生素，维他命",
    "example": "This is the vitamin."
  },
  {
    "word": "vivid",
    "phonetic": "/'vivid/",
    "root": "词根 viv(生命)",
    "meaning": "鲜艳的；生动的",
    "example": "It looks vivid."
  },
  {
    "word": "volcano",
    "phonetic": "/vol'keinou/",
    "root": "词根 vol(意志)",
    "meaning": "火山",
    "example": "This is the volcano."
  },
  {
    "word": "volt",
    "phonetic": "/voult/",
    "root": "volt (伏特 伏)",
    "meaning": "伏特，伏",
    "example": "I can see the volt."
  },
  {
    "word": "voltage",
    "phonetic": "/'vaultid3/",
    "root": "volt(伏特 伏) + -age(名词（行为/状态）)",
    "meaning": "电压",
    "example": "This is the voltage."
  },
  {
    "word": "volume",
    "phonetic": "/'vɔ ljum/",
    "root": "词根 vol(意志)",
    "meaning": "卷，册；容积；音量",
    "example": "This is the volume."
  },
  {
    "word": "voluntary",
    "phonetic": "/'vɔ lontəri/",
    "root": "词根 vol(意志)",
    "meaning": "自愿的，志愿的",
    "example": "It is very voluntary."
  },
  {
    "word": "voyage",
    "phonetic": "/vɔ id3/",
    "root": "voyage (&vi.航海 航空字)",
    "meaning": "&vi.航海，航空字",
    "example": "I like the voyage."
  },
  {
    "word": "wage",
    "phonetic": "/weid3/",
    "root": "wage (开展(运动))",
    "meaning": "开展(运动)",
    "example": "Look at the wage."
  },
  {
    "word": "waggon",
    "phonetic": "/'wegon/",
    "root": "waggon (四轮运货马车)",
    "meaning": "四轮运货马车",
    "example": "I can see the waggon."
  },
  {
    "word": "waken",
    "phonetic": "/'weikon/",
    "root": "waken (醒来 vt.弄醒)",
    "meaning": "醒来 vt.弄醒",
    "example": "You can waken it."
  },
  {
    "word": "wander",
    "phonetic": "/'wɔndɔ/",
    "root": "wander (漫游 迷路 离题)",
    "meaning": "漫游；迷路；离题",
    "example": "We wander it."
  },
  {
    "word": "want",
    "phonetic": "/wɔnt/",
    "root": "want (需要 缺乏)",
    "meaning": "需要；缺乏",
    "example": "I want an apple."
  },
  {
    "word": "warmth",
    "phonetic": "/wɔ :mθ/",
    "root": "warm(温暖的) + -th(名词（性质）)",
    "meaning": "暖和，温暖；热烈",
    "example": "I can see the warmth."
  },
  {
    "word": "water",
    "phonetic": "/'wɔ :tə/",
    "root": "water (水 vt.使湿 灌溉)",
    "meaning": "水 vt.使湿，灌溉",
    "example": "I like the water."
  },
  {
    "word": "waterproof",
    "phonetic": "/'wɔ :topru:f/",
    "root": "waterproof (不透水的 防水的)",
    "meaning": "不透水的，防水的",
    "example": "This is very waterproof."
  },
  {
    "word": "wave",
    "phonetic": "/weiv/",
    "root": "wave (波 波涛 vi.波动)",
    "meaning": "波；波涛 vi.波动",
    "example": "I can see the wave."
  },
  {
    "word": "wax",
    "phonetic": "/wæks/",
    "root": "wax (蜡 蜂蜡)",
    "meaning": "蜡，蜂蜡",
    "example": "This is the wax."
  },
  {
    "word": "weaken",
    "phonetic": "/'wi:kən/",
    "root": "weak(弱的 差的) + -en(使成为/...的)",
    "meaning": "削弱 vi.变弱",
    "example": "We weaken it."
  },
  {
    "word": "weakness",
    "phonetic": "/'wi:knis/",
    "root": "weak(弱的 差的) + -ness(名词（性质/状态）)",
    "meaning": "虚弱，软弱；弱点",
    "example": "I like the weakness."
  },
  {
    "word": "wear",
    "phonetic": "/weə/",
    "root": "wear (磨损)",
    "meaning": "磨损",
    "example": "Please wear it."
  },
  {
    "word": "weave",
    "phonetic": "/'wi:v/",
    "root": "weave (织 编 vi.纺织)",
    "meaning": "织，编 vi.纺织",
    "example": "You can weave it."
  },
  {
    "word": "weed",
    "phonetic": "/wi:d/",
    "root": "weed (杂草 野草 vi.除草)",
    "meaning": "杂草，野草 vi.除草",
    "example": "I can see the weed."
  },
  {
    "word": "weep",
    "phonetic": "/wi:p/",
    "root": "weep (哭泣 流泪)",
    "meaning": "哭泣，流泪",
    "example": "We weep it."
  },
  {
    "word": "weld",
    "phonetic": "/weld/",
    "root": "weld (&n.焊接 熔接)",
    "meaning": "&n.焊接，熔接",
    "example": "You can weld it."
  },
  {
    "word": "welfare",
    "phonetic": "/'welfeə/",
    "root": "welfare (幸福 福利)",
    "meaning": "幸福，福利",
    "example": "Look at the welfare."
  },
  {
    "word": "wheat",
    "phonetic": "/wi:t/",
    "root": "wheat (小麦)",
    "meaning": "小麦",
    "example": "I like the wheat."
  },
  {
    "word": "wheel",
    "phonetic": "/wi:l/",
    "root": "wheel (轮 车轮)",
    "meaning": "轮，车轮",
    "example": "I like the wheel."
  },
  {
    "word": "whilst",
    "phonetic": "/'wailst/",
    "root": "whilst (&n.当 … 的时候)",
    "meaning": "&n.当 … 的时候",
    "example": "I like tea whilst coffee."
  },
  {
    "word": "whip",
    "phonetic": "/wip/",
    "root": "whip (鞭笞 搅打 n.鞭子)",
    "meaning": "鞭笞；搅打 n.鞭子",
    "example": "I whip it."
  },
  {
    "word": "whisper",
    "phonetic": "/'wispə/",
    "root": "whisper (低声地讲 vi.低语)",
    "meaning": "低声地讲 vi.低语",
    "example": "You can whisper it."
  },
  {
    "word": "whistle",
    "phonetic": "/'wisl/",
    "root": "whistle (口哨 vi.吹口哨)",
    "meaning": "口哨 vi.吹口哨",
    "example": "This is the whistle."
  },
  {
    "word": "wholly",
    "phonetic": "/'houli/",
    "root": "wholly (完全地 全部)",
    "meaning": "完全地，全部",
    "example": "He ran wholly."
  },
  {
    "word": "wicked",
    "phonetic": "/'wikid/",
    "root": "wicked (坏的 令人厌恶的)",
    "meaning": "坏的；令人厌恶的",
    "example": "This is very wicked."
  },
  {
    "word": "widen",
    "phonetic": "/'waidn/",
    "root": "widen (加宽 vi.变宽)",
    "meaning": "加宽 vi.变宽",
    "example": "Please widen it."
  },
  {
    "word": "widow",
    "phonetic": "/'widou/",
    "root": "widow (寡妇)",
    "meaning": "寡妇",
    "example": "This is the widow."
  },
  {
    "word": "width",
    "phonetic": "/widθ/",
    "root": "width (宽阔 广阔 宽度)",
    "meaning": "宽阔，广阔；宽度",
    "example": "This is the width."
  },
  {
    "word": "willing",
    "phonetic": "/'wiliŋg/",
    "root": "willing (愿意的 心甘情愿的)",
    "meaning": "愿意的，心甘情愿的",
    "example": "It is very willing."
  },
  {
    "word": "wind",
    "phonetic": "/waind/",
    "root": "wind (绕 缠绕 vi.卷曲)",
    "meaning": "绕，缠绕 vi.卷曲",
    "example": "Look at the wind."
  },
  {
    "word": "wing",
    "phonetic": "/win/",
    "root": "wing (翼 翅膀 翅)",
    "meaning": "翼，翅膀，翅",
    "example": "I like the wing."
  },
  {
    "word": "wire",
    "phonetic": "/'waiə/",
    "root": "wire (金属线 电缆 电信)",
    "meaning": "金属线；电缆；电信",
    "example": "I can see the wire."
  },
  {
    "word": "wit",
    "phonetic": "/wit/",
    "root": "wit (智力 才智 智能)",
    "meaning": "智力，才智，智能",
    "example": "This is the wit."
  },
  {
    "word": "withdraw",
    "phonetic": "/wið'drɔ :/",
    "root": "withdraw (收回 撤回 vi.撤退)",
    "meaning": "收回；撤回 vi.撤退",
    "example": "You can withdraw it."
  },
  {
    "word": "withstand",
    "phonetic": "/wio'stænd/",
    "root": "withstand (抵挡 反抗)",
    "meaning": "抵挡，反抗",
    "example": "I withstand it."
  },
  {
    "word": "witness",
    "phonetic": "/'witnis/",
    "root": "wit(智力 才智 智能) + -ness(名词（性质/状态）)",
    "meaning": "证据；证人 vt.目击",
    "example": "We witness it."
  },
  {
    "word": "wooden",
    "phonetic": "/'wudn/",
    "root": "wood(木头木材) + -en(使成为/...的)",
    "meaning": "木制的；呆板的",
    "example": "It looks wooden."
  },
  {
    "word": "wool",
    "phonetic": "/wul/",
    "root": "wool (羊毛 毛线 绒线)",
    "meaning": "羊毛；毛线，绒线",
    "example": "I can see the wool."
  },
  {
    "word": "workman",
    "phonetic": "/'wə :kmɔn/",
    "root": "workman (工人 劳动者 工匠)",
    "meaning": "工人，劳动者，工匠",
    "example": "I can see the workman."
  },
  {
    "word": "workshop",
    "phonetic": "/'wo:kʃɔp/",
    "root": "workshop (车间 工场 创作室)",
    "meaning": "车间，工场；创作室",
    "example": "I like the workshop."
  },
  {
    "word": "world-wide",
    "phonetic": "/'wɔ :ldwaid/",
    "root": "world + wide",
    "meaning": "遍及全球的",
    "example": "It looks world-wide."
  },
  {
    "word": "worm",
    "phonetic": "/wɔ :m/",
    "root": "worm (虫 蠕虫)",
    "meaning": "虫，蠕虫",
    "example": "I like the worm."
  },
  {
    "word": "worship",
    "phonetic": "/'wɔ :fip/",
    "root": "worship (礼拜 崇拜 vt.崇拜)",
    "meaning": "礼拜；崇拜 vt.崇拜",
    "example": "This is the worship."
  },
  {
    "word": "worst",
    "phonetic": "/wə :st/",
    "root": "worst (最坏的 ad.最坏地)",
    "meaning": "最坏的 ad.最坏地",
    "example": "It is worst."
  },
  {
    "word": "worth",
    "phonetic": "/wə :θ/",
    "root": "worth (值 … 的 n.价值)",
    "meaning": "值 … 的 n.价值",
    "example": "The book is worth reading."
  },
  {
    "word": "worthless",
    "phonetic": "/'wə :θlis/",
    "root": "worth(有…的价值值得) + -less(无...的)",
    "meaning": "无价值的，无用的",
    "example": "It is worthless."
  },
  {
    "word": "worthwhile",
    "phonetic": "/'wɔ :θ'wail/",
    "root": "worthwhile (值得花时间的)",
    "meaning": "值得花时间的",
    "example": "It is worthwhile."
  },
  {
    "word": "worthy",
    "phonetic": "/'wə :ði/",
    "root": "worthy (有价值的 值得的)",
    "meaning": "有价值的；值得的",
    "example": "It is worthy."
  },
  {
    "word": "wound",
    "phonetic": "/wu:nd/",
    "root": "wound (创伤 伤 vt.使受伤)",
    "meaning": "创伤，伤 vt.使受伤",
    "example": "Please wound it."
  },
  {
    "word": "wrap",
    "phonetic": "/ræp/",
    "root": "wrap (裹 包 捆 n.披肩)",
    "meaning": "裹，包，捆 n.披肩",
    "example": "You can wrap it."
  },
  {
    "word": "wreck",
    "phonetic": "/rek/",
    "root": "wreck (失事 残骸 vt.破坏)",
    "meaning": "失事；残骸 vt.破坏",
    "example": "This is the wreck."
  },
  {
    "word": "wrist",
    "phonetic": "/rist/",
    "root": "wrist (腕 腕关节)",
    "meaning": "腕，腕关节",
    "example": "I like the wrist."
  },
  {
    "word": "x-ray",
    "phonetic": "/'eks'rei/",
    "root": "x + ray",
    "meaning": "X 射线， X 光",
    "example": "I can see the x-ray."
  },
  {
    "word": "yard",
    "phonetic": "/ja:d/",
    "root": "yard (院子 庭院 场地)",
    "meaning": "院子，庭院；场地",
    "example": "This is the yard."
  },
  {
    "word": "yawn",
    "phonetic": "/jɔ :n/",
    "root": "yawn (打呵欠 n.呵欠)",
    "meaning": "打呵欠 n.呵欠",
    "example": "Please yawn it."
  },
  {
    "word": "yearly",
    "phonetic": "/jo:li/",
    "root": "year(年) + -ly(副词（...地）)",
    "meaning": "每年的 ad.一年一度",
    "example": "It looks yearly."
  },
  {
    "word": "yield",
    "phonetic": "/ji:ld/",
    "root": "yield (&vi.出产 n.产量)",
    "meaning": "&vi.出产 n.产量",
    "example": "We yield it."
  },
  {
    "word": "youth",
    "phonetic": "/ju:θ/",
    "root": "you(你你们) + -th(名词（性质）)",
    "meaning": "青春；青年们；青年",
    "example": "I like the youth."
  },
  {
    "word": "zone",
    "phonetic": "/zɔun/",
    "root": "zone (地区 区域 范围)",
    "meaning": "地区，区域，范围",
    "example": "Look at the zone."
  },
  {
    "word": "abnormal",
    "phonetic": "/æb’nɔ :mə l/",
    "root": "abnormal (不正常的 变态的)",
    "meaning": "不正常的；变态的",
    "example": "It is very abnormal."
  },
  {
    "word": "abolish",
    "phonetic": "/a’boliʃ/",
    "root": "abolish (废除 取消)",
    "meaning": "废除，取消",
    "example": "I abolish it."
  },
  {
    "word": "abrupt",
    "phonetic": "/ə'brApt/",
    "root": "abrupt (突然的 意外的 唐突的)",
    "meaning": "突然的，意外的，唐突的",
    "example": "It is very abrupt."
  },
  {
    "word": "absurd",
    "phonetic": "/ɔb'sə :d/",
    "root": "absurd (不合理的 荒唐的)",
    "meaning": "不合理的，荒唐的",
    "example": "This is very absurd."
  },
  {
    "word": "abundance",
    "phonetic": "/ə ’bAndons/",
    "root": "abundance (丰富 充裕)",
    "meaning": "丰富，充裕",
    "example": "I can see the abundance."
  },
  {
    "word": "academy",
    "phonetic": "/o'kædoəmi/",
    "root": "academy (私立中学 专科院校)",
    "meaning": "私立中学；专科院校",
    "example": "Look at the academy."
  },
  {
    "word": "accessory",
    "phonetic": "/æk'sesəri/",
    "root": "access(/ v. 通道入径存取（) + -ory(...的/场所)",
    "meaning": "同谋 a.附属的",
    "example": "This is the accessory."
  },
  {
    "word": "accord",
    "phonetic": "/ɔ’kɔ :d/",
    "root": "accord (一致(～with) 给予)",
    "meaning": "一致(～with); 给予",
    "example": "I accord it."
  },
  {
    "word": "acknowledge",
    "phonetic": "/ok’nolid3/",
    "root": "acknowledge (承认 告知收到)",
    "meaning": "承认；告知收到",
    "example": "I acknowledge it."
  },
  {
    "word": "acquaint",
    "phonetic": "/ə'kweint/",
    "root": "acquaint (使认识 使了解)",
    "meaning": "使认识，使了解",
    "example": "I acquaint it."
  },
  {
    "word": "acquisition",
    "phonetic": "/‘ækwi'ziʃən/",
    "root": "acquisition (获得 添加的物品)",
    "meaning": "获得，添加的物品",
    "example": "I can see the acquisition."
  },
  {
    "word": "activate",
    "phonetic": "/'æktiveit/",
    "root": "activate (刺激 使活动)",
    "meaning": "刺激，使活动",
    "example": "Please activate it."
  },
  {
    "word": "acute",
    "phonetic": "/ə’kju:t/",
    "root": "acute (敏锐的)",
    "meaning": "敏锐的",
    "example": "It is very acute."
  },
  {
    "word": "adhere",
    "phonetic": "/od’hiə/",
    "root": "adhere ((fml)粘附 追随 坚)",
    "meaning": "(fml)粘附；追随；坚持(~to sth)",
    "example": "Please adhere it."
  },
  {
    "word": "adjacent",
    "phonetic": "/ə’dseisənt/",
    "root": "adjacent (毗连的 紧接着的)",
    "meaning": "毗连的；紧接着的",
    "example": "It looks adjacent."
  },
  {
    "word": "adjoin",
    "phonetic": "/a’d3oin/",
    "root": "adjoin (贴近 毗连 靠近)",
    "meaning": "贴近，毗连；靠近",
    "example": "We adjoin it."
  },
  {
    "word": "administer",
    "phonetic": "/od'ministə/",
    "root": "administer (执行 管理 治理)",
    "meaning": "执行，管理，治理，",
    "example": "I administer it."
  },
  {
    "word": "adolescent",
    "phonetic": "/ædɔ'lesənt/",
    "root": "adolescent (青春期的 青年的 n.青)",
    "meaning": "青春期的，青年的 n.青少年 advent/ 'ædvənt/n.来到，来临",
    "example": "This is the adolescent."
  },
  {
    "word": "adverse",
    "phonetic": "/'ædvə :s/",
    "root": "adverse (不利的 敌对的 相反的 )",
    "meaning": "不利的，敌对的，相反的，逆的",
    "example": "It looks adverse."
  },
  {
    "word": "advertise",
    "phonetic": "/'ædvətaiz/",
    "root": "advertise (通知 vi.登广告)",
    "meaning": "通知 vi.登广告",
    "example": "Please advertise it."
  },
  {
    "word": "advocate",
    "phonetic": "/'ædvokit/",
    "root": "advocate (辩护者vt.拥护)",
    "meaning": "辩护者vt.拥护",
    "example": "Please advocate it."
  },
  {
    "word": "aerial",
    "phonetic": "/'səriol/",
    "root": "aerial (空气的 航空的)",
    "meaning": "空气的；航空的",
    "example": "It looks aerial."
  },
  {
    "word": "aesthetic",
    "phonetic": "/i:s’θ etik/",
    "root": "aesthetic (美学的 审美的 有美感)",
    "meaning": "美学的，审美的，有美感",
    "example": "It is very aesthetic."
  },
  {
    "word": "affiliate",
    "phonetic": "/o’filieit/",
    "root": "affiliate (附属 接纳 vi. 有关)",
    "meaning": "附属，接纳 vi. 有关",
    "example": "We affiliate it."
  },
  {
    "word": "affirm",
    "phonetic": "/ɔ’fə :m/",
    "root": "affirm (断言 批准 证实)",
    "meaning": "断言，批准；证实",
    "example": "Please affirm it."
  },
  {
    "word": "afflict",
    "phonetic": "/ə'flikt/",
    "root": "afflict (使痛苦 折磨)",
    "meaning": "使痛苦，折磨",
    "example": "Please afflict it."
  },
  {
    "word": "agenda",
    "phonetic": "/o'dsendɔ/",
    "root": "agenda (议程 应办事项)",
    "meaning": "议程，应办事项",
    "example": "Look at the agenda."
  },
  {
    "word": "aggravate",
    "phonetic": "/'ægrəveit/",
    "root": "aggravate (使恶化 使更加重)",
    "meaning": "使恶化，使更加重",
    "example": "I aggravate it."
  },
  {
    "word": "agitation",
    "phonetic": "/ædsi'teifən/",
    "root": "agitation (鼓动 煽动 搅动)",
    "meaning": "鼓动，煽动；搅动",
    "example": "Look at the agitation."
  },
  {
    "word": "agony",
    "phonetic": "/'ægoni/",
    "root": "agony (极度痛苦)",
    "meaning": "极度痛苦",
    "example": "Look at the agony."
  },
  {
    "word": "agreeable",
    "phonetic": "/ə'griobl/",
    "root": "agree(同意 赞成) + -able(可...的)",
    "meaning": "惬意的；同意的",
    "example": "It looks agreeable."
  },
  {
    "word": "alert",
    "phonetic": "/ɔ’lɔ :t/",
    "root": "alert (警惕的 活跃的)",
    "meaning": "警惕的；活跃的",
    "example": "It is very alert."
  },
  {
    "word": "alien",
    "phonetic": "/'eiljon/",
    "root": "alien (外国的 n.外国人)",
    "meaning": "外国的 n.外国人",
    "example": "It is alien."
  },
  {
    "word": "allege",
    "phonetic": "/a’led3/",
    "root": "allege (宣称 申述 主张 断言)",
    "meaning": "宣称，申述，主张，断言",
    "example": "You can allege it."
  },
  {
    "word": "alleviate",
    "phonetic": "/ə'li:vieit/",
    "root": "alleviate (减轻 使缓和)",
    "meaning": "减轻，使缓和",
    "example": "Please alleviate it."
  },
  {
    "word": "alliance",
    "phonetic": "/ə'laions/",
    "root": "alliance (联盟 联合)",
    "meaning": "联盟，联合",
    "example": "I like the alliance."
  },
  {
    "word": "allocate",
    "phonetic": "/'ælokeit/",
    "root": "allocate (分派 分配)",
    "meaning": "分派，分配",
    "example": "We allocate it."
  },
  {
    "word": "allowance",
    "phonetic": "/o’lauons/",
    "root": "allow(允许准许) + -ance(名词（性质/状态）)",
    "meaning": "津贴，补助费",
    "example": "Look at the allowance."
  },
  {
    "word": "ally",
    "phonetic": "/'ælai,ɔ'lai/",
    "root": "ally (盟国 同盟者 伙伴)",
    "meaning": "盟国，同盟者，伙伴",
    "example": "Look at the ally."
  },
  {
    "word": "alongside",
    "phonetic": "/ə'loŋ'said/",
    "root": "alongside (在 …旁边)",
    "meaning": "在 …旁边",
    "example": "He did it alongside."
  },
  {
    "word": "alternate",
    "phonetic": "/ɔ :l’tə :nit/",
    "root": "alternate (使交替 a.交替的)",
    "meaning": "使交替 a.交替的",
    "example": "You can alternate it."
  },
  {
    "word": "amateur",
    "phonetic": "/'æmotə :/",
    "root": "amateur (业余的n.业余爱好者)",
    "meaning": "业余的n.业余爱好者",
    "example": "It is amateur."
  },
  {
    "word": "ambassador",
    "phonetic": "/æm'bæsodɔ/",
    "root": "ambassador (大使 使节)",
    "meaning": "大使，使节",
    "example": "I can see the ambassador."
  },
  {
    "word": "ambiguous",
    "phonetic": "/æm'bigjuos/",
    "root": "ambiguous (模棱两可的 分歧的)",
    "meaning": "模棱两可的；分歧的",
    "example": "It is very ambiguous."
  },
  {
    "word": "ambitious",
    "phonetic": "/æm'biʃə s/",
    "root": "ambitious (有雄心的 热望的)",
    "meaning": "有雄心的；热望的",
    "example": "This is very ambitious."
  },
  {
    "word": "amend",
    "phonetic": "/ə'mend/",
    "root": "amend (修正 改善 vi.改过自)",
    "meaning": "修正，改善，vi.改过自新",
    "example": "Please amend it."
  },
  {
    "word": "amends",
    "phonetic": "/ə'mendz/",
    "root": "amends (赔偿)",
    "meaning": "赔偿",
    "example": "Look at the amends."
  },
  {
    "word": "ample",
    "phonetic": "/‘æmpl/",
    "root": "ample (足够的 宽敞的)",
    "meaning": "足够的；宽敞的",
    "example": "This is very ample."
  },
  {
    "word": "amplify",
    "phonetic": "/‘æmplifai/",
    "root": "amplify (放大 增强 扩大)",
    "meaning": "放大，增强；扩大",
    "example": "I amplify it."
  },
  {
    "word": "analogy",
    "phonetic": "/ə'næləd3i/",
    "root": "analogy (相似 类似 比拟)",
    "meaning": "相似，类似；比拟",
    "example": "I can see the analogy."
  },
  {
    "word": "analytic",
    "phonetic": "/æno'litik/",
    "root": "analytic (分析的 解析的)",
    "meaning": "分析的，解析的",
    "example": "This is very analytic."
  },
  {
    "word": "analytical",
    "phonetic": "/ænə'litikl/",
    "root": "analytic(分析的 解析的) + -al(...的)",
    "meaning": "分析的，解析的",
    "example": "It is very analytical."
  },
  {
    "word": "angel",
    "phonetic": "/‘eindsə l/",
    "root": "angel (天使 神差 安琪儿)",
    "meaning": "天使，神差，安琪儿",
    "example": "I can see the angel."
  },
  {
    "word": "anniversary",
    "phonetic": "/,æni'və :səri/",
    "root": "anniversary (周年纪念日)",
    "meaning": "周年纪念日",
    "example": "Look at the anniversary."
  },
  {
    "word": "anonymous",
    "phonetic": "/ə'nɔnimɔ s/",
    "root": "anonymous (匿名的)",
    "meaning": "匿名的",
    "example": "This is very anonymous."
  },
  {
    "word": "antarctic",
    "phonetic": "/ænt'a:ktik/",
    "root": "antarctic (南极的 n.南极区)",
    "meaning": "南极的 n.南极区",
    "example": "It is antarctic."
  },
  {
    "word": "antique",
    "phonetic": "/æn'ti:k/",
    "root": "antique (古代的 n.古物)",
    "meaning": "古代的 n.古物",
    "example": "I like the antique."
  },
  {
    "word": "appendix",
    "phonetic": "/ə'pendiks/",
    "root": "appendix (附录 附属物 阑尾)",
    "meaning": "附录，附属物；阑尾",
    "example": "I can see the appendix."
  },
  {
    "word": "applaud",
    "phonetic": "/ə'plɔ :d/",
    "root": "applaud (喝彩 欢呼 vi.欢呼)",
    "meaning": "喝彩；欢呼 vi.欢呼",
    "example": "We applaud it."
  },
  {
    "word": "appraisal",
    "phonetic": "/ə'preizl/",
    "root": "appraisal (评价 估价 鉴定)",
    "meaning": "评价，估价，鉴定",
    "example": "I can see the appraisal."
  },
  {
    "word": "appreciable",
    "phonetic": "/ə'pri:ʃəbl/",
    "root": "appreciable (可估价的 可察觉的 ap)",
    "meaning": "可估价的；可察觉的 apprehension/æpri'henfən/n.理解，忧惧，逮捕",
    "example": "It is very appreciable."
  },
  {
    "word": "apt",
    "phonetic": "/æpt/",
    "root": "apt (恰当的 聪明的)",
    "meaning": "恰当的；聪明的",
    "example": "This is very apt."
  },
  {
    "word": "arc",
    "phonetic": "/a:k/",
    "root": "arc (弧 弓形物 弧光)",
    "meaning": "弧，弓形物；弧光",
    "example": "This is the arc."
  },
  {
    "word": "arch",
    "phonetic": "/a:tʃ/",
    "root": "arch (拱门 vt.用拱连接)",
    "meaning": "拱门 vt.用拱连接",
    "example": "This is the arch."
  },
  {
    "word": "architect",
    "phonetic": "/'a:kitekt/",
    "root": "architect (建筑师 创造者)",
    "meaning": "建筑师；创造者",
    "example": "I can see the architect."
  },
  {
    "word": "arctic",
    "phonetic": "/'a:ktik/",
    "root": "arctic (北极的 n.北极)",
    "meaning": "北极的 n.北极",
    "example": "It is very arctic."
  },
  {
    "word": "array",
    "phonetic": "/ə’rei/",
    "root": "array (装扮 n.队列 排列)",
    "meaning": "装扮 n.队列；排列",
    "example": "We array it."
  },
  {
    "word": "articulate",
    "phonetic": "/a:'tikjulit/",
    "root": "articulate (发音清晰的 听得懂的 a)",
    "meaning": "发音清晰的，听得懂的 ascend/ɔ'send/vi.攀登，登高；追溯",
    "example": "It looks articulate."
  },
  {
    "word": "ascertain",
    "phonetic": "/æso’tein/",
    "root": "ascertain (查明 确定 弄清)",
    "meaning": "查明，确定，弄清",
    "example": "I ascertain it."
  },
  {
    "word": "ascribe",
    "phonetic": "/ɔ s'kraib/",
    "root": "ascribe (把 …归于)",
    "meaning": "把 …归于",
    "example": "Please ascribe it."
  },
  {
    "word": "assault",
    "phonetic": "/ɔ'sɔ :lt/",
    "root": "assault (袭击 殴打 n.攻击)",
    "meaning": "袭击；殴打 n.攻击",
    "example": "We assault it."
  },
  {
    "word": "assert",
    "phonetic": "/ɔ'sɔ :t/",
    "root": "assert (断言 宣称 维护)",
    "meaning": "断言，宣称；维护",
    "example": "You can assert it."
  },
  {
    "word": "asset",
    "phonetic": "/'æset/",
    "root": "asset (资产 有用的东西)",
    "meaning": "资产，有用的东西",
    "example": "Look at the asset."
  },
  {
    "word": "assimilate",
    "phonetic": "/o’simileit/",
    "root": "assimilate (使同化 吸收 比较)",
    "meaning": "使同化，吸收，比较",
    "example": "You can assimilate it."
  },
  {
    "word": "assumption",
    "phonetic": "/ə'sAmpfən/",
    "root": "assumption (采取 假定 傲慢 ass)",
    "meaning": "采取；假定；傲慢 assurance/ə’ʃuərəns/n.保证；财产转让书",
    "example": "I like the assumption."
  },
  {
    "word": "astronomy",
    "phonetic": "/os'trɔnɔmi/",
    "root": "astronomy (天文学)",
    "meaning": "天文学",
    "example": "Look at the astronomy."
  },
  {
    "word": "athlete",
    "phonetic": "/'æθli:t/",
    "root": "athlete (运动员 田径运动员)",
    "meaning": "运动员；田径运动员",
    "example": "I like the athlete."
  },
  {
    "word": "attendance",
    "phonetic": "/ə'tendons/",
    "root": "attend(看护照料服侍出席参加) + -ance(名词（性质/状态）)",
    "meaning": "到场；出席人数",
    "example": "I can see the attendance."
  },
  {
    "word": "attendant",
    "phonetic": "/o'tendənt/",
    "root": "attend(看护照料服侍出席参加) + -ant(...的/人/物)",
    "meaning": "侍者；护理人员",
    "example": "I can see the attendant."
  },
  {
    "word": "attorney",
    "phonetic": "/ə'tə :ni/",
    "root": "attorney (代理人 辩护律师)",
    "meaning": "代理人；辩护律师",
    "example": "This is the attorney."
  },
  {
    "word": "augment",
    "phonetic": "/ɔ :g'ment,'ɔ :gmənt/",
    "root": "augment (n.增加 增大 auth)",
    "meaning": "vi.n.增加，增大 authentic /ɔ :' θ entik/a.真实的，可靠的，可信的",
    "example": "We augment it."
  },
  {
    "word": "authoritative",
    "phonetic": "/ɔ :'θɔritotiv/",
    "root": "authoritative (权威的 有权威的 命令式)",
    "meaning": "权威的，有权威的，命令式 的",
    "example": "It is authoritative."
  },
  {
    "word": "authorize",
    "phonetic": "/'ɔ :θɔraiz/",
    "root": "author(作者作家) + -ize(使...化)",
    "meaning": "授权与，批准，委托代替 automation /ɔ :to'meiʃən/n.自动，自动化",
    "example": "We authorize it."
  },
  {
    "word": "autonomy",
    "phonetic": "/ɔ :’tɔnəmi/",
    "root": "autonomy (自治)",
    "meaning": "自治",
    "example": "Look at the autonomy."
  },
  {
    "word": "avail",
    "phonetic": "/ə'veil/",
    "root": "avail (有益于 n.效用)",
    "meaning": "有益于 n.效用",
    "example": "Please avail it."
  },
  {
    "word": "avert",
    "phonetic": "/ə'və :t/",
    "root": "avert (转开 避免 防止)",
    "meaning": "转开，避免，防止",
    "example": "You can avert it."
  },
  {
    "word": "aviation",
    "phonetic": "/eivi'eiʃən/",
    "root": "aviation (飞行)",
    "meaning": "飞行",
    "example": "I can see the aviation."
  },
  {
    "word": "axis",
    "phonetic": "/'æksis/",
    "root": "axis (轴 轴线 第二颈椎)",
    "meaning": "轴，轴线；第二颈椎",
    "example": "I can see the axis."
  },
  {
    "word": "bachelor",
    "phonetic": "/'bætʃə lə/",
    "root": "bachelor (未婚男子 学士)",
    "meaning": "未婚男子；学士",
    "example": "This is the bachelor."
  },
  {
    "word": "badge",
    "phonetic": "/bæds/",
    "root": "badge (徽章 像章 标志)",
    "meaning": "徽章，像章；标志",
    "example": "I like the badge."
  },
  {
    "word": "baffle",
    "phonetic": "/'bæfl/",
    "root": "baffle (使挫折 n.迷惑)",
    "meaning": "使挫折 n.迷惑",
    "example": "I baffle it."
  },
  {
    "word": "bald",
    "phonetic": "/bɔ :ld/",
    "root": "bald (秃头的 无毛的)",
    "meaning": "秃头的；无毛的",
    "example": "It is bald."
  },
  {
    "word": "ballet",
    "phonetic": "/'bælei,bæ'lei/",
    "root": "ballet (芭蕾舞 舞剧)",
    "meaning": "芭蕾舞；舞剧",
    "example": "This is the ballet."
  },
  {
    "word": "ban",
    "phonetic": "/bæn/",
    "root": "ban (禁令 vt.禁止 取缔)",
    "meaning": "禁令 vt.禁止，取缔",
    "example": "I like the ban."
  },
  {
    "word": "bandage",
    "phonetic": "/‘bændid3/",
    "root": "band(乐队) + -age(名词（行为/状态）)",
    "meaning": "绷带，包带",
    "example": "This is the bandage."
  },
  {
    "word": "bankrupt",
    "phonetic": "/'bæŋkrəpt/",
    "root": "bankrupt (破产的 vt.使破产)",
    "meaning": "破产的 vt.使破产",
    "example": "It is bankrupt."
  },
  {
    "word": "barely",
    "phonetic": "/‘bsə li/",
    "root": "bare(裸露的光秃秃的) + -ly(副词（...地）)",
    "meaning": "仅仅，勉强",
    "example": "He ran barely."
  },
  {
    "word": "barren",
    "phonetic": "/'bærən/",
    "root": "barren (贫瘠的 不妊的)",
    "meaning": "贫瘠的；不妊的",
    "example": "It is very barren."
  },
  {
    "word": "basement",
    "phonetic": "/‘beismɔnt/",
    "root": "base(以…作根据基于) + -ment(名词（行为/结果）)",
    "meaning": "地下室；地窖；底层",
    "example": "I like the basement."
  },
  {
    "word": "batch",
    "phonetic": "/bætʃ/",
    "root": "batch (一组 分批 成批 批)",
    "meaning": "一组，分批，成批，批",
    "example": "This is the batch."
  },
  {
    "word": "bearing",
    "phonetic": "/‘bɛərip/",
    "root": "bearing (支承 忍受 方位)",
    "meaning": "支承；忍受；方位",
    "example": "This is the bearing."
  },
  {
    "word": "beforehand",
    "phonetic": "/bi'fɔ :hænd/",
    "root": "beforehand (预先 提前地)",
    "meaning": "预先；提前地",
    "example": "They worked beforehand."
  },
  {
    "word": "betray",
    "phonetic": "/bi'trei/",
    "root": "betray (背叛 辜负 泄漏)",
    "meaning": "背叛；辜负；泄漏",
    "example": "We betray it."
  },
  {
    "word": "bewilder",
    "phonetic": "/bi'wildɔ/",
    "root": "bewilder (迷惑 把 …弄糊涂)",
    "meaning": "迷惑，把 …弄糊涂",
    "example": "You can bewilder it."
  },
  {
    "word": "bias",
    "phonetic": "/‘baiə s/",
    "root": "bias (偏见 偏袒 斜线 vt.)",
    "meaning": "偏见，偏袒，斜线 vt.使有偏见",
    "example": "I can see the bias."
  },
  {
    "word": "bibliography",
    "phonetic": "/bibli'ɔgrəfi/",
    "root": "bibliography (参考书目)",
    "meaning": "参考书目",
    "example": "This is the bibliography."
  },
  {
    "word": "bid",
    "phonetic": "/bid/",
    "root": "bid (出价 vt.vi.命令 )",
    "meaning": "出价 vt.vi.命令，吩咐，投标",
    "example": "We bid it."
  },
  {
    "word": "biography",
    "phonetic": "/bai'ɔgrofi/",
    "root": "词根 bio(生命)",
    "meaning": "传记",
    "example": "I like the biography."
  },
  {
    "word": "bizarre",
    "phonetic": "/bi'za:/",
    "root": "bizarre (奇异的)",
    "meaning": "奇异的",
    "example": "It is bizarre."
  },
  {
    "word": "blaze",
    "phonetic": "/bleiz/",
    "root": "blaze (火 闪光 vi.燃烧)",
    "meaning": "火；闪光 vi.燃烧",
    "example": "This is the blaze."
  },
  {
    "word": "bleak",
    "phonetic": "/bli:k/",
    "root": "bleak (萧瑟的 苍白的 荒凉的)",
    "meaning": "萧瑟的，苍白的，荒凉的",
    "example": "This is very bleak."
  },
  {
    "word": "bless",
    "phonetic": "/bles/",
    "root": "bless (为 …祝福)",
    "meaning": "为 …祝福",
    "example": "Please bless it."
  },
  {
    "word": "blossom",
    "phonetic": "/‘blɔ səm/",
    "root": "blossom (花 开花 vi.开花)",
    "meaning": "花，开花 vi.开花",
    "example": "I like the blossom."
  },
  {
    "word": "blunder",
    "phonetic": "/‘blAndə/",
    "root": "blunder (犯大错 n.大错)",
    "meaning": "犯大错 n.大错",
    "example": "You can blunder it."
  },
  {
    "word": "blunt",
    "phonetic": "/blAnt/",
    "root": "blunt (钝的 坦率的 麻痹的)",
    "meaning": "钝的，坦率的，麻痹的",
    "example": "This is very blunt."
  },
  {
    "word": "blush",
    "phonetic": "/blAf/",
    "root": "blush (脸红 害臊 n.脸红)",
    "meaning": "脸红，害臊 n.脸红",
    "example": "I blush it."
  },
  {
    "word": "bonus",
    "phonetic": "/'bounə s/",
    "root": "bonus (奖金 红利)",
    "meaning": "奖金，红利",
    "example": "I like the bonus."
  },
  {
    "word": "boom",
    "phonetic": "/bu:m/",
    "root": "boom (急速发展 繁荣 隆隆响)",
    "meaning": "n. 急速发展，繁荣，隆隆响",
    "example": "I like the boom."
  },
  {
    "word": "boost",
    "phonetic": "/bu:st/",
    "root": "boost (推进 支援 吹捧)",
    "meaning": "n.推进，支援，吹捧",
    "example": "Please boost it."
  },
  {
    "word": "boycott",
    "phonetic": "/‘boikət/",
    "root": "boycott (&n.联合抵制)",
    "meaning": "&n.联合抵制",
    "example": "I boycott it."
  },
  {
    "word": "brace",
    "phonetic": "/breis/",
    "root": "brace (支柱 vt.拉紧 撑牢)",
    "meaning": "支柱 vt.拉紧，撑牢",
    "example": "I like the brace."
  },
  {
    "word": "bracket",
    "phonetic": "/‘brækit/",
    "root": "bracket (支架 括弧 托架)",
    "meaning": "支架，括弧，托架",
    "example": "Look at the bracket."
  },
  {
    "word": "breakdown",
    "phonetic": "/'breikdaun/",
    "root": "breakdown (崩溃 倒塌 失败)",
    "meaning": "崩溃，倒塌；失败",
    "example": "I can see the breakdown."
  },
  {
    "word": "bribe",
    "phonetic": "/braib/",
    "root": "bribe (贿赂 vt.向 …行贿)",
    "meaning": "贿赂 vt.向 …行贿",
    "example": "Look at the bribe."
  },
  {
    "word": "brisk",
    "phonetic": "/brisk/",
    "root": "brisk (活泼的 清新的)",
    "meaning": "活泼的；清新的",
    "example": "This is very brisk."
  },
  {
    "word": "brittle",
    "phonetic": "/‘britl/",
    "root": "brittle (脆的 易损坏的)",
    "meaning": "脆的；易损坏的",
    "example": "It looks brittle."
  },
  {
    "word": "bronze",
    "phonetic": "/brɔnz/",
    "root": "bronze (青铜色)",
    "meaning": "青铜色",
    "example": "This is the bronze."
  },
  {
    "word": "brood",
    "phonetic": "/bru:d/",
    "root": "brood (同窝幼鸟 vt.孵(蛋))",
    "meaning": "同窝幼鸟 vt.孵(蛋)",
    "example": "Look at the brood."
  },
  {
    "word": "bruise",
    "phonetic": "/bru:z/",
    "root": "bruise (青肿 伤痕 擦伤)",
    "meaning": "青肿，伤痕；擦伤",
    "example": "This is the bruise."
  },
  {
    "word": "brutal",
    "phonetic": "/‘bru:tl/",
    "root": "brutal (残忍的 野蛮的 不讲理的)",
    "meaning": "残忍的，野蛮的，不讲理的",
    "example": "It looks brutal."
  },
  {
    "word": "bud",
    "phonetic": "/bAd/",
    "root": "bud (芽 萌芽 蓓蕾)",
    "meaning": "芽，萌芽；蓓蕾",
    "example": "I can see the bud."
  },
  {
    "word": "budget",
    "phonetic": "/‘bAd3it/",
    "root": "budget (预算 预算案)",
    "meaning": "预算，预算案",
    "example": "I can see the budget."
  },
  {
    "word": "buffer",
    "phonetic": "/'bAfə/",
    "root": "buffer (缓冲 缓冲区 vt.缓冲)",
    "meaning": "缓冲，缓冲区 vt.缓冲",
    "example": "Look at the buffer."
  },
  {
    "word": "bug",
    "phonetic": "/bAg/",
    "root": "bug (虫子 臭虫)",
    "meaning": "虫子；臭虫",
    "example": "Look at the bug."
  },
  {
    "word": "bull",
    "phonetic": "/bul/",
    "root": "bull (买空的窗体顶端)",
    "meaning": "买空的窗体顶端",
    "example": "I like the bull."
  },
  {
    "word": "bump",
    "phonetic": "/bAmp/",
    "root": "bump (撞击 vi.撞 n.肿块)",
    "meaning": "撞击 vi.撞 n.肿块",
    "example": "You can bump it."
  },
  {
    "word": "bunch",
    "phonetic": "/bAntʃ/",
    "root": "bunch (束 球 串 一群)",
    "meaning": "束，球，串； 一群",
    "example": "Look at the bunch."
  },
  {
    "word": "bureaucracy",
    "phonetic": "/bjuə' rɔkrəsi/",
    "root": "bureaucracy (官僚主义 官僚机构)",
    "meaning": "官僚主义；官僚机构",
    "example": "This is the bureaucracy."
  },
  {
    "word": "burial",
    "phonetic": "/‘beriol/",
    "root": "burial (安葬 埋葬 埋藏)",
    "meaning": "安葬，埋葬，埋藏",
    "example": "I can see the burial."
  },
  {
    "word": "buzz",
    "phonetic": "/bAz/",
    "root": "buzz ((蜂等)嗡嗡叫)",
    "meaning": "(蜂等)嗡嗡叫",
    "example": "Please buzz it."
  },
  {
    "word": "bypass",
    "phonetic": "/‘bai-pa:s/",
    "root": "bypass (旁通管 vt.绕过)",
    "meaning": "旁通管 vt.绕过",
    "example": "Look at the bypass."
  },
  {
    "word": "cafeteria",
    "phonetic": "/kæfi’tioriə/",
    "root": "cafeteria (自助食堂)",
    "meaning": "自助食堂",
    "example": "Look at the cafeteria."
  },
  {
    "word": "canvas",
    "phonetic": "/'kænvɔ s/",
    "root": "canvas (粗帆布 一块油画布)",
    "meaning": "粗帆布； 一块油画布",
    "example": "Look at the canvas."
  },
  {
    "word": "capsule",
    "phonetic": "/'kæpsju:l/",
    "root": "词根 cap(拿/取)",
    "meaning": "胶囊，瓶帽，太空舱",
    "example": "I can see the capsule."
  },
  {
    "word": "captive",
    "phonetic": "/‘kæptiv/",
    "root": "词根 cap(拿/取)",
    "meaning": "俘虏，被监禁的人",
    "example": "This is the captive."
  },
  {
    "word": "cartoon",
    "phonetic": "/ka:'tu:n/",
    "root": "cartoon (漫画 动画片)",
    "meaning": "漫画，动画片",
    "example": "This is the cartoon."
  },
  {
    "word": "carve",
    "phonetic": "/ka:v/",
    "root": "carve (刻 雕刻 切开)",
    "meaning": "刻，雕刻；切开",
    "example": "Please carve it."
  },
  {
    "word": "casualty",
    "phonetic": "/'kæ3juə lti/",
    "root": "casualty (伤亡 受害者)",
    "meaning": "伤亡，受害者",
    "example": "Look at the casualty."
  },
  {
    "word": "category",
    "phonetic": "/‘kætigəri/",
    "root": "category (种类 类目 范畴)",
    "meaning": "种类，类目；范畴",
    "example": "This is the category."
  },
  {
    "word": "cater",
    "phonetic": "/‘keitə/",
    "root": "cat(猫) + -er(人/物/工具)",
    "meaning": "迎合，投合",
    "example": "Please cater it."
  },
  {
    "word": "cathedral",
    "phonetic": "/kə’θi:drə l/",
    "root": "cathedral (总教堂 大教堂)",
    "meaning": "总教堂；大教堂",
    "example": "Look at the cathedral."
  },
  {
    "word": "catholic",
    "phonetic": "/'kæθə lik/",
    "root": "catholic (天主教的 n.天主教徒)",
    "meaning": "天主教的 n.天主教徒",
    "example": "This is very catholic."
  },
  {
    "word": "caution",
    "phonetic": "/‘kɔ :ʃfən/",
    "root": "caution (小心 告诫 vt.警告)",
    "meaning": "小心；告诫 vt.警告",
    "example": "I like the caution."
  },
  {
    "word": "cautious",
    "phonetic": "/‘kɔ :ʃə s/",
    "root": "cautious (小心的 谨慎的)",
    "meaning": "小心的，谨慎的",
    "example": "This is very cautious."
  },
  {
    "word": "cavity",
    "phonetic": "/'kæviti/",
    "root": "cavity (洞 穴 空腔)",
    "meaning": "洞，穴，空腔",
    "example": "This is the cavity."
  },
  {
    "word": "cellar",
    "phonetic": "/'selə/",
    "root": "cellar (地窑 地下室)",
    "meaning": "地窑，地下室",
    "example": "I like the cellar."
  },
  {
    "word": "census",
    "phonetic": "/'sensə s/",
    "root": "census (户口普查 vt.统计调查)",
    "meaning": "户口普查 vt.统计调查",
    "example": "I can see the census."
  },
  {
    "word": "ceramic",
    "phonetic": "/si'ræmik/",
    "root": "ceramic (陶器的 n. 陶瓷制品)",
    "meaning": "陶器的 n. 陶瓷制品",
    "example": "It looks ceramic."
  },
  {
    "word": "cereal",
    "phonetic": "/'sioriə l/",
    "root": "cereal (谷类 五谷 禾谷)",
    "meaning": "谷类，五谷，禾谷",
    "example": "Look at the cereal."
  },
  {
    "word": "certainty",
    "phonetic": "/‘sə :tnti/",
    "root": "certainty (确实性 确信 确实)",
    "meaning": "确实性，确信，确实",
    "example": "I like the certainty."
  },
  {
    "word": "certify",
    "phonetic": "/'sə :tifai/",
    "root": "certify (证明 保证)",
    "meaning": "vi. 证明，保证",
    "example": "I certify it."
  },
  {
    "word": "chaos",
    "phonetic": "/‘keiɔ s/",
    "root": "chaos (大混乱 混沌)",
    "meaning": "大混乱，混沌",
    "example": "Look at the chaos."
  },
  {
    "word": "characterize",
    "phonetic": "/'kæriktəraiz/",
    "root": "character(（汉）字.字体品格) + -ize(使...化)",
    "meaning": "表示… 的特性",
    "example": "Please characterize it."
  },
  {
    "word": "charity",
    "phonetic": "/'tʃæriti/",
    "root": "charity (施舍 慈善事业)",
    "meaning": "施舍；慈善事业",
    "example": "Look at the charity."
  },
  {
    "word": "charm",
    "phonetic": "/tʃa:m/",
    "root": "charm (魅力 妩媚 vi.迷人)",
    "meaning": "魅力；妩媚 vi.迷人",
    "example": "I like the charm."
  },
  {
    "word": "charter",
    "phonetic": "/'tʃa:tə/",
    "root": "chart(图表) + -er(人/物/工具)",
    "meaning": "租 n.宪章；契据",
    "example": "Please charter it."
  },
  {
    "word": "chat",
    "phonetic": "/tʃæt/",
    "root": "chat (闲谈 vi. 闲谈 聊天)",
    "meaning": "闲谈 vi. 闲谈，聊天",
    "example": "Look at the chat."
  },
  {
    "word": "cherish",
    "phonetic": "/'tʃerif/",
    "root": "cherish (珍爱 怀有(感情))",
    "meaning": "珍爱；怀有(感情)",
    "example": "I cherish it."
  },
  {
    "word": "chip",
    "phonetic": "/tfip/",
    "root": "chip (薄片 碎片)",
    "meaning": "薄片，碎片",
    "example": "Look at the chip."
  },
  {
    "word": "chord",
    "phonetic": "/kɔ :d/",
    "root": "chord ((乐器的)弦 vi.协调)",
    "meaning": "(乐器的)弦 vi.协调",
    "example": "Look at the chord."
  },
  {
    "word": "chorus",
    "phonetic": "/‘kɔ :rəs/",
    "root": "chorus (&vi.合唱)",
    "meaning": "&vi.合唱",
    "example": "This is the chorus."
  },
  {
    "word": "chronic",
    "phonetic": "/'krɔnik/",
    "root": "词根 chron(时间)",
    "meaning": "慢性的，习惯性的 n.慢性病患者 circulation / sə :kju'leifən//n.循",
    "example": "It looks chronic."
  },
  {
    "word": "circus",
    "phonetic": "/'sə :kəs/",
    "root": "circus (马戏 马戏团)",
    "meaning": "马戏；马戏团",
    "example": "I can see the circus."
  },
  {
    "word": "cite",
    "phonetic": "/sait/",
    "root": "cite (引用 引证 举例)",
    "meaning": "引用，引证；举例",
    "example": "Please cite it."
  },
  {
    "word": "civilian",
    "phonetic": "/si'viljən/",
    "root": "civil(国内的平民（非军人）的民) + -ian(人)",
    "meaning": "平民 a.平民的",
    "example": "I like the civilian."
  },
  {
    "word": "clamp",
    "phonetic": "/klæmp/",
    "root": "clamp (夹子 vt.夹住 夹紧)",
    "meaning": "夹子 vt.夹住，夹紧",
    "example": "I like the clamp."
  },
  {
    "word": "clarity",
    "phonetic": "/‘klæriti/",
    "root": "clarity (清楚 透明)",
    "meaning": "清楚，透明",
    "example": "Look at the clarity."
  },
  {
    "word": "clash",
    "phonetic": "/klæʃ/",
    "root": "clash (碰撞声 抵触 冲突)",
    "meaning": "碰撞声；抵触，冲突",
    "example": "I can see the clash."
  },
  {
    "word": "clasp",
    "phonetic": "/kla:sp/",
    "root": "clasp (扣子 钩子 别针)",
    "meaning": "扣子，钩子；别针",
    "example": "I can see the clasp."
  },
  {
    "word": "classic",
    "phonetic": "/'klæsik/",
    "root": "class((学校里的)班级 年级) + -ic(...的)",
    "meaning": "名著 a.不朽的",
    "example": "It looks classic."
  },
  {
    "word": "clause",
    "phonetic": "/klɔ :z/",
    "root": "clause (子句 条款)",
    "meaning": "子句，条款",
    "example": "I like the clause."
  },
  {
    "word": "clearance",
    "phonetic": "/‘kliorəns/",
    "root": "clear(清晰明亮的清楚的) + -ance(名词（性质/状态）)",
    "meaning": "清除，解除，间隙",
    "example": "Look at the clearance."
  },
  {
    "word": "client",
    "phonetic": "/'klaiont/",
    "root": "client (顾客 诉讼委托人)",
    "meaning": "顾客；诉讼委托人",
    "example": "I like the client."
  },
  {
    "word": "climax",
    "phonetic": "/'klaimæks/",
    "root": "climax (顶点 高潮)",
    "meaning": "顶点，高潮",
    "example": "Look at the climax."
  },
  {
    "word": "cling",
    "phonetic": "/kliŋ/",
    "root": "cling (粘住 依附 坚持)",
    "meaning": "粘住；依附；坚持",
    "example": "We cling it."
  },
  {
    "word": "clinic",
    "phonetic": "/klinik/",
    "root": "clinic (诊所 医务室 会诊)",
    "meaning": "诊所，医务室；会诊",
    "example": "Look at the clinic."
  },
  {
    "word": "clip",
    "phonetic": "/klip/",
    "root": "clip (剪 剪辑报刊)",
    "meaning": "剪；剪辑报刊",
    "example": "I clip it."
  },
  {
    "word": "clockwise",
    "phonetic": "/'klɔkwaiz/",
    "root": "clockwise (&ad.顺时针方向转的)",
    "meaning": "&ad.顺时针方向转的",
    "example": "It looks clockwise."
  },
  {
    "word": "closet",
    "phonetic": "/‘klɔzit/",
    "root": "closet (小房间 壁碗橱)",
    "meaning": "小房间；壁碗橱",
    "example": "Look at the closet."
  },
  {
    "word": "cluster",
    "phonetic": "/‘klAstə/",
    "root": "词根 clus(关闭)",
    "meaning": "一串 vt.使成群",
    "example": "This is the cluster."
  },
  {
    "word": "clutch",
    "phonetic": "/klAtʃ/",
    "root": "clutch (抓住 vi.掌握 攫)",
    "meaning": "抓住 vi.掌握，攫",
    "example": "We clutch it."
  },
  {
    "word": "coherent",
    "phonetic": "/kɔu'hiorənt/",
    "root": "coherent (粘着的 紧凑的)",
    "meaning": "粘着的；紧凑的",
    "example": "It looks coherent."
  },
  {
    "word": "coincide",
    "phonetic": "/kouin'said/",
    "root": "coincide (相符合 相巧合)",
    "meaning": "相符合；相巧合",
    "example": "I coincide it."
  },
  {
    "word": "coincidence",
    "phonetic": "/kɔuin’sidons/",
    "root": "coincidence (巧合 同时发生)",
    "meaning": "巧合，同时发生",
    "example": "Look at the coincidence."
  },
  {
    "word": "collaboration",
    "phonetic": "/kolæbə'reiʃən/",
    "root": "collaboration (合作 通敌)",
    "meaning": "合作，通敌",
    "example": "I can see the collaboration."
  },
  {
    "word": "collide",
    "phonetic": "/kə'laid/",
    "root": "collide (碰撞 冲突 抵触)",
    "meaning": "碰撞；冲突，抵触",
    "example": "You can collide it."
  },
  {
    "word": "colonial",
    "phonetic": "/kə’louniə l/",
    "root": "colonial (殖民地的 殖民的)",
    "meaning": "殖民地的，殖民的",
    "example": "This is very colonial."
  },
  {
    "word": "combat",
    "phonetic": "/'kɔmbæt/",
    "root": "combat (跟 …战斗 vi.格斗)",
    "meaning": "跟 …战斗 vi.格斗",
    "example": "I combat it."
  },
  {
    "word": "comedy",
    "phonetic": "/‘kɔmidi/",
    "root": "comedy (喜剧 喜剧场面)",
    "meaning": "喜剧；喜剧场面",
    "example": "I can see the comedy."
  },
  {
    "word": "comet",
    "phonetic": "/‘kɔmit/",
    "root": "comet (慧星)",
    "meaning": "慧星",
    "example": "Look at the comet."
  },
  {
    "word": "commemorate",
    "phonetic": "/k'memɔreit/",
    "root": "commemorate (纪念)",
    "meaning": "纪念",
    "example": "Please commemorate it."
  },
  {
    "word": "commence",
    "phonetic": "/kə'mens/",
    "root": "commence (开始 vi.获得学位)",
    "meaning": "开始 vi.获得学位",
    "example": "Please commence it."
  },
  {
    "word": "commend",
    "phonetic": "/ko'mend/",
    "root": "commend (称赞 表扬 推荐)",
    "meaning": "称赞，表扬；推荐",
    "example": "Please commend it."
  },
  {
    "word": "commitment",
    "phonetic": "/kə'mitmont/",
    "root": "commit(犯（罪错）自杀) + -ment(名词（行为/结果）)",
    "meaning": "委托，承担义务，赞助",
    "example": "I can see the commitment."
  },
  {
    "word": "commodity",
    "phonetic": "/kə ’mɔditi/",
    "root": "commodity (日用品 商品 物品)",
    "meaning": "日用品，商品，物品",
    "example": "I can see the commodity."
  },
  {
    "word": "commonplace",
    "phonetic": "/‘kɔmonpleis/",
    "root": "commonplace (平凡的 n.平常话)",
    "meaning": "平凡的 n.平常话",
    "example": "It is very commonplace."
  },
  {
    "word": "commonwealth",
    "phonetic": "/'kɔmənwelθ/",
    "root": "commonwealth (共和国 联邦)",
    "meaning": "共和国；联邦",
    "example": "Look at the commonwealth."
  },
  {
    "word": "commute",
    "phonetic": "/kə'mju:t/",
    "root": "commute (交换 兑换 经常来往)",
    "meaning": "交换，兑换，经常来往",
    "example": "You can commute it."
  },
  {
    "word": "compact",
    "phonetic": "/'kɔmpækt,kəm'pækt/",
    "root": "compact (紧密的 vt.使紧凑 c)",
    "meaning": "紧密的 vt.使紧凑 comparable/ ‘kɔmpərəbl/a.可比较的；类似的",
    "example": "It is compact."
  },
  {
    "word": "compartment",
    "phonetic": "/kɔm'pa:tmont/",
    "root": "compartment (间隔 个别室 车厢)",
    "meaning": "间隔，个别室，车厢",
    "example": "This is the compartment."
  },
  {
    "word": "compatible",
    "phonetic": "/kɔm'pætobl/",
    "root": "compatible (一致的 兼容制的)",
    "meaning": "一致的；兼容制的",
    "example": "It is very compatible."
  },
  {
    "word": "compensate",
    "phonetic": "/'kɔmpenseit/",
    "root": "compensate (&vi.补偿 赔偿)",
    "meaning": "&vi.补偿，赔偿",
    "example": "Please compensate it."
  },
  {
    "word": "competence",
    "phonetic": "/‘kɔmpitəns/",
    "root": "competence (胜任 资格 能力)",
    "meaning": "胜任，资格，能力",
    "example": "I can see the competence."
  },
  {
    "word": "competitive",
    "phonetic": "/kəm'petitiv/",
    "root": "competitive (竞争的 比赛的)",
    "meaning": "竞争的，比赛的",
    "example": "It is competitive."
  },
  {
    "word": "compile",
    "phonetic": "/kəm'pail/",
    "root": "compile (编辑 编制 搜集)",
    "meaning": "编辑，编制，搜集",
    "example": "Please compile it."
  },
  {
    "word": "complement",
    "phonetic": "/‘kɔmplimont/",
    "root": "complement (补充 n.补足(物))",
    "meaning": "补充 n.补足(物)",
    "example": "You can complement it."
  },
  {
    "word": "complication",
    "phonetic": "/kɔmpli'keifən/",
    "root": "complication (复杂 混乱 并发症)",
    "meaning": "复杂，混乱；并发症",
    "example": "This is the complication."
  },
  {
    "word": "compliment",
    "phonetic": "/‘kɔmplimont/",
    "root": "compliment (问候 vt.赞美 祝贺 )",
    "meaning": "问候 vt.赞美，祝贺 comply/kəm'plai/vi.应允，遵照，照做",
    "example": "This is the compliment."
  },
  {
    "word": "composite",
    "phonetic": "/'kɔmpəzit/",
    "root": "composite (合成的 n.合成物)",
    "meaning": "合成的 n.合成物",
    "example": "It is composite."
  },
  {
    "word": "compulsory",
    "phonetic": "/kəm'pAlsəri/",
    "root": "compulsory (强迫的 义务的)",
    "meaning": "强迫的，义务的",
    "example": "This is very compulsory."
  },
  {
    "word": "concede",
    "phonetic": "/kən'si:d/",
    "root": "concede (承认 退让 vi.让步)",
    "meaning": "承认，退让 vi.让步",
    "example": "We concede it."
  },
  {
    "word": "conceive",
    "phonetic": "/kən'si:v/",
    "root": "conceive (设想 以为 怀孕)",
    "meaning": "设想，以为；怀孕",
    "example": "I conceive it."
  },
  {
    "word": "conception",
    "phonetic": "/kən'sepfən/",
    "root": "conception (概念 观念 想法)",
    "meaning": "概念，观念，想法",
    "example": "Look at the conception."
  },
  {
    "word": "concession",
    "phonetic": "/kən'sefən/",
    "root": "concession (让步 迁就)",
    "meaning": "让步，迁就",
    "example": "Look at the concession."
  },
  {
    "word": "concise",
    "phonetic": "/kən’sais/",
    "root": "concise (简洁的 简明的)",
    "meaning": "简洁的，简明的",
    "example": "It looks concise."
  },
  {
    "word": "confer",
    "phonetic": "/kən’fo:/",
    "root": "confer (赠予 协议 vi.协商)",
    "meaning": "赠予，协议 vi.协商",
    "example": "We confer it."
  },
  {
    "word": "confidential",
    "phonetic": "/kɔnfi'denʃə l/",
    "root": "confident(有自信的确信的) + -ial(...的)",
    "meaning": "秘密的；亲信的",
    "example": "It is very confidential."
  },
  {
    "word": "configuration",
    "phonetic": "/kənfigju' reifən/",
    "root": "configuration (结构 配置 形态)",
    "meaning": "结构，配置，形态",
    "example": "This is the configuration."
  },
  {
    "word": "conform",
    "phonetic": "/kən'fɔ :m/",
    "root": "conform (使遵守 vi.一致)",
    "meaning": "使遵守 vi.一致",
    "example": "You can conform it."
  },
  {
    "word": "confront",
    "phonetic": "/kon'frAnt/",
    "root": "confront (使面对 使对证)",
    "meaning": "使面对；使对证",
    "example": "Please confront it."
  },
  {
    "word": "confusion",
    "phonetic": "/kən’fju:5ən/",
    "root": "confusion (混乱 骚乱 混淆)",
    "meaning": "混乱；骚乱；混淆",
    "example": "This is the confusion."
  },
  {
    "word": "conscientious",
    "phonetic": "/kɔnfi’enʃə s/",
    "root": "conscientious (本着良心的 负责的 co)",
    "meaning": "本着良心的，负责的 consecutive /kən'sekjutiv/a.连续/联贯的，始的",
    "example": "It is very conscientious."
  },
  {
    "word": "consensus",
    "phonetic": "/kən' sensəs/",
    "root": "consensus (一致)",
    "meaning": "一致",
    "example": "I like the consensus."
  },
  {
    "word": "consequent",
    "phonetic": "/‘kɔnsikwənt/",
    "root": "consequent (作为结果的 必然的 co)",
    "meaning": "作为结果的；必然的 conserve/ kən'sə :v/vt.保存，保全 n. 蜜饯，果酱  c",
    "example": "It is consequent."
  },
  {
    "word": "conspicuous",
    "phonetic": "/kən'spikjuə s/",
    "root": "conspicuous (显著的 显眼的 出众的)",
    "meaning": "显著的，显眼的，出众的",
    "example": "This is very conspicuous."
  },
  {
    "word": "constituent",
    "phonetic": "/kən'stitjuənt/",
    "root": "constituent (形成的 n.选民)",
    "meaning": "形成的 n.选民",
    "example": "It is very constituent."
  },
  {
    "word": "constrain",
    "phonetic": "/kən'strein/",
    "root": "constrain (强迫 勉强 驱使)",
    "meaning": "强迫，勉强，驱使",
    "example": "Please constrain it."
  },
  {
    "word": "consultant",
    "phonetic": "/kɔn'sAltont/",
    "root": "consult(咨询商量) + -ant(...的/人/物)",
    "meaning": "顾问，商议者",
    "example": "I like the consultant."
  },
  {
    "word": "consumer",
    "phonetic": "/kən'sju:mə/",
    "root": "consumer (消费者 用户)",
    "meaning": "消费者，用户",
    "example": "This is the consumer."
  },
  {
    "word": "contaminate",
    "phonetic": "/kən'tæmineit/",
    "root": "contaminate (弄脏 毒害 传染)",
    "meaning": "弄脏，毒害，传染",
    "example": "Please contaminate it."
  },
  {
    "word": "contemplate",
    "phonetic": "/'kɔntempleit/",
    "root": "contemplate (注视 沉思 打算 vi.)",
    "meaning": "注视，沉思，打算 vi. 冥思 苦想",
    "example": "I contemplate it."
  },
  {
    "word": "contend",
    "phonetic": "/kon'tend/",
    "root": "contend (竞争 vt.坚决主张)",
    "meaning": "竞争 vt.坚决主张",
    "example": "We contend it."
  },
  {
    "word": "context",
    "phonetic": "/'kɔntekst/",
    "root": "context (上下文 来龙去脉)",
    "meaning": "上下文；来龙去脉",
    "example": "I like the context."
  },
  {
    "word": "contradict",
    "phonetic": "/kɔntrə'dikt/",
    "root": "contradict (反驳 否认)",
    "meaning": "反驳，否认",
    "example": "Please contradict it."
  },
  {
    "word": "contribution",
    "phonetic": "/kɔntri’bju:ʃən/",
    "root": "contribution (捐助 捐助之物 贡献 c)",
    "meaning": "捐助，捐助之物，贡献 contrive/kən’traiv/vt.vi.发明，设计，图谋",
    "example": "Look at the contribution."
  },
  {
    "word": "controversial",
    "phonetic": "/kɔntrə'və :fə l/",
    "root": "controversial (争论的 有争议的 被议论)",
    "meaning": "争论的，有争议的，被议论 的",
    "example": "This is very controversial."
  },
  {
    "word": "controversy",
    "phonetic": "/‘kɔntrəvə :si/",
    "root": "controversy (争论 辩论 争吵 con)",
    "meaning": "争论，辩论，争吵 converge/kən’və :d3/vi.聚合，集中于一点",
    "example": "This is the controversy."
  },
  {
    "word": "convict",
    "phonetic": "/kən'vikt,‘kɔnvikt/",
    "root": "convict (囚犯 罪犯 vt.宣告有)",
    "meaning": "囚犯，罪犯 vt.宣告有罪",
    "example": "This is the convict."
  },
  {
    "word": "conviction",
    "phonetic": "/kən'vikʃən/",
    "root": "conviction (确信 信服 深信)",
    "meaning": "确信，信服，深信",
    "example": "This is the conviction."
  },
  {
    "word": "cooperative",
    "phonetic": "/kəu' opərotiv/",
    "root": "cooperative (合作的 n.合作社)",
    "meaning": "合作的 n.合作社",
    "example": "It is cooperative."
  },
  {
    "word": "cordial",
    "phonetic": "/‘kɔ :djə l/",
    "root": "cord(细绳 粗线 索) + -ial(...的)",
    "meaning": "真诚的，诚恳的",
    "example": "It looks cordial."
  },
  {
    "word": "corporate",
    "phonetic": "/‘kɔ :pərit/",
    "root": "词根 corp(身体)",
    "meaning": "组织",
    "example": "I can see the corporate."
  },
  {
    "word": "corps",
    "phonetic": "/kɔ :ps/",
    "root": "corps (军团 队 团 兵种)",
    "meaning": "军团，队，团，兵种",
    "example": "I can see the corps."
  },
  {
    "word": "correlate",
    "phonetic": "/‘kɔrileit/",
    "root": "correlate (互相关联的事物)",
    "meaning": "互相关联的事物",
    "example": "I like the correlate."
  },
  {
    "word": "correspondence",
    "phonetic": "/kɔris'pondəns/",
    "root": "correspond(一致与……相当(与人)通) + -ence(名词（性质/状态）)",
    "meaning": "通信；符合；对应 correspondent / kɔris'pɔndənt/n.通信者；通讯员",
    "example": "This is the correspondence."
  },
  {
    "word": "corrode",
    "phonetic": "/kə'rəud/",
    "root": "corrode (vi 腐蚀 侵蚀 破坏)",
    "meaning": "vi 腐蚀，侵蚀，破坏",
    "example": "I corrode it."
  },
  {
    "word": "corrupt",
    "phonetic": "/kə'rApt/",
    "root": "corrupt (贿赂 a.腐败的)",
    "meaning": "贿赂 a.腐败的",
    "example": "This is very corrupt."
  },
  {
    "word": "cosmic",
    "phonetic": "/'kɔzmik/",
    "root": "cosmic (宇宙的 广大无边的)",
    "meaning": "宇宙的；广大无边的",
    "example": "It is very cosmic."
  },
  {
    "word": "costume",
    "phonetic": "/‘kɔ stju:m/",
    "root": "costume (装束 服装)",
    "meaning": "装束，服装",
    "example": "Look at the costume."
  },
  {
    "word": "couch",
    "phonetic": "/kautʃ/",
    "root": "couch (睡椅 长沙发椅)",
    "meaning": "睡椅，长沙发椅",
    "example": "This is the couch."
  },
  {
    "word": "counsel",
    "phonetic": "/‘kaunsɔ l/",
    "root": "counsel (商议 忠告 律师)",
    "meaning": "商议；忠告；律师",
    "example": "I can see the counsel."
  },
  {
    "word": "counterpart",
    "phonetic": "/‘kauntəpa:t/",
    "root": "counter-(相反/对抗) + part(部分)",
    "meaning": "副/复本，配对物，相应物 courtesy/ ‘kɔ :tisi/n.礼貌，谦恭，请安",
    "example": "I like the counterpart."
  },
  {
    "word": "coward",
    "phonetic": "/'kauod/",
    "root": "coward (懦怯的 胆小的)",
    "meaning": "懦怯的，胆小的",
    "example": "It is very coward."
  },
  {
    "word": "cradle",
    "phonetic": "/‘kreidl/",
    "root": "cradle (摇篮 发源地)",
    "meaning": "摇篮，发源地",
    "example": "I like the cradle."
  },
  {
    "word": "creation",
    "phonetic": "/kri'eifən/",
    "root": "creation (创造 创作物 发明)",
    "meaning": "创造，创作物，发明",
    "example": "I like the creation."
  },
  {
    "word": "cripple",
    "phonetic": "/‘kripl/",
    "root": "cripple (跛子 残废的人)",
    "meaning": "跛子；残废的人",
    "example": "I like the cripple."
  },
  {
    "word": "crisp",
    "phonetic": "/krisp/",
    "root": "crisp (脆的 卷曲的)",
    "meaning": "脆的；卷曲的",
    "example": "It is crisp."
  },
  {
    "word": "criterion",
    "phonetic": "/krai'tioriən/",
    "root": "criterion (标准 准则 尺度)",
    "meaning": "标准，准则，尺度",
    "example": "I can see the criterion."
  },
  {
    "word": "crucial",
    "phonetic": "/‘kru:ʃiol/",
    "root": "crucial (决定性的 重要的 严厉的)",
    "meaning": "决定性的，重要的，严厉的",
    "example": "It is crucial."
  },
  {
    "word": "cruise",
    "phonetic": "/kru:z/",
    "root": "cruise (巡航 vt.巡航于…)",
    "meaning": "巡航 vt.巡航于…",
    "example": "We cruise it."
  },
  {
    "word": "cue",
    "phonetic": "/kju:/",
    "root": "cue (开端 线索 发辫 长队)",
    "meaning": "开端，线索，发辫，长队",
    "example": "I like the cue."
  },
  {
    "word": "culminate",
    "phonetic": "/'kAlmineit/",
    "root": "culminate (到绝顶 达于极点/高潮)",
    "meaning": "到绝顶，达于极点/高潮",
    "example": "You can culminate it."
  },
  {
    "word": "cumulative",
    "phonetic": "/‘kjumjuleitiv/",
    "root": "cumulative (累积的)",
    "meaning": "累积的",
    "example": "It is cumulative."
  },
  {
    "word": "curb",
    "phonetic": "/kə :b/",
    "root": "curb (抑制 勒马绳 vt. 抑)",
    "meaning": "抑制，勒马绳 vt. 抑制，束缚",
    "example": "This is the curb."
  },
  {
    "word": "curt",
    "phonetic": "/kə :t/",
    "root": "curt (简略的 简短的 生硬的)",
    "meaning": "简略的，简短的，生硬的",
    "example": "It is very curt."
  },
  {
    "word": "currency",
    "phonetic": "/'kArənsi/",
    "root": "词根 cur(跑)",
    "meaning": "通货；通用；市价",
    "example": "I can see the currency."
  },
  {
    "word": "curriculum",
    "phonetic": "/kə'rikjuləm/",
    "root": "词根 cur(跑)",
    "meaning": "课程",
    "example": "I like the curriculum."
  },
  {
    "word": "customary",
    "phonetic": "/'kAstəməri/",
    "root": "custom(习惯习俗风俗习惯) + -ary(...的/场所)",
    "meaning": "通常的；照惯例的",
    "example": "It is customary."
  },
  {
    "word": "cylinder",
    "phonetic": "/‘silində/",
    "root": "cylinder (圆筒 柱(面) 汽缸)",
    "meaning": "圆筒；柱(面);汽缸",
    "example": "This is the cylinder."
  },
  {
    "word": "cynical",
    "phonetic": "/'sinikə l/",
    "root": "cynical (愤世嫉俗的 讽刺的 冷嘲)",
    "meaning": "愤世嫉俗的，讽刺的，冷嘲的",
    "example": "This is very cynical."
  },
  {
    "word": "damn",
    "phonetic": "/dæm/",
    "root": "damn (诅咒 n.诅咒 丝毫)",
    "meaning": "诅咒 n.诅咒；丝毫",
    "example": "You can damn it."
  },
  {
    "word": "dazzle",
    "phonetic": "/'dæzl/",
    "root": "dazzle (&vi.炫耀 迷惑)",
    "meaning": "&vi.炫耀；迷惑",
    "example": "You can dazzle it."
  },
  {
    "word": "deadly",
    "phonetic": "/‘dedli/",
    "root": "dead(死的) + -ly(副词（...地）)",
    "meaning": "致命的，死一般的",
    "example": "This is very deadly."
  },
  {
    "word": "decent",
    "phonetic": "/'di:snt/",
    "root": "decent (正派的 体面的)",
    "meaning": "正派的；体面的",
    "example": "This is very decent."
  },
  {
    "word": "decimal",
    "phonetic": "/'desimə l/",
    "root": "decimal (小数的 十进制的)",
    "meaning": "小数的，十进制的",
    "example": "This is very decimal."
  },
  {
    "word": "decisive",
    "phonetic": "/di'saisiv/",
    "root": "decisive (决定性的 果断的)",
    "meaning": "决定性的；果断的",
    "example": "It is very decisive."
  },
  {
    "word": "declaration",
    "phonetic": "/deklə'reiʃən/",
    "root": "declaration (宣布 宣言 申诉)",
    "meaning": "宣布，宣言；申诉",
    "example": "This is the declaration."
  },
  {
    "word": "decline",
    "phonetic": "/di'klain/",
    "root": "decline (下倾 偏斜 衰退)",
    "meaning": "下倾；偏斜；衰退",
    "example": "You can decline it."
  },
  {
    "word": "dedicate",
    "phonetic": "/'dedikeit/",
    "root": "dedicate (奉献 献身)",
    "meaning": "奉献；献身",
    "example": "We dedicate it."
  },
  {
    "word": "deem",
    "phonetic": "/di:m/",
    "root": "deem (认为 相信 vi.想)",
    "meaning": "认为，相信 vi.想",
    "example": "We deem it."
  },
  {
    "word": "deficiency",
    "phonetic": "/di’fiʃensi/",
    "root": "deficiency (缺乏 不足之数)",
    "meaning": "缺乏；不足之数",
    "example": "I can see the deficiency."
  },
  {
    "word": "deficit",
    "phonetic": "/'defisit/",
    "root": "deficit (赤字 不足额)",
    "meaning": "赤字，不足额",
    "example": "This is the deficit."
  },
  {
    "word": "defy",
    "phonetic": "/di'fai/",
    "root": "defy (向 …挑战 蔑视)",
    "meaning": "向 …挑战；蔑视",
    "example": "I defy it."
  },
  {
    "word": "degenerate",
    "phonetic": "/di'dsenəreit/",
    "root": "degenerate (堕落的 vi.vt.(使)",
    "meaning": "堕落的 vi.vt.(使)变质，(使)退 化",
    "example": "It looks degenerate."
  },
  {
    "word": "degrade",
    "phonetic": "/di'greid/",
    "root": "degrade (使降给 使堕落)",
    "meaning": "使降给；使堕落",
    "example": "You can degrade it."
  },
  {
    "word": "delegate",
    "phonetic": "/'deligeit/",
    "root": "delegate (代表 委员 特派员)",
    "meaning": "代表，委员，特派员",
    "example": "I can see the delegate."
  },
  {
    "word": "deliberate",
    "phonetic": "/di’libərit/",
    "root": "deliberate (深思熟虑的 审慎的)",
    "meaning": "深思熟虑的；审慎的",
    "example": "This is very deliberate."
  },
  {
    "word": "denial",
    "phonetic": "/di’naiol/",
    "root": "denial (否定 拒绝相信)",
    "meaning": "否定；拒绝相信",
    "example": "I like the denial."
  },
  {
    "word": "denote",
    "phonetic": "/di'nəut/",
    "root": "denote (指示 意味着)",
    "meaning": "指示，意味着",
    "example": "Please denote it."
  },
  {
    "word": "denounce",
    "phonetic": "/di'nauns/",
    "root": "denounce (谴责 声讨 告发)",
    "meaning": "谴责，声讨；告发",
    "example": "We denounce it."
  },
  {
    "word": "dentist",
    "phonetic": "/'dentist/",
    "root": "dentist (牙科医生)",
    "meaning": "牙科医生",
    "example": "I like the dentist."
  },
  {
    "word": "depict",
    "phonetic": "/di'pikt/",
    "root": "depict (描述 描写)",
    "meaning": "描述，描写",
    "example": "Please depict it."
  },
  {
    "word": "depression",
    "phonetic": "/di'preʃən/",
    "root": "depression (消沉 不景气萧条期)",
    "meaning": "消沉；不景气萧条期",
    "example": "This is the depression."
  },
  {
    "word": "deprive",
    "phonetic": "/di'praiv/",
    "root": "deprive (夺去 使(人)失去)",
    "meaning": "夺去；使(人)失去",
    "example": "We deprive it."
  },
  {
    "word": "depute",
    "phonetic": "/di'pju:t/",
    "root": "depute (指定代理人 委任)",
    "meaning": "指定代理人，委任",
    "example": "Please depute it."
  },
  {
    "word": "descendant",
    "phonetic": "/di'sendont/",
    "root": "descend(下来 下降 下倾) + -ant(...的/人/物)",
    "meaning": "子孙，后裔；弟子",
    "example": "I can see the descendant."
  },
  {
    "word": "descent",
    "phonetic": "/di'sent/",
    "root": "descent (下降 出身 斜坡)",
    "meaning": "下降；出身；斜坡",
    "example": "This is the descent."
  },
  {
    "word": "designate",
    "phonetic": "/‘dezigneit/",
    "root": "designate (指出 指示 指定)",
    "meaning": "指出，指示；指定",
    "example": "I designate it."
  },
  {
    "word": "despatch",
    "phonetic": "/dis'pætʃ/",
    "root": "despatch (n.派遣)",
    "meaning": "vi.n.派遣",
    "example": "You can despatch it."
  },
  {
    "word": "despise",
    "phonetic": "/dis'paiz/",
    "root": "despise (鄙视 蔑视)",
    "meaning": "鄙视，蔑视",
    "example": "We despise it."
  },
  {
    "word": "destined",
    "phonetic": "/'destind/",
    "root": "destined ((由神、命运)预定的 注)",
    "meaning": "(由神、命运)预定的，注定的 destiny/ ‘destini/n.命运，定数",
    "example": "It looks destined."
  },
  {
    "word": "destructive",
    "phonetic": "/dis'trA ktiv/",
    "root": "destructive (破坏(性)的 危害的)",
    "meaning": "破坏(性)的，危害的",
    "example": "It looks destructive."
  },
  {
    "word": "detach",
    "phonetic": "/di'tætʃ/",
    "root": "detach (分开 派遣(军队))",
    "meaning": "分开；派遣(军队)",
    "example": "Please detach it."
  },
  {
    "word": "detective",
    "phonetic": "/di'tektiv/",
    "root": "detect(察觉 发觉 侦察) + -ive(有...性质的)",
    "meaning": "侦探，密探",
    "example": "I can see the detective."
  },
  {
    "word": "deteriorate",
    "phonetic": "/di'tiorioreit/",
    "root": "deteriorate ((使)恶化)",
    "meaning": "vi.(使)恶化",
    "example": "You can deteriorate it."
  },
  {
    "word": "deviate",
    "phonetic": "/'di:vieit/",
    "root": "deviate ((使)背离 偏离)",
    "meaning": "(使)背离，偏离",
    "example": "You can deviate it."
  },
  {
    "word": "diagnose",
    "phonetic": "/'daiognouz/",
    "root": "diagnose (诊断(疾病))",
    "meaning": "诊断(疾病)",
    "example": "You can diagnose it."
  },
  {
    "word": "diet",
    "phonetic": "/'daiot/",
    "root": "diet (饮食 食物)",
    "meaning": "饮食，食物",
    "example": "Look at the diet."
  },
  {
    "word": "differentiate",
    "phonetic": "/difə'renʃieit/",
    "root": "differentiate (区别 区分)",
    "meaning": "vi. 区别，区分",
    "example": "You can differentiate it."
  },
  {
    "word": "diffuse",
    "phonetic": "/di'fju:z/",
    "root": "diffuse (散播 传播 a.散开的 )",
    "meaning": "vi. 散播，传播 a.散开的，弥漫的 dignity/ 'digniti/a.尊贵；(举止)庄严",
    "example": "You can diffuse it."
  },
  {
    "word": "dilemma",
    "phonetic": "/di'lemə/",
    "root": "dilemma (困境 进退两难的局面)",
    "meaning": "困境，进退两难的局面",
    "example": "I like the dilemma."
  },
  {
    "word": "dilute",
    "phonetic": "/dai'lut/",
    "root": "dilute (冲淡 稀释 a.淡的 稀)",
    "meaning": "冲淡，稀释 a.淡的，稀释的",
    "example": "Please dilute it."
  },
  {
    "word": "diminish",
    "phonetic": "/di'miniʃ/",
    "root": "diminish (减少 减小 递减)",
    "meaning": "减少，减小，递减",
    "example": "We diminish it."
  },
  {
    "word": "dine",
    "phonetic": "/dain/",
    "root": "dine (吃饭 vt.宴请)",
    "meaning": "吃饭 vt.宴请",
    "example": "I dine it."
  },
  {
    "word": "diploma",
    "phonetic": "/di'pləumə/",
    "root": "diploma (毕业文凭 学位证书)",
    "meaning": "毕业文凭，学位证书",
    "example": "This is the diploma."
  },
  {
    "word": "diplomatic",
    "phonetic": "/dipl'mætik/",
    "root": "diplomatic (外交的 有策略的)",
    "meaning": "外交的；有策略的",
    "example": "It is very diplomatic."
  },
  {
    "word": "directory",
    "phonetic": "/di' rektəri/",
    "root": "direct(/ vt. 直接的直达的) + -ory(...的/场所)",
    "meaning": "姓名地址录；董事会",
    "example": "I can see the directory."
  },
  {
    "word": "disable",
    "phonetic": "/dis'eibl/",
    "root": "dis-(不/分离) + able(有能力的能干的)",
    "meaning": "使无能，使伤残",
    "example": "I disable it."
  },
  {
    "word": "disastrous",
    "phonetic": "/di'za:strəs/",
    "root": "disastrous (灾难性的 悲惨的)",
    "meaning": "灾难性的；悲惨的",
    "example": "It is disastrous."
  },
  {
    "word": "discern",
    "phonetic": "/di’sɔ :n/",
    "root": "discern (看出 辨出 辨别)",
    "meaning": "看出，辨出；辨别",
    "example": "I discern it."
  },
  {
    "word": "disclose",
    "phonetic": "/dis’klouz/",
    "root": "dis-(不/分离) + close(关 闭)",
    "meaning": "揭开，揭发；透露",
    "example": "You can disclose it."
  },
  {
    "word": "discount",
    "phonetic": "/'diskaunt/",
    "root": "dis-(不/分离) + count(数 点数)",
    "meaning": "折扣；打折扣卖",
    "example": "I can see the discount."
  },
  {
    "word": "discrepancy",
    "phonetic": "/dis'krepənsi/",
    "root": "discrepancy (相差 差异 差别)",
    "meaning": "相差，差异，差别",
    "example": "I like the discrepancy."
  },
  {
    "word": "discrete",
    "phonetic": "/di'skrit/",
    "root": "discrete (不连续的 离散的)",
    "meaning": "不连续的，离散的",
    "example": "This is very discrete."
  },
  {
    "word": "discriminate",
    "phonetic": "/dis'krimineit/",
    "root": "discriminate (区别对待 歧视)",
    "meaning": "vi.区别对待，歧视",
    "example": "I discriminate it."
  },
  {
    "word": "disguise",
    "phonetic": "/dis'gaiz/",
    "root": "disguise (隐瞒 掩埋 n.假装)",
    "meaning": "隐瞒，掩埋 n.假装",
    "example": "Please disguise it."
  },
  {
    "word": "dismay",
    "phonetic": "/dis’mei/",
    "root": "dis-(不/分离) + may(五月)",
    "meaning": "惊慌，沮丧，灰心",
    "example": "I like the dismay."
  },
  {
    "word": "dispatch",
    "phonetic": "/dis'pætʃ/",
    "root": "dis-(不/分离) + patch(补钉 碎片 vt.补缀)",
    "meaning": "派遣；调度 n.急件",
    "example": "You can dispatch it."
  },
  {
    "word": "disperse",
    "phonetic": "/dis'pə :s/",
    "root": "disperse ((使)分散 驱散)",
    "meaning": "(使)分散；驱散",
    "example": "We disperse it."
  },
  {
    "word": "displace",
    "phonetic": "/dis'pleis/",
    "root": "dis-(不/分离) + place(地点 地方)",
    "meaning": "移置；取代；置换",
    "example": "We displace it."
  },
  {
    "word": "disposition",
    "phonetic": "/dispə’zifon/",
    "root": "dis-(不/分离) + position(位置)",
    "meaning": "性情，处置，处理，布置 disregard/ 'disri'ga:d/vt.不管，不顾 n.不管",
    "example": "I like the disposition."
  },
  {
    "word": "disrupt",
    "phonetic": "/dis'rApt/",
    "root": "disrupt (分裂的 分散的 vt.使)",
    "meaning": "分裂的，分散的 vt.使分裂/瓦解 dissipate/ 'disipeit/vt.驱散；浪费 vi",
    "example": "This is very disrupt."
  },
  {
    "word": "distil",
    "phonetic": "/dis'til/",
    "root": "distil (蒸馏 提取… 的精华)",
    "meaning": "蒸馏，提取… 的精华",
    "example": "We distil it."
  },
  {
    "word": "distort",
    "phonetic": "/dis'tɔ :t/",
    "root": "distort (歪曲 曲解 扭曲)",
    "meaning": "歪曲，曲解，扭曲",
    "example": "Please distort it."
  },
  {
    "word": "distract",
    "phonetic": "/dis’trækt/",
    "root": "dis-(不/分离) + tract(传单 小册子 大片(土地)",
    "meaning": "分散(心思);打扰",
    "example": "You can distract it."
  },
  {
    "word": "disturbance",
    "phonetic": "/dis’tɔ :bəns/",
    "root": "disturb(妨碍 打扰) + -ance(名词（性质/状态）)",
    "meaning": "动乱；干扰；侵犯",
    "example": "This is the disturbance."
  },
  {
    "word": "diversion",
    "phonetic": "/dai'və :ʃən/",
    "root": "diver(潜入水中的人 潜水员) + -sion(名词后缀（行为/状态）)",
    "meaning": "转移；改道；娱乐",
    "example": "I like the diversion."
  },
  {
    "word": "divert",
    "phonetic": "/dai'vɔ :t/",
    "root": "divert (使转向 vi.转移)",
    "meaning": "使转向 vi.转移",
    "example": "You can divert it."
  },
  {
    "word": "divine",
    "phonetic": "/di'vain/",
    "root": "divine (神的 敬神的)",
    "meaning": "神的；敬神的",
    "example": "It is divine."
  },
  {
    "word": "dizzy",
    "phonetic": "/‘dizi/",
    "root": "dizzy (头晕眼花的 眩晕的)",
    "meaning": "头晕眼花的，眩晕的",
    "example": "It is very dizzy."
  },
  {
    "word": "dock",
    "phonetic": "/dɔk/",
    "root": "dock (船坞 码头 船厂)",
    "meaning": "船坞；码头；船厂",
    "example": "I like the dock."
  },
  {
    "word": "doctrine",
    "phonetic": "/'dɔktrin/",
    "root": "doctrine (教义 主义 学说)",
    "meaning": "教义，主义；学说",
    "example": "This is the doctrine."
  },
  {
    "word": "domain",
    "phonetic": "/dɔ ’mein/",
    "root": "domain (领域 领土 产业 范围)",
    "meaning": "领域，领土，产业，范围",
    "example": "Look at the domain."
  },
  {
    "word": "dome",
    "phonetic": "/doum/",
    "root": "dome (圆屋顶 拱顶)",
    "meaning": "圆屋顶，拱顶",
    "example": "I like the dome."
  },
  {
    "word": "dominant",
    "phonetic": "/'dominənt/",
    "root": "dominant (统治的 n.主因)",
    "meaning": "统治的 n.主因",
    "example": "It is very dominant."
  },
  {
    "word": "dominate",
    "phonetic": "/'dɔmineit/",
    "root": "dominate (统治 支配 控制)",
    "meaning": "统治，支配，控制",
    "example": "Please dominate it."
  },
  {
    "word": "donate",
    "phonetic": "/dou'neit/",
    "root": "donate (捐赠)",
    "meaning": "vi. 捐赠",
    "example": "Please donate it."
  },
  {
    "word": "doom",
    "phonetic": "/du:m/",
    "root": "doom (命运 毁灭 vt.注定)",
    "meaning": "命运，毁灭 vt.注定",
    "example": "I can see the doom."
  },
  {
    "word": "doubtless",
    "phonetic": "/'dautlis/",
    "root": "doubt(& v. 怀疑疑惑) + -less(无...的)",
    "meaning": "无疑地；很可能",
    "example": "She spoke doubtless."
  },
  {
    "word": "drainage",
    "phonetic": "/'dreinid3/",
    "root": "drain(排去 放水n.耗竭) + -age(名词（行为/状态）)",
    "meaning": "排水；下水道",
    "example": "I like the drainage."
  },
  {
    "word": "drastic",
    "phonetic": "/'dræstik/",
    "root": "drastic (激烈的 严厉的)",
    "meaning": "激烈的；严厉的",
    "example": "It looks drastic."
  },
  {
    "word": "drawback",
    "phonetic": "/'drɔ :bæk/",
    "root": "drawback (退款 妨碍 弊端)",
    "meaning": "退款；妨碍；弊端",
    "example": "I like the drawback."
  },
  {
    "word": "dreadfu",
    "phonetic": "/'dredful/",
    "root": "dreadfu (可怕的 令人敬畏的)",
    "meaning": "可怕的；令人敬畏的",
    "example": "This is very dreadfu."
  },
  {
    "word": "drought",
    "phonetic": "/draut/",
    "root": "drought (旱灾 干旱)",
    "meaning": "旱灾，干旱",
    "example": "I like the drought."
  },
  {
    "word": "dual",
    "phonetic": "/'dju:ə l/",
    "root": "dual (双重的 双的 n.双数)",
    "meaning": "双重的，双的 n.双数",
    "example": "It is very dual."
  },
  {
    "word": "dubious",
    "phonetic": "/‘dju:bjɔ s/",
    "root": "dubious (可疑的 不确定的)",
    "meaning": "可疑的，不确定的",
    "example": "This is very dubious."
  },
  {
    "word": "duplicate",
    "phonetic": "/‘dju:plikit/",
    "root": "duplicate (复制品 vt.复制)",
    "meaning": "复制品 vt.复制",
    "example": "I like the duplicate."
  },
  {
    "word": "dwell",
    "phonetic": "/dwel/",
    "root": "dwell (居住 vi.凝思 细想)",
    "meaning": "居住 vi.凝思，细想",
    "example": "This is the dwell."
  },
  {
    "word": "earnings",
    "phonetic": "/‘ə :niŋz/",
    "root": "earnings (工资 收入 收益)",
    "meaning": "工资，收入；收益",
    "example": "I can see the earnings."
  },
  {
    "word": "oaster",
    "phonetic": "/'i:stə/",
    "root": "oaster (复活节)",
    "meaning": "复活节",
    "example": "Look at the oaster."
  },
  {
    "word": "eccentric",
    "phonetic": "/ik'sentrik/",
    "root": "eccentric (怪人 偏心圆 a.古怪的)",
    "meaning": "怪人，偏心圆 a.古怪的，不同圆心 的",
    "example": "This is the eccentric."
  },
  {
    "word": "eclipse",
    "phonetic": "/i’klips/",
    "root": "eclipse ((日 月)食)",
    "meaning": "(日，月)食",
    "example": "I like the eclipse."
  },
  {
    "word": "ecology",
    "phonetic": "/i(:)'kɔ lədsi/",
    "root": "ecology (生态学 个体生态学)",
    "meaning": "生态学；个体生态学",
    "example": "This is the ecology."
  },
  {
    "word": "economics",
    "phonetic": "/i:kə'nɔmiks/",
    "root": "economics (经济学 经济)",
    "meaning": "经济学；经济",
    "example": "This is the economics."
  },
  {
    "word": "edible",
    "phonetic": "/‘edibl/",
    "root": "edible (可食用的 n. 食品 食)",
    "meaning": "可食用的 n. 食品，食物",
    "example": "This is very edible."
  },
  {
    "word": "edit",
    "phonetic": "/'edit/",
    "root": "edit (编辑 编纂 校订)",
    "meaning": "编辑，编纂；校订",
    "example": "You can edit it."
  },
  {
    "word": "editorial",
    "phonetic": "/edi'tɔ :riə l/",
    "root": "editor(编辑) + -ial(...的)",
    "meaning": "社论，期刊的社论",
    "example": "I like the editorial."
  },
  {
    "word": "ego",
    "phonetic": "/'egou/",
    "root": "ego (自我)",
    "meaning": "自我",
    "example": "I can see the ego."
  },
  {
    "word": "eject",
    "phonetic": "/i:'d3ekt/",
    "root": "eject (逐出 排斥 喷射)",
    "meaning": "逐出，排斥；喷射",
    "example": "We eject it."
  },
  {
    "word": "elapse",
    "phonetic": "/i'læps/",
    "root": "elapse ((时间)过去 消逝)",
    "meaning": "(时间)过去，消逝",
    "example": "I elapse it."
  },
  {
    "word": "elbow",
    "phonetic": "/‘elbəu/",
    "root": "elbow (肘 肘部 弯管)",
    "meaning": "肘，肘部；弯管",
    "example": "I like the elbow."
  },
  {
    "word": "elderly",
    "phonetic": "/‘eldoli/",
    "root": "elder(长者前辈) + -ly(副词（...地）)",
    "meaning": "过了中年的，稍老的",
    "example": "It is elderly."
  },
  {
    "word": "electrician",
    "phonetic": "/ilek'triʃən/",
    "root": "electric(电的) + -ian(人)",
    "meaning": "电工，电气技师",
    "example": "I can see the electrician."
  },
  {
    "word": "electronics",
    "phonetic": "/ilek'troniks/",
    "root": "electronics (电子学)",
    "meaning": "电子学",
    "example": "I like the electronics."
  },
  {
    "word": "elegant",
    "phonetic": "/'eligənt/",
    "root": "elegant ((举止、服饰)雅致的)",
    "meaning": "(举止、服饰)雅致的",
    "example": "It looks elegant."
  },
  {
    "word": "elevate",
    "phonetic": "/'eliveit/",
    "root": "elevate (提高(思想) 抬高)",
    "meaning": "提高(思想);抬高",
    "example": "You can elevate it."
  },
  {
    "word": "elicit",
    "phonetic": "/i'lisit/",
    "root": "elicit (引出 抽出 引起)",
    "meaning": "引出，抽出，引起",
    "example": "I elicit it."
  },
  {
    "word": "eligible",
    "phonetic": "/'elid3əbl/",
    "root": "eligible (有资格者 合格者 a.有)",
    "meaning": "有资格者，合格者 a.有资格的 elite/ei'li:t/n. 精华，精锐，中坚分子",
    "example": "I like the eligible."
  },
  {
    "word": "eloquent",
    "phonetic": "/‘eləkwənt/",
    "root": "eloquent (雄辩的 有口才的 动人的)",
    "meaning": "雄辩的，有口才的，动人的",
    "example": "It is eloquent."
  },
  {
    "word": "embark",
    "phonetic": "/im'ba:k/",
    "root": "embark (乘船 着手 从事 上飞机)",
    "meaning": "乘船，着手，从事，上飞机",
    "example": "I embark it."
  },
  {
    "word": "embassy",
    "phonetic": "/‘embɔ si/",
    "root": "embassy (大使馆 大使的职务)",
    "meaning": "大使馆；大使的职务",
    "example": "This is the embassy."
  },
  {
    "word": "embed",
    "phonetic": "/im'bed/",
    "root": "embed (使插入 使嵌入)",
    "meaning": "使插入，使嵌入",
    "example": "We embed it."
  },
  {
    "word": "embody",
    "phonetic": "/im'bɔdi/",
    "root": "embody (体现 包含 收录)",
    "meaning": "体现；包含，收录",
    "example": "You can embody it."
  },
  {
    "word": "empirical",
    "phonetic": "/im'pirikə l/",
    "root": "empirical (经验主义的)",
    "meaning": "经验主义的",
    "example": "It looks empirical."
  },
  {
    "word": "enclosure",
    "phonetic": "/in’klou3ə/",
    "root": "enclosure (围绕 围场 围栏)",
    "meaning": "围绕；围场，围栏",
    "example": "This is the enclosure."
  },
  {
    "word": "endeavor",
    "phonetic": "/in’dsvə/",
    "root": "endeavor (&n.努力 尽力)",
    "meaning": "&n.努力，尽力",
    "example": "You can endeavor it."
  },
  {
    "word": "endow",
    "phonetic": "/in'dau/",
    "root": "endow (资助 赋予 授予)",
    "meaning": "资助；赋予，授予",
    "example": "Please endow it."
  },
  {
    "word": "endurance",
    "phonetic": "/in'djuorəns/",
    "root": "endurance (耐久力 持久力)",
    "meaning": "耐久力，持久力",
    "example": "I like the endurance."
  },
  {
    "word": "energetic",
    "phonetic": "/enə'dsetik/",
    "root": "energetic (积极的 精力旺盛的)",
    "meaning": "积极的；精力旺盛的",
    "example": "It looks energetic."
  },
  {
    "word": "engagement",
    "phonetic": "/in'geid3mont/",
    "root": "engage(使从事于 聘用) + -ment(名词（行为/结果）)",
    "meaning": "婚约；约会，债务",
    "example": "I like the engagement."
  },
  {
    "word": "enhance",
    "phonetic": "/in'ha:ns/",
    "root": "enhance (提高 增加 夸张)",
    "meaning": "提高，增加；夸张",
    "example": "You can enhance it."
  },
  {
    "word": "enlighten",
    "phonetic": "/in'laitn/",
    "root": "enlighten (启发 开导 启蒙)",
    "meaning": "启发，开导；启蒙",
    "example": "You can enlighten it."
  },
  {
    "word": "enrich",
    "phonetic": "/in’ritʃ/",
    "root": "enrich (使富裕 使丰富)",
    "meaning": "使富裕；使丰富",
    "example": "We enrich it."
  },
  {
    "word": "enroll",
    "phonetic": "/in’roul/",
    "root": "enroll (登记 招收vi.参军)",
    "meaning": "登记，招收vi.参军",
    "example": "You can enroll it."
  },
  {
    "word": "ensue",
    "phonetic": "/in'sju:/",
    "root": "ensue (追求 vi.跟着发生 继)",
    "meaning": "追求 vi.跟着发生，继起",
    "example": "You can ensue it."
  },
  {
    "word": "entail",
    "phonetic": "/in'teil/",
    "root": "entail (使必需 使承担)",
    "meaning": "使必需，使承担",
    "example": "We entail it."
  },
  {
    "word": "enterprise",
    "phonetic": "/'entəpraiz/",
    "root": "enterprise (企业 事业心)",
    "meaning": "企业，事业心",
    "example": "I can see the enterprise."
  },
  {
    "word": "entertainment",
    "phonetic": "/entə'teinmənt/",
    "root": "entertain(使欢乐 招待) + -ment(名词（行为/结果）)",
    "meaning": "娱乐，款待，娱乐表演 enthusiastic /inθ ju:zi'æstik/a.热情的，热心的",
    "example": "Look at the entertainment."
  },
  {
    "word": "entity",
    "phonetic": "/‘entiti/",
    "root": "entity (实体 实存物 存在)",
    "meaning": "实体，实存物，存在",
    "example": "I like the entity."
  },
  {
    "word": "entrepreneur",
    "phonetic": "/'ontrɔprɔ'no:/",
    "root": "entrepreneur (企业家 主办人)",
    "meaning": "企业家，主办人",
    "example": "I can see the entrepreneur."
  },
  {
    "word": "envisage",
    "phonetic": "/in'vizid3/",
    "root": "envisage (面对 正视 想象)",
    "meaning": "面对，正视，想象",
    "example": "I envisage it."
  },
  {
    "word": "episode",
    "phonetic": "/'episoud/",
    "root": "episode (一段情节 插曲)",
    "meaning": "一段情节；插曲",
    "example": "I like the episode."
  },
  {
    "word": "epoch",
    "phonetic": "/'i:pok/",
    "root": "epoch ((新)时代 历元)",
    "meaning": "(新)时代；历元",
    "example": "I can see the epoch."
  },
  {
    "word": "equator",
    "phonetic": "/i'kweita/",
    "root": "词根 equ(相等)",
    "meaning": "赤道，天球赤道",
    "example": "I like the equator."
  },
  {
    "word": "equilibrium",
    "phonetic": "/i:kwi’libriəm/",
    "root": "词根 equ(相等)",
    "meaning": "平衡，均衡；均衡论",
    "example": "Look at the equilibrium."
  },
  {
    "word": "erosion",
    "phonetic": "/i’rou3on/",
    "root": "erosion (腐蚀 侵蚀 糜烂)",
    "meaning": "腐蚀，侵蚀；糜烂",
    "example": "I like the erosion."
  },
  {
    "word": "erroneous",
    "phonetic": "/i'rəunjɔ s/",
    "root": "erroneous (错误的 不正确的)",
    "meaning": "错误的，不正确的",
    "example": "It is very erroneous."
  },
  {
    "word": "erupt",
    "phonetic": "/i'rApt/",
    "root": "erupt (爆发 vt. 喷出)",
    "meaning": "爆发 vt. 喷出",
    "example": "I erupt it."
  },
  {
    "word": "escort",
    "phonetic": "/'eskɔ :t/",
    "root": "escort (&vt.护卫 护送)",
    "meaning": "&vt.护卫，护送",
    "example": "Look at the escort."
  },
  {
    "word": "essence",
    "phonetic": "/‘esns/",
    "root": "essence (本质 本体 精华)",
    "meaning": "本质，本体；精华",
    "example": "Look at the essence."
  },
  {
    "word": "estate",
    "phonetic": "/is'teit/",
    "root": "estate (窗体底端)",
    "meaning": "窗体底端",
    "example": "Look at the estate."
  },
  {
    "word": "esthetic",
    "phonetic": "/es’ θ etik/",
    "root": "esthetic (审美的)",
    "meaning": "审美的",
    "example": "It is esthetic."
  },
  {
    "word": "eternal",
    "phonetic": "/i'tə :nl/",
    "root": "eternal (永久的 不朽的)",
    "meaning": "永久的；不朽的",
    "example": "I can see the eternal."
  },
  {
    "word": "ethics",
    "phonetic": "/'eθ iks/",
    "root": "ethics (道德规范)",
    "meaning": "道德规范",
    "example": "Look at the ethics."
  },
  {
    "word": "ethnic",
    "phonetic": "/'s0nik/",
    "root": "ethnic (民族特有的)",
    "meaning": "民族特有的",
    "example": "It is ethnic."
  },
  {
    "word": "evoke",
    "phonetic": "/i'vouk/",
    "root": "evoke (唤起 引起)",
    "meaning": "唤起，引起",
    "example": "I evoke it."
  },
  {
    "word": "exceptional",
    "phonetic": "/ik'sepfənl/",
    "root": "exception(例外 除外) + -al(...的)",
    "meaning": "例外的；优越的",
    "example": "It looks exceptional."
  },
  {
    "word": "exclusive",
    "phonetic": "/iks’klu:siv/",
    "root": "exclusive (排外的 孤傲的)",
    "meaning": "排外的；孤傲的",
    "example": "It looks exclusive."
  },
  {
    "word": "execution",
    "phonetic": "/eksi’kju:fən/",
    "root": "execution (实行 执行 处死刑 ex)",
    "meaning": "实行，执行；处死刑 exemplify/ig'zɔmplifai/vt.举例证明(解释)",
    "example": "Look at the execution."
  },
  {
    "word": "exempt",
    "phonetic": "/ig'zempt/",
    "root": "exempt (免除的 vt.使免除 豁)",
    "meaning": "免除的 vt.使免除，豁免",
    "example": "It is exempt."
  },
  {
    "word": "exile",
    "phonetic": "/'eksail/",
    "root": "exile (流放 n.被流放者)",
    "meaning": "流放 n.被流放者",
    "example": "Please exile it."
  },
  {
    "word": "exotic",
    "phonetic": "/ig'zɔutik/",
    "root": "exotic (异国的 外来的 n.外来)",
    "meaning": "异国的，外来的 n.外来物，舶来品",
    "example": "It looks exotic."
  },
  {
    "word": "expedition",
    "phonetic": "/ekspi'diʃən/",
    "root": "expedition (探险 探险队)",
    "meaning": "探险；探险队",
    "example": "I can see the expedition."
  },
  {
    "word": "expel",
    "phonetic": "/iks'pel/",
    "root": "expel (驱逐 开除 排出)",
    "meaning": "驱逐，开除；排出",
    "example": "I expel it."
  },
  {
    "word": "expend",
    "phonetic": "/iks'pend/",
    "root": "expend (花费 消耗 支出)",
    "meaning": "花费，消耗，支出",
    "example": "You can expend it."
  },
  {
    "word": "expenditure",
    "phonetic": "/iks'penditʃ/",
    "root": "expenditure ((时间等)支出 消费 e)",
    "meaning": "(时间等)支出，消费 expertise /ekspə'ti:z/n.专家的意见，专门技术  exp",
    "example": "I like the expenditure."
  },
  {
    "word": "explicit",
    "phonetic": "/iks'plisit/",
    "root": "explicit (明晰的 直率的)",
    "meaning": "明晰的；直率的",
    "example": "It is very explicit."
  },
  {
    "word": "exposition",
    "phonetic": "/ekspə'zifən/",
    "root": "exposition (说明 解释 陈列)",
    "meaning": "说明，解释；陈列",
    "example": "Look at the exposition."
  },
  {
    "word": "exquisite",
    "phonetic": "/'ekskwizit/",
    "root": "exquisite (精致的 细腻的 敏锐的 )",
    "meaning": "精致的，细腻的，敏锐的 extinct/iks’tiŋkt/a.绝种的；熄灭了的",
    "example": "This is very exquisite."
  },
  {
    "word": "extinguish",
    "phonetic": "/iks'tiŋgwif/",
    "root": "extinguish (熄灭 扑灭 消灭)",
    "meaning": "熄灭，扑灭；消灭",
    "example": "You can extinguish it."
  },
  {
    "word": "extract",
    "phonetic": "/iks'trækt, 'ekstrækt/",
    "root": "extract (取出 榨取 n.摘录)",
    "meaning": "取出；榨取 n.摘录",
    "example": "We extract it."
  },
  {
    "word": "extravagant",
    "phonetic": "/iks'trævigont/",
    "root": "extravagant (奢侈的 过度的)",
    "meaning": "奢侈的；过度的",
    "example": "It is extravagant."
  },
  {
    "word": "fabricate",
    "phonetic": "/'fæbrikeit/",
    "root": "fabricate (制作 组合 捏造)",
    "meaning": "制作，组合；捏造",
    "example": "We fabricate it."
  },
  {
    "word": "facet",
    "phonetic": "/‘fæsit/",
    "root": "facet (小平面 方面 刻面)",
    "meaning": "小平面，方面，刻面",
    "example": "I like the facet."
  },
  {
    "word": "facilitate",
    "phonetic": "/fə'siliteit/",
    "root": "facilitate (使容易 助长)",
    "meaning": "使容易；助长",
    "example": "I facilitate it."
  },
  {
    "word": "fake",
    "phonetic": "/feik/",
    "root": "fake (假货 膺品 a.假的)",
    "meaning": "假货，膺品 a.假的",
    "example": "I can see the fake."
  },
  {
    "word": "fantastic",
    "phonetic": "/fæn'tæstik/",
    "root": "fantastic (空想的 奇异的)",
    "meaning": "空想的；奇异的",
    "example": "It is fantastic."
  },
  {
    "word": "fantasy",
    "phonetic": "/'fæntəsi/",
    "root": "fantasy (幻想 白日梦)",
    "meaning": "幻想，白日梦",
    "example": "This is the fantasy."
  },
  {
    "word": "fascinate",
    "phonetic": "/'fæsineit/",
    "root": "fascinate (迷住 vi.迷人)",
    "meaning": "迷住 vi.迷人",
    "example": "You can fascinate it."
  },
  {
    "word": "fax",
    "phonetic": "/fæks/",
    "root": "fax (传真 vt. 传真)",
    "meaning": "传真 vt. 传真",
    "example": "I can see the fax."
  },
  {
    "word": "feast",
    "phonetic": "/fi:st/",
    "root": "feast (盛宴 筵席 节日)",
    "meaning": "盛宴，筵席；节日",
    "example": "I like the feast."
  },
  {
    "word": "federation",
    "phonetic": "/fedɔ'reiʃən/",
    "root": "federa(中央的（政府）联邦的) + -tion(名词后缀（行为/状态）)",
    "meaning": "联邦，联合，联盟",
    "example": "I like the federation."
  },
  {
    "word": "feeble",
    "phonetic": "/‘fi:bl/",
    "root": "feeble (虚弱的 微弱的)",
    "meaning": "虚弱的；微弱的",
    "example": "This is very feeble."
  },
  {
    "word": "fellowship",
    "phonetic": "/'feloufip/",
    "root": "fellow(同伴伙伴) + -ship(身份/关系/状态)",
    "meaning": "伙伴关系；联谊会",
    "example": "I like the fellowship."
  },
  {
    "word": "feminine",
    "phonetic": "/‘feminin/",
    "root": "feminine (女性的 女子气的)",
    "meaning": "女性的；女子气的",
    "example": "This is very feminine."
  },
  {
    "word": "ferry",
    "phonetic": "/‘feri/",
    "root": "词根 fer(带来/承受)",
    "meaning": "渡船；渡口 vt.运送",
    "example": "This is the ferry."
  },
  {
    "word": "finite",
    "phonetic": "/'fainait/",
    "root": "词根 fin(结束/界限)",
    "meaning": "有限的；有尽的",
    "example": "It is finite."
  },
  {
    "word": "fist",
    "phonetic": "/fist/",
    "root": "fist (拳(头))",
    "meaning": "拳(头)",
    "example": "Look at the fist."
  },
  {
    "word": "fitting",
    "phonetic": "/'fitiŋ/",
    "root": "fitting (适当的 n.配合)",
    "meaning": "适当的 n.配合",
    "example": "It is fitting."
  },
  {
    "word": "fixture",
    "phonetic": "/'fikstʃə/",
    "root": "fix(修理 安装) + -ture(名词)",
    "meaning": "固定；定期存款",
    "example": "I can see the fixture."
  },
  {
    "word": "flank",
    "phonetic": "/flæŋk/",
    "root": "flank (肋 肋腹 侧面)",
    "meaning": "肋，肋腹；侧面",
    "example": "Look at the flank."
  },
  {
    "word": "flap",
    "phonetic": "/flæp/",
    "root": "flap (&n.拍打 vi.拍动)",
    "meaning": "&n.拍打 vi.拍动",
    "example": "We flap it."
  },
  {
    "word": "flare",
    "phonetic": "/flsə/",
    "root": "flare (闪耀 vt.使闪亮)",
    "meaning": "闪耀 vt.使闪亮",
    "example": "You can flare it."
  },
  {
    "word": "flatter",
    "phonetic": "/'flætə/",
    "root": "flatter (奉承 阿谀 谄媚)",
    "meaning": "奉承，阿谀，谄媚",
    "example": "I flatter it."
  },
  {
    "word": "flaw",
    "phonetic": "/flɔ :/",
    "root": "flaw (缺点 瑕疵 裂隙)",
    "meaning": "缺点，瑕疵；裂隙",
    "example": "Look at the flaw."
  },
  {
    "word": "flee",
    "phonetic": "/fli:/",
    "root": "flee (逃走 vt.逃避)",
    "meaning": "逃走 vt.逃避",
    "example": "You can flee it."
  },
  {
    "word": "fling",
    "phonetic": "/fliŋ/",
    "root": "fling (&vt.(用力)扔 抛)",
    "meaning": "&vt.(用力)扔，抛",
    "example": "I fling it."
  },
  {
    "word": "fluctuate",
    "phonetic": "/'flA ktjueit/",
    "root": "词根 flu(流)",
    "meaning": "波动 vt.使波动",
    "example": "We fluctuate it."
  },
  {
    "word": "flush",
    "phonetic": "/flAʃ/",
    "root": "词根 flu(流)",
    "meaning": "奔流；(脸)发红",
    "example": "I flush it."
  },
  {
    "word": "flutter",
    "phonetic": "/'flAtə/",
    "root": "词根 flu(流)",
    "meaning": "(鸟)振翼；飘动",
    "example": "I flutter it."
  },
  {
    "word": "foam",
    "phonetic": "/foum/",
    "root": "foam (泡沫 泡沫塑料)",
    "meaning": "泡沫；泡沫塑料",
    "example": "I can see the foam."
  },
  {
    "word": "foil",
    "phonetic": "/fɔ il/",
    "root": "foil (箔 金属薄片 vt.贴箔)",
    "meaning": "箔，金属薄片 vt.贴箔于，衬托",
    "example": "Look at the foil."
  },
  {
    "word": "foremost",
    "phonetic": "/'fɔ :moust/",
    "root": "fore-(前/预先) + most(大部分 大多数)",
    "meaning": "最初的；第一流的",
    "example": "It is foremost."
  },
  {
    "word": "foresee",
    "phonetic": "/fɔ :’si:/",
    "root": "fore-(前/预先) + see(看见 看到)",
    "meaning": "预见，预知，看穿",
    "example": "Please foresee it."
  },
  {
    "word": "format",
    "phonetic": "/'fɔ :mæt/",
    "root": "词根 form(形状)",
    "meaning": "格式 v.格式化",
    "example": "I like the format."
  },
  {
    "word": "formidable",
    "phonetic": "/'fɔ :midɔbl/",
    "root": "词根 form(形状)",
    "meaning": "可怕的；难对付的",
    "example": "This is very formidable."
  },
  {
    "word": "formulate",
    "phonetic": "/'fɔ :mjuleit/",
    "root": "词根 form(形状)",
    "meaning": "用公式表示",
    "example": "Please formulate it."
  },
  {
    "word": "fort",
    "phonetic": "/fɔ :t/",
    "root": "fort (要塞 堡垒)",
    "meaning": "要塞，堡垒",
    "example": "I like the fort."
  },
  {
    "word": "forthcoming",
    "phonetic": "/fɔ :θ'kAmir/",
    "root": "词根 fort(强)",
    "meaning": "即将到来的；现有的 forum/ ‘fɔ :rəm/n.论坛，讨论会",
    "example": "It looks forthcoming."
  },
  {
    "word": "fossil",
    "phonetic": "/'fɔsl/",
    "root": "fossil (化石 a.化石的)",
    "meaning": "化石 a.化石的",
    "example": "Look at the fossil."
  },
  {
    "word": "foster",
    "phonetic": "/'fostə/",
    "root": "foster (养育 抚养 培养)",
    "meaning": "养育，抚养；培养",
    "example": "Please foster it."
  },
  {
    "word": "foul",
    "phonetic": "/faul/",
    "root": "foul (肮脏的 丑恶的)",
    "meaning": "肮脏的；丑恶的",
    "example": "It is very foul."
  },
  {
    "word": "fracture",
    "phonetic": "/'fræktʃə/",
    "root": "词根 fract(破碎)",
    "meaning": "破裂；裂痕 vi.破裂",
    "example": "This is the fracture."
  },
  {
    "word": "fragile",
    "phonetic": "/'frædsail/",
    "root": "词根 frag(破碎)",
    "meaning": "脆的；体质弱的",
    "example": "It is very fragile."
  },
  {
    "word": "fraud",
    "phonetic": "/frɔ :d/",
    "root": "fraud (骗子 欺骗 欺诈 诡计)",
    "meaning": "骗子，欺骗，欺诈，诡计",
    "example": "Look at the fraud."
  },
  {
    "word": "fringe",
    "phonetic": "/'frind3/",
    "root": "fringe (穗 毛边 边缘)",
    "meaning": "穗，毛边；边缘",
    "example": "I like the fringe."
  },
  {
    "word": "frustrate",
    "phonetic": "/fr As'treit/",
    "root": "frustrate (挫败 使无效)",
    "meaning": "挫败；使无效",
    "example": "You can frustrate it."
  },
  {
    "word": "furious",
    "phonetic": "/'fjuərios/",
    "root": "fur(毛皮皮子) + -ious(有...性质的)",
    "meaning": "狂怒的；狂暴的",
    "example": "It is furious."
  },
  {
    "word": "fuse",
    "phonetic": "/fju:z/",
    "root": "fuse (保险丝 导火线)",
    "meaning": "保险丝，导火线",
    "example": "I can see the fuse."
  },
  {
    "word": "fusion",
    "phonetic": "/‘fjusən/",
    "root": "词根 fus(熔/流)",
    "meaning": "熔合物，结合，熔合",
    "example": "Look at the fusion."
  },
  {
    "word": "fuss",
    "phonetic": "/fAs/",
    "root": "fuss (忙乱 吹捧 vi.忙乱)",
    "meaning": "忙乱；吹捧 vi.忙乱",
    "example": "I like the fuss."
  },
  {
    "word": "galaxy",
    "phonetic": "/'gæloksi/",
    "root": "galaxy (银河 星系 一群显赫的人)",
    "meaning": "银河，星系， 一群显赫的人物",
    "example": "Look at the galaxy."
  },
  {
    "word": "gallery",
    "phonetic": "/'gæləri/",
    "root": "gallery (长廊 游廊 画廊)",
    "meaning": "长廊，游廊；画廊",
    "example": "This is the gallery."
  },
  {
    "word": "gamble",
    "phonetic": "/'gæmbl/",
    "root": "gamble (赌博 vt.冒 … 的险)",
    "meaning": "赌博 vt.冒 … 的险",
    "example": "Look at the gamble."
  },
  {
    "word": "gaol",
    "phonetic": "/dseil/",
    "root": "gaol (监禁 监狱 vt.监禁)",
    "meaning": "监禁，监狱 vt.监禁",
    "example": "I like the gaol."
  },
  {
    "word": "garbage",
    "phonetic": "/'ga:bids/",
    "root": "garbage (垃圾 污物 废料)",
    "meaning": "垃圾，污物，废料",
    "example": "I can see the garbage."
  },
  {
    "word": "garment",
    "phonetic": "/‘ga:mɔnt/",
    "root": "garment (衣服 服装 衣着)",
    "meaning": "衣服；服装，衣着",
    "example": "This is the garment."
  },
  {
    "word": "gasp",
    "phonetic": "/ga:sp/",
    "root": "gasp (气喘 喘息)",
    "meaning": "气喘，喘息",
    "example": "Please gasp it."
  },
  {
    "word": "gear",
    "phonetic": "/gia/",
    "root": "gear (齿轮 传动装置)",
    "meaning": "齿轮，传动装置",
    "example": "I like the gear."
  },
  {
    "word": "gene",
    "phonetic": "/dsi:n/",
    "root": "gene (基因 因子)",
    "meaning": "基因，因子",
    "example": "I can see the gene."
  },
  {
    "word": "generalize",
    "phonetic": "/'dsenɔrə laiz/",
    "root": "general(大体笼统的总的) + -ize(使...化)",
    "meaning": "概括出 vi.形成概念",
    "example": "I generalize it."
  },
  {
    "word": "genetic",
    "phonetic": "/d3ə'netik/",
    "root": "词根 gen(产生/种族)",
    "meaning": "遗传的，起源的",
    "example": "This is very genetic."
  },
  {
    "word": "geology",
    "phonetic": "/dsi'olədsi/",
    "root": "词根 geo(地球/土地)",
    "meaning": "地质学；(某地)地质",
    "example": "This is the geology."
  },
  {
    "word": "gigantic",
    "phonetic": "/dsai'gentik/",
    "root": "gigantic (巨大的 巨人似的)",
    "meaning": "巨大的；巨人似的",
    "example": "It is very gigantic."
  },
  {
    "word": "given",
    "phonetic": "/'givn/",
    "root": "given (赠予的 沉溺的 约定的)",
    "meaning": "赠予的，沉溺的，约定的",
    "example": "This is very given."
  },
  {
    "word": "glare",
    "phonetic": "/glea/",
    "root": "glare (瞪眼 n.瞪眼)",
    "meaning": "瞪眼 n.瞪眼",
    "example": "Please glare it."
  },
  {
    "word": "gleam",
    "phonetic": "/gli:m/",
    "root": "gleam (微光 vi.发微光)",
    "meaning": "微光 vi.发微光",
    "example": "Look at the gleam."
  },
  {
    "word": "glide",
    "phonetic": "/glaid/",
    "root": "glide (滑动 消逝 n.滑行)",
    "meaning": "滑动；消逝 n.滑行",
    "example": "We glide it."
  },
  {
    "word": "glitter",
    "phonetic": "/'glitə/",
    "root": "glitter (闪闪发光 n.闪光)",
    "meaning": "闪闪发光 n.闪光",
    "example": "We glitter it."
  },
  {
    "word": "global",
    "phonetic": "/'gloubə l/",
    "root": "global (球面的 全球的)",
    "meaning": "球面的；全球的",
    "example": "It is global."
  },
  {
    "word": "gloomy",
    "phonetic": "/‘glu:mi/",
    "root": "gloomy (黑暗的 令人沮丧的)",
    "meaning": "黑暗的；令人沮丧的",
    "example": "This is very gloomy."
  },
  {
    "word": "gorgeous",
    "phonetic": "/'gɔ :dsə s/",
    "root": "gorgeous (绚丽的 极好的)",
    "meaning": "绚丽的；极好的",
    "example": "This is very gorgeous."
  },
  {
    "word": "gossip",
    "phonetic": "/‘gosip/",
    "root": "gossip (闲谈 碎嘴子 漫笔)",
    "meaning": "闲谈；碎嘴子；漫笔",
    "example": "I like the gossip."
  },
  {
    "word": "grab",
    "phonetic": "/græb/",
    "root": "grab (&vi.攫取 抓取)",
    "meaning": "&vi.攫取，抓取",
    "example": "I grab it."
  },
  {
    "word": "gracious",
    "phonetic": "/'greifəs/",
    "root": "gracious (谦和的)",
    "meaning": "谦和的",
    "example": "This is very gracious."
  },
  {
    "word": "graze",
    "phonetic": "/greiz/",
    "root": "graze (喂草 放牧(牲畜))",
    "meaning": "喂草；放牧(牲畜)",
    "example": "We graze it."
  },
  {
    "word": "grease",
    "phonetic": "/gri:s, gri:z/",
    "root": "grease (动物脂 窗体底端)",
    "meaning": "动物脂，窗体底端",
    "example": "I can see the grease."
  },
  {
    "word": "grief",
    "phonetic": "/gri:f/",
    "root": "grief (悲哀 悲痛 悲伤)",
    "meaning": "悲哀，悲痛，悲伤",
    "example": "I like the grief."
  },
  {
    "word": "grieve",
    "phonetic": "/gri:v/",
    "root": "grieve (使悲痛 vi.悲痛)",
    "meaning": "使悲痛 vi.悲痛",
    "example": "You can grieve it."
  },
  {
    "word": "grim",
    "phonetic": "/grim/",
    "root": "grim (冷酷无情的 严厉的)",
    "meaning": "冷酷无情的，严厉的",
    "example": "It is grim."
  },
  {
    "word": "grin",
    "phonetic": "/grin/",
    "root": "grin (咧着嘴笑)",
    "meaning": "咧着嘴笑",
    "example": "I grin it."
  },
  {
    "word": "groan",
    "phonetic": "/grəun/",
    "root": "groan (哼 呻吟 n.呻吟)",
    "meaning": "哼，呻吟 n.呻吟",
    "example": "We groan it."
  },
  {
    "word": "grope",
    "phonetic": "/grəup/",
    "root": "grope ((暗中)摸索 探索)",
    "meaning": "(暗中)摸索，探索",
    "example": "We grope it."
  },
  {
    "word": "guardian",
    "phonetic": "/'ga:djon/",
    "root": "guard(防护装置警戒) + -ian(人)",
    "meaning": "监护人，保护人 a.保护的",
    "example": "I can see the guardian."
  },
  {
    "word": "guideline",
    "phonetic": "/'gaidlain/",
    "root": "guideline (指导路线 方针 指标)",
    "meaning": "指导路线，方针，指标",
    "example": "Look at the guideline."
  },
  {
    "word": "guy",
    "phonetic": "/gai/",
    "root": "guy (家伙 支索 vt.用支索)",
    "meaning": "家伙，支索 vt.用支索撑住，取笑",
    "example": "I like the guy."
  },
  {
    "word": "hamper",
    "phonetic": "/'hæmpə/",
    "root": "hamper (妨碍 阻碍 牵制)",
    "meaning": "妨碍，阻碍，牵制",
    "example": "We hamper it."
  },
  {
    "word": "handbook",
    "phonetic": "/'hendbuk/",
    "root": "handbook (手册 便览 指南)",
    "meaning": "手册，便览，指南",
    "example": "Look at the handbook."
  },
  {
    "word": "handicap",
    "phonetic": "/'hændikæp/",
    "root": "handicap (妨碍 使不利)",
    "meaning": "妨碍，使不利",
    "example": "I handicap it."
  },
  {
    "word": "hasty",
    "phonetic": "/‘heisti/",
    "root": "hasty (急速的 仓促的)",
    "meaning": "急速的；仓促的",
    "example": "It is hasty."
  },
  {
    "word": "hatch",
    "phonetic": "/hætʃ/",
    "root": "hatch (舱盖 舱口 短门)",
    "meaning": "舱盖，舱口；短门",
    "example": "I hatch it."
  },
  {
    "word": "haul",
    "phonetic": "/hɔ :l/",
    "root": "haul (拖曳 拖运)",
    "meaning": "拖曳；拖运",
    "example": "I haul it."
  },
  {
    "word": "haunt",
    "phonetic": "/hɔ :nt/",
    "root": "haunt (常去 vi.经常出没)",
    "meaning": "常去 vi.经常出没",
    "example": "You can haunt it."
  },
  {
    "word": "heal",
    "phonetic": "/hi:l/",
    "root": "heal (治愈 使和解)",
    "meaning": "治愈；使和解",
    "example": "I heal it."
  },
  {
    "word": "hearing",
    "phonetic": "/‘hiəriŋ/",
    "root": "hearing (听 听觉)",
    "meaning": "听，听觉",
    "example": "Look at the hearing."
  },
  {
    "word": "heave",
    "phonetic": "/hi:v/",
    "root": "heave ((用力地)举起 抛)",
    "meaning": "(用力地)举起；抛",
    "example": "Please heave it."
  },
  {
    "word": "heighten",
    "phonetic": "/‘haitn/",
    "root": "height(高度) + -en(使成为/...的)",
    "meaning": "加高，提高；增加",
    "example": "I heighten it."
  },
  {
    "word": "heir",
    "phonetic": "/gə/",
    "root": "heir (后嗣 继承人)",
    "meaning": "后嗣，继承人",
    "example": "This is the heir."
  },
  {
    "word": "hemisphere",
    "phonetic": "/'hemisfiə/",
    "root": "hemisphere (半球 半球地图)",
    "meaning": "半球；半球地图",
    "example": "This is the hemisphere."
  },
  {
    "word": "henceforth",
    "phonetic": "/‘hens’fɔ :θ/",
    "root": "henceforth (今后 从今以后)",
    "meaning": "今后，从今以后",
    "example": "They worked henceforth."
  },
  {
    "word": "heritage",
    "phonetic": "/‘heritids/",
    "root": "heritage (遗产 继承物 传统)",
    "meaning": "遗产，继承物，传统",
    "example": "I like the heritage."
  },
  {
    "word": "hierarchy",
    "phonetic": "/'haiora:ki/",
    "root": "hierarchy (等级制度 统治集团)",
    "meaning": "等级制度，统治集团",
    "example": "I can see the hierarchy."
  },
  {
    "word": "highlight",
    "phonetic": "/‘hailait/",
    "root": "highlight (突出 精彩场面 vt.加)",
    "meaning": "突出，精彩场面 vt.加亮，使显著",
    "example": "Look at the highlight."
  },
  {
    "word": "hinder",
    "phonetic": "/'hində, 'haində/",
    "root": "hinder (后面的 vt.vi. 阻)",
    "meaning": "后面的 vt.vi. 阻碍，打扰",
    "example": "It is very hinder."
  },
  {
    "word": "hinge",
    "phonetic": "/hind3/",
    "root": "hinge (合页 折叶 铰链)",
    "meaning": "合页，折叶，铰链",
    "example": "I like the hinge."
  },
  {
    "word": "historian",
    "phonetic": "/his’tɔ :riən/",
    "root": "historian (历史学家 编史家)",
    "meaning": "历史学家；编史家",
    "example": "I can see the historian."
  },
  {
    "word": "historic",
    "phonetic": "/his'tɔrik/",
    "root": "historic (历史的 历史性的)",
    "meaning": "历史的；历史性的",
    "example": "It is historic."
  },
  {
    "word": "hitherto",
    "phonetic": "/‘hiðo'tu:/",
    "root": "hitherto (迄今 到目前为止)",
    "meaning": "迄今，到目前为止",
    "example": "She spoke hitherto."
  },
  {
    "word": "hoist",
    "phonetic": "/hɔ ist/",
    "root": "hoist (升起 vi.扯起来)",
    "meaning": "升起 vi.扯起来",
    "example": "Please hoist it."
  },
  {
    "word": "homogeneous",
    "phonetic": "/homə’dsi:njə s/",
    "root": "homogeneous (同类的 均匀的 horr)",
    "meaning": "同类的；均匀的 horrible/ ‘horobl/a.可怕的，极可憎的，极可厌的 hose / h",
    "example": "It is homogeneous."
  },
  {
    "word": "hospitality",
    "phonetic": "/hospi'tæliti/",
    "root": "hospital(医院) + -ity(名词（性质/状态）)",
    "meaning": "好客，殷勤；宜人",
    "example": "Look at the hospitality."
  },
  {
    "word": "hostage",
    "phonetic": "/‘hɔ stids/",
    "root": "host(主人节目主持人 v. 做) + -age(名词（行为/状态）)",
    "meaning": "人质，抵押品",
    "example": "I like the hostage."
  },
  {
    "word": "hover",
    "phonetic": "/‘hɔvə/",
    "root": "hover (徘徊 傍徨 翱翔)",
    "meaning": "徘徊；傍徨；翱翔",
    "example": "I hover it."
  },
  {
    "word": "hug",
    "phonetic": "/hAg/",
    "root": "hug (搂 n.紧紧拥抱)",
    "meaning": "搂 n.紧紧拥抱",
    "example": "You can hug it."
  },
  {
    "word": "humanity",
    "phonetic": "/hju:’mæniti/",
    "root": "human(& adj 人(的) 人) + -ity(名词（性质/状态）)",
    "meaning": "人类；人性，人情",
    "example": "I can see the humanity."
  },
  {
    "word": "humidity",
    "phonetic": "/hju:’miditi/",
    "root": "humidity (湿气 湿度)",
    "meaning": "湿气；湿度",
    "example": "I like the humidity."
  },
  {
    "word": "hurl",
    "phonetic": "/hə :l/",
    "root": "hurl (猛投 vi.猛冲)",
    "meaning": "猛投 vi.猛冲",
    "example": "Please hurl it."
  },
  {
    "word": "hurricane",
    "phonetic": "/'hArikɔn/",
    "root": "hurricane (飓风 十二级风)",
    "meaning": "飓风，十二级风",
    "example": "I can see the hurricane."
  },
  {
    "word": "hypothesis",
    "phonetic": "/hai'pɔ θ isi:z/",
    "root": "hypothesis (假设 前提)",
    "meaning": "假设；前提",
    "example": "Look at the hypothesis."
  },
  {
    "word": "hysterical",
    "phonetic": "/his'terikə l/",
    "root": "hysterical (歇斯底里的 异常兴奋的)",
    "meaning": "歇斯底里的，异常兴奋的",
    "example": "It is very hysterical."
  },
  {
    "word": "identification",
    "phonetic": "/aidentifi'keiʃən/",
    "root": "identification (认出 鉴定 身份证)",
    "meaning": "认出，鉴定；身份证",
    "example": "This is the identification."
  },
  {
    "word": "identity",
    "phonetic": "/ai'dentiti/",
    "root": "identity (相同 身分 恒等式 特性)",
    "meaning": "相同，身分，恒等式，特性， 一致 ideology/ aidi'ɔ lədsi/n.意识形态，思想体",
    "example": "This is the identity."
  },
  {
    "word": "idiom",
    "phonetic": "/‘idiəm/",
    "root": "idiom (习语 成语)",
    "meaning": "习语，成语",
    "example": "Look at the idiom."
  },
  {
    "word": "ignite",
    "phonetic": "/ig'nait/",
    "root": "ignite (引燃 vi.着火)",
    "meaning": "引燃 vi.着火",
    "example": "You can ignite it."
  },
  {
    "word": "ignorance",
    "phonetic": "/‘ignərəns/",
    "root": "ignorance (无知 无学 愚昧)",
    "meaning": "无知，无学，愚昧",
    "example": "This is the ignorance."
  },
  {
    "word": "illuminate",
    "phonetic": "/i'lju:mineit/",
    "root": "illuminate (照明 照亮 阐明)",
    "meaning": "照明，照亮；阐明",
    "example": "I illuminate it."
  },
  {
    "word": "illusion",
    "phonetic": "/i’lju:5ən/",
    "root": "illusion (幻想 错觉 假象)",
    "meaning": "幻想；错觉；假象",
    "example": "I can see the illusion."
  },
  {
    "word": "imaginative",
    "phonetic": "/i'medsənətiv/",
    "root": "imaginative (想象的 虚构的)",
    "meaning": "想象的，虚构的",
    "example": "It looks imaginative."
  },
  {
    "word": "imitation",
    "phonetic": "/imi'teiʃən/",
    "root": "imitation (仿制品 伪制物)",
    "meaning": "仿制品，伪制物",
    "example": "This is the imitation."
  },
  {
    "word": "immerse",
    "phonetic": "/i'mɔ :s/",
    "root": "immerse (沉浸 给 …施洗礼)",
    "meaning": "沉浸；给 …施洗礼",
    "example": "I immerse it."
  },
  {
    "word": "immune",
    "phonetic": "/i’mjun/",
    "root": "immune (免疫的 免除的 不受影响)",
    "meaning": "免疫的，免除的，不受影响的",
    "example": "It is immune."
  },
  {
    "word": "impair",
    "phonetic": "/im'psə/",
    "root": "impair (损害 减少 削弱)",
    "meaning": "损害，减少，削弱",
    "example": "You can impair it."
  },
  {
    "word": "impart",
    "phonetic": "/im'pa:t/",
    "root": "impart (给予 传递 告诉)",
    "meaning": "给予，传递；告诉",
    "example": "Please impart it."
  },
  {
    "word": "imperative",
    "phonetic": "/im'perɔtiv/",
    "root": "imperative (命令 a.命令式的 急需)",
    "meaning": "命令，a.命令式的，急需的，强制 的",
    "example": "Look at the imperative."
  },
  {
    "word": "imperial",
    "phonetic": "/im'piəriol/",
    "root": "imperial (帝王的 至尊的 n.特等)",
    "meaning": "帝王的，至尊的 n.特等品",
    "example": "It is imperial."
  },
  {
    "word": "impetus",
    "phonetic": "/‘impitə s/",
    "root": "impetus (动力 推动力 激励)",
    "meaning": "动力，推动力，激励",
    "example": "I can see the impetus."
  },
  {
    "word": "implement",
    "phonetic": "/‘implimənt/",
    "root": "implement (工具 vt.实现 使生效)",
    "meaning": "工具 vt.实现，使生效，执行 implicit/im'plisit/a.暗示的，盲从的，绝对的，固",
    "example": "I like the implement."
  },
  {
    "word": "impulse",
    "phonetic": "/‘impAls/",
    "root": "impulse (冲动 推动 脉冲)",
    "meaning": "冲动，推动，脉冲",
    "example": "I can see the impulse."
  },
  {
    "word": "inaugurate",
    "phonetic": "/i'nɔ :gjureit/",
    "root": "inaugurate (开始 使就职)",
    "meaning": "开始；使就职",
    "example": "Please inaugurate it."
  },
  {
    "word": "incentive",
    "phonetic": "/in'sentiv/",
    "root": "incentive (动机 a.激励的)",
    "meaning": "动机 a.激励的",
    "example": "I like the incentive."
  },
  {
    "word": "incidence",
    "phonetic": "/‘insidons/",
    "root": "incidence (发生 影响 入射)",
    "meaning": "发生，影响；入射",
    "example": "Look at the incidence."
  },
  {
    "word": "incidentally",
    "phonetic": "/insi'dentə li/",
    "root": "incidentally (附带地 顺便提及)",
    "meaning": "附带地；顺便提及",
    "example": "They worked incidentally."
  },
  {
    "word": "inclusive",
    "phonetic": "/in'klu:siv/",
    "root": "inclusive (包围住的 包括的)",
    "meaning": "包围住的；包括的",
    "example": "It is very inclusive."
  },
  {
    "word": "incorporate",
    "phonetic": "/in'kɔ :pəreit/",
    "root": "incorporate (结合 合并 收编)",
    "meaning": "结合，合并，收编",
    "example": "I incorporate it."
  },
  {
    "word": "incredible",
    "phonetic": "/in’kredobl/",
    "root": "incredible (难以置信的 惊人的)",
    "meaning": "难以置信的，惊人的",
    "example": "This is very incredible."
  },
  {
    "word": "incur",
    "phonetic": "/in'kə :/",
    "root": "incur (招致 蒙受 遭遇)",
    "meaning": "招致，蒙受，遭遇",
    "example": "Please incur it."
  },
  {
    "word": "indefinite",
    "phonetic": "/in'definit/",
    "root": "indefinite (不明确的 不定的)",
    "meaning": "不明确的；不定的",
    "example": "This is very indefinite."
  },
  {
    "word": "indicative",
    "phonetic": "/in'dikətiv/",
    "root": "indicative (指示的 陈述的)",
    "meaning": "指示的；陈述的",
    "example": "It is very indicative."
  },
  {
    "word": "indignant",
    "phonetic": "/in’dignənt/",
    "root": "indignant (愤慨的 义愤的)",
    "meaning": "愤慨的，义愤的",
    "example": "It looks indignant."
  },
  {
    "word": "indignation",
    "phonetic": "/indig'neiʃən/",
    "root": "indignation (愤怒 愤慨 义愤)",
    "meaning": "愤怒，愤慨，义愤",
    "example": "Look at the indignation."
  },
  {
    "word": "induce",
    "phonetic": "/in’dju:s/",
    "root": "induce (劝诱 引起 感应)",
    "meaning": "劝诱；引起；感应",
    "example": "I induce it."
  },
  {
    "word": "indulge",
    "phonetic": "/in'dAld3/",
    "root": "indulge (放纵(感情)vi.纵情)",
    "meaning": "放纵(感情)vi.纵情",
    "example": "I indulge it."
  },
  {
    "word": "inertia",
    "phonetic": "/i’nɔ :fjə/",
    "root": "inertia (惯性 惯量 无力)",
    "meaning": "惯性，惯量；无力",
    "example": "This is the inertia."
  },
  {
    "word": "infectious",
    "phonetic": "/in'fekʃə s/",
    "root": "infect(传染 感染) + -ious(有...性质的)",
    "meaning": "传染的；感染性的",
    "example": "This is very infectious."
  },
  {
    "word": "inference",
    "phonetic": "/'infərans/",
    "root": "infer(推论 推断 猜想) + -ence(名词（性质/状态）)",
    "meaning": "推论；推断的结果",
    "example": "I can see the inference."
  },
  {
    "word": "inflation",
    "phonetic": "/in’fleifən/",
    "root": "inflation (通货膨胀 物价飞涨)",
    "meaning": "通货膨胀，物价飞涨",
    "example": "This is the inflation."
  },
  {
    "word": "inflict",
    "phonetic": "/in'flikt/",
    "root": "inflict (施以 加害 使承受)",
    "meaning": "施以，加害，使承受",
    "example": "Please inflict it."
  },
  {
    "word": "ingenious",
    "phonetic": "/in'dsi:njos/",
    "root": "ingenious (机灵的 精巧制成的)",
    "meaning": "机灵的；精巧制成的",
    "example": "It is ingenious."
  },
  {
    "word": "ingredient",
    "phonetic": "/in'gri:djənt/",
    "root": "ingredient (配料 成分)",
    "meaning": "配料，成分",
    "example": "I can see the ingredient."
  },
  {
    "word": "inhabit",
    "phonetic": "/in'hæbit/",
    "root": "inhabit (居住于 栖息于)",
    "meaning": "居住于，栖息于",
    "example": "Please inhabit it."
  },
  {
    "word": "inhibit",
    "phonetic": "/in'hibit/",
    "root": "inhibit (禁止 抑制)",
    "meaning": "禁止，抑制",
    "example": "Please inhibit it."
  },
  {
    "word": "initiate",
    "phonetic": "/i'nifieit/",
    "root": "initiate (开始 创始 启蒙)",
    "meaning": "开始，创始；启蒙",
    "example": "We initiate it."
  },
  {
    "word": "initiative",
    "phonetic": "/i'nifiotiv/",
    "root": "initiative (创始的 n.第一步)",
    "meaning": "创始的 n.第一步",
    "example": "It is very initiative."
  },
  {
    "word": "inject",
    "phonetic": "/in'd3ekt/",
    "root": "inject (注射 注满 喷射)",
    "meaning": "注射；注满；喷射",
    "example": "We inject it."
  },
  {
    "word": "inland",
    "phonetic": "/‘inlond,in'lend/",
    "root": "inland (国内的 内地的)",
    "meaning": "国内的；内地的",
    "example": "It is very inland."
  },
  {
    "word": "inlet",
    "phonetic": "/‘inlet/",
    "root": "inlet (进口 水湾 vt.引进)",
    "meaning": "进口，水湾 vt.引进",
    "example": "This is the inlet."
  },
  {
    "word": "innovation",
    "phonetic": "/inou'veiʃən/",
    "root": "innovation (创新 改革 新设施)",
    "meaning": "创新，改革，新设施",
    "example": "I can see the innovation."
  },
  {
    "word": "insane",
    "phonetic": "/in'sein/",
    "root": "insane (患精神病的 不理智的)",
    "meaning": "患精神病的，不理智的",
    "example": "It looks insane."
  },
  {
    "word": "insight",
    "phonetic": "/‘insait/",
    "root": "insight (洞察力 洞悉 见识)",
    "meaning": "洞察力，洞悉，见识",
    "example": "Look at the insight."
  },
  {
    "word": "inspiration",
    "phonetic": "/inspə'reifən/",
    "root": "inspiration (灵感 妙想 鼓舞)",
    "meaning": "灵感；妙想；鼓舞",
    "example": "This is the inspiration."
  },
  {
    "word": "installment",
    "phonetic": "/in'stɔ :lmənt/",
    "root": "install(安装 设置) + -ment(名词（行为/结果）)",
    "meaning": "分期付款",
    "example": "I can see the installment."
  },
  {
    "word": "instantaneous",
    "phonetic": "/instən'teinjəs/",
    "root": "instantaneous (瞬间的 即刻的 inst)",
    "meaning": "瞬间的，即刻的 instrumental/instru'mentl/a.仪器的；有帮助的",
    "example": "It looks instantaneous."
  },
  {
    "word": "insulate",
    "phonetic": "/‘insjuleit/",
    "root": "insulate (使绝缘 使绝热)",
    "meaning": "使绝缘，使绝热",
    "example": "We insulate it."
  },
  {
    "word": "intact",
    "phonetic": "/in'tækt/",
    "root": "intact (原封不动的 完整的)",
    "meaning": "原封不动的，完整的",
    "example": "It is intact."
  },
  {
    "word": "integral",
    "phonetic": "/‘intigrə l/",
    "root": "integral (组成的 整的)",
    "meaning": "组成的；整的",
    "example": "It is very integral."
  },
  {
    "word": "integrate",
    "phonetic": "/'intigreit/",
    "root": "integrate (使结合 使并入)",
    "meaning": "使结合，使并入",
    "example": "We integrate it."
  },
  {
    "word": "integrity",
    "phonetic": "/in'tegriti/",
    "root": "integrity (诚实 正直)",
    "meaning": "诚实，正直",
    "example": "I can see the integrity."
  },
  {
    "word": "intellect",
    "phonetic": "/'intilekt/",
    "root": "intellect (理智 智力 才智)",
    "meaning": "理智，智力，才智",
    "example": "Look at the intellect."
  },
  {
    "word": "intelligible",
    "phonetic": "/in'tælidsəbl/",
    "root": "intelligible (可理解/易理解的 明了的)",
    "meaning": "可理解/易理解的，明了的",
    "example": "It looks intelligible."
  },
  {
    "word": "intensify",
    "phonetic": "/in'tensifai/",
    "root": "intensify (加强 强化)",
    "meaning": "vi.加强，强化",
    "example": "We intensify it."
  },
  {
    "word": "intent",
    "phonetic": "/in'tent/",
    "root": "intent (目不转睛的 热切的)",
    "meaning": "目不转睛的，热切的",
    "example": "It is very intent."
  },
  {
    "word": "interact",
    "phonetic": "/intə'rækt/",
    "root": "inter-(相互/之间) + act(法令条例 v. （戏）表)",
    "meaning": "相互作用",
    "example": "You can interact it."
  },
  {
    "word": "interim",
    "phonetic": "/‘intorim/",
    "root": "interim (中间的 暂时/间歇的 n)",
    "meaning": "中间的，暂时/间歇的，n.过渡时期 intermittent /intə'mitnt/a. 间歇的，",
    "example": "It is very interim."
  },
  {
    "word": "intersection",
    "phonetic": "/into'sekʃən/",
    "root": "inter-(相互/之间) + section(段部分部门)",
    "meaning": "交集，十字路口，交叉点 intervene /intɔ’vi:n/vi.干涉，干预；播进",
    "example": "I can see the intersection."
  },
  {
    "word": "intimidate",
    "phonetic": "/in’timideit/",
    "root": "intimidate (威胁 恐吓 胁迫)",
    "meaning": "威胁，恐吓，胁迫",
    "example": "I intimidate it."
  },
  {
    "word": "intricate",
    "phonetic": "/‘intrikit/",
    "root": "intricate (复杂的 错综的 缠结的 )",
    "meaning": "复杂的，错综的，缠结的，难懂的 intrigue /in'tri:g/n.阴谋 vi.密谋，耍诡计 ",
    "example": "This is very intricate."
  },
  {
    "word": "intrinsic",
    "phonetic": "/in'trinsik/",
    "root": "intrinsic (本质的 原有的 真正的)",
    "meaning": "本质的，原有的，真正的",
    "example": "This is very intrinsic."
  },
  {
    "word": "intuition",
    "phonetic": "/intju’iʃən/",
    "root": "intuition (直觉 直觉的知识)",
    "meaning": "直觉，直觉的知识",
    "example": "I like the intuition."
  },
  {
    "word": "invalid",
    "phonetic": "/‘involi:d,in'vælid/",
    "root": "invalid (病人 a.有病的 无效的)",
    "meaning": "病人 a.有病的，无效的 invaluable /in'væljuəbl/a.无价的，价值无法衡量的",
    "example": "I like the invalid."
  },
  {
    "word": "invariably",
    "phonetic": "/in'vεəriobli/",
    "root": "invariably (不变地 永恒地)",
    "meaning": "不变地，永恒地",
    "example": "She spoke invariably."
  },
  {
    "word": "inventory",
    "phonetic": "/‘invən'touri/",
    "root": "invent(发明 创造) + -ory(...的/场所)",
    "meaning": "详细目录，存货清单",
    "example": "Look at the inventory."
  },
  {
    "word": "invert",
    "phonetic": "/in'vɔ :t, ‘invɔ :t/",
    "root": "invert (使反转 使颠倒 使转化)",
    "meaning": "使反转，使颠倒，使转化",
    "example": "You can invert it."
  },
  {
    "word": "irony",
    "phonetic": "/‘aiɔrəni/",
    "root": "irony (反讽 讽剌 讽剌之事)",
    "meaning": "反讽，讽剌，讽剌之事",
    "example": "I can see the irony."
  },
  {
    "word": "irrespective",
    "phonetic": "/iris'pektiv/",
    "root": "irrespective (不考虑的 不顾的)",
    "meaning": "不考虑的，不顾的",
    "example": "It is irrespective."
  },
  {
    "word": "irigation",
    "phonetic": "/iri'geifən/",
    "root": "irigation (灌溉 冲洗法)",
    "meaning": "灌溉；冲洗法",
    "example": "This is the irigation."
  },
  {
    "word": "irritate",
    "phonetic": "/‘iriteit/",
    "root": "irritate (激怒 引起不愉快)",
    "meaning": "激怒；引起不愉快",
    "example": "You can irritate it."
  },
  {
    "word": "ivory",
    "phonetic": "/‘aivəri/",
    "root": "ivory (象牙 牙质 乳白色)",
    "meaning": "象牙；牙质；乳白色",
    "example": "I can see the ivory."
  },
  {
    "word": "jail",
    "phonetic": "/d3eil/",
    "root": "jail (监狱 vi.监 禁)",
    "meaning": "监狱 vi.监 禁",
    "example": "This is the jail."
  },
  {
    "word": "jeopardize",
    "phonetic": "/‘d3epədaiz/",
    "root": "jeopardize (危害 使受危困 使陷危地)",
    "meaning": "危害，使受危困，使陷危地 jerk/ dsə :k/vt.猛地一拉 vi.急拉",
    "example": "We jeopardize it."
  },
  {
    "word": "journalist",
    "phonetic": "/'d3ə :nə list/",
    "root": "journal(日报 杂志 日志) + -ist(人（...家/主义者）)",
    "meaning": "记者，新闻工作者",
    "example": "I like the journalist."
  },
  {
    "word": "junction",
    "phonetic": "/'d3Agkʃən/",
    "root": "junction (连接 接头 中继线)",
    "meaning": "连接；接头；中继线",
    "example": "Look at the junction."
  },
  {
    "word": "justification",
    "phonetic": "/dʒAstifi'keifən/",
    "root": "词根 jus(法律/公正)",
    "meaning": "辩护，证明是正当的，释 罪",
    "example": "This is the justification."
  },
  {
    "word": "kidney",
    "phonetic": "/‘kidni/",
    "root": "kidney (肾 腰子 性格)",
    "meaning": "肾，腰子；性格",
    "example": "Look at the kidney."
  },
  {
    "word": "kit",
    "phonetic": "/kit/",
    "root": "kit (成套工具 用具包)",
    "meaning": "成套工具；用具包",
    "example": "This is the kit."
  },
  {
    "word": "knit",
    "phonetic": "/nit/",
    "root": "knit (把 …编结 vi.编织)",
    "meaning": "把 …编结 vi.编织",
    "example": "You can knit it."
  },
  {
    "word": "knob",
    "phonetic": "/nɔb/",
    "root": "knob (门把 拉手 旋纽)",
    "meaning": "门把，拉手；旋纽",
    "example": "This is the knob."
  },
  {
    "word": "lamb",
    "phonetic": "/læm/",
    "root": "lamb (羔羊 小羊 羔羊肉)",
    "meaning": "羔羊，小羊；羔羊肉",
    "example": "This is the lamb."
  },
  {
    "word": "lame",
    "phonetic": "/leim/",
    "root": "lame (跛的 瘸的 残废的)",
    "meaning": "跛的；瘸的，残废的",
    "example": "This is very lame."
  },
  {
    "word": "landscape",
    "phonetic": "/'lendskeip/",
    "root": "landscape (风景 景色 景致)",
    "meaning": "风景，景色，景致",
    "example": "I like the landscape."
  },
  {
    "word": "latent",
    "phonetic": "/'leitont/",
    "root": "latent (存在但看不见的)",
    "meaning": "存在但看不见的",
    "example": "It is very latent."
  },
  {
    "word": "latitude",
    "phonetic": "/'lætitju:d/",
    "root": "latitude (纬度 黄纬)",
    "meaning": "纬度；黄纬",
    "example": "Look at the latitude."
  },
  {
    "word": "layman",
    "phonetic": "/‘leimən/",
    "root": "layman (俗人 门外汉 凡人)",
    "meaning": "俗人，门外汉，凡人",
    "example": "This is the layman."
  },
  {
    "word": "leaflet",
    "phonetic": "/‘li:flit/",
    "root": "leaflet (传单 活页 广告)",
    "meaning": "传单，活页；广告",
    "example": "I can see the leaflet."
  },
  {
    "word": "lease",
    "phonetic": "/li:s/",
    "root": "lease (租约 契约 租契)",
    "meaning": "租约，契约，租契",
    "example": "This is the lease."
  },
  {
    "word": "legend",
    "phonetic": "/‘led3ənd/",
    "root": "legend (传说 传奇)",
    "meaning": "传说，传奇",
    "example": "I can see the legend."
  },
  {
    "word": "legislation",
    "phonetic": "/ledsis'leifən/",
    "root": "legislation (立法 法规)",
    "meaning": "立法；法规",
    "example": "I can see the legislation."
  },
  {
    "word": "legitimate",
    "phonetic": "/li'dsitimit/",
    "root": "legitimate (合法的 正当的 vt.使)",
    "meaning": "合法的，正当的 vt.使合法 liability /laiə’biliti/n.责任；倾向；债务",
    "example": "This is very legitimate."
  },
  {
    "word": "lick",
    "phonetic": "/lik/",
    "root": "lick (舔 舔吃)",
    "meaning": "舔；舔吃",
    "example": "We lick it."
  },
  {
    "word": "likelihood",
    "phonetic": "/'laiklihud/",
    "root": "likelihood (可能(性))",
    "meaning": "可能(性)",
    "example": "Look at the likelihood."
  },
  {
    "word": "limp",
    "phonetic": "/limp/",
    "root": "limp (蹒跚 跛行 n.跛行)",
    "meaning": "蹒跚，跛行 n.跛行",
    "example": "I limp it."
  },
  {
    "word": "linear",
    "phonetic": "/'liniə/",
    "root": "linear (线的 长度的)",
    "meaning": "线的；长度的",
    "example": "This is very linear."
  },
  {
    "word": "liner",
    "phonetic": "/'lainə/",
    "root": "liner (班船 班机)",
    "meaning": "班船，班机",
    "example": "This is the liner."
  },
  {
    "word": "linger",
    "phonetic": "/‘liŋgə/",
    "root": "linger (逗留 徘徊 拖延)",
    "meaning": "逗留，徘徊；拖延",
    "example": "Please linger it."
  },
  {
    "word": "literacy",
    "phonetic": "/‘litərasi/",
    "root": "literacy (读写能力 识字)",
    "meaning": "读写能力，识字",
    "example": "I like the literacy."
  },
  {
    "word": "literal",
    "phonetic": "/'litorə l/",
    "root": "liter(公升) + -al(...的)",
    "meaning": "文字(上)的；字面的",
    "example": "It is literal."
  },
  {
    "word": "litter",
    "phonetic": "/'litə/",
    "root": "litter (废物 杂乱 vi.乱扔)",
    "meaning": "废物，杂乱 vi.乱扔",
    "example": "You can litter it."
  },
  {
    "word": "lobby",
    "phonetic": "/'lɔbi/",
    "root": "lobby (前厅 (剧院的)门廊)",
    "meaning": "前厅，(剧院的)门廊",
    "example": "This is the lobby."
  },
  {
    "word": "locality",
    "phonetic": "/ləu'kæliti/",
    "root": "local(当地的地方的) + -ity(名词（性质/状态）)",
    "meaning": "位置，地点，发生地",
    "example": "I like the locality."
  },
  {
    "word": "locomotive",
    "phonetic": "/'loukɔmoutiv/",
    "root": "词根 loc(地方)",
    "meaning": "运动的；机动",
    "example": "This is very locomotive."
  },
  {
    "word": "lofty",
    "phonetic": "/'lofti/",
    "root": "lofty (高耸的 高尚的)",
    "meaning": "高耸的；高尚的",
    "example": "It is very lofty."
  },
  {
    "word": "longitude",
    "phonetic": "/'londsitju:d/",
    "root": "longitude (经线 经度)",
    "meaning": "经线，经度",
    "example": "I like the longitude."
  },
  {
    "word": "lounge",
    "phonetic": "/laund3/",
    "root": "lounge ((旅馆等的)休息室)",
    "meaning": "(旅馆等的)休息室",
    "example": "This is the lounge."
  },
  {
    "word": "lubricate",
    "phonetic": "/'Iju:brikeit/",
    "root": "lubricate (使润滑 vi.加窗体底端)",
    "meaning": "使润滑 vi.加窗体底端",
    "example": "Please lubricate it."
  },
  {
    "word": "luminous",
    "phonetic": "/lju:minɔ s/",
    "root": "词根 lum(光)",
    "meaning": "发光的；光明的",
    "example": "It is very luminous."
  },
  {
    "word": "lunar",
    "phonetic": "/‘lju:nə/",
    "root": "lunar (月亮的)",
    "meaning": "月亮的",
    "example": "It looks lunar."
  },
  {
    "word": "magnify",
    "phonetic": "/‘mægnifai/",
    "root": "词根 magn(大)",
    "meaning": "放大，扩大",
    "example": "We magnify it."
  },
  {
    "word": "magnitude",
    "phonetic": "/'mægnitju:d/",
    "root": "词根 magn(大)",
    "meaning": "大小；重大；星等",
    "example": "Look at the magnitude."
  },
  {
    "word": "majesty",
    "phonetic": "/‘mædsisti/",
    "root": "majesty (威严 尊严 陛下)",
    "meaning": "威严，尊严；陛下",
    "example": "I can see the majesty."
  },
  {
    "word": "mall",
    "phonetic": "/mɔ :l/",
    "root": "mall (大型购物中心)",
    "meaning": "大型购物中心",
    "example": "Look at the mall."
  },
  {
    "word": "manifest",
    "phonetic": "/'menifest/",
    "root": "manifest (表明 a.明白的)",
    "meaning": "表明 a.明白的",
    "example": "Please manifest it."
  },
  {
    "word": "manipulate",
    "phonetic": "/mə'nipjuleit/",
    "root": "manipulate (操作 控制 手持)",
    "meaning": "操作；控制，手持",
    "example": "You can manipulate it."
  },
  {
    "word": "manoeuvre",
    "phonetic": "/mə'nu:və/",
    "root": "manoeuvre (调遣 演习 vt.调动 )",
    "meaning": "vi.调遣，演习 vt.调动，操纵",
    "example": "Look at the manoeuvre."
  },
  {
    "word": "manuscript",
    "phonetic": "/‘menjuskript/",
    "root": "词根 manu(手)",
    "meaning": "手稿，底稿，原稿",
    "example": "This is the manuscript."
  },
  {
    "word": "marble",
    "phonetic": "/‘ma:bl/",
    "root": "marble (大理石)",
    "meaning": "大理石",
    "example": "I can see the marble."
  },
  {
    "word": "marginal",
    "phonetic": "/'ma:dsinə l/",
    "root": "margin(页边的空白 边缘) + -al(...的)",
    "meaning": "记在页边的；边缘的",
    "example": "This is very marginal."
  },
  {
    "word": "marsh",
    "phonetic": "/ma:f/",
    "root": "marsh (沼泽地 湿地)",
    "meaning": "沼泽地，湿地",
    "example": "I like the marsh."
  },
  {
    "word": "marshal",
    "phonetic": "/‘ma:fə l/",
    "root": "marsh(沼泽地 湿地) + -al(...的)",
    "meaning": "元帅；陆军元帅",
    "example": "This is the marshal."
  },
  {
    "word": "masculine",
    "phonetic": "/‘ma:skjulin/",
    "root": "masculine (男性的 强壮的)",
    "meaning": "男性的；强壮的",
    "example": "This is very masculine."
  },
  {
    "word": "massive",
    "phonetic": "/'mæsiv/",
    "root": "mass(众多 大量 （复）群众) + -ive(有...性质的)",
    "meaning": "粗大的；大而重的",
    "example": "It is very massive."
  },
  {
    "word": "masterpiece",
    "phonetic": "/‘ma:stəpi:s/",
    "root": "masterpiece (杰作 名著)",
    "meaning": "杰作，名著",
    "example": "Look at the masterpiece."
  },
  {
    "word": "meadow",
    "phonetic": "/'medou/",
    "root": "meadow (草地 牧草地)",
    "meaning": "草地，牧草地",
    "example": "I like the meadow."
  },
  {
    "word": "mechanism",
    "phonetic": "/‘mekənizəm/",
    "root": "mechanism (机械装置 机制)",
    "meaning": "机械装置；机制",
    "example": "I can see the mechanism."
  },
  {
    "word": "medal",
    "phonetic": "/‘medl/",
    "root": "词根 med(中间)",
    "meaning": "奖章，勋章，纪念章",
    "example": "I like the medal."
  },
  {
    "word": "media",
    "phonetic": "/‘mi:diə/",
    "root": "词根 med(中间)",
    "meaning": "媒体",
    "example": "Look at the media."
  },
  {
    "word": "mediate",
    "phonetic": "/'midieit/",
    "root": "词根 med(中间)",
    "meaning": "居间的，间接的 vt.斡旋，调停 medieval/medi'i:və l/a. 中古的，中世纪的",
    "example": "This is very mediate."
  },
  {
    "word": "mediterranean",
    "phonetic": "/medito'reinjon/",
    "root": "词根 med(中间)",
    "meaning": "地中海 a.地中海的 melody/ ‘melodi/n.旋律，曲调；歌曲",
    "example": "I like the mediterranean."
  },
  {
    "word": "membership",
    "phonetic": "/'memboʃ ip/",
    "root": "member(成员) + -ship(身份/关系/状态)",
    "meaning": "成员资格；会员人数 menace/  'menɔ s/vt.&vi.&n.(进行)威胁",
    "example": "This is the membership."
  },
  {
    "word": "merge",
    "phonetic": "/mə :ds/",
    "root": "merge (使合并 使并为一体)",
    "meaning": "使合并，使并为一体",
    "example": "I merge it."
  },
  {
    "word": "mess",
    "phonetic": "/mes/",
    "root": "mess (弄脏 弄乱 搞糟)",
    "meaning": "弄脏，弄乱，搞糟",
    "example": "Look at the mess."
  },
  {
    "word": "messenger",
    "phonetic": "/mesind5ə/",
    "root": "messenger (送信者 信使)",
    "meaning": "送信者，信使",
    "example": "I like the messenger."
  },
  {
    "word": "metallic",
    "phonetic": "/mi'tælik/",
    "root": "metallic (金属的 n.金属粒子)",
    "meaning": "金属的 n.金属粒子",
    "example": "It is metallic."
  },
  {
    "word": "metropolitan",
    "phonetic": "/metra'politən/",
    "root": "词根 metr(测量)",
    "meaning": "主要都市的 n.大主教",
    "example": "It is very metropolitan."
  },
  {
    "word": "midst",
    "phonetic": "/‘midst/",
    "root": "midst (中部 中间 当中)",
    "meaning": "中部，中间，当中",
    "example": "I can see the midst."
  },
  {
    "word": "migrate",
    "phonetic": "/mai'greit/",
    "root": "词根 migr(迁移)",
    "meaning": "迁移，移居",
    "example": "Please migrate it."
  },
  {
    "word": "militant",
    "phonetic": "/'militənt/",
    "root": "militant (好战的)",
    "meaning": "好战的",
    "example": "It is very militant."
  },
  {
    "word": "mingle",
    "phonetic": "/‘miŋgl/",
    "root": "词根 min(小)",
    "meaning": "使混合vi.混合起来",
    "example": "You can mingle it."
  },
  {
    "word": "miniature",
    "phonetic": "/‘minjɔtʃə/",
    "root": "词根 min(小)",
    "meaning": "缩影 a.缩小的",
    "example": "This is the miniature."
  },
  {
    "word": "minimal",
    "phonetic": "/‘miniml/",
    "root": "词根 min(小)",
    "meaning": "最小的，极微的，最小限度的 minimize / 'minimaiz/vt.使减到最小",
    "example": "This is very minimal."
  },
  {
    "word": "misery",
    "phonetic": "/‘mizəri/",
    "root": "misery (痛苦 悲惨 不幸)",
    "meaning": "痛苦，悲惨，不幸",
    "example": "I can see the misery."
  },
  {
    "word": "misfortune",
    "phonetic": "/mis’fo:tʃən/",
    "root": "mis-(错误) + fortune(财产运气)",
    "meaning": "不幸，灾祸，灾难",
    "example": "This is the misfortune."
  },
  {
    "word": "missionary",
    "phonetic": "/‘miʃənəri/",
    "root": "mission(使命 任务 使团) + -ary(...的/场所)",
    "meaning": "传教士",
    "example": "Look at the missionary."
  },
  {
    "word": "mobilize",
    "phonetic": "/'moubilaiz/",
    "root": "词根 mob(移动)",
    "meaning": "动员 vi.动员起来",
    "example": "We mobilize it."
  },
  {
    "word": "mock",
    "phonetic": "/mok/",
    "root": "mock (嘲弄 vt.嘲弄 挖苦)",
    "meaning": "嘲弄 vt.嘲弄，挖苦",
    "example": "This is the mock."
  },
  {
    "word": "momentum",
    "phonetic": "/mou'mentəm/",
    "root": "momentum (动力 要素)",
    "meaning": "动力，要素",
    "example": "Look at the momentum."
  },
  {
    "word": "monopoly",
    "phonetic": "/mə'nopə li/",
    "root": "monopoly (垄断 独占 专利)",
    "meaning": "垄断，独占，专利",
    "example": "I like the monopoly."
  },
  {
    "word": "monster",
    "phonetic": "/‘monstɔ/",
    "root": "monster (怪物 畸形的动植物)",
    "meaning": "怪物；畸形的动植物",
    "example": "This is the monster."
  },
  {
    "word": "morality",
    "phonetic": "/mə'ræliti/",
    "root": "moral(道德的 n.寓意 道德启) + -ity(名词（性质/状态）)",
    "meaning": "道德，美德，品行",
    "example": "I like the morality."
  },
  {
    "word": "mortal",
    "phonetic": "/‘mɔ :tl/",
    "root": "词根 mort(死)",
    "meaning": "终有一死的；致死的",
    "example": "It is mortal."
  },
  {
    "word": "mortgage",
    "phonetic": "/‘mɔ :gid3/",
    "root": "词根 mort(死)",
    "meaning": "抵押 vt.抵押",
    "example": "Look at the mortgage."
  },
  {
    "word": "motel",
    "phonetic": "/məu'tel/",
    "root": "词根 mot(移动)",
    "meaning": "汽车游客旅馆",
    "example": "I can see the motel."
  },
  {
    "word": "mourn",
    "phonetic": "/mɔ :n/",
    "root": "mourn (哀痛 哀悼)",
    "meaning": "哀痛，哀悼",
    "example": "Please mourn it."
  },
  {
    "word": "muddy",
    "phonetic": "/'mAdi/",
    "root": "muddy (多泥的 泥泞的)",
    "meaning": "多泥的，泥泞的",
    "example": "This is very muddy."
  },
  {
    "word": "multitude",
    "phonetic": "/'mAltitju:d/",
    "root": "multitude (大批 大群 大量)",
    "meaning": "大批，大群；大量",
    "example": "I like the multitude."
  },
  {
    "word": "municipal",
    "phonetic": "/mju:'nisipə l/",
    "root": "municipal (市的 市立的)",
    "meaning": "市的，市立的",
    "example": "It looks municipal."
  },
  {
    "word": "murmur",
    "phonetic": "/‘mɔ :mə/",
    "root": "murmur (低语 低声而言 n.低语)",
    "meaning": "低语，低声而言 n.低语",
    "example": "I murmur it."
  },
  {
    "word": "muscular",
    "phonetic": "/'mAskjulə/",
    "root": "muscular (肌肉发达的 强健的)",
    "meaning": "肌肉发达的，强健的",
    "example": "It is very muscular."
  },
  {
    "word": "mutter",
    "phonetic": "/'mAtə/",
    "root": "mutter (轻声低语 抱怨)",
    "meaning": "轻声低语；抱怨",
    "example": "We mutter it."
  },
  {
    "word": "myth",
    "phonetic": "/miθ/",
    "root": "myth (窗体底端)",
    "meaning": "窗体底端",
    "example": "Look at the myth."
  },
  {
    "word": "naive",
    "phonetic": "/na:'i:v/",
    "root": "naive (天真的 纯真的 朴素的)",
    "meaning": "天真的，纯真的，朴素的",
    "example": "This is very naive."
  },
  {
    "word": "narrative",
    "phonetic": "/'nærotiv/",
    "root": "narrative (叙述 故事 a. 叙述的)",
    "meaning": "叙述，故事 a. 叙述的，叙事的 nasty/ ‘na:sti/a.龌龊的；淫猥的",
    "example": "This is the narrative."
  },
  {
    "word": "necessitate",
    "phonetic": "/ni'sesiteit/",
    "root": "necessitate (迫使 使成为必需 需要)",
    "meaning": "迫使，使成为必需，需要",
    "example": "You can necessitate it."
  },
  {
    "word": "negligible",
    "phonetic": "/'neglid3obl/",
    "root": "negligible (微不足道的)",
    "meaning": "微不足道的",
    "example": "It is very negligible."
  },
  {
    "word": "negotiate",
    "phonetic": "/ni'gouʃieit/",
    "root": "negotiate (谈判 交涉 议定)",
    "meaning": "谈判，交涉，议定",
    "example": "You can negotiate it."
  },
  {
    "word": "nickel",
    "phonetic": "/'nikl/",
    "root": "nickel (镍 镍币)",
    "meaning": "镍；镍币",
    "example": "This is the nickel."
  },
  {
    "word": "nightmare",
    "phonetic": "/'naitmeə/",
    "root": "nightmare (恶梦 经常的恐惧)",
    "meaning": "恶梦；经常的恐惧",
    "example": "I like the nightmare."
  },
  {
    "word": "nominal",
    "phonetic": "/‘nɔminl/",
    "root": "词根 nomin(名字)",
    "meaning": "名义上的，名字的 n. 名词性词 nominate/‘nɔmineit/vt.提名，推荐；任命",
    "example": "It is very nominal."
  },
  {
    "word": "nonetheless",
    "phonetic": "/‘nAnðɔ'les/",
    "root": "nonetheless (尽管如此 然而 norm)",
    "meaning": "尽管如此，然而 norm/nɔ :m/n.标准，规范；平均数",
    "example": "They worked nonetheless."
  },
  {
    "word": "notable",
    "phonetic": "/‘noutɔbl/",
    "root": "not(不) + -able(可...的)",
    "meaning": "值得注意的；著名的",
    "example": "I can see the notable."
  },
  {
    "word": "notation",
    "phonetic": "/nou'teiʃən/",
    "root": "not(不) + -ation(名词后缀（行为/状态）)",
    "meaning": "记号法，表示法，注释",
    "example": "This is the notation."
  },
  {
    "word": "notify",
    "phonetic": "/‘nəutifai/",
    "root": "not(不) + -ify(使...化)",
    "meaning": "通知，告知；报告",
    "example": "We notify it."
  },
  {
    "word": "notion",
    "phonetic": "/'nouʃən/",
    "root": "notion (概念 意念 看法)",
    "meaning": "概念，意念；看法",
    "example": "I can see the notion."
  },
  {
    "word": "notorious",
    "phonetic": "/nou'tɔ :rios/",
    "root": "notorious (臭名昭著的)",
    "meaning": "臭名昭著的",
    "example": "It looks notorious."
  },
  {
    "word": "notwithstanding",
    "phonetic": "/notwiθ'stæendiŋ/",
    "root": "notwithstanding (尽管 虽然)",
    "meaning": "尽管，虽然",
    "example": "The book is notwithstanding the table."
  },
  {
    "word": "nourish",
    "phonetic": "/'nAriʃ/",
    "root": "nourish (提供养分 养育)",
    "meaning": "提供养分，养育",
    "example": "I nourish it."
  },
  {
    "word": "novelty",
    "phonetic": "/‘nɔvə lti/",
    "root": "词根 nov(新)",
    "meaning": "新颖；新奇的事物",
    "example": "I can see the novelty."
  },
  {
    "word": "numerical",
    "phonetic": "/nju'merikə l/",
    "root": "词根 numer(数)",
    "meaning": "数字的，数值的",
    "example": "It is very numerical."
  },
  {
    "word": "nutrition",
    "phonetic": "/nju:'triʃən/",
    "root": "nutrition (营养 营养学)",
    "meaning": "营养，营养学",
    "example": "Look at the nutrition."
  },
  {
    "word": "oath",
    "phonetic": "/ɔuθ/",
    "root": "oath (誓言 誓约 宣誓)",
    "meaning": "誓言，誓约，宣誓",
    "example": "This is the oath."
  },
  {
    "word": "obedient",
    "phonetic": "/ə'bi:djont/",
    "root": "obedient (服从的 顺从的)",
    "meaning": "服从的，顺从的",
    "example": "Look at the obedient."
  },
  {
    "word": "obligation",
    "phonetic": "/ɔbli'geifən/",
    "root": "obligation (义务 职责 责任)",
    "meaning": "义务，职责，责任",
    "example": "This is the obligation."
  },
  {
    "word": "obscene",
    "phonetic": "/ɔb'si:n/",
    "root": "obscene (淫秽的 猥亵的)",
    "meaning": "淫秽的，猥亵的",
    "example": "This is very obscene."
  },
  {
    "word": "obscure",
    "phonetic": "/əb'skjuə/",
    "root": "obscure (阴暗的 蒙昧的)",
    "meaning": "阴暗的；蒙昧的",
    "example": "This is very obscure."
  },
  {
    "word": "odor",
    "phonetic": "/'oudɔ/",
    "root": "odor (气味 名声 味)",
    "meaning": "气味，名声，味",
    "example": "Look at the odor."
  },
  {
    "word": "offence",
    "phonetic": "/ə’fens/",
    "root": "off(离开 脱离 （走）开) + -ence(名词（性质/状态）)",
    "meaning": "犯罪，犯规；冒犯",
    "example": "This is the offence."
  },
  {
    "word": "offensive",
    "phonetic": "/ə'fensiv/",
    "root": "offensive (冒犯的 进攻的)",
    "meaning": "冒犯的；进攻的",
    "example": "This is very offensive."
  },
  {
    "word": "offset",
    "phonetic": "/'ɔ :fset/",
    "root": "offset (分支 抵销 vt.抵销)",
    "meaning": "分支，抵销 vt.抵销",
    "example": "I like the offset."
  },
  {
    "word": "offspring",
    "phonetic": "/‘ɔ (:)fsprig/",
    "root": "offspring (儿女 子孙 后代)",
    "meaning": "儿女，子孙，后代",
    "example": "Look at the offspring."
  },
  {
    "word": "opaque",
    "phonetic": "/əu' peik/",
    "root": "opaque (不透明的 不传导的)",
    "meaning": "不透明的；不传导的",
    "example": "This is very opaque."
  },
  {
    "word": "oppress",
    "phonetic": "/ə'pres/",
    "root": "oppress (压迫 压制 压抑)",
    "meaning": "压迫，压制；压抑",
    "example": "You can oppress it."
  },
  {
    "word": "optimism",
    "phonetic": "/‘ɔptimizm/",
    "root": "optimism (乐观 乐观主义)",
    "meaning": "乐观，乐观主义",
    "example": "Look at the optimism."
  },
  {
    "word": "optimum",
    "phonetic": "/‘optimiɔm/",
    "root": "optimum (最适条件 最适度)",
    "meaning": "最适条件，最适度",
    "example": "I like the optimum."
  },
  {
    "word": "option",
    "phonetic": "/‘ɔpfən/",
    "root": "option (选择 取舍)",
    "meaning": "选择，取舍",
    "example": "I can see the option."
  },
  {
    "word": "orient",
    "phonetic": "/'ɔ :riont/",
    "root": "orient (东方 亚洲 远东)",
    "meaning": "东方；亚洲，远东",
    "example": "I can see the orient."
  },
  {
    "word": "oriental",
    "phonetic": "/ɔri'entl/",
    "root": "orient(东方 亚洲 远东) + -al(...的)",
    "meaning": "东方的；东方国家的",
    "example": "It is very oriental."
  },
  {
    "word": "orientation",
    "phonetic": "/ɔ :rien'teiʃən/",
    "root": "orient(东方 亚洲 远东) + -ation(名词后缀（行为/状态）)",
    "meaning": "向东；定位；方向",
    "example": "Look at the orientation."
  },
  {
    "word": "originate",
    "phonetic": "/ə'ridsineit/",
    "root": "originate (发源 vt.首创)",
    "meaning": "发源 vt.首创",
    "example": "I originate it."
  },
  {
    "word": "ornament",
    "phonetic": "/'ɔ :nəmɔnt,ɔ :nəment/",
    "root": "ornament (装饰物 vt.窗体底端 )",
    "meaning": "装饰物 vt.窗体底端 装修",
    "example": "Look at the ornament."
  },
  {
    "word": "orthodox",
    "phonetic": "/'ɔ :θodɔks/",
    "root": "orthodox (正统的 传统的 惯常的)",
    "meaning": "正统的，传统的，惯常的",
    "example": "This is very orthodox."
  },
  {
    "word": "outbreak",
    "phonetic": "/'autbreik/",
    "root": "out-(向外/超过) + break((课间)休息 中断)",
    "meaning": "(战争、愤怒等)爆发",
    "example": "I can see the outbreak."
  },
  {
    "word": "oval",
    "phonetic": "/‘ɔuvə l/",
    "root": "oval (卵形的 n.卵形)",
    "meaning": "卵形的 n.卵形",
    "example": "This is the oval."
  },
  {
    "word": "overflow",
    "phonetic": "/ɔuvə’flou/",
    "root": "over-(过度/在上) + flow(流动)",
    "meaning": "从 … 中溢出",
    "example": "You can overflow it."
  },
  {
    "word": "overhear",
    "phonetic": "/ɔuvə'hiə/",
    "root": "over-(过度/在上) + hear(听见 听说)",
    "meaning": "偶然听到；偷听",
    "example": "You can overhear it."
  },
  {
    "word": "overlap",
    "phonetic": "/əuvə'læp/",
    "root": "over-(过度/在上) + lap((竞赛场的)一圈)",
    "meaning": "与 …交搭 vi.重迭",
    "example": "Please overlap it."
  },
  {
    "word": "overt",
    "phonetic": "/'ouvə :t/",
    "root": "overt (明显的 公然的)",
    "meaning": "明显的，公然的",
    "example": "It is very overt."
  },
  {
    "word": "overthrow",
    "phonetic": "/,ouvə'θ rəu/",
    "root": "over-(过度/在上) + throw(投 掷)",
    "meaning": "推翻 n.推翻，瓦解",
    "example": "You can overthrow it."
  },
  {
    "word": "overwhelm",
    "phonetic": "/ɔuvə'hwelm/",
    "root": "overwhelm (压倒 使不知所措)",
    "meaning": "压倒，使不知所措",
    "example": "We overwhelm it."
  },
  {
    "word": "oxide",
    "phonetic": "/'ɔksaid/",
    "root": "oxide (氧化物)",
    "meaning": "氧化物",
    "example": "I can see the oxide."
  },
  {
    "word": "pamphlet",
    "phonetic": "/'pæmflit/",
    "root": "pamphlet (小册子)",
    "meaning": "小册子",
    "example": "I like the pamphlet."
  },
  {
    "word": "panic",
    "phonetic": "/'pænik/",
    "root": "pan(平底锅) + -ic(...的)",
    "meaning": "恐慌，惊慌",
    "example": "It is panic."
  },
  {
    "word": "paradise",
    "phonetic": "/'pærədais/",
    "root": "paradise (伊甸乐园 天堂)",
    "meaning": "伊甸乐园；天堂",
    "example": "I like the paradise."
  },
  {
    "word": "paradox",
    "phonetic": "/'pærədoks/",
    "root": "paradox (似非而是的论点 自相矛盾)",
    "meaning": "似非而是的论点，自相矛盾的话",
    "example": "I can see the paradox."
  },
  {
    "word": "paralyze",
    "phonetic": "/‘perə laiz/",
    "root": "paralyze (使瘫痪 使麻痹)",
    "meaning": "使瘫痪，使麻痹",
    "example": "I paralyze it."
  },
  {
    "word": "parameter",
    "phonetic": "/pə'ræmitə/",
    "root": "parameter (参(变)数 参量)",
    "meaning": "参(变)数；参量",
    "example": "I can see the parameter."
  },
  {
    "word": "participant",
    "phonetic": "/pa:'tisipənt/",
    "root": "词根 part(部分)",
    "meaning": "参加者 a.有份的",
    "example": "I like the participant."
  },
  {
    "word": "partition",
    "phonetic": "/pa:'tiʃen/",
    "root": "part(部分) + -ition(名词后缀（行为/状态）)",
    "meaning": "分开，分割；融墙",
    "example": "This is the partition."
  },
  {
    "word": "pastime",
    "phonetic": "/‘pa:staim/",
    "root": "pastime (消遣 娱乐)",
    "meaning": "消遣，娱乐",
    "example": "I like the pastime."
  },
  {
    "word": "pasture",
    "phonetic": "/'pa:stʃə/",
    "root": "past((超)过 经过) + -ure(名词)",
    "meaning": "牧场；牲畜饲养",
    "example": "This is the pasture."
  },
  {
    "word": "patent",
    "phonetic": "/‘peitont/",
    "root": "pat(&vt.&n.轻拍) + -ent(...的/人/物)",
    "meaning": "专利的 n.专利",
    "example": "Look at the patent."
  },
  {
    "word": "pathetic",
    "phonetic": "/pə'θ etik/",
    "root": "词根 path(感情/病)",
    "meaning": "哀婉动人的；可怜的",
    "example": "It looks pathetic."
  },
  {
    "word": "patriotic",
    "phonetic": "/pætri'ɔtik/",
    "root": "patriotic (爱国的)",
    "meaning": "爱国的",
    "example": "This is very patriotic."
  },
  {
    "word": "patrol",
    "phonetic": "/pə'trəul/",
    "root": "patrol (巡逻 n.巡逻 巡查)",
    "meaning": "巡逻 n.巡逻，巡查",
    "example": "Look at the patrol."
  },
  {
    "word": "pave",
    "phonetic": "/peiv/",
    "root": "pave (铺 筑(路等))",
    "meaning": "铺，筑(路等)",
    "example": "I pave it."
  },
  {
    "word": "pearl",
    "phonetic": "/pə :l/",
    "root": "pearl (珍珠 珍珠母)",
    "meaning": "珍珠；珍珠母",
    "example": "This is the pearl."
  },
  {
    "word": "pedal",
    "phonetic": "/'pedl/",
    "root": "词根 ped(脚)",
    "meaning": "踏脚，踏板，脚蹬",
    "example": "This is the pedal."
  },
  {
    "word": "pedestrian",
    "phonetic": "/pi'destriən/",
    "root": "词根 ped(脚)",
    "meaning": "行人，窗体底端",
    "example": "I like the pedestrian."
  },
  {
    "word": "peel",
    "phonetic": "/pi:l/",
    "root": "peel (剥(皮) 削(皮))",
    "meaning": "剥(皮),削(皮)",
    "example": "I peel it."
  },
  {
    "word": "peer",
    "phonetic": "/piə/",
    "root": "peer (凝视 隐约出现)",
    "meaning": "凝视；隐约出现",
    "example": "You can peer it."
  },
  {
    "word": "penalty",
    "phonetic": "/‘penlti/",
    "root": "penalty (处罚 刑罚 罚款)",
    "meaning": "处罚，刑罚；罚款",
    "example": "I can see the penalty."
  },
  {
    "word": "pendulum",
    "phonetic": "/'pendjuləm/",
    "root": "词根 pend(悬挂/称)",
    "meaning": "(钟等的)摆",
    "example": "This is the pendulum."
  },
  {
    "word": "pension",
    "phonetic": "/'penfən/",
    "root": "pen(钢笔) + -sion(名词后缀（行为/状态）)",
    "meaning": "抚恤金，年金",
    "example": "This is the pension."
  },
  {
    "word": "perception",
    "phonetic": "/pə'sepʃən/",
    "root": "perception (感觉 概念 理解力)",
    "meaning": "感觉；概念；理解力",
    "example": "I can see the perception."
  },
  {
    "word": "perfection",
    "phonetic": "/pə'fekʃən/",
    "root": "perfection (尽善尽美 无比精确)",
    "meaning": "尽善尽美；无比精确",
    "example": "I like the perfection."
  },
  {
    "word": "perfume",
    "phonetic": "/‘po:fju:m,pə :’fju:m/",
    "root": "perfume (香味 芳香 香料 per)",
    "meaning": "香味，芳香；香料 periodic/ 'piəri'ɔdik/n.周期的； 一定时期的",
    "example": "Look at the perfume."
  },
  {
    "word": "periodical",
    "phonetic": "/piəri'ɔdikə l/",
    "root": "period(时期时代) + -ical(...的)",
    "meaning": "期刊，杂志",
    "example": "This is the periodical."
  },
  {
    "word": "perish",
    "phonetic": "/‘perif/",
    "root": "per(每每一) + -ish(有点...的)",
    "meaning": "死亡，夭折；枯萎",
    "example": "We perish it."
  },
  {
    "word": "permeate",
    "phonetic": "/'pə :miet/",
    "root": "permeate (弥漫 渗透 充满 vi.)",
    "meaning": "弥漫，渗透，充满 vi.透入 permissible /pə'misobl/a.可允许的",
    "example": "We permeate it."
  },
  {
    "word": "perpetual",
    "phonetic": "/pə'petʃuə l/",
    "root": "perpetual (永久的 四季开花的)",
    "meaning": "永久的；四季开花的",
    "example": "It looks perpetual."
  },
  {
    "word": "perplex",
    "phonetic": "/pə'pleks/",
    "root": "perplex (迷惑 困惑 难住)",
    "meaning": "迷惑，困惑，难住",
    "example": "I perplex it."
  },
  {
    "word": "persistent",
    "phonetic": "/pə (:)'sistənt/",
    "root": "persist(坚持 固执 持续) + -ent(...的/人/物)",
    "meaning": "固执的，坚持的，持续的 pest/pest/n.害虫；害人虫",
    "example": "It is persistent."
  },
  {
    "word": "petition",
    "phonetic": "/pi'tiʃən/",
    "root": "pet(宠爱的动物) + -ition(名词后缀（行为/状态）)",
    "meaning": "请愿 vt.向 …请愿",
    "example": "This is the petition."
  },
  {
    "word": "petty",
    "phonetic": "/‘peti/",
    "root": "petty (细小的 器量小的)",
    "meaning": "细小的；器量小的",
    "example": "It is very petty."
  },
  {
    "word": "physiological",
    "phonetic": "/fizio'lodsikə l/",
    "root": "physiological (生理学的 生理学上的 p)",
    "meaning": "生理学的，生理学上的 plague /pleig/n.瘟疫，鼠疫；天灾",
    "example": "This is very physiological."
  },
  {
    "word": "plaster",
    "phonetic": "/'pla:stə/",
    "root": "plaster (灰泥 硬膏 熟石膏)",
    "meaning": "灰泥；硬膏；熟石膏",
    "example": "I like the plaster."
  },
  {
    "word": "plateau",
    "phonetic": "/‘plætəu/",
    "root": "plateau (高原 平稳时期)",
    "meaning": "高原；平稳时期",
    "example": "This is the plateau."
  },
  {
    "word": "plausible",
    "phonetic": "/‘plɔ :zəbl/",
    "root": "plausible (似乎真实的 似乎合理的)",
    "meaning": "似乎真实的，似乎合理的",
    "example": "This is very plausible."
  },
  {
    "word": "plea",
    "phonetic": "/pli:/",
    "root": "plea (请愿 请求 恳求)",
    "meaning": "请愿，请求，恳求",
    "example": "Look at the plea."
  },
  {
    "word": "plead",
    "phonetic": "/pli:d/",
    "root": "plead (为 …辩护 vi.抗辩)",
    "meaning": "为 …辩护 vi.抗辩",
    "example": "I plead it."
  },
  {
    "word": "pledge",
    "phonetic": "/pleds/",
    "root": "pledge (誓言 vt.使发誓)",
    "meaning": "誓言 vt.使发誓",
    "example": "I can see the pledge."
  },
  {
    "word": "poke",
    "phonetic": "/pəuk/",
    "root": "poke (戳 刺 伸(头等))",
    "meaning": "戳，刺；伸(头等)",
    "example": "We poke it."
  },
  {
    "word": "polar",
    "phonetic": "/‘poulə/",
    "root": "polar (南(北)极的 极性的)",
    "meaning": "南(北)极的；极性的",
    "example": "It looks polar."
  },
  {
    "word": "poll",
    "phonetic": "/pəul/",
    "root": "poll (投票 vi.投票)",
    "meaning": "投票 vi.投票",
    "example": "I like the poll."
  },
  {
    "word": "ponder",
    "phonetic": "/‘pondə/",
    "root": "pond(池塘) + -er(人/物/工具)",
    "meaning": "考虑 vi.沉思",
    "example": "You can ponder it."
  },
  {
    "word": "pope",
    "phonetic": "/pəup/",
    "root": "pope ((窗体底端)",
    "meaning": "(窗体底端",
    "example": "Look at the pope."
  },
  {
    "word": "porch",
    "phonetic": "/pɔ :tʃ/",
    "root": "porch (门廊 入口处)",
    "meaning": "门廊，入口处",
    "example": "Look at the porch."
  },
  {
    "word": "pore",
    "phonetic": "/pɔ :/",
    "root": "pore (毛孔 气孔 细孔)",
    "meaning": "毛孔，气孔，细孔",
    "example": "This is the pore."
  },
  {
    "word": "portray",
    "phonetic": "/pɔ :'trei/",
    "root": "词根 port(搬运)",
    "meaning": "描绘，描写，描写… 的肖像， pose /pəuz/vi.假装，摆姿势 n.姿势",
    "example": "We portray it."
  },
  {
    "word": "poster",
    "phonetic": "/‘poustə/",
    "root": "post(邮政 邮寄 邮件) + -er(人/物/工具)",
    "meaning": "海报，招贴，脚夫",
    "example": "I can see the poster."
  },
  {
    "word": "postulate",
    "phonetic": "/‘pɔstjuleit/",
    "root": "词根 pos(放)",
    "meaning": "要求，假定，假设",
    "example": "Please postulate it."
  },
  {
    "word": "practicable",
    "phonetic": "/‘præktikobl/",
    "root": "practicable (能实行的 适用的)",
    "meaning": "能实行的；适用的",
    "example": "It is very practicable."
  },
  {
    "word": "prayer",
    "phonetic": "/‘prsə/",
    "root": "pray(祈祷祈求) + -er(人/物/工具)",
    "meaning": "祈祷，祈求",
    "example": "I like the prayer."
  },
  {
    "word": "preach",
    "phonetic": "/pri:tʃ/",
    "root": "preach (说教 布道 鼓吹)",
    "meaning": "说教，布道；鼓吹",
    "example": "Please preach it."
  },
  {
    "word": "precede",
    "phonetic": "/pri(:)'si:d/",
    "root": "precede (先于… vi.领先)",
    "meaning": "先于… vi.领先",
    "example": "You can precede it."
  },
  {
    "word": "precipitate",
    "phonetic": "/pri'sipiteit/",
    "root": "precipitate (突如其来的 vt.使突然)",
    "meaning": "突如其来的 vt.使突然发生 n.沉 淀物",
    "example": "It is very precipitate."
  },
  {
    "word": "preclude",
    "phonetic": "/pri'klu:d/",
    "root": "preclude (预先排除 预防 阻止 妨)",
    "meaning": "预先排除，预防，阻止，妨碍 predecessor/ ‘pri:disesə/n.前辈，前任者",
    "example": "You can preclude it."
  },
  {
    "word": "predominant",
    "phonetic": "/pri'dominənt/",
    "root": "pre-(前/预先) + dominant(统治的 n.主因)",
    "meaning": "占优势的；主要的",
    "example": "It is predominant."
  },
  {
    "word": "pregnant",
    "phonetic": "/'pregnont/",
    "root": "pregnant (怀孕的 意义深长的)",
    "meaning": "怀孕的；意义深长的",
    "example": "This is very pregnant."
  },
  {
    "word": "premature",
    "phonetic": "/pri:mə'tjuə/",
    "root": "pre-(前/预先) + mature(成熟的)",
    "meaning": "早熟/过早的 n.早产儿",
    "example": "It is premature."
  },
  {
    "word": "premise",
    "phonetic": "/'premis,pri'maiz/",
    "root": "premise (前提 假设 房产)",
    "meaning": "前提，假设，房产",
    "example": "I can see the premise."
  },
  {
    "word": "premium",
    "phonetic": "/‘pri:mjəm/",
    "root": "premium (额外费用 奖金 奖赏 保)",
    "meaning": "额外费用，奖金，奖赏，保险费",
    "example": "I like the premium."
  },
  {
    "word": "prescription",
    "phonetic": "/pris'kripʃən/",
    "root": "prescription (药方 处方的药)",
    "meaning": "药方，处方的药",
    "example": "This is the prescription."
  },
  {
    "word": "presentation",
    "phonetic": "/prezen'teiʃən/",
    "root": "present(/gift / gift) + -ation(名词后缀（行为/状态）)",
    "meaning": "介绍；赠送；呈现",
    "example": "This is the presentation."
  },
  {
    "word": "preside",
    "phonetic": "/pri'zaid/",
    "root": "pre-(前/预先) + side(边 面)",
    "meaning": "主持；主奏",
    "example": "You can preside it."
  },
  {
    "word": "prestige",
    "phonetic": "/pres'ti:3/",
    "root": "prestige (威望 威信 声望)",
    "meaning": "威望，威信，声望",
    "example": "I like the prestige."
  },
  {
    "word": "presumably",
    "phonetic": "/pri'zju:mobli/",
    "root": "presumably (推测起来 大概)",
    "meaning": "推测起来，大概",
    "example": "They worked presumably."
  },
  {
    "word": "presume",
    "phonetic": "/pri'zju:m/",
    "root": "presume (假定 假设 揣测)",
    "meaning": "假定，假设，揣测",
    "example": "We presume it."
  },
  {
    "word": "pretext",
    "phonetic": "/'pri:tekst/",
    "root": "pre-(前/预先) + text(文本课文)",
    "meaning": "借口，托辞",
    "example": "Look at the pretext."
  },
  {
    "word": "prevalent",
    "phonetic": "/'prevə lənt/",
    "root": "prevalent (流行的 盛行的)",
    "meaning": "流行的；盛行的",
    "example": "This is very prevalent."
  },
  {
    "word": "prey",
    "phonetic": "/prei/",
    "root": "prey (猎物 vi.捕获)",
    "meaning": "猎物 vi.捕获",
    "example": "You can prey it."
  },
  {
    "word": "priest",
    "phonetic": "/pri:st/",
    "root": "priest (教士 牧师 神父)",
    "meaning": "教士，牧师，神父",
    "example": "I like the priest."
  },
  {
    "word": "priority",
    "phonetic": "/prai’ɔriti/",
    "root": "prior(在先的 优先的) + -ity(名词（性质/状态）)",
    "meaning": "先，前；优先，重点",
    "example": "Look at the priority."
  },
  {
    "word": "privacy",
    "phonetic": "/‘praivəsi/",
    "root": "privacy (隐私 隐居 秘密)",
    "meaning": "隐私，隐居，秘密",
    "example": "Look at the privacy."
  },
  {
    "word": "probe",
    "phonetic": "/prəub/",
    "root": "probe (探针 vt.用探针探查)",
    "meaning": "探针 vt.用探针探查",
    "example": "Look at the probe."
  },
  {
    "word": "proceeding",
    "phonetic": "/prɔ'si:din/",
    "root": "proceeding (程序 行动 事项)",
    "meaning": "程序，行动，事项",
    "example": "Look at the proceeding."
  },
  {
    "word": "proclaim",
    "phonetic": "/prə'kleim/",
    "root": "proclaim (宣告 宣布 表明)",
    "meaning": "宣告，宣布；表明",
    "example": "Please proclaim it."
  },
  {
    "word": "productive",
    "phonetic": "/prə'dAktiv/",
    "root": "product(产品制品) + -ive(有...性质的)",
    "meaning": "生产的；出产… 的",
    "example": "This is very productive."
  },
  {
    "word": "productivity",
    "phonetic": "/prədAk'tiviti/",
    "root": "productivity (生产率 多产)",
    "meaning": "生产率；多产",
    "example": "This is the productivity."
  },
  {
    "word": "proficiency",
    "phonetic": "/prə'fiʃənsi/",
    "root": "proficiency (熟练 精通)",
    "meaning": "熟练，精通",
    "example": "I can see the proficiency."
  },
  {
    "word": "profile",
    "phonetic": "/‘prəufail/",
    "root": "profile (侧面 轮廓 人物素描 传)",
    "meaning": "侧面，轮廓，人物素描，传略",
    "example": "I can see the profile."
  },
  {
    "word": "profitable",
    "phonetic": "/'prɔfitobl/",
    "root": "profit(利润收益) + -able(可...的)",
    "meaning": "有利的；有益的",
    "example": "It looks profitable."
  },
  {
    "word": "profound",
    "phonetic": "/prə'faund/",
    "root": "profound (深刻的 渊博的)",
    "meaning": "深刻的；渊博的",
    "example": "This is very profound."
  },
  {
    "word": "prolong",
    "phonetic": "/prə'lop/",
    "root": "prolong (延长 拉长 拖延)",
    "meaning": "延长，拉长，拖延",
    "example": "We prolong it."
  },
  {
    "word": "promising",
    "phonetic": "/'prɔmisig/",
    "root": "promising (有希望的 有前途的)",
    "meaning": "有希望的；有前途的",
    "example": "It is very promising."
  },
  {
    "word": "prone",
    "phonetic": "/prəun/",
    "root": "prone (俯伏的 易于… 的)",
    "meaning": "俯伏的，易于… 的",
    "example": "It is very prone."
  },
  {
    "word": "propaganda",
    "phonetic": "/prɔpə'gændə/",
    "root": "propaganda (宣传 宣传机构)",
    "meaning": "宣传；宣传机构",
    "example": "I like the propaganda."
  },
  {
    "word": "propagate",
    "phonetic": "/'prɔpəgeit/",
    "root": "propagate (繁殖 传播 普及)",
    "meaning": "繁殖；传播，普及",
    "example": "We propagate it."
  },
  {
    "word": "propel",
    "phonetic": "/prə'pel/",
    "root": "propel (推进 推动)",
    "meaning": "推进，推动",
    "example": "You can propel it."
  },
  {
    "word": "prophet",
    "phonetic": "/‘prɔfit/",
    "root": "prophet (预言家 先知)",
    "meaning": "预言家，先知",
    "example": "Look at the prophet."
  },
  {
    "word": "proposition",
    "phonetic": "/propə'ziʃən/",
    "root": "proposition (命题 主题 提议)",
    "meaning": "命题，主题；提议",
    "example": "This is the proposition."
  },
  {
    "word": "prose",
    "phonetic": "/prəuz/",
    "root": "prose (散文)",
    "meaning": "散文",
    "example": "I like the prose."
  },
  {
    "word": "prospective",
    "phonetic": "/prəs' pektiv/",
    "root": "prospect(展望 前景 前程) + -ive(有...性质的)",
    "meaning": "有希望的，预期/将来的 prototype/ 'proutotaip/n.原型；典型，范例",
    "example": "It is very prospective."
  },
  {
    "word": "provocative",
    "phonetic": "/prə'vokɔtiv/",
    "root": "词根 prov(测试/证明)",
    "meaning": "挑衅的，刺激的，挑逗的",
    "example": "It is very provocative."
  },
  {
    "word": "provoke",
    "phonetic": "/prə'vouk/",
    "root": "词根 prov(测试/证明)",
    "meaning": "激怒，惹起，驱使",
    "example": "I provoke it."
  },
  {
    "word": "proximity",
    "phonetic": "/prak’simoti/",
    "root": "proximity (接近 亲近)",
    "meaning": "接近，亲近",
    "example": "I like the proximity."
  },
  {
    "word": "publicity",
    "phonetic": "/pAb'lisiti/",
    "root": "public(公共的公众的) + -ity(名词（性质/状态）)",
    "meaning": "公开，名声，宣传",
    "example": "I can see the publicity."
  },
  {
    "word": "purify",
    "phonetic": "/‘pjuərifai/",
    "root": "purify (提纯 精炼(金属))",
    "meaning": "提纯，精炼(金属)",
    "example": "Please purify it."
  },
  {
    "word": "purity",
    "phonetic": "/‘pjuəriti/",
    "root": "purity (纯净 纯洁 纯度)",
    "meaning": "纯净；纯洁；纯度",
    "example": "I can see the purity."
  },
  {
    "word": "pursuit",
    "phonetic": "/pə'sju:t/",
    "root": "pursuit (追赶 追求 事务)",
    "meaning": "追赶；追求；事务",
    "example": "This is the pursuit."
  },
  {
    "word": "qualification",
    "phonetic": "/kwɔ lifi'keifən/",
    "root": "qualification (资格 限制条件)",
    "meaning": "资格；限制条件",
    "example": "I like the qualification."
  },
  {
    "word": "qualitative",
    "phonetic": "/'kwɔ litativ/",
    "root": "qualitative (质的 定性的)",
    "meaning": "质的；定性的",
    "example": "It is qualitative."
  },
  {
    "word": "quantify",
    "phonetic": "/'kwɔntifai/",
    "root": "quantify (确定… 的数量)",
    "meaning": "确定… 的数量",
    "example": "We quantify it."
  },
  {
    "word": "quantitative",
    "phonetic": "/‘kwɔntitotiv/",
    "root": "quantitative (量的 定量的)",
    "meaning": "量的；定量的",
    "example": "It is quantitative."
  },
  {
    "word": "quart",
    "phonetic": "/‘kwɔ :t/",
    "root": "quart (夸脱(=2品脱))",
    "meaning": "夸脱(=2品脱)",
    "example": "I like the quart."
  },
  {
    "word": "quarterly",
    "phonetic": "/'kwɔ :tə li/",
    "root": "quarter(一刻钟 四分之一) + -ly(副词（...地）)",
    "meaning": "季度的 ad.季度地",
    "example": "This is very quarterly."
  },
  {
    "word": "quartz",
    "phonetic": "/kwɔ :ts/",
    "root": "quartz (石英)",
    "meaning": "石英",
    "example": "I like the quartz."
  },
  {
    "word": "queer",
    "phonetic": "/‘kwiə/",
    "root": "queer (奇怪的 古怪的)",
    "meaning": "奇怪的，古怪的",
    "example": "It looks queer."
  },
  {
    "word": "quench",
    "phonetic": "/kwentʃ/",
    "root": "quench (熄灭 扑灭 压制)",
    "meaning": "熄灭，扑灭；压制",
    "example": "You can quench it."
  },
  {
    "word": "quest",
    "phonetic": "/kwest/",
    "root": "quest (寻找 vi.追求)",
    "meaning": "寻找 vi.追求",
    "example": "You can quest it."
  },
  {
    "word": "questionnaire",
    "phonetic": "/kwestfə'nɛə/",
    "root": "词根 quest(询问)",
    "meaning": "调查表，征求意见表 quiver/  'kwivə/vi.(轻微地)颤动",
    "example": "I like the questionnaire."
  },
  {
    "word": "racket",
    "phonetic": "/'rækit/",
    "root": "racket (球拍)",
    "meaning": "球拍",
    "example": "This is the racket."
  },
  {
    "word": "radiant",
    "phonetic": "/‘reidjont/",
    "root": "radiant (绚丽的 容光焕发的)",
    "meaning": "绚丽的；容光焕发的",
    "example": "It is radiant."
  },
  {
    "word": "radiate",
    "phonetic": "/'reidicit/",
    "root": "radiate (发射光线 辐射)",
    "meaning": "发射光线；辐射",
    "example": "You can radiate it."
  },
  {
    "word": "radical",
    "phonetic": "/'rædikə l/",
    "root": "radical (基本的 激进的)",
    "meaning": "基本的；激进的",
    "example": "It looks radical."
  },
  {
    "word": "rage",
    "phonetic": "/reid3/",
    "root": "rage ((一阵)狂怒 盛怒)",
    "meaning": "(一阵)狂怒，盛怒",
    "example": "I can see the rage."
  },
  {
    "word": "raid",
    "phonetic": "/reid/",
    "root": "raid (袭击 突然搜查)",
    "meaning": "袭击；突然搜查",
    "example": "This is the raid."
  },
  {
    "word": "rally",
    "phonetic": "/'ræli/",
    "root": "rally (&vt.&vi.(重新))",
    "meaning": "&vt.&vi.(重新)集合",
    "example": "This is the rally."
  },
  {
    "word": "random",
    "phonetic": "/'rændɔm/",
    "root": "random (随机 a.随机的)",
    "meaning": "随机 a.随机的",
    "example": "It is random."
  },
  {
    "word": "rating",
    "phonetic": "/‘reitiŋ/",
    "root": "rating (等级 评定结果 收视(听)",
    "meaning": "等级，评定结果，收视(听)率",
    "example": "I can see the rating."
  },
  {
    "word": "readily",
    "phonetic": "/‘redili/",
    "root": "readily (乐意地 无困难地)",
    "meaning": "乐意地；无困难地",
    "example": "He did it readily."
  },
  {
    "word": "realistic",
    "phonetic": "/riə'listik/",
    "root": "realistic (现实的 现实主义的)",
    "meaning": "现实的；现实主义的",
    "example": "It looks realistic."
  },
  {
    "word": "reap",
    "phonetic": "/ri:p/",
    "root": "reap (&vi.收割 收获)",
    "meaning": "&vi.收割，收获",
    "example": "You can reap it."
  },
  {
    "word": "rebellion",
    "phonetic": "/ri'beljon/",
    "root": "rebellion (造反 叛乱 反抗)",
    "meaning": "造反；叛乱；反抗",
    "example": "This is the rebellion."
  },
  {
    "word": "recession",
    "phonetic": "/ri'sefʃən/",
    "root": "recession ((经济)衰退 不景气)",
    "meaning": "(经济)衰退，不景气",
    "example": "I like the recession."
  },
  {
    "word": "recipe",
    "phonetic": "/'resipi/",
    "root": "recipe (窗体底端)",
    "meaning": "窗体底端",
    "example": "This is the recipe."
  },
  {
    "word": "recipient",
    "phonetic": "/ri'sipiont/",
    "root": "recipient (接受者 接收者)",
    "meaning": "接受者，接收者",
    "example": "I can see the recipient."
  },
  {
    "word": "reciprocal",
    "phonetic": "/ri'siprəkə l/",
    "root": "reciprocal (相互的 互利的)",
    "meaning": "相互的；互利的",
    "example": "It looks reciprocal."
  },
  {
    "word": "recite",
    "phonetic": "/ri'sait/",
    "root": "re-(再/重新) + cite(引用 引证 举例)",
    "meaning": "&vi.背诵，朗诵",
    "example": "You can recite it."
  },
  {
    "word": "reckless",
    "phonetic": "/'reklis/",
    "root": "reckless (粗心大意的 鲁莽的)",
    "meaning": "粗心大意的；鲁莽的",
    "example": "It is very reckless."
  },
  {
    "word": "reckon",
    "phonetic": "/'rekən/",
    "root": "reckon (数 算帐 vt.认为)",
    "meaning": "数，算帐 vt.认为",
    "example": "You can reckon it."
  },
  {
    "word": "reclaim",
    "phonetic": "/ri'kleim/",
    "root": "re-(再/重新) + claim(声称 主张 索取)",
    "meaning": "开垦，开拓；回收",
    "example": "We reclaim it."
  },
  {
    "word": "reconcile",
    "phonetic": "/‘rekənsail/",
    "root": "reconcile (使和好 调停)",
    "meaning": "使和好；调停",
    "example": "You can reconcile it."
  },
  {
    "word": "recreation",
    "phonetic": "/rekri'eiʃən/",
    "root": "re-(再/重新) + creation(创造 创作物 发明)",
    "meaning": "消遣，娱乐活动",
    "example": "This is the recreation."
  },
  {
    "word": "recruit",
    "phonetic": "/ri'kru:t/",
    "root": "recruit (征募(新兵) 招收 n.)",
    "meaning": "征募(新兵),招收 n. 新兵，新成员 rectangular /rek'tæŋgjulə/a. 矩",
    "example": "You can recruit it."
  },
  {
    "word": "rectify",
    "phonetic": "/'rektifai/",
    "root": "词根 rect(直/正)",
    "meaning": "纠正；调整；精馏",
    "example": "I rectify it."
  },
  {
    "word": "recur",
    "phonetic": "/ri'kɔ :/",
    "root": "recur (复发 重现 再发生)",
    "meaning": "复发，重现，再发生",
    "example": "We recur it."
  },
  {
    "word": "recycle",
    "phonetic": "/'ri:'saikl/",
    "root": "re-(再/重新) + cycle(骑自行车)",
    "meaning": "使再循环，再利用，再制",
    "example": "Please recycle it."
  },
  {
    "word": "redundant",
    "phonetic": "/ri'dAndont/",
    "root": "redundant (多余的 过多的 冗长的 )",
    "meaning": "多余的，过多的，冗长的 refrain /ri'frein/vi.抑制，制止，忍住",
    "example": "This is very redundant."
  },
  {
    "word": "refreshment",
    "phonetic": "/ri'freʃmənt/",
    "root": "refresh(使恢复精力提醒) + -ment(名词（行为/结果）)",
    "meaning": "茶点，点心，便餐",
    "example": "I can see the refreshment."
  },
  {
    "word": "refugee",
    "phonetic": "/refju:'dsi:/",
    "root": "refugee (难民 流亡者)",
    "meaning": "难民，流亡者",
    "example": "I can see the refugee."
  },
  {
    "word": "refute",
    "phonetic": "/ri'fju:t/",
    "root": "refute (驳斥 反驳 驳倒)",
    "meaning": "驳斥，反驳，驳倒",
    "example": "Please refute it."
  },
  {
    "word": "regime",
    "phonetic": "/rei’3i:m/",
    "root": "词根 reg(统治/规则)",
    "meaning": "政体，政权；制度",
    "example": "I can see the regime."
  },
  {
    "word": "reign",
    "phonetic": "/rein/",
    "root": "reign (朝代)",
    "meaning": "朝代",
    "example": "I can see the reign."
  },
  {
    "word": "rejoice",
    "phonetic": "/ri'dsois/",
    "root": "rejoice (欣喜 高兴)",
    "meaning": "欣喜，高兴",
    "example": "Please rejoice it."
  },
  {
    "word": "relay",
    "phonetic": "/'ri:lei/",
    "root": "re-(再/重新) + lay(下蛋 产蛋)",
    "meaning": "分程传递；使接替",
    "example": "I can see the relay."
  },
  {
    "word": "reliance",
    "phonetic": "/ri'laions/",
    "root": "reliance (信任 信赖 信心)",
    "meaning": "信任，信赖，信心",
    "example": "I like the reliance."
  },
  {
    "word": "remainder",
    "phonetic": "/ri'meində/",
    "root": "remainder (剩余(物) 余数)",
    "meaning": "剩余(物);余数",
    "example": "I can see the remainder."
  },
  {
    "word": "remnant",
    "phonetic": "/'remnənt/",
    "root": "remnant (残留部分 遗迹 a.剩余)",
    "meaning": "残留部分，遗迹 a.剩余/残余的 renaissance/rə'neisəns/n.复活，复兴，文艺",
    "example": "I like the remnant."
  },
  {
    "word": "repay",
    "phonetic": "/ri:'pei/",
    "root": "re-(再/重新) + pay(支付 付给 给予)",
    "meaning": "&vi.偿还，报答",
    "example": "We repay it."
  },
  {
    "word": "repel",
    "phonetic": "/ri'pel/",
    "root": "repel (拒绝 使厌恶)",
    "meaning": "拒绝；使厌恶",
    "example": "I repel it."
  },
  {
    "word": "repertoire",
    "phonetic": "/'repotwa:/",
    "root": "repertoire (全部/保留剧目 全部技能)",
    "meaning": "全部/保留剧目，全部技能 replacement/ri'pleismɔnt/n.归还；取代；置换",
    "example": "I like the repertoire."
  },
  {
    "word": "representation",
    "phonetic": "/reprizen'teifən/",
    "root": "re-(再/重新) + presentation(演示演出)",
    "meaning": "描写；陈述；代表 reproach/ri'prəut/vt.&n.责备，指责",
    "example": "I can see the representation."
  },
  {
    "word": "republican",
    "phonetic": "/ri'pAblikən/",
    "root": "republican (共和国的)",
    "meaning": "共和国的",
    "example": "This is very republican."
  },
  {
    "word": "resemblance",
    "phonetic": "/ri’zemblons/",
    "root": "resemblance (相似 相似性)",
    "meaning": "相似，相似性",
    "example": "I can see the resemblance."
  },
  {
    "word": "resent",
    "phonetic": "/ri'zent/",
    "root": "resent (对 …不满 怨恨)",
    "meaning": "对 …不满，怨恨",
    "example": "Please resent it."
  },
  {
    "word": "reservation",
    "phonetic": "/rezɔ ’veiʃən/",
    "root": "reservation (保留 预定 预订)",
    "meaning": "保留；预定，预订",
    "example": "Look at the reservation."
  },
  {
    "word": "reside",
    "phonetic": "/ri'zaid/",
    "root": "re-(再/重新) + side(边 面)",
    "meaning": "居住，驻扎；属于",
    "example": "You can reside it."
  },
  {
    "word": "residential",
    "phonetic": "/rezi'denʃə l/",
    "root": "resident(居住的 n.居民) + -ial(...的)",
    "meaning": "住宅的，与居住有关的",
    "example": "It is very residential."
  },
  {
    "word": "resonance",
    "phonetic": "/'rsznəns/",
    "root": "resonance (共鸣 回声 共振)",
    "meaning": "共鸣，回声，共振",
    "example": "This is the resonance."
  },
  {
    "word": "resultant",
    "phonetic": "/ri'zAltənt/",
    "root": "result(结果) + -ant(...的/人/物)",
    "meaning": "作为结果而发生的",
    "example": "It looks resultant."
  },
  {
    "word": "retail",
    "phonetic": "/'ri:teil/",
    "root": "re-(再/重新) + tail(尾巴尾部)",
    "meaning": "零售 a.零售的",
    "example": "I like the retail."
  },
  {
    "word": "retention",
    "phonetic": "/ri'tenʃən/",
    "root": "retention (保留 保有 保持)",
    "meaning": "保留，保有，保持",
    "example": "This is the retention."
  },
  {
    "word": "retort",
    "phonetic": "/ri’tɔ :t/",
    "root": "retort (&vi.反击 反驳)",
    "meaning": "&vi.反击；反驳",
    "example": "I retort it."
  },
  {
    "word": "retrieve",
    "phonetic": "/ri’tri:v/",
    "root": "retrieve (取回 挽回 检索)",
    "meaning": "取回，挽回，检索",
    "example": "I retrieve it."
  },
  {
    "word": "retrospect",
    "phonetic": "/'retrəspekt/",
    "root": "retrospect (回顾 追忆 回溯)",
    "meaning": "回顾，追忆，回溯",
    "example": "I like the retrospect."
  },
  {
    "word": "revelation",
    "phonetic": "/revi'leifən/",
    "root": "revelation (揭露 泄露 启示 展示)",
    "meaning": "揭露，泄露，启示，展示",
    "example": "I like the revelation."
  },
  {
    "word": "revenge",
    "phonetic": "/ri'vend3/",
    "root": "revenge (替 …报仇 n.报仇)",
    "meaning": "替 …报仇 n.报仇",
    "example": "You can revenge it."
  },
  {
    "word": "revive",
    "phonetic": "/ri'vaiv/",
    "root": "revive (&vi.苏醒 复兴)",
    "meaning": "&vi.苏醒；复兴",
    "example": "We revive it."
  },
  {
    "word": "revolve",
    "phonetic": "/ri'volv/",
    "root": "revolve (&vi.(使)旋转)",
    "meaning": "&vi.(使)旋转",
    "example": "Please revolve it."
  },
  {
    "word": "rig",
    "phonetic": "/rig/",
    "root": "rig (操纵 垄断 n.钻井架 )",
    "meaning": "操纵，垄断 n.钻井架，塔台",
    "example": "I rig it."
  },
  {
    "word": "rigorous",
    "phonetic": "/'rigərɔs/",
    "root": "rigorous ((性格等)严峻的)",
    "meaning": "(性格等)严峻的",
    "example": "It looks rigorous."
  },
  {
    "word": "rim",
    "phonetic": "/rim/",
    "root": "rim (边 边缘 (眼镜)框)",
    "meaning": "边；边缘，(眼镜)框",
    "example": "This is the rim."
  },
  {
    "word": "riot",
    "phonetic": "/'raiət/",
    "root": "riot (&vi.骚乱 暴乱)",
    "meaning": "&vi.骚乱，暴乱",
    "example": "Look at the riot."
  },
  {
    "word": "rip",
    "phonetic": "/rip/",
    "root": "rip (撕啐 扯破 划破)",
    "meaning": "撕啐，扯破，划破",
    "example": "We rip it."
  },
  {
    "word": "ripple",
    "phonetic": "/‘ripl/",
    "root": "ripple (涟漪 细浪 波纹)",
    "meaning": "涟漪，细浪，波纹",
    "example": "Look at the ripple."
  },
  {
    "word": "ritual",
    "phonetic": "/'ritjuə l/",
    "root": "ritual (仪式 a.仪式的 例行公)",
    "meaning": "仪式 a.仪式的，例行公事的",
    "example": "I like the ritual."
  },
  {
    "word": "robust",
    "phonetic": "/rou'bAst/",
    "root": "robust (强健的 粗野的 坚定的)",
    "meaning": "强健的，粗野的，坚定的",
    "example": "This is very robust."
  },
  {
    "word": "romance",
    "phonetic": "/rəu'mæns/",
    "root": "romance (传奇 浪漫文学)",
    "meaning": "传奇；浪漫文学",
    "example": "I like the romance."
  },
  {
    "word": "rot",
    "phonetic": "/rɔt/",
    "root": "rot (烂 腐坏 n.腐烂)",
    "meaning": "烂，腐坏 n.腐烂",
    "example": "Please rot it."
  },
  {
    "word": "royalty",
    "phonetic": "/'rɔ iə lti/",
    "root": "royalty (皇家 王族 皇族)",
    "meaning": "皇家，王族，皇族",
    "example": "Look at the royalty."
  },
  {
    "word": "rupture",
    "phonetic": "/'rAptʃə/",
    "root": "词根 rupt(破)",
    "meaning": "破裂，决裂 vt.(使)破裂",
    "example": "I can see the rupture."
  },
  {
    "word": "safeguard",
    "phonetic": "/'seifga:d/",
    "root": "safeguard (保护措施 护照)",
    "meaning": "保护措施；护照",
    "example": "Look at the safeguard."
  },
  {
    "word": "saint",
    "phonetic": "/seint/",
    "root": "saint (圣徒 基督教徒)",
    "meaning": "圣徒；基督教徒",
    "example": "I can see the saint."
  },
  {
    "word": "sanction",
    "phonetic": "/'sæŋkʃən/",
    "root": "词根 san(健康)",
    "meaning": "制裁，批准",
    "example": "I like the sanction."
  },
  {
    "word": "saturate",
    "phonetic": "/'sætʃəreit/",
    "root": "词根 sat(足够)",
    "meaning": "使浸透，使充满，使饱和",
    "example": "Please saturate it."
  },
  {
    "word": "sauce",
    "phonetic": "/sɔ :s/",
    "root": "sauce (调味汁 酱汁)",
    "meaning": "调味汁，酱汁",
    "example": "I can see the sauce."
  },
  {
    "word": "savage",
    "phonetic": "/‘sævid3/",
    "root": "savage (未开发的 野蛮/残暴的 )",
    "meaning": "未开发的，野蛮/残暴的 n.野蛮人 scandal/  'skændl/n.丑事，丑闻；耻辱",
    "example": "I like the savage."
  },
  {
    "word": "scar",
    "phonetic": "/ska:/",
    "root": "scar (瘢痕)",
    "meaning": "瘢痕",
    "example": "I can see the scar."
  },
  {
    "word": "scared",
    "phonetic": "/sksəd/",
    "root": "scared (受惊吓的)",
    "meaning": "受惊吓的",
    "example": "It is very scared."
  },
  {
    "word": "scent",
    "phonetic": "/sent/",
    "root": "scent (气味 香味 窗体底端)",
    "meaning": "气味，香味；窗体底端",
    "example": "I like the scent."
  },
  {
    "word": "sceptical",
    "phonetic": "/'skeptikə l/",
    "root": "sceptical (怀疑的)",
    "meaning": "怀疑的",
    "example": "It looks sceptical."
  },
  {
    "word": "scorn",
    "phonetic": "/skɔ :n/",
    "root": "scorn (轻蔑 嘲笑 vt.轻蔑)",
    "meaning": "轻蔑；嘲笑 vt.轻蔑",
    "example": "I like the scorn."
  },
  {
    "word": "scrap",
    "phonetic": "/skræp/",
    "root": "scrap (碎片 废料 vt.废弃)",
    "meaning": "碎片；废料 vt.废弃",
    "example": "I can see the scrap."
  },
  {
    "word": "script",
    "phonetic": "/skript/",
    "root": "script (手迹 手稿 剧本 字母表)",
    "meaning": "手迹，手稿，剧本，字母表",
    "example": "I like the script."
  },
  {
    "word": "scrutiny",
    "phonetic": "/'skrutni/",
    "root": "scrutiny (细看 仔细检查 监视)",
    "meaning": "细看，仔细检查，监视",
    "example": "I like the scrutiny."
  },
  {
    "word": "sculpture",
    "phonetic": "/'skAlptʃə/",
    "root": "sculpture (雕刻 雕塑 雕刻(术))",
    "meaning": "雕刻，雕塑，雕刻(术)",
    "example": "I can see the sculpture."
  },
  {
    "word": "seam",
    "phonetic": "/si:m/",
    "root": "seam (缝口 接缝 骨缝)",
    "meaning": "缝口；接缝；骨缝",
    "example": "This is the seam."
  },
  {
    "word": "sector",
    "phonetic": "/'sektə/",
    "root": "sector (部门 部分 扇形)",
    "meaning": "部门，部分，扇形",
    "example": "This is the sector."
  },
  {
    "word": "seemingly",
    "phonetic": "/'si:miŋ li/",
    "root": "seemingly (表面上 外表上)",
    "meaning": "表面上，外表上",
    "example": "She spoke seemingly."
  },
  {
    "word": "segment",
    "phonetic": "/'segmənt/",
    "root": "segment (切片 部分 段 节)",
    "meaning": "切片，部分；段，节",
    "example": "I like the segment."
  },
  {
    "word": "segregate",
    "phonetic": "/'segrigeit/",
    "root": "segregate (分离的 被隔离的 vt.)",
    "meaning": "分离的，被隔离的 vt.使分离，使隔 离",
    "example": "It is segregate."
  },
  {
    "word": "seminar",
    "phonetic": "/'semina:/",
    "root": "seminar (研究会 讨论发表会)",
    "meaning": "研究会，讨论发表会",
    "example": "I can see the seminar."
  },
  {
    "word": "senator",
    "phonetic": "/'senətə/",
    "root": "senator (参议员 评议员)",
    "meaning": "参议员；评议员",
    "example": "This is the senator."
  },
  {
    "word": "sensation",
    "phonetic": "/sen'seifon/",
    "root": "词根 sens(感觉)",
    "meaning": "感觉，知觉；轰动",
    "example": "This is the sensation."
  },
  {
    "word": "sentiment",
    "phonetic": "/'sentimənt/",
    "root": "词根 sent(感觉)",
    "meaning": "感情；情操；情绪",
    "example": "I like the sentiment."
  },
  {
    "word": "sexual",
    "phonetic": "/'seksjuə l/",
    "root": "sexual (性的 性别的)",
    "meaning": "性的，性别的",
    "example": "It looks sexual."
  },
  {
    "word": "shabby",
    "phonetic": "/'fæbi/",
    "root": "shabby (褴褛的 破旧的)",
    "meaning": "褴褛的；破旧的",
    "example": "This is very shabby."
  },
  {
    "word": "shaft",
    "phonetic": "/ʃa:ft/",
    "root": "shaft ((工具的)柄 杆状物)",
    "meaning": "(工具的)柄，杆状物",
    "example": "This is the shaft."
  },
  {
    "word": "shatter",
    "phonetic": "/'Jʃætə/",
    "root": "shatter (粉碎 破碎 毁坏)",
    "meaning": "粉碎，破碎；毁坏",
    "example": "We shatter it."
  },
  {
    "word": "sheer",
    "phonetic": "/fiə/",
    "root": "she(她) + -er(人/物/工具)",
    "meaning": "纯粹的；全然的；陡峭的",
    "example": "This is very sheer."
  },
  {
    "word": "shipment",
    "phonetic": "/'fipmont/",
    "root": "ship(轮船) + -ment(名词（行为/结果）)",
    "meaning": "装货；装载的货物",
    "example": "This is the shipment."
  },
  {
    "word": "shrewd",
    "phonetic": "/ʃru:d/",
    "root": "shrewd (精明的 敏锐的 机灵的)",
    "meaning": "精明的，敏锐的，机灵的",
    "example": "This is very shrewd."
  },
  {
    "word": "shrug",
    "phonetic": "/frAg/",
    "root": "shrug (&vi.耸(肩)n.耸肩)",
    "meaning": "&vi.耸(肩)n.耸肩",
    "example": "Please shrug it."
  },
  {
    "word": "shutter",
    "phonetic": "/‘JAtə/",
    "root": "shutter (百叶窗 (相机)快门)",
    "meaning": "百叶窗；(相机)快门",
    "example": "I can see the shutter."
  },
  {
    "word": "shuttle",
    "phonetic": "/'ʃAtl/",
    "root": "shuttle ((织机的)梭)",
    "meaning": "(织机的)梭",
    "example": "I can see the shuttle."
  },
  {
    "word": "signify",
    "phonetic": "/‘signifai/",
    "root": "sign(标记 符号 痕迹) + -ify(使...化)",
    "meaning": "表示，意味着",
    "example": "Please signify it."
  },
  {
    "word": "silicon",
    "phonetic": "/'silikən/",
    "root": "silicon (硅(旧名矽))",
    "meaning": "硅(旧名矽)",
    "example": "I like the silicon."
  },
  {
    "word": "simulate",
    "phonetic": "/'simjuleit/",
    "root": "simulate (模拟 假装 模仿)",
    "meaning": "模拟，假装，模仿",
    "example": "I simulate it."
  },
  {
    "word": "simultaneous",
    "phonetic": "/simə l'teinjə s/",
    "root": "simultaneous (同时的 同时存在的 si)",
    "meaning": "同时的，同时存在的 sin/sin/n.罪，罪孽 vi.犯罪",
    "example": "It is simultaneous."
  },
  {
    "word": "situated",
    "phonetic": "/‘sitjueitid/",
    "root": "situated (位于… 的)",
    "meaning": "位于… 的",
    "example": "This is very situated."
  },
  {
    "word": "skeleton",
    "phonetic": "/'skelitən/",
    "root": "skeleton (骨骼 骷髅 骨架)",
    "meaning": "骨骼，骷髅；骨架",
    "example": "I can see the skeleton."
  },
  {
    "word": "skeptical",
    "phonetic": "/'skeptikl/",
    "root": "skeptical (怀疑的 多疑的)",
    "meaning": "怀疑的，多疑的",
    "example": "It looks skeptical."
  },
  {
    "word": "skip",
    "phonetic": "/skip/",
    "root": "skip (跳 跳绳 略过)",
    "meaning": "跳；跳绳；略过",
    "example": "Please skip it."
  },
  {
    "word": "slack",
    "phonetic": "/slæk/",
    "root": "slack (松弛的 萧条的 懈怠的 )",
    "meaning": "松弛的；萧条的；懈怠的； vt.使松弛 slap/slæp/vt.捆，拍 n.巴掌，拍",
    "example": "It is very slack."
  },
  {
    "word": "slaughter",
    "phonetic": "/‘slɔ :tə/",
    "root": "slaughter (&n.屠杀 屠宰)",
    "meaning": "&n.屠杀，屠宰",
    "example": "Please slaughter it."
  },
  {
    "word": "slim",
    "phonetic": "/slim/",
    "root": "slim (细长的 微小的)",
    "meaning": "细长的；微小的",
    "example": "This is very slim."
  },
  {
    "word": "slogan",
    "phonetic": "/'slougən/",
    "root": "slogan (标语 口号)",
    "meaning": "标语，口号",
    "example": "This is the slogan."
  },
  {
    "word": "slot",
    "phonetic": "/slɔt/",
    "root": "slot (缝 狭槽 位置 职位)",
    "meaning": "缝，狭槽，位置，职位",
    "example": "This is the slot."
  },
  {
    "word": "slum",
    "phonetic": "/slAm/",
    "root": "slum (贫民窟 贫民区)",
    "meaning": "贫民窟，贫民区",
    "example": "I can see the slum."
  },
  {
    "word": "smash",
    "phonetic": "/smæʃ/",
    "root": "smash (打碎 打破 粉碎)",
    "meaning": "打碎，打破，粉碎",
    "example": "I smash it."
  },
  {
    "word": "smuggle",
    "phonetic": "/'smAgl/",
    "root": "smuggle (私运 vi.走私)",
    "meaning": "私运 vi.走私",
    "example": "I smuggle it."
  },
  {
    "word": "snack",
    "phonetic": "/snek/",
    "root": "snack (快餐 小吃)",
    "meaning": "快餐，小吃",
    "example": "This is the snack."
  },
  {
    "word": "snap",
    "phonetic": "/snæp/",
    "root": "snap (猛咬 突然折断)",
    "meaning": "猛咬，突然折断",
    "example": "You can snap it."
  },
  {
    "word": "snatch",
    "phonetic": "/snætʃ/",
    "root": "snatch (抢夺 攫取 片段 vt.)",
    "meaning": "抢夺，攫取，片段 vt.夺取，攫取",
    "example": "Please snatch it."
  },
  {
    "word": "soar",
    "phonetic": "/sɔ :/",
    "root": "soar (猛增 高耸 高飞 翱翔)",
    "meaning": "猛增，高耸，高飞，翱翔",
    "example": "We soar it."
  },
  {
    "word": "sober",
    "phonetic": "/'sɔubə/",
    "root": "sob(& v. 抽泣啜泣) + -er(人/物/工具)",
    "meaning": "清醒的；适度的",
    "example": "It is sober."
  },
  {
    "word": "sociology",
    "phonetic": "/səusi'ɔ lədsi/",
    "root": "sociology (社会学)",
    "meaning": "社会学",
    "example": "This is the sociology."
  },
  {
    "word": "software",
    "phonetic": "/'sɔftwsə/",
    "root": "software ((计算机的)软件)",
    "meaning": "(计算机的)软件",
    "example": "I like the software."
  },
  {
    "word": "solidarity",
    "phonetic": "/sɔ li'dæriti/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "团结；休戚相关",
    "example": "This is the solidarity."
  },
  {
    "word": "solitary",
    "phonetic": "/'sɔ litori/",
    "root": "词根 sol(单独/太阳)",
    "meaning": "独居者 a. 孤独的，独居的",
    "example": "I can see the solitary."
  },
  {
    "word": "solo",
    "phonetic": "/'soulou/",
    "root": "solo (独唱 独奏 独唱曲)",
    "meaning": "独唱，独奏；独唱曲",
    "example": "I like the solo."
  },
  {
    "word": "sovereign",
    "phonetic": "/'sɔvrin/",
    "root": "sovereign (君主 a.统治的)",
    "meaning": "君主 a.统治的",
    "example": "This is the sovereign."
  },
  {
    "word": "spacious",
    "phonetic": "/‘speifə s/",
    "root": "spacious (广阔的 广大的)",
    "meaning": "广阔的，广大的",
    "example": "It is spacious."
  },
  {
    "word": "sparkle",
    "phonetic": "/'spa:kl/",
    "root": "sparkle (发火花 vt.使闪耀)",
    "meaning": "发火花 vt.使闪耀",
    "example": "You can sparkle it."
  },
  {
    "word": "spatial",
    "phonetic": "/'speifə l/",
    "root": "spatial (空间的 占据空间的)",
    "meaning": "空间的，占据空间的",
    "example": "It is very spatial."
  },
  {
    "word": "species",
    "phonetic": "/'spi:fi:z/",
    "root": "species (种 物种 种类)",
    "meaning": "种，物种；种类",
    "example": "Look at the species."
  },
  {
    "word": "specifically",
    "phonetic": "/spe'sifikə li/",
    "root": "specifically (特定的 明确的)",
    "meaning": "特定的，明确的",
    "example": "They worked specifically."
  },
  {
    "word": "specification",
    "phonetic": "/spesifi'keifən/",
    "root": "specific(明确的 具体的 独特的) + -ation(名词后缀（行为/状态）)",
    "meaning": "载明，详述；规格 spectacle/  'spektəkl/n.场面；景象，奇观",
    "example": "I like the specification."
  },
  {
    "word": "spectacular",
    "phonetic": "/spek' tækjulə/",
    "root": "词根 spect(看)",
    "meaning": "公开展示的，惊人的 n. 展 览物",
    "example": "It is spectacular."
  },
  {
    "word": "spectator",
    "phonetic": "/spek'teitə/",
    "root": "词根 spect(看)",
    "meaning": "参观者，观众",
    "example": "I like the spectator."
  },
  {
    "word": "spectrum",
    "phonetic": "/'spektrəm/",
    "root": "词根 spect(看)",
    "meaning": "系列，范围；波谱",
    "example": "I can see the spectrum."
  },
  {
    "word": "speculate",
    "phonetic": "/'spekjuleit/",
    "root": "speculate (思索 沉思 投机)",
    "meaning": "思索，沉思；投机",
    "example": "I speculate it."
  },
  {
    "word": "spiral",
    "phonetic": "/‘spaiərə l/",
    "root": "词根 spir(呼吸)",
    "meaning": "螺旋(形)的，盘旋的",
    "example": "This is very spiral."
  },
  {
    "word": "splash",
    "phonetic": "/splæʃ/",
    "root": "splash (溅泼 vi.泼水 n.溅)",
    "meaning": "溅泼 vi.泼水 n.溅",
    "example": "Please splash it."
  },
  {
    "word": "spokesman",
    "phonetic": "/‘spouksmɔn/",
    "root": "spokesman (发言人 代言人)",
    "meaning": "发言人，代言人",
    "example": "I like the spokesman."
  },
  {
    "word": "sponge",
    "phonetic": "/spAnds/",
    "root": "sponge (海绵)",
    "meaning": "海绵",
    "example": "This is the sponge."
  },
  {
    "word": "spontaneous",
    "phonetic": "/spon'teinjə s/",
    "root": "spontaneous (自发的 本能的)",
    "meaning": "自发的；本能的",
    "example": "This is very spontaneous."
  },
  {
    "word": "spouse",
    "phonetic": "/spauz/",
    "root": "spouse (配偶 夫妻)",
    "meaning": "配偶，夫妻",
    "example": "I can see the spouse."
  },
  {
    "word": "spy",
    "phonetic": "/spai/",
    "root": "spy (间谍 特务 vt.侦察)",
    "meaning": "间谍，特务 vt.侦察",
    "example": "Look at the spy."
  },
  {
    "word": "stabilize",
    "phonetic": "/'steibilaiz/",
    "root": "词根 sta(站)",
    "meaning": "使稳定，使坚固 vi.稳定，安定",
    "example": "Please stabilize it."
  },
  {
    "word": "stagger",
    "phonetic": "/'stægə/",
    "root": "词根 sta(站)",
    "meaning": "蹒跚 vt.使摇晃",
    "example": "We stagger it."
  },
  {
    "word": "staircase",
    "phonetic": "/'stsəkeis/",
    "root": "词根 sta(站)",
    "meaning": "楼梯，楼梯间",
    "example": "I can see the staircase."
  },
  {
    "word": "stall",
    "phonetic": "/stɔ :l/",
    "root": "词根 sta(站)",
    "meaning": "货摊，书摊；厩",
    "example": "Look at the stall."
  },
  {
    "word": "startle",
    "phonetic": "/'sta:tl/",
    "root": "词根 sta(站)",
    "meaning": "使大吃一惊 n.吃惊",
    "example": "Please startle it."
  },
  {
    "word": "stationary",
    "phonetic": "/'steiʃnəri/",
    "root": "station(车站 所 站) + -ary(...的/场所)",
    "meaning": "固定的，静止不动的",
    "example": "It is very stationary."
  },
  {
    "word": "statistics",
    "phonetic": "/stə'tistiks/",
    "root": "词根 sta(站)",
    "meaning": "统计，统计数字",
    "example": "I like the statistics."
  },
  {
    "word": "stereo",
    "phonetic": "/'stioriou/",
    "root": "stereo (立体声 a.立体声的)",
    "meaning": "立体声 a.立体声的",
    "example": "Look at the stereo."
  },
  {
    "word": "stereotype",
    "phonetic": "/stioriotaip/",
    "root": "stereotype (陈腔滥调 老套)",
    "meaning": "陈腔滥调，老套",
    "example": "This is the stereotype."
  },
  {
    "word": "stern",
    "phonetic": "/stə :n/",
    "root": "stern (艉 船尾 臀部)",
    "meaning": "艉，船尾；臀部",
    "example": "Look at the stern."
  },
  {
    "word": "stimulus",
    "phonetic": "/'stimjulɔs/",
    "root": "stimulus (刺激 激励 刺激品)",
    "meaning": "刺激，激励，刺激品",
    "example": "This is the stimulus."
  },
  {
    "word": "stitch",
    "phonetic": "/stitʃ/",
    "root": "stitch (一针 缝线 vt.缝)",
    "meaning": "一针，缝线 vt.缝",
    "example": "I can see the stitch."
  },
  {
    "word": "straightforward",
    "phonetic": "/streit'fɔ :wad/",
    "root": "straightforward (老实的 ad.坦率地 s)",
    "meaning": "老实的 ad.坦率地 strategic /strə'ti:dsik/a. 战略的，战略上的",
    "example": "It is straightforward."
  },
  {
    "word": "streamline",
    "phonetic": "/stri:mlain/",
    "root": "streamline (流线 流线型)",
    "meaning": "流线；流线型",
    "example": "Look at the streamline."
  },
  {
    "word": "stride",
    "phonetic": "/straid/",
    "root": "stride (大踏步走 n.大步)",
    "meaning": "大踏步走 n.大步",
    "example": "We stride it."
  },
  {
    "word": "striking",
    "phonetic": "/'straikig/",
    "root": "striking (显著的 惊人的)",
    "meaning": "显著的，惊人的",
    "example": "It is striking."
  },
  {
    "word": "strive",
    "phonetic": "/straiv/",
    "root": "strive (努力 奋斗 力求)",
    "meaning": "努力，奋斗，力求",
    "example": "Please strive it."
  },
  {
    "word": "stubborn",
    "phonetic": "/'stAbɔn/",
    "root": "stubborn (顽固的 顽强的)",
    "meaning": "顽固的；顽强的",
    "example": "It is stubborn."
  },
  {
    "word": "studio",
    "phonetic": "/‘stju:diou/",
    "root": "studio (工作室 播音室)",
    "meaning": "工作室；播音室",
    "example": "This is the studio."
  },
  {
    "word": "stumble",
    "phonetic": "/'stAmbl/",
    "root": "stumble (绊倒 犯错误)",
    "meaning": "绊倒；犯错误",
    "example": "You can stumble it."
  },
  {
    "word": "sturdy",
    "phonetic": "/‘stə :di/",
    "root": "sturdy (坚定的 牢固的)",
    "meaning": "坚定的；牢固的",
    "example": "It is sturdy."
  },
  {
    "word": "subjective",
    "phonetic": "/sAb'd3ektiv/",
    "root": "subject(题目 题材) + -ive(有...性质的)",
    "meaning": "主观的，个人的",
    "example": "It is very subjective."
  },
  {
    "word": "subordinate",
    "phonetic": "/sə'bɔ :donit/",
    "root": "subordinate (下级的 辅助的)",
    "meaning": "下级的，辅助的",
    "example": "It is very subordinate."
  },
  {
    "word": "subscribe",
    "phonetic": "/sɔb'skraib/",
    "root": "subscribe (订购 认购 预订)",
    "meaning": "订购，认购；预订",
    "example": "You can subscribe it."
  },
  {
    "word": "subsidiary",
    "phonetic": "/səb' sidjəri/",
    "root": "subsidiary (辅助的 补充的)",
    "meaning": "辅助的，补充的",
    "example": "This is very subsidiary."
  },
  {
    "word": "subsidy",
    "phonetic": "/'sAbsidi/",
    "root": "subsidy (补助金 津贴)",
    "meaning": "补助金，津贴",
    "example": "I like the subsidy."
  },
  {
    "word": "subtle",
    "phonetic": "/'sAbtl/",
    "root": "subtle (微妙的 精巧的)",
    "meaning": "微妙的；精巧的",
    "example": "This is very subtle."
  },
  {
    "word": "successor",
    "phonetic": "/sɔk' sesə/",
    "root": "success(成就成功) + -or(人/物)",
    "meaning": "继承人，继任者",
    "example": "This is the successor."
  },
  {
    "word": "sue",
    "phonetic": "/sju:/",
    "root": "sue (控告 请愿)",
    "meaning": "控告，请愿",
    "example": "Please sue it."
  },
  {
    "word": "suffice",
    "phonetic": "/sə’fais/",
    "root": "suffice (足够 有能力)",
    "meaning": "足够；有能力",
    "example": "We suffice it."
  },
  {
    "word": "suicide",
    "phonetic": "/'sjuisaid/",
    "root": "suicide (&vi.&vt.自杀)",
    "meaning": "&vi.&vt.自杀",
    "example": "This is the suicide."
  },
  {
    "word": "suitcase",
    "phonetic": "/'sju:tkeis/",
    "root": "suitcase (小提箱 衣箱)",
    "meaning": "小提箱，衣箱",
    "example": "I can see the suitcase."
  },
  {
    "word": "summit",
    "phonetic": "/'sAmit/",
    "root": "summit (顶点 最高点 极度)",
    "meaning": "顶点，最高点；极度",
    "example": "I can see the summit."
  },
  {
    "word": "summon",
    "phonetic": "/'sAmon/",
    "root": "summon (召唤 鼓起(勇气))",
    "meaning": "召唤；鼓起(勇气)",
    "example": "We summon it."
  },
  {
    "word": "superb",
    "phonetic": "/sju:'pə :b/",
    "root": "superb (壮丽的 超等的)",
    "meaning": "壮丽的；超等的",
    "example": "It is superb."
  },
  {
    "word": "superiority",
    "phonetic": "/sju:pəri'ɔriti/",
    "root": "superior(更胜一筹的 n. 上级上) + -ity(名词（性质/状态）)",
    "meaning": "优越(性),优势",
    "example": "I can see the superiority."
  },
  {
    "word": "supersonic",
    "phonetic": "/'sju:pə'sɔnik/",
    "root": "supersonic (超声的 超声速的 sup)",
    "meaning": "超声的，超声速的 supervise / ‘sju:pəvaiz/vt.&vi.监督，监视",
    "example": "This is very supersonic."
  },
  {
    "word": "supplementary",
    "phonetic": "/sA    pli'mentəri/",
    "root": "supplementary (补 足 / 补 充 / )",
    "meaning": "补 足 / 补 充 / 追 加 的",
    "example": "It is supplementary."
  },
  {
    "word": "suppress",
    "phonetic": "/sə'pres/",
    "root": "suppress (镇压 抑制 隐瞒)",
    "meaning": "镇压；抑制；隐瞒",
    "example": "We suppress it."
  },
  {
    "word": "surge",
    "phonetic": "/sə :d3/",
    "root": "surge (激增 奔放 汹涌 澎湃)",
    "meaning": "vt. 激增，奔放，汹涌，澎湃",
    "example": "This is the surge."
  },
  {
    "word": "surgeon",
    "phonetic": "/'sə :dsen/",
    "root": "surgeon (外科医师 军医)",
    "meaning": "外科医师；军医",
    "example": "I can see the surgeon."
  },
  {
    "word": "surpass",
    "phonetic": "/sə :’pa:s/",
    "root": "surpass (超过 超越 胜过)",
    "meaning": "超过，超越，胜过",
    "example": "We surpass it."
  },
  {
    "word": "surplus",
    "phonetic": "/‘sə :pləs/",
    "root": "surplus (过剩 剩余(物资))",
    "meaning": "过剩，剩余(物资)",
    "example": "This is the surplus."
  },
  {
    "word": "survival",
    "phonetic": "/sə'vaivə l/",
    "root": "survival (幸存 残存 幸存者)",
    "meaning": "幸存，残存；幸存者",
    "example": "This is the survival."
  },
  {
    "word": "susceptible",
    "phonetic": "/sə'septobl/",
    "root": "susceptible (易受影响的 易感动的)",
    "meaning": "易受影响的，易感动的",
    "example": "This is very susceptible."
  },
  {
    "word": "suspension",
    "phonetic": "/sə s'penfən/",
    "root": "suspension (悬挂 暂停 中止)",
    "meaning": "悬挂，暂停，中止",
    "example": "I can see the suspension."
  },
  {
    "word": "suspicious",
    "phonetic": "/sə s'pifə s/",
    "root": "suspicious (可疑的 猜疑的)",
    "meaning": "可疑的；猜疑的",
    "example": "This is very suspicious."
  },
  {
    "word": "swamp",
    "phonetic": "/swɔmp/",
    "root": "swamp (沼泽 沼泽地)",
    "meaning": "沼泽，沼泽地",
    "example": "Look at the swamp."
  },
  {
    "word": "symmetry",
    "phonetic": "/‘simitri/",
    "root": "symmetry (对称(性) 匀称)",
    "meaning": "对称(性),匀称",
    "example": "Look at the symmetry."
  },
  {
    "word": "symphony",
    "phonetic": "/'simfəni/",
    "root": "symphony (交响乐 交响乐团)",
    "meaning": "交响乐；交响乐团",
    "example": "I like the symphony."
  },
  {
    "word": "symposium",
    "phonetic": "/sim'pəuzjəm/",
    "root": "symposium (酒会 座谈会)",
    "meaning": "酒会；座谈会",
    "example": "Look at the symposium."
  },
  {
    "word": "symptom",
    "phonetic": "/‘simptəm/",
    "root": "symptom (症状 征候 征兆)",
    "meaning": "症状，征候，征兆",
    "example": "I can see the symptom."
  },
  {
    "word": "synthesis",
    "phonetic": "/‘sinθ isis/",
    "root": "synthesis (合成 综合 综合物)",
    "meaning": "合成；综合，综合物",
    "example": "Look at the synthesis."
  },
  {
    "word": "tablet",
    "phonetic": "/'tæblit/",
    "root": "tablet (碑 匾 药片)",
    "meaning": "碑，匾；药片",
    "example": "This is the tablet."
  },
  {
    "word": "tackle",
    "phonetic": "/'tækl/",
    "root": "tackle (解决 对付 n.用具)",
    "meaning": "解决，对付 n.用具",
    "example": "You can tackle it."
  },
  {
    "word": "tactics",
    "phonetic": "/'tæktiks/",
    "root": "词根 tact(接触)",
    "meaning": "策略；战术，兵法",
    "example": "I like the tactics."
  },
  {
    "word": "tangle",
    "phonetic": "/‘tæŋgl/",
    "root": "词根 tang(接触)",
    "meaning": "使缠结，使纠缠",
    "example": "Please tangle it."
  },
  {
    "word": "tar",
    "phonetic": "/ta:/",
    "root": "tar (柏油 焦油)",
    "meaning": "柏油，焦油",
    "example": "I can see the tar."
  },
  {
    "word": "tariff",
    "phonetic": "/'tærif/",
    "root": "tariff (关税 价格表 收费表 v)",
    "meaning": "关税，价格表，收费表 vt. 课以关税 tease /ti:z/vt.逗乐，戏弄；强求",
    "example": "Look at the tariff."
  },
  {
    "word": "temperament",
    "phonetic": "/'tempərəmənt/",
    "root": "temperament (气质 性质 性情 tem)",
    "meaning": "气质，性质，性情 tempo/ ‘tempəu/n.拍子，速率，节奏",
    "example": "This is the temperament."
  },
  {
    "word": "tenant",
    "phonetic": "/‘tenənt/",
    "root": "ten(十) + -ant(...的/人/物)",
    "meaning": "承租人，房客，佃户",
    "example": "This is the tenant."
  },
  {
    "word": "tentative",
    "phonetic": "/'tentotiv/",
    "root": "tent(帐篷) + -ative(有...性质的)",
    "meaning": "试验，假设 a.试验性/暂时的",
    "example": "It looks tentative."
  },
  {
    "word": "terminate",
    "phonetic": "/‘tə :mineit/",
    "root": "词根 termin(界限)",
    "meaning": "&vi.停止，终止",
    "example": "We terminate it."
  },
  {
    "word": "terrace",
    "phonetic": "/‘terəs/",
    "root": "词根 terr(土地)",
    "meaning": "平台，阳台，露台",
    "example": "This is the terrace."
  },
  {
    "word": "terrain",
    "phonetic": "/‘terein/",
    "root": "词根 terr(土地)",
    "meaning": "地带，地域，范围，领域",
    "example": "I can see the terrain."
  },
  {
    "word": "terrific",
    "phonetic": "/tə'rifik/",
    "root": "词根 terr(土地)",
    "meaning": "可怕的；极大的",
    "example": "It is very terrific."
  },
  {
    "word": "terrify",
    "phonetic": "/'terifai/",
    "root": "词根 terr(土地)",
    "meaning": "使恐怖，使惊吓",
    "example": "Please terrify it."
  },
  {
    "word": "testify",
    "phonetic": "/'testifai/",
    "root": "test(& n. 测试 考查试验) + -ify(使...化)",
    "meaning": "证明，证实，作证",
    "example": "You can testify it."
  },
  {
    "word": "testimony",
    "phonetic": "/‘testiməni/",
    "root": "词根 test(证明)",
    "meaning": "证言，证据，声明",
    "example": "Look at the testimony."
  },
  {
    "word": "texture",
    "phonetic": "/'tekstʃə/",
    "root": "text(文本课文) + -ure(名词)",
    "meaning": "质地，纹理",
    "example": "I like the texture."
  },
  {
    "word": "thanksgiving",
    "phonetic": "/'θæŋksgivig/",
    "root": "thanksgiving (感恩节)",
    "meaning": "感恩节",
    "example": "I like the thanksgiving."
  },
  {
    "word": "theft",
    "phonetic": "/θ eft/",
    "root": "theft (盗窃 偷窃(行为))",
    "meaning": "盗窃，偷窃(行为)",
    "example": "I like the theft."
  },
  {
    "word": "theme",
    "phonetic": "/θi:m/",
    "root": "theme (题目 词干 主旋律)",
    "meaning": "题目；词干；主旋律",
    "example": "I can see the theme."
  },
  {
    "word": "therapy",
    "phonetic": "/‘θ erəpi/",
    "root": "therapy (治疗)",
    "meaning": "治疗",
    "example": "I can see the therapy."
  },
  {
    "word": "thereafter",
    "phonetic": "/ðsə'ra:ftə/",
    "root": "thereafter (此后 以后)",
    "meaning": "此后，以后",
    "example": "He did it thereafter."
  },
  {
    "word": "thermal",
    "phonetic": "/‘ðɔ :mə l/",
    "root": "词根 therm(热)",
    "meaning": "热的；温泉的",
    "example": "It is thermal."
  },
  {
    "word": "thesis",
    "phonetic": "/'θi:sis/",
    "root": "thesis (论题 论点 论文)",
    "meaning": "论题，论点；论文",
    "example": "Look at the thesis."
  },
  {
    "word": "thirst",
    "phonetic": "/θɔ :st/",
    "root": "thirst (渴 口渴 渴望)",
    "meaning": "渴，口渴；渴望",
    "example": "This is the thirst."
  },
  {
    "word": "thorn",
    "phonetic": "/θɔ :n/",
    "root": "thorn (刺 棘 荆棘 蒺藜)",
    "meaning": "刺，棘；荆棘；蒺藜",
    "example": "I like the thorn."
  },
  {
    "word": "threshold",
    "phonetic": "/'θreʃhould/",
    "root": "threshold (门槛 入门 开端)",
    "meaning": "门槛；入门，开端",
    "example": "I like the threshold."
  },
  {
    "word": "thrill",
    "phonetic": "/θ ril/",
    "root": "thrill (&vi.(使)激动)",
    "meaning": "&vi.(使)激动",
    "example": "I like the thrill."
  },
  {
    "word": "tick",
    "phonetic": "/tik/",
    "root": "tick (滴答声 记号)",
    "meaning": "滴答声；记号",
    "example": "We tick it."
  },
  {
    "word": "tile",
    "phonetic": "/tail/",
    "root": "tile (瓦片 窗体顶端)",
    "meaning": "瓦片，窗体顶端",
    "example": "This is the tile."
  },
  {
    "word": "tilt",
    "phonetic": "/tilt/",
    "root": "tilt (&vi.(使)倾斜)",
    "meaning": "&vi.(使)倾斜",
    "example": "We tilt it."
  },
  {
    "word": "timber",
    "phonetic": "/'timbə/",
    "root": "timber (木材 木料)",
    "meaning": "木材，木料",
    "example": "I like the timber."
  },
  {
    "word": "timely",
    "phonetic": "/‘taimli/",
    "root": "time(时间) + -ly(副词（...地）)",
    "meaning": "及时的；适时的",
    "example": "It looks timely."
  },
  {
    "word": "timid",
    "phonetic": "/'timid/",
    "root": "timid (胆怯的 羞怯的)",
    "meaning": "胆怯的；羞怯的",
    "example": "It is timid."
  },
  {
    "word": "token",
    "phonetic": "/‘toukən/",
    "root": "token (象征 辅币 纪念品)",
    "meaning": "象征；辅币；纪念品",
    "example": "I can see the token."
  },
  {
    "word": "tolerant",
    "phonetic": "/'tɔ lərənt/",
    "root": "tolerant (容忍的 有耐力的)",
    "meaning": "容忍的；有耐力的",
    "example": "This is very tolerant."
  },
  {
    "word": "toss",
    "phonetic": "/tɔs/",
    "root": "toss (翻来复去)",
    "meaning": "翻来复去",
    "example": "Please toss it."
  },
  {
    "word": "tow",
    "phonetic": "/tou/",
    "root": "tow (&n.拖引 牵引)",
    "meaning": "&n.拖引，牵引",
    "example": "I tow it."
  },
  {
    "word": "tract",
    "phonetic": "/'trækt/",
    "root": "tract (传单 小册子 大片(土地)",
    "meaning": "传单，小册子，大片(土地或森林)",
    "example": "Look at the tract."
  },
  {
    "word": "tragic",
    "phonetic": "/'tredsik/",
    "root": "tragic (悲剧性的 悲惨的)",
    "meaning": "悲剧性的，悲惨的",
    "example": "It looks tragic."
  },
  {
    "word": "trait",
    "phonetic": "/treit/",
    "root": "trait (显著特点 特性)",
    "meaning": "显著特点，特性",
    "example": "This is the trait."
  },
  {
    "word": "transaction",
    "phonetic": "/træn'zækʃən/",
    "root": "trans-(横跨/转移) + action(行动)",
    "meaning": "处理；交易；和解",
    "example": "This is the transaction."
  },
  {
    "word": "transcend",
    "phonetic": "/træn'send/",
    "root": "transcend (超越 胜过)",
    "meaning": "超越，胜过",
    "example": "I transcend it."
  },
  {
    "word": "transient",
    "phonetic": "/'trænziont/",
    "root": "transient (短暂的 转瞬即逝的 临时)",
    "meaning": "短暂的，转瞬即逝的，临时的，暂住",
    "example": "It looks transient."
  },
  {
    "word": "transit",
    "phonetic": "/'trensit/",
    "root": "transit (运输 a.中转的 过境的)",
    "meaning": "运输 a.中转的，过境的",
    "example": "I like the transit."
  },
  {
    "word": "transition",
    "phonetic": "/træn'siʃən/",
    "root": "transition (转变 变迁 过渡)",
    "meaning": "转变，变迁；过渡",
    "example": "I can see the transition."
  },
  {
    "word": "transplant",
    "phonetic": "/træns'pla:nt/",
    "root": "trans-(横跨/转移) + plant(植物)",
    "meaning": "&vi.移植，移种",
    "example": "Please transplant it."
  },
  {
    "word": "traverse",
    "phonetic": "/'trævə :s/",
    "root": "traverse (横越 横切 横断)",
    "meaning": "横越，横切，横断",
    "example": "You can traverse it."
  },
  {
    "word": "trench",
    "phonetic": "/trentʃ/",
    "root": "trench (深沟 壕沟 战壕)",
    "meaning": "深沟；壕沟，战壕",
    "example": "Look at the trench."
  },
  {
    "word": "tribe",
    "phonetic": "/traib/",
    "root": "tribe (部落 宗族)",
    "meaning": "部落，宗族",
    "example": "This is the tribe."
  },
  {
    "word": "tribute",
    "phonetic": "/'tribju:t/",
    "root": "词根 trib(给予)",
    "meaning": "贡物；献礼，贡献",
    "example": "I like the tribute."
  },
  {
    "word": "trigger",
    "phonetic": "/‘trigə/",
    "root": "trigger (扳机 vt.触发 引起)",
    "meaning": "扳机 vt.触发，引起",
    "example": "Look at the trigger."
  },
  {
    "word": "triple",
    "phonetic": "/‘tripl/",
    "root": "triple (三倍的 三方的 vt.使)",
    "meaning": "三倍的，三方的 vt.使增至三倍",
    "example": "It looks triple."
  },
  {
    "word": "trivial",
    "phonetic": "/'triviəl/",
    "root": "trivial (琐碎的 平常的)",
    "meaning": "琐碎的；平常的",
    "example": "This is very trivial."
  },
  {
    "word": "tuck",
    "phonetic": "/tAk/",
    "root": "tuck (折短 卷起 塞)",
    "meaning": "折短，卷起；塞",
    "example": "We tuck it."
  },
  {
    "word": "tug",
    "phonetic": "/tAg/",
    "root": "tug (用力拖 n.猛拉 拖)",
    "meaning": "用力拖 n.猛拉，拖",
    "example": "You can tug it."
  },
  {
    "word": "tuition",
    "phonetic": "/tju:'ifən/",
    "root": "tuition (教 教诲 学费)",
    "meaning": "教，教诲；学费",
    "example": "Look at the tuition."
  },
  {
    "word": "tumble",
    "phonetic": "/'tAmbl/",
    "root": "tumble (摔倒 跌倒 打滚)",
    "meaning": "摔倒，跌倒；打滚",
    "example": "Please tumble it."
  },
  {
    "word": "turbulent",
    "phonetic": "/‘tə :bjulənt/",
    "root": "词根 turb(扰乱)",
    "meaning": "骚动的，骚乱的",
    "example": "It is turbulent."
  },
  {
    "word": "turnover",
    "phonetic": "/‘tə :nouvə/",
    "root": "turnover (人员调整 营业额 成交量)",
    "meaning": "人员调整，营业额，成交量 tutor /  'tju:tə/vt.教，指导",
    "example": "I can see the turnover."
  },
  {
    "word": "ultraviolet",
    "phonetic": "/'Altrə'vaiolit/",
    "root": "ultra-(超/极端) + violet(紫罗兰)",
    "meaning": "紫外的 n.紫外线辐射 unanimous /ju(:)'nænimɔ s/a.(全体)一致的",
    "example": "It is ultraviolet."
  },
  {
    "word": "underestimate",
    "phonetic": "/Andor'estimeit/",
    "root": "underestimate (低估 看轻)",
    "meaning": "低估，看轻",
    "example": "I underestimate it."
  },
  {
    "word": "underlying",
    "phonetic": "/Andə'laiir/",
    "root": "underlying (在下的 含蓄的 潜在的)",
    "meaning": "在下的，含蓄的，潜在的",
    "example": "This is very underlying."
  },
  {
    "word": "undermine",
    "phonetic": "/Andɔ'main/",
    "root": "under-(在下/不足) + mine(我的)",
    "meaning": "渐渐破坏，暗中破坏，侵蚀基 础",
    "example": "Please undermine it."
  },
  {
    "word": "unemployment",
    "phonetic": "/‘Anim'ploimənt/",
    "root": "un-(不/相反) + employment(工业 雇用 使用)",
    "meaning": "失业；失业人数 unfold/ An'fould/vt.展开 vi.呈现",
    "example": "I can see the unemployment."
  },
  {
    "word": "unify",
    "phonetic": "/'ju:nifai/",
    "root": "unify (统一 使成一体)",
    "meaning": "统一，使成一体",
    "example": "Please unify it."
  },
  {
    "word": "update",
    "phonetic": "/Ap'deit/",
    "root": "update (更新 使现代化)",
    "meaning": "更新，使现代化",
    "example": "We update it."
  },
  {
    "word": "upgrade",
    "phonetic": "/'Ap'greid/",
    "root": "upgrade (使升级 提升)",
    "meaning": "使升级，提升",
    "example": "I upgrade it."
  },
  {
    "word": "uphold",
    "phonetic": "/Ap'hould/",
    "root": "uphold (举起 支撑 赞成)",
    "meaning": "举起；支撑；赞成",
    "example": "You can uphold it."
  },
  {
    "word": "validity",
    "phonetic": "/və'liditi/",
    "root": "valid(有效的 合理的 有根据的) + -ity(名词（性质/状态）)",
    "meaning": "有效，效力；正确",
    "example": "This is the validity."
  },
  {
    "word": "valve",
    "phonetic": "/vælv/",
    "root": "词根 val(价值/强)",
    "meaning": "阀，阀门；电子管",
    "example": "Look at the valve."
  },
  {
    "word": "vegetation",
    "phonetic": "/vedsi'teifən/",
    "root": "vegetation (植物 草木)",
    "meaning": "植物，草木",
    "example": "This is the vegetation."
  },
  {
    "word": "veil",
    "phonetic": "/veil/",
    "root": "veil (面纱 面罩 遮蔽物)",
    "meaning": "面纱，面罩；遮蔽物",
    "example": "This is the veil."
  },
  {
    "word": "vein",
    "phonetic": "/vein/",
    "root": "vein (静脉 血管 矿脉)",
    "meaning": "静脉，血管，矿脉",
    "example": "Look at the vein."
  },
  {
    "word": "vent",
    "phonetic": "/vent/",
    "root": "vent (排放口 通风口 vt. )",
    "meaning": "排放口，通风口 vt. 发泄，表达",
    "example": "I can see the vent."
  },
  {
    "word": "ventilate",
    "phonetic": "/'ventileit/",
    "root": "词根 ven(来)",
    "meaning": "使通风，使换气",
    "example": "You can ventilate it."
  },
  {
    "word": "verbal",
    "phonetic": "/'və :bə l/",
    "root": "verbal (言辞的 文字的 口头的 )",
    "meaning": "言辞的，文字的，口头的，动词的",
    "example": "It looks verbal."
  },
  {
    "word": "verdict",
    "phonetic": "/'və :dikt/",
    "root": "verdict (裁决 结论 定论 判断)",
    "meaning": "裁决，结论，定论，判断",
    "example": "I can see the verdict."
  },
  {
    "word": "verge",
    "phonetic": "/və :ds/",
    "root": "verge (边缘 边界 界限)",
    "meaning": "边缘，边界，界限",
    "example": "I can see the verge."
  },
  {
    "word": "versatile",
    "phonetic": "/'və :sətail/",
    "root": "词根 vers(转)",
    "meaning": "多方面的；通用的",
    "example": "It is versatile."
  },
  {
    "word": "verse",
    "phonetic": "/və :s/",
    "root": "verse (诗 韵文 诗行)",
    "meaning": "诗，韵文；诗行",
    "example": "I can see the verse."
  },
  {
    "word": "versus",
    "phonetic": "/‘və :səs/",
    "root": "词根 vers(转)",
    "meaning": "(比赛等中)对",
    "example": "The book is versus the table."
  },
  {
    "word": "veto",
    "phonetic": "/‘vi:təu/",
    "root": "veto (否决 否决权 禁止)",
    "meaning": "否决，否决权，禁止",
    "example": "This is the veto."
  },
  {
    "word": "vicinity",
    "phonetic": "/vi'siniti/",
    "root": "vicinity (邻近 附近地区)",
    "meaning": "邻近；附近地区",
    "example": "I can see the vicinity."
  },
  {
    "word": "vicious",
    "phonetic": "/'vifəs/",
    "root": "vicious (邪恶的 恶性的)",
    "meaning": "邪恶的；恶性的",
    "example": "It is very vicious."
  },
  {
    "word": "violate",
    "phonetic": "/'vaiə leit/",
    "root": "violate (违犯 违背 侵犯)",
    "meaning": "违犯，违背；侵犯",
    "example": "You can violate it."
  },
  {
    "word": "virgin",
    "phonetic": "/'və :dsin/",
    "root": "virgin (处女 a.处女的)",
    "meaning": "处女 a.处女的",
    "example": "I can see the virgin."
  },
  {
    "word": "virtual",
    "phonetic": "/‘və :tjuə l/",
    "root": "virtual (实际上的 实质上的)",
    "meaning": "实际上的，实质上的",
    "example": "It is virtual."
  },
  {
    "word": "virus",
    "phonetic": "/'vaiorəs/",
    "root": "virus (病毒)",
    "meaning": "病毒",
    "example": "I can see the virus."
  },
  {
    "word": "visualize",
    "phonetic": "/'vizjuə laiz/",
    "root": "visual(视力的视觉的) + -ize(使...化)",
    "meaning": "使看得见/具体化，想象，设想 vocal/ ‘voukə l/a.直言不讳的，嗓音的，有声的",
    "example": "I visualize it."
  },
  {
    "word": "vocational",
    "phonetic": "/vəu'keiʃənl/",
    "root": "词根 voc(声音/喊)",
    "meaning": "职业的",
    "example": "It looks vocational."
  },
  {
    "word": "void",
    "phonetic": "/vɔ id/",
    "root": "void (空的 无效的)",
    "meaning": "空的；无效的",
    "example": "It is very void."
  },
  {
    "word": "volunteer",
    "phonetic": "/volon'tiə/",
    "root": "词根 vol(意志)",
    "meaning": "志愿者 vt.志愿",
    "example": "This is the volunteer."
  },
  {
    "word": "vulgar",
    "phonetic": "/'vAlgə/",
    "root": "vulgar (粗俗的 庸俗的)",
    "meaning": "粗俗的，庸俗的",
    "example": "It is vulgar."
  },
  {
    "word": "vulnerable",
    "phonetic": "/'vAlnərəbl/",
    "root": "vulnerable (易受伤害/攻击的 脆弱的)",
    "meaning": "易受伤害/攻击的，脆弱的 wallet/ 'wɔ lit/n.钱包，皮夹子",
    "example": "It is very vulnerable."
  },
  {
    "word": "ward",
    "phonetic": "/wɔ :d/",
    "root": "ward (病房 病室 监房)",
    "meaning": "病房，病室；监房",
    "example": "Look at the ward."
  },
  {
    "word": "warehouse",
    "phonetic": "/'wsəhaus/",
    "root": "warehouse (仓库 货栈)",
    "meaning": "仓库，货栈",
    "example": "I like the warehouse."
  },
  {
    "word": "warfare",
    "phonetic": "/‘wɔ :fsə/",
    "root": "warfare (战争 战争状态)",
    "meaning": "战争，战争状态",
    "example": "This is the warfare."
  },
  {
    "word": "warrant",
    "phonetic": "/wɔrant/",
    "root": "warrant (正当理由 委任状 许可证)",
    "meaning": "正当理由，委任状，许可证",
    "example": "I can see the warrant."
  },
  {
    "word": "watertight",
    "phonetic": "/‘wɔ :tətait/",
    "root": "watertight (不漏水的 防水的)",
    "meaning": "不漏水的，防水的",
    "example": "It is watertight."
  },
  {
    "word": "watt",
    "phonetic": "/wɔt/",
    "root": "watt (瓦(特))",
    "meaning": "瓦(特)",
    "example": "This is the watt."
  },
  {
    "word": "weary",
    "phonetic": "/‘wiəri/",
    "root": "weary (疲倦的 vt.使疲乏)",
    "meaning": "疲倦的 vt.使疲乏",
    "example": "It looks weary."
  },
  {
    "word": "web",
    "phonetic": "/web/",
    "root": "web (网 丝 网状物)",
    "meaning": "网，丝，网状物",
    "example": "Look at the web."
  },
  {
    "word": "wedge",
    "phonetic": "/wed3/",
    "root": "wedge (楔 vt.楔入 挤入)",
    "meaning": "楔 vt.楔入；挤入",
    "example": "Look at the wedge."
  },
  {
    "word": "whereas",
    "phonetic": "/weər'æz/",
    "root": "whereas (而 却 反之)",
    "meaning": "而，却，反之",
    "example": "I like tea whereas coffee."
  },
  {
    "word": "whereby",
    "phonetic": "/wEə'bai/",
    "root": "whereby (靠什么 靠那个)",
    "meaning": "靠什么；靠那个",
    "example": "They worked whereby."
  },
  {
    "word": "whirl",
    "phonetic": "/wə :l/",
    "root": "whirl (使回旋 vi.&n.回旋)",
    "meaning": "使回旋 vi.&n.回旋",
    "example": "You can whirl it."
  },
  {
    "word": "withhold",
    "phonetic": "/wið’hould/",
    "root": "withhold (拒绝 不给 使停止 阻挡)",
    "meaning": "拒绝，不给，使停止，阻挡 wrench/rentʃ/vt.拧，扭伤 n.拧",
    "example": "We withhold it."
  },
  {
    "word": "wretched",
    "phonetic": "/'retʃid/",
    "root": "wretched (不幸的 卑鄙的)",
    "meaning": "不幸的；卑鄙的",
    "example": "It looks wretched."
  },
  {
    "word": "wrinkle",
    "phonetic": "/'riŋkl/",
    "root": "wrinkle (皱纹 vt.使起皱纹)",
    "meaning": "皱纹 vt.使起皱纹",
    "example": "Look at the wrinkle."
  },
  {
    "word": "yacht",
    "phonetic": "/jot/",
    "root": "yacht (游艇 快艇)",
    "meaning": "游艇，快艇",
    "example": "I like the yacht."
  },
  {
    "word": "yell",
    "phonetic": "/jel/",
    "root": "yell (叫喊)",
    "meaning": "叫喊",
    "example": "I yell it."
  },
  {
    "word": "yoke",
    "phonetic": "/jouk/",
    "root": "yoke (轭 牛轭 枷锁)",
    "meaning": "轭，牛轭；枷锁",
    "example": "Look at the yoke."
  },
  {
    "word": "youngster",
    "phonetic": "/'jAηstə/",
    "root": "youngster (儿童 少年 年轻人)",
    "meaning": "儿童，少年，年轻人",
    "example": "This is the youngster."
  },
  {
    "word": "zinc",
    "phonetic": "/ziŋk/",
    "root": "zinc (锌)",
    "meaning": "锌",
    "example": "Look at the zinc."
  }
];
