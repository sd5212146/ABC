// primary 词库数据
const primaryWords = [
  {
    "word": "pen",
    "phonetic": "/pen/",
    "root": "pen (笔)",
    "meaning": "钢笔",
    "example": "I have a blue pen."
  },
  {
    "word": "pencil",
    "phonetic": "/'pensl/",
    "root": "pen(笔) + -cil(小)",
    "meaning": "铅笔",
    "example": "She writes with a pencil."
  },
  {
    "word": "pencil-case",
    "phonetic": "/'penslkeis/",
    "root": "pencil(铅笔) + case(盒子)",
    "meaning": "铅笔盒",
    "example": "Put the pen in the pencil-case."
  },
  {
    "word": "ruler",
    "phonetic": "/'ru:lə/",
    "root": "rule(尺/规则) + -er(工具)",
    "meaning": "尺子",
    "example": "I use a ruler to draw a line."
  },
  {
    "word": "book",
    "phonetic": "/buk/",
    "root": "book (书)",
    "meaning": "书",
    "example": "This is my English book."
  },
  {
    "word": "bag",
    "phonetic": "/bæg/",
    "root": "bag (包)",
    "meaning": "包",
    "example": "My bag is heavy."
  },
  {
    "word": "post card",
    "phonetic": "/pəust kɑ:d/",
    "root": "post(邮政) + card(卡片)",
    "meaning": "明信片",
    "example": "I sent a post card to my friend."
  },
  {
    "word": "newspaper",
    "phonetic": "/'nju:z,peipə/",
    "root": "news(新闻) + paper(纸)",
    "meaning": "报纸",
    "example": "My father reads the newspaper every morning."
  },
  {
    "word": "schoolbag",
    "phonetic": "/sku:lbæg/",
    "root": "school(学校) + bag(包)",
    "meaning": "书包",
    "example": "The schoolbag is on the desk."
  },
  {
    "word": "eraser",
    "phonetic": "/i'reisə/",
    "root": "erase(擦除) + -er(工具)",
    "meaning": "橡皮",
    "example": "I need an eraser."
  },
  {
    "word": "crayon",
    "phonetic": "/'kreiən/",
    "root": "crayon (蜡笔)",
    "meaning": "蜡笔",
    "example": "She draws with a crayon."
  },
  {
    "word": "sharpener",
    "phonetic": "/'ʃɑ:pənə/",
    "root": "sharpen(削尖) + -er(工具)",
    "meaning": "卷笔刀",
    "example": "The sharpener is in the box."
  },
  {
    "word": "story-book",
    "phonetic": "/'stɔ:ri] buk/",
    "root": "story(故事) + book(书)",
    "meaning": "故事书",
    "example": "I like this story-book."
  },
  {
    "word": "notebook",
    "phonetic": "/'nəutbuk/",
    "root": "note(笔记) + book(本)",
    "meaning": "笔记本",
    "example": "Write it in your notebook."
  },
  {
    "word": "chinese book",
    "phonetic": "/'tʃai'ni:z/",
    "root": "Chinese(语文) + book(书)",
    "meaning": "语文书",
    "example": "Open your Chinese book."
  },
  {
    "word": "english book",
    "phonetic": "/'iŋgliʃ/",
    "root": "English(英语) + book(书)",
    "meaning": "英语书",
    "example": "This is an English book."
  },
  {
    "word": "maths book",
    "phonetic": "/mæθs/",
    "root": "maths(数学) + book(书)",
    "meaning": "数学书",
    "example": "Where is my maths book?"
  },
  {
    "word": "magazine",
    "phonetic": "/,mægə'zi:n/",
    "root": "magazine (杂志)",
    "meaning": "杂志",
    "example": "She reads a magazine."
  },
  {
    "word": "dictionary",
    "phonetic": "/'dikʃəneri/",
    "root": "dict(说) + -ary(名词后缀)",
    "meaning": "词典",
    "example": "Look up the word in the dictionary."
  },
  {
    "word": "foot",
    "phonetic": "/fut/",
    "root": "foot (脚)",
    "meaning": "脚",
    "example": "My foot hurts."
  },
  {
    "word": "face",
    "phonetic": "/feis/",
    "root": "face (脸)",
    "meaning": "脸",
    "example": "Wash your face."
  },
  {
    "word": "hair",
    "phonetic": "/hɛə/",
    "root": "hair (头发)",
    "meaning": "头发",
    "example": "Her hair is long."
  },
  {
    "word": "nose",
    "phonetic": "/nəuz/",
    "root": "nose (鼻子)",
    "meaning": "鼻子",
    "example": "The dog has a black nose."
  },
  {
    "word": "mouth",
    "phonetic": "/mauθ/",
    "root": "mouth (嘴)",
    "meaning": "嘴",
    "example": "Open your mouth."
  },
  {
    "word": "eye",
    "phonetic": "/ai/",
    "root": "eye (眼睛)",
    "meaning": "眼睛",
    "example": "I have two eyes."
  },
  {
    "word": "arm",
    "phonetic": "/ɑ:m/",
    "root": "arm (手臂)",
    "meaning": "手臂",
    "example": "He has strong arms."
  },
  {
    "word": "finger",
    "phonetic": "/'fiŋgə/",
    "root": "finger (手指)",
    "meaning": "手指",
    "example": "She has ten fingers."
  },
  {
    "word": "leg",
    "phonetic": "/leg/",
    "root": "leg (腿)",
    "meaning": "腿",
    "example": "The horse has long legs."
  },
  {
    "word": "red",
    "phonetic": "/red/",
    "root": "red (红)",
    "meaning": "红",
    "example": "The apple is red."
  },
  {
    "word": "blue",
    "phonetic": "/blu:/",
    "root": "blue (蓝)",
    "meaning": "蓝",
    "example": "The sky is blue."
  },
  {
    "word": "yellow",
    "phonetic": "/'jeləu/",
    "root": "yellow (黄)",
    "meaning": "黄",
    "example": "The banana is yellow."
  },
  {
    "word": "green",
    "phonetic": "/gri:n/",
    "root": "green (绿)",
    "meaning": "绿",
    "example": "The grass is green."
  },
  {
    "word": "white",
    "phonetic": "/wait/",
    "root": "white (白)",
    "meaning": "白",
    "example": "The snow is white."
  },
  {
    "word": "black",
    "phonetic": "/blæk/",
    "root": "black (黑)",
    "meaning": "黑",
    "example": "The cat is black."
  },
  {
    "word": "pink",
    "phonetic": "/piŋk/",
    "root": "pink (粉红)",
    "meaning": "粉红",
    "example": "She likes pink flowers."
  },
  {
    "word": "purple",
    "phonetic": "/'pə:pl/",
    "root": "purple (紫)",
    "meaning": "紫",
    "example": "The grapes are purple."
  },
  {
    "word": "orange",
    "phonetic": "/'ɔ:rindʒ/",
    "root": "orange (橙)",
    "meaning": "橙",
    "example": "The orange is orange."
  },
  {
    "word": "brown",
    "phonetic": "/braun/",
    "root": "brown (棕)",
    "meaning": "棕",
    "example": "The bear is brown."
  },
  {
    "word": "cat",
    "phonetic": "/kæt/",
    "root": "cat (猫)",
    "meaning": "猫",
    "example": "The cat is sleeping."
  },
  {
    "word": "dog",
    "phonetic": "/dɔg/",
    "root": "dog (狗)",
    "meaning": "狗",
    "example": "The dog runs fast."
  },
  {
    "word": "pig",
    "phonetic": "/pig/",
    "root": "pig (猪)",
    "meaning": "猪",
    "example": "The pig is fat."
  },
  {
    "word": "duck",
    "phonetic": "/dʌk/",
    "root": "duck (鸭)",
    "meaning": "鸭",
    "example": "The duck swims in the pond."
  },
  {
    "word": "rabbit",
    "phonetic": "/'ræbit/",
    "root": "rabbit (兔子)",
    "meaning": "兔子",
    "example": "The rabbit likes carrots."
  },
  {
    "word": "horse",
    "phonetic": "/hɔ:s/",
    "root": "horse (马)",
    "meaning": "马",
    "example": "The horse runs very fast."
  },
  {
    "word": "elephant",
    "phonetic": "/'elifənt/",
    "root": "elephant (大象)",
    "meaning": "大象",
    "example": "The elephant is very big."
  },
  {
    "word": "fish",
    "phonetic": "/fiʃ/",
    "root": "fish (鱼)",
    "meaning": "鱼",
    "example": "The fish swims in the water."
  },
  {
    "word": "bird",
    "phonetic": "/bə:d/",
    "root": "bird (鸟)",
    "meaning": "鸟",
    "example": "The bird sings in the tree."
  },
  {
    "word": "snake",
    "phonetic": "/sneik/",
    "root": "snake (蛇)",
    "meaning": "蛇",
    "example": "The snake is long."
  },
  {
    "word": "mouse",
    "phonetic": "/maus/",
    "root": "mouse (鼠)",
    "meaning": "鼠",
    "example": "The mouse is small."
  },
  {
    "word": "kangaroo",
    "phonetic": "/,kæŋgə'ru:/",
    "root": "kangaroo (袋鼠)",
    "meaning": "袋鼠",
    "example": "The kangaroo can jump high."
  },
  {
    "word": "monkey",
    "phonetic": "/'mʌŋki/",
    "root": "monkey (猴子)",
    "meaning": "猴子",
    "example": "The monkey likes bananas."
  },
  {
    "word": "panda",
    "phonetic": "/'pændə/",
    "root": "panda (熊猫)",
    "meaning": "熊猫",
    "example": "The panda eats bamboo."
  },
  {
    "word": "bear",
    "phonetic": "/bɛə/",
    "root": "bear (熊)",
    "meaning": "熊",
    "example": "The bear is very strong."
  },
  {
    "word": "tiger",
    "phonetic": "/'taigə/",
    "root": "tiger (老虎)",
    "meaning": "老虎",
    "example": "The tiger lives in the forest."
  },
  {
    "word": "zebra",
    "phonetic": "/'zi:brə/",
    "root": "zebra (斑马)",
    "meaning": "斑马",
    "example": "The zebra has black and white stripes."
  },
  {
    "word": "deer",
    "phonetic": "/diə/",
    "root": "deer (鹿)",
    "meaning": "鹿",
    "example": "The deer runs away."
  },
  {
    "word": "giraffe",
    "phonetic": "/dʒi'rɑ:f/",
    "root": "giraffe (长颈鹿)",
    "meaning": "长颈鹿",
    "example": "The giraffe has a long neck."
  },
  {
    "word": "goose",
    "phonetic": "/gu:s/",
    "root": "goose (鹅)",
    "meaning": "鹅",
    "example": "The goose swims on the lake."
  },
  {
    "word": "hen",
    "phonetic": "/hen/",
    "root": "hen (母鸡)",
    "meaning": "母鸡",
    "example": "The hen lays eggs."
  },
  {
    "word": "turkey",
    "phonetic": "/'tə:ki/",
    "root": "turkey (火鸡)",
    "meaning": "火鸡",
    "example": "We eat turkey on Thanksgiving."
  },
  {
    "word": "sheep",
    "phonetic": "/ʃi:p/",
    "root": "sheep (绵羊)",
    "meaning": "绵羊",
    "example": "The sheep is eating grass."
  },
  {
    "word": "goat",
    "phonetic": "/gəut/",
    "root": "goat (山羊)",
    "meaning": "山羊",
    "example": "The goat climbs the hill."
  },
  {
    "word": "cow",
    "phonetic": "/kau/",
    "root": "cow (奶牛)",
    "meaning": "奶牛",
    "example": "The cow gives us milk."
  },
  {
    "word": "shark",
    "phonetic": "/'ʃɑ:k/",
    "root": "shark (鲨鱼)",
    "meaning": "鲨鱼",
    "example": "The shark swims in the sea."
  },
  {
    "word": "friend",
    "phonetic": "/frend/",
    "root": "friend (朋友)",
    "meaning": "朋友",
    "example": "She is my best friend."
  },
  {
    "word": "girl",
    "phonetic": "/gə:l/",
    "root": "girl (女孩)",
    "meaning": "女孩",
    "example": "The girl is singing."
  },
  {
    "word": "mother",
    "phonetic": "/'mʌðə/",
    "root": "mother (母亲)",
    "meaning": "母亲",
    "example": "My mother cooks dinner."
  },
  {
    "word": "father",
    "phonetic": "/'fɑ:ðə/",
    "root": "father (父亲)",
    "meaning": "父亲",
    "example": "My father reads books."
  },
  {
    "word": "sister",
    "phonetic": "/'sistə/",
    "root": "sister (姐妹)",
    "meaning": "姐妹",
    "example": "My sister is a student."
  },
  {
    "word": "brother",
    "phonetic": "/'brʌðə/",
    "root": "brother (兄弟)",
    "meaning": "兄弟",
    "example": "My brother plays football."
  },
  {
    "word": "uncle",
    "phonetic": "/'ʌŋkl/",
    "root": "uncle (叔叔)",
    "meaning": "叔叔",
    "example": "My uncle is a doctor."
  },
  {
    "word": "man",
    "phonetic": "/mæn/",
    "root": "man (男人)",
    "meaning": "男人",
    "example": "That man is tall."
  },
  {
    "word": "woman",
    "phonetic": "/'wumən/",
    "root": "woman (女人)",
    "meaning": "女人",
    "example": "That woman is kind."
  },
  {
    "word": "dad",
    "phonetic": "/dæd/",
    "root": "dad (爸爸)",
    "meaning": "爸爸",
    "example": "My dad likes tea."
  },
  {
    "word": "parents",
    "phonetic": "/'pɛərənts/",
    "root": "parent(父母) + -s(复数)",
    "meaning": "父母",
    "example": "My parents love me."
  },
  {
    "word": "grandmother",
    "phonetic": "/'grænd,mʌðə/",
    "root": "grand(祖辈) + mother(母亲)",
    "meaning": "（外）祖母",
    "example": "My grandmother tells stories."
  },
  {
    "word": "grandfather",
    "phonetic": "/'grænd,fɑ:ðə/",
    "root": "grand(祖辈) + father(父亲)",
    "meaning": "（外）祖父",
    "example": "My grandfather is old."
  },
  {
    "word": "cousin",
    "phonetic": "/'kʌzn/",
    "root": "cousin (堂/表兄弟姐妹)",
    "meaning": "堂兄妹",
    "example": "My cousin lives in Beijing."
  },
  {
    "word": "son",
    "phonetic": "/sʌn/",
    "root": "son (儿子)",
    "meaning": "儿子",
    "example": "Their son is five years old."
  },
  {
    "word": "baby",
    "phonetic": "/'beibi/",
    "root": "baby (婴儿)",
    "meaning": "婴儿",
    "example": "The baby is sleeping."
  },
  {
    "word": "queen",
    "phonetic": "/'kwi:n/",
    "root": "queen (女王)",
    "meaning": "女",
    "example": "The queen wears a crown."
  },
  {
    "word": "visitor",
    "phonetic": "/'vizitə/",
    "root": "visit(参观) + -or(人)",
    "meaning": "参观者",
    "example": "The visitor came to our school."
  },
  {
    "word": "neighbour",
    "phonetic": "/'neibə/",
    "root": "neigh(附近) + -bour(人)",
    "meaning": "邻居",
    "example": "My neighbour is very nice."
  },
  {
    "word": "principal",
    "phonetic": "/'prinsəpəl/",
    "root": "prin(首要) + -cipal(人)",
    "meaning": "校长",
    "example": "The principal is in the office."
  },
  {
    "word": "people",
    "phonetic": "/'pi:pl/",
    "root": "people (人们)",
    "meaning": "人物",
    "example": "Many people are here."
  },
  {
    "word": "robot",
    "phonetic": "/'rəubɔt/",
    "root": "robot (机器人)",
    "meaning": "机器人",
    "example": "The robot can talk."
  },
  {
    "word": "teacher",
    "phonetic": "/'ti:tʃə/",
    "root": "teach(教) + -er(人)",
    "meaning": "教师",
    "example": "Our teacher is very kind."
  },
  {
    "word": "student",
    "phonetic": "/'stju:dənt/",
    "root": "study(学习) + -ent(人)",
    "meaning": "学生",
    "example": "I am a student."
  },
  {
    "word": "doctor",
    "phonetic": "/'dɔktə/",
    "root": "doct(教导/医) + -or(人)",
    "meaning": "医生",
    "example": "The doctor helps sick people."
  },
  {
    "word": "nurse",
    "phonetic": "/nə:s/",
    "root": "nurse (护士)",
    "meaning": "护士",
    "example": "The nurse takes care of the baby."
  },
  {
    "word": "driver",
    "phonetic": "/'draivə/",
    "root": "drive(驾驶) + -er(人)",
    "meaning": "司机",
    "example": "The driver drives a bus."
  },
  {
    "word": "farmer",
    "phonetic": "/'fɑ:mə/",
    "root": "farm(农场) + -er(人)",
    "meaning": "农民",
    "example": "The farmer works on the farm."
  },
  {
    "word": "singer",
    "phonetic": "/'siŋə/",
    "root": "sing(唱) + -er(人)",
    "meaning": "歌唱家",
    "example": "The singer has a good voice."
  },
  {
    "word": "writer",
    "phonetic": "/'raitə/",
    "root": "write(写) + -er(人)",
    "meaning": "作家",
    "example": "The writer wrote a new book."
  },
  {
    "word": "artist",
    "phonetic": "/'ɑ:tist/",
    "root": "art(艺术) + -ist(人)",
    "meaning": "画家",
    "example": "The artist draws well."
  },
  {
    "word": "actor",
    "phonetic": "/'æktə/",
    "root": "act(表演) + -or(人)",
    "meaning": "男演员",
    "example": "The actor is on TV."
  },
  {
    "word": "actress",
    "phonetic": "/'æktris/",
    "root": "act(表演) + -ress(女性)",
    "meaning": "女演员",
    "example": "The actress is beautiful."
  },
  {
    "word": "tv reporter",
    "phonetic": "/ri'pɔ:tə/",
    "root": "TV(电视) + report(报道) + -er(人)",
    "meaning": "电视台记者",
    "example": "The TV reporter asks questions."
  },
  {
    "word": "engineer",
    "phonetic": "/,endʒi'niə/",
    "root": "engine(发动机) + -er(人)",
    "meaning": "工程师",
    "example": "The engineer builds bridges."
  },
  {
    "word": "policeman",
    "phonetic": "/pə'li:smən/",
    "root": "police(警察) + man(人)",
    "meaning": "（男）警察",
    "example": "The policeman helps us."
  },
  {
    "word": "salesperson",
    "phonetic": "/'seilz,pə:sn/",
    "root": "sales(销售) + person(人)",
    "meaning": "销售员",
    "example": "The salesperson is friendly."
  },
  {
    "word": "cleaner",
    "phonetic": "/'kli:nə/",
    "root": "clean(清洁) + -er(人)",
    "meaning": "清洁工",
    "example": "The cleaner cleans the street."
  },
  {
    "word": "baseball player",
    "phonetic": "/'beis,bɔ:l 'pleiə/",
    "root": "baseball(棒球) + player(运动员)",
    "meaning": "棒球运动员",
    "example": "The baseball player hit the ball."
  },
  {
    "word": "assistant",
    "phonetic": "/ə'sistənt/",
    "root": "assist(帮助) + -ant(人)",
    "meaning": "售货员",
    "example": "The assistant helps the shopkeeper."
  },
  {
    "word": "breakfast",
    "phonetic": "/'brekfəst/",
    "root": "break(打破) + fast(禁食)",
    "meaning": "早餐",
    "example": "I eat breakfast at seven."
  },
  {
    "word": "lunch",
    "phonetic": "/lʌntʃ/",
    "root": "lunch (午餐)",
    "meaning": "中餐",
    "example": "We have lunch at noon."
  },
  {
    "word": "dinner",
    "phonetic": "/'dinə/",
    "root": "dinner (晚餐)",
    "meaning": "晚餐",
    "example": "Dinner is ready."
  },
  {
    "word": "egg",
    "phonetic": "/eg/",
    "root": "egg (鸡蛋)",
    "meaning": "鸡蛋",
    "example": "I eat an egg every day."
  },
  {
    "word": "rice",
    "phonetic": "/rais/",
    "root": "rice (米饭)",
    "meaning": "米饭",
    "example": "We eat rice every day."
  },
  {
    "word": "cake",
    "phonetic": "/keik/",
    "root": "cake (蛋糕)",
    "meaning": "蛋糕",
    "example": "The cake is sweet."
  },
  {
    "word": "bread",
    "phonetic": "/bred/",
    "root": "bread (面包)",
    "meaning": "面包",
    "example": "I eat bread for breakfast."
  },
  {
    "word": "jam",
    "phonetic": "/dʒæm/",
    "root": "jam (果酱)",
    "meaning": "果酱",
    "example": "I like jam on bread."
  },
  {
    "word": "biscuit",
    "phonetic": "/'biskit/",
    "root": "biscuit (饼干)",
    "meaning": "饼干",
    "example": "The child eats a biscuit."
  },
  {
    "word": "sausage",
    "phonetic": "/'sɔ:sidʒ/",
    "root": "sausage (香肠)",
    "meaning": "香肠",
    "example": "The sausage is delicious."
  },
  {
    "word": "sandwich",
    "phonetic": "/'sændwitʃ/",
    "root": "sandwich (三明治)",
    "meaning": "三明治",
    "example": "I eat a sandwich for lunch."
  },
  {
    "word": "dumplings",
    "phonetic": "/'dʌmpliŋ/",
    "root": "dumpling(饺子) + -s(复数)",
    "meaning": "饺子",
    "example": "We eat dumplings on the Spring Festival."
  },
  {
    "word": "french fries",
    "phonetic": "/frentʃ fraiz/",
    "root": "French(法式) + fries(油炸)",
    "meaning": "薯条",
    "example": "I like French fries."
  },
  {
    "word": "meat",
    "phonetic": "/mi:t/",
    "root": "meat (肉)",
    "meaning": "肉",
    "example": "We eat meat and vegetables."
  },
  {
    "word": "chicken",
    "phonetic": "/'tʃikin/",
    "root": "chicken (鸡肉)",
    "meaning": "鸡肉",
    "example": "I like chicken soup."
  },
  {
    "word": "mutton",
    "phonetic": "/'mʌtn/",
    "root": "mutton (羊肉)",
    "meaning": "羊肉",
    "example": "We eat mutton in winter."
  },
  {
    "word": "beef",
    "phonetic": "/bi:f/",
    "root": "beef (牛肉)",
    "meaning": "牛肉",
    "example": "The beef is very fresh."
  },
  {
    "word": "pork",
    "phonetic": "/pɔ:k/",
    "root": "pork (猪肉)",
    "meaning": "猪肉",
    "example": "My mother cooks pork."
  },
  {
    "word": "hamburger",
    "phonetic": "/'hæmbə:gə/",
    "root": "ham(火腿) + burger(汉堡)",
    "meaning": "汉堡",
    "example": "I want a hamburger."
  },
  {
    "word": "hot dog",
    "phonetic": "/hɔt dɔg/",
    "root": "hot(热) + dog(狗，指面包夹香肠)",
    "meaning": "热狗",
    "example": "He eats a hot dog."
  },
  {
    "word": "noodles",
    "phonetic": "/'nu:dl/",
    "root": "noodle(面条) + -s(复数)",
    "meaning": "面条",
    "example": "I eat noodles with chopsticks."
  },
  {
    "word": "soup",
    "phonetic": "/su:p/",
    "root": "soup (汤)",
    "meaning": "汤",
    "example": "The soup is hot."
  },
  {
    "word": "salad",
    "phonetic": "/'sæləd/",
    "root": "salad (沙拉)",
    "meaning": "沙拉",
    "example": "I like fruit salad."
  },
  {
    "word": "milk",
    "phonetic": "/milk/",
    "root": "milk (牛奶)",
    "meaning": "牛奶",
    "example": "I drink milk every morning."
  },
  {
    "word": "water",
    "phonetic": "/'wɔ:tə/",
    "root": "water (水)",
    "meaning": "水",
    "example": "Please drink some water."
  },
  {
    "word": "ice-cream",
    "phonetic": "/ais kri:m/",
    "root": "ice(冰) + cream(奶油)",
    "meaning": "冰淇淋",
    "example": "I like ice-cream in summer."
  },
  {
    "word": "cola",
    "phonetic": "/'kəulə/",
    "root": "cola (可乐)",
    "meaning": "可乐",
    "example": "He drinks a cola."
  },
  {
    "word": "juice",
    "phonetic": "/dʒu:s/",
    "root": "juice (果汁)",
    "meaning": "果汁",
    "example": "I drink orange juice."
  },
  {
    "word": "fruit",
    "phonetic": "/fru:t/",
    "root": "fruit (水果)",
    "meaning": "水果",
    "example": "Eat more fruit."
  },
  {
    "word": "apple",
    "phonetic": "/'æpl/",
    "root": "apple (苹果)",
    "meaning": "苹果",
    "example": "The apple is red."
  },
  {
    "word": "banana",
    "phonetic": "/bə'nɑ:nə/",
    "root": "banana (香蕉)",
    "meaning": "香蕉",
    "example": "The banana is yellow."
  },
  {
    "word": "pear",
    "phonetic": "/pɛə/",
    "root": "pear (梨)",
    "meaning": "梨 orange /'ɔ:rindʒ / 橙",
    "example": "I eat a sweet pear."
  },
  {
    "word": "watermelon",
    "phonetic": "/'wɔ:tə,melən/",
    "root": "water(水) + melon(瓜)",
    "meaning": "西瓜",
    "example": "The watermelon is big and sweet."
  },
  {
    "word": "grape",
    "phonetic": "/greip/",
    "root": "grape (葡萄)",
    "meaning": "葡萄",
    "example": "The grapes are purple."
  },
  {
    "word": "cherry",
    "phonetic": "/'tʃeri/",
    "root": "cherry (樱桃)",
    "meaning": "樱桃",
    "example": "The cherry is red."
  },
  {
    "word": "lemon",
    "phonetic": "/'lemən/",
    "root": "lemon (柠檬)",
    "meaning": "柠檬",
    "example": "The lemon is sour."
  },
  {
    "word": "mango",
    "phonetic": "/'mæŋgəu/",
    "root": "mango (芒果)",
    "meaning": "芒果",
    "example": "The mango is sweet."
  },
  {
    "word": "coconut",
    "phonetic": "/'kəukənʌt/",
    "root": "coconut (椰子)",
    "meaning": "椰子",
    "example": "The coconut is hard outside."
  },
  {
    "word": "peach",
    "phonetic": "/pi:tʃ/",
    "root": "peach (桃)",
    "meaning": "桃",
    "example": "The peach is juicy."
  },
  {
    "word": "strawberry",
    "phonetic": "/'strɔ:bəri/",
    "root": "straw(稻草) + berry(浆果)",
    "meaning": "草莓",
    "example": "I like strawberry milk."
  },
  {
    "word": "vegetable",
    "phonetic": "/'vedʒitəbl/",
    "root": "vegetable (蔬菜)",
    "meaning": "蔬菜",
    "example": "Eat more vegetables."
  },
  {
    "word": "eggplant",
    "phonetic": "/'egplɑ:nt/",
    "root": "egg(蛋) + plant(植物)",
    "meaning": "茄子",
    "example": "The eggplant is purple."
  },
  {
    "word": "green beans",
    "phonetic": "/gri:n bi:ns/",
    "root": "green(绿) + beans(豆)",
    "meaning": "青豆",
    "example": "I like green beans."
  },
  {
    "word": "tomato",
    "phonetic": "/tə'meitəu/",
    "root": "tomato (西红柿)",
    "meaning": "西红柿",
    "example": "The tomato is red."
  },
  {
    "word": "potato",
    "phonetic": "/pə'teitəu/",
    "root": "potato (土豆)",
    "meaning": "土豆",
    "example": "The potato is good for soup."
  },
  {
    "word": "cucumber",
    "phonetic": "/'kju:kəmbə/",
    "root": "cucumber (黄瓜)",
    "meaning": "黄瓜",
    "example": "The cucumber is green."
  },
  {
    "word": "onion",
    "phonetic": "/'ʌnjən/",
    "root": "onion (洋葱)",
    "meaning": "洋葱",
    "example": "The onion makes me cry."
  },
  {
    "word": "pea",
    "phonetic": "/pi:/",
    "root": "pea (豌豆)",
    "meaning": "豌豆",
    "example": "The peas are green."
  },
  {
    "word": "carrot",
    "phonetic": "/'kærət/",
    "root": "carrot (胡萝卜)",
    "meaning": "胡萝卜",
    "example": "The rabbit likes carrots."
  },
  {
    "word": "cabbage",
    "phonetic": "/'kæbidʒ/",
    "root": "cabbage (卷心菜)",
    "meaning": "卷心菜",
    "example": "The cabbage is fresh."
  },
  {
    "word": "pumpkin",
    "phonetic": "/'pʌmpkin/",
    "root": "pumpkin (南瓜)",
    "meaning": "南瓜",
    "example": "We make a lantern from a pumpkin."
  },
  {
    "word": "sweet potato",
    "phonetic": "/swi:t pə'teitəu/",
    "root": "sweet(甜) + potato(土豆)",
    "meaning": "红薯",
    "example": "The sweet potato is soft."
  },
  {
    "word": "jacket",
    "phonetic": "/'dʒækit/",
    "root": "jacket (夹克衫)",
    "meaning": "夹克衫",
    "example": "Put on your jacket."
  },
  {
    "word": "shirt",
    "phonetic": "/ʃə:t/",
    "root": "shirt (衬衫)",
    "meaning": "衬衫",
    "example": "He wears a white shirt."
  },
  {
    "word": "skirt",
    "phonetic": "/skə:t/",
    "root": "skirt (短裙)",
    "meaning": "短裙子",
    "example": "She wears a red skirt."
  },
  {
    "word": "dress",
    "phonetic": "/dres/",
    "root": "dress (连衣裙)",
    "meaning": "连衣裙",
    "example": "The dress is beautiful."
  },
  {
    "word": "jeans",
    "phonetic": "/dʒi:nz/",
    "root": "jean(牛仔布) + -s(复数)",
    "meaning": "牛仔裤",
    "example": "I like wearing jeans."
  },
  {
    "word": "pants",
    "phonetic": "/pænts/",
    "root": "pants (裤子)",
    "meaning": "(可指任何裤子)",
    "example": "These pants are too long."
  },
  {
    "word": "trousers",
    "phonetic": "/'trauzəz/",
    "root": "trousers (长裤)",
    "meaning": "长裤",
    "example": "He wears black trousers."
  },
  {
    "word": "socks",
    "phonetic": "/sɔks/",
    "root": "sock(袜子) + -s(复数)",
    "meaning": "袜子",
    "example": "I need clean socks."
  },
  {
    "word": "shoes",
    "phonetic": "/ʃu:z/",
    "root": "shoe(鞋) + -s(复数)",
    "meaning": "鞋子",
    "example": "My shoes are new."
  },
  {
    "word": "sweater",
    "phonetic": "/'swetə/",
    "root": "sweat(汗) + -er(衣物)",
    "meaning": "毛衣",
    "example": "The sweater is warm."
  },
  {
    "word": "coat",
    "phonetic": "/kəut/",
    "root": "coat (外套)",
    "meaning": "外套",
    "example": "Wear a coat, it is cold."
  },
  {
    "word": "raincoat",
    "phonetic": "/'reinkəut/",
    "root": "rain(雨) + coat(外套)",
    "meaning": "雨衣",
    "example": "Take your raincoat, it is raining."
  },
  {
    "word": "shorts",
    "phonetic": "/ʃɔ:ts/",
    "root": "short(短) + -s(复数)",
    "meaning": "短裤",
    "example": "I wear shorts in summer."
  },
  {
    "word": "sandals",
    "phonetic": "/'sændl/",
    "root": "sandal(凉鞋) + -s(复数)",
    "meaning": "凉鞋",
    "example": "I wear sandals on the beach."
  },
  {
    "word": "boots",
    "phonetic": "/bu:ts/",
    "root": "boot(靴子) + -s(复数)",
    "meaning": "靴子",
    "example": "The boots keep my feet warm."
  },
  {
    "word": "hat",
    "phonetic": "/hæt/",
    "root": "hat (有边帽)",
    "meaning": "有边帽",
    "example": "He wears a black hat."
  },
  {
    "word": "cap",
    "phonetic": "/kæp/",
    "root": "cap (无边帽)",
    "meaning": "无边帽",
    "example": "The cap is too small."
  },
  {
    "word": "tie",
    "phonetic": "/tai/",
    "root": "tie (领带)",
    "meaning": "领带",
    "example": "He wears a tie to work."
  },
  {
    "word": "sunglasses",
    "phonetic": "/'sʌnglɑ:siz/",
    "root": "sun(太阳) + glasses(眼镜)",
    "meaning": "太阳镜",
    "example": "I wear sunglasses in the sun."
  },
  {
    "word": "scarf",
    "phonetic": "/skɑ:f/",
    "root": "scarf (围巾)",
    "meaning": "围巾",
    "example": "She wears a warm scarf."
  },
  {
    "word": "gloves",
    "phonetic": "/glʌvz/",
    "root": "glove(手套) + -s(复数)",
    "meaning": "手套",
    "example": "Put on your gloves."
  },
  {
    "word": "bike",
    "phonetic": "/baik/",
    "root": "bike (自行车)",
    "meaning": "自行车",
    "example": "I ride my bike to school."
  },
  {
    "word": "bus",
    "phonetic": "/bʌs/",
    "root": "bus (公共汽车)",
    "meaning": "公共汽车",
    "example": "We go to school by bus."
  },
  {
    "word": "train",
    "phonetic": "/trein/",
    "root": "train (火车)",
    "meaning": "火车",
    "example": "The train is very fast."
  },
  {
    "word": "boat",
    "phonetic": "/bəut/",
    "root": "boat (小船)",
    "meaning": "小船",
    "example": "The boat is on the lake."
  },
  {
    "word": "ship",
    "phonetic": "/ʃip/",
    "root": "ship (轮船)",
    "meaning": "轮船",
    "example": "The ship sails on the sea."
  },
  {
    "word": "yacht",
    "phonetic": "/jɔt/",
    "root": "yacht (快艇)",
    "meaning": "快艇",
    "example": "The yacht is white."
  },
  {
    "word": "car",
    "phonetic": "/kɑ:/",
    "root": "car (小汽车)",
    "meaning": "小汽车",
    "example": "My father drives a car."
  },
  {
    "word": "taxi",
    "phonetic": "/'tæksi/",
    "root": "taxi (出租车)",
    "meaning": "出租车",
    "example": "We take a taxi home."
  },
  {
    "word": "jeep",
    "phonetic": "/dʒi:p/",
    "root": "jeep (吉普车)",
    "meaning": "吉普车",
    "example": "The jeep goes over the hill."
  },
  {
    "word": "van",
    "phonetic": "/væn/",
    "root": "van (小货车)",
    "meaning": "小货车",
    "example": "The van carries boxes."
  },
  {
    "word": "plane",
    "phonetic": "/plein/",
    "root": "plane (飞机)",
    "meaning": "飞机",
    "example": "The plane flies high."
  },
  {
    "word": "subway",
    "phonetic": "/'sʌbwei/",
    "root": "sub(在下面) + way(路)",
    "meaning": "地铁",
    "example": "I take the subway to work."
  },
  {
    "word": "motor cycle",
    "phonetic": "/'məutə 'saikl/",
    "root": "motor(发动机) + cycle(车)",
    "meaning": "摩托车",
    "example": "He rides a motor cycle."
  },
  {
    "word": "window",
    "phonetic": "/'windəu/",
    "root": "wind(风) + -ow(名词后缀)",
    "meaning": "窗户",
    "example": "Open the window, please."
  },
  {
    "word": "door",
    "phonetic": "/dɔ:/",
    "root": "door (门)",
    "meaning": "门",
    "example": "Close the door."
  },
  {
    "word": "desk",
    "phonetic": "/desk/",
    "root": "desk (课桌)",
    "meaning": "课桌",
    "example": "My book is on the desk."
  },
  {
    "word": "chair",
    "phonetic": "/tʃɛə/",
    "root": "chair (椅子)",
    "meaning": "椅子",
    "example": "Sit on the chair."
  },
  {
    "word": "bed",
    "phonetic": "/bed/",
    "root": "bed (床)",
    "meaning": "床",
    "example": "I go to bed at nine."
  },
  {
    "word": "computer",
    "phonetic": "/kəm'pju:tə/",
    "root": "compute(计算) + -er(工具)",
    "meaning": "计算机",
    "example": "I use the computer to study."
  },
  {
    "word": "board",
    "phonetic": "/bɔ:d/",
    "root": "board (写字板)",
    "meaning": "写字板",
    "example": "The teacher writes on the board."
  },
  {
    "word": "fan",
    "phonetic": "/fæn/",
    "root": "fan (风扇)",
    "meaning": "风扇",
    "example": "Turn on the fan."
  },
  {
    "word": "light",
    "phonetic": "/lait/",
    "root": "light (灯)",
    "meaning": "灯",
    "example": "Turn on the light."
  },
  {
    "word": "mirror",
    "phonetic": "/'mirə/",
    "root": "mirror (镜子)",
    "meaning": "镜子",
    "example": "I look in the mirror."
  },
  {
    "word": "picture",
    "phonetic": "/'piktʃə/",
    "root": "pict(画) + -ure(名词后缀)",
    "meaning": "图画",
    "example": "The picture is on the wall."
  },
  {
    "word": "photo",
    "phonetic": "/'fəutəu/",
    "root": "photo (照片，来自光)",
    "meaning": "照片",
    "example": "I take a photo of the flower."
  },
  {
    "word": "wall",
    "phonetic": "/wɔ:l/",
    "root": "wall (墙壁)",
    "meaning": "墙壁",
    "example": "The picture hangs on the wall."
  },
  {
    "word": "floor",
    "phonetic": "/flɔ:/",
    "root": "floor (地板)",
    "meaning": "地板",
    "example": "Sweep the floor, please."
  },
  {
    "word": "present",
    "phonetic": "/'preznt/",
    "root": "present (礼物)",
    "meaning": "/gift / gift / 礼物",
    "example": "I got a birthday present."
  },
  {
    "word": "walkman",
    "phonetic": "/'wɔ:kmən/",
    "root": "walk(走路) + man(人，随身听)",
    "meaning": "随身听",
    "example": "He listens with his walkman."
  },
  {
    "word": "lamp",
    "phonetic": "/læmp/",
    "root": "lamp (台灯)",
    "meaning": "台灯",
    "example": "Turn on the lamp."
  },
  {
    "word": "phone",
    "phonetic": "/fəun/",
    "root": "phon(声音) + -e",
    "meaning": "电话",
    "example": "Answer the phone, please."
  },
  {
    "word": "sofa",
    "phonetic": "/'səufə/",
    "root": "sofa (沙发)",
    "meaning": "沙发",
    "example": "The sofa is soft."
  },
  {
    "word": "shelf",
    "phonetic": "/ʃelf/",
    "root": "shelf (书架)",
    "meaning": "书架",
    "example": "The book is on the shelf."
  },
  {
    "word": "fridge",
    "phonetic": "/fridʒ/",
    "root": "fridge (冰箱)",
    "meaning": "冰箱",
    "example": "The milk is in the fridge."
  },
  {
    "word": "table",
    "phonetic": "/'teibl/",
    "root": "table (桌子)",
    "meaning": "桌子",
    "example": "The dishes are on the table."
  },
  {
    "word": "air-conditioner",
    "phonetic": "/ɛə kən'diʃənə/",
    "root": "air(空气) + condition(调节) + -er(工具)",
    "meaning": "空调",
    "example": "Turn on the air-conditioner."
  },
  {
    "word": "key",
    "phonetic": "/ki:/",
    "root": "key (钥匙)",
    "meaning": "钥匙",
    "example": "I open the door with a key."
  },
  {
    "word": "lock",
    "phonetic": "/lɔk/",
    "root": "lock (锁)",
    "meaning": "锁",
    "example": "Lock the door."
  },
  {
    "word": "plate",
    "phonetic": "/pleit/",
    "root": "plate (盘子)",
    "meaning": "盘子",
    "example": "The plate is on the table."
  },
  {
    "word": "knife",
    "phonetic": "/naif/",
    "root": "knife (刀)",
    "meaning": "刀",
    "example": "Cut it with a knife."
  },
  {
    "word": "fork",
    "phonetic": "/fɔ:k/",
    "root": "fork (叉)",
    "meaning": "叉",
    "example": "Eat with a fork."
  },
  {
    "word": "spoon",
    "phonetic": "/spu:n/",
    "root": "spoon (勺子)",
    "meaning": "勺子",
    "example": "Use a spoon for soup."
  },
  {
    "word": "chopsticks",
    "phonetic": "/'tʃɔpstiks/",
    "root": "chopstick(筷子) + -s(复数)",
    "meaning": "筷子",
    "example": "We eat with chopsticks."
  },
  {
    "word": "pot",
    "phonetic": "/pɔt/",
    "root": "pot (锅)",
    "meaning": "锅",
    "example": "The pot is on the stove."
  },
  {
    "word": "toy",
    "phonetic": "/tɔi/",
    "root": "toy (玩具)",
    "meaning": "玩具",
    "example": "The child plays with a toy."
  },
  {
    "word": "doll",
    "phonetic": "/dɔl/",
    "root": "doll (洋娃娃)",
    "meaning": "洋娃娃",
    "example": "The girl has a doll."
  },
  {
    "word": "ball",
    "phonetic": "/bɔ:l/",
    "root": "ball (球)",
    "meaning": "球",
    "example": "Throw me the ball."
  },
  {
    "word": "balloon",
    "phonetic": "/bə'lu:n/",
    "root": "balloon (气球)",
    "meaning": "气球",
    "example": "The balloon flies up."
  },
  {
    "word": "kite",
    "phonetic": "/kait/",
    "root": "kite (风筝)",
    "meaning": "风筝",
    "example": "I fly a kite in spring."
  },
  {
    "word": "jigsaw puzzle",
    "phonetic": "/'dʒigsɔ: 'pʌzl/",
    "root": "jigsaw(拼图) + puzzle(谜题)",
    "meaning": "拼图游戏",
    "example": "We play a jigsaw puzzle."
  },
  {
    "word": "box",
    "phonetic": "/bɔks/",
    "root": "box (盒子)",
    "meaning": "盒子",
    "example": "The box is full of toys."
  },
  {
    "word": "umbrella",
    "phonetic": "/ʌm'brelə/",
    "root": "umbrella (伞)",
    "meaning": "伞",
    "example": "Take an umbrella, it is raining."
  },
  {
    "word": "zipper",
    "phonetic": "/'zipə/",
    "root": "zipper (拉链)",
    "meaning": "拉链",
    "example": "The zipper is broken."
  },
  {
    "word": "violin",
    "phonetic": "/,vaiə'lin/",
    "root": "violin (小提琴)",
    "meaning": "小提琴",
    "example": "She plays the violin."
  },
  {
    "word": "nest",
    "phonetic": "/nest/",
    "root": "nest (鸟窝)",
    "meaning": "鸟窝",
    "example": "The bird has a nest."
  },
  {
    "word": "hole",
    "phonetic": "/həul/",
    "root": "hole (洞)",
    "meaning": "洞",
    "example": "There is a hole in the wall."
  },
  {
    "word": "toothbrush",
    "phonetic": "/'tu:θbrʌʃ/",
    "root": "tooth(牙) + brush(刷)",
    "meaning": "牙刷",
    "example": "I brush my teeth with a toothbrush."
  },
  {
    "word": "menu",
    "phonetic": "/'menju:/",
    "root": "menu (菜单)",
    "meaning": "菜单",
    "example": "Let me look at the menu."
  },
  {
    "word": "e-card",
    "phonetic": "/kɑ:d/",
    "root": "e-(电子) + card(卡片)",
    "meaning": "电子卡片",
    "example": "I sent an e-card to my friend."
  },
  {
    "word": "e-mail",
    "phonetic": "/meil/",
    "root": "e-(电子) + mail(邮件)",
    "meaning": "电子邮件",
    "example": "Send me an e-mail."
  },
  {
    "word": "money",
    "phonetic": "/'mʌni/",
    "root": "money (钱)",
    "meaning": "钱",
    "example": "I need some money."
  },
  {
    "word": "traffic light",
    "phonetic": "/'træfik lait/",
    "root": "traffic(交通) + light(灯)",
    "meaning": "交通灯",
    "example": "Stop at the red traffic light."
  },
  {
    "word": "medicine",
    "phonetic": "/'medisin/",
    "root": "medic(医疗) + -ine(名词后缀)",
    "meaning": "药",
    "example": "Take your medicine on time."
  },
  {
    "word": "home",
    "phonetic": "/həum/",
    "root": "home (家)",
    "meaning": "家",
    "example": "I go home at five."
  },
  {
    "word": "room",
    "phonetic": "/ru:m/",
    "root": "room (房间)",
    "meaning": "房间",
    "example": "My room is clean."
  },
  {
    "word": "bedroom",
    "phonetic": "/'bedrum/",
    "root": "bed(床) + room(房间)",
    "meaning": "卧室",
    "example": "I sleep in my bedroom."
  },
  {
    "word": "bathroom",
    "phonetic": "/'bæθrum/",
    "root": "bath(洗澡) + room(房间)",
    "meaning": "卫生间",
    "example": "The bathroom is next to my room."
  },
  {
    "word": "living room",
    "phonetic": "/'liviŋ ru:m/",
    "root": "living(生活) + room(房间)",
    "meaning": "起居室/客厅",
    "example": "We watch TV in the living room."
  },
  {
    "word": "kitchen",
    "phonetic": "/'kitʃin/",
    "root": "kitchen (厨房)",
    "meaning": "厨房",
    "example": "My mother cooks in the kitchen."
  },
  {
    "word": "classroom",
    "phonetic": "/'klɑ:srum/",
    "root": "class(班级) + room(房间)",
    "meaning": "教室",
    "example": "We study in the classroom."
  },
  {
    "word": "school",
    "phonetic": "/sku:l/",
    "root": "school (学校)",
    "meaning": "学校",
    "example": "I go to school by bus."
  },
  {
    "word": "park",
    "phonetic": "/pɑ:k/",
    "root": "park (公园)",
    "meaning": "公园",
    "example": "We play in the park."
  },
  {
    "word": "library",
    "phonetic": "/'laibrəri/",
    "root": "libr(书) + -ary(场所)",
    "meaning": "图书馆",
    "example": "I read books in the library."
  },
  {
    "word": "post office",
    "phonetic": "/pəust 'ɔ:fis/",
    "root": "post(邮政) + office(办公室)",
    "meaning": "邮政局",
    "example": "I buy stamps at the post office."
  },
  {
    "word": "cinema",
    "phonetic": "/'sinimə/",
    "root": "cine(电影) + -ma(场所)",
    "meaning": "电影院",
    "example": "We go to the cinema on Sunday."
  },
  {
    "word": "bookstore",
    "phonetic": "/'bukstɔ:/",
    "root": "book(书) + store(商店)",
    "meaning": "书店",
    "example": "I bought a book at the bookstore."
  },
  {
    "word": "farm",
    "phonetic": "/fɑ:m/",
    "root": "farm (农场)",
    "meaning": "农场",
    "example": "The cows live on the farm."
  },
  {
    "word": "zoo",
    "phonetic": "/zu:/",
    "root": "zoo (动物园)",
    "meaning": "动物园",
    "example": "We see animals at the zoo."
  },
  {
    "word": "garden",
    "phonetic": "/'gɑ:dn/",
    "root": "garden (花园)",
    "meaning": "花园",
    "example": "The flowers grow in the garden."
  },
  {
    "word": "playground",
    "phonetic": "/'pleigraund/",
    "root": "play(玩) + ground(场地)",
    "meaning": "操场",
    "example": "We run on the playground."
  },
  {
    "word": "canteen",
    "phonetic": "/kæn'ti:n/",
    "root": "canteen (餐厅)",
    "meaning": "餐厅",
    "example": "We eat lunch in the canteen."
  },
  {
    "word": "gym",
    "phonetic": "/dʒim/",
    "root": "gym (体育馆)",
    "meaning": "体育馆",
    "example": "We play basketball in the gym."
  },
  {
    "word": "washroom",
    "phonetic": "/'wɔʃrum/",
    "root": "wash(洗) + room(房间)",
    "meaning": "盥洗室",
    "example": "The washroom is over there."
  },
  {
    "word": "art room",
    "phonetic": "/ɑ:t ru:m/",
    "root": "art(美术) + room(房间)",
    "meaning": "美术室",
    "example": "We draw in the art room."
  },
  {
    "word": "computer room",
    "phonetic": "/kəm'pju:tə/",
    "root": "computer(电脑) + room(房间)",
    "meaning": "电脑房",
    "example": "We use computers in the computer room."
  },
  {
    "word": "music room",
    "phonetic": "/'mju:zik/",
    "root": "music(音乐) + room(房间)",
    "meaning": "音乐教室",
    "example": "We sing in the music room."
  },
  {
    "word": "flat",
    "phonetic": "/flæt/",
    "root": "flat (公寓)",
    "meaning": "公寓",
    "example": "They live in a flat."
  },
  {
    "word": "company",
    "phonetic": "/'kʌmpəni/",
    "root": "company (公司)",
    "meaning": "公司",
    "example": "My father works in a company."
  },
  {
    "word": "factory",
    "phonetic": "/'fæktəri/",
    "root": "fact(做) + -ory(场所)",
    "meaning": "工厂",
    "example": "The factory makes cars."
  },
  {
    "word": "pet shop",
    "phonetic": "/pet ʃɔp/",
    "root": "pet(宠物) + shop(商店)",
    "meaning": "宠物店",
    "example": "I saw a puppy at the pet shop."
  },
  {
    "word": "the great wall",
    "phonetic": "/greit wɔ:l/",
    "root": "great(伟大的) + wall(墙)",
    "meaning": "长城",
    "example": "The Great Wall is very long."
  },
  {
    "word": "supermarket",
    "phonetic": "/'sju:pə,mɑ:kit/",
    "root": "super(超级) + market(市场)",
    "meaning": "超市",
    "example": "We buy food at the supermarket."
  },
  {
    "word": "bank",
    "phonetic": "/bæŋk/",
    "root": "bank (银行)",
    "meaning": "银行",
    "example": "I keep money in the bank."
  },
  {
    "word": "country",
    "phonetic": "/'kʌntri/",
    "root": "country (乡村/国家)",
    "meaning": "乡村",
    "example": "China is a big country."
  },
  {
    "word": "village",
    "phonetic": "/'vilidʒ/",
    "root": "village (村庄)",
    "meaning": "村庄",
    "example": "My grandparents live in a village."
  },
  {
    "word": "city",
    "phonetic": "/'siti/",
    "root": "city (城市)",
    "meaning": "城市",
    "example": "Shanghai is a big city."
  },
  {
    "word": "cold",
    "phonetic": "/kəuld/",
    "root": "cold (冷的)",
    "meaning": "冷的",
    "example": "It is cold today."
  },
  {
    "word": "hot",
    "phonetic": "/hɔt/",
    "root": "hot (热的)",
    "meaning": "热的",
    "example": "The soup is hot."
  },
  {
    "word": "warm",
    "phonetic": "/wɔ:m/",
    "root": "warm (温暖的)",
    "meaning": "温暖的",
    "example": "The room is warm."
  },
  {
    "word": "cool",
    "phonetic": "/ku:l/",
    "root": "cool (凉爽的)",
    "meaning": "凉爽的",
    "example": "The wind is cool."
  },
  {
    "word": "snowy",
    "phonetic": "/snəui/",
    "root": "snow(雪) + -y(形容词后缀)",
    "meaning": "下雪的",
    "example": "It is snowy in winter."
  },
  {
    "word": "sunny",
    "phonetic": "/'sʌni/",
    "root": "sun(太阳) + -ny(形容词后缀)",
    "meaning": "晴朗的",
    "example": "It is sunny today."
  },
  {
    "word": "rainy",
    "phonetic": "/'reini/",
    "root": "rain(雨) + -y(形容词后缀)",
    "meaning": "下雨",
    "example": "It is a rainy day."
  },
  {
    "word": "windy",
    "phonetic": "/'windi/",
    "root": "wind(风) + -y(形容词后缀)",
    "meaning": "刮风的",
    "example": "It is windy outside."
  },
  {
    "word": "cloudy",
    "phonetic": "/'klaudi/",
    "root": "cloud(云) + -y(形容词后缀)",
    "meaning": "多云的",
    "example": "The sky is cloudy."
  },
  {
    "word": "weather report",
    "phonetic": "/'weðə ri'pɔ:t/",
    "root": "weather(天气) + report(报道)",
    "meaning": "天气预报",
    "example": "I watch the weather report."
  },
  {
    "word": "river",
    "phonetic": "/'rivə/",
    "root": "river (河流)",
    "meaning": "河流",
    "example": "The river is long."
  },
  {
    "word": "lake",
    "phonetic": "/leik/",
    "root": "lake (湖泊)",
    "meaning": "湖泊",
    "example": "The lake is beautiful."
  },
  {
    "word": "stream",
    "phonetic": "/stri:m/",
    "root": "stream (小溪)",
    "meaning": "小溪",
    "example": "A small stream runs by the house."
  },
  {
    "word": "forest",
    "phonetic": "/'fɔrist/",
    "root": "forest (森林)",
    "meaning": "森林",
    "example": "Many animals live in the forest."
  },
  {
    "word": "path",
    "phonetic": "/pɑ:θ/",
    "root": "path (小路)",
    "meaning": "小路",
    "example": "Walk along the path."
  },
  {
    "word": "road",
    "phonetic": "/rəud/",
    "root": "road (马路)",
    "meaning": "马路",
    "example": "The road is wide."
  },
  {
    "word": "house",
    "phonetic": "/rəud/",
    "root": "house (房子)",
    "meaning": "房子",
    "example": "They live in a big house."
  },
  {
    "word": "building",
    "phonetic": "/'bildiŋ/",
    "root": "build(建造) + -ing(名词后缀)",
    "meaning": "建筑物",
    "example": "The building is tall."
  },
  {
    "word": "cloud",
    "phonetic": "/klaud/",
    "root": "cloud (云)",
    "meaning": "云",
    "example": "The cloud is white."
  },
  {
    "word": "sun",
    "phonetic": "/sʌn/",
    "root": "sun (太阳)",
    "meaning": "太阳",
    "example": "The sun is bright."
  },
  {
    "word": "mountain",
    "phonetic": "/'mauntin/",
    "root": "mountain (大山)",
    "meaning": "大山",
    "example": "The mountain is very high."
  },
  {
    "word": "sky",
    "phonetic": "/skai/",
    "root": "sky (天空)",
    "meaning": "天空",
    "example": "The sky is blue."
  },
  {
    "word": "rainbow",
    "phonetic": "/'reinbəu/",
    "root": "rain(雨) + bow(弓)",
    "meaning": "彩虹",
    "example": "A rainbow appears after the rain."
  },
  {
    "word": "wind",
    "phonetic": "/waind/",
    "root": "wind (风)",
    "meaning": "风",
    "example": "The wind is strong."
  },
  {
    "word": "air",
    "phonetic": "/ɛə/",
    "root": "air (空气)",
    "meaning": "空气",
    "example": "The air is fresh."
  },
  {
    "word": "flower",
    "phonetic": "/'flauə/",
    "root": "flower (花)",
    "meaning": "花",
    "example": "The flower smells sweet."
  },
  {
    "word": "grass",
    "phonetic": "/grɑ:s/",
    "root": "grass (草)",
    "meaning": "草",
    "example": "The grass is green."
  },
  {
    "word": "tree",
    "phonetic": "/tri:/",
    "root": "tree (树)",
    "meaning": "树",
    "example": "The tree is tall."
  },
  {
    "word": "seed",
    "phonetic": "/si:d/",
    "root": "seed (种子)",
    "meaning": "种子",
    "example": "Plant the seed in the soil."
  },
  {
    "word": "leaf",
    "phonetic": "/li:f/",
    "root": "leaf (树叶)",
    "meaning": "树叶",
    "example": "The leaf is green."
  },
  {
    "word": "plant",
    "phonetic": "/plɑ:nt/",
    "root": "plant (植物)",
    "meaning": "植物",
    "example": "Water the plant every day."
  },
  {
    "word": "rose",
    "phonetic": "/rəuz/",
    "root": "rose (玫瑰)",
    "meaning": "玫瑰",
    "example": "The rose is red."
  },
  {
    "word": "monday",
    "phonetic": "/'mʌndei/",
    "root": "Moon(月) + day(日，月亮之日)",
    "meaning": "周一",
    "example": "We have school on Monday."
  },
  {
    "word": "tuesday",
    "phonetic": "/'tju:zdi/",
    "root": "Tiw(战神) + day(日)",
    "meaning": "周二",
    "example": "Tuesday comes after Monday."
  },
  {
    "word": "wednesday",
    "phonetic": "/wenzdi/",
    "root": "Woden(主神) + day(日)",
    "meaning": "周三",
    "example": "We have English on Wednesday."
  },
  {
    "word": "thursday",
    "phonetic": "/'θə:zdi/",
    "root": "Thor(雷神) + day(日)",
    "meaning": "周四",
    "example": "Thursday is my favourite day."
  },
  {
    "word": "friday",
    "phonetic": "/'fraidi/",
    "root": "Frigg(女神) + day(日)",
    "meaning": "周五",
    "example": "We clean the room on Friday."
  },
  {
    "word": "saturday",
    "phonetic": "/'sætədi/",
    "root": "Saturn(土星) + day(日)",
    "meaning": "周六",
    "example": "We play games on Saturday."
  },
  {
    "word": "sunday",
    "phonetic": "/'sʌndi/",
    "root": "Sun(太阳) + day(日)",
    "meaning": "周日",
    "example": "Sunday is the first day of the week."
  },
  {
    "word": "weekend",
    "phonetic": "/'wi:k'end/",
    "root": "week(周) + end(末尾)",
    "meaning": "周末",
    "example": "We rest on the weekend."
  },
  {
    "word": "autumn",
    "phonetic": "/'ɔ:təm/",
    "root": "autumn (秋天)",
    "meaning": "秋天英fall/fɔ:/美语秋天",
    "example": "Leaves fall in autumn."
  },
  {
    "word": "south",
    "phonetic": "/sauθ/",
    "root": "south (南)",
    "meaning": "南",
    "example": "Birds fly south in winter."
  },
  {
    "word": "north",
    "phonetic": "/nɔ:θ/",
    "root": "north (北)",
    "meaning": "北",
    "example": "The wind comes from the north."
  },
  {
    "word": "east",
    "phonetic": "/i:st/",
    "root": "east (东)",
    "meaning": "东",
    "example": "The sun rises in the east."
  },
  {
    "word": "west",
    "phonetic": "/west/",
    "root": "west (西)",
    "meaning": "西",
    "example": "The sun sets in the west."
  },
  {
    "word": "left",
    "phonetic": "/left/",
    "root": "left (左)",
    "meaning": "左",
    "example": "Turn left at the corner."
  },
  {
    "word": "right",
    "phonetic": "/rait/",
    "root": "right (右)",
    "meaning": "右",
    "example": "Turn right, please."
  },
  {
    "word": "have a fever",
    "phonetic": "/'fi:və/",
    "root": "have(有) + fever(发烧)",
    "meaning": "发高烧",
    "example": "He has a fever today."
  },
  {
    "word": "hurt",
    "phonetic": "/hə:t/",
    "root": "hurt (疼痛)",
    "meaning": "疼痛",
    "example": "My leg hurts."
  },
  {
    "word": "have a cold",
    "phonetic": "/kəuld/",
    "root": "have(有) + cold(感冒)",
    "meaning": "伤风",
    "example": "I have a cold."
  },
  {
    "word": "have a toothache",
    "phonetic": "/'tu:θei/",
    "root": "tooth(牙) + ache(痛)",
    "meaning": "牙疼",
    "example": "She has a toothache."
  },
  {
    "word": "have a headache",
    "phonetic": "/'hedeik/",
    "root": "head(头) + ache(痛)",
    "meaning": "头疼",
    "example": "He has a headache."
  },
  {
    "word": "have a sore throat",
    "phonetic": "/sɔ: θrəut/",
    "root": "sore(疼痛) + throat(喉咙)",
    "meaning": "喉咙疼",
    "example": "I have a sore throat."
  },
  {
    "word": "have a stomachache",
    "phonetic": "/'stʌməkeik/",
    "root": "stomach(胃) + ache(痛)",
    "meaning": "胃痛",
    "example": "She has a stomachache."
  },
  {
    "word": "hundred",
    "phonetic": "/'hʌndrəd/",
    "root": "hundred (一百)",
    "meaning": "一百",
    "example": "There are a hundred students."
  },
  {
    "word": "small",
    "phonetic": "/smɔ:/",
    "root": "small (小的)",
    "meaning": "小的",
    "example": "The mouse is small."
  },
  {
    "word": "long",
    "phonetic": "/lɔŋ/",
    "root": "long (长的)",
    "meaning": "长的",
    "example": "The river is long."
  },
  {
    "word": "tall",
    "phonetic": "/tɔ:l/",
    "root": "tall (高的)",
    "meaning": "高的",
    "example": "The tree is tall."
  },
  {
    "word": "short",
    "phonetic": "/ʃɔ:t/",
    "root": "short (短的)",
    "meaning": "短的",
    "example": "The pencil is short."
  },
  {
    "word": "old",
    "phonetic": "/əuld/",
    "root": "old (老的)",
    "meaning": "老的",
    "example": "My grandfather is old."
  },
  {
    "word": "strong",
    "phonetic": "/strɔŋ/",
    "root": "strong (强壮的)",
    "meaning": "强壮的",
    "example": "The horse is strong."
  },
  {
    "word": "thin",
    "phonetic": "/θin/",
    "root": "thin (瘦的)",
    "meaning": "瘦的",
    "example": "The cat is thin."
  },
  {
    "word": "active",
    "phonetic": "/'æktiv/",
    "root": "act(行动) + -ive(形容词后缀)",
    "meaning": "积极的",
    "example": "She is active in class."
  },
  {
    "word": "quiet",
    "phonetic": "/'kwaiət/",
    "root": "quiet (安静的)",
    "meaning": "安静的",
    "example": "Be quiet in the library."
  },
  {
    "word": "nice",
    "phonetic": "/nais/",
    "root": "nice (好的)",
    "meaning": "好的",
    "example": "She is a nice girl."
  },
  {
    "word": "kind",
    "phonetic": "/kaind/",
    "root": "kind (善良的)",
    "meaning": "善良的",
    "example": "He is kind to us."
  },
  {
    "word": "smart",
    "phonetic": "/smɑ:t/",
    "root": "smart (聪明的)",
    "meaning": "聪明的",
    "example": "The smart boy answers well."
  },
  {
    "word": "sweet",
    "phonetic": "/swi:t/",
    "root": "sweet (甜的)",
    "meaning": "甜的",
    "example": "The candy is sweet."
  },
  {
    "word": "salty",
    "phonetic": "/'sɔ:lti/",
    "root": "salt(盐) + -y(形容词后缀)",
    "meaning": "咸的",
    "example": "The soup is salty."
  },
  {
    "word": "sour",
    "phonetic": "/'sauə/",
    "root": "sour (酸的)",
    "meaning": "酸的",
    "example": "The lemon is sour."
  },
  {
    "word": "fresh",
    "phonetic": "/freʃ/",
    "root": "fresh (新鲜的)",
    "meaning": "新鲜",
    "example": "The air is fresh."
  },
  {
    "word": "favourite",
    "phonetic": "/'feivəri t/",
    "root": "favour(喜爱) + -ite(最…的)",
    "meaning": "最喜欢的",
    "example": "Blue is my favourite colour."
  },
  {
    "word": "clean",
    "phonetic": "/kli:n/",
    "root": "clean (干净的)",
    "meaning": "干净的",
    "example": "Keep your room clean."
  },
  {
    "word": "ired",
    "phonetic": "/'taiəd/",
    "root": "tired (累的)",
    "meaning": "累的",
    "example": "I am tired after school."
  },
  {
    "word": "excited",
    "phonetic": "/ik'saitid/",
    "root": "excite(使兴奋) + -ed(形容词后缀)",
    "meaning": "兴奋的",
    "example": "We are excited about the trip."
  },
  {
    "word": "angry",
    "phonetic": "/'æŋgri/",
    "root": "angry (生气的)",
    "meaning": "生气的",
    "example": "He is angry with me."
  },
  {
    "word": "happy",
    "phonetic": "/'hæpi/",
    "root": "hap(运气) + -py(形容词后缀)",
    "meaning": "高兴的",
    "example": "She is very happy."
  },
  {
    "word": "bored",
    "phonetic": "/bɔ:d/",
    "root": "bore(使无聊) + -ed(形容词后缀)",
    "meaning": "无聊的",
    "example": "I am bored at home."
  },
  {
    "word": "sad",
    "phonetic": "/sæd/",
    "root": "sad (难过的)",
    "meaning": "难过的",
    "example": "He looks sad."
  },
  {
    "word": "fine",
    "phonetic": "/fain/",
    "root": "fine (好的)",
    "meaning": "好的",
    "example": "I am fine, thank you."
  },
  {
    "word": "great",
    "phonetic": "/greit/",
    "root": "great (棒的)",
    "meaning": "棒的",
    "example": "That is a great idea."
  },
  {
    "word": "heavy",
    "phonetic": "/'hevi/",
    "root": "heavy (重的)",
    "meaning": "重的",
    "example": "The box is heavy."
  },
  {
    "word": "new",
    "phonetic": "/nju:/",
    "root": "new (新的)",
    "meaning": "新的",
    "example": "I have a new bag."
  },
  {
    "word": "fat",
    "phonetic": "/fæt/",
    "root": "fat (胖的)",
    "meaning": "胖的",
    "example": "The pig is fat."
  },
  {
    "word": "hungry",
    "phonetic": "/'hʌŋgri/",
    "root": "hungry (饿的)",
    "meaning": "饿的",
    "example": "I am hungry."
  },
  {
    "word": "cute",
    "phonetic": "/kju:t/",
    "root": "cute (可爱的)",
    "meaning": "可爱的",
    "example": "The puppy is cute."
  },
  {
    "word": "little",
    "phonetic": "/'litl/",
    "root": "little (小的)",
    "meaning": "小的",
    "example": "The little girl is crying."
  },
  {
    "word": "beautiful",
    "phonetic": "/'bju:təfəl/",
    "root": "beauty(美) + -ful(形容词后缀)",
    "meaning": "漂亮的",
    "example": "The flower is beautiful."
  },
  {
    "word": "colourful",
    "phonetic": "/'kʌləful/",
    "root": "colour(颜色) + -ful(形容词后缀)",
    "meaning": "五颜六色的",
    "example": "The garden is colourful."
  },
  {
    "word": "pretty",
    "phonetic": "/'priti/",
    "root": "pretty (漂亮的)",
    "meaning": "漂亮的",
    "example": "She is very pretty."
  },
  {
    "word": "cheap",
    "phonetic": "/tʃi:p/",
    "root": "cheap (便宜的)",
    "meaning": "便宜的",
    "example": "This toy is cheap."
  },
  {
    "word": "expensive",
    "phonetic": "/iks'pensiv/",
    "root": "expense(花费) + -ive(形容词后缀)",
    "meaning": "贵的",
    "example": "The car is expensive."
  },
  {
    "word": "juicy",
    "phonetic": "/'dʒu:si/",
    "root": "juice(汁) + -y(形容词后缀)",
    "meaning": "有汁的",
    "example": "The peach is juicy."
  },
  {
    "word": "healthy",
    "phonetic": "/'helθi/",
    "root": "health(健康) + -y(形容词后缀)",
    "meaning": "健康的",
    "example": "Vegetables are healthy."
  },
  {
    "word": "helpful",
    "phonetic": "/'helpfəl/",
    "root": "help(帮助) + -ful(形容词后缀)",
    "meaning": "有帮助的",
    "example": "He is very helpful."
  },
  {
    "word": "high",
    "phonetic": "/hai/",
    "root": "high (高的)",
    "meaning": "高的",
    "example": "The mountain is high."
  },
  {
    "word": "easy",
    "phonetic": "/'i:zi/",
    "root": "easy (简单的)",
    "meaning": "简单的",
    "example": "This question is easy."
  },
  {
    "word": "proud",
    "phonetic": "/praud/",
    "root": "proud (骄傲的)",
    "meaning": "骄傲的",
    "example": "I am proud of you."
  },
  {
    "word": "under",
    "phonetic": "/'ʌndə/",
    "root": "under (在…下面)",
    "meaning": "在……下面",
    "example": "The cat is under the table."
  },
  {
    "word": "near",
    "phonetic": "/niə/",
    "root": "near (在…附近)",
    "meaning": "在……附近",
    "example": "My house is near the school."
  },
  {
    "word": "behind",
    "phonetic": "/bi'haind/",
    "root": "behind (在…后面)",
    "meaning": "在……后面",
    "example": "The garden is behind the house."
  },
  {
    "word": "over",
    "phonetic": "/'əuvə/",
    "root": "over (在…上面)",
    "meaning": "悬在……上面",
    "example": "The plane flies over the city."
  },
  {
    "word": "in front of",
    "phonetic": "/frʌnt/",
    "root": "in(在) + front(前面) + of",
    "meaning": "在……前面",
    "example": "The car is in front of the house."
  },
  {
    "word": "i",
    "phonetic": "/ai/",
    "root": "i (我)",
    "meaning": "我 we/wi:/我们",
    "example": "I am a student."
  },
  {
    "word": "you",
    "phonetic": "/ju:/",
    "root": "you (你/你们)",
    "meaning": "你你们",
    "example": "You are my friend."
  },
  {
    "word": "he",
    "phonetic": "/hi:/",
    "root": "he (他)",
    "meaning": "他 she/ʃi:/她 it/it/它",
    "example": "He is my brother."
  },
  {
    "word": "they",
    "phonetic": "/ðei/",
    "root": "they (他们)",
    "meaning": "他们",
    "example": "They are my classmates."
  },
  {
    "word": "my",
    "phonetic": "/mai/",
    "root": "my (我的)",
    "meaning": "我的",
    "example": "This is my book."
  },
  {
    "word": "our",
    "phonetic": "/'auə/",
    "root": "our (我们的)",
    "meaning": "我们的",
    "example": "This is our classroom."
  },
  {
    "word": "your",
    "phonetic": "/juə/",
    "root": "your (你的/你们的)",
    "meaning": "你的你们的",
    "example": "Is this your pen?"
  },
  {
    "word": "his",
    "phonetic": "/hiz/",
    "root": "his (他的)",
    "meaning": "他的",
    "example": "That is his bag."
  },
  {
    "word": "her",
    "phonetic": "/hə:/",
    "root": "her (她的)",
    "meaning": "她的",
    "example": "This is her ruler."
  },
  {
    "word": "play",
    "phonetic": "/plei/",
    "root": "play (玩)",
    "meaning": "玩",
    "example": "We play football after school."
  },
  {
    "word": "swim",
    "phonetic": "/swim/",
    "root": "swim (游泳)",
    "meaning": "游泳",
    "example": "I swim in summer."
  },
  {
    "word": "skate",
    "phonetic": "/skeit/",
    "root": "skate (溜冰)",
    "meaning": "溜冰",
    "example": "She can skate on ice."
  },
  {
    "word": "jump",
    "phonetic": "/dʒʌmp/",
    "root": "jump (跳)",
    "meaning": "跳",
    "example": "The cat can jump high."
  },
  {
    "word": "walk",
    "phonetic": "/wɔ:k/",
    "root": "walk (走)",
    "meaning": "走",
    "example": "I walk to school."
  },
  {
    "word": "run",
    "phonetic": "/rʌn/",
    "root": "run (跑)",
    "meaning": "跑",
    "example": "He runs fast."
  },
  {
    "word": "fight",
    "phonetic": "/fait/",
    "root": "fight (打架)",
    "meaning": "打架",
    "example": "Do not fight with others."
  },
  {
    "word": "swing",
    "phonetic": "/swiŋ/",
    "root": "swing (荡秋千)",
    "meaning": "荡秋千",
    "example": "The children swing in the park."
  },
  {
    "word": "eat",
    "phonetic": "/i:t/",
    "root": "eat (吃)",
    "meaning": "吃",
    "example": "I eat an apple."
  },
  {
    "word": "like",
    "phonetic": "/laik/",
    "root": "like (喜欢)",
    "meaning": "喜欢",
    "example": "I like music."
  },
  {
    "word": "buy",
    "phonetic": "/bai/",
    "root": "buy (买)",
    "meaning": "买",
    "example": "I want to buy a book."
  },
  {
    "word": "take",
    "phonetic": "/teik/",
    "root": "take (拿/拍)",
    "meaning": "拍（照）带",
    "example": "Take a photo, please."
  },
  {
    "word": "live",
    "phonetic": "/liv/",
    "root": "live (居住)",
    "meaning": "居住",
    "example": "They live in the city."
  },
  {
    "word": "teach",
    "phonetic": "/ti:tʃ/",
    "root": "teach (教)",
    "meaning": "教",
    "example": "She teaches English."
  },
  {
    "word": "go",
    "phonetic": "/gəu/",
    "root": "go (去)",
    "meaning": "去",
    "example": "Let us go home."
  },
  {
    "word": "study",
    "phonetic": "/'stʌdi/",
    "root": "study (学习)",
    "meaning": "学习",
    "example": "I study English every day."
  },
  {
    "word": "learn",
    "phonetic": "/lə:n/",
    "root": "learn (学习)",
    "meaning": "学习",
    "example": "We learn new words."
  },
  {
    "word": "sing",
    "phonetic": "/siŋ/",
    "root": "sing (唱歌)",
    "meaning": "唱歌",
    "example": "She sings well."
  },
  {
    "word": "dance",
    "phonetic": "/dɑ:ns/",
    "root": "dance (跳舞)",
    "meaning": "跳舞",
    "example": "They dance at the party."
  },
  {
    "word": "row",
    "phonetic": "/rəu/",
    "root": "row (划)",
    "meaning": "划",
    "example": "We row a boat on the lake."
  },
  {
    "word": "watch tv",
    "phonetic": "/wɔtʃ/",
    "root": "watch(看) + TV(电视)",
    "meaning": "看电视",
    "example": "We watch TV at night."
  },
  {
    "word": "cook the meals",
    "phonetic": "/kuk mi:l/",
    "root": "cook(煮) + meals(饭)",
    "meaning": "烧菜",
    "example": "My mother cooks the meals."
  },
  {
    "word": "water the flowers",
    "phonetic": "/'flauə/",
    "root": "water(浇水) + flowers(花)",
    "meaning": "浇花",
    "example": "I water the flowers every day."
  },
  {
    "word": "sweep the floor",
    "phonetic": "/swi:p flɔ:/",
    "root": "sweep(扫) + floor(地板)",
    "meaning": "拖地",
    "example": "Please sweep the floor."
  },
  {
    "word": "clean the bedroom",
    "phonetic": "/kli:n 'bedrum/",
    "root": "clean(打扫) + bedroom(卧室)",
    "meaning": "打扫房间make the bed铺床叠被",
    "example": "I clean the bedroom on Sunday."
  },
  {
    "word": "set the table",
    "phonetic": "/'teibl/",
    "root": "set(摆放) + table(餐桌)",
    "meaning": "摆餐桌",
    "example": "Help me set the table."
  },
  {
    "word": "wash the clothes",
    "phonetic": "/wɔʃ kləuðz/",
    "root": "wash(洗) + clothes(衣服)",
    "meaning": "洗衣服",
    "example": "I wash the clothes on Saturday."
  },
  {
    "word": "wash the dishes",
    "phonetic": "/diʃ/",
    "root": "wash(洗) + dishes(盘子)",
    "meaning": "洗盘子",
    "example": "I wash the dishes after dinner."
  },
  {
    "word": "use a computer",
    "phonetic": "/kəm'pju:tə/",
    "root": "use(使用) + computer(电脑)",
    "meaning": "用电脑",
    "example": "We use a computer in class."
  },
  {
    "word": "eat breakfast",
    "phonetic": "/i:t 'brekfəst/",
    "root": "eat(吃) + breakfast(早餐)",
    "meaning": "吃早餐",
    "example": "I eat breakfast at seven."
  },
  {
    "word": "eat dinner",
    "phonetic": "/'dinə/",
    "root": "eat(吃) + dinner(晚餐)",
    "meaning": "吃晚饭",
    "example": "We eat dinner together."
  },
  {
    "word": "climb mountains",
    "phonetic": "/klaim  'mauntins/",
    "root": "climb(爬) + mountains(山)",
    "meaning": "爬山",
    "example": "We climb mountains in autumn."
  },
  {
    "word": "play the piano",
    "phonetic": "/pi'ænəu/",
    "root": "play(弹) + piano(钢琴)",
    "meaning": "弹钢琴",
    "example": "She plays the piano well."
  },
  {
    "word": "go hiking",
    "phonetic": "/haik/",
    "root": "go(去) + hiking(远足)",
    "meaning": "去远足",
    "example": "We go hiking on weekends."
  },
  {
    "word": "fly kites",
    "phonetic": "/flai kaits/",
    "root": "fly(放) + kites(风筝)",
    "meaning": "放风筝",
    "example": "The children fly kites in spring."
  },
  {
    "word": "plant trees",
    "phonetic": "/plɑ:nt tri:z/",
    "root": "plant(种植) + trees(树)",
    "meaning": "植树",
    "example": "We plant trees in March."
  },
  {
    "word": "draw pictures",
    "phonetic": "/drɔ: 'piktʃəz/",
    "root": "draw(画) + pictures(图画)",
    "meaning": "画画",
    "example": "She likes to draw pictures."
  },
  {
    "word": "cook dinner",
    "phonetic": "/kuk 'dinə/",
    "root": "cook(煮) + dinner(晚餐)",
    "meaning": "烧晚饭",
    "example": "Dad cooks dinner today."
  },
  {
    "word": "answer the phone",
    "phonetic": "/'ɑ:nsə fəun/",
    "root": "answer(接) + phone(电话)",
    "meaning": "接电话",
    "example": "Please answer the phone."
  },
  {
    "word": "listen to music",
    "phonetic": "/'lisn 'mju:zik/",
    "root": "listen(听) + music(音乐)",
    "meaning": "听音乐",
    "example": "I listen to music at night."
  },
  {
    "word": "write a letter",
    "phonetic": "/rait 'letə/",
    "root": "write(写) + letter(信)",
    "meaning": "写信",
    "example": "I write a letter to my friend."
  },
  {
    "word": "drink water",
    "phonetic": "/driŋk 'wɔ:tə/",
    "root": "drink(喝) + water(水)",
    "meaning": "喝水",
    "example": "Drink more water."
  },
  {
    "word": "take pictures",
    "phonetic": "/teik 'piktʃə/",
    "root": "take(拍) + pictures(照片)",
    "meaning": "拍照片",
    "example": "We take pictures on the trip."
  },
  {
    "word": "pick up leaves",
    "phonetic": "/pik ʌp li:vz/",
    "root": "pick(捡) + leaves(树叶)",
    "meaning": "摘树叶",
    "example": "The children pick up leaves."
  },
  {
    "word": "write a report",
    "phonetic": "/rait ri'pɔ:t/",
    "root": "write(写) + report(报告)",
    "meaning": "写报告",
    "example": "I write a report for class."
  },
  {
    "word": "play chess",
    "phonetic": "/tʃes/",
    "root": "play(下) + chess(棋)",
    "meaning": "下棋",
    "example": "My grandpa likes to play chess."
  },
  {
    "word": "have a picnic",
    "phonetic": "/'piknik/",
    "root": "have(进行) + picnic(野餐)",
    "meaning": "野餐",
    "example": "We have a picnic in the park."
  },
  {
    "word": "ride a bike",
    "phonetic": "/raid baik/",
    "root": "ride(骑) + bike(自行车)",
    "meaning": "骑自行车",
    "example": "I ride a bike to school."
  },
  {
    "word": "play the violin",
    "phonetic": "/,vaiə'lin/",
    "root": "play(拉) + violin(小提琴)",
    "meaning": "拉小提琴",
    "example": "He plays the violin."
  },
  {
    "word": "collect stamps",
    "phonetic": "/kə'lekt stæmp/",
    "root": "collect(收集) + stamps(邮票)",
    "meaning": "集邮",
    "example": "I collect stamps as a hobby."
  },
  {
    "word": "meet",
    "phonetic": "/mi:t/",
    "root": "meet (遇见)",
    "meaning": "遇见",
    "example": "Nice to meet you."
  },
  {
    "word": "welcome",
    "phonetic": "/'welkəm/",
    "root": "wel(好) + come(来)",
    "meaning": "欢迎",
    "example": "Welcome to our school."
  },
  {
    "word": "thank",
    "phonetic": "/θæŋk/",
    "root": "thank (谢谢)",
    "meaning": "谢谢",
    "example": "Thank you for your help."
  },
  {
    "word": "drink",
    "phonetic": "/driŋk/",
    "root": "drink (喝)",
    "meaning": "喝",
    "example": "I drink milk every morning."
  },
  {
    "word": "taste",
    "phonetic": "/teist/",
    "root": "taste (尝)",
    "meaning": "尝",
    "example": "The soup tastes good."
  },
  {
    "word": "smell",
    "phonetic": "/smel/",
    "root": "smell (闻)",
    "meaning": "闻",
    "example": "The flowers smell sweet."
  },
  {
    "word": "feed",
    "phonetic": "/fi:d/",
    "root": "feed (喂)",
    "meaning": "喂",
    "example": "I feed the fish every day."
  },
  {
    "word": "look",
    "phonetic": "/luk/",
    "root": "look (看)",
    "meaning": "看",
    "example": "Look at the blackboard."
  },
  {
    "word": "guess",
    "phonetic": "/ges/",
    "root": "guess (猜)",
    "meaning": "猜",
    "example": "Can you guess the answer?"
  },
  {
    "word": "pass",
    "phonetic": "/pɑ:s/",
    "root": "pass (传递)",
    "meaning": "传递",
    "example": "Please pass me the salt."
  },
  {
    "word": "show",
    "phonetic": "/ʃəu/",
    "root": "show (展示)",
    "meaning": "展示给……看",
    "example": "Let me show you my picture."
  },
  {
    "word": "use",
    "phonetic": "/ju:z/",
    "root": "use (用)",
    "meaning": "用",
    "example": "We use a ruler to draw."
  },
  {
    "word": "open",
    "phonetic": "/'əupən/",
    "root": "open (打开)",
    "meaning": "打开",
    "example": "Open your book."
  },
  {
    "word": "put",
    "phonetic": "/put/",
    "root": "put (放)",
    "meaning": "放",
    "example": "Put the book on the desk."
  },
  {
    "word": "read",
    "phonetic": "/ri:d/",
    "root": "read (读)",
    "meaning": "读看",
    "example": "I read a story every night."
  },
  {
    "word": "write",
    "phonetic": "/rait/",
    "root": "write (写)",
    "meaning": "写",
    "example": "Write your name here."
  },
  {
    "word": "paint",
    "phonetic": "/peint/",
    "root": "paint (画画)",
    "meaning": "画画",
    "example": "She likes to paint pictures."
  },
  {
    "word": "tell",
    "phonetic": "/tel/",
    "root": "tell (告诉)",
    "meaning": "告诉",
    "example": "Tell me a story."
  },
  {
    "word": "kick",
    "phonetic": "/kik/",
    "root": "kick (踢)",
    "meaning": "踢",
    "example": "He kicks the ball."
  },
  {
    "word": "ride",
    "phonetic": "/raid/",
    "root": "ride (骑)",
    "meaning": "骑",
    "example": "I ride a horse on the farm."
  },
  {
    "word": "stop",
    "phonetic": "/stɔp/",
    "root": "stop (停)",
    "meaning": "停",
    "example": "Stop at the red light."
  },
  {
    "word": "wait",
    "phonetic": "/weit/",
    "root": "wait (等)",
    "meaning": "等",
    "example": "Wait for me, please."
  },
  {
    "word": "drive",
    "phonetic": "/draiv/",
    "root": "drive (驾驶)",
    "meaning": "驾驶",
    "example": "My father drives to work."
  },
  {
    "word": "send",
    "phonetic": "/send/",
    "root": "send (送/寄)",
    "meaning": "送寄",
    "example": "I send a letter to my friend."
  },
  {
    "word": "wash",
    "phonetic": "/wɔʃ/",
    "root": "wash (洗)",
    "meaning": "洗",
    "example": "Wash your hands before eating."
  },
  {
    "word": "shine",
    "phonetic": "/ʃain/",
    "root": "shine (照耀)",
    "meaning": "照耀",
    "example": "The sun shines brightly."
  },
  {
    "word": "feel",
    "phonetic": "/fi:l/",
    "root": "feel (感觉)",
    "meaning": "感觉",
    "example": "I feel happy today."
  },
  {
    "word": "think",
    "phonetic": "/θiŋk/",
    "root": "think (想)",
    "meaning": "想",
    "example": "I think you are right."
  },
  {
    "word": "fall",
    "phonetic": "/fɔ:l/",
    "root": "fall (掉下)",
    "meaning": "掉下",
    "example": "The leaves fall in autumn."
  },
  {
    "word": "wake up",
    "phonetic": "/weik ʌp/",
    "root": "wake(醒) + up(起来)",
    "meaning": "醒过来",
    "example": "I wake up at six."
  },
  {
    "word": "hang up",
    "phonetic": "/hæŋ ʌp/",
    "root": "hang(挂) + up(起来)",
    "meaning": "挂起来",
    "example": "Hang up your coat."
  },
  {
    "word": "wear",
    "phonetic": "/wɛə/",
    "root": "wear (穿)",
    "meaning": "穿",
    "example": "I wear a coat in winter."
  },
  {
    "word": "do housework",
    "phonetic": "/'hauswə:k/",
    "root": "do(做) + housework(家务)",
    "meaning": "做家务",
    "example": "I do housework on Sunday."
  },
  {
    "word": "empty the trash",
    "phonetic": "/'empti træʃ/",
    "root": "empty(倒空) + trash(垃圾)",
    "meaning": "倒垃圾",
    "example": "Please empty the trash."
  },
  {
    "word": "put away the clothes",
    "phonetic": "/kləuð/",
    "root": "put away(收拾) + clothes(衣服)",
    "meaning": "放好衣服",
    "example": "Put away the clothes, please."
  },
  {
    "word": "take a trip",
    "phonetic": "/trip/",
    "root": "take(进行) + trip(旅行)",
    "meaning": "去郊游",
    "example": "We take a trip in summer."
  },
  {
    "word": "read a magazine",
    "phonetic": "/,mægə'zi:n/",
    "root": "read(读) + magazine(杂志)",
    "meaning": "读杂志",
    "example": "She reads a magazine in the library."
  },
  {
    "word": "go to the cinema",
    "phonetic": "/'sinimə/",
    "root": "go(去) + cinema(电影院)",
    "meaning": "去电影院",
    "example": "We go to the cinema on Saturday."
  },
  {
    "word": "how large",
    "phonetic": "/hau lɑ:dʒ/",
    "root": "how(多么) + large(大)",
    "meaning": "面积多大",
    "example": "How large is the room?"
  },
  {
    "word": "who",
    "phonetic": "/hu:/",
    "root": "who (谁)",
    "meaning": "谁",
    "example": "Who is that girl?"
  },
  {
    "word": "when",
    "phonetic": "/hwen/",
    "root": "when (什么时候)",
    "meaning": "什么时候",
    "example": "When do you go to school?"
  },
  {
    "word": "why",
    "phonetic": "/hwai/",
    "root": "why (为什么)",
    "meaning": "为什么",
    "example": "Why are you late?"
  },
  {
    "word": "which",
    "phonetic": "/hwitʃ/",
    "root": "which (哪一个)",
    "meaning": "哪一个",
    "example": "Which one do you like?"
  }
];
