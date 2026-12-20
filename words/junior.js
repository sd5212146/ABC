// junior 词库数据
const juniorWords = [
  {
    "word": "what",
    "phonetic": "[hwɔt]",
    "root": "what (什么)",
    "meaning": "什么",
    "example": "What is your name?"
  },
  {
    "word": "is",
    "phonetic": "[iz]",
    "root": "is (是，be 第三人称单数)",
    "meaning": "是",
    "example": "He is a student."
  },
  {
    "word": "what's",
    "phonetic": "[hwɔts]",
    "root": "what is 的缩写",
    "meaning": "is 的缩写形式",
    "example": "What's this in English?"
  },
  {
    "word": "your",
    "phonetic": "[juə]",
    "root": "your (你的/你们的)",
    "meaning": "你的,你们的",
    "example": "Is this your book?"
  },
  {
    "word": "name",
    "phonetic": "[neim]",
    "root": "name (名字)",
    "meaning": "名字",
    "example": "My name is Tom."
  },
  {
    "word": "my",
    "phonetic": "[mai]",
    "root": "my (我的)",
    "meaning": "我的",
    "example": "This is my pen."
  },
  {
    "word": "i",
    "phonetic": "[ai]",
    "root": "i (我)",
    "meaning": "我",
    "example": "I am a student."
  },
  {
    "word": "am",
    "phonetic": "[æm]",
    "root": "am (是，be 第一人称)",
    "meaning": "是",
    "example": "I am from China."
  },
  {
    "word": "i'm",
    "phonetic": "[aim]",
    "root": "I am 的缩写",
    "meaning": "am 的缩写形式",
    "example": "I'm fine, thank you."
  },
  {
    "word": "in",
    "phonetic": "[in]",
    "root": "in (在…里)",
    "meaning": "在...里(内,上)",
    "example": "The book is in the bag."
  },
  {
    "word": "row",
    "phonetic": "[rəu]",
    "root": "row (排/行)",
    "meaning": "(一)排,(一)行",
    "example": "We sit in the first row."
  },
  {
    "word": "one",
    "phonetic": "[wʌn]",
    "root": "one (一)",
    "meaning": "一",
    "example": "I have one apple."
  },
  {
    "word": "number",
    "phonetic": "['nʌmbə]",
    "root": "number (数字/号码)",
    "meaning": "数字,号码",
    "example": "What is your phone number?"
  },
  {
    "word": "two",
    "phonetic": "[tu:]",
    "root": "two (二)",
    "meaning": "二",
    "example": "I have two eyes."
  },
  {
    "word": "too",
    "phonetic": "[tu:]",
    "root": "too (也)",
    "meaning": "也",
    "example": "I like it too."
  },
  {
    "word": "three",
    "phonetic": "[θri:]",
    "root": "three (三)",
    "meaning": "三",
    "example": "There are three books."
  },
  {
    "word": "are",
    "phonetic": "[ɑ:]",
    "root": "are (是，be 复数)",
    "meaning": "是",
    "example": "You are my friend."
  },
  {
    "word": "you",
    "phonetic": "[ju:]",
    "root": "you (你/你们)",
    "meaning": "你,你们",
    "example": "You are a good student."
  },
  {
    "word": "yes",
    "phonetic": "[jes]",
    "root": "yes (是)",
    "meaning": "是",
    "example": "Yes, I do."
  },
  {
    "word": "four",
    "phonetic": "[fɔ:]",
    "root": "four (四)",
    "meaning": "四",
    "example": "A dog has four legs."
  },
  {
    "word": "five",
    "phonetic": "[faiv]",
    "root": "five (五)",
    "meaning": "五",
    "example": "I have five fingers."
  },
  {
    "word": "no",
    "phonetic": "[nəu]",
    "root": "no (不)",
    "meaning": "& adj 不,不是",
    "example": "No, it is not mine."
  },
  {
    "word": "not",
    "phonetic": "[nɔt]",
    "root": "not (不)",
    "meaning": "不",
    "example": "This is not my book."
  },
  {
    "word": "hi",
    "phonetic": "[hai]",
    "root": "hi (喂，打招呼)",
    "meaning": "喂(问候或唤起注意)",
    "example": "Hi, how are you?"
  },
  {
    "word": "class",
    "phonetic": "[klɑ:s]",
    "root": "class (班级)",
    "meaning": "(学校里的)班级,年级",
    "example": "We are in the same class."
  },
  {
    "word": "grade",
    "phonetic": "[greid]",
    "root": "grade (年级)",
    "meaning": "年级",
    "example": "I am in Grade One."
  },
  {
    "word": "six",
    "phonetic": "[siks]",
    "root": "six (六)",
    "meaning": "六",
    "example": "There are six days left."
  },
  {
    "word": "seven",
    "phonetic": "['sevn]",
    "root": "seven (七)",
    "meaning": "七",
    "example": "I get up at seven."
  },
  {
    "word": "eight",
    "phonetic": "[eit]",
    "root": "eight (八)",
    "meaning": "八",
    "example": "There are eight balls."
  },
  {
    "word": "nine",
    "phonetic": "[nain]",
    "root": "nine (九)",
    "meaning": "九",
    "example": "The cat has nine lives."
  },
  {
    "word": "ten",
    "phonetic": "[ten]",
    "root": "ten (十)",
    "meaning": "十",
    "example": "I can count to ten."
  },
  {
    "word": "zero",
    "phonetic": "['ziərəu]",
    "root": "zero (零)",
    "meaning": "& n 零",
    "example": "The answer is zero."
  },
  {
    "word": "plus",
    "phonetic": "[plʌs]",
    "root": "plus (加)",
    "meaning": "加,加上",
    "example": "Two plus three is five."
  },
  {
    "word": "it",
    "phonetic": "[it]",
    "root": "it (它)",
    "meaning": "它",
    "example": "It is a cat."
  },
  {
    "word": "it's",
    "phonetic": "[its]",
    "root": "it is 的缩写",
    "meaning": "is 的缩写形式",
    "example": "It's a beautiful day."
  },
  {
    "word": "how",
    "phonetic": "[hau]",
    "root": "how (怎样/多少)",
    "meaning": "(指程度)多少,怎样",
    "example": "How are you today?"
  },
  {
    "word": "old",
    "phonetic": "[əuld]",
    "root": "old (…岁的/老的)",
    "meaning": "...岁的,老的",
    "example": "How old are you?"
  },
  {
    "word": "eleven",
    "phonetic": "[i'levn]",
    "root": "eleven (十一)",
    "meaning": "十一",
    "example": "There are eleven players."
  },
  {
    "word": "twelve",
    "phonetic": "[twelv]",
    "root": "twelve (十二)",
    "meaning": "十二",
    "example": "There are twelve months in a year."
  },
  {
    "word": "thirteen",
    "phonetic": "['θə:ti:n]",
    "root": "thirteen (十三)",
    "meaning": "十三",
    "example": "She is thirteen years old."
  },
  {
    "word": "fourteen",
    "phonetic": "['fɔ:'ti:n]",
    "root": "fourteen (十四)",
    "meaning": "十四",
    "example": "He is fourteen."
  },
  {
    "word": "fifteen",
    "phonetic": "['fif'ti:n]",
    "root": "fifteen (十五)",
    "meaning": "十五",
    "example": "I have fifteen cards."
  },
  {
    "word": "please",
    "phonetic": "[pli:z]",
    "root": "please (请)",
    "meaning": "请",
    "example": "Please open the door."
  },
  {
    "word": "spell",
    "phonetic": "[spel]",
    "root": "spell (拼写)",
    "meaning": "拼写",
    "example": "Can you spell your name?"
  },
  {
    "word": "that",
    "phonetic": "[ðæt]",
    "root": "that (那/那个)",
    "meaning": "那,那个",
    "example": "That is my desk."
  },
  {
    "word": "secret",
    "phonetic": "['si:krit]",
    "root": "secret (秘密)",
    "meaning": "秘密",
    "example": "This is my secret."
  },
  {
    "word": "this",
    "phonetic": "[ðis]",
    "root": "this (这/这个)",
    "meaning": "这,这个",
    "example": "This is my classroom."
  },
  {
    "word": "english",
    "phonetic": "['iŋgliʃ]",
    "root": "English (英语)",
    "meaning": "& adj 英语,英国人",
    "example": "I like English very much."
  },
  {
    "word": "a",
    "phonetic": "[ei]",
    "root": "a (一个)",
    "meaning": "一(个,件...)",
    "example": "I have a book."
  },
  {
    "word": "clock",
    "phonetic": "[klɔk]",
    "root": "clock (钟)",
    "meaning": "钟",
    "example": "The clock is on the wall."
  },
  {
    "word": "and",
    "phonetic": "[ænd]",
    "root": "and (和)",
    "meaning": "和,又,而",
    "example": "I like apples and bananas."
  },
  {
    "word": "pencil-box",
    "phonetic": "['penslbɔks]",
    "root": "pencil(铅笔) + box(盒子)",
    "meaning": "铅笔盒",
    "example": "My pencils are in the pencil-box."
  },
  {
    "word": "an",
    "phonetic": "[æn]",
    "root": "an (一个，用于元音前)",
    "meaning": "一(个;件.)",
    "example": "This is an apple."
  },
  {
    "word": "pencil",
    "phonetic": "['pensl]",
    "root": "pen(笔) + -cil(小)",
    "meaning": "铅笔",
    "example": "I write with a pencil."
  },
  {
    "word": "ruler",
    "phonetic": "['ru:lə]",
    "root": "rule(尺/规则) + -er(工具)",
    "meaning": "尺子",
    "example": "I draw a line with a ruler."
  },
  {
    "word": "pen",
    "phonetic": "[pen]",
    "root": "pen (钢笔)",
    "meaning": "钢笔",
    "example": "This is my new pen."
  },
  {
    "word": "sharpener",
    "phonetic": "['ʃɑ:pənə]",
    "root": "sharpen(削尖) + -er(工具)",
    "meaning": "卷笔刀",
    "example": "The sharpener is small."
  },
  {
    "word": "eraser",
    "phonetic": "[i'reisə]",
    "root": "erase(擦) + -er(工具)",
    "meaning": "橡皮擦",
    "example": "May I use your eraser?"
  },
  {
    "word": "room",
    "phonetic": "[ru:m]",
    "root": "room (房间)",
    "meaning": "房间",
    "example": "This room is clean."
  },
  {
    "word": "book",
    "phonetic": "[buk]",
    "root": "book (书)",
    "meaning": "书",
    "example": "This book is interesting."
  },
  {
    "word": "map",
    "phonetic": "[mæp]",
    "root": "map (地图)",
    "meaning": "地图",
    "example": "The map is on the wall."
  },
  {
    "word": "desk",
    "phonetic": "[desk]",
    "root": "desk (书桌)",
    "meaning": "书桌",
    "example": "My books are on the desk."
  },
  {
    "word": "cup",
    "phonetic": "[kʌp]",
    "root": "cup (杯子)",
    "meaning": "杯子",
    "example": "I drink tea from a cup."
  },
  {
    "word": "bag",
    "phonetic": "[bæg]",
    "root": "bag (书包)",
    "meaning": "书包",
    "example": "My bag is on the chair."
  },
  {
    "word": "mouse",
    "phonetic": "[maus]",
    "root": "mouse (鼠/鼠标)",
    "meaning": "鼠,耗子,鼠标",
    "example": "The mouse is under the desk."
  },
  {
    "word": "bed",
    "phonetic": "[bed]",
    "root": "bed (床)",
    "meaning": "床",
    "example": "I go to bed early."
  },
  {
    "word": "keyboard",
    "phonetic": "['ki:bɔ:d]",
    "root": "key(键) + board(板)",
    "meaning": "键盘",
    "example": "I type on the keyboard."
  },
  {
    "word": "isn't",
    "phonetic": "['iznt]",
    "root": "is not 的缩写",
    "meaning": "not 的缩写形式",
    "example": "This isn't my book."
  },
  {
    "word": "pear",
    "phonetic": "[pɛə]",
    "root": "pear (梨)",
    "meaning": "梨",
    "example": "I eat a pear after lunch."
  },
  {
    "word": "cake",
    "phonetic": "[keik]",
    "root": "cake (蛋糕)",
    "meaning": "蛋糕,饼,糕",
    "example": "The cake is delicious."
  },
  {
    "word": "banana",
    "phonetic": "[bə'nɑ:nə]",
    "root": "banana (香蕉)",
    "meaning": "香蕉",
    "example": "The monkey likes the banana."
  },
  {
    "word": "apple",
    "phonetic": "['æpl]",
    "root": "apple (苹果)",
    "meaning": "苹果",
    "example": "An apple a day keeps the doctor away."
  },
  {
    "word": "orange",
    "phonetic": "['ɔ:rindʒ]",
    "root": "orange (橙子/橘子)",
    "meaning": "橙子,橘子",
    "example": "I eat an orange every day."
  },
  {
    "word": "egg",
    "phonetic": "[eg]",
    "root": "egg (蛋)",
    "meaning": "蛋",
    "example": "I have an egg for breakfast."
  },
  {
    "word": "bike",
    "phonetic": "[baik]",
    "root": "bike (自行车)",
    "meaning": "自行车",
    "example": "I ride a bike to school."
  },
  {
    "word": "bus",
    "phonetic": "[bʌs]",
    "root": "bus (公共汽车)",
    "meaning": "公共汽车",
    "example": "We go home by bus."
  },
  {
    "word": "car",
    "phonetic": "[kɑ:]",
    "root": "car (汽车)",
    "meaning": "汽车,小汽车",
    "example": "My father drives a car."
  },
  {
    "word": "jeep",
    "phonetic": "[dʒi:p]",
    "root": "jeep (吉普车)",
    "meaning": "吉普车",
    "example": "The jeep is green."
  },
  {
    "word": "look",
    "phonetic": "[luk]",
    "root": "look (看)",
    "meaning": "瞧,看",
    "example": "Look at the blackboard."
  },
  {
    "word": "who",
    "phonetic": "[hu:]",
    "root": "who (谁)",
    "meaning": "谁",
    "example": "Who is your teacher?"
  },
  {
    "word": "she",
    "phonetic": "[ʃi:]",
    "root": "she (她)",
    "meaning": "她",
    "example": "She is my sister."
  },
  {
    "word": "he",
    "phonetic": "[hi:]",
    "root": "he (他)",
    "meaning": "他",
    "example": "He is my brother."
  },
  {
    "word": "bird",
    "phonetic": "[bə:d]",
    "root": "bird (鸟)",
    "meaning": "鸟",
    "example": "The bird sings in the tree."
  },
  {
    "word": "its",
    "phonetic": "[its]",
    "root": "its (它的)",
    "meaning": "它的",
    "example": "The cat is licking its paw."
  },
  {
    "word": "don't",
    "phonetic": "[dəunt]",
    "root": "do not 的缩写",
    "meaning": "not 的缩写形式",
    "example": "I don't know the answer."
  },
  {
    "word": "know",
    "phonetic": "[nəu]",
    "root": "know (知道)",
    "meaning": "知道,懂得",
    "example": "I know his name."
  },
  {
    "word": "think",
    "phonetic": "[θiŋk]",
    "root": "think (想/认为)",
    "meaning": "想,认为",
    "example": "I think it is a good idea."
  },
  {
    "word": "very",
    "phonetic": "['veri]",
    "root": "very (很/非常)",
    "meaning": "很,非常",
    "example": "The film is very good."
  },
  {
    "word": "picture",
    "phonetic": "['piktʃə]",
    "root": "picture (图画/照片)",
    "meaning": "图画,照片",
    "example": "There is a picture on the wall."
  },
  {
    "word": "mrs",
    "phonetic": "['mɪsɪz]",
    "root": "Mrs (夫人)",
    "meaning": "夫人",
    "example": "Mrs Green is my teacher."
  },
  {
    "word": "boy",
    "phonetic": "[bɔi]",
    "root": "boy (男孩)",
    "meaning": "男孩",
    "example": "The boy is running."
  },
  {
    "word": "girl",
    "phonetic": "[gə:l]",
    "root": "girl (女孩)",
    "meaning": "女孩",
    "example": "The girl is singing."
  },
  {
    "word": "woman",
    "phonetic": "['wumən]",
    "root": "woman (妇女/女人)",
    "meaning": "妇女,女人",
    "example": "That woman is my aunt."
  },
  {
    "word": "man",
    "phonetic": "[mæn]",
    "root": "man (男人)",
    "meaning": "男人,人",
    "example": "That man is my uncle."
  },
  {
    "word": "cat",
    "phonetic": "[kæt]",
    "root": "cat (猫)",
    "meaning": "猫",
    "example": "The cat catches a mouse."
  },
  {
    "word": "his",
    "phonetic": "[hiz]",
    "root": "his (他的)",
    "meaning": "他的",
    "example": "This is his ruler."
  },
  {
    "word": "teacher",
    "phonetic": "['ti:tʃə]",
    "root": "teach(教) + -er(人)",
    "meaning": "教师",
    "example": "Our teacher is kind."
  },
  {
    "word": "her",
    "phonetic": "[hə:]",
    "root": "her (她的)",
    "meaning": "她的",
    "example": "This is her bag."
  },
  {
    "word": "everyone",
    "phonetic": "['evriwʌn]",
    "root": "every(每) + one(人)",
    "meaning": "每人,人人",
    "example": "Everyone is here today."
  },
  {
    "word": "here",
    "phonetic": "[hiə]",
    "root": "here (这里)",
    "meaning": "这里,这儿",
    "example": "Come here, please."
  },
  {
    "word": "today",
    "phonetic": "[tə'dei]",
    "root": "to(到) + day(天)",
    "meaning": "& n 今天",
    "example": "Today is Monday."
  },
  {
    "word": "at",
    "phonetic": "[æt]",
    "root": "at (在)",
    "meaning": "在",
    "example": "Look at the picture."
  },
  {
    "word": "school",
    "phonetic": "[sku:l]",
    "root": "school (学校)",
    "meaning": "学校",
    "example": "I go to school at seven."
  },
  {
    "word": "sorry",
    "phonetic": "['sɔri]",
    "root": "sorry (对不起)",
    "meaning": "对不起,抱歉的",
    "example": "I am sorry, I am late."
  },
  {
    "word": "where",
    "phonetic": "[hwɛə]",
    "root": "where (在哪里)",
    "meaning": "在哪里",
    "example": "Where is my pen?"
  },
  {
    "word": "home",
    "phonetic": "[həum]",
    "root": "home (家)",
    "meaning": "家",
    "example": "I go home after school."
  },
  {
    "word": "fine",
    "phonetic": "[fain]",
    "root": "fine (好的)",
    "meaning": "(身体)好的",
    "example": "I am fine, thank you."
  },
  {
    "word": "thanks",
    "phonetic": "[θæŋks]",
    "root": "thanks (谢谢)",
    "meaning": "谢谢(只用复数)",
    "example": "Thanks for your help."
  },
  {
    "word": "thank",
    "phonetic": "[θæŋk]",
    "root": "thank (谢谢)",
    "meaning": "谢谢",
    "example": "Thank you very much."
  },
  {
    "word": "goodbye",
    "phonetic": "[,gud'bai]",
    "root": "good(好) + bye(再见)",
    "meaning": "再见,再会",
    "example": "Goodbye, see you tomorrow."
  },
  {
    "word": "bye",
    "phonetic": "[bai]",
    "root": "bye (再见)",
    "meaning": "再见",
    "example": "Bye, see you later."
  },
  {
    "word": "parrot",
    "phonetic": "['pærət]",
    "root": "parrot (鹦鹉)",
    "meaning": "鹦鹉",
    "example": "The parrot can talk."
  },
  {
    "word": "sister",
    "phonetic": "['sistə]",
    "root": "sister (姐妹)",
    "meaning": "姐,妹",
    "example": "My sister is a nurse."
  },
  {
    "word": "father",
    "phonetic": "['fɑ:ðə]",
    "root": "father (父亲)",
    "meaning": "父亲",
    "example": "My father is a doctor."
  },
  {
    "word": "mother",
    "phonetic": "['mʌðə]",
    "root": "mother (母亲)",
    "meaning": "母亲",
    "example": "My mother is a teacher."
  },
  {
    "word": "box",
    "phonetic": "[bɔks]",
    "root": "box (盒子)",
    "meaning": "盒子,箱子",
    "example": "The box is heavy."
  },
  {
    "word": "excuse",
    "phonetic": "[iks'kju:z]",
    "root": "ex-(出) + cuse(理由)",
    "meaning": "原谅",
    "example": "Excuse me, where is the bank?"
  },
  {
    "word": "me",
    "phonetic": "[mi:]",
    "root": "me (我，宾格)",
    "meaning": "我",
    "example": "Please help me."
  },
  {
    "word": "but",
    "phonetic": "[bʌt]",
    "root": "but (但是)",
    "meaning": "但是",
    "example": "I like it, but it is too dear."
  },
  {
    "word": "these",
    "phonetic": "[ði:z]",
    "root": "these (这些)",
    "meaning": "这些",
    "example": "These are my books."
  },
  {
    "word": "they",
    "phonetic": "[ðei]",
    "root": "they (他们)",
    "meaning": "他(她,它)们",
    "example": "They are my classmates."
  },
  {
    "word": "good",
    "phonetic": "[gud]",
    "root": "good (好的)",
    "meaning": "好的",
    "example": "She is a good student."
  },
  {
    "word": "those",
    "phonetic": "[ðəuz]",
    "root": "those (那些)",
    "meaning": "那些",
    "example": "Those are my friends."
  },
  {
    "word": "boat",
    "phonetic": "[bəut]",
    "root": "boat (船)",
    "meaning": "船",
    "example": "The boat is on the river."
  },
  {
    "word": "hill",
    "phonetic": "[hil]",
    "root": "hill (小山)",
    "meaning": "小山",
    "example": "The house is on the hill."
  },
  {
    "word": "tree",
    "phonetic": "[tri:]",
    "root": "tree (树)",
    "meaning": "树",
    "example": "The tree is very tall."
  },
  {
    "word": "their",
    "phonetic": "[ðɛə]",
    "root": "their (他们的)",
    "meaning": "他们(她们,它们)的",
    "example": "This is their classroom."
  },
  {
    "word": "much",
    "phonetic": "[mʌtʃ]",
    "root": "much (多/非常)",
    "meaning": "多,很,非常",
    "example": "I like it very much."
  },
  {
    "word": "all",
    "phonetic": "[ɔ:l]",
    "root": "all (都/全部)",
    "meaning": "都,完全",
    "example": "All the students are here."
  },
  {
    "word": "right",
    "phonetic": "[rait]",
    "root": "right (正确的/右)",
    "meaning": "& adj 对的,正确的",
    "example": "You are right."
  },
  {
    "word": "mum",
    "phonetic": "[mʌm]",
    "root": "mum (妈妈)",
    "meaning": "(口语)妈妈",
    "example": "My mum cooks dinner."
  },
  {
    "word": "friend",
    "phonetic": "[frend]",
    "root": "friend (朋友)",
    "meaning": "朋友",
    "example": "He is my good friend."
  },
  {
    "word": "brother",
    "phonetic": "['brʌðə]",
    "root": "brother (兄弟)",
    "meaning": "兄,弟",
    "example": "My brother is ten years old."
  },
  {
    "word": "nice",
    "phonetic": "[nais]",
    "root": "nice (令人愉快的)",
    "meaning": "令人愉快的",
    "example": "It is a nice day."
  },
  {
    "word": "to",
    "phonetic": "[tu:]",
    "root": "to (到/向)",
    "meaning": "(表示方向)到,向 动词不定式符号",
    "example": "I go to school every day."
  },
  {
    "word": "meet",
    "phonetic": "[mi:t]",
    "root": "meet (遇见)",
    "meaning": "见面,会面,遇见",
    "example": "Nice to meet you."
  },
  {
    "word": "child",
    "phonetic": "[tʃaild]",
    "root": "child (小孩)",
    "meaning": "小孩",
    "example": "The child is playing."
  },
  {
    "word": "children",
    "phonetic": "['tʃildrən]",
    "root": "child 的复数",
    "meaning": "child的复数形式",
    "example": "The children are singing."
  },
  {
    "word": "welcome",
    "phonetic": "['welkəm]",
    "root": "wel(好) + come(来)",
    "meaning": "欢迎",
    "example": "Welcome to China."
  },
  {
    "word": "our",
    "phonetic": "['auə]",
    "root": "our (我们的)",
    "meaning": "我们的",
    "example": "This is our school."
  },
  {
    "word": "come",
    "phonetic": "[kʌm]",
    "root": "come (来)",
    "meaning": "来",
    "example": "Please come in."
  },
  {
    "word": "morning",
    "phonetic": "['mɔ:niŋ]",
    "root": "morning (早晨)",
    "meaning": "早晨,上午",
    "example": "Good morning, everyone."
  },
  {
    "word": "on",
    "phonetic": "[ɔn]",
    "root": "on (在…上)",
    "meaning": "在,在...上",
    "example": "The book is on the desk."
  },
  {
    "word": "duty",
    "phonetic": "['dju:ti]",
    "root": "duty (职责/值日)",
    "meaning": "职责,责任",
    "example": "I am on duty today."
  },
  {
    "word": "we",
    "phonetic": "[wi:]",
    "root": "we (我们)",
    "meaning": "我们",
    "example": "We are good friends."
  },
  {
    "word": "aren't",
    "phonetic": "[ɑ:nt]",
    "root": "are not 的缩写",
    "meaning": "not 的缩写形式",
    "example": "They aren't here."
  },
  {
    "word": "have",
    "phonetic": "[hæv]",
    "root": "have (有)",
    "meaning": "有",
    "example": "I have a new bike."
  },
  {
    "word": "new",
    "phonetic": "[nju:]",
    "root": "new (新的)",
    "meaning": "新的",
    "example": "This is my new coat."
  },
  {
    "word": "student",
    "phonetic": "['stju:dənt]",
    "root": "student (学生)",
    "meaning": "学生",
    "example": "She is a good student."
  },
  {
    "word": "twin",
    "phonetic": "[twin]",
    "root": "twin (双胞胎之一)",
    "meaning": "双胞胎之一",
    "example": "They are twin brothers."
  },
  {
    "word": "the",
    "phonetic": "[ðə]",
    "root": "the (这/那，定冠词)",
    "meaning": "这(那)个,这(那)些",
    "example": "The sun is bright."
  },
  {
    "word": "same",
    "phonetic": "[seim]",
    "root": "same (相同的)",
    "meaning": "同样的,同一的",
    "example": "We are in the same class."
  },
  {
    "word": "america",
    "phonetic": "[ə'merikən]",
    "root": "America (美国)",
    "meaning": "& adj美国人(的)",
    "example": "He comes from America."
  },
  {
    "word": "sit",
    "phonetic": "[sit]",
    "root": "sit (坐)",
    "meaning": "坐",
    "example": "Please sit down."
  },
  {
    "word": "down",
    "phonetic": "[daun]",
    "root": "down (向下)",
    "meaning": "向下",
    "example": "Sit down, please."
  },
  {
    "word": "over",
    "phonetic": "['əuvə]",
    "root": "over (在那边)",
    "meaning": "在那边,在另一边",
    "example": "Come over here."
  },
  {
    "word": "there",
    "phonetic": "[ðɛə]",
    "root": "there (那里)",
    "meaning": "那里,那儿",
    "example": "Put the book there."
  },
  {
    "word": "after",
    "phonetic": "['ɑ:ftə]",
    "root": "after (在…之后)",
    "meaning": "在...以后,在...后面",
    "example": "I play after school."
  },
  {
    "word": "way",
    "phonetic": "[wei]",
    "root": "way (路/方法)",
    "meaning": "路,道路",
    "example": "This is the way home."
  },
  {
    "word": "put",
    "phonetic": "[put]",
    "root": "put (放)",
    "meaning": "放",
    "example": "Put the book on the desk."
  },
  {
    "word": "coat",
    "phonetic": "[kəut]",
    "root": "coat (外套)",
    "meaning": "外套,上衣",
    "example": "Put on your coat."
  },
  {
    "word": "them",
    "phonetic": "[ðem]",
    "root": "them (他们，宾格)",
    "meaning": "他(她,它)们",
    "example": "I like them very much."
  },
  {
    "word": "washroom",
    "phonetic": "['wɔʃrum]",
    "root": "wash(洗) + room(房间)",
    "meaning": "盥洗室,厕所",
    "example": "The washroom is over there."
  },
  {
    "word": "let",
    "phonetic": "[let]",
    "root": "let (让)",
    "meaning": "让",
    "example": "Let me help you."
  },
  {
    "word": "us",
    "phonetic": "[ʌs]",
    "root": "us (我们，宾格)",
    "meaning": "我们",
    "example": "Let us go home."
  },
  {
    "word": "let's",
    "phonetic": "[lets]",
    "root": "let us 的缩写",
    "meaning": "us 的缩写形式",
    "example": "Let's go to school."
  },
  {
    "word": "go",
    "phonetic": "[gəu]",
    "root": "go (去)",
    "meaning": "去",
    "example": "Let's go to the park."
  },
  {
    "word": "classmate",
    "phonetic": "['klɑ:smeit]",
    "root": "class(班级) + mate(同伴)",
    "meaning": "同班同学",
    "example": "He is my classmate."
  },
  {
    "word": "love",
    "phonetic": "[lʌv]",
    "root": "love (爱)",
    "meaning": "爱,喜爱",
    "example": "I love my parents."
  },
  {
    "word": "middle",
    "phonetic": "['midl]",
    "root": "middle (中间的)",
    "meaning": "中间的,中级的",
    "example": "He is in the middle of the room."
  },
  {
    "word": "well",
    "phonetic": "[wel]",
    "root": "well (好/那么)",
    "meaning": "喔,那么,好吧",
    "example": "Well done, Tom!"
  },
  {
    "word": "fax",
    "phonetic": "[fæks]",
    "root": "fax (传真)",
    "meaning": "传真",
    "example": "I sent a fax to the office."
  },
  {
    "word": "phone",
    "phonetic": "[fəun]",
    "root": "phon(声音) + -e",
    "meaning": "电话,电话机",
    "example": "May I use your phone?"
  },
  {
    "word": "policeman",
    "phonetic": "[pə'li:smən]",
    "root": "police(警察) + man(人)",
    "meaning": "警察",
    "example": "The policeman is on duty."
  },
  {
    "word": "ask",
    "phonetic": "[ɑ:sk]",
    "root": "ask (问)",
    "meaning": "问",
    "example": "May I ask a question?"
  },
  {
    "word": "sir",
    "phonetic": "[sə:]",
    "root": "sir (先生)",
    "meaning": "(用于尊称)先生,阁下",
    "example": "Yes, sir."
  },
  {
    "word": "licence",
    "phonetic": "['laisəns]",
    "root": "licence (执照)",
    "meaning": "执照,许可证",
    "example": "He has a driving licence."
  },
  {
    "word": "dear",
    "phonetic": "[diə]",
    "root": "dear (哎呀/亲爱的)",
    "meaning": "(表示惊讶等)哎呀",
    "example": "Dear me, what a mess!"
  },
  {
    "word": "see",
    "phonetic": "[si:]",
    "root": "see (看见)",
    "meaning": "看见,看到",
    "example": "I can see a bird."
  },
  {
    "word": "i'll",
    "phonetic": "[ail]",
    "root": "I will 的缩写",
    "meaning": "will 的缩写形式",
    "example": "I'll come tomorrow."
  },
  {
    "word": "take",
    "phonetic": "[teik]",
    "root": "take (拿到/带走)",
    "meaning": "拿到,带到",
    "example": "Take the book to the teacher."
  },
  {
    "word": "address",
    "phonetic": "[ə'dres]",
    "root": "address (地址)",
    "meaning": "地址",
    "example": "What is your address?"
  },
  {
    "word": "age",
    "phonetic": "[eidʒ]",
    "root": "age (年龄)",
    "meaning": "年龄",
    "example": "What is your age?"
  },
  {
    "word": "glad",
    "phonetic": "[glæd]",
    "root": "glad (高兴的)",
    "meaning": "高兴的,乐意的",
    "example": "I am glad to see you."
  },
  {
    "word": "forgot",
    "phonetic": "[fə'gɔt]",
    "root": "forget 的过去式",
    "meaning": "(forget 的过去时)忘记",
    "example": "I forgot his name."
  },
  {
    "word": "now",
    "phonetic": "[nau]",
    "root": "now (现在)",
    "meaning": "现在",
    "example": "It is time to go now."
  },
  {
    "word": "china",
    "phonetic": "['tʃainə]",
    "root": "China (中国)",
    "meaning": "中国",
    "example": "China is a great country."
  },
  {
    "word": "or",
    "phonetic": "[ɔ:]",
    "root": "or (或者)",
    "meaning": "或者,还是",
    "example": "Is it a pen or a pencil?"
  },
  {
    "word": "work",
    "phonetic": "[wə:k]",
    "root": "work (工作)",
    "meaning": "& n 工作",
    "example": "My father goes to work early."
  },
  {
    "word": "family",
    "phonetic": "['fæmili]",
    "root": "family (家庭)",
    "meaning": "家,家庭",
    "example": "I have a happy family."
  },
  {
    "word": "grandmother",
    "phonetic": "['grænd,mʌðə]",
    "root": "grand(祖辈) + mother(母亲)",
    "meaning": "(外)祖母",
    "example": "My grandmother tells stories."
  },
  {
    "word": "grandma",
    "phonetic": "['grændmɑ:]",
    "root": "grandma (奶奶/外婆)",
    "meaning": "(口语)奶奶,外婆",
    "example": "My grandma cooks well."
  },
  {
    "word": "grandfather",
    "phonetic": "['grænd,fɑ:ðə]",
    "root": "grand(祖辈) + father(父亲)",
    "meaning": "(外)祖父",
    "example": "My grandfather is eighty."
  },
  {
    "word": "grandpa",
    "phonetic": "['grændpɑ:]",
    "root": "grandpa (爷爷/外公)",
    "meaning": "(口语)爷爷,外公",
    "example": "My grandpa likes tea."
  },
  {
    "word": "dad",
    "phonetic": "[dæd]",
    "root": "dad (爸爸)",
    "meaning": "(口语)爸爸,爹爹",
    "example": "My dad is a driver."
  },
  {
    "word": "wife",
    "phonetic": "[waif]",
    "root": "wife (妻子)",
    "meaning": "妻子",
    "example": "His wife is a doctor."
  },
  {
    "word": "husband",
    "phonetic": "['hʌzbənd]",
    "root": "husband (丈夫)",
    "meaning": "丈夫",
    "example": "Her husband is a teacher."
  },
  {
    "word": "daughter",
    "phonetic": "['dɔ:tə]",
    "root": "daughter (女儿)",
    "meaning": "女儿",
    "example": "Their daughter is lovely."
  },
  {
    "word": "son",
    "phonetic": "[sʌn]",
    "root": "son (儿子)",
    "meaning": "儿子",
    "example": "Their son is a student."
  },
  {
    "word": "parent",
    "phonetic": "['pɛərənt]",
    "root": "parent (父/母亲)",
    "meaning": "父(母)亲",
    "example": "A parent is waiting outside."
  },
  {
    "word": "parents",
    "phonetic": "['pɛərənts]",
    "root": "parent(父母) + -s(复数)",
    "meaning": "父母亲,双亲",
    "example": "My parents love me."
  },
  {
    "word": "big",
    "phonetic": "[big]",
    "root": "big (大的)",
    "meaning": "大的",
    "example": "The elephant is big."
  },
  {
    "word": "england",
    "phonetic": "['iŋglənd]",
    "root": "England (英格兰)",
    "meaning": "英格兰",
    "example": "He is from England."
  },
  {
    "word": "aunt",
    "phonetic": "[ɑ:nt]",
    "root": "aunt (姨母/姑母)",
    "meaning": "姨母,舅母,姑母,伯母,婶母",
    "example": "My aunt is very kind."
  },
  {
    "word": "uncle",
    "phonetic": "['ʌŋkl]",
    "root": "uncle (叔/伯/舅)",
    "meaning": "叔,伯,舅,姨父,姑父",
    "example": "My uncle is a farmer."
  },
  {
    "word": "afternoon",
    "phonetic": "['ɑ:ftə'nu:n]",
    "root": "after(后) + noon(中午)",
    "meaning": "下午,午后",
    "example": "Good afternoon, class."
  },
  {
    "word": "do",
    "phonetic": "[du:]",
    "root": "do (做)",
    "meaning": "做,干,行动",
    "example": "I do my homework."
  },
  {
    "word": "seat",
    "phonetic": "[si:t]",
    "root": "seat (座位)",
    "meaning": "座位",
    "example": "Take a seat, please."
  },
  {
    "word": "like",
    "phonetic": "[laik]",
    "root": "like (像)",
    "meaning": "像,跟...一样",
    "example": "He looks like his father."
  },
  {
    "word": "hat",
    "phonetic": "[hæt]",
    "root": "hat (帽子)",
    "meaning": "帽子(一般指有边的帽子)",
    "example": "She wears a red hat."
  },
  {
    "word": "doctor",
    "phonetic": "['dɔktə]",
    "root": "doctor (医生)",
    "meaning": "医生",
    "example": "The doctor helps sick people."
  },
  {
    "word": "worker",
    "phonetic": "['wə:kə]",
    "root": "work(工作) + -er(人)",
    "meaning": "工人",
    "example": "The worker is very busy."
  },
  {
    "word": "guess",
    "phonetic": "[ges]",
    "root": "guess (猜)",
    "meaning": "猜",
    "example": "Can you guess the answer?"
  },
  {
    "word": "behind",
    "phonetic": "[bi'haind]",
    "root": "behind (在…后面)",
    "meaning": "在...后面",
    "example": "The cat is behind the door."
  },
  {
    "word": "chair",
    "phonetic": "[tʃɛə]",
    "root": "chair (椅子)",
    "meaning": "椅子",
    "example": "Sit on the chair."
  },
  {
    "word": "ball",
    "phonetic": "[bɔ:l]",
    "root": "ball (球)",
    "meaning": "球",
    "example": "Throw me the ball."
  },
  {
    "word": "under",
    "phonetic": "['ʌndə]",
    "root": "under (在…下面)",
    "meaning": "在...下面",
    "example": "The ball is under the bed."
  },
  {
    "word": "floor",
    "phonetic": "[flɔ:]",
    "root": "floor (地板)",
    "meaning": "(室内)地,地板",
    "example": "The book is on the floor."
  },
  {
    "word": "can't",
    "phonetic": "[kænt]",
    "root": "can not 的缩写",
    "meaning": "not 的缩写形式",
    "example": "I can't find my pen."
  },
  {
    "word": "photo",
    "phonetic": "['fəutəu]",
    "root": "photo (照片)",
    "meaning": "照片",
    "example": "This is a photo of my family."
  },
  {
    "word": "wall",
    "phonetic": "[wɔ:l]",
    "root": "wall (墙)",
    "meaning": "墙",
    "example": "The map is on the wall."
  },
  {
    "word": "shoe",
    "phonetic": "[ʃu:]",
    "root": "shoe (鞋)",
    "meaning": "鞋",
    "example": "I have a new pair of shoes."
  },
  {
    "word": "near",
    "phonetic": "[niə]",
    "root": "near (在…附近)",
    "meaning": "在...附近",
    "example": "The school is near my home."
  },
  {
    "word": "door",
    "phonetic": "[dɔ:]",
    "root": "door (门)",
    "meaning": "门",
    "example": "Please close the door."
  },
  {
    "word": "of",
    "phonetic": "[ɔv]",
    "root": "of (…的)",
    "meaning": "...的",
    "example": "This is a map of China."
  },
  {
    "word": "classroom",
    "phonetic": "['klɑ:srum]",
    "root": "class(班级) + room(房间)",
    "meaning": "教室",
    "example": "Our classroom is clean."
  },
  {
    "word": "answer",
    "phonetic": "['ɑ:nsə]",
    "root": "answer (回答)",
    "meaning": "回答",
    "example": "Please answer my question."
  },
  {
    "word": "blackboard",
    "phonetic": "['blækbɔ:d]",
    "root": "black(黑) + board(板)",
    "meaning": "黑板",
    "example": "Write it on the blackboard."
  },
  {
    "word": "some",
    "phonetic": "[sʌm]",
    "root": "some (一些)",
    "meaning": "一些,若干",
    "example": "I have some books."
  },
  {
    "word": "schoolbag",
    "phonetic": "['sku:l,bæg]",
    "root": "school(学校) + bag(包)",
    "meaning": "书包",
    "example": "My schoolbag is heavy."
  },
  {
    "word": "flower",
    "phonetic": "['flauə]",
    "root": "flower (花)",
    "meaning": "花",
    "example": "The flower is beautiful."
  },
  {
    "word": "find",
    "phonetic": "[faind]",
    "root": "find (找到)",
    "meaning": "找到,发现",
    "example": "I can't find my key."
  },
  {
    "word": "broom",
    "phonetic": "[bru:m]",
    "root": "broom (扫帚)",
    "meaning": "扫帚",
    "example": "Sweep the floor with a broom."
  },
  {
    "word": "window",
    "phonetic": "['windəu]",
    "root": "window (窗)",
    "meaning": "窗",
    "example": "Open the window, please."
  },
  {
    "word": "raincoat",
    "phonetic": "['reinkəut]",
    "root": "rain(雨) + coat(外套)",
    "meaning": "雨衣",
    "example": "Wear a raincoat, it is raining."
  },
  {
    "word": "cap",
    "phonetic": "[kæp]",
    "root": "cap (便帽)",
    "meaning": "便帽,军帽",
    "example": "He wears a blue cap."
  },
  {
    "word": "football",
    "phonetic": "['futbɔ:l]",
    "root": "foot(脚) + ball(球)",
    "meaning": "足球",
    "example": "We play football after class."
  },
  {
    "word": "table",
    "phonetic": "['teibl]",
    "root": "table (桌子)",
    "meaning": "桌子",
    "example": "The cup is on the table."
  },
  {
    "word": "hong kong",
    "phonetic": "['hɔŋ'kɔŋ]",
    "root": "Hong Kong (香港)",
    "meaning": "香港",
    "example": "Hong Kong is a big city."
  },
  {
    "word": "macao",
    "phonetic": "[mə'kau]",
    "root": "Macao (澳门)",
    "meaning": "澳门",
    "example": "Macao is near Hong Kong."
  },
  {
    "word": "there's",
    "phonetic": "[ðɛəz]",
    "root": "there is 的缩写",
    "meaning": "is 的缩写形式",
    "example": "There's a book on the desk."
  },
  {
    "word": "many",
    "phonetic": "['meni]",
    "root": "many (许多)",
    "meaning": "许多的,多的",
    "example": "I have many friends."
  },
  {
    "word": "thing",
    "phonetic": "[θiŋ]",
    "root": "thing (东西/事情)",
    "meaning": "东西,事情",
    "example": "What is that thing?"
  },
  {
    "word": "open",
    "phonetic": "['əupən]",
    "root": "open (打开)",
    "meaning": "打开",
    "example": "Open your books, please."
  },
  {
    "word": "get",
    "phonetic": "[get]",
    "root": "get (得到)",
    "meaning": "得到,获得",
    "example": "I get up at six."
  },
  {
    "word": "help",
    "phonetic": "[help]",
    "root": "help (帮助)",
    "meaning": "帮助",
    "example": "Can you help me?"
  },
  {
    "word": "purse",
    "phonetic": "[pə:s]",
    "root": "purse (钱包)",
    "meaning": "钱包",
    "example": "She lost her purse."
  },
  {
    "word": "money",
    "phonetic": "['mʌni]",
    "root": "money (钱)",
    "meaning": "钱,货币",
    "example": "I need some money."
  },
  {
    "word": "worry",
    "phonetic": "['wʌri]",
    "root": "worry ((使)担忧)",
    "meaning": "(使)担忧",
    "example": "I can see the worry."
  },
  {
    "word": "fifty",
    "phonetic": "['fifti]",
    "root": "fifty (五十)",
    "meaning": "五十",
    "example": "There are fifty stars."
  },
  {
    "word": "colour",
    "phonetic": "['kʌlə]",
    "root": "colour (颜色)",
    "meaning": "颜色",
    "example": "Look at the colour."
  },
  {
    "word": "black",
    "phonetic": "[blæk]",
    "root": "black (黑色的)",
    "meaning": "黑色的",
    "example": "It is black."
  },
  {
    "word": "house",
    "phonetic": "[haus]",
    "root": "house (房子)",
    "meaning": "房子",
    "example": "They live in a big house."
  },
  {
    "word": "small",
    "phonetic": "[smɔ:l]",
    "root": "small (小的)",
    "meaning": "小的",
    "example": "The mouse is small."
  },
  {
    "word": "playhouse",
    "phonetic": "['pleihaus]",
    "root": "play(玩) + house(房子)",
    "meaning": "儿童游戏房",
    "example": "Look at the playhouse."
  },
  {
    "word": "play",
    "phonetic": "[plei]",
    "root": "play (玩 打(球))",
    "meaning": "玩,打(球)",
    "example": "We play football."
  },
  {
    "word": "up",
    "phonetic": "[ʌp]",
    "root": "up (在上面 在高处 向上 起)",
    "meaning": "在上面,在高处,向上,起来",
    "example": "Stand up, please."
  },
  {
    "word": "with",
    "phonetic": "[wið]",
    "root": "with (和)",
    "meaning": "和",
    "example": "I play with my friend."
  },
  {
    "word": "great",
    "phonetic": "[greit]",
    "root": "great ((口语)好极了 很好)",
    "meaning": "(口语)好极了,很好",
    "example": "She spoke great."
  },
  {
    "word": "ping-pong",
    "phonetic": "[' piŋpɔŋ]",
    "root": "ping + pong",
    "meaning": "乒乓球",
    "example": "I like the ping-pong."
  },
  {
    "word": "kite",
    "phonetic": "[kait]",
    "root": "kite (风筝)",
    "meaning": "风筝",
    "example": "I fly a kite in spring."
  },
  {
    "word": "young",
    "phonetic": "[jʌŋ]",
    "root": "young (年轻的 幼小的)",
    "meaning": "年轻的,幼小的",
    "example": "It is very young."
  },
  {
    "word": "pioneer",
    "phonetic": "[,paiə'niə]",
    "root": "pioneer (先锋)",
    "meaning": "先锋",
    "example": "This is the pioneer."
  },
  {
    "word": "men",
    "phonetic": "[men]",
    "root": "men (man的缩写形式)",
    "meaning": "man的缩写形式",
    "example": "This is the men."
  },
  {
    "word": "women",
    "phonetic": "['wimin]",
    "root": "women (woman的复数形式)",
    "meaning": "woman的复数形式",
    "example": "This is the women."
  },
  {
    "word": "only",
    "phonetic": "['əunli]",
    "root": "only (仅仅 只)",
    "meaning": "仅仅,只",
    "example": "He did it only."
  },
  {
    "word": "sky",
    "phonetic": "[skai]",
    "root": "sky (天空)",
    "meaning": "天空",
    "example": "The sky is blue."
  },
  {
    "word": "count",
    "phonetic": "[kaunt]",
    "root": "count (数 点数)",
    "meaning": "数,点数",
    "example": "Please count it."
  },
  {
    "word": "river",
    "phonetic": "['rivə]",
    "root": "river (江 河)",
    "meaning": "江,河",
    "example": "Look at the river."
  },
  {
    "word": "dog",
    "phonetic": "[dɔg]",
    "root": "dog (狗)",
    "meaning": "狗",
    "example": "The dog runs fast."
  },
  {
    "word": "light",
    "phonetic": "[lait]",
    "root": "light (灯)",
    "meaning": "灯",
    "example": "Turn on the light."
  },
  {
    "word": "animal",
    "phonetic": "['æniməl]",
    "root": "词根 anim(生命/心)",
    "meaning": "动物",
    "example": "Look at the animal."
  },
  {
    "word": "people",
    "phonetic": "['pi:pl]",
    "root": "people (人 人们)",
    "meaning": "人,人们",
    "example": "I like the people."
  },
  {
    "word": "little",
    "phonetic": "['litl]",
    "root": "little (& adv 小的 一点儿)",
    "meaning": "& adv 小的,一点儿,稍许",
    "example": "It looks little."
  },
  {
    "word": "sheep",
    "phonetic": "[ʃi:p]",
    "root": "sheep (绵羊)",
    "meaning": "绵羊",
    "example": "The sheep is eating grass."
  },
  {
    "word": "red",
    "phonetic": "[red]",
    "root": "red (& n 红色(的))",
    "meaning": "& n 红色(的)",
    "example": "This is very red."
  },
  {
    "word": "yellow",
    "phonetic": "['jeləu]",
    "root": "yellow (& n 黄色(的))",
    "meaning": "& n 黄色(的)",
    "example": "It is very yellow."
  },
  {
    "word": "blue",
    "phonetic": "[blu:]",
    "root": "blue (& n 蓝色(的))",
    "meaning": "& n 蓝色(的)",
    "example": "It looks blue."
  },
  {
    "word": "white",
    "phonetic": "[hwait]",
    "root": "white (& n 白色(的))",
    "meaning": "& n 白色(的)",
    "example": "This is very white."
  },
  {
    "word": "green",
    "phonetic": "[gri:n]",
    "root": "green (& n 绿色(的))",
    "meaning": "& n 绿色(的)",
    "example": "It is green."
  },
  {
    "word": "purple",
    "phonetic": "['pə:pl]",
    "root": "purple (& n 紫色(的))",
    "meaning": "& n 紫色(的)",
    "example": "It is very purple."
  },
  {
    "word": "grey",
    "phonetic": "[grei]",
    "root": "grey (& n 灰色(的) 灰白)",
    "meaning": "& n 灰色(的),灰白(的)",
    "example": "It is grey."
  },
  {
    "word": "sweater",
    "phonetic": "['swetə]",
    "root": "sweat(汗汗水) + -er(人/物/工具)",
    "meaning": "毛衣,厚运动衫",
    "example": "I can see the sweater."
  },
  {
    "word": "want",
    "phonetic": "[wɔnt]",
    "root": "want (要 想要)",
    "meaning": "要,想要",
    "example": "I want an apple."
  },
  {
    "word": "which",
    "phonetic": "[hwitʃ]",
    "root": "which (& adj 哪一个 哪些)",
    "meaning": "& adj 哪一个,哪些",
    "example": "Which one do you like?"
  },
  {
    "word": "clothes",
    "phonetic": "[kləuðz]",
    "root": "clothes (衣服)",
    "meaning": "衣服",
    "example": "Look at the clothes."
  },
  {
    "word": "line",
    "phonetic": "[lain]",
    "root": "line (线 绳索)",
    "meaning": "线,绳索",
    "example": "Look at the line."
  },
  {
    "word": "whose",
    "phonetic": "[hu:z]",
    "root": "whose (谁的)",
    "meaning": "谁的",
    "example": "Whose book is this?"
  },
  {
    "word": "blouse",
    "phonetic": "[blauz]",
    "root": "blouse (女衬衫)",
    "meaning": "女衬衫",
    "example": "This is the blouse."
  },
  {
    "word": "dress",
    "phonetic": "[dres]",
    "root": "dress (女服 (统称)衣服)",
    "meaning": "女服,(统称)衣服",
    "example": "I like the dress."
  },
  {
    "word": "shirt",
    "phonetic": "[ʃə:t]",
    "root": "shirt ((男式)衬衫)",
    "meaning": "(男式)衬衫",
    "example": "This is the shirt."
  },
  {
    "word": "trousers",
    "phonetic": "['trauzəz]",
    "root": "trousers (裤子)",
    "meaning": "裤子",
    "example": "I like the trousers."
  },
  {
    "word": "skirt",
    "phonetic": "[skə:t]",
    "root": "skirt (女裙)",
    "meaning": "女裙",
    "example": "I like the skirt."
  },
  {
    "word": "dark",
    "phonetic": "[dɑ:k]",
    "root": "dark (深(浓)色的 黑暗的)",
    "meaning": "深(浓)色的,黑暗的",
    "example": "It looks dark."
  },
  {
    "word": "yours",
    "phonetic": "[juəz]",
    "root": "yours (你的 你们的)",
    "meaning": "你的,你们的",
    "example": "This is yours."
  },
  {
    "word": "mine",
    "phonetic": "[main]",
    "root": "mine (我的)",
    "meaning": "我的",
    "example": "This pen is mine."
  },
  {
    "word": "hers",
    "phonetic": "[hə:z]",
    "root": "hers (她的)",
    "meaning": "她的",
    "example": "The bag is hers."
  },
  {
    "word": "ours",
    "phonetic": "['auəz]",
    "root": "ours (我们的)",
    "meaning": "我们的",
    "example": "The victory is ours."
  },
  {
    "word": "glove",
    "phonetic": "[glʌv]",
    "root": "glove (手套)",
    "meaning": "手套",
    "example": "I can see the glove."
  },
  {
    "word": "about",
    "phonetic": "[ə'baut]",
    "root": "about (关于 对于)",
    "meaning": "关于,对于",
    "example": "The book is about animals."
  },
  {
    "word": "beside",
    "phonetic": "[bi'said]",
    "root": "beside (在...旁边)",
    "meaning": "在...旁边",
    "example": "She sat beside me."
  },
  {
    "word": "watch",
    "phonetic": "[wɔtʃ]",
    "root": "watch (& v 手表观看 注视)",
    "meaning": "& v 手表观看,注视",
    "example": "I watch TV."
  },
  {
    "word": "give",
    "phonetic": "[giv]",
    "root": "give (给)",
    "meaning": "给",
    "example": "Give me a pen."
  },
  {
    "word": "time",
    "phonetic": "[taim]",
    "root": "time (时间)",
    "meaning": "时间",
    "example": "I can see the time."
  },
  {
    "word": "thirty",
    "phonetic": "['θə:ti]",
    "root": "thirty (三十)",
    "meaning": "三十",
    "example": "There are thirty students."
  },
  {
    "word": "late",
    "phonetic": "[leit]",
    "root": "late (& adv 迟的(地) )",
    "meaning": "& adv 迟的(地),晚的(地)",
    "example": "Don't be late."
  },
  {
    "word": "midnight",
    "phonetic": "['midnait]",
    "root": "mid-(中) + night(夜夜间)",
    "meaning": "午夜",
    "example": "Look at the midnight."
  },
  {
    "word": "noon",
    "phonetic": "[nu:n]",
    "root": "noon (中午 正午)",
    "meaning": "中午,正午",
    "example": "Look at the noon."
  },
  {
    "word": "past",
    "phonetic": "[pɑ:st]",
    "root": "past ((超)过 经过)",
    "meaning": "(超)过,经过",
    "example": "He walked past me."
  },
  {
    "word": "half",
    "phonetic": "[hɑ:f]",
    "root": "half (半 一半)",
    "meaning": "半,一半",
    "example": "It is half."
  },
  {
    "word": "quarter",
    "phonetic": "['kwɔ:tə]",
    "root": "quart(四) + -er(名词后缀)",
    "meaning": "一刻钟,四分之一",
    "example": "Look at the quarter."
  },
  {
    "word": "for",
    "phonetic": "[fɔ:]",
    "root": "for (为 给)",
    "meaning": "为,给",
    "example": "This gift is for you."
  },
  {
    "word": "break",
    "phonetic": "[breik]",
    "root": "break ((课间)休息 中断)",
    "meaning": "(课间)休息,中断",
    "example": "I like the break."
  },
  {
    "word": "lunch",
    "phonetic": "[lʌntʃ]",
    "root": "lunch (午餐)",
    "meaning": "午餐",
    "example": "This is the lunch."
  },
  {
    "word": "breakfast",
    "phonetic": "['brekfəst]",
    "root": "break(打破) + fast(禁食)",
    "meaning": "早餐",
    "example": "I eat breakfast at seven."
  },
  {
    "word": "clean",
    "phonetic": "[kli:n]",
    "root": "clean (把...弄干净 擦干净)",
    "meaning": "把...弄干净,擦干净",
    "example": "This is very clean."
  },
  {
    "word": "supper",
    "phonetic": "['sʌpə]",
    "root": "supper (晚餐)",
    "meaning": "晚餐",
    "example": "I like the supper."
  },
  {
    "word": "game",
    "phonetic": "[geim]",
    "root": "game (游戏 运动)",
    "meaning": "游戏,运动",
    "example": "This is the game."
  },
  {
    "word": "london",
    "phonetic": "['lʌndən]",
    "root": "london (伦敦)",
    "meaning": "伦敦",
    "example": "Look at the london."
  },
  {
    "word": "tokyo",
    "phonetic": "['təukiəu]",
    "root": "tokyo (东京)",
    "meaning": "东京",
    "example": "This is the tokyo."
  },
  {
    "word": "sydney",
    "phonetic": "['sidni]",
    "root": "sydney (悉尼)",
    "meaning": "悉尼",
    "example": "Look at the sydney."
  },
  {
    "word": "hour",
    "phonetic": "[auə]",
    "root": "hour (小时)",
    "meaning": "小时",
    "example": "Look at the hour."
  },
  {
    "word": "hundred",
    "phonetic": "['hʌndrəd]",
    "root": "hundred (百)",
    "meaning": "百",
    "example": "A hundred students joined."
  },
  {
    "word": "yourself",
    "phonetic": "[juə'self]",
    "root": "your(你的) + self(自己)",
    "meaning": "你自己",
    "example": "I like the yourself."
  },
  {
    "word": "bedroom",
    "phonetic": "['bedrum]",
    "root": "bed(床) + room(房间)",
    "meaning": "卧室",
    "example": "I sleep in my bedroom."
  },
  {
    "word": "doll",
    "phonetic": "[dɔl]",
    "root": "doll (玩具娃娃)",
    "meaning": "玩具娃娃",
    "example": "I like the doll."
  },
  {
    "word": "else",
    "phonetic": "[els]",
    "root": "else (& adj 别(的) 其)",
    "meaning": "& adj 别(的),其他(的)",
    "example": "She spoke else."
  },
  {
    "word": "tall",
    "phonetic": "[tɔ:l]",
    "root": "tall (高的)",
    "meaning": "高的",
    "example": "The tree is tall."
  },
  {
    "word": "funny",
    "phonetic": "['fʌni]",
    "root": "funny (滑稽的 有趣的)",
    "meaning": "滑稽的,有趣的",
    "example": "It looks funny."
  },
  {
    "word": "favourite",
    "phonetic": "['feivərit]",
    "root": "favourite (特别喜爱的)",
    "meaning": "特别喜爱的",
    "example": "This is very favourite."
  },
  {
    "word": "e-mail",
    "phonetic": "[i:'meil]",
    "root": "e-(电子) + mail(邮件)",
    "meaning": "电子邮件",
    "example": "Send me an e-mail."
  },
  {
    "word": "speak",
    "phonetic": "[spi:k]",
    "root": "speak (讲 说)",
    "meaning": "讲,说",
    "example": "He speaks English."
  },
  {
    "word": "next",
    "phonetic": "['nekst]",
    "root": "next (下一个)",
    "meaning": "下一个",
    "example": "It is next."
  },
  {
    "word": "term",
    "phonetic": "[tə:m]",
    "root": "term (学期)",
    "meaning": "学期",
    "example": "Look at the term."
  },
  {
    "word": "minute",
    "phonetic": "['minit]",
    "root": "词根 min(小)",
    "meaning": "分钟,一会儿",
    "example": "Look at the minute."
  },
  {
    "word": "tuesday",
    "phonetic": "['tju:zdi]",
    "root": "Tiw(战神) + day(日)",
    "meaning": "星期二",
    "example": "I can see the tuesday."
  },
  {
    "word": "february",
    "phonetic": "['februəri]",
    "root": "february (二月)",
    "meaning": "二月",
    "example": "This is the february."
  },
  {
    "word": "eighteenth",
    "phonetic": "['ei'ti:nθ]",
    "root": "eighteen(十八) + -th(第…)",
    "meaning": "第十八",
    "example": "There are eighteenth apples."
  },
  {
    "word": "listen",
    "phonetic": "['lisn]",
    "root": "listen (听)",
    "meaning": "听",
    "example": "Listen to the teacher."
  },
  {
    "word": "careful",
    "phonetic": "['kɛəfəl]",
    "root": "care(介意 在乎 关心) + -ful(充满...的)",
    "meaning": "小心的;仔细的",
    "example": "It is very careful."
  },
  {
    "word": "carefully",
    "phonetic": "['kɛəfəli]",
    "root": "careful(小心的 仔细的) + -ly(副词（...地）)",
    "meaning": "小心地;仔细地",
    "example": "She spoke carefully."
  },
  {
    "word": "draw",
    "phonetic": "[drɔ:]",
    "root": "draw (画 绘制)",
    "meaning": "画;绘制",
    "example": "I draw it."
  },
  {
    "word": "face",
    "phonetic": "[feis]",
    "root": "face (脸 面孔)",
    "meaning": "脸;面孔",
    "example": "I can see the face."
  },
  {
    "word": "eye",
    "phonetic": "[ai]",
    "root": "eye (眼睛)",
    "meaning": "眼睛",
    "example": "I have two eyes."
  },
  {
    "word": "ear",
    "phonetic": "[iə]",
    "root": "ear (耳朵)",
    "meaning": "耳朵",
    "example": "This is the ear."
  },
  {
    "word": "leg",
    "phonetic": "[leg]",
    "root": "leg (腿)",
    "meaning": "腿",
    "example": "The horse has long legs."
  },
  {
    "word": "hand",
    "phonetic": "[hænd]",
    "root": "hand (手)",
    "meaning": "手",
    "example": "I like the hand."
  },
  {
    "word": "long",
    "phonetic": "[lɔŋ]",
    "root": "long (长的)",
    "meaning": "长的",
    "example": "The river is long."
  },
  {
    "word": "short",
    "phonetic": "[ʃɔ:t]",
    "root": "short (短的 矮的)",
    "meaning": "短的;矮的",
    "example": "It is very short."
  },
  {
    "word": "mouth",
    "phonetic": "[mauθ]",
    "root": "mouth (嘴)",
    "meaning": "嘴",
    "example": "Open your mouth."
  },
  {
    "word": "say",
    "phonetic": "[sei]",
    "root": "say (说 讲)",
    "meaning": "说;讲",
    "example": "Please say it again."
  },
  {
    "word": "tick",
    "phonetic": "[tik]",
    "root": "tick ((钟表等滴嗒的)声音)",
    "meaning": "(钟表等滴嗒的)声音",
    "example": "We tick it."
  },
  {
    "word": "heavy",
    "phonetic": "['hevi]",
    "root": "heavy (重的)",
    "meaning": "重的",
    "example": "The box is heavy."
  },
  {
    "word": "empty",
    "phonetic": "['empti]",
    "root": "empty (空的)",
    "meaning": "空的",
    "example": "This is very empty."
  },
  {
    "word": "certainly",
    "phonetic": "['sə:tənli]",
    "root": "certain(（未指明真实名称的）某…) + -ly(副词（...地）)",
    "meaning": "当然",
    "example": "He ran certainly."
  },
  {
    "word": "full",
    "phonetic": "[ful]",
    "root": "full (满的)",
    "meaning": "满的",
    "example": "The glass is full."
  },
  {
    "word": "carry",
    "phonetic": "['kæri]",
    "root": "carry (携带 搬运 运送)",
    "meaning": "携带;搬运;运送",
    "example": "I carry the bag."
  },
  {
    "word": "so",
    "phonetic": "[səu]",
    "root": "so (这么 那么)",
    "meaning": "这么;那么",
    "example": "I was tired, so I slept."
  },
  {
    "word": "tape",
    "phonetic": "[teip]",
    "root": "tape (磁带)",
    "meaning": "磁带",
    "example": "This is the tape."
  },
  {
    "word": "basket",
    "phonetic": "['bɑ:skit]",
    "root": "basket (篮子)",
    "meaning": "篮子",
    "example": "This is the basket."
  },
  {
    "word": "bottle",
    "phonetic": "['bɔtl]",
    "root": "bottle (瓶)",
    "meaning": "瓶",
    "example": "This is the bottle."
  },
  {
    "word": "juice",
    "phonetic": "[dʒu:s]",
    "root": "juice ((水果 蔬菜 肉等的)汁)",
    "meaning": "(水果;蔬菜;肉等的)汁;水汁",
    "example": "Look at the juice."
  },
  {
    "word": "head",
    "phonetic": "[hed]",
    "root": "head (头 头部)",
    "meaning": "头;头部",
    "example": "Look at the head."
  },
  {
    "word": "nose",
    "phonetic": "[nəuz]",
    "root": "nose (鼻子)",
    "meaning": "鼻子",
    "example": "The dog has a black nose."
  },
  {
    "word": "hair",
    "phonetic": "[hɛə]",
    "root": "hair (头发)",
    "meaning": "头发",
    "example": "Her hair is long."
  },
  {
    "word": "arm",
    "phonetic": "[ɑ:m]",
    "root": "arm (手臂 胳膊)",
    "meaning": "手臂;胳膊",
    "example": "Look at the arm."
  },
  {
    "word": "foot",
    "phonetic": "[fut]",
    "root": "foot (脚(pl.feet))",
    "meaning": "脚(pl.feet)",
    "example": "This is the foot."
  },
  {
    "word": "wardrobe",
    "phonetic": "['wɔ:drəub]",
    "root": "ward(存放) + robe(衣服)",
    "meaning": "衣柜",
    "example": "Look at the wardrobe."
  },
  {
    "word": "day",
    "phonetic": "[dei]",
    "root": "day (日 天)",
    "meaning": "日;天",
    "example": "Look at the day."
  },
  {
    "word": "from",
    "phonetic": "[frɔm]",
    "root": "from (从.....起)",
    "meaning": "从.....起",
    "example": "I am from China."
  },
  {
    "word": "zoo",
    "phonetic": "[zu:]",
    "root": "zoo (动物园)",
    "meaning": "动物园",
    "example": "We see animals at the zoo."
  },
  {
    "word": "away",
    "phonetic": "[ə'wei]",
    "root": "away (离开)",
    "meaning": "离开",
    "example": "They worked away."
  },
  {
    "word": "out",
    "phonetic": "[aut]",
    "root": "out (在外)",
    "meaning": "在外",
    "example": "They worked out."
  },
  {
    "word": "sock",
    "phonetic": "[sɔk]",
    "root": "sock (短袜)",
    "meaning": "短袜",
    "example": "Look at the sock."
  },
  {
    "word": "other",
    "phonetic": "['ʌðə]",
    "root": "other (别的 其他的)",
    "meaning": "别的;其他的",
    "example": "It is very other."
  },
  {
    "word": "wrong",
    "phonetic": "[rɔ:ŋ]",
    "root": "wrong (不正确的 错误的)",
    "meaning": "不正确的;错误的",
    "example": "This is very wrong."
  },
  {
    "word": "broken",
    "phonetic": "['brəukən]",
    "root": "broken (弄坏了的)",
    "meaning": "弄坏了的",
    "example": "This is very broken."
  },
  {
    "word": "catch",
    "phonetic": "[kætʃ]",
    "root": "catch (捉 抓住)",
    "meaning": "捉;抓住",
    "example": "Please catch it."
  },
  {
    "word": "him",
    "phonetic": "[him]",
    "root": "him (他(宾格))",
    "meaning": "他(宾格)",
    "example": "I saw him."
  },
  {
    "word": "goodness",
    "phonetic": "['gudnis]",
    "root": "good(好的) + -ness(名词（性质/状态）)",
    "meaning": "善良;美德",
    "example": "Look at the goodness."
  },
  {
    "word": "plane",
    "phonetic": "[plein]",
    "root": "plane (飞机)",
    "meaning": "飞机",
    "example": "The plane flies high."
  },
  {
    "word": "mend",
    "phonetic": "[mend]",
    "root": "mend (修补 修理)",
    "meaning": "修补;修理",
    "example": "You can mend it."
  },
  {
    "word": "knife",
    "phonetic": "[naif]",
    "root": "knife ((pl.knives) )",
    "meaning": "(pl.knives) 小刀",
    "example": "I can see the knife."
  },
  {
    "word": "robot",
    "phonetic": "['rəubɔt]",
    "root": "robot (机器人)",
    "meaning": "机器人",
    "example": "The robot can talk."
  },
  {
    "word": "body",
    "phonetic": "['bɔdi]",
    "root": "body (身体)",
    "meaning": "身体",
    "example": "This is the body."
  },
  {
    "word": "lost",
    "phonetic": "[lɔst]",
    "root": "lost (丢失的 丢去的)",
    "meaning": "丢失的;丢去的",
    "example": "It is very lost."
  },
  {
    "word": "tell",
    "phonetic": "[tel]",
    "root": "tell (告诉 讲述)",
    "meaning": "告诉;讲述",
    "example": "Tell me a story."
  },
  {
    "word": "round",
    "phonetic": "[raund]",
    "root": "round (球形的 圆的)",
    "meaning": "球形的 ;圆的",
    "example": "It looks round."
  },
  {
    "word": "mummy",
    "phonetic": "['mʌmi]",
    "root": "mummy ((口语)妈妈)",
    "meaning": "(口语)妈妈",
    "example": "I can see the mummy."
  },
  {
    "word": "pleasure",
    "phonetic": "['pleʒə]",
    "root": "pleasure (愉快 高兴)",
    "meaning": "愉快;高兴",
    "example": "I can see the pleasure."
  },
  {
    "word": "food",
    "phonetic": "[fu:d]",
    "root": "food (食物)",
    "meaning": "食物",
    "example": "This is the food."
  },
  {
    "word": "drink",
    "phonetic": "[driŋk]",
    "root": "drink (& v 饮料 喝)",
    "meaning": "& v 饮料 喝",
    "example": "I drink water."
  },
  {
    "word": "hungry",
    "phonetic": "['hʌŋgri]",
    "root": "hungry (饥饿的)",
    "meaning": "饥饿的",
    "example": "This is very hungry."
  },
  {
    "word": "thirsty",
    "phonetic": "['θə:sti]",
    "root": "thirsty (口渴的)",
    "meaning": "口渴的",
    "example": "It is thirsty."
  },
  {
    "word": "water",
    "phonetic": "['wɔ:tə]",
    "root": "water (& v 水 浇水)",
    "meaning": "& v 水;浇水",
    "example": "I like the water."
  },
  {
    "word": "eat",
    "phonetic": "[i:t]",
    "root": "eat (吃)",
    "meaning": "吃",
    "example": "I eat an apple."
  },
  {
    "word": "rice",
    "phonetic": "[rais]",
    "root": "rice (米饭 大米)",
    "meaning": "米饭;大米",
    "example": "I can see the rice."
  },
  {
    "word": "bread",
    "phonetic": "[bred]",
    "root": "bread (面包)",
    "meaning": "面包",
    "example": "I eat bread for breakfast."
  },
  {
    "word": "meat",
    "phonetic": "[mi:t]",
    "root": "meat (肉)",
    "meaning": "肉",
    "example": "We eat meat and vegetables."
  },
  {
    "word": "tea",
    "phonetic": "[ti:]",
    "root": "tea (茶)",
    "meaning": "茶",
    "example": "Look at the tea."
  },
  {
    "word": "milk",
    "phonetic": "[milk]",
    "root": "milk (牛奶)",
    "meaning": "牛奶",
    "example": "I drink milk every morning."
  },
  {
    "word": "glass",
    "phonetic": "[glɑ:s]",
    "root": "glass (玻璃杯)",
    "meaning": "玻璃杯",
    "example": "Look at the glass."
  },
  {
    "word": "porridge",
    "phonetic": "['pɔridʒ]",
    "root": "porridge (粥 稀饭)",
    "meaning": "粥;稀饭",
    "example": "Look at the porridge."
  },
  {
    "word": "fish",
    "phonetic": "[fiʃ]",
    "root": "fish (鱼)",
    "meaning": "鱼",
    "example": "The fish swims in the water."
  },
  {
    "word": "dumpling",
    "phonetic": "['dʌmpliŋ]",
    "root": "dumpling (饺子)",
    "meaning": "饺子",
    "example": "This is the dumpling."
  },
  {
    "word": "fruit",
    "phonetic": "[fru:t]",
    "root": "fruit (水果)",
    "meaning": "水果",
    "example": "Eat more fruit."
  },
  {
    "word": "piece",
    "phonetic": "[pi:s]",
    "root": "piece (一张(片 张))",
    "meaning": "一张(片;张)",
    "example": "This is the piece."
  },
  {
    "word": "hamburger",
    "phonetic": "['hæmbə:gə]",
    "root": "hamburger (汉堡包)",
    "meaning": "汉堡包",
    "example": "I can see the hamburger."
  },
  {
    "word": "noodle",
    "phonetic": "['nu:dl]",
    "root": "noodle (面条)",
    "meaning": "面条",
    "example": "I like the noodle."
  },
  {
    "word": "potato",
    "phonetic": "[pə'teitəu]",
    "root": "potato (pl.potatoes )",
    "meaning": "pl.potatoes 马铃薯;土豆",
    "example": "I like the potato."
  },
  {
    "word": "chips",
    "phonetic": "[tʃip]",
    "root": "chips ((口语)炸士豆儿条)",
    "meaning": "(口语)炸士豆儿条",
    "example": "I like the chips."
  },
  {
    "word": "coke",
    "phonetic": "[kəuk]",
    "root": "coke ((口语)可口可乐)",
    "meaning": "(口语)可口可乐",
    "example": "This is the coke."
  },
  {
    "word": "coffee",
    "phonetic": "['kɔfi]",
    "root": "coffee (咖啡)",
    "meaning": "咖啡",
    "example": "Look at the coffee."
  },
  {
    "word": "madam",
    "phonetic": "['mædəm]",
    "root": "madam (夫人 女士)",
    "meaning": "夫人;女士",
    "example": "Look at the madam."
  },
  {
    "word": "ice",
    "phonetic": "[ais]",
    "root": "ice (冰)",
    "meaning": "冰",
    "example": "I like the ice."
  },
  {
    "word": "cream",
    "phonetic": "[kri:m]",
    "root": "cream (奶油 乳脂)",
    "meaning": "奶油;乳脂",
    "example": "This is the cream."
  },
  {
    "word": "different",
    "phonetic": "['difərənt]",
    "root": "differ(相异有区别) + -ent(...的/人/物)",
    "meaning": "不同的",
    "example": "This is very different."
  },
  {
    "word": "vegetable",
    "phonetic": "['vedʒitəbl]",
    "root": "vegetable (蔬菜)",
    "meaning": "蔬菜",
    "example": "Eat more vegetables."
  },
  {
    "word": "sometimes",
    "phonetic": "['sʌmtaimz]",
    "root": "sometimes (有时)",
    "meaning": "有时",
    "example": "I sometimes read at night."
  },
  {
    "word": "sport",
    "phonetic": "[spɔ:t]",
    "root": "sport (运动)",
    "meaning": "运动",
    "example": "Look at the sport."
  },
  {
    "word": "ouch",
    "phonetic": "[autʃ]",
    "root": "ouch ((突然感到病痛时发出的声)",
    "meaning": "(突然感到病痛时发出的声音)啊呀",
    "example": "I like the ouch."
  },
  {
    "word": "basketball",
    "phonetic": "['bæskitbɔ:l]",
    "root": "basket(篮子) + ball(球)",
    "meaning": "蓝球",
    "example": "I can see the basketball."
  },
  {
    "word": "easy",
    "phonetic": "['i:zi]",
    "root": "easy (容易的)",
    "meaning": "容易的",
    "example": "It looks easy."
  },
  {
    "word": "pass",
    "phonetic": "[pɑ:s]",
    "root": "pass (传递)",
    "meaning": "传递",
    "example": "Please pass me the salt."
  },
  {
    "word": "try",
    "phonetic": "[trai]",
    "root": "try (试(做) 设法 努力)",
    "meaning": "试(做);设法;努力",
    "example": "Try your best."
  },
  {
    "word": "yo-yo",
    "phonetic": "['jəujəu]",
    "root": "yo + yo",
    "meaning": "溜溜球 (一种玩具)",
    "example": "I can see the yo-yo."
  },
  {
    "word": "throw",
    "phonetic": "[θrəu]",
    "root": "throw (投 掷)",
    "meaning": "投,掷",
    "example": "This is the throw."
  },
  {
    "word": "hard",
    "phonetic": "[hɑ:d]",
    "root": "hard (困难的)",
    "meaning": "困难的",
    "example": "He studies hard."
  },
  {
    "word": "ride",
    "phonetic": "[raid]",
    "root": "ride (骑(自行车 马等))",
    "meaning": "骑(自行车,马等)",
    "example": "Look at the ride."
  },
  {
    "word": "swim",
    "phonetic": "[swim]",
    "root": "swim (游泳)",
    "meaning": "游泳",
    "example": "I swim in summer."
  },
  {
    "word": "skate",
    "phonetic": "[skeit]",
    "root": "skate (滑冰 溜冰)",
    "meaning": "滑冰,溜冰",
    "example": "You can skate it."
  },
  {
    "word": "fly",
    "phonetic": "[flai]",
    "root": "fly (放(风筝 飞机模型等))",
    "meaning": "放(风筝,飞机模型等)",
    "example": "Birds fly in the sky."
  },
  {
    "word": "card",
    "phonetic": "[kɑ:d]",
    "root": "card (纸牌 卡片)",
    "meaning": "纸牌,卡片",
    "example": "Look at the card."
  },
  {
    "word": "volleyball",
    "phonetic": "['vɔli,bɔ:l]",
    "root": "volley(凌空击球) + ball(球)",
    "meaning": "排球",
    "example": "Look at the volleyball."
  },
  {
    "word": "jump",
    "phonetic": "[dʒʌmp]",
    "root": "jump (跳)",
    "meaning": "跳",
    "example": "The cat can jump high."
  },
  {
    "word": "sing",
    "phonetic": "[siŋ]",
    "root": "sing (唱 唱歌)",
    "meaning": "唱,唱歌",
    "example": "I like the sing."
  },
  {
    "word": "run",
    "phonetic": "[rʌn]",
    "root": "run (跑)",
    "meaning": "跑",
    "example": "He runs fast."
  },
  {
    "word": "high",
    "phonetic": "[hai]",
    "root": "high (& adv 高的(地))",
    "meaning": "& adv 高的(地)",
    "example": "It looks high."
  },
  {
    "word": "then",
    "phonetic": "[ðen]",
    "root": "then (那么 然后)",
    "meaning": "那么,然后",
    "example": "We went home, then we ate."
  },
  {
    "word": "question",
    "phonetic": "['kwestʃən]",
    "root": "词根 quest(询问)",
    "meaning": "问题",
    "example": "You can question it."
  },
  {
    "word": "postal",
    "phonetic": "['pəustəl]",
    "root": "post(邮政 邮寄 邮件) + -al(...的)",
    "meaning": "邮政的",
    "example": "It is postal."
  },
  {
    "word": "code",
    "phonetic": "[kəud]",
    "root": "code (密码 符号)",
    "meaning": "密码,符号",
    "example": "I can see the code."
  },
  {
    "word": "ski",
    "phonetic": "[ski:]",
    "root": "ski (滑雪)",
    "meaning": "滑雪",
    "example": "I can see the ski."
  },
  {
    "word": "tennis",
    "phonetic": "['tenis]",
    "root": "词根 ten(持有)",
    "meaning": "网球(运动)",
    "example": "I like the tennis."
  },
  {
    "word": "roller-skating",
    "phonetic": "['rəuləskeitiŋ]",
    "root": "roller + skating",
    "meaning": "滑旱冰",
    "example": "Look at the roller-skating."
  },
  {
    "word": "chess",
    "phonetic": "[tʃes]",
    "root": "chess (国际象棋)",
    "meaning": "国际象棋",
    "example": "Look at the chess."
  },
  {
    "word": "fan",
    "phonetic": "[fæn]",
    "root": "fan ((口语电影 运动等的)迷)",
    "meaning": "(口语电影,运动等的)迷",
    "example": "I like the fan."
  },
  {
    "word": "player",
    "phonetic": "['pleiə]",
    "root": "play(玩) + -er(人/物/工具)",
    "meaning": "比赛者,选手",
    "example": "I can see the player."
  },
  {
    "word": "team",
    "phonetic": "[ti:m]",
    "root": "team (队 组)",
    "meaning": "队,组",
    "example": "I can see the team."
  },
  {
    "word": "every",
    "phonetic": "['evri]",
    "root": "every (每一 每个的)",
    "meaning": "每一,每个的",
    "example": "It is every."
  },
  {
    "word": "friday",
    "phonetic": "['fraidi]",
    "root": "Frigg(女神) + day(日)",
    "meaning": "星期五",
    "example": "I like the friday."
  },
  {
    "word": "make",
    "phonetic": "[meik]",
    "root": "make (做 制作)",
    "meaning": "做,制作",
    "example": "She makes a cake."
  },
  {
    "word": "homework",
    "phonetic": "['həumwə:k]",
    "root": "home(家) + work(作业)",
    "meaning": "家庭作业",
    "example": "Look at the homework."
  },
  {
    "word": "read",
    "phonetic": "[ri:d]",
    "root": "read (读 阅读)",
    "meaning": "读,阅读",
    "example": "I read a book."
  },
  {
    "word": "write",
    "phonetic": "[rait]",
    "root": "write (写)",
    "meaning": "写",
    "example": "Write your name here."
  },
  {
    "word": "sleep",
    "phonetic": "[sli:p]",
    "root": "sleep (睡 睡觉)",
    "meaning": "睡,睡觉",
    "example": "I sleep eight hours."
  },
  {
    "word": "cook",
    "phonetic": "[kuk]",
    "root": "cook (& n 烹调 煮 烧 炊)",
    "meaning": "& n 烹调,煮,烧 炊事员,厨师",
    "example": "Look at the cook."
  },
  {
    "word": "talk",
    "phonetic": "[tɔ:k]",
    "root": "talk (说话 谈话)",
    "meaning": "说话,谈话",
    "example": "They talked for an hour."
  },
  {
    "word": "close",
    "phonetic": "[kləuz]",
    "root": "close (关 闭)",
    "meaning": "关;闭",
    "example": "Close the window."
  },
  {
    "word": "wear",
    "phonetic": "[wɛə]",
    "root": "wear (穿)",
    "meaning": "穿",
    "example": "I wear a coat in winter."
  },
  {
    "word": "sunday",
    "phonetic": "['sʌndi]",
    "root": "sun(太阳) + day(日)",
    "meaning": "星期日",
    "example": "Look at the sunday."
  },
  {
    "word": "park",
    "phonetic": "[pɑ:k]",
    "root": "park (公园)",
    "meaning": "公园",
    "example": "We play in the park."
  },
  {
    "word": "toy",
    "phonetic": "[tɔi]",
    "root": "toy (玩具 玩物)",
    "meaning": "玩具;玩物",
    "example": "This is the toy."
  },
  {
    "word": "lake",
    "phonetic": "[leik]",
    "root": "lake (湖)",
    "meaning": "湖",
    "example": "I like the lake."
  },
  {
    "word": "shop",
    "phonetic": "[ʃɔp]",
    "root": "shop (商店)",
    "meaning": "商店",
    "example": "You can shop it."
  },
  {
    "word": "closed",
    "phonetic": "[kləuzd]",
    "root": "closed (关着的)",
    "meaning": "关着的",
    "example": "It is very closed."
  },
  {
    "word": "early",
    "phonetic": "['ə:li]",
    "root": "词根 ear(早) + -ly(...地)",
    "meaning": "& adv 早的(地)初期",
    "example": "I get up early."
  },
  {
    "word": "supermarket",
    "phonetic": "['sju:pə,mɑ:kit]",
    "root": "super-(超/上) + market(市场 集市)",
    "meaning": "超级市场",
    "example": "I like the supermarket."
  },
  {
    "word": "wednesday",
    "phonetic": "['wenzdi]",
    "root": "Woden(主神) + day(日)",
    "meaning": "星期三",
    "example": "This is the wednesday."
  },
  {
    "word": "borrow",
    "phonetic": "['bɔrəu]",
    "root": "borrow (借)",
    "meaning": "借",
    "example": "We borrow it."
  },
  {
    "word": "thursday",
    "phonetic": "['θə:zdi]",
    "root": "Thor(雷神) + day(日)",
    "meaning": "星期四",
    "example": "This is the thursday."
  },
  {
    "word": "week",
    "phonetic": "[wi:k]",
    "root": "week (周 星期)",
    "meaning": "周;星期",
    "example": "Look at the week."
  },
  {
    "word": "monday",
    "phonetic": "['mʌndei]",
    "root": "moon(月) + day(日)",
    "meaning": "星期一",
    "example": "Look at the monday."
  },
  {
    "word": "saturday",
    "phonetic": "['sætədi]",
    "root": "Saturn(农神) + day(日)",
    "meaning": "星期六",
    "example": "I can see the saturday."
  },
  {
    "word": "dictionary",
    "phonetic": "['dikʃəneri]",
    "root": "词根 dict(说)",
    "meaning": "字典;词典",
    "example": "This is the dictionary."
  },
  {
    "word": "back",
    "phonetic": "[bæk]",
    "root": "back (回(原处) 向后)",
    "meaning": "回(原处) ;向后",
    "example": "He ran back."
  },
  {
    "word": "lot",
    "phonetic": "[lɔt]",
    "root": "lot (许多)",
    "meaning": "许多",
    "example": "I can see the lot."
  },
  {
    "word": "evening",
    "phonetic": "['i:vniŋ]",
    "root": "evening (傍晚 晚上)",
    "meaning": "傍晚;晚上",
    "example": "Look at the evening."
  },
  {
    "word": "model",
    "phonetic": "['mɔdl]",
    "root": "model (模型 模范 样式)",
    "meaning": "模型;模范 ;样式",
    "example": "I can see the model."
  },
  {
    "word": "rest",
    "phonetic": "[rest]",
    "root": "rest (休息)",
    "meaning": "休息",
    "example": "Look at the rest."
  },
  {
    "word": "maths",
    "phonetic": "[mæθs]",
    "root": "maths ((英式拼法)数学)",
    "meaning": "(英式拼法)数学",
    "example": "I like the maths."
  },
  {
    "word": "math",
    "phonetic": "[mæθ]",
    "root": "math ((美式拼法)数学)",
    "meaning": "(美式拼法)数学",
    "example": "Look at the math."
  },
  {
    "word": "fun",
    "phonetic": "[fʌn]",
    "root": "fun (有趣的 愉快的)",
    "meaning": "有趣的;愉快的",
    "example": "It is fun."
  },
  {
    "word": "yeah",
    "phonetic": "[jɛə]",
    "root": "yeah ((口语)是的 嗯)",
    "meaning": "(口语)是的;嗯",
    "example": "He ran yeah."
  },
  {
    "word": "straight",
    "phonetic": "[streit]",
    "root": "straight (直的)",
    "meaning": "直的",
    "example": "It looks straight."
  },
  {
    "word": "use",
    "phonetic": "[ju:z]",
    "root": "use (用 使用 应用)",
    "meaning": "用;使用;应用",
    "example": "I use a pen."
  },
  {
    "word": "wheel",
    "phonetic": "[hwi:l]",
    "root": "wheel (轮 机轮)",
    "meaning": "轮;机轮",
    "example": "I like the wheel."
  },
  {
    "word": "into",
    "phonetic": "['intu:]",
    "root": "into (到.....里 向内)",
    "meaning": "到.....里;向内",
    "example": "He walked into the room."
  },
  {
    "word": "music",
    "phonetic": "['mju:zik]",
    "root": "music (音乐 乐曲)",
    "meaning": "音乐;乐曲",
    "example": "I can see the music."
  },
  {
    "word": "worried",
    "phonetic": "['wʌrid]",
    "root": "worried (担心的 烦恼的)",
    "meaning": "担心的,烦恼的",
    "example": "It is very worried."
  },
  {
    "word": "save",
    "phonetic": "[seiv]",
    "root": "save (救 挽救 节省)",
    "meaning": "救,挽救,节省",
    "example": "We save it."
  },
  {
    "word": "ticket",
    "phonetic": "['tikit]",
    "root": "ticket (票 券)",
    "meaning": "票,券",
    "example": "Look at the ticket."
  },
  {
    "word": "new york",
    "phonetic": "['nju:leid]",
    "root": "new york (纽约)",
    "meaning": "纽约",
    "example": "I like the new york."
  },
  {
    "word": "learn",
    "phonetic": "[lə:n]",
    "root": "learn (学 学习)",
    "meaning": "学,学习",
    "example": "I learn English."
  },
  {
    "word": "meeting",
    "phonetic": "['mi:tiŋ]",
    "root": "meet(见面) + -ing(名词后缀)",
    "meaning": "会,会议",
    "example": "I like the meeting."
  },
  {
    "word": "bring",
    "phonetic": "[briŋ]",
    "root": "bring (带来 拿来)",
    "meaning": "带来,拿来",
    "example": "Bring your homework."
  },
  {
    "word": "foreign",
    "phonetic": "['fɔrin]",
    "root": "foreign (外国的)",
    "meaning": "外国的",
    "example": "It is very foreign."
  },
  {
    "word": "difference",
    "phonetic": "['difərəns]",
    "root": "differ(相异有区别) + -ence(名词（性质/状态）)",
    "meaning": "不同,差异",
    "example": "I can see the difference."
  },
  {
    "word": "each",
    "phonetic": "[i:tʃ]",
    "root": "each (& pron 各自 各个)",
    "meaning": "& pron 各自,各个",
    "example": "She spoke each."
  },
  {
    "word": "australia",
    "phonetic": "[ɔ:s'treiljə]",
    "root": "australia (澳大利亚)",
    "meaning": "澳大利亚",
    "example": "Look at the australia."
  },
  {
    "word": "canada",
    "phonetic": "['kænədə]",
    "root": "canada (加拿大)",
    "meaning": "加拿大",
    "example": "This is the canada."
  },
  {
    "word": "japan",
    "phonetic": "[dʒə'pæn]",
    "root": "japan (日本)",
    "meaning": "日本",
    "example": "This is the japan."
  },
  {
    "word": "french",
    "phonetic": "[frentʃ]",
    "root": "french (法语)",
    "meaning": "法语",
    "example": "This is the french."
  },
  {
    "word": "hotel",
    "phonetic": "[həu'tel]",
    "root": "hotel (旅馆 饭馆)",
    "meaning": "旅馆,饭馆",
    "example": "Look at the hotel."
  },
  {
    "word": "building",
    "phonetic": "['bildiŋ]",
    "root": "build(建造) + -ing(名词后缀)",
    "meaning": "建筑物",
    "example": "The building is tall."
  },
  {
    "word": "follow",
    "phonetic": "['fɔləu]",
    "root": "follow (跟随)",
    "meaning": "跟随",
    "example": "We follow it."
  },
  {
    "word": "first",
    "phonetic": "[fə:st]",
    "root": "first (& adv 第一 首先 )",
    "meaning": "& adv 第一,首先,最初",
    "example": "He came first."
  },
  {
    "word": "postcard",
    "phonetic": "['pəust,kɑ:d]",
    "root": "post(邮政) + card(卡片)",
    "meaning": "明信片",
    "example": "Look at the postcard."
  },
  {
    "word": "teach",
    "phonetic": "[ti:tʃ]",
    "root": "teach (教 教书)",
    "meaning": "教,教书",
    "example": "She teaches English."
  },
  {
    "word": "dinner",
    "phonetic": "['dinə]",
    "root": "dinner (正餐 晚餐)",
    "meaning": "正餐,晚餐",
    "example": "This is the dinner."
  },
  {
    "word": "soon",
    "phonetic": "[su:n]",
    "root": "soon (不久 一会儿)",
    "meaning": "不久,一会儿",
    "example": "I will be back soon."
  },
  {
    "word": "stay",
    "phonetic": "[stei]",
    "root": "stay (停留(在某处))",
    "meaning": "停留(在某处)",
    "example": "Please stay here."
  },
  {
    "word": "toronto",
    "phonetic": "[tə'rɔntəu]",
    "root": "toronto (多伦多(加拿大港市))",
    "meaning": "多伦多(加拿大港市)",
    "example": "I can see the toronto."
  },
  {
    "word": "schoolboy",
    "phonetic": "['sku:lbɔi]",
    "root": "school(学校) + boy(男孩)",
    "meaning": "(中小学的)男学生",
    "example": "Look at the schoolboy."
  },
  {
    "word": "country",
    "phonetic": "['kʌntri]",
    "root": "country (国家)",
    "meaning": "国家",
    "example": "This is the country."
  },
  {
    "word": "france",
    "phonetic": "[frɑ:ns]",
    "root": "france (法国)",
    "meaning": "法国",
    "example": "I like the france."
  },
  {
    "word": "textbook",
    "phonetic": "['tekstbuk]",
    "root": "text(课文) + book(书)",
    "meaning": "课本",
    "example": "This is the textbook."
  },
  {
    "word": "australian",
    "phonetic": "[ɔ:s'treiljən]",
    "root": "australian (澳大利亚人)",
    "meaning": "澳大利亚人",
    "example": "It looks australian."
  },
  {
    "word": "canadian",
    "phonetic": "[kə'neidiən]",
    "root": "canadian (加拿大人)",
    "meaning": "加拿大人",
    "example": "It is canadian."
  },
  {
    "word": "city",
    "phonetic": "['siti]",
    "root": "city (城市)",
    "meaning": "城市",
    "example": "Shanghai is a big city."
  },
  {
    "word": "foreigner",
    "phonetic": "['fɔ:rinə]",
    "root": "foreign(外国的) + -er(人/物/工具)",
    "meaning": "外国人",
    "example": "I can see the foreigner."
  },
  {
    "word": "visit",
    "phonetic": "['vizit]",
    "root": "词根 vis(看)",
    "meaning": "访问,参观,拜访",
    "example": "I like the visit."
  },
  {
    "word": "word",
    "phonetic": "[wə:d]",
    "root": "word (词 单词)",
    "meaning": "词,单词",
    "example": "This is the word."
  },
  {
    "word": "why",
    "phonetic": "[hwai]",
    "root": "why (为什么)",
    "meaning": "为什么",
    "example": "Why are you late?"
  },
  {
    "word": "letter",
    "phonetic": "['letə]",
    "root": "letter (信)",
    "meaning": "信",
    "example": "This is the letter."
  },
  {
    "word": "hot",
    "phonetic": "[hɔt]",
    "root": "hot (热的 辣的)",
    "meaning": "热的,辣的",
    "example": "This is very hot."
  },
  {
    "word": "kind",
    "phonetic": "[kaind]",
    "root": "kind (种 类)",
    "meaning": "种,类",
    "example": "It is very kind."
  },
  {
    "word": "meal",
    "phonetic": "[mi:l]",
    "root": "meal (一餐 一顿饭)",
    "meaning": "一餐,一顿饭",
    "example": "I like the meal."
  },
  {
    "word": "restaurant",
    "phonetic": "['restərɔnt]",
    "root": "restaurant (饭馆)",
    "meaning": "饭馆",
    "example": "I can see the restaurant."
  },
  {
    "word": "often",
    "phonetic": "['ɔ:fən]",
    "root": "often (常常)",
    "meaning": "常常",
    "example": "We often play basketball."
  },
  {
    "word": "because",
    "phonetic": "[bi'kɔ:z]",
    "root": "because (因为)",
    "meaning": "因为",
    "example": "I stayed home because it rained."
  },
  {
    "word": "housework",
    "phonetic": "['hauswə:k]",
    "root": "house(家) + work(劳动)",
    "meaning": "家务劳动",
    "example": "I can see the housework."
  },
  {
    "word": "machine",
    "phonetic": "[mə'ʃi:n]",
    "root": "machine (机器)",
    "meaning": "机器",
    "example": "I like the machine."
  },
  {
    "word": "again",
    "phonetic": "[ə'gen]",
    "root": "again (又 再)",
    "meaning": "又,再",
    "example": "Please say it again."
  },
  {
    "word": "wash",
    "phonetic": "[wɔʃ]",
    "root": "wash (洗 漱洗)",
    "meaning": "洗,漱洗",
    "example": "I like the wash."
  },
  {
    "word": "dish",
    "phonetic": "[diʃ]",
    "root": "dish (一道菜 盘 碟)",
    "meaning": "一道菜,盘,碟",
    "example": "This is the dish."
  },
  {
    "word": "electronic",
    "phonetic": "[ilek'trɔnik]",
    "root": "electron(电子) + -ic(...的)",
    "meaning": "电子的",
    "example": "It is very electronic."
  },
  {
    "word": "mail",
    "phonetic": "[meil]",
    "root": "mail (邮政 邮递)",
    "meaning": "邮政,邮递",
    "example": "I like the mail."
  },
  {
    "word": "fog",
    "phonetic": "[fɔg]",
    "root": "fog (雾)",
    "meaning": "雾",
    "example": "This is the fog."
  },
  {
    "word": "smog",
    "phonetic": "[smɔg]",
    "root": "smoke(烟) + fog(雾)",
    "meaning": "烟雾",
    "example": "This is the smog."
  },
  {
    "word": "dance",
    "phonetic": "[dɑ:ns]",
    "root": "dance (跳舞)",
    "meaning": "跳舞",
    "example": "They dance at the party."
  },
  {
    "word": "driver",
    "phonetic": "['draivə]",
    "root": "drive(驾驶) + -er(人)",
    "meaning": "司机,驾驶员",
    "example": "Look at the driver."
  },
  {
    "word": "farmer",
    "phonetic": "['fɑ:mə]",
    "root": "farm(农场) + -er(人)",
    "meaning": "农民",
    "example": "The farmer works on the farm."
  },
  {
    "word": "soldier",
    "phonetic": "['səuldʒə]",
    "root": "词根 sol(单独/太阳)",
    "meaning": "士兵,战士",
    "example": "This is the soldier."
  },
  {
    "word": "businessman",
    "phonetic": "['biznismæn]",
    "root": "business(生意) + man(人)",
    "meaning": "商人",
    "example": "This is the businessman."
  },
  {
    "word": "assistant",
    "phonetic": "[ə'sistənt]",
    "root": "assist(帮助协助) + -ant(...的/人/物)",
    "meaning": "助手,助理",
    "example": "This is the assistant."
  },
  {
    "word": "nurse",
    "phonetic": "[nə:s]",
    "root": "nurse (护士)",
    "meaning": "护士",
    "example": "The nurse takes care of the baby."
  },
  {
    "word": "postman",
    "phonetic": "['pəustmən]",
    "root": "post(邮政) + man(人)",
    "meaning": "邮递员",
    "example": "This is the postman."
  },
  {
    "word": "factory",
    "phonetic": "['fæktəri]",
    "root": "fact(做) + -ory(场所)",
    "meaning": "工厂",
    "example": "The factory makes cars."
  },
  {
    "word": "station",
    "phonetic": "['steiʃən]",
    "root": "词根 sta(站)",
    "meaning": "车站,所,站",
    "example": "Look at the station."
  },
  {
    "word": "hospital",
    "phonetic": "['hɔspitl]",
    "root": "hospital (医院)",
    "meaning": "医院",
    "example": "This is the hospital."
  },
  {
    "word": "farm",
    "phonetic": "[fɑ:m]",
    "root": "farm (农场)",
    "meaning": "农场",
    "example": "The cows live on the farm."
  },
  {
    "word": "post",
    "phonetic": "[pəust]",
    "root": "post (邮政 邮寄 邮件)",
    "meaning": "邮政,邮寄,邮件",
    "example": "Look at the post."
  },
  {
    "word": "office",
    "phonetic": "['ɔ:fis]",
    "root": "office (办公室)",
    "meaning": "办公室",
    "example": "Look at the office."
  },
  {
    "word": "study",
    "phonetic": "['stʌdi]",
    "root": "study (学习 研究)",
    "meaning": "学习,研究",
    "example": "I study hard."
  },
  {
    "word": "party",
    "phonetic": "['pɑ:ti]",
    "root": "party (聚会)",
    "meaning": "聚会",
    "example": "This is the party."
  },
  {
    "word": "friendly",
    "phonetic": "['frendli]",
    "root": "friend(朋友) + -ly(副词（...地）)",
    "meaning": "友好的",
    "example": "It is friendly."
  },
  {
    "word": "also",
    "phonetic": "['ɔ:lsəu]",
    "root": "also (也)",
    "meaning": "也",
    "example": "I also like music."
  },
  {
    "word": "medicine",
    "phonetic": "['medisin]",
    "root": "词根 med(治疗) + -ine(名词后缀)",
    "meaning": "内服药,医学",
    "example": "This is the medicine."
  },
  {
    "word": "weekend",
    "phonetic": "['wi:k'end]",
    "root": "week(周) + end(末尾)",
    "meaning": "周末",
    "example": "We rest on the weekend."
  },
  {
    "word": "job",
    "phonetic": "[dʒɔb]",
    "root": "job (工作)",
    "meaning": "工作",
    "example": "I can see the job."
  },
  {
    "word": "writer",
    "phonetic": "['raitə]",
    "root": "write(写) + -er(人)",
    "meaning": "作家,作者",
    "example": "I like the writer."
  },
  {
    "word": "cleaner",
    "phonetic": "['kli:nə]",
    "root": "clean(清洁) + -er(人)",
    "meaning": "清洁工",
    "example": "The cleaner cleans the street."
  },
  {
    "word": "turn",
    "phonetic": "[tə:n]",
    "root": "turn ((依次轮流的)顺序 轮流)",
    "meaning": "(依次轮流的)顺序,轮流",
    "example": "Turn left."
  },
  {
    "word": "grow",
    "phonetic": "[grəu]",
    "root": "grow (种植 生长)",
    "meaning": "种植,生长",
    "example": "Trees grow slowly."
  },
  {
    "word": "baker",
    "phonetic": "['beikə]",
    "root": "bake(烤) + -er(人)",
    "meaning": "面包师",
    "example": "I can see the baker."
  },
  {
    "word": "artist",
    "phonetic": "['ɑ:tist]",
    "root": "art(艺术 艺术品) + -ist(人（...家/主义者）)",
    "meaning": "画家,艺术家",
    "example": "I like the artist."
  },
  {
    "word": "hobby",
    "phonetic": "['hɔbi]",
    "root": "hobby (业余爱好)",
    "meaning": "业余爱好",
    "example": "This is the hobby."
  },
  {
    "word": "be",
    "phonetic": "[bi:]",
    "root": "be ((am is are)是)",
    "meaning": "(am,is,are)是,成为",
    "example": "Please be quiet."
  },
  {
    "word": "place",
    "phonetic": "[pleis]",
    "root": "place (地点 地方)",
    "meaning": "地点,地方",
    "example": "I like the place."
  },
  {
    "word": "weekday",
    "phonetic": "['wi:kdei]",
    "root": "week(周) + day(日)",
    "meaning": "工作日,平日(除星期六,日以外)",
    "example": "Look at the weekday."
  },
  {
    "word": "when",
    "phonetic": "[hwen]",
    "root": "when (什么时候 何时)",
    "meaning": "什么时候,何时",
    "example": "Call me when you arrive."
  },
  {
    "word": "leave",
    "phonetic": "[li:v]",
    "root": "leave (离去 出发)",
    "meaning": "离去,出发",
    "example": "I leave at seven."
  },
  {
    "word": "begin",
    "phonetic": "[bi'gin]",
    "root": "begin (开始 着手)",
    "meaning": "开始,着手",
    "example": "The show begins at eight."
  },
  {
    "word": "usually",
    "phonetic": "['ju:ʒuəli]",
    "root": "usual(通常的 平常的) + -ly(副词（...地）)",
    "meaning": "通常",
    "example": "I usually walk to school."
  },
  {
    "word": "shopping",
    "phonetic": "['ʃɔpiŋ]",
    "root": "shop(购物) + -ing(名词后缀)",
    "meaning": "买东西",
    "example": "Look at the shopping."
  },
  {
    "word": "garden",
    "phonetic": "['gɑ:dn]",
    "root": "garden (花(果 菜)园)",
    "meaning": "花(果,菜)园",
    "example": "I can see the garden."
  },
  {
    "word": "walk",
    "phonetic": "[wɔ:k]",
    "root": "walk (走 步行 散步)",
    "meaning": "走,步行,散步",
    "example": "We walk to the park."
  },
  {
    "word": "news",
    "phonetic": "[nju:z]",
    "root": "news (新闻 消息)",
    "meaning": "新闻,消息",
    "example": "I like the news."
  },
  {
    "word": "match",
    "phonetic": "[mætʃ]",
    "root": "match (比赛 竞赛)",
    "meaning": "比赛,竞赛",
    "example": "We match it."
  },
  {
    "word": "quickly",
    "phonetic": "['kwikli]",
    "root": "quick(快的 迅速的) + -ly(副词（...地）)",
    "meaning": "迅速",
    "example": "They worked quickly."
  },
  {
    "word": "sun",
    "phonetic": "[sʌn]",
    "root": "sun (太阳)",
    "meaning": "太阳",
    "example": "The sun is bright."
  },
  {
    "word": "moon",
    "phonetic": "[mu:n]",
    "root": "moon (月亮)",
    "meaning": "月亮",
    "example": "I can see the moon."
  },
  {
    "word": "bridge",
    "phonetic": "[bridʒ]",
    "root": "bridge (桥)",
    "meaning": "桥",
    "example": "I can see the bridge."
  },
  {
    "word": "train",
    "phonetic": "[trein]",
    "root": "train (火车)",
    "meaning": "火车",
    "example": "The train is very fast."
  },
  {
    "word": "ship",
    "phonetic": "[ʃip]",
    "root": "ship (船 轮船)",
    "meaning": "船,轮船",
    "example": "Look at the ship."
  },
  {
    "word": "holiday",
    "phonetic": "['hɔlədi]",
    "root": "holiday (假日 假期)",
    "meaning": "假日,假期",
    "example": "Look at the holiday."
  },
  {
    "word": "year",
    "phonetic": "[jiə]",
    "root": "year (年)",
    "meaning": "年",
    "example": "I can see the year."
  },
  {
    "word": "by",
    "phonetic": "[bai]",
    "root": "by (乘车(船等))",
    "meaning": "乘车(船等)",
    "example": "I go to school by bus."
  },
  {
    "word": "air",
    "phonetic": "[ɛə]",
    "root": "air (天空 空气)",
    "meaning": "天空,空气",
    "example": "This is the air."
  },
  {
    "word": "sea",
    "phonetic": "[si:]",
    "root": "sea (海 海洋)",
    "meaning": "海,海洋",
    "example": "I like the sea."
  },
  {
    "word": "story",
    "phonetic": "['stɔ:ri]",
    "root": "story (故事)",
    "meaning": "故事",
    "example": "I can see the story."
  },
  {
    "word": "far",
    "phonetic": "[fɑ:]",
    "root": "far (& adv 远)",
    "meaning": "& adv 远",
    "example": "It is far."
  },
  {
    "word": "problem",
    "phonetic": "['prɔbləm]",
    "root": "词根 prob(测试/证明)",
    "meaning": "问题,难题",
    "example": "I like the problem."
  },
  {
    "word": "earlier",
    "phonetic": "['ə:liə]",
    "root": "earlier (& adv ( earl)",
    "meaning": "& adv ( early的比较级)更早的(地)",
    "example": "It is very earlier."
  },
  {
    "word": "ill",
    "phonetic": "[il]",
    "root": "ill (病的 不健康的)",
    "meaning": "病的,不健康的",
    "example": "She is ill today."
  },
  {
    "word": "tear",
    "phonetic": "[tɛə]",
    "root": "tear ((常用复数)眼泪 泪珠)",
    "meaning": "(常用复数)眼泪,泪珠",
    "example": "This is the tear."
  },
  {
    "word": "chicken",
    "phonetic": "['tʃikin]",
    "root": "chick(小鸡) + -en(使成为/...的)",
    "meaning": "鸡,鸡肉",
    "example": "I can see the chicken."
  },
  {
    "word": "tofu",
    "phonetic": "['təufu:]",
    "root": "tofu (豆腐)",
    "meaning": "豆腐",
    "example": "This is the tofu."
  },
  {
    "word": "fridge",
    "phonetic": "[fridʒ]",
    "root": "fridge (电冰箱)",
    "meaning": "电冰箱",
    "example": "I can see the fridge."
  },
  {
    "word": "list",
    "phonetic": "[list]",
    "root": "list (清单 一览表 名单 目录)",
    "meaning": "清单,一览表,名单,目录",
    "example": "This is the list."
  },
  {
    "word": "buy",
    "phonetic": "[bai]",
    "root": "buy (买)",
    "meaning": "买",
    "example": "I want to buy a book."
  },
  {
    "word": "kilo",
    "phonetic": "['ki:ləu]",
    "root": "kilo (千克 公斤)",
    "meaning": "千克,公斤",
    "example": "I can see the kilo."
  },
  {
    "word": "sell",
    "phonetic": "[sel]",
    "root": "sell (卖 售)",
    "meaning": "卖,售",
    "example": "They sell fruit."
  },
  {
    "word": "cheap",
    "phonetic": "[tʃi:p]",
    "root": "cheap (便宜的)",
    "meaning": "便宜的",
    "example": "This toy is cheap."
  },
  {
    "word": "expensive",
    "phonetic": "[iks'pensiv]",
    "root": "expensive (昂贵的)",
    "meaning": "昂贵的",
    "example": "It is expensive."
  },
  {
    "word": "onion",
    "phonetic": "['ʌnjən]",
    "root": "onion (洋葱)",
    "meaning": "洋葱",
    "example": "The onion makes me cry."
  },
  {
    "word": "carrot",
    "phonetic": "['kærət]",
    "root": "carrot (胡萝卜)",
    "meaning": "胡萝卜",
    "example": "The rabbit likes carrots."
  },
  {
    "word": "pork",
    "phonetic": "[pɔ:k]",
    "root": "pork (猪肉)",
    "meaning": "猪肉",
    "example": "My mother cooks pork."
  },
  {
    "word": "market",
    "phonetic": "['mɑ:kit]",
    "root": "market (市场 集市)",
    "meaning": "市场,集市",
    "example": "Look at the market."
  },
  {
    "word": "cent",
    "phonetic": "[sent]",
    "root": "cent ((货币)分)",
    "meaning": "(货币)分",
    "example": "Look at the cent."
  },
  {
    "word": "pound",
    "phonetic": "[paund]",
    "root": "pound (镑(重量单位))",
    "meaning": "镑(重量单位)",
    "example": "Look at the pound."
  },
  {
    "word": "health",
    "phonetic": "[helθ]",
    "root": "heal(使（伤病）痊愈) + -th(名词（性质）)",
    "meaning": "健康,卫生",
    "example": "Look at the health."
  },
  {
    "word": "fast",
    "phonetic": "[fɑ:st]",
    "root": "fast (& adv 快的(地) )",
    "meaning": "& adv 快的(地),迅速的(地)",
    "example": "He runs fast."
  },
  {
    "word": "travel",
    "phonetic": "['trævl]",
    "root": "travel (& n 旅行)",
    "meaning": "& n 旅行",
    "example": "We travel by train."
  },
  {
    "word": "safe",
    "phonetic": "[seif]",
    "root": "safe (安全的 平安的)",
    "meaning": "安全的,平安的",
    "example": "This is very safe."
  },
  {
    "word": "minibus",
    "phonetic": "['mini,bʌs]",
    "root": "mini-(小) + bus(公共汽车)",
    "meaning": "小型公共汽车",
    "example": "I can see the minibus."
  },
  {
    "word": "price",
    "phonetic": "[prais]",
    "root": "price (价格 价钱)",
    "meaning": "价格,价钱",
    "example": "I can see the price."
  },
  {
    "word": "example",
    "phonetic": "[ig'zɑ:mpl]",
    "root": "example (例子 榜样)",
    "meaning": "例子,榜样",
    "example": "This is the example."
  },
  {
    "word": "stand",
    "phonetic": "[stænd]",
    "root": "词根 sta(站)",
    "meaning": "站,立",
    "example": "He stands by the door."
  },
  {
    "word": "field",
    "phonetic": "[fi:ld]",
    "root": "field (地 田地)",
    "meaning": "地,田地",
    "example": "This is the field."
  },
  {
    "word": "bright",
    "phonetic": "[brait]",
    "root": "bright (明亮的 灿烂的)",
    "meaning": "明亮的,灿烂的",
    "example": "It looks bright."
  },
  {
    "word": "sunglasses",
    "phonetic": "['sʌnglɑ:siz]",
    "root": "sun(太阳) + glasses(眼镜)",
    "meaning": "太阳镜",
    "example": "I wear sunglasses in the sun."
  },
  {
    "word": "language",
    "phonetic": "['læŋgwidʒ]",
    "root": "language (语言)",
    "meaning": "语言",
    "example": "Look at the language."
  },
  {
    "word": "helpful",
    "phonetic": "['helpfəl]",
    "root": "help(帮助) + -ful(充满...的)",
    "meaning": "有帮助的,有益的",
    "example": "It is very helpful."
  },
  {
    "word": "business",
    "phonetic": "['biznis]",
    "root": "business (商业 生意 事物)",
    "meaning": "商业,生意,事物",
    "example": "Look at the business."
  },
  {
    "word": "company",
    "phonetic": "['kʌmpəni]",
    "root": "company (公司)",
    "meaning": "公司",
    "example": "My father works in a company."
  },
  {
    "word": "manager",
    "phonetic": "['mænidʒə]",
    "root": "manage(管理) + -er(人)",
    "meaning": "经理,负责人",
    "example": "I can see the manager."
  },
  {
    "word": "century",
    "phonetic": "['sentʃuri]",
    "root": "cent(百) + -ury(名词后缀)",
    "meaning": "世纪,百年",
    "example": "Look at the century."
  },
  {
    "word": "lesson",
    "phonetic": "['lesn]",
    "root": "lesson (课 功课)",
    "meaning": "课,功课",
    "example": "Look at the lesson."
  },
  {
    "word": "traffic",
    "phonetic": "['træfik]",
    "root": "traffic (交通)",
    "meaning": "交通",
    "example": "I can see the traffic."
  },
  {
    "word": "bad",
    "phonetic": "[bæd]",
    "root": "bad (坏的)",
    "meaning": "坏的",
    "example": "This is very bad."
  },
  {
    "word": "september",
    "phonetic": "[sep'tembə]",
    "root": "september (九月)",
    "meaning": "九月",
    "example": "I can see the september."
  },
  {
    "word": "happy",
    "phonetic": "['hæpi]",
    "root": "happy (快乐的 幸福的)",
    "meaning": "快乐的,幸福的",
    "example": "It is very happy."
  },
  {
    "word": "best",
    "phonetic": "[best]",
    "root": "best (&adv 最好的(地))",
    "meaning": "&adv 最好的(地)",
    "example": "It is very best."
  },
  {
    "word": "wish",
    "phonetic": "[wiʃ]",
    "root": "wish (&v 祝愿 希望 想要)",
    "meaning": "&v 祝愿,希望,想要",
    "example": "I wish you luck."
  },
  {
    "word": "second",
    "phonetic": "['sekənd]",
    "root": "second (&adj 第二(的))",
    "meaning": "&adj 第二(的)",
    "example": "I am the second child."
  },
  {
    "word": "idea",
    "phonetic": "[ai'diə]",
    "root": "idea (主意 想法 意见)",
    "meaning": "主意,想法,意见",
    "example": "I like the idea."
  },
  {
    "word": "last",
    "phonetic": "[lɑ:st]",
    "root": "last (最后的 刚过去的)",
    "meaning": "最后的,刚过去的",
    "example": "It looks last."
  },
  {
    "word": "mean",
    "phonetic": "[mi:n]",
    "root": "mean (表示...的意思 意味着)",
    "meaning": "表示...的意思,意味着",
    "example": "We mean it."
  },
  {
    "word": "meaning",
    "phonetic": "['mi:niŋ]",
    "root": "meaning (意思 意义 含义)",
    "meaning": "意思,意义,含义",
    "example": "I can see the meaning."
  },
  {
    "word": "before",
    "phonetic": "[bi'fɔ:]",
    "root": "before (&adv 在..之前 以)",
    "meaning": "&adv 在..之前,以前",
    "example": "Wash your hands before dinner."
  },
  {
    "word": "never",
    "phonetic": "['nevə]",
    "root": "never (从来 决不)",
    "meaning": "从来,决不",
    "example": "I never tell lies."
  },
  {
    "word": "just",
    "phonetic": "[dʒʌst]",
    "root": "just (刚刚 方才)",
    "meaning": "刚刚,方才",
    "example": "I just finished my homework."
  },
  {
    "word": "third",
    "phonetic": "[θə:d]",
    "root": "third (&adj 第三的)",
    "meaning": "&adj 第三的",
    "example": "This is my third try."
  },
  {
    "word": "afraid",
    "phonetic": "[ə'freid]",
    "root": "afraid (害怕的)",
    "meaning": "害怕的",
    "example": "I am afraid of dogs."
  },
  {
    "word": "live",
    "phonetic": "[liv]",
    "root": "live (居住)",
    "meaning": "居住",
    "example": "They live in the city."
  },
  {
    "word": "sound",
    "phonetic": "[saund]",
    "root": "sound (& v 声音 听起来)",
    "meaning": "& v 声音,听起来",
    "example": "Please sound it."
  },
  {
    "word": "more",
    "phonetic": "[mɔ:]",
    "root": "more (更 更加)",
    "meaning": "更,更加",
    "example": "I need more water."
  },
  {
    "word": "laugh",
    "phonetic": "[lɑ:f]",
    "root": "laugh (& n 笑 大笑 笑声)",
    "meaning": "& n 笑,大笑,笑声",
    "example": "We all laughed."
  },
  {
    "word": "waste",
    "phonetic": "[weist]",
    "root": "waste (& v 浪费 废弃物)",
    "meaning": "& v 浪费,废弃物",
    "example": "It looks waste."
  },
  {
    "word": "fifth",
    "phonetic": "[fifθ]",
    "root": "fifth (& adj 第五(的))",
    "meaning": "& adj 第五(的)",
    "example": "This is the fifth floor."
  },
  {
    "word": "hometown",
    "phonetic": "['hom'taun]",
    "root": "home(家) + town(城镇)",
    "meaning": "故乡,家乡",
    "example": "I can see the hometown."
  },
  {
    "word": "discuss",
    "phonetic": "[di'skʌs]",
    "root": "discuss (讨论 议论)",
    "meaning": "讨论,议论",
    "example": "I discuss it."
  },
  {
    "word": "fishing",
    "phonetic": "['fiʃiŋ]",
    "root": "fishing (钓鱼)",
    "meaning": "钓鱼",
    "example": "This is the fishing."
  },
  {
    "word": "east",
    "phonetic": "[i:st]",
    "root": "east (& adj 东方(的) )",
    "meaning": "& adj 东方(的),东部(的)",
    "example": "This is very east."
  },
  {
    "word": "agree",
    "phonetic": "[ə'gri:]",
    "root": "agree (同意 赞成)",
    "meaning": "同意,赞成",
    "example": "I agree with you."
  },
  {
    "word": "boating",
    "phonetic": "['bəutiŋ]",
    "root": "boating (划船)",
    "meaning": "划船",
    "example": "This is the boating."
  },
  {
    "word": "maybe",
    "phonetic": "['meibi]",
    "root": "maybe (也许 大概)",
    "meaning": "也许,大概",
    "example": "He did it maybe."
  },
  {
    "word": "mountain",
    "phonetic": "['mauntin]",
    "root": "mountain (山 高山)",
    "meaning": "山,高山",
    "example": "I can see the mountain."
  },
  {
    "word": "hike",
    "phonetic": "[haik]",
    "root": "hike (& v 远足 徒步旅行)",
    "meaning": "& v 远足,徒步旅行",
    "example": "I like the hike."
  },
  {
    "word": "hiking",
    "phonetic": "[haikin]",
    "root": "hiking (徒步旅行)",
    "meaning": "徒步旅行",
    "example": "Look at the hiking."
  },
  {
    "word": "picnic",
    "phonetic": "['piknik]",
    "root": "picnic (野餐)",
    "meaning": "野餐",
    "example": "This is the picnic."
  },
  {
    "word": "top",
    "phonetic": "[tɔp]",
    "root": "top (顶部)",
    "meaning": "顶部",
    "example": "I can see the top."
  },
  {
    "word": "quick",
    "phonetic": "[kwik]",
    "root": "quick (快的 迅速的)",
    "meaning": "快的,迅速的",
    "example": "This is very quick."
  },
  {
    "word": "start",
    "phonetic": "[stɑ:t]",
    "root": "词根 sta(站)",
    "meaning": "开始,着手",
    "example": "Let's start now."
  },
  {
    "word": "tired",
    "phonetic": "['taiəd]",
    "root": "tired (累 疲乏)",
    "meaning": "累,疲乏",
    "example": "I am tired."
  },
  {
    "word": "hurry",
    "phonetic": "['hʌri]",
    "root": "hurry (赶快 慌忙)",
    "meaning": "赶快,慌忙",
    "example": "I hurry it."
  },
  {
    "word": "tie",
    "phonetic": "[tai]",
    "root": "tie (捆 (系 栓)紧)",
    "meaning": "捆,(系,栓)紧",
    "example": "I tie it."
  },
  {
    "word": "die",
    "phonetic": "[dai]",
    "root": "die (死亡)",
    "meaning": "死亡",
    "example": "Flowers die in winter."
  },
  {
    "word": "eighth",
    "phonetic": "[eitθ]",
    "root": "eighth (第八)",
    "meaning": "第八",
    "example": "This is the eighth day."
  },
  {
    "word": "salesgirl",
    "phonetic": "['seilzgə:l]",
    "root": "sales(销售) + girl(女孩)",
    "meaning": "女售货员",
    "example": "Look at the salesgirl."
  },
  {
    "word": "beautiful",
    "phonetic": "['bju:təfəl]",
    "root": "beautiful (美丽的 漂亮的)",
    "meaning": "美丽的,漂亮的",
    "example": "This is very beautiful."
  },
  {
    "word": "together",
    "phonetic": "[tə'geðə]",
    "root": "together (一起)",
    "meaning": "一起",
    "example": "We worked together."
  },
  {
    "word": "autumn",
    "phonetic": "['ɔ:təm]",
    "root": "autumn (秋天 秋季)",
    "meaning": "秋天,秋季",
    "example": "This is the autumn."
  },
  {
    "word": "festival",
    "phonetic": "['festəvəl]",
    "root": "festival (& adj 节日(的) )",
    "meaning": "& adj 节日(的),喜庆(的)",
    "example": "It is very festival."
  },
  {
    "word": "ninth",
    "phonetic": "[nainθ]",
    "root": "ninth (&adj 第九(的))",
    "meaning": "&adj 第九(的)",
    "example": "He is in ninth grade."
  },
  {
    "word": "free",
    "phonetic": "[fri:]",
    "root": "free (自由的 空闲的)",
    "meaning": "自由的,空闲的",
    "example": "I am free tonight."
  },
  {
    "word": "nut",
    "phonetic": "[nʌt]",
    "root": "nut (坚果 坚果核)",
    "meaning": "坚果,坚果核",
    "example": "I can see the nut."
  },
  {
    "word": "sweet",
    "phonetic": "[swi:t]",
    "root": "sweet (甜的 可爱的)",
    "meaning": "甜的,可爱的",
    "example": "It is very sweet."
  },
  {
    "word": "inside",
    "phonetic": "[,in'said]",
    "root": "inside (在...里面)",
    "meaning": "在...里面",
    "example": "The key is inside the box."
  },
  {
    "word": "store",
    "phonetic": "['in'said]",
    "root": "store ((美)商店 大百货公司)",
    "meaning": "(美)商店,大百货公司",
    "example": "I can see the store."
  },
  {
    "word": "thanksgiving",
    "phonetic": "[,θæŋks'giviŋ]",
    "root": "thanksgiving (感谢 感恩)",
    "meaning": "感谢,感恩",
    "example": "I like the thanksgiving."
  },
  {
    "word": "taste",
    "phonetic": "[teist]",
    "root": "taste (品尝 有...味道)",
    "meaning": "品尝,有...味道",
    "example": "I like the taste."
  },
  {
    "word": "pie",
    "phonetic": "[pai]",
    "root": "pie ((用肉或水果做成的)馅饼)",
    "meaning": "(用肉或水果做成的)馅饼",
    "example": "Look at the pie."
  },
  {
    "word": "outside",
    "phonetic": "['aut'said]",
    "root": "out-(向外/超过) + side(边 面)",
    "meaning": "& adv 在...外",
    "example": "The cat is outside."
  },
  {
    "word": "harvest",
    "phonetic": "['hɑ:vist]",
    "root": "harvest (收获)",
    "meaning": "收获",
    "example": "I can see the harvest."
  },
  {
    "word": "than",
    "phonetic": "[ðæn]",
    "root": "than (比.... 比较....)",
    "meaning": "比....,比较....",
    "example": "She is taller than me."
  },
  {
    "word": "delicious",
    "phonetic": "[di'liʃəs]",
    "root": "delicious (美味的 可口的)",
    "meaning": "美味的,可口的",
    "example": "This is very delicious."
  },
  {
    "word": "pumpkin",
    "phonetic": "['pʌmpkin]",
    "root": "pumpkin (南瓜)",
    "meaning": "南瓜",
    "example": "We make a lantern from a pumpkin."
  },
  {
    "word": "twelfth",
    "phonetic": "[twelfθ]",
    "root": "twelfth (&adj 第十二(的))",
    "meaning": "&adj 第十二(的)",
    "example": "December is the twelfth month."
  },
  {
    "word": "turkey",
    "phonetic": "['tə:ki]",
    "root": "turkey (火鸡)",
    "meaning": "火鸡",
    "example": "We eat turkey on Thanksgiving."
  },
  {
    "word": "celebrate",
    "phonetic": "['selibreit]",
    "root": "celebrate (庆祝)",
    "meaning": "庆祝",
    "example": "Please celebrate it."
  },
  {
    "word": "wait",
    "phonetic": "[weit]",
    "root": "wait (等 等待)",
    "meaning": "等,等待",
    "example": "Wait for me."
  },
  {
    "word": "feed",
    "phonetic": "[fi:d]",
    "root": "feed (喂 饲养)",
    "meaning": "喂,饲养",
    "example": "You can feed it."
  },
  {
    "word": "cow",
    "phonetic": "[kau]",
    "root": "cow (母牛 乳牛)",
    "meaning": "母牛,乳牛",
    "example": "I like the cow."
  },
  {
    "word": "tractor",
    "phonetic": "['træktə]",
    "root": "tract(拉/拖) + -or(物)",
    "meaning": "拖拉机",
    "example": "I like the tractor."
  },
  {
    "word": "taxi",
    "phonetic": "['tæksi]",
    "root": "taxi (出租汽车)",
    "meaning": "出租汽车",
    "example": "This is the taxi."
  },
  {
    "word": "slow",
    "phonetic": "[sləu]",
    "root": "slow (慢的 缓慢的)",
    "meaning": "慢的,缓慢的",
    "example": "This is very slow."
  },
  {
    "word": "slowly",
    "phonetic": "['sləuli]",
    "root": "slow(慢的 缓慢的) + -ly(副词（...地）)",
    "meaning": "缓慢地",
    "example": "They worked slowly."
  },
  {
    "word": "wheat",
    "phonetic": "[hwi:t]",
    "root": "wheat (小麦)",
    "meaning": "小麦",
    "example": "I like the wheat."
  },
  {
    "word": "hear",
    "phonetic": "[hiə]",
    "root": "hear (听见 听说)",
    "meaning": "听见,听说",
    "example": "I hear a sound."
  },
  {
    "word": "bleat",
    "phonetic": "[bli:t]",
    "root": "bleat (& n 羊叫(声))",
    "meaning": "& n 羊叫(声)",
    "example": "This is the bleat."
  },
  {
    "word": "corn",
    "phonetic": "[kɔ:n]",
    "root": "corn ((美)玉米 谷类庄稼)",
    "meaning": "(美)玉米,谷类庄稼",
    "example": "Look at the corn."
  },
  {
    "word": "summer",
    "phonetic": "['sʌmə]",
    "root": "summer (夏天 夏季)",
    "meaning": "夏天,夏季",
    "example": "I like the summer."
  },
  {
    "word": "winter",
    "phonetic": "['wintə]",
    "root": "winter (冬天 冬季)",
    "meaning": "冬天,冬季",
    "example": "I can see the winter."
  },
  {
    "word": "stop",
    "phonetic": "[stɔp]",
    "root": "stop (停止 中止)",
    "meaning": "停止,中止",
    "example": "Stop the car."
  },
  {
    "word": "pick",
    "phonetic": "[pik]",
    "root": "pick (采摘(花 果实))",
    "meaning": "采摘(花,果实)",
    "example": "We pick it."
  },
  {
    "word": "exciting",
    "phonetic": "[ik'saitiŋ]",
    "root": "exciting (令人兴奋的)",
    "meaning": "令人兴奋的",
    "example": "It is exciting."
  },
  {
    "word": "town",
    "phonetic": "[taun]",
    "root": "town (城镇)",
    "meaning": "城镇",
    "example": "This is the town."
  },
  {
    "word": "star",
    "phonetic": "[stɑ:]",
    "root": "star (星星 恒星)",
    "meaning": "星星,恒星",
    "example": "This is the star."
  },
  {
    "word": "college",
    "phonetic": "['kɔlidʒ]",
    "root": "college (学院 高等专科学校)",
    "meaning": "学院,高等专科学校",
    "example": "I like the college."
  },
  {
    "word": "farming",
    "phonetic": "['fɑ:miŋ]",
    "root": "farming (农业 务农)",
    "meaning": "农业,务农",
    "example": "Look at the farming."
  },
  {
    "word": "somebody",
    "phonetic": "['sʌmbədi]",
    "root": "some(某) + body(人)",
    "meaning": "某人,有人",
    "example": "This is the somebody."
  },
  {
    "word": "nobody",
    "phonetic": "['nəubɔdi]",
    "root": "no(无) + body(人)",
    "meaning": "没有人",
    "example": "Nobody knows the answer."
  },
  {
    "word": "shall",
    "phonetic": "[ʃæl]",
    "root": "shall ((我 我们)将 会)",
    "meaning": "(我,我们)将,会",
    "example": "Shall we go?"
  },
  {
    "word": "dolphin",
    "phonetic": "['dɔlfin]",
    "root": "dolphin (海豚)",
    "meaning": "海豚",
    "example": "This is the dolphin."
  },
  {
    "word": "gate",
    "phonetic": "[geit]",
    "root": "gate (大门)",
    "meaning": "大门",
    "example": "I like the gate."
  },
  {
    "word": "land",
    "phonetic": "[lænd]",
    "root": "land (陆地 土地)",
    "meaning": "陆地,土地",
    "example": "I like the land."
  },
  {
    "word": "grass",
    "phonetic": "[grɑ:s]",
    "root": "grass (草 草地)",
    "meaning": "草,草地",
    "example": "This is the grass."
  },
  {
    "word": "dangerous",
    "phonetic": "['deindʒərəs]",
    "root": "danger(危险) + -ous(有...性质的)",
    "meaning": "危险的",
    "example": "It looks dangerous."
  },
  {
    "word": "panda",
    "phonetic": "['pændə]",
    "root": "panda (熊猫)",
    "meaning": "熊猫",
    "example": "The panda eats bamboo."
  },
  {
    "word": "lion",
    "phonetic": "['laiən]",
    "root": "lion (狮子)",
    "meaning": "狮子",
    "example": "Look at the lion."
  },
  {
    "word": "elephant",
    "phonetic": "['elifənt]",
    "root": "elephant (象)",
    "meaning": "象",
    "example": "I can see the elephant."
  },
  {
    "word": "monkey",
    "phonetic": "['mʌŋki]",
    "root": "monkey (猴子)",
    "meaning": "猴子",
    "example": "The monkey likes bananas."
  },
  {
    "word": "tiger",
    "phonetic": "['taigə]",
    "root": "tiger (老虎)",
    "meaning": "老虎",
    "example": "The tiger lives in the forest."
  },
  {
    "word": "snake",
    "phonetic": "[sneik]",
    "root": "snake (蛇)",
    "meaning": "蛇",
    "example": "The snake is long."
  },
  {
    "word": "rabbit",
    "phonetic": "['ræbit]",
    "root": "rabbit (兔子)",
    "meaning": "兔子",
    "example": "The rabbit likes carrots."
  },
  {
    "word": "duck",
    "phonetic": "[dʌk]",
    "root": "duck (鸭)",
    "meaning": "鸭",
    "example": "The duck swims in the pond."
  },
  {
    "word": "fox",
    "phonetic": "[fɔks]",
    "root": "fox (狐狸)",
    "meaning": "狐狸",
    "example": "I like the fox."
  },
  {
    "word": "horse",
    "phonetic": "[hɔ:s]",
    "root": "horse (马)",
    "meaning": "马",
    "example": "The horse runs very fast."
  },
  {
    "word": "bear",
    "phonetic": "[bɛə]",
    "root": "bear (熊)",
    "meaning": "熊",
    "example": "The bear is very strong."
  },
  {
    "word": "cage",
    "phonetic": "[keidʒ]",
    "root": "cage (笼(子) 鸟笼)",
    "meaning": "笼(子),鸟笼",
    "example": "Look at the cage."
  },
  {
    "word": "forest",
    "phonetic": "['fɔrist]",
    "root": "forest (森林)",
    "meaning": "森林",
    "example": "Many animals live in the forest."
  },
  {
    "word": "feel",
    "phonetic": "[fi:l]",
    "root": "feel (觉得 感到)",
    "meaning": "觉得,感到",
    "example": "I feel happy."
  },
  {
    "word": "if",
    "phonetic": "[if]",
    "root": "if (假如 如果)",
    "meaning": "假如,如果",
    "example": "If it rains, we will stay home."
  },
  {
    "word": "fall",
    "phonetic": "[fɔ:l]",
    "root": "fall (落下 跌倒)",
    "meaning": "落下,跌倒",
    "example": "Leaves fall in autumn."
  },
  {
    "word": "climb",
    "phonetic": "[klaim]",
    "root": "climb (爬 攀登)",
    "meaning": "爬,攀登",
    "example": "We climb it."
  },
  {
    "word": "finish",
    "phonetic": "['finiʃ]",
    "root": "词根 fin(结束/界限)",
    "meaning": "完成,结束",
    "example": "I finish my work."
  },
  {
    "word": "cinema",
    "phonetic": "['sinimə]",
    "root": "cinema (电影院 电影)",
    "meaning": "电影院,电影",
    "example": "I can see the cinema."
  },
  {
    "word": "seafood",
    "phonetic": "['sifu:d]",
    "root": "sea(海) + food(食物)",
    "meaning": "海鲜,海产食品",
    "example": "I can see the seafood."
  },
  {
    "word": "twentieth",
    "phonetic": "['twentiiθ]",
    "root": "twentieth (第十二)",
    "meaning": "第十二",
    "example": "This is the twentieth century."
  },
  {
    "word": "baby",
    "phonetic": "['beibi]",
    "root": "baby (婴儿 幼畜)",
    "meaning": "婴儿,幼畜",
    "example": "This is the baby."
  },
  {
    "word": "twenty-first",
    "phonetic": "[,twenti'fə:st]",
    "root": "twenty + first",
    "meaning": "第二十一",
    "example": "There are twenty-first apples."
  },
  {
    "word": "bank",
    "phonetic": "[bæŋk]",
    "root": "bank (银行)",
    "meaning": "银行",
    "example": "I keep money in the bank."
  },
  {
    "word": "bookshop",
    "phonetic": "['bukʃɔp]",
    "root": "book(书) + shop(店)",
    "meaning": "书店",
    "example": "I like the bookshop."
  },
  {
    "word": "toilet",
    "phonetic": "['tɔilit]",
    "root": "toilet (厕所)",
    "meaning": "厕所",
    "example": "I can see the toilet."
  },
  {
    "word": "museum",
    "phonetic": "[mju:'ziəm]",
    "root": "museum (博物馆)",
    "meaning": "博物馆",
    "example": "This is the museum."
  },
  {
    "word": "front",
    "phonetic": "[frʌnt]",
    "root": "front (& n 前面(的) 前部)",
    "meaning": "& n 前面(的),前部",
    "example": "This is very front."
  },
  {
    "word": "left",
    "phonetic": "[left]",
    "root": "left (& adj 左(的) 左)",
    "meaning": "& adj 左(的),左边(的)",
    "example": "It is left."
  },
  {
    "word": "side",
    "phonetic": "[said]",
    "root": "side (边 面)",
    "meaning": "边,面",
    "example": "I like the side."
  },
  {
    "word": "need",
    "phonetic": "[ni:d]",
    "root": "need (需要 必需)",
    "meaning": "需要,必需",
    "example": "I need your help."
  },
  {
    "word": "road",
    "phonetic": "[rəud]",
    "root": "road (道路 公路)",
    "meaning": "道路,公路",
    "example": "Look at the road."
  },
  {
    "word": "turning",
    "phonetic": "['tə:niŋ]",
    "root": "turning (拐弯处)",
    "meaning": "拐弯处",
    "example": "I can see the turning."
  },
  {
    "word": "metre",
    "phonetic": "['mi:tə]",
    "root": "metre (公尺 米)",
    "meaning": "公尺,米",
    "example": "I like the metre."
  },
  {
    "word": "kilometre",
    "phonetic": "['kilə,mi:tə]",
    "root": "kilo-(千) + metre(公尺 米)",
    "meaning": "公里,千米",
    "example": "This is the kilometre."
  },
  {
    "word": "coin",
    "phonetic": "[kɔin]",
    "root": "coin (硬币)",
    "meaning": "硬币",
    "example": "I can see the coin."
  },
  {
    "word": "keep",
    "phonetic": "[ki:p]",
    "root": "keep (保持 留住)",
    "meaning": "保持,留住",
    "example": "Keep the change."
  },
  {
    "word": "as",
    "phonetic": "[æz]",
    "root": "as (按照 如同)",
    "meaning": "按照,如同",
    "example": "She works as a teacher."
  },
  {
    "word": "moment",
    "phonetic": "['məumənt]",
    "root": "moment (片刻 瞬间)",
    "meaning": "片刻,瞬间",
    "example": "Look at the moment."
  },
  {
    "word": "street",
    "phonetic": "[stri:t]",
    "root": "street (街道)",
    "meaning": "街道",
    "example": "I like the street."
  },
  {
    "word": "around",
    "phonetic": "[ə'raund]",
    "root": "around (在...周围环绕着)",
    "meaning": "在...周围环绕着",
    "example": "We sat around the table."
  },
  {
    "word": "lift",
    "phonetic": "[lift]",
    "root": "lift (电梯)",
    "meaning": "电梯",
    "example": "Please lift it."
  },
  {
    "word": "busy",
    "phonetic": "['bizi]",
    "root": "busy (忙的 繁忙的)",
    "meaning": "忙的,繁忙的",
    "example": "I am busy now."
  },
  {
    "word": "popular",
    "phonetic": "['pɔpjulə]",
    "root": "词根 popul(人民)",
    "meaning": "大众的,流行的",
    "example": "This is very popular."
  },
  {
    "word": "soccer",
    "phonetic": "['sɔkə]",
    "root": "soccer (英式足球)",
    "meaning": "英式足球",
    "example": "I can see the soccer."
  },
  {
    "word": "quite",
    "phonetic": "[kwait]",
    "root": "quite (很 十分)",
    "meaning": "很,十分",
    "example": "The task is quite easy."
  },
  {
    "word": "month",
    "phonetic": "[mʌnθ]",
    "root": "month (月)",
    "meaning": "月",
    "example": "Look at the month."
  },
  {
    "word": "village",
    "phonetic": "['vilidʒ]",
    "root": "village (村庄 乡村)",
    "meaning": "村庄,乡村",
    "example": "Look at the village."
  },
  {
    "word": "strong",
    "phonetic": "[strɔŋ]",
    "root": "strong (强壮的 坚强的)",
    "meaning": "强壮的,坚强的",
    "example": "It is strong."
  },
  {
    "word": "was",
    "phonetic": "[wɔz]",
    "root": "was (be(am is are)",
    "meaning": "be(am,is,are)的过去式",
    "example": "He was at home."
  },
  {
    "word": "yesterday",
    "phonetic": "['jestədi]",
    "root": "yesterday (& adv 昨天)",
    "meaning": "& adv 昨天",
    "example": "I saw him yesterday."
  },
  {
    "word": "november",
    "phonetic": "[nəu'vembə]",
    "root": "词根 nov(新)",
    "meaning": "十一月",
    "example": "This is the november."
  },
  {
    "word": "hope",
    "phonetic": "[həup]",
    "root": "hope (希望)",
    "meaning": "希望",
    "example": "I hope so."
  },
  {
    "word": "composition",
    "phonetic": "[,kɔmpə'ziʃən]",
    "root": "composition (作文作品)",
    "meaning": "作文作品",
    "example": "This is the composition."
  },
  {
    "word": "remember",
    "phonetic": "[ri'membə]",
    "root": "re-(再/重新) + member(成员)",
    "meaning": "记起,想起",
    "example": "I remember your name."
  },
  {
    "word": "were",
    "phonetic": "[wə:]",
    "root": "were (动词be(are)的过去)",
    "meaning": "动词be(are)的过去式",
    "example": "They were late."
  },
  {
    "word": "bit",
    "phonetic": "[bit]",
    "root": "bit (一点儿 小片)",
    "meaning": "一点儿,小片",
    "example": "I can see the bit."
  },
  {
    "word": "healthy",
    "phonetic": "['helθi]",
    "root": "healthy (健康的 健壮的)",
    "meaning": "健康的,健壮的",
    "example": "This is very healthy."
  },
  {
    "word": "ago",
    "phonetic": "[ə'gəu]",
    "root": "ago (以前)",
    "meaning": "以前",
    "example": "I met her two years ago."
  },
  {
    "word": "enjoy",
    "phonetic": "[in'dʒɔi]",
    "root": "en-(使) + joy(快乐)",
    "meaning": "喜欢,享受...乐趣",
    "example": "I enjoy music."
  },
  {
    "word": "world",
    "phonetic": "[wə:ld]",
    "root": "world (世界)",
    "meaning": "世界",
    "example": "This is the world."
  },
  {
    "word": "reply",
    "phonetic": "[ri'plai]",
    "root": "reply (& v 答复 回答)",
    "meaning": "& v 答复,回答",
    "example": "This is the reply."
  },
  {
    "word": "cold",
    "phonetic": "[kəuld]",
    "root": "cold (冷的 寒冷的)",
    "meaning": "冷的,寒冷的",
    "example": "It is very cold."
  },
  {
    "word": "drive",
    "phonetic": "[draiv]",
    "root": "drive (驾驶)",
    "meaning": "驾驶",
    "example": "My father drives to work."
  },
  {
    "word": "plan",
    "phonetic": "[plæn]",
    "root": "plan (计划)",
    "meaning": "计划",
    "example": "I can see the plan."
  },
  {
    "word": "diary",
    "phonetic": "['daiəri]",
    "root": "diary (日记)",
    "meaning": "日记",
    "example": "I like the diary."
  },
  {
    "word": "india",
    "phonetic": "['indiə]",
    "root": "india (印度)",
    "meaning": "印度",
    "example": "I like the india."
  },
  {
    "word": "went",
    "phonetic": "[went]",
    "root": "went (动词go的过去式)",
    "meaning": "动词go的过去式",
    "example": "Look at the went."
  },
  {
    "word": "rain",
    "phonetic": "[rein]",
    "root": "rain (下雨)",
    "meaning": "下雨",
    "example": "Look at the rain."
  },
  {
    "word": "memory",
    "phonetic": "['meməri]",
    "root": "memory (记忆力 存储器)",
    "meaning": "记忆力,存储器",
    "example": "I can see the memory."
  },
  {
    "word": "pack",
    "phonetic": "[pæk]",
    "root": "pack (打包 打行李)",
    "meaning": "打包,打行李",
    "example": "I can see the pack."
  },
  {
    "word": "everything",
    "phonetic": "['evriθiŋ]",
    "root": "every(每) + thing(事物)",
    "meaning": "每件事,每样东西,一切",
    "example": "Everything is fine."
  },
  {
    "word": "umbrella",
    "phonetic": "[ʌm'brelə]",
    "root": "umbrella (伞 雨伞)",
    "meaning": "伞,雨伞",
    "example": "Look at the umbrella."
  },
  {
    "word": "dry",
    "phonetic": "[drai]",
    "root": "dry (干的 干燥的)",
    "meaning": "干的,干燥的",
    "example": "It is dry."
  },
  {
    "word": "newspaper",
    "phonetic": "['nju:z,peipə]",
    "root": "news(新闻) + paper(纸)",
    "meaning": "报纸",
    "example": "My father reads the newspaper every morning."
  },
  {
    "word": "paper",
    "phonetic": "['peipə]",
    "root": "paper (纸 报纸)",
    "meaning": "纸,报纸",
    "example": "Look at the paper."
  },
  {
    "word": "useful",
    "phonetic": "['ju:sfəl]",
    "root": "use(用) + -ful(充满...的)",
    "meaning": "有用的,有益的",
    "example": "It looks useful."
  },
  {
    "word": "scientist",
    "phonetic": "['saiəntist]",
    "root": "词根 sci(知道)",
    "meaning": "科学家",
    "example": "Look at the scientist."
  },
  {
    "word": "invent",
    "phonetic": "[in'vent]",
    "root": "invent (发明 创造)",
    "meaning": "发明,创造",
    "example": "You can invent it."
  },
  {
    "word": "always",
    "phonetic": "['ɔ:lweiz]",
    "root": "always (总是 一直 经常)",
    "meaning": "总是,一直,经常",
    "example": "He always gets up early."
  },
  {
    "word": "may",
    "phonetic": "[mei]",
    "root": "may (五月)",
    "meaning": "五月",
    "example": "You may go now."
  },
  {
    "word": "move",
    "phonetic": "[mu:v]",
    "root": "move (移动 搬动 搬家)",
    "meaning": "移动,搬动,搬家",
    "example": "Move the chair."
  },
  {
    "word": "understand",
    "phonetic": "[,ʌndə'stænd]",
    "root": "under-(在下/不足) + stand(站 立)",
    "meaning": "懂得,理解",
    "example": "I understand you."
  },
  {
    "word": "most",
    "phonetic": "[məust]",
    "root": "most (大部分 大多数)",
    "meaning": "大部分,大多数",
    "example": "I like this one most."
  },
  {
    "word": "luck",
    "phonetic": "[lʌk]",
    "root": "luck (运气 好运)",
    "meaning": "运气,好运",
    "example": "I can see the luck."
  },
  {
    "word": "april",
    "phonetic": "['eiprəl]",
    "root": "april (四月)",
    "meaning": "四月",
    "example": "This is the april."
  },
  {
    "word": "hate",
    "phonetic": "[heit]",
    "root": "hate (讨厌 不喜欢 憎恨)",
    "meaning": "讨厌,不喜欢,憎恨",
    "example": "I hate lies."
  },
  {
    "word": "painting",
    "phonetic": "['peintiŋ]",
    "root": "painting (油画 水彩画)",
    "meaning": "油画,水彩画",
    "example": "Look at the painting."
  },
  {
    "word": "airport",
    "phonetic": "['ɛəpɔ:t]",
    "root": "air(空) + port(港)",
    "meaning": "航空站,飞机场",
    "example": "I like the airport."
  },
  {
    "word": "swedish",
    "phonetic": "['swi:diʃ]",
    "root": "swedish (瑞典的 瑞典人的)",
    "meaning": "瑞典的,瑞典人的",
    "example": "It is swedish."
  },
  {
    "word": "rock",
    "phonetic": "[rɔk]",
    "root": "rock (摇动 摇滚乐)",
    "meaning": "摇动,摇滚乐",
    "example": "I can see the rock."
  },
  {
    "word": "band",
    "phonetic": "[bænd]",
    "root": "band (乐队)",
    "meaning": "乐队",
    "example": "I can see the band."
  },
  {
    "word": "concert",
    "phonetic": "['kɔnsət]",
    "root": "concert (音乐会 演奏会)",
    "meaning": "音乐会,演奏会",
    "example": "This is the concert."
  },
  {
    "word": "tonight",
    "phonetic": "[tə'nait]",
    "root": "to(到) + night(夜)",
    "meaning": "& n 今晚",
    "example": "She spoke tonight."
  },
  {
    "word": "singer",
    "phonetic": "['siŋə]",
    "root": "sing(唱歌) + -er(人/物/工具)",
    "meaning": "歌唱者,歌手",
    "example": "Look at the singer."
  },
  {
    "word": "famous",
    "phonetic": "['feiməs]",
    "root": "famous (有名的 著名的)",
    "meaning": "有名的,著名的",
    "example": "It is famous."
  },
  {
    "word": "sweden",
    "phonetic": "['swi:dən]",
    "root": "sweden (瑞典)",
    "meaning": "瑞典",
    "example": "Look at the sweden."
  },
  {
    "word": "song",
    "phonetic": "[sɔŋ]",
    "root": "song (歌 歌曲 歌谣)",
    "meaning": "歌,歌曲,歌谣",
    "example": "I can see the song."
  },
  {
    "word": "thousand",
    "phonetic": "['θauzənd]",
    "root": "thousand (千)",
    "meaning": "千",
    "example": "A thousand people cheered."
  },
  {
    "word": "accident",
    "phonetic": "['æksidənt]",
    "root": "accident (事故 灾难)",
    "meaning": "事故,灾难",
    "example": "I like the accident."
  },
  {
    "word": "careless",
    "phonetic": "['kɛəlis]",
    "root": "care(介意 在乎 关心) + -less(无...的)",
    "meaning": "粗心的,大意的",
    "example": "It looks careless."
  },
  {
    "word": "someone",
    "phonetic": "['sʌmwʌn]",
    "root": "some(某) + one(人)",
    "meaning": "某人,有人",
    "example": "Someone is calling."
  },
  {
    "word": "heart",
    "phonetic": "[hɑ:t]",
    "root": "heart (心(脏))",
    "meaning": "心(脏)",
    "example": "This is the heart."
  },
  {
    "word": "end",
    "phonetic": "[end]",
    "root": "end (& v 末端 终点 结束)",
    "meaning": "& v 末端,终点,结束",
    "example": "I like the end."
  },
  {
    "word": "happen",
    "phonetic": "['hæpən]",
    "root": "happen ((偶然)发生 碰巧)",
    "meaning": "(偶然)发生,碰巧",
    "example": "What happened?"
  },
  {
    "word": "part",
    "phonetic": "[pɑ:t]",
    "root": "part (部分)",
    "meaning": "部分",
    "example": "I like the part."
  },
  {
    "word": "tourist",
    "phonetic": "['tu:rist]",
    "root": "tour(参观 观光 旅行) + -ist(人（...家/主义者）)",
    "meaning": "旅游者,观光者",
    "example": "This is the tourist."
  },
  {
    "word": "grape",
    "phonetic": "[greip]",
    "root": "grape (葡萄)",
    "meaning": "葡萄",
    "example": "The grapes are purple."
  },
  {
    "word": "science",
    "phonetic": "['saiəns]",
    "root": "词根 sci(知道)",
    "meaning": "(自然)科学",
    "example": "Look at the science."
  },
  {
    "word": "marry",
    "phonetic": "['mæri]",
    "root": "marry (结婚)",
    "meaning": "结婚",
    "example": "We marry it."
  },
  {
    "word": "subject",
    "phonetic": "['sʌbdʒikt]",
    "root": "subject (题目 题材)",
    "meaning": "题目,题材",
    "example": "It is very subject."
  },
  {
    "word": "friendship",
    "phonetic": "['frendʃip]",
    "root": "friend(朋友) + -ship(身份/关系/状态)",
    "meaning": "友谊,友情",
    "example": "This is the friendship."
  },
  {
    "word": "anyone",
    "phonetic": "['eniwʌn]",
    "root": "any(任何) + one(人)",
    "meaning": "任何人",
    "example": "Is anyone there?"
  },
  {
    "word": "date",
    "phonetic": "[deit]",
    "root": "date (日期)",
    "meaning": "日期",
    "example": "This is the date."
  },
  {
    "word": "season",
    "phonetic": "['si:zn]",
    "root": "season (季节)",
    "meaning": "季节",
    "example": "I like the season."
  },
  {
    "word": "january",
    "phonetic": "['dʒænjueri]",
    "root": "january (一月)",
    "meaning": "一月",
    "example": "This is the january."
  },
  {
    "word": "march",
    "phonetic": "[mɑ:tʃ]",
    "root": "march (三月)",
    "meaning": "三月",
    "example": "I like the march."
  },
  {
    "word": "june",
    "phonetic": "[dʒu:n]",
    "root": "june (六月)",
    "meaning": "六月",
    "example": "This is the june."
  },
  {
    "word": "july",
    "phonetic": "[dʒu:'lai]",
    "root": "july (七月)",
    "meaning": "七月",
    "example": "Look at the july."
  },
  {
    "word": "august",
    "phonetic": "[ɔ:'gʌst]",
    "root": "august (八月)",
    "meaning": "八月",
    "example": "I like the august."
  },
  {
    "word": "december",
    "phonetic": "[di'sembə]",
    "root": "december (十二月)",
    "meaning": "十二月",
    "example": "I can see the december."
  },
  {
    "word": "spring",
    "phonetic": "[spriŋ]",
    "root": "spring (春天)",
    "meaning": "春天",
    "example": "I can see the spring."
  },
  {
    "word": "weather",
    "phonetic": "['weðə]",
    "root": "weather (天气)",
    "meaning": "天气",
    "example": "Look at the weather."
  },
  {
    "word": "warm",
    "phonetic": "[wɔ:m]",
    "root": "warm (暖和的 热情的)",
    "meaning": "暖和的,热情的",
    "example": "This is very warm."
  },
  {
    "word": "crop",
    "phonetic": "[krɔp]",
    "root": "crop (庄稼 收成)",
    "meaning": "庄稼,收成",
    "example": "Look at the crop."
  },
  {
    "word": "really",
    "phonetic": "['riəli]",
    "root": "real(真实) + -ly(副词后缀)",
    "meaning": "确实,真正地",
    "example": "He ran really."
  },
  {
    "word": "snow",
    "phonetic": "[snəu]",
    "root": "snow (& v 雪 下雪)",
    "meaning": "& v 雪,下雪",
    "example": "I like the snow."
  },
  {
    "word": "snowman",
    "phonetic": "['snəu,mæn]",
    "root": "snow(雪) + man(人)",
    "meaning": "雪人",
    "example": "I like the snowman."
  },
  {
    "word": "true",
    "phonetic": "[tru:]",
    "root": "true (真的 真实的)",
    "meaning": "真的,真实的",
    "example": "It looks true."
  },
  {
    "word": "nearly",
    "phonetic": "['niəli]",
    "root": "near(在……附近) + -ly(副词（...地）)",
    "meaning": "将近,几乎",
    "example": "She spoke nearly."
  },
  {
    "word": "unlike",
    "phonetic": "['ʌn'laik]",
    "root": "un-(不/相反) + like(喜欢)",
    "meaning": "不像,和...不同",
    "example": "The book is unlike the table."
  },
  {
    "word": "opposite",
    "phonetic": "['ɔpəzit]",
    "root": "opposite (对面的 相反的)",
    "meaning": "对面的,相反的",
    "example": "It is opposite."
  },
  {
    "word": "sunny",
    "phonetic": "['sʌni]",
    "root": "sunny (晴朗的 阳光充足的)",
    "meaning": "晴朗的,阳光充足的",
    "example": "It is sunny."
  },
  {
    "word": "cloud",
    "phonetic": "[klaud]",
    "root": "cloud (云)",
    "meaning": "云",
    "example": "The cloud is white."
  },
  {
    "word": "cloudy",
    "phonetic": "['klaudi]",
    "root": "cloudy (多云的 阴天的)",
    "meaning": "多云的,阴天的",
    "example": "It is very cloudy."
  },
  {
    "word": "wet",
    "phonetic": "[wet]",
    "root": "wet (湿的)",
    "meaning": "湿的",
    "example": "It looks wet."
  },
  {
    "word": "rainy",
    "phonetic": "['reini]",
    "root": "rainy (多雨的 下雨的)",
    "meaning": "多雨的,下雨的",
    "example": "This is very rainy."
  },
  {
    "word": "wind",
    "phonetic": "[waind]",
    "root": "wind (风)",
    "meaning": "风",
    "example": "The wind is strong."
  },
  {
    "word": "windy",
    "phonetic": "['windi]",
    "root": "windy (有风的 风大的)",
    "meaning": "有风的,风大的",
    "example": "This is very windy."
  },
  {
    "word": "snowy",
    "phonetic": "[snəui]",
    "root": "snowy (多雪的 降雪的)",
    "meaning": "多雪的,降雪的",
    "example": "It looks snowy."
  },
  {
    "word": "later",
    "phonetic": "['leitə]",
    "root": "later (以后 后来)",
    "meaning": "以后,后来",
    "example": "He did it later."
  },
  {
    "word": "ring",
    "phonetic": "[riŋ]",
    "root": "ring ((钟 铃等)响 摇铃)",
    "meaning": "(钟,铃等)响,摇铃",
    "example": "Look at the ring."
  },
  {
    "word": "west",
    "phonetic": "[west]",
    "root": "west (& adj 西方西部(的)",
    "meaning": "& adj 西方西部(的)",
    "example": "It is west."
  },
  {
    "word": "strange",
    "phonetic": "[streindʒ]",
    "root": "strange (奇怪的 陌生的)",
    "meaning": "奇怪的,陌生的",
    "example": "It is very strange."
  },
  {
    "word": "sunshine",
    "phonetic": "['sʌnʃain]",
    "root": "sun(太阳) + shine(光)",
    "meaning": "日光,阳光",
    "example": "I like the sunshine."
  },
  {
    "word": "melon",
    "phonetic": "['melən]",
    "root": "melon (瓜)",
    "meaning": "瓜",
    "example": "I like the melon."
  },
  {
    "word": "radio",
    "phonetic": "['reidiəu]",
    "root": "radio (收音机)",
    "meaning": "收音机",
    "example": "I like the radio."
  },
  {
    "word": "report",
    "phonetic": "[ri'pɔ:t]",
    "root": "re-(回) + port(携带)",
    "meaning": "& v 报导,报告",
    "example": "Look at the report."
  },
  {
    "word": "north",
    "phonetic": "[nɔ:θ]",
    "root": "north (北方)",
    "meaning": "& v 北方(的),北部(的)",
    "example": "This is very north."
  },
  {
    "word": "south",
    "phonetic": "[sauθ]",
    "root": "south (& v 南方(的) 南部)",
    "meaning": "& v 南方(的),南部(的)",
    "example": "This is very south."
  },
  {
    "word": "northeast",
    "phonetic": "['nɔ:θ'i:st]",
    "root": "north(北) + east(东)",
    "meaning": "东北,东北部",
    "example": "This is the northeast."
  },
  {
    "word": "temperature",
    "phonetic": "['tempritʃə]",
    "root": "temperature (温度)",
    "meaning": "温度",
    "example": "Look at the temperature."
  },
  {
    "word": "above",
    "phonetic": "[ə'bʌv]",
    "root": "above (在...上面)",
    "meaning": "在...上面",
    "example": "The bird flies above the tree."
  },
  {
    "word": "daytime",
    "phonetic": "['deitaim]",
    "root": "day(日) + time(时间)",
    "meaning": "白天",
    "example": "I can see the daytime."
  },
  {
    "word": "below",
    "phonetic": "[bi'ləu]",
    "root": "below (在...下 低于)",
    "meaning": "在...下,低于",
    "example": "The fish swims below the surface."
  },
  {
    "word": "northwest",
    "phonetic": "['nɔ:θ'west]",
    "root": "north(北) + west(西)",
    "meaning": "西北,西北部",
    "example": "Look at the northwest."
  },
  {
    "word": "worse",
    "phonetic": "[wə:s]",
    "root": "worse (& adv ( bad )",
    "meaning": "& adv ( bad,ill的比较级)更坏,更差",
    "example": "It is very worse."
  },
  {
    "word": "foggy",
    "phonetic": "['fɔgi]",
    "root": "foggy (有雾 多雾的)",
    "meaning": "有雾,多雾的",
    "example": "It is very foggy."
  },
  {
    "word": "low",
    "phonetic": "[ləu]",
    "root": "low (低的 浅 矮的)",
    "meaning": "低的,浅,矮的",
    "example": "It is very low."
  },
  {
    "word": "birthday",
    "phonetic": "['bə:θdei]",
    "root": "birth(出生) + day(日)",
    "meaning": "生日",
    "example": "I can see the birthday."
  },
  {
    "word": "invite",
    "phonetic": "[in'vait]",
    "root": "invite (邀请 招待)",
    "meaning": "邀请,招待",
    "example": "We invite it."
  },
  {
    "word": "film",
    "phonetic": "[film]",
    "root": "film (影片 电影)",
    "meaning": "影片,电影",
    "example": "Look at the film."
  },
  {
    "word": "hold",
    "phonetic": "[həuld]",
    "root": "hold (拿 握)",
    "meaning": "拿,握",
    "example": "Hold my hand."
  },
  {
    "word": "message",
    "phonetic": "['mesidʒ]",
    "root": "词根 miss(送) + -age(名词后缀)",
    "meaning": "消息,信息",
    "example": "I like the message."
  },
  {
    "word": "ready",
    "phonetic": "['redi]",
    "root": "ready (准备好的 乐意的)",
    "meaning": "准备好的,乐意的",
    "example": "Dinner is ready."
  },
  {
    "word": "sandwich",
    "phonetic": "['sændwitʃ]",
    "root": "sandwich (三明治)",
    "meaning": "三明治,夹心面包片",
    "example": "I like the sandwich."
  },
  {
    "word": "plate",
    "phonetic": "[pleit]",
    "root": "plate (盘子 碟子)",
    "meaning": "盘子,碟子",
    "example": "This is the plate."
  },
  {
    "word": "candle",
    "phonetic": "['kændl]",
    "root": "candle (蜡烛)",
    "meaning": "蜡烛",
    "example": "I can see the candle."
  },
  {
    "word": "doorbell",
    "phonetic": "['dɔ:bel]",
    "root": "door(门) + bell(铃)",
    "meaning": "门铃",
    "example": "I can see the doorbell."
  },
  {
    "word": "present",
    "phonetic": "['preznt]",
    "root": "present (礼物)",
    "meaning": "礼物",
    "example": "All students are present."
  },
  {
    "word": "smile",
    "phonetic": "[smail]",
    "root": "smile (& v 微笑)",
    "meaning": "& v 微笑",
    "example": "She smiled at me."
  },
  {
    "word": "double",
    "phonetic": "['dʌbl]",
    "root": "double (& adj两倍(的) 双)",
    "meaning": "& adj两倍(的),双倍(的)",
    "example": "This is very double."
  },
  {
    "word": "shout",
    "phonetic": "[ʃaut]",
    "root": "shout (呼喊 喊叫)",
    "meaning": "呼喊,喊叫",
    "example": "I can see the shout."
  },
  {
    "word": "beef",
    "phonetic": "[bi:f]",
    "root": "beef (牛肉)",
    "meaning": "牛肉",
    "example": "The beef is very fresh."
  },
  {
    "word": "christmas",
    "phonetic": "['krisməs]",
    "root": "christmas (圣诞节)",
    "meaning": "圣诞节",
    "example": "This is the christmas."
  },
  {
    "word": "during",
    "phonetic": "['djuəriŋ]",
    "root": "词根 dur(持久)",
    "meaning": "在...的期间",
    "example": "It rained during the night."
  },
  {
    "word": "exam",
    "phonetic": "[ig'zæm]",
    "root": "exam ((口语)考试)",
    "meaning": "(口语)考试",
    "example": "I like the exam."
  },
  {
    "word": "get-together",
    "phonetic": "['gettə,geðə]",
    "root": "get + together",
    "meaning": "聚会",
    "example": "I can see the get-together."
  },
  {
    "word": "shower",
    "phonetic": "['ʃauə]",
    "root": "shower (阵雨)",
    "meaning": "降雨,骤雨",
    "example": "This is the shower."
  },
  {
    "word": "showery",
    "phonetic": "['ʃauəri]",
    "root": "showery (降雨的 多阵雨的)",
    "meaning": "降雨的,多阵雨的",
    "example": "It is showery."
  },
  {
    "word": "magical",
    "phonetic": "['mædʒikəl]",
    "root": "magic(有魔力的) + -al(...的)",
    "meaning": "魔法(似)的",
    "example": "It is very magical."
  },
  {
    "word": "rome",
    "phonetic": "[rəum]",
    "root": "rome (罗马(意大利首都))",
    "meaning": "罗马(意大利首都)",
    "example": "I can see the rome."
  },
  {
    "word": "berlin",
    "phonetic": "[bə:'lin]",
    "root": "berlin (柏林)",
    "meaning": "柏林",
    "example": "This is the berlin."
  },
  {
    "word": "moscow",
    "phonetic": "['mɔskəu]",
    "root": "moscow (莫斯科)",
    "meaning": "莫斯科",
    "example": "This is the moscow."
  },
  {
    "word": "kitchen",
    "phonetic": "['kitʃin]",
    "root": "kitchen (厨房)",
    "meaning": "厨房",
    "example": "My mother cooks in the kitchen."
  },
  {
    "word": "cupboard",
    "phonetic": "['kʌbəd]",
    "root": "cup(杯) + board(板)",
    "meaning": "碗橱,小橱(柜)",
    "example": "Look at the cupboard."
  },
  {
    "word": "few",
    "phonetic": "[fju:]",
    "root": "few (少数的 不多的)",
    "meaning": "少数的,不多的",
    "example": "It is very few."
  },
  {
    "word": "salt",
    "phonetic": "[sɔ:lt]",
    "root": "salt (盐)",
    "meaning": "盐",
    "example": "This is the salt."
  },
  {
    "word": "sugar",
    "phonetic": "['ʃugə]",
    "root": "sugar (糖)",
    "meaning": "糖",
    "example": "This is the sugar."
  },
  {
    "word": "pepper",
    "phonetic": "['pepə]",
    "root": "pepper (胡椒)",
    "meaning": "胡椒",
    "example": "This is the pepper."
  },
  {
    "word": "oil",
    "phonetic": "[ɔil]",
    "root": "oil (油)",
    "meaning": "油",
    "example": "This is the oil."
  },
  {
    "word": "wine",
    "phonetic": "[wain]",
    "root": "wine (酒)",
    "meaning": "酒",
    "example": "I can see the wine."
  },
  {
    "word": "beer",
    "phonetic": "[biə]",
    "root": "beer (啤酒)",
    "meaning": "啤酒",
    "example": "Look at the beer."
  },
  {
    "word": "fork",
    "phonetic": "[fɔ:k]",
    "root": "fork (叉 餐叉)",
    "meaning": "叉,餐叉",
    "example": "This is the fork."
  },
  {
    "word": "spoon",
    "phonetic": "[spu:n]",
    "root": "spoon (匙 调羹)",
    "meaning": "匙,调羹",
    "example": "I can see the spoon."
  },
  {
    "word": "chopsticks",
    "phonetic": "['tʃɔpstiks]",
    "root": "chopsticks ((常用复数)筷子)",
    "meaning": "(常用复数)筷子",
    "example": "I can see the chopsticks."
  },
  {
    "word": "cabbage",
    "phonetic": "['kæbidʒ]",
    "root": "cabbage (卷心菜 洋白菜)",
    "meaning": "卷心菜,洋白菜",
    "example": "I can see the cabbage."
  },
  {
    "word": "pea",
    "phonetic": "[pi:]",
    "root": "pea (豌豆)",
    "meaning": "豌豆",
    "example": "The peas are green."
  },
  {
    "word": "butter",
    "phonetic": "['bʌtə]",
    "root": "butter (黄油)",
    "meaning": "黄油",
    "example": "Look at the butter."
  },
  {
    "word": "cheese",
    "phonetic": "[tʃi:z]",
    "root": "cheese (乳酪)",
    "meaning": "乳酪",
    "example": "I like the cheese."
  },
  {
    "word": "soup",
    "phonetic": "[su:p]",
    "root": "soup (汤)",
    "meaning": "汤",
    "example": "The soup is hot."
  },
  {
    "word": "italian",
    "phonetic": "[i'tæljən]",
    "root": "italian (& adj意大利人(的))",
    "meaning": "& adj意大利人(的),意大利语(的)",
    "example": "It is very italian."
  },
  {
    "word": "pizza",
    "phonetic": "['pi:tsə]",
    "root": "pizza ((意大利)烤馅饼)",
    "meaning": "(意大利)烤馅饼",
    "example": "Look at the pizza."
  },
  {
    "word": "indian",
    "phonetic": "['indiən]",
    "root": "indian (& adj 印度人(的))",
    "meaning": "& adj 印度人(的),印第安人(的)",
    "example": "It is indian."
  },
  {
    "word": "workplace",
    "phonetic": "['wə:kpleis]",
    "root": "work(工作) + place(场所)",
    "meaning": "工作场所",
    "example": "This is the workplace."
  },
  {
    "word": "seem",
    "phonetic": "[si:m]",
    "root": "seem (好像 似乎)",
    "meaning": "好像,似乎",
    "example": "It seems fine."
  },
  {
    "word": "even",
    "phonetic": "['i:vən]",
    "root": "even (甚至 更)",
    "meaning": "甚至,更",
    "example": "They worked even."
  },
  {
    "word": "italy",
    "phonetic": "['itəli]",
    "root": "italy (意大利)",
    "meaning": "意大利",
    "example": "I like the italy."
  },
  {
    "word": "chocolate",
    "phonetic": "['tʃɔkəlit]",
    "root": "chocolate (巧克力 巧克力糖)",
    "meaning": "巧克力,巧克力糖",
    "example": "Look at the chocolate."
  },
  {
    "word": "both",
    "phonetic": "[bəuθ]",
    "root": "both (& pron 两个(人.)",
    "meaning": "& pron 两个(人....)都",
    "example": "This is very both."
  },
  {
    "word": "either",
    "phonetic": "['i:ðə]",
    "root": "either ((用于否定句中)也(不))",
    "meaning": "(用于否定句中)也(不)",
    "example": "She spoke either."
  },
  {
    "word": "anything",
    "phonetic": "['eni,θiŋ]",
    "root": "any(任何) + thing(事物)",
    "meaning": "任何事(物)",
    "example": "Do you need anything?"
  },
  {
    "word": "neither",
    "phonetic": "['ni:ðə,nai:ðə]",
    "root": "neither (& pron (两者)都)",
    "meaning": "& pron (两者)都不",
    "example": "Neither answer is right."
  },
  {
    "word": "nor",
    "phonetic": "[nɔ:]",
    "root": "nor (也不)",
    "meaning": "也不",
    "example": "I like neither tea nor coffee."
  },
  {
    "word": "without",
    "phonetic": "[wi'ðaut]",
    "root": "without (无 没有 不)",
    "meaning": "无,没有,不",
    "example": "I can't live without you."
  },
  {
    "word": "waiter",
    "phonetic": "['weitə]",
    "root": "wait(等) + -er(人/物/工具)",
    "meaning": "服务员",
    "example": "This is the waiter."
  },
  {
    "word": "menu",
    "phonetic": "['menju:]",
    "root": "menu ((餐厅等的)菜单)",
    "meaning": "(餐厅等的)菜单",
    "example": "I like the menu."
  },
  {
    "word": "bill",
    "phonetic": "[bil]",
    "root": "bill (帐单 清单 纸币)",
    "meaning": "帐单,清单,纸币",
    "example": "I like the bill."
  },
  {
    "word": "lady",
    "phonetic": "['leidi]",
    "root": "lady (女士 夫人)",
    "meaning": "女士,夫人",
    "example": "This is the lady."
  },
  {
    "word": "library",
    "phonetic": "['laibrəri]",
    "root": "libr(书) + -ary(场所)",
    "meaning": "图书馆",
    "example": "I read books in the library."
  },
  {
    "word": "cross",
    "phonetic": "[krɔ:s]",
    "root": "cross (十字形(物) 十字记号 )",
    "meaning": "十字形(物),十字记号 v穿过,越过",
    "example": "It is very cross."
  },
  {
    "word": "crossing",
    "phonetic": "['krɔ:siŋ]",
    "root": "crossing (十字路口 交叉点)",
    "meaning": "十字路口,交叉点",
    "example": "This is the crossing."
  },
  {
    "word": "across",
    "phonetic": "[ə'krɔ:s]",
    "root": "across (穿过 横过)",
    "meaning": "穿过,横过",
    "example": "We walked across the street."
  },
  {
    "word": "miss",
    "phonetic": "[mis]",
    "root": "miss (错过)",
    "meaning": "错过",
    "example": "I miss it."
  },
  {
    "word": "church",
    "phonetic": "[tʃə:tʃ]",
    "root": "church (教堂 教会)",
    "meaning": "教堂,教会",
    "example": "I like the church."
  },
  {
    "word": "cafe",
    "phonetic": "[kə'fei]",
    "root": "cafe (小餐馆 咖啡厅)",
    "meaning": "小餐馆,咖啡厅",
    "example": "I can see the cafe."
  },
  {
    "word": "video",
    "phonetic": "['vidiəu]",
    "root": "词根 vid(看)",
    "meaning": "录像",
    "example": "I like the video."
  },
  {
    "word": "reach",
    "phonetic": "[ri:tʃ]",
    "root": "reach (到达 抵达 达到)",
    "meaning": "到达,抵达,达到",
    "example": "Please reach it."
  },
  {
    "word": "corner",
    "phonetic": "['kɔ:nə]",
    "root": "词根 corn(角) + -er(名词后缀)",
    "meaning": "角落,(街道)拐角",
    "example": "I can see the corner."
  },
  {
    "word": "sick",
    "phonetic": "[sik]",
    "root": "sick (患病的)",
    "meaning": "患病的",
    "example": "He is sick."
  },
  {
    "word": "pocket",
    "phonetic": "['pɔkit]",
    "root": "pocket (衣袋)",
    "meaning": "衣袋",
    "example": "This is the pocket."
  },
  {
    "word": "still",
    "phonetic": "[stil]",
    "root": "still (仍旧 更)",
    "meaning": "仍旧,更",
    "example": "It is still raining."
  },
  {
    "word": "weak",
    "phonetic": "[wi:k]",
    "root": "weak (弱的 差的)",
    "meaning": "弱的,差的",
    "example": "It is very weak."
  },
  {
    "word": "cut",
    "phonetic": "[kʌt]",
    "root": "cut (割 砍 切)",
    "meaning": "割,砍,切",
    "example": "You can cut it."
  },
  {
    "word": "finger",
    "phonetic": "['fiŋgə]",
    "root": "finger (手指)",
    "meaning": "手指",
    "example": "She has ten fingers."
  },
  {
    "word": "geography",
    "phonetic": "[dʒi'ɔgrəfi]",
    "root": "词根 geo(地球/土地)",
    "meaning": "地理(学)",
    "example": "Look at the geography."
  },
  {
    "word": "physics",
    "phonetic": "['fiziks]",
    "root": "physics (物理(学))",
    "meaning": "物理(学)",
    "example": "I like the physics."
  },
  {
    "word": "history",
    "phonetic": "['histəri]",
    "root": "history (历史(学))",
    "meaning": "历史(学)",
    "example": "Look at the history."
  },
  {
    "word": "key",
    "phonetic": "[ki:]",
    "root": "key (钥匙)",
    "meaning": "钥匙",
    "example": "I open the door with a key."
  },
  {
    "word": "fix",
    "phonetic": "[fiks]",
    "root": "fix (修理 安装)",
    "meaning": "修理,安装",
    "example": "We fix it."
  },
  {
    "word": "suddenly",
    "phonetic": "['sʌdnli]",
    "root": "sudden(突然的) + -ly(副词（...地）)",
    "meaning": "突然地",
    "example": "He did it suddenly."
  },
  {
    "word": "sign",
    "phonetic": "[sain]",
    "root": "sign (标记 符号 痕迹)",
    "meaning": "标记,符号,痕迹",
    "example": "I can see the sign."
  },
  {
    "word": "main",
    "phonetic": "[mein]",
    "root": "main (主要的)",
    "meaning": "主要的",
    "example": "This is very main."
  },
  {
    "word": "hit",
    "phonetic": "[hit]",
    "root": "hit (打 击中 撞)",
    "meaning": "打,击中,撞",
    "example": "Please hit it."
  },
  {
    "word": "noise",
    "phonetic": "[nɔiz]",
    "root": "noise (嘈杂声 响声)",
    "meaning": "嘈杂声,响声",
    "example": "This is the noise."
  },
  {
    "word": "disturb",
    "phonetic": "[dis'tə:b]",
    "root": "disturb (妨碍 打扰)",
    "meaning": "妨碍,打扰",
    "example": "Please disturb it."
  },
  {
    "word": "passenger",
    "phonetic": "['pæsindʒə]",
    "root": "词根 pass(通过)",
    "meaning": "乘客,旅客",
    "example": "This is the passenger."
  },
  {
    "word": "push",
    "phonetic": "[puʃ]",
    "root": "push (推 挤)",
    "meaning": "推,挤",
    "example": "This is the push."
  },
  {
    "word": "necessary",
    "phonetic": "['nesə,səri]",
    "root": "necessary (必需的 必要的)",
    "meaning": "必需的,必要的",
    "example": "It is necessary."
  },
  {
    "word": "jumper",
    "phonetic": "['dʒʌmpə]",
    "root": "jump(跳) + -er(人/物/工具)",
    "meaning": "跳跃者",
    "example": "I like the jumper."
  },
  {
    "word": "patient",
    "phonetic": "['peiʃənt]",
    "root": "patient (病人)",
    "meaning": "病人",
    "example": "I can see the patient."
  },
  {
    "word": "visitor",
    "phonetic": "['vizitə]",
    "root": "visit(访问 参观 拜访) + -or(人/物)",
    "meaning": "参观者,访问者",
    "example": "This is the visitor."
  },
  {
    "word": "knee",
    "phonetic": "[ni:]",
    "root": "knee (膝盖)",
    "meaning": "膝盖",
    "example": "I like the knee."
  },
  {
    "word": "hurt",
    "phonetic": "[hə:t]",
    "root": "hurt (使受伤 痛)",
    "meaning": "使受伤,痛",
    "example": "Please hurt it."
  },
  {
    "word": "mistake",
    "phonetic": "[mi'steik]",
    "root": "mis-(错误) + take(拍（照）带)",
    "meaning": "错误",
    "example": "This is the mistake."
  },
  {
    "word": "quiet",
    "phonetic": "['kwaiət]",
    "root": "quiet (安静的 平静的)",
    "meaning": "安静的,平静的",
    "example": "It is very quiet."
  },
  {
    "word": "quietly",
    "phonetic": "['kwaiətli]",
    "root": "quiet(安静的) + -ly(副词（...地）)",
    "meaning": "安静地,平静地",
    "example": "She spoke quietly."
  },
  {
    "word": "alone",
    "phonetic": "[ə'ləun]",
    "root": "alone (独自的 单独的)",
    "meaning": "独自的,单独的",
    "example": "I live alone."
  },
  {
    "word": "plastic",
    "phonetic": "['plæstik]",
    "root": "plastic (& adj 塑料(的))",
    "meaning": "& adj 塑料(的)",
    "example": "It is very plastic."
  },
  {
    "word": "change",
    "phonetic": "[tʃeindʒ]",
    "root": "change (变化 变更 改变)",
    "meaning": "变化,变更,改变",
    "example": "Look at the change."
  },
  {
    "word": "fact",
    "phonetic": "[fækt]",
    "root": "fact (事实 实际)",
    "meaning": "事实,实际",
    "example": "Look at the fact."
  },
  {
    "word": "arrive",
    "phonetic": "[ə'raiv]",
    "root": "arrive (到达 抵达某地)",
    "meaning": "到达,抵达某地",
    "example": "We arrived late."
  },
  {
    "word": "telephone",
    "phonetic": "['telifəun]",
    "root": "tele-(远) + phone(电话)",
    "meaning": "打电话给(某人)",
    "example": "I telephone it."
  },
  {
    "word": "complain",
    "phonetic": "[kəm'plein]",
    "root": "complain (抱怨 发牢骚)",
    "meaning": "抱怨,发牢骚",
    "example": "We complain it."
  },
  {
    "word": "quarrel",
    "phonetic": "['kwɔrəl]",
    "root": "quarrel (争吵)",
    "meaning": "争吵",
    "example": "I quarrel it."
  },
  {
    "word": "surprise",
    "phonetic": "[sə'praiz]",
    "root": "surprise (惊奇 惊讶)",
    "meaning": "惊奇,惊讶",
    "example": "We surprise it."
  },
  {
    "word": "police",
    "phonetic": "[pə'li:s]",
    "root": "police (警察(局))",
    "meaning": "警察(局)",
    "example": "This is the police."
  },
  {
    "word": "voice",
    "phonetic": "[vɔis]",
    "root": "voice (说话声 嗓音)",
    "meaning": "说话声,嗓音",
    "example": "This is the voice."
  },
  {
    "word": "themselves",
    "phonetic": "[ðəm'selvz]",
    "root": "them(他们) + selves(自己)",
    "meaning": "他们自己",
    "example": "This is the themselves."
  },
  {
    "word": "care",
    "phonetic": "[kɛə]",
    "root": "care (介意 在乎 关心)",
    "meaning": "介意,在乎,关心",
    "example": "I can see the care."
  },
  {
    "word": "trouble",
    "phonetic": "['trʌbl]",
    "root": "trouble (麻烦 烦恼)",
    "meaning": "麻烦,烦恼",
    "example": "Please trouble it."
  },
  {
    "word": "headache",
    "phonetic": "['hedeik]",
    "root": "head(头) + ache(痛)",
    "meaning": "头痛",
    "example": "I like the headache."
  },
  {
    "word": "cough",
    "phonetic": "[kɔf]",
    "root": "cough (& n 咳嗽)",
    "meaning": "& n 咳嗽",
    "example": "This is the cough."
  },
  {
    "word": "serious",
    "phonetic": "['siəriəs]",
    "root": "serious (严重的 严肃)",
    "meaning": "严重的,严肃",
    "example": "It is very serious."
  },
  {
    "word": "pain",
    "phonetic": "[pein]",
    "root": "pain (疼痛 疼)",
    "meaning": "疼痛,疼",
    "example": "This is the pain."
  },
  {
    "word": "dream",
    "phonetic": "[dri:m]",
    "root": "dream (& v梦 梦想 做梦 向)",
    "meaning": "& v梦,梦想 做梦,向往",
    "example": "I like the dream."
  },
  {
    "word": "worst",
    "phonetic": "[wə:st]",
    "root": "worst (最坏的 最恶劣的)",
    "meaning": "最坏的,最恶劣的",
    "example": "It is worst."
  },
  {
    "word": "wake",
    "phonetic": "[weik]",
    "root": "wake ((使)醒来)",
    "meaning": "(使)醒来",
    "example": "Look at the wake."
  },
  {
    "word": "asleep",
    "phonetic": "[ə'sli:p]",
    "root": "asleep (睡着的 熟睡的)",
    "meaning": "睡着的,熟睡的",
    "example": "The baby is asleep."
  },
  {
    "word": "plant",
    "phonetic": "[plɑ:nt]",
    "root": "plant (& v 植物 种植)",
    "meaning": "& v 植物 种植",
    "example": "Please plant it."
  },
  {
    "word": "storm",
    "phonetic": "[stɔ:m]",
    "root": "storm (暴风雨)",
    "meaning": "暴风雨",
    "example": "I can see the storm."
  },
  {
    "word": "difficult",
    "phonetic": "['difikəlt]",
    "root": "difficult (困难的 难的)",
    "meaning": "困难的,难的",
    "example": "It looks difficult."
  },
  {
    "word": "pill",
    "phonetic": "[pil]",
    "root": "pill (药丸 药片)",
    "meaning": "药丸,药片",
    "example": "I can see the pill."
  },
  {
    "word": "awake",
    "phonetic": "[ə'weik]",
    "root": "awake (清醒的)",
    "meaning": "清醒的",
    "example": "I am still awake."
  },
  {
    "word": "relax",
    "phonetic": "[ri'læks]",
    "root": "relax (放松 轻松)",
    "meaning": "放松,轻松",
    "example": "I relax it."
  },
  {
    "word": "angry",
    "phonetic": "['æŋgri]",
    "root": "angry (发怒的 生气的)",
    "meaning": "发怒的,生气的",
    "example": "This is very angry."
  },
  {
    "word": "smell",
    "phonetic": "[smel]",
    "root": "smell (闻 嗅 散发(气味))",
    "meaning": "闻,嗅,散发(气味)",
    "example": "I like the smell."
  },
  {
    "word": "rich",
    "phonetic": "[ritʃ]",
    "root": "rich (有钱的 富裕的 丰富的)",
    "meaning": "有钱的,富裕的,丰富的",
    "example": "It is very rich."
  },
  {
    "word": "become",
    "phonetic": "[bi'kʌm]",
    "root": "become (变得 变成 成为)",
    "meaning": "变得,变成,成为",
    "example": "She became a teacher."
  },
  {
    "word": "instead",
    "phonetic": "[in'sted]",
    "root": "instead (代替 顶替)",
    "meaning": "代替,顶替",
    "example": "They worked instead."
  },
  {
    "word": "enough",
    "phonetic": "[i'nʌf]",
    "root": "enough (足够的 充分的)",
    "meaning": "足够的,充分的",
    "example": "It is very enough."
  },
  {
    "word": "fat",
    "phonetic": "[fæt]",
    "root": "fat (肥胖的)",
    "meaning": "肥胖的",
    "example": "This is very fat."
  },
  {
    "word": "thin",
    "phonetic": "[θin]",
    "root": "thin (瘦的 薄的)",
    "meaning": "瘦的,薄的",
    "example": "This is very thin."
  },
  {
    "word": "island",
    "phonetic": "['ailənd]",
    "root": "island (岛 岛状物)",
    "meaning": "岛,岛状物",
    "example": "I can see the island."
  },
  {
    "word": "somewhere",
    "phonetic": "['sʌmhwɛə]",
    "root": "some(某) + where(地方)",
    "meaning": "某处,在某处",
    "example": "He ran somewhere."
  },
  {
    "word": "pull",
    "phonetic": "[pul]",
    "root": "pull (拉 拖 拔)",
    "meaning": "拉,拖,拔",
    "example": "I can see the pull."
  },
  {
    "word": "cool",
    "phonetic": "[ku:l]",
    "root": "cool (凉快的)",
    "meaning": "凉快的",
    "example": "This is very cool."
  },
  {
    "word": "anybody",
    "phonetic": "['eni,bɔdi]",
    "root": "any(任何) + body(人)",
    "meaning": "任何人",
    "example": "This is the anybody."
  },
  {
    "word": "ourselves",
    "phonetic": "[,auə'selvz]",
    "root": "our(我们) + selves(自己)",
    "meaning": "我们自己",
    "example": "This is the ourselves."
  },
  {
    "word": "perhaps",
    "phonetic": "[pə'hæps]",
    "root": "perhaps (也许 可能)",
    "meaning": "也许,可能",
    "example": "She spoke perhaps."
  },
  {
    "word": "happily",
    "phonetic": "['hæpili]",
    "root": "happily (高兴地 快乐地)",
    "meaning": "高兴地,快乐地",
    "example": "She spoke happily."
  },
  {
    "word": "missing",
    "phonetic": "['misiŋ]",
    "root": "miss(错过) + -ing(形容词后缀)",
    "meaning": "丢失的,失踪的",
    "example": "It looks missing."
  },
  {
    "word": "cry",
    "phonetic": "[krai]",
    "root": "cry (哭 叫喊)",
    "meaning": "哭,叫喊",
    "example": "The baby cried."
  },
  {
    "word": "anywhere",
    "phonetic": "['enihwɛə]",
    "root": "any(任何) + where(地方)",
    "meaning": "任何地方",
    "example": "He ran anywhere."
  },
  {
    "word": "solve",
    "phonetic": "[sɔlv]",
    "root": "词根 sol(单独/太阳)",
    "meaning": "解决,解答",
    "example": "Please solve it."
  },
  {
    "word": "believe",
    "phonetic": "[bi'li:v]",
    "root": "believe (相信 认为)",
    "meaning": "相信,认为",
    "example": "I believe you."
  },
  {
    "word": "everybody",
    "phonetic": "['evribɔdi]",
    "root": "every(每) + body(人)",
    "meaning": "每人,人人",
    "example": "Everybody likes music."
  },
  {
    "word": "drop",
    "phonetic": "[drɔp]",
    "root": "drop (& v 滴 水滴 掉下 )",
    "meaning": "& v 滴,水滴 掉下,落下",
    "example": "I like the drop."
  },
  {
    "word": "circle",
    "phonetic": "['sə:kl]",
    "root": "circle (圈子 圆)",
    "meaning": "圈子,圆",
    "example": "Look at the circle."
  },
  {
    "word": "yet",
    "phonetic": "[jet]",
    "root": "yet ((用于否定句)还(没))",
    "meaning": "(用于否定句)还(没)",
    "example": "I tried, yet I failed."
  },
  {
    "word": "myself",
    "phonetic": "[mai'self]",
    "root": "my(我的) + self(自己)",
    "meaning": "我自己",
    "example": "Look at the myself."
  },
  {
    "word": "cousin",
    "phonetic": "['kʌzn]",
    "root": "cousin (堂(表)兄弟 堂(表)姐)",
    "meaning": "堂(表)兄弟,堂(表)姐妹",
    "example": "I like the cousin."
  },
  {
    "word": "engineer",
    "phonetic": "[,endʒi'niə]",
    "root": "engine(发动机) + -er(人)",
    "meaning": "工程师",
    "example": "The engineer builds bridges."
  },
  {
    "word": "cancer",
    "phonetic": "['kænsə]",
    "root": "cancer (癌症)",
    "meaning": "癌症",
    "example": "Look at the cancer."
  },
  {
    "word": "sad",
    "phonetic": "[sæd]",
    "root": "sad (难过的 悲哀的)",
    "meaning": "难过的,悲哀的",
    "example": "It looks sad."
  },
  {
    "word": "death",
    "phonetic": "[deθ]",
    "root": "death (死 死亡)",
    "meaning": "死,死亡",
    "example": "Look at the death."
  },
  {
    "word": "page",
    "phonetic": "[peidʒ]",
    "root": "page ((书的)页)",
    "meaning": "(书的)页",
    "example": "I like the page."
  },
  {
    "word": "palace",
    "phonetic": "['pælis]",
    "root": "palace (宫 宫殿)",
    "meaning": "宫,宫殿",
    "example": "Look at the palace."
  },
  {
    "word": "herself",
    "phonetic": "[hə:'self]",
    "root": "her(她) + self(自己)",
    "meaning": "她自己",
    "example": "I can see the herself."
  },
  {
    "word": "while",
    "phonetic": "[hwail]",
    "root": "while (一会儿)",
    "meaning": "一会儿",
    "example": "I read while he slept."
  },
  {
    "word": "whole",
    "phonetic": "[həul]",
    "root": "whole (全部的)",
    "meaning": "全部的",
    "example": "It is whole."
  },
  {
    "word": "once",
    "phonetic": "[wʌns]",
    "root": "once (曾经 以前)",
    "meaning": "曾经,以前",
    "example": "She spoke once."
  },
  {
    "word": "himself",
    "phonetic": "[him'self]",
    "root": "him(他) + self(自己)",
    "meaning": "他自己",
    "example": "Look at the himself."
  },
  {
    "word": "tooth",
    "phonetic": "[tu:θ]",
    "root": "tooth (牙齿)",
    "meaning": "牙齿",
    "example": "Look at the tooth."
  },
  {
    "word": "kill",
    "phonetic": "[kil]",
    "root": "kill (杀死 弄死)",
    "meaning": "杀死,弄死",
    "example": "You can kill it."
  },
  {
    "word": "clever",
    "phonetic": "['klevə]",
    "root": "clever (聪明的 机灵的)",
    "meaning": "聪明的,机灵的",
    "example": "It is clever."
  },
  {
    "word": "yourselves",
    "phonetic": "[jɔ:'sɛlvz]",
    "root": "your(你们) + selves(自己)",
    "meaning": "你们自己",
    "example": "I can see the yourselves."
  },
  {
    "word": "piano",
    "phonetic": "[pi'ænəu]",
    "root": "piano (钢琴)",
    "meaning": "钢琴",
    "example": "I can see the piano."
  },
  {
    "word": "moonlight",
    "phonetic": "['mu:n,lait]",
    "root": "moon(月) + light(光)",
    "meaning": "& adj 月光(的)",
    "example": "This is very moonlight."
  },
  {
    "word": "poor",
    "phonetic": "[puə]",
    "root": "poor (贫穷的 可怜的)",
    "meaning": "贫穷的,可怜的",
    "example": "It looks poor."
  },
  {
    "word": "knock",
    "phonetic": "[nɔk]",
    "root": "knock (敲 击)",
    "meaning": "敲,击",
    "example": "Look at the knock."
  },
  {
    "word": "dim",
    "phonetic": "[dim]",
    "root": "dim (微暗的 昏暗的)",
    "meaning": "微暗的,昏暗的",
    "example": "It is very dim."
  },
  {
    "word": "pardon",
    "phonetic": "['pɑ:dn]",
    "root": "pardon (原谅(某人) 宽恕)",
    "meaning": "原谅(某人),宽恕",
    "example": "This is the pardon."
  },
  {
    "word": "blind",
    "phonetic": "[blaind]",
    "root": "blind (瞎的 盲的)",
    "meaning": "瞎的,盲的",
    "example": "This is very blind."
  },
  {
    "word": "shine",
    "phonetic": "[ʃain]",
    "root": "shine (照亮 发亮)",
    "meaning": "照亮,发亮",
    "example": "I like the shine."
  },
  {
    "word": "brightly",
    "phonetic": "['braitli]",
    "root": "bright(明亮的 灿烂的) + -ly(副词（...地）)",
    "meaning": "明亮地,闪亮地",
    "example": "He ran brightly."
  },
  {
    "word": "through",
    "phonetic": "[θru:]",
    "root": "through (通过 穿过 经过)",
    "meaning": "通过,穿过,经过",
    "example": "The train goes through the tunnel."
  },
  {
    "word": "silently",
    "phonetic": "['sailəntli]",
    "root": "silent(沉默的 寂静无声的) + -ly(副词（...地）)",
    "meaning": "寂静地,沉默地",
    "example": "They worked silently."
  },
  {
    "word": "return",
    "phonetic": "[ri'tə:n]",
    "root": "re-(再/重新) + turn((依次轮流的)顺序 轮流)",
    "meaning": "回来,归还",
    "example": "I return it."
  },
  {
    "word": "cookie",
    "phonetic": "['kuki]",
    "root": "cookie (小甜饼)",
    "meaning": "小甜饼",
    "example": "Look at the cookie."
  },
  {
    "word": "race",
    "phonetic": "[reis]",
    "root": "race (赛跑)",
    "meaning": "赛跑",
    "example": "I can see the race."
  },
  {
    "word": "win",
    "phonetic": "[win]",
    "root": "win (获胜 赢)",
    "meaning": "获胜,赢",
    "example": "We won the game."
  },
  {
    "word": "neck",
    "phonetic": "[nek]",
    "root": "neck (颈 脖子)",
    "meaning": "颈,脖子",
    "example": "I like the neck."
  },
  {
    "word": "active",
    "phonetic": "['æktiv]",
    "root": "act(行动) + -ive(形容词后缀)",
    "meaning": "积极的",
    "example": "She is active in class."
  },
  {
    "word": "relay",
    "phonetic": "[ri'lei]",
    "root": "re-(再/重新) + lay(下蛋 产蛋)",
    "meaning": "接力,赛跑",
    "example": "I can see the relay."
  },
  {
    "word": "runner",
    "phonetic": "['rʌnə]",
    "root": "run(跑) + -er(人)",
    "meaning": "赛跑的人",
    "example": "Look at the runner."
  },
  {
    "word": "loud",
    "phonetic": "[laud]",
    "root": "loud (大声的 响亮的)",
    "meaning": "大声的,响亮的",
    "example": "It looks loud."
  },
  {
    "word": "loudly",
    "phonetic": "['laudli]",
    "root": "loud(大声的 响亮的) + -ly(副词（...地）)",
    "meaning": "大声地,高声地",
    "example": "He ran loudly."
  },
  {
    "word": "lap",
    "phonetic": "[læp]",
    "root": "lap ((竞赛场的)一圈)",
    "meaning": "(竞赛场的)一圈",
    "example": "I like the lap."
  },
  {
    "word": "stick",
    "phonetic": "[stik]",
    "root": "stick (棒 棍)",
    "meaning": "棒,棍",
    "example": "Look at the stick."
  },
  {
    "word": "winner",
    "phonetic": "['winə]",
    "root": "win(赢) + -er(人)",
    "meaning": "获胜者",
    "example": "I like the winner."
  },
  {
    "word": "congratulation",
    "phonetic": "[kən,grætju'leiʃən]",
    "root": "congratulation ((常用复数)祝贺 庆贺)",
    "meaning": "(常用复数)祝贺,庆贺",
    "example": "This is the congratulation."
  },
  {
    "word": "rather",
    "phonetic": "['rɑ:ðə]",
    "root": "rather (相当)",
    "meaning": "相当",
    "example": "He did it rather."
  },
  {
    "word": "result",
    "phonetic": "[ri'zʌlt]",
    "root": "result (结果)",
    "meaning": "结果",
    "example": "I can see the result."
  },
  {
    "word": "headmaster",
    "phonetic": "['hed'mɑ:stə]",
    "root": "head(首) + master(教师)",
    "meaning": "校长",
    "example": "This is the headmaster."
  },
  {
    "word": "person",
    "phonetic": "['pə:sn]",
    "root": "person (人)",
    "meaning": "人",
    "example": "I can see the person."
  },
  {
    "word": "speed",
    "phonetic": "[spi:d]",
    "root": "speed (迅速 速度)",
    "meaning": "迅速,速度",
    "example": "I like the speed."
  },
  {
    "word": "thought",
    "phonetic": "[θɔ:t]",
    "root": "thought (思考 思想 想法)",
    "meaning": "思考,思想,想法",
    "example": "I can see the thought."
  },
  {
    "word": "technology",
    "phonetic": "[tek'nɔlədʒi]",
    "root": "technology (技术 工艺学)",
    "meaning": "技术,工艺学",
    "example": "Look at the technology."
  },
  {
    "word": "interested",
    "phonetic": "['intəristid]",
    "root": "interested (感兴趣的)",
    "meaning": "感兴趣的",
    "example": "This is very interested."
  },
  {
    "word": "washington",
    "phonetic": "['wɔʃiŋtən]",
    "root": "washington (华盛顿)",
    "meaning": "华盛顿",
    "example": "Look at the washington."
  },
  {
    "word": "future",
    "phonetic": "['fju:tʃə]",
    "root": "future (将来 未来)",
    "meaning": "将来,未来",
    "example": "I like the future."
  },
  {
    "word": "large",
    "phonetic": "[lɑ:dʒ]",
    "root": "large (大的 (数量)多的)",
    "meaning": "大的,(数量)多的",
    "example": "It is large."
  },
  {
    "word": "spend",
    "phonetic": "[spend]",
    "root": "spend (花(时间 钱) 度过)",
    "meaning": "花(时间,钱),度过",
    "example": "This is the spend."
  },
  {
    "word": "unusual",
    "phonetic": "[ʌn'ju:ʒuəl]",
    "root": "un-(不/相反) + usual(通常的 平常的)",
    "meaning": "不寻常的,非凡的",
    "example": "This is very unusual."
  },
  {
    "word": "software",
    "phonetic": "['sɔftwɛə]",
    "root": "software ((电脑)软件)",
    "meaning": "(电脑)软件",
    "example": "I like the software."
  },
  {
    "word": "university",
    "phonetic": "[,ju:ni'və:siti]",
    "root": "university (综合性大学)",
    "meaning": "综合性大学",
    "example": "This is the university."
  },
  {
    "word": "develop",
    "phonetic": "[di'veləp]",
    "root": "develop (发展 研制 开发)",
    "meaning": "发展,研制,开发",
    "example": "We develop it."
  },
  {
    "word": "basic",
    "phonetic": "['beisik]",
    "root": "basic ((电脑)初学者通用符号指)",
    "meaning": "(电脑)初学者通用符号指令码",
    "example": "It looks basic."
  },
  {
    "word": "microcomputer",
    "phonetic": "['maikrəukəm'pju:tə]",
    "root": "micro-(微小) + computer(计算机)",
    "meaning": "微型计算机",
    "example": "I like the microcomputer."
  },
  {
    "word": "microsoft",
    "phonetic": "['maikrəusɔft]",
    "root": "microsoft (微软公司)",
    "meaning": "微软公司",
    "example": "This is the microsoft."
  },
  {
    "word": "tool",
    "phonetic": "[tu:l]",
    "root": "tool (工具)",
    "meaning": "工具",
    "example": "Look at the tool."
  },
  {
    "word": "personal",
    "phonetic": "['pə:sənl]",
    "root": "person(人) + -al(...的)",
    "meaning": "私人的,个人的",
    "example": "It is very personal."
  },
  {
    "word": "improve",
    "phonetic": "[im'pru:v]",
    "root": "improve (提高 改善)",
    "meaning": "提高,改善",
    "example": "I improve it."
  },
  {
    "word": "golf",
    "phonetic": "[gɔlf]",
    "root": "golf (高尔夫球)",
    "meaning": "高尔夫球",
    "example": "This is the golf."
  },
  {
    "word": "pleased",
    "phonetic": "[pli:zd]",
    "root": "pleased (高兴的 愉快的)",
    "meaning": "高兴的,愉快的",
    "example": "It looks pleased."
  },
  {
    "word": "t-shirt",
    "phonetic": "['ti:ʃə:t]",
    "root": "t + shirt",
    "meaning": "短袖无领汗杉,T恤(杉)",
    "example": "I can see the t-shirt."
  },
  {
    "word": "disease",
    "phonetic": "[di'zi:z]",
    "root": "dis-(不/分离) + ease(减轻缓解（难度或严重程度)",
    "meaning": "疾病",
    "example": "Look at the disease."
  },
  {
    "word": "million",
    "phonetic": "['miljən]",
    "root": "million (百万 百万元)",
    "meaning": "百万,百万元",
    "example": "A million stars shone."
  },
  {
    "word": "decide",
    "phonetic": "[di'said]",
    "root": "decide (决定 决心)",
    "meaning": "决定,决心",
    "example": "I decide it."
  },
  {
    "word": "billion",
    "phonetic": "['biljən]",
    "root": "billion (十亿)",
    "meaning": "十亿",
    "example": "A billion people live on Earth."
  },
  {
    "word": "lucky",
    "phonetic": "['lʌki]",
    "root": "luck(幸运) + -y(形容词后缀)",
    "meaning": "幸运的,侥幸的",
    "example": "It is very lucky."
  },
  {
    "word": "unlucky",
    "phonetic": "[ʌn'lʌki]",
    "root": "un-(不/相反) + lucky(幸运的 侥幸的)",
    "meaning": "不走运的,不幸的",
    "example": "It is unlucky."
  },
  {
    "word": "size",
    "phonetic": "[saiz]",
    "root": "size (尺寸 大小)",
    "meaning": "尺寸,大小",
    "example": "I can see the size."
  },
  {
    "word": "almost",
    "phonetic": "['ɔ:lməust]",
    "root": "almost (几乎 差不多)",
    "meaning": "几乎,差不多",
    "example": "I almost missed the bus."
  },
  {
    "word": "speaker",
    "phonetic": "['spi:kə]",
    "root": "speak(讲 说) + -er(人/物/工具)",
    "meaning": "演讲者,说话者",
    "example": "I like the speaker."
  },
  {
    "word": "joke",
    "phonetic": "[dʒəuk]",
    "root": "joke (笑话 玩笑)",
    "meaning": "笑话,玩笑",
    "example": "I like the joke."
  },
  {
    "word": "lose",
    "phonetic": "[lu:z]",
    "root": "lose (丢失 失去 迷失(方向))",
    "meaning": "丢失,失去,迷失(方向)",
    "example": "Don't lose hope."
  },
  {
    "word": "hide",
    "phonetic": "[haid]",
    "root": "hide (躲藏)",
    "meaning": "躲藏",
    "example": "You can hide it."
  },
  {
    "word": "check",
    "phonetic": "[tʃek]",
    "root": "check (检查 核对)",
    "meaning": "检查,核对",
    "example": "Look at the check."
  },
  {
    "word": "lie",
    "phonetic": "[lai]",
    "root": "lie (躺 平躺)",
    "meaning": "躺,平躺",
    "example": "I lie on the grass."
  },
  {
    "word": "deaf",
    "phonetic": "[def]",
    "root": "deaf (聋的)",
    "meaning": "聋的",
    "example": "It looks deaf."
  },
  {
    "word": "painter",
    "phonetic": "['peintə]",
    "root": "paint(画画) + -er(人/物/工具)",
    "meaning": "画家",
    "example": "I like the painter."
  },
  {
    "word": "neighbour",
    "phonetic": "['neibə]",
    "root": "neigh(附近) + -bour(人)",
    "meaning": "邻居",
    "example": "My neighbour is very nice."
  },
  {
    "word": "ever",
    "phonetic": "['evə]",
    "root": "ever (曾经)",
    "meaning": "曾经",
    "example": "They worked ever."
  },
  {
    "word": "upstairs",
    "phonetic": "['ʌp'stɛəz]",
    "root": "upstairs (& adv (在)楼上 )",
    "meaning": "& adv (在)楼上,(往)楼上",
    "example": "This is very upstairs."
  },
  {
    "word": "boot",
    "phonetic": "[bu:t]",
    "root": "boot (长统鞋)",
    "meaning": "长统鞋",
    "example": "This is the boot."
  },
  {
    "word": "downstairs",
    "phonetic": "[,daun'stɛəz]",
    "root": "downstairs (& adv(在)楼下 ()",
    "meaning": "& adv(在)楼下,(往)楼下",
    "example": "It is very downstairs."
  },
  {
    "word": "bang",
    "phonetic": "[bæŋ]",
    "root": "bang (猛敲 猛撞 砰砰作响)",
    "meaning": "猛敲,猛撞,砰砰作响",
    "example": "Look at the bang."
  },
  {
    "word": "usual",
    "phonetic": "['ju:ʒuəl]",
    "root": "usual (通常的 平常的)",
    "meaning": "通常的,平常的",
    "example": "It looks usual."
  },
  {
    "word": "chemistry",
    "phonetic": "['kemistri]",
    "root": "chemistry (化学)",
    "meaning": "化学",
    "example": "Look at the chemistry."
  },
  {
    "word": "sweep",
    "phonetic": "[swi:p]",
    "root": "sweep (扫 扫地)",
    "meaning": "扫,扫地",
    "example": "Look at the sweep."
  },
  {
    "word": "choose",
    "phonetic": "[tʃu:z]",
    "root": "choose (选择 挑选)",
    "meaning": "选择,挑选",
    "example": "Please choose it."
  },
  {
    "word": "truck",
    "phonetic": "[trʌk]",
    "root": "truck (卡车)",
    "meaning": "卡车",
    "example": "I like the truck."
  },
  {
    "word": "seller",
    "phonetic": "['selə]",
    "root": "sell(卖 售) + -er(人/物/工具)",
    "meaning": "卖者,售货员",
    "example": "I like the seller."
  },
  {
    "word": "biology",
    "phonetic": "[bai'ɔlədʒi]",
    "root": "词根 bio(生命)",
    "meaning": "生物(学)",
    "example": "I can see the biology."
  },
  {
    "word": "refuse",
    "phonetic": "[ri'fju:z]",
    "root": "re-(再/重新) + fuse(保险丝 导火线)",
    "meaning": "拒绝",
    "example": "I refuse it."
  },
  {
    "word": "politely",
    "phonetic": "[pə'laitli]",
    "root": "polite(有礼貌的 有教养的) + -ly(副词（...地）)",
    "meaning": "有礼貌地",
    "example": "They worked politely."
  },
  {
    "word": "pair",
    "phonetic": "[pɛə]",
    "root": "pair (一对 一双)",
    "meaning": "一对,一双",
    "example": "This is the pair."
  },
  {
    "word": "scissors",
    "phonetic": "['sizəz]",
    "root": "scissors (剪刀)",
    "meaning": "(复数)剪刀",
    "example": "I like the scissors."
  },
  {
    "word": "racket",
    "phonetic": "['rækit]",
    "root": "racket ((网球 羽毛球等的)球拍)",
    "meaning": "(网球,羽毛球等的)球拍",
    "example": "This is the racket."
  },
  {
    "word": "review",
    "phonetic": "[ri'vju:]",
    "root": "re-(再/重新) + view(看法 见解 风景 景色)",
    "meaning": "复习(功课等)",
    "example": "I review it."
  },
  {
    "word": "novel",
    "phonetic": "['nɔvəl]",
    "root": "词根 nov(新)",
    "meaning": "(长篇)小说",
    "example": "Look at the novel."
  },
  {
    "word": "wallet",
    "phonetic": "['wɔlit]",
    "root": "wallet (钱夹 皮夹)",
    "meaning": "钱夹,皮夹",
    "example": "I can see the wallet."
  },
  {
    "word": "ground",
    "phonetic": "[graund]",
    "root": "ground (地面 土地)",
    "meaning": "地面,土地",
    "example": "I like the ground."
  },
  {
    "word": "cause",
    "phonetic": "[kɔ:z]",
    "root": "cause (引起)",
    "meaning": "引起",
    "example": "I can see the cause."
  },
  {
    "word": "luckily",
    "phonetic": "['lʌkili]",
    "root": "luck(幸运) + -ily(副词后缀)",
    "meaning": "好运地,幸运地",
    "example": "She spoke luckily."
  },
  {
    "word": "gatekeeper",
    "phonetic": "['geit,ki:pə]",
    "root": "gatekeeper (看门人 门卫)",
    "meaning": "看门人,门卫",
    "example": "I can see the gatekeeper."
  },
  {
    "word": "mention",
    "phonetic": "['menʃən]",
    "root": "词根 ment(心/想) + -ion(名词后缀)",
    "meaning": "提到,说起",
    "example": "This is the mention."
  },
  {
    "word": "crow",
    "phonetic": "[krəu]",
    "root": "crow (拥挤)",
    "meaning": "拥挤",
    "example": "I like the crow."
  },
  {
    "word": "imagine",
    "phonetic": "[i'mædʒin]",
    "root": "imagine (设想 想像)",
    "meaning": "设想,想像",
    "example": "You can imagine it."
  },
  {
    "word": "repair",
    "phonetic": "[ri'pɛə]",
    "root": "re-(再/重新) + pair(一对 一双)",
    "meaning": "修理,修补",
    "example": "I can see the repair."
  },
  {
    "word": "steer",
    "phonetic": "[stiə]",
    "root": "steer (& v 驾驶 掌舵)",
    "meaning": "& v 驾驶,掌舵",
    "example": "We steer it."
  },
  {
    "word": "dive",
    "phonetic": "[daiv]",
    "root": "dive (潜入(水中) 跳水)",
    "meaning": "潜入(水中),跳水",
    "example": "I dive it."
  },
  {
    "word": "diver",
    "phonetic": "['daivə]",
    "root": "diver (潜入水中的人 潜水员)",
    "meaning": "潜入水中的人,潜水员",
    "example": "This is the diver."
  },
  {
    "word": "breathe",
    "phonetic": "[bri:ð]",
    "root": "breathe (呼吸)",
    "meaning": "呼吸",
    "example": "We breathe it."
  },
  {
    "word": "rob",
    "phonetic": "[rɔb]",
    "root": "rob (抢劫)",
    "meaning": "抢劫",
    "example": "We rob it."
  },
  {
    "word": "art",
    "phonetic": "[ɑ:t]",
    "root": "art (艺术 艺术品)",
    "meaning": "艺术,艺术品",
    "example": "I like the art."
  },
  {
    "word": "titanic",
    "phonetic": "[tai'tænik]",
    "root": "titanic (泰坦尼克(船名))",
    "meaning": "泰坦尼克(船名)",
    "example": "It looks titanic."
  },
  {
    "word": "set",
    "phonetic": "[set]",
    "root": "set (使开始 安置)",
    "meaning": "使开始,安置",
    "example": "This is the set."
  },
  {
    "word": "pleasant",
    "phonetic": "['pleznt]",
    "root": "pleasant (愉快的 快乐的)",
    "meaning": "愉快的,快乐的",
    "example": "It is very pleasant."
  },
  {
    "word": "iceberg",
    "phonetic": "['aisbə:g]",
    "root": "iceberg (冰山)",
    "meaning": "冰山",
    "example": "I like the iceberg."
  },
  {
    "word": "hole",
    "phonetic": "[həul]",
    "root": "hole (洞 孔 坑)",
    "meaning": "洞,孔,坑",
    "example": "Look at the hole."
  },
  {
    "word": "sink",
    "phonetic": "[siŋk]",
    "root": "sink (下沉 沉没)",
    "meaning": "下沉,沉没",
    "example": "I like the sink."
  },
  {
    "word": "life",
    "phonetic": "[laif]",
    "root": "life (生命 生活)",
    "meaning": "生命,生活",
    "example": "Look at the life."
  },
  {
    "word": "lifeboat",
    "phonetic": "['laifbəut]",
    "root": "lifeboat (救生船(艇))",
    "meaning": "救生船(艇)",
    "example": "Look at the lifeboat."
  },
  {
    "word": "thankful",
    "phonetic": "['θæŋkfəl]",
    "root": "thank(谢谢) + -ful(充满...的)",
    "meaning": "感激的,感谢的",
    "example": "It is thankful."
  },
  {
    "word": "boston",
    "phonetic": "['bɔstən]",
    "root": "boston (波士顿(美国马萨诸塞州的)",
    "meaning": "波士顿(美国马萨诸塞州的首府)",
    "example": "I can see the boston."
  },
  {
    "word": "war",
    "phonetic": "[wɔ:]",
    "root": "war (战争)",
    "meaning": "战争",
    "example": "Look at the war."
  },
  {
    "word": "information",
    "phonetic": "[,infə'meiʃən]",
    "root": "inform(告诉 通知) + -ation(名词后缀（行为/状态）)",
    "meaning": "信息,情报",
    "example": "Look at the information."
  },
  {
    "word": "noisy",
    "phonetic": "['nɔizi]",
    "root": "noisy (喧闹的 嘈杂的)",
    "meaning": "喧闹的,嘈杂的",
    "example": "It looks noisy."
  },
  {
    "word": "penguin",
    "phonetic": "['peŋgwin]",
    "root": "penguin (企鹅)",
    "meaning": "企鹅",
    "example": "Look at the penguin."
  },
  {
    "word": "pink",
    "phonetic": "[piŋk]",
    "root": "pink (粉红色的 桃红色的)",
    "meaning": "粉红色的,桃红色的",
    "example": "It looks pink."
  },
  {
    "word": "shellfish",
    "phonetic": "['ʃelfiʃ]",
    "root": "shellfish (贝类 甲壳虫)",
    "meaning": "贝类,甲壳虫",
    "example": "It is very shellfish."
  },
  {
    "word": "lay",
    "phonetic": "[lei]",
    "root": "lay (下蛋 产蛋)",
    "meaning": "下蛋,产蛋",
    "example": "I lay it."
  },
  {
    "word": "pretty",
    "phonetic": "['priti]",
    "root": "pretty (漂亮的 美丽的)",
    "meaning": "漂亮的,美丽的",
    "example": "It looks pretty."
  },
  {
    "word": "toe",
    "phonetic": "[təu]",
    "root": "toe (脚趾)",
    "meaning": "脚趾",
    "example": "This is the toe."
  },
  {
    "word": "rub",
    "phonetic": "[rʌb]",
    "root": "rub (磨 擦)",
    "meaning": "磨,擦",
    "example": "I like the rub."
  },
  {
    "word": "human",
    "phonetic": "['hju:mən]",
    "root": "human (& adj 人(的) 人)",
    "meaning": "& adj 人(的),人类(的)",
    "example": "This is very human."
  },
  {
    "word": "several",
    "phonetic": "['sevərəl]",
    "root": "several (& pron 几个若干)",
    "meaning": "& pron 几个若干",
    "example": "It is very several."
  },
  {
    "word": "already",
    "phonetic": "[ɔ:l'redi]",
    "root": "already (已经)",
    "meaning": "已经",
    "example": "He has already left."
  },
  {
    "word": "knowledge",
    "phonetic": "['nɔlidʒ]",
    "root": "knowledge (知识学问)",
    "meaning": "知识学问",
    "example": "This is the knowledge."
  },
  {
    "word": "yard",
    "phonetic": "[jɑ:d]",
    "root": "yard (院子)",
    "meaning": "院子",
    "example": "This is the yard."
  },
  {
    "word": "schoolyard",
    "phonetic": "['sku:ljɑ:d]",
    "root": "school(学校) + yard(院子)",
    "meaning": "校园",
    "example": "This is the schoolyard."
  },
  {
    "word": "step",
    "phonetic": "[step]",
    "root": "step (& v 脚步走踏入踩)",
    "meaning": "& v 脚步走踏入踩",
    "example": "Look at the step."
  },
  {
    "word": "librarian",
    "phonetic": "[lai'brɛəriən]",
    "root": "librarian (图书管理员)",
    "meaning": "图书管理员",
    "example": "Look at the librarian."
  },
  {
    "word": "probably",
    "phonetic": "['prɔbəbli]",
    "root": "词根 prob(测试/证明)",
    "meaning": "很可能大概",
    "example": "He ran probably."
  },
  {
    "word": "sadly",
    "phonetic": "['sædli]",
    "root": "sad(难过的) + -ly(副词（...地）)",
    "meaning": "难过地悲哀地",
    "example": "He ran sadly."
  },
  {
    "word": "mark",
    "phonetic": "[mɑ:k]",
    "root": "mark (记号标记痕迹)",
    "meaning": "记号标记痕迹",
    "example": "I can see the mark."
  },
  {
    "word": "bookmark",
    "phonetic": "['buk,mɑ:k]",
    "root": "book(书) + mark(标记)",
    "meaning": "书签",
    "example": "This is the bookmark."
  },
  {
    "word": "encourage",
    "phonetic": "[in'kʌridʒ]",
    "root": "encourage (鼓励)",
    "meaning": "鼓励",
    "example": "We encourage it."
  },
  {
    "word": "abroad",
    "phonetic": "[ə'brɔ:d]",
    "root": "abroad (到国外在国外)",
    "meaning": "到国外在国外",
    "example": "She spoke abroad."
  },
  {
    "word": "copy",
    "phonetic": "['kɔpi]",
    "root": "copy (抄写)",
    "meaning": "抄写",
    "example": "I can see the copy."
  },
  {
    "word": "screen",
    "phonetic": "[skri:n]",
    "root": "screen (屏幕)",
    "meaning": "屏幕",
    "example": "Look at the screen."
  },
  {
    "word": "surf",
    "phonetic": "[sə:f]",
    "root": "surf (冲浪)",
    "meaning": "冲浪",
    "example": "This is the surf."
  },
  {
    "word": "surfing",
    "phonetic": "['sə:fiŋ]",
    "root": "surf(冲浪) + -ing(名词后缀)",
    "meaning": "冲浪运动",
    "example": "Look at the surfing."
  },
  {
    "word": "surfer",
    "phonetic": "['sə:fə]",
    "root": "surf(冲浪) + -er(人/物/工具)",
    "meaning": "冲浪者",
    "example": "I like the surfer."
  },
  {
    "word": "wave",
    "phonetic": "[weiv]",
    "root": "wave (浪波浪)",
    "meaning": "浪波浪",
    "example": "I can see the wave."
  },
  {
    "word": "beach",
    "phonetic": "[bi:tʃ]",
    "root": "beach (海（河湖）滩)",
    "meaning": "海（河湖）滩",
    "example": "I like the beach."
  },
  {
    "word": "twice",
    "phonetic": "[twais]",
    "root": "twice (两次两倍)",
    "meaning": "两次两倍",
    "example": "He did it twice."
  },
  {
    "word": "none",
    "phonetic": "[nʌn]",
    "root": "none (一个人也没有没有任何东 )",
    "meaning": "一个人也没有没有任何东 西",
    "example": "None of them came."
  },
  {
    "word": "water-ski",
    "phonetic": "['wɔ:təski:]",
    "root": "water + ski",
    "meaning": "做滑水运动",
    "example": "I like the water-ski."
  },
  {
    "word": "canoe",
    "phonetic": "[kə'nu:]",
    "root": "canoe (乘独木舟)",
    "meaning": "乘独木舟",
    "example": "This is the canoe."
  },
  {
    "word": "describe",
    "phonetic": "[di'skraib]",
    "root": "describe (描写叙述)",
    "meaning": "描写叙述",
    "example": "Please describe it."
  },
  {
    "word": "especially",
    "phonetic": "[is'peʃəli]",
    "root": "especially (特别尤其)",
    "meaning": "特别尤其",
    "example": "She spoke especially."
  },
  {
    "word": "attract",
    "phonetic": "[ə'trækt]",
    "root": "attract (吸引)",
    "meaning": "吸引",
    "example": "We attract it."
  },
  {
    "word": "so-called",
    "phonetic": "['səu'kɔ:ld]",
    "root": "so + called",
    "meaning": "所谓的",
    "example": "It looks so-called."
  },
  {
    "word": "possible",
    "phonetic": "['pɔsəbl]",
    "root": "词根 pos(放)",
    "meaning": "可能的",
    "example": "This is very possible."
  },
  {
    "word": "since",
    "phonetic": "[sins]",
    "root": "since (& conj 此后 自.)",
    "meaning": "& conj 此后;自..以来",
    "example": "I have known him since 2010."
  },
  {
    "word": "although",
    "phonetic": "[ɔ:l'ðəu]",
    "root": "although (虽然尽管)",
    "meaning": "虽然尽管",
    "example": "Although it rained, we played."
  },
  {
    "word": "fit",
    "phonetic": "[fit]",
    "root": "fit (& v 健康的适合的（使)",
    "meaning": "& v 健康的适合的（使）适 合",
    "example": "This is very fit."
  },
  {
    "word": "prize",
    "phonetic": "[praiz]",
    "root": "prize (奖品奖赏)",
    "meaning": "奖品奖赏",
    "example": "This is the prize."
  },
  {
    "word": "competition",
    "phonetic": "[,kɔmpi'tiʃən]",
    "root": "competition (比赛竞争)",
    "meaning": "比赛竞争",
    "example": "I like the competition."
  },
  {
    "word": "event",
    "phonetic": "[i'vent]",
    "root": "event (大事事件)",
    "meaning": "大事事件",
    "example": "This is the event."
  },
  {
    "word": "olympic",
    "phonetic": "[əu'limpik]",
    "root": "olympic (奥林匹克的)",
    "meaning": "奥林匹克的",
    "example": "This is very olympic."
  },
  {
    "word": "such",
    "phonetic": "[sʌtʃ]",
    "root": "such (这样的)",
    "meaning": "这样的",
    "example": "It is such."
  },
  {
    "word": "fail",
    "phonetic": "[feil]",
    "root": "fail (失败不及格)",
    "meaning": "失败不及格",
    "example": "He failed the exam."
  },
  {
    "word": "channel",
    "phonetic": "['tʃænl]",
    "root": "channel (海峡航道频道波段)",
    "meaning": "海峡航道频道波段",
    "example": "I like the channel."
  },
  {
    "word": "mainland",
    "phonetic": "['meinlənd]",
    "root": "main(主要) + land(陆地)",
    "meaning": "大陆本土",
    "example": "Look at the mainland."
  },
  {
    "word": "journey",
    "phonetic": "['dʒə:ni]",
    "root": "journey (旅程旅行路程)",
    "meaning": "旅程旅行路程",
    "example": "Look at the journey."
  },
  {
    "word": "among",
    "phonetic": "[ə'mʌŋ]",
    "root": "among (在……当中)",
    "meaning": "在……当中",
    "example": "She sat among the flowers."
  },
  {
    "word": "proud",
    "phonetic": "[praud]",
    "root": "proud (自豪的骄傲的)",
    "meaning": "自豪的骄傲的",
    "example": "It is very proud."
  },
  {
    "word": "pride",
    "phonetic": "[praid]",
    "root": "pride (自豪骄傲)",
    "meaning": "自豪骄傲",
    "example": "Look at the pride."
  },
  {
    "word": "unless",
    "phonetic": "[ən'les]",
    "root": "un-(不/相反) + less(更少的 ad.更少地)",
    "meaning": "除非如果不",
    "example": "I won't go unless you come."
  },
  {
    "word": "shot",
    "phonetic": "[ʃɔt]",
    "root": "shot (尝试努力射击)",
    "meaning": "尝试努力射击",
    "example": "This is the shot."
  },
  {
    "word": "truth",
    "phonetic": "[tru:θ]",
    "root": "truth (真理真相事实)",
    "meaning": "真理真相事实",
    "example": "I like the truth."
  },
  {
    "word": "pour",
    "phonetic": "[pɔ:]",
    "root": "pour (倒灌倾泻)",
    "meaning": "倒灌倾泻",
    "example": "I pour it."
  },
  {
    "word": "dirty",
    "phonetic": "['də:ti]",
    "root": "dirty (脏的)",
    "meaning": "脏的",
    "example": "It looks dirty."
  },
  {
    "word": "member",
    "phonetic": "['membə]",
    "root": "member (成员)",
    "meaning": "成员",
    "example": "This is the member."
  },
  {
    "word": "join",
    "phonetic": "[dʒɔin]",
    "root": "join (加入参加)",
    "meaning": "加入参加",
    "example": "You can join it."
  },
  {
    "word": "environment",
    "phonetic": "[in'vaiərənmənt]",
    "root": "environment (环境)",
    "meaning": "环境",
    "example": "I like the environment."
  },
  {
    "word": "harm",
    "phonetic": "[hɑ:m]",
    "root": "harm (损害伤害)",
    "meaning": "损害伤害",
    "example": "Look at the harm."
  },
  {
    "word": "rubbish",
    "phonetic": "['rʌbiʃ]",
    "root": "rubbish (垃圾废物)",
    "meaning": "垃圾废物",
    "example": "I like the rubbish."
  },
  {
    "word": "collect",
    "phonetic": "[kə'lekt]",
    "root": "collect (收集搜集)",
    "meaning": "收集搜集",
    "example": "You can collect it."
  },
  {
    "word": "produce",
    "phonetic": "[prə'dju:s]",
    "root": "produce (产生生产制造)",
    "meaning": "产生生产制造",
    "example": "I produce it."
  },
  {
    "word": "wherever",
    "phonetic": "[hwɛər'evə]",
    "root": "wherever (& adv 无论在（到）)",
    "meaning": "& adv 无论在（到）哪里在任何地方",
    "example": "I like tea wherever coffee."
  },
  {
    "word": "litter",
    "phonetic": "['litə]",
    "root": "litter (& v 垃圾废物乱丢杂物)",
    "meaning": "& v 垃圾废物乱丢杂物",
    "example": "You can litter it."
  },
  {
    "word": "onto",
    "phonetic": "['ɔntu:]",
    "root": "onto (在…上面到…上面)",
    "meaning": "在…上面到…上面",
    "example": "The cat jumped onto the sofa."
  },
  {
    "word": "public",
    "phonetic": "['pʌblik]",
    "root": "public (公共的公众的)",
    "meaning": "公共的公众的",
    "example": "This is very public."
  },
  {
    "word": "protect",
    "phonetic": "[prə'tekt]",
    "root": "protect (保护)",
    "meaning": "保护",
    "example": "Please protect it."
  },
  {
    "word": "tidy",
    "phonetic": "['taidi]",
    "root": "tidy (整洁的整齐的)",
    "meaning": "整洁的整齐的",
    "example": "It looks tidy."
  },
  {
    "word": "dustbin",
    "phonetic": "['dʌstbin]",
    "root": "dustbin (垃圾箱)",
    "meaning": "垃圾箱",
    "example": "I can see the dustbin."
  },
  {
    "word": "recycle",
    "phonetic": "[ri:'saikl]",
    "root": "re-(再) + cycle(循环)",
    "meaning": "再循环回收再用",
    "example": "Please recycle it."
  },
  {
    "word": "contribution",
    "phonetic": "[,kɔntri'bju:ʃən]",
    "root": "contribution (贡献)",
    "meaning": "贡献",
    "example": "Look at the contribution."
  },
  {
    "word": "suppose",
    "phonetic": "[sə'pəuz]",
    "root": "suppose (猜想)",
    "meaning": "猜想",
    "example": "Please suppose it."
  },
  {
    "word": "riddle",
    "phonetic": "['ridl]",
    "root": "riddle (谜语)",
    "meaning": "谜语",
    "example": "Look at the riddle."
  },
  {
    "word": "nearby",
    "phonetic": "['niəbai]",
    "root": "nearby (附近)",
    "meaning": "附近",
    "example": "He ran nearby."
  },
  {
    "word": "mount",
    "phonetic": "[maunt]",
    "root": "mount (…山…峰)",
    "meaning": "…山…峰",
    "example": "We mount it."
  },
  {
    "word": "except",
    "phonetic": "[ik'sept]",
    "root": "except (除…之外)",
    "meaning": "除…之外",
    "example": "Everyone came except Tom."
  },
  {
    "word": "province",
    "phonetic": "['prɔvins]",
    "root": "词根 prov(测试/证明)",
    "meaning": "省",
    "example": "Look at the province."
  },
  {
    "word": "enjoyable",
    "phonetic": "[in'dʒɔiəbl]",
    "root": "enjoy(喜欢 享受...乐趣) + -able(可...的)",
    "meaning": "愉快的有趣的",
    "example": "This is very enjoyable."
  },
  {
    "word": "rush",
    "phonetic": "[rʌʃ]",
    "root": "rush (冲奔跑)",
    "meaning": "冲奔跑",
    "example": "I rush it."
  },
  {
    "word": "rail",
    "phonetic": "[reil]",
    "root": "rail (轨道铁路)",
    "meaning": "轨道铁路",
    "example": "This is the rail."
  },
  {
    "word": "railway",
    "phonetic": "['reilwei]",
    "root": "rail(铁轨) + way(路)",
    "meaning": "（英）铁路",
    "example": "I can see the railway."
  },
  {
    "word": "lively",
    "phonetic": "['laivli]",
    "root": "live(居住) + -ly(副词（...地）)",
    "meaning": "热闹的有生气的",
    "example": "This is very lively."
  },
  {
    "word": "comfortable",
    "phonetic": "['kʌmfətəbl]",
    "root": "comfort(安慰 慰问) + -able(可...的)",
    "meaning": "舒适的舒服的",
    "example": "It looks comfortable."
  },
  {
    "word": "scenery",
    "phonetic": "['si:nəri]",
    "root": "scenery (风景景色)",
    "meaning": "风景景色",
    "example": "I like the scenery."
  },
  {
    "word": "offer",
    "phonetic": "['ɔ:fə]",
    "root": "off(离开 脱离 （走）开) + -er(人/物/工具)",
    "meaning": "& n 拿出提供",
    "example": "I offer it."
  },
  {
    "word": "magazine",
    "phonetic": "[,mægə'zi:n]",
    "root": "magazine (杂志)",
    "meaning": "杂志",
    "example": "She reads a magazine."
  },
  {
    "word": "practise",
    "phonetic": "['præktis]",
    "root": "practise (实践练习)",
    "meaning": "实践练习",
    "example": "Please practise it."
  },
  {
    "word": "click",
    "phonetic": "[klik]",
    "root": "click (& v 咔哒声 发出咔哒)",
    "meaning": "& v 咔哒声;发出咔哒声",
    "example": "I click it."
  },
  {
    "word": "pity",
    "phonetic": "['piti]",
    "root": "pity (遗憾的事可惜的事)",
    "meaning": "遗憾的事可惜的事",
    "example": "This is the pity."
  },
  {
    "word": "score",
    "phonetic": "[skɔ:]",
    "root": "score (& v （比赛）得分)",
    "meaning": "& v （比赛）得分",
    "example": "This is the score."
  },
  {
    "word": "own",
    "phonetic": "[əun]",
    "root": "own (自己的)",
    "meaning": "自己的",
    "example": "It looks own."
  },
  {
    "word": "least",
    "phonetic": "[li:st]",
    "root": "least (最小的最少的)",
    "meaning": "最小的最少的",
    "example": "This is the least I can do."
  },
  {
    "word": "kid",
    "phonetic": "[kid]",
    "root": "kid (（口语）小伙子)",
    "meaning": "（口语）小伙子",
    "example": "This is the kid."
  },
  {
    "word": "scuba",
    "phonetic": "['skju:bə]",
    "root": "scuba (水肺（潜水者用的水下呼吸)",
    "meaning": "水肺（潜水者用的水下呼吸器）",
    "example": "Look at the scuba."
  },
  {
    "word": "internet",
    "phonetic": "['intə,net]",
    "root": "inter-(相互/之间) + net(网)",
    "meaning": "因特网互联网络",
    "example": "I can see the internet."
  },
  {
    "word": "search",
    "phonetic": "[sə:tʃ]",
    "root": "search (搜查搜索)",
    "meaning": "搜查搜索",
    "example": "Look at the search."
  },
  {
    "word": "icon",
    "phonetic": "['aikɔn]",
    "root": "icon (图象符号图标)",
    "meaning": "图象符号图标",
    "example": "I can see the icon."
  },
  {
    "word": "type",
    "phonetic": "[taip]",
    "root": "type ((用打字机或电脑)打字)",
    "meaning": "(用打字机或电脑)打字",
    "example": "You can type it."
  },
  {
    "word": "press",
    "phonetic": "[pres]",
    "root": "press (按压)",
    "meaning": "按压",
    "example": "Please press it."
  },
  {
    "word": "enter",
    "phonetic": "['entə]",
    "root": "enter (进入)",
    "meaning": "进入",
    "example": "I enter it."
  },
  {
    "word": "button",
    "phonetic": "['bʌtn]",
    "root": "button (按钮纽扣)",
    "meaning": "按钮纽扣",
    "example": "This is the button."
  },
  {
    "word": "capital",
    "phonetic": "['kæpitl]",
    "root": "词根 cap(拿/取)",
    "meaning": "首都",
    "example": "Look at the capital."
  },
  {
    "word": "population",
    "phonetic": "[,pɔpju'leiʃən]",
    "root": "词根 popul(人民)",
    "meaning": "人口人数",
    "example": "I can see the population."
  },
  {
    "word": "ridge",
    "phonetic": "[ridʒ]",
    "root": "ridge (山脉)",
    "meaning": "山脉",
    "example": "I like the ridge."
  },
  {
    "word": "tomb",
    "phonetic": "[tu:m]",
    "root": "tomb (坟墓)",
    "meaning": "坟墓",
    "example": "Look at the tomb."
  },
  {
    "word": "whether",
    "phonetic": "['hweðə]",
    "root": "whether (是否)",
    "meaning": "是否",
    "example": "I don't know whether he came."
  },
  {
    "word": "edge",
    "phonetic": "[edʒ]",
    "root": "edge (边边缘)",
    "meaning": "边边缘",
    "example": "I can see the edge."
  },
  {
    "word": "rim",
    "phonetic": "[rim]",
    "root": "rim (边缘)",
    "meaning": "边缘",
    "example": "This is the rim."
  },
  {
    "word": "cost",
    "phonetic": "[kɔst]",
    "root": "cost (价钱为花费（金钱时间等）)",
    "meaning": "价钱为花费（金钱时间等）",
    "example": "I can see the cost."
  },
  {
    "word": "one-way",
    "phonetic": "['wʌn,wei]",
    "root": "one + way",
    "meaning": "单程的单行的",
    "example": "It is very one-way."
  },
  {
    "word": "flight",
    "phonetic": "[flait]",
    "root": "flight (航班飞行)",
    "meaning": "航班飞行",
    "example": "Look at the flight."
  },
  {
    "word": "instruction",
    "phonetic": "[in'strʌkʃən]",
    "root": "instruction (说明须知)",
    "meaning": "说明须知",
    "example": "This is the instruction."
  },
  {
    "word": "whom",
    "phonetic": "[hu:m]",
    "root": "whom (谁哪个人（who的宾格）)",
    "meaning": "谁哪个人（who的宾格）",
    "example": "Whom did you meet?"
  },
  {
    "word": "chance",
    "phonetic": "[tʃɑ:ns]",
    "root": "chance (机会)",
    "meaning": "机会",
    "example": "Look at the chance."
  },
  {
    "word": "coral",
    "phonetic": "['kɔrəl]",
    "root": "coral (珊瑚)",
    "meaning": "珊瑚",
    "example": "I can see the coral."
  },
  {
    "word": "reef",
    "phonetic": "[ri:f]",
    "root": "reef (岩礁)",
    "meaning": "岩礁",
    "example": "Look at the reef."
  },
  {
    "word": "brochure",
    "phonetic": "[brəu'ʃjuə]",
    "root": "brochure (小册子)",
    "meaning": "小册子",
    "example": "Look at the brochure."
  },
  {
    "word": "pool",
    "phonetic": "[pu:l]",
    "root": "pool (水池水坑)",
    "meaning": "水池水坑",
    "example": "Look at the pool."
  },
  {
    "word": "outdoor",
    "phonetic": "['autdɔ:]",
    "root": "out-(向外/超过) + door(门)",
    "meaning": "户外的野外的",
    "example": "It is very outdoor."
  },
  {
    "word": "badly",
    "phonetic": "['bædli]",
    "root": "bad(坏的) + -ly(副词（...地）)",
    "meaning": "严重地恶劣地",
    "example": "They worked badly."
  },
  {
    "word": "allow",
    "phonetic": "[ə'lau]",
    "root": "allow (允许准许)",
    "meaning": "允许准许",
    "example": "We allow it."
  },
  {
    "word": "deep",
    "phonetic": "[di:p]",
    "root": "deep (深的)",
    "meaning": "深的",
    "example": "It is very deep."
  },
  {
    "word": "explore",
    "phonetic": "[iks'plɔ:]",
    "root": "explore (探测探险)",
    "meaning": "探测探险",
    "example": "Please explore it."
  },
  {
    "word": "explorer",
    "phonetic": "[iks'plɔ:rə]",
    "root": "explorer (探测者探险者)",
    "meaning": "探测者探险者",
    "example": "I like the explorer."
  },
  {
    "word": "undersea",
    "phonetic": "['ʌndə'si:]",
    "root": "under-(在下/不足) + sea(海 海洋)",
    "meaning": "海底的",
    "example": "It is undersea."
  },
  {
    "word": "amaze",
    "phonetic": "[ə'meiz]",
    "root": "amaze (使…大为惊讶使惊)",
    "meaning": "使…大为惊讶使惊",
    "example": "I amaze it."
  },
  {
    "word": "however",
    "phonetic": "[hau'evə]",
    "root": "however (然而可是)",
    "meaning": "然而可是",
    "example": "I like tea however coffee."
  },
  {
    "word": "colourful",
    "phonetic": "['kʌləfəl]",
    "root": "colour(颜色) + -ful(充满...的)",
    "meaning": "颜色艳丽的",
    "example": "This is very colourful."
  },
  {
    "word": "dead",
    "phonetic": "[ded]",
    "root": "dead (死的)",
    "meaning": "死的",
    "example": "It is very dead."
  },
  {
    "word": "society",
    "phonetic": "[sə'saiəti]",
    "root": "society (社会)",
    "meaning": "社会",
    "example": "Look at the society."
  },
  {
    "word": "cover",
    "phonetic": "['kʌvə]",
    "root": "cover (覆盖)",
    "meaning": "覆盖",
    "example": "I like the cover."
  },
  {
    "word": "earth",
    "phonetic": "[ə:θ]",
    "root": "earth (地球)",
    "meaning": "陆地大地地球",
    "example": "This is the earth."
  },
  {
    "word": "ocean",
    "phonetic": "['əuʃən]",
    "root": "ocean (海洋大洋)",
    "meaning": "海洋大洋",
    "example": "This is the ocean."
  },
  {
    "word": "pollute",
    "phonetic": "[pə'lu:t]",
    "root": "pollute (污染弄脏)",
    "meaning": "污染弄脏",
    "example": "Please pollute it."
  },
  {
    "word": "group",
    "phonetic": "[gru:p]",
    "root": "group (组群团队)",
    "meaning": "组群团队",
    "example": "I like the group."
  },
  {
    "word": "terrific",
    "phonetic": "[tə'rifik]",
    "root": "词根 terr(土地)",
    "meaning": "（口语）很棒的极好的",
    "example": "It is very terrific."
  },
  {
    "word": "sometime",
    "phonetic": "['sʌmtaim]",
    "root": "some(某) + time(时间)",
    "meaning": "（未来的）某时",
    "example": "She spoke sometime."
  },
  {
    "word": "deal",
    "phonetic": "[di:l]",
    "root": "deal (（口语）协议交易)",
    "meaning": "（口语）协议交易",
    "example": "Look at the deal."
  },
  {
    "word": "shark",
    "phonetic": "['ʃɑ:k]",
    "root": "shark (鲨鱼)",
    "meaning": "鲨鱼",
    "example": "The shark swims in the sea."
  },
  {
    "word": "alike",
    "phonetic": "[ə'laik]",
    "root": "alike (相似的相像的)",
    "meaning": "相似的相像的",
    "example": "The twins look alike."
  },
  {
    "word": "attack",
    "phonetic": "[ə'tæk]",
    "root": "attack (& v 攻击袭击)",
    "meaning": "& v 攻击袭击",
    "example": "I attack it."
  },
  {
    "word": "africa",
    "phonetic": "['æfrikə]",
    "root": "africa (非洲)",
    "meaning": "非洲",
    "example": "This is the africa."
  },
  {
    "word": "watchtower",
    "phonetic": "['wɔtʃ'tauə]",
    "root": "watch(瞭望) + tower(塔)",
    "meaning": "监视塔瞭望塔",
    "example": "This is the watchtower."
  },
  {
    "word": "warn",
    "phonetic": "[wɔ:n]",
    "root": "warn (警告提醒)",
    "meaning": "警告提醒",
    "example": "This is the warn."
  },
  {
    "word": "appear",
    "phonetic": "[ə'piə]",
    "root": "appear (出现露面)",
    "meaning": "出现露面",
    "example": "He appeared suddenly."
  },
  {
    "word": "able",
    "phonetic": "['eibl]",
    "root": "able (有能力的能干的)",
    "meaning": "有能力的能干的",
    "example": "I am able to swim."
  },
  {
    "word": "neatly",
    "phonetic": "['ni:tli]",
    "root": "neat(整洁的灵巧的) + -ly(副词（...地）)",
    "meaning": "整洁地",
    "example": "He ran neatly."
  },
  {
    "word": "spirit",
    "phonetic": "['spirit]",
    "root": "词根 spir(呼吸)",
    "meaning": "精神",
    "example": "I can see the spirit."
  },
  {
    "word": "inventor",
    "phonetic": "[in'ventə]",
    "root": "invent(发明 创造) + -or(人/物)",
    "meaning": "发明者创造者",
    "example": "I can see the inventor."
  },
  {
    "word": "pupil",
    "phonetic": "['pju:pl]",
    "root": "pupil (小学生学生)",
    "meaning": "小学生学生",
    "example": "This is the pupil."
  },
  {
    "word": "build",
    "phonetic": "[bild]",
    "root": "build (建立建造建设)",
    "meaning": "建立建造建设",
    "example": "You can build it."
  },
  {
    "word": "print",
    "phonetic": "[print]",
    "root": "print (印刷印制)",
    "meaning": "印刷印制",
    "example": "We print it."
  },
  {
    "word": "track",
    "phonetic": "[træk]",
    "root": "track ((火车等的)轨道跑道)",
    "meaning": "(火车等的)轨道跑道",
    "example": "I like the track."
  },
  {
    "word": "frighten",
    "phonetic": "['fraitən]",
    "root": "fright(惊恐恐吓) + -en(使成为/...的)",
    "meaning": "惊恐吓唬",
    "example": "Please frighten it."
  },
  {
    "word": "frightened",
    "phonetic": "['fraitnd]",
    "root": "frightened (受惊的害怕的)",
    "meaning": "受惊的害怕的",
    "example": "It looks frightened."
  },
  {
    "word": "safety",
    "phonetic": "['seifti]",
    "root": "safety (安全)",
    "meaning": "安全",
    "example": "This is the safety."
  },
  {
    "word": "telegraph",
    "phonetic": "['teligrɑf]",
    "root": "tele-(远) + graph(图表曲线图)",
    "meaning": "电报",
    "example": "I telegraph it."
  },
  {
    "word": "invention",
    "phonetic": "[in'venʃən]",
    "root": "invention (发明创造)",
    "meaning": "发明创造",
    "example": "This is the invention."
  },
  {
    "word": "lifetime",
    "phonetic": "['laiftaim]",
    "root": "life(生命) + time(时间)",
    "meaning": "一生终生",
    "example": "I can see the lifetime."
  },
  {
    "word": "graduate",
    "phonetic": "['grædjueit]",
    "root": "词根 grad(走/步)",
    "meaning": "毕业",
    "example": "Please graduate it."
  },
  {
    "word": "healthily",
    "phonetic": "['helθili]",
    "root": "healthily (健康地)",
    "meaning": "健康地",
    "example": "They worked healthily."
  },
  {
    "word": "clearly",
    "phonetic": "['kliəli]",
    "root": "clear(清晰明亮的清楚的) + -ly(副词（...地）)",
    "meaning": "清楚地",
    "example": "They worked clearly."
  },
  {
    "word": "frustrate",
    "phonetic": "[frʌs'treit]",
    "root": "frustrate (使沮丧使失败)",
    "meaning": "使沮丧使失败",
    "example": "You can frustrate it."
  },
  {
    "word": "frustrated",
    "phonetic": "[frʌs'treitid]",
    "root": "frustrated (感到灰心丧气的)",
    "meaning": "感到灰心丧气的",
    "example": "It looks frustrated."
  },
  {
    "word": "wonder",
    "phonetic": "['wʌndə]",
    "root": "wonder (惊奇惊讶 （对...）感)",
    "meaning": "惊奇惊讶,（对...）感到怀疑",
    "example": "Please wonder it."
  },
  {
    "word": "worth",
    "phonetic": "[wə:θ]",
    "root": "worth (有…的价值值得)",
    "meaning": "有…的价值值得",
    "example": "The book is worth reading."
  },
  {
    "word": "confidence",
    "phonetic": "['kɔnfidəns]",
    "root": "confidence (信心自信)",
    "meaning": "信心自信",
    "example": "This is the confidence."
  },
  {
    "word": "merry",
    "phonetic": "['meri]",
    "root": "merry (愉快的欢乐的)",
    "meaning": "愉快的欢乐的",
    "example": "This is very merry."
  },
  {
    "word": "decorate",
    "phonetic": "['dekəreit]",
    "root": "decorate (装饰修饰)",
    "meaning": "装饰修饰",
    "example": "We decorate it."
  },
  {
    "word": "angel",
    "phonetic": "['eindʒəl]",
    "root": "angel (天使守护神)",
    "meaning": "天使守护神",
    "example": "I can see the angel."
  },
  {
    "word": "eve",
    "phonetic": "[i:v]",
    "root": "eve (（节日或重大事件发生的）)",
    "meaning": "（节日或重大事件发生的）前夕",
    "example": "Look at the eve."
  },
  {
    "word": "stocking",
    "phonetic": "['stɔkiŋ]",
    "root": "stocking (长统袜)",
    "meaning": "长统袜",
    "example": "Look at the stocking."
  },
  {
    "word": "pet",
    "phonetic": "[pet]",
    "root": "pet (宠爱的动物)",
    "meaning": "宠爱的动物",
    "example": "I like the pet."
  },
  {
    "word": "as well",
    "phonetic": "[əz 'wel]",
    "root": "as(按照 如同) + well(喔 那么 好吧)",
    "meaning": "又同样地",
    "example": "He did it as well."
  },
  {
    "word": "chimney",
    "phonetic": "['tʃimni]",
    "root": "chimney (烟囱烟筒)",
    "meaning": "烟囱烟筒",
    "example": "I can see the chimney."
  },
  {
    "word": "single",
    "phonetic": "['siŋgl]",
    "root": "single (单个的只有一个的)",
    "meaning": "单个的只有一个的",
    "example": "It is very single."
  },
  {
    "word": "base",
    "phonetic": "[beis]",
    "root": "base (以…作根据基于)",
    "meaning": "以…作根据基于",
    "example": "I can see the base."
  },
  {
    "word": "real",
    "phonetic": "['ri:əl]",
    "root": "real (真正的真实的)",
    "meaning": "真正的真实的",
    "example": "It looks real."
  },
  {
    "word": "shy",
    "phonetic": "[ʃai]",
    "root": "shy (害羞的腼腆的)",
    "meaning": "害羞的腼腆的",
    "example": "It is very shy."
  },
  {
    "word": "hang",
    "phonetic": "[hæŋ]",
    "root": "hang (吊着悬挂)",
    "meaning": "吊着悬挂",
    "example": "You can hang it."
  },
  {
    "word": "fireplace",
    "phonetic": "['faiəpleis]",
    "root": "fire(火) + place(地方)",
    "meaning": "壁炉",
    "example": "I can see the fireplace."
  },
  {
    "word": "though",
    "phonetic": "[ðəu]",
    "root": "though (虽然…尽管…)",
    "meaning": "虽然…尽管…",
    "example": "Though tired, he kept working."
  },
  {
    "word": "generosity",
    "phonetic": "[,dʒenə'rɔsiti]",
    "root": "词根 gen(产生/种族)",
    "meaning": "慷慨豁达",
    "example": "I can see the generosity."
  },
  {
    "word": "relative",
    "phonetic": "['relətiv]",
    "root": "relative (亲属亲人)",
    "meaning": "亲属亲人",
    "example": "Look at the relative."
  },
  {
    "word": "greet",
    "phonetic": "[gri:t]",
    "root": "greet (问候向（人）打招呼)",
    "meaning": "问候向（人）打招呼",
    "example": "We greet it."
  },
  {
    "word": "hug",
    "phonetic": "[hʌg]",
    "root": "hug (拥抱紧抱)",
    "meaning": "拥抱紧抱",
    "example": "You can hug it."
  },
  {
    "word": "western",
    "phonetic": "['westən]",
    "root": "western (西方的西部的)",
    "meaning": "西方的西部的",
    "example": "It looks western."
  },
  {
    "word": "traditional",
    "phonetic": "[trə'diʃənəl]",
    "root": "tradition(传统风俗) + -al(...的)",
    "meaning": "传统的惯例的",
    "example": "It is traditional."
  },
  {
    "word": "special",
    "phonetic": "['speʃəl]",
    "root": "special (特别的特殊的)",
    "meaning": "特别的特殊的",
    "example": "This is very special."
  },
  {
    "word": "owner",
    "phonetic": "['əunə]",
    "root": "own(自己的) + -er(人/物/工具)",
    "meaning": "拥有者所有者",
    "example": "I like the owner."
  },
  {
    "word": "barn",
    "phonetic": "[bɑ:n]",
    "root": "barn (谷仓堆物房马房牛舍)",
    "meaning": "谷仓堆物房马房牛舍",
    "example": "I like the barn."
  },
  {
    "word": "shepherd",
    "phonetic": "['ʃepəd]",
    "root": "shepherd (牧羊人)",
    "meaning": "牧羊人",
    "example": "I like the shepherd."
  },
  {
    "word": "brush",
    "phonetic": "[brʌʃ]",
    "root": "brush (刷子毛笔画笔)",
    "meaning": "刷子毛笔画笔",
    "example": "You can brush it."
  },
  {
    "word": "bamboo",
    "phonetic": "[bæm'bu:]",
    "root": "bamboo (竹子)",
    "meaning": "竹子",
    "example": "Look at the bamboo."
  },
  {
    "word": "pan",
    "phonetic": "[pæn]",
    "root": "pan (平底锅)",
    "meaning": "平底锅",
    "example": "I can see the pan."
  },
  {
    "word": "metal",
    "phonetic": "['metl]",
    "root": "metal (金属)",
    "meaning": "金属",
    "example": "I like the metal."
  },
  {
    "word": "stamp",
    "phonetic": "[stæmp]",
    "root": "词根 sta(站)",
    "meaning": "邮票",
    "example": "I like the stamp."
  },
  {
    "word": "wool",
    "phonetic": "[wul]",
    "root": "wool (羊毛绒线)",
    "meaning": "羊毛绒线",
    "example": "I can see the wool."
  },
  {
    "word": "wood",
    "phonetic": "[wud]",
    "root": "wood (木头木材)",
    "meaning": "木头木材",
    "example": "I can see the wood."
  },
  {
    "word": "lock",
    "phonetic": "[lɔk]",
    "root": "lock (& v 锁上锁)",
    "meaning": "& v 锁上锁",
    "example": "I like the lock."
  },
  {
    "word": "widely",
    "phonetic": "['waidli]",
    "root": "wide(宽的) + -ly(副词（...地）)",
    "meaning": "广泛地广阔地",
    "example": "He did it widely."
  },
  {
    "word": "britain",
    "phonetic": "['britən]",
    "root": "britain (英国不列颠)",
    "meaning": "英国不列颠",
    "example": "I like the britain."
  },
  {
    "word": "germany",
    "phonetic": "['dʒə:məni]",
    "root": "germany (德国)",
    "meaning": "德国",
    "example": "I like the germany."
  },
  {
    "word": "frenchman",
    "phonetic": "['frentʃmən]",
    "root": "frenchman (法国人)",
    "meaning": "法国人",
    "example": "Look at the frenchman."
  },
  {
    "word": "traveller",
    "phonetic": "['trævlə]",
    "root": "traveller (旅行者)",
    "meaning": "旅行者",
    "example": "I like the traveller."
  },
  {
    "word": "cotton",
    "phonetic": "['kɔtn]",
    "root": "cotton (棉花)",
    "meaning": "棉花",
    "example": "I like the cotton."
  },
  {
    "word": "silk",
    "phonetic": "[silk]",
    "root": "silk (（蚕）丝)",
    "meaning": "（蚕）丝",
    "example": "I can see the silk."
  },
  {
    "word": "camera",
    "phonetic": "['kæmərə]",
    "root": "camera (照相机)",
    "meaning": "照相机",
    "example": "I can see the camera."
  },
  {
    "word": "digital",
    "phonetic": "['didʒitəl]",
    "root": "digital (数字似的)",
    "meaning": "数字似的",
    "example": "It is very digital."
  },
  {
    "word": "ordinary",
    "phonetic": "['ɔ:dnri]",
    "root": "词根 ord(顺序)",
    "meaning": "普通的通常的",
    "example": "It looks ordinary."
  },
  {
    "word": "aeroplane",
    "phonetic": "['ɛərəplein]",
    "root": "aeroplane (飞机)",
    "meaning": "飞机",
    "example": "I like the aeroplane."
  },
  {
    "word": "satellite",
    "phonetic": "['sætəlait]",
    "root": "词根 sat(足够)",
    "meaning": "卫星",
    "example": "I like the satellite."
  },
  {
    "word": "rocket",
    "phonetic": "['rɔkit]",
    "root": "rocket (火箭)",
    "meaning": "火箭",
    "example": "Look at the rocket."
  },
  {
    "word": "dinosaur",
    "phonetic": "['dainəsɔ:]",
    "root": "dinosaur (恐龙)",
    "meaning": "恐龙",
    "example": "I can see the dinosaur."
  },
  {
    "word": "display",
    "phonetic": "[di'splei]",
    "root": "dis-(不/分离) + play(玩)",
    "meaning": "陈列",
    "example": "You can display it."
  },
  {
    "word": "natural",
    "phonetic": "['nætʃərəl]",
    "root": "natural (自然界的天然的)",
    "meaning": "自然界的天然的",
    "example": "This is very natural."
  },
  {
    "word": "guide",
    "phonetic": "[gaid]",
    "root": "guide (& v 向导导游者指导引)",
    "meaning": "& v 向导导游者指导引导",
    "example": "Look at the guide."
  },
  {
    "word": "underground",
    "phonetic": "['ʌndəgraund]",
    "root": "under-(在下/不足) + ground(地面 土地)",
    "meaning": "地下的",
    "example": "It is underground."
  },
  {
    "word": "fossil",
    "phonetic": "['fɔsl]",
    "root": "fossil (化石)",
    "meaning": "化石",
    "example": "Look at the fossil."
  },
  {
    "word": "desert",
    "phonetic": "['dezət]",
    "root": "desert (沙漠)",
    "meaning": "沙漠",
    "example": "I can see the desert."
  },
  {
    "word": "disappear",
    "phonetic": "[,disə'piə]",
    "root": "dis-(不/分离) + appear(出现露面)",
    "meaning": "消失",
    "example": "The sun disappeared behind clouds."
  },
  {
    "word": "disappearance",
    "phonetic": "[,disə'piərəns]",
    "root": "dis-(不/分离) + appearance(出现露面容貌)",
    "meaning": "消失",
    "example": "This is the disappearance."
  },
  {
    "word": "discover",
    "phonetic": "[dis'kʌvə]",
    "root": "dis-(不/分离) + cover(覆盖)",
    "meaning": "发现发觉",
    "example": "We discover it."
  },
  {
    "word": "feather",
    "phonetic": "['feðə]",
    "root": "feather (羽毛)",
    "meaning": "羽毛",
    "example": "I like the feather."
  },
  {
    "word": "found",
    "phonetic": "[faund]",
    "root": "found (成立建立)",
    "meaning": "成立建立",
    "example": "You can found it."
  },
  {
    "word": "entrance",
    "phonetic": "['entrəns]",
    "root": "entrance (入口进口入场)",
    "meaning": "入口进口入场",
    "example": "This is the entrance."
  },
  {
    "word": "exit",
    "phonetic": "['eksit]",
    "root": "exit (出口)",
    "meaning": "出口",
    "example": "This is the exit."
  },
  {
    "word": "fragile",
    "phonetic": "['frædʒil]",
    "root": "词根 frag(破碎)",
    "meaning": "易碎的",
    "example": "It is very fragile."
  },
  {
    "word": "parking",
    "phonetic": "['pɑ:kiŋ]",
    "root": "parking (停车（处）)",
    "meaning": "停车（处）",
    "example": "Look at the parking."
  },
  {
    "word": "danger",
    "phonetic": "['deindʒə]",
    "root": "danger (危险)",
    "meaning": "危险",
    "example": "I like the danger."
  },
  {
    "word": "pause",
    "phonetic": "[pɔ:z]",
    "root": "pause (& n 中止暂停)",
    "meaning": "& n 中止暂停",
    "example": "This is the pause."
  },
  {
    "word": "teapot",
    "phonetic": "['ti:pɔt]",
    "root": "tea(茶) + pot(壶)",
    "meaning": "茶壶",
    "example": "I can see the teapot."
  },
  {
    "word": "bowl",
    "phonetic": "[bəul]",
    "root": "bowl (碗)",
    "meaning": "碗",
    "example": "This is the bowl."
  },
  {
    "word": "serve",
    "phonetic": "[sə:v]",
    "root": "serve (上（酒菜等）开（饭）服务)",
    "meaning": "上（酒菜等）开（饭）服务",
    "example": "Please serve it."
  },
  {
    "word": "fill",
    "phonetic": "[fil]",
    "root": "fill (装满填充)",
    "meaning": "装满填充",
    "example": "Please fill it."
  },
  {
    "word": "object",
    "phonetic": "['ɔbdʒikt]",
    "root": "object (物体)",
    "meaning": "物体",
    "example": "I like the object."
  },
  {
    "word": "dig",
    "phonetic": "[dig]",
    "root": "dig (挖掘)",
    "meaning": "挖掘",
    "example": "You can dig it."
  },
  {
    "word": "drought",
    "phonetic": "[draut]",
    "root": "drought (旱灾干旱)",
    "meaning": "旱灾干旱",
    "example": "I like the drought."
  },
  {
    "word": "soil",
    "phonetic": "[sɔil]",
    "root": "soil (土壤土地)",
    "meaning": "土壤土地",
    "example": "I like the soil."
  },
  {
    "word": "directly",
    "phonetic": "[di'rektli]",
    "root": "direct(/ vt. 直接的直达的) + -ly(副词（...地）)",
    "meaning": "直接地",
    "example": "They worked directly."
  },
  {
    "word": "leaf",
    "phonetic": "[li:f]",
    "root": "leaf (叶子树木草的叶子)",
    "meaning": "叶子树木草的叶子",
    "example": "This is the leaf."
  },
  {
    "word": "flood",
    "phonetic": "[flʌd]",
    "root": "flood (& v 洪水水灾淹没泛滥)",
    "meaning": "& v 洪水水灾淹没泛滥",
    "example": "This is the flood."
  },
  {
    "word": "prevent",
    "phonetic": "[pri'vent]",
    "root": "pre-(前) + vent(来)",
    "meaning": "防止阻止",
    "example": "I prevent it."
  },
  {
    "word": "northern",
    "phonetic": "['nɔ:ðən]",
    "root": "northern (北部的北方的)",
    "meaning": "北部的北方的",
    "example": "It is very northern."
  },
  {
    "word": "wide",
    "phonetic": "[waid]",
    "root": "wide (宽的)",
    "meaning": "宽的",
    "example": "It is wide."
  },
  {
    "word": "sand",
    "phonetic": "[sænd]",
    "root": "sand (沙沙子)",
    "meaning": "沙沙子",
    "example": "Look at the sand."
  },
  {
    "word": "towards",
    "phonetic": "[tə'wɔ:dz]",
    "root": "towards (向朝)",
    "meaning": "向朝",
    "example": "She ran towards me."
  },
  {
    "word": "farmland",
    "phonetic": "['fɑ:mlænd]",
    "root": "farm(农场) + land(土地)",
    "meaning": "农田",
    "example": "I can see the farmland."
  },
  {
    "word": "point",
    "phonetic": "[pɔint]",
    "root": "point (指指向…)",
    "meaning": "指指向…",
    "example": "I point it."
  },
  {
    "word": "correct",
    "phonetic": "[kə'rekt]",
    "root": "correct (改正)",
    "meaning": "改正",
    "example": "It looks correct."
  },
  {
    "word": "grand",
    "phonetic": "[grænd]",
    "root": "grand (豪华的庄重的雄伟的)",
    "meaning": "豪华的庄重的雄伟的",
    "example": "It is very grand."
  },
  {
    "word": "hall",
    "phonetic": "[hɔ:l]",
    "root": "hall (大厅会堂会馆)",
    "meaning": "大厅会堂会馆",
    "example": "I can see the hall."
  },
  {
    "word": "notice",
    "phonetic": "['nəutis]",
    "root": "notice (通告布告)",
    "meaning": "通告布告",
    "example": "Look at the notice."
  },
  {
    "word": "audience",
    "phonetic": "['ɔ:diəns]",
    "root": "词根 aud(听)",
    "meaning": "听众",
    "example": "Look at the audience."
  },
  {
    "word": "slipper",
    "phonetic": "['slipə]",
    "root": "slipper ((常用复数)拖鞋 便鞋)",
    "meaning": "(常用复数)拖鞋,便鞋",
    "example": "I can see the slipper."
  },
  {
    "word": "height",
    "phonetic": "[hait]",
    "root": "height (高度)",
    "meaning": "高度",
    "example": "I like the height."
  },
  {
    "word": "beeper",
    "phonetic": "['bi:pə]",
    "root": "beeper (袖珍无线电传呼机 电话呼)",
    "meaning": "袖珍无线电传呼机,电话呼叫机",
    "example": "I like the beeper."
  },
  {
    "word": "someday",
    "phonetic": "['sʌmdei]",
    "root": "someday (（今后）有一天)",
    "meaning": "（今后）有一天",
    "example": "He did it someday."
  },
  {
    "word": "printer",
    "phonetic": "['printə]",
    "root": "print(印刷印制) + -er(人/物/工具)",
    "meaning": "打印机",
    "example": "This is the printer."
  },
  {
    "word": "document",
    "phonetic": "['dɔkjumənt]",
    "root": "document (公文文件)",
    "meaning": "公文文件",
    "example": "I like the document."
  },
  {
    "word": "connect",
    "phonetic": "[kə'nekt]",
    "root": "connect (连接相连联系)",
    "meaning": "连接相连联系",
    "example": "You can connect it."
  },
  {
    "word": "modem",
    "phonetic": "['məudem]",
    "root": "modem (调制解调器)",
    "meaning": "调制解调器",
    "example": "This is the modem."
  },
  {
    "word": "provide",
    "phonetic": "[prə'vaid]",
    "root": "pro-(向前) + vid(看)",
    "meaning": "提供",
    "example": "We provide it."
  },
  {
    "word": "monitor",
    "phonetic": "['mɔnitə]",
    "root": "monitor (显示器)",
    "meaning": "显示器",
    "example": "This is the monitor."
  },
  {
    "word": "universe",
    "phonetic": "['ju:nivə:s]",
    "root": "uni-(一/单) + verse(诗 韵文 诗行)",
    "meaning": "宇宙",
    "example": "I can see the universe."
  },
  {
    "word": "man-made",
    "phonetic": "['mænmeid]",
    "root": "man + made",
    "meaning": "人造的人工的",
    "example": "It is very man-made."
  },
  {
    "word": "space",
    "phonetic": "[speis]",
    "root": "space (空间太空)",
    "meaning": "空间太空",
    "example": "This is the space."
  },
  {
    "word": "spaceship",
    "phonetic": "['speisʃip]",
    "root": "space(空间太空) + -ship(身份/关系/状态)",
    "meaning": "宇宙飞船",
    "example": "This is the spaceship."
  },
  {
    "word": "send",
    "phonetic": "[send]",
    "root": "send (送寄派（遣）)",
    "meaning": "送寄派（遣）",
    "example": "I send an email."
  },
  {
    "word": "receive",
    "phonetic": "[ri'si:v]",
    "root": "receive (接受收到得到)",
    "meaning": "接受收到得到",
    "example": "Please receive it."
  },
  {
    "word": "shut",
    "phonetic": "[ʃʌt]",
    "root": "shut (关（门等）)",
    "meaning": "关（门等）",
    "example": "Look at the shut."
  },
  {
    "word": "woolen",
    "phonetic": "['wulin]",
    "root": "wool(羊毛绒线) + -en(使成为/...的)",
    "meaning": "羊毛的毛织的",
    "example": "It looks woolen."
  },
  {
    "word": "impossible",
    "phonetic": "[im'pɔsəbl]",
    "root": "im-(不) + possible(可能的)",
    "meaning": "不可能的",
    "example": "This is very impossible."
  },
  {
    "word": "mind",
    "phonetic": "[maind]",
    "root": "mind (& v 思想想法关心介意)",
    "meaning": "& v 思想想法关心介意",
    "example": "This is the mind."
  },
  {
    "word": "worm",
    "phonetic": "['put ɔf]",
    "root": "worm (虫蠕虫)",
    "meaning": "虫蠕虫",
    "example": "I like the worm."
  },
  {
    "word": "activity",
    "phonetic": "[æk'tiviti]",
    "root": "activity (活动)",
    "meaning": "活动",
    "example": "I like the activity."
  },
  {
    "word": "increase",
    "phonetic": "[in'kri:s]",
    "root": "increase (增加增长)",
    "meaning": "增加增长",
    "example": "You can increase it."
  },
  {
    "word": "multiply",
    "phonetic": "['mʌltiplai]",
    "root": "multiply (（将…）乘…)",
    "meaning": "（将…）乘…",
    "example": "I multiply it."
  },
  {
    "word": "challenge",
    "phonetic": "['tʃælindʒ]",
    "root": "challenge (挑战)",
    "meaning": "挑战",
    "example": "I like the challenge."
  },
  {
    "word": "beginning",
    "phonetic": "[bi'giniŋ]",
    "root": "beginning (开始开端)",
    "meaning": "开始开端",
    "example": "I can see the beginning."
  },
  {
    "word": "square",
    "phonetic": "[skwɛə]",
    "root": "square (平方（方形的）广场)",
    "meaning": "平方（方形的）广场",
    "example": "I can see the square."
  },
  {
    "word": "hardly",
    "phonetic": "['hɑ:dli]",
    "root": "hard(困难的) + -ly(副词（...地）)",
    "meaning": "几乎不",
    "example": "He did it hardly."
  },
  {
    "word": "prefer",
    "phonetic": "[pri'fə:]",
    "root": "prefer (宁愿（选择）更喜欢)",
    "meaning": "宁愿（选择）更喜欢",
    "example": "I prefer it."
  },
  {
    "word": "used",
    "phonetic": "[ju:st]",
    "root": "used (用过的半旧的)",
    "meaning": "用过的半旧的",
    "example": "This is very used."
  },
  {
    "word": "beg",
    "phonetic": "[beg]",
    "root": "beg (恳求乞求)",
    "meaning": "恳求乞求",
    "example": "I beg it."
  },
  {
    "word": "secondhand",
    "phonetic": "['sekənd'hænd]",
    "root": "second(第二) + hand(手)",
    "meaning": "二手的用过的",
    "example": "It is secondhand."
  },
  {
    "word": "diagram",
    "phonetic": "['daiəgræm]",
    "root": "diagram (图表)",
    "meaning": "图表",
    "example": "I like the diagram."
  },
  {
    "word": "discussion",
    "phonetic": "[di'skʌʃən]",
    "root": "discussion (讨论)",
    "meaning": "讨论",
    "example": "Look at the discussion."
  },
  {
    "word": "chart",
    "phonetic": "[tʃɑ:t]",
    "root": "chart (图表)",
    "meaning": "图表",
    "example": "This is the chart."
  },
  {
    "word": "download",
    "phonetic": "['daunləud]",
    "root": "down(向下) + load(装载)",
    "meaning": "下载",
    "example": "Look at the download."
  },
  {
    "word": "path",
    "phonetic": "[pɑ:θ]",
    "root": "path (路线去路)",
    "meaning": "路线去路",
    "example": "I can see the path."
  },
  {
    "word": "brazil",
    "phonetic": "[brə'zil]",
    "root": "brazil (巴西)",
    "meaning": "巴西",
    "example": "Look at the brazil."
  },
  {
    "word": "excited",
    "phonetic": "[ik'saitid]",
    "root": "excited (兴奋的激动的)",
    "meaning": "兴奋的激动的",
    "example": "It looks excited."
  },
  {
    "word": "leather",
    "phonetic": "['leðə]",
    "root": "leather (皮革)",
    "meaning": "皮革",
    "example": "I can see the leather."
  },
  {
    "word": "yen",
    "phonetic": "[jen]",
    "root": "yen (元日元)",
    "meaning": "元日元",
    "example": "This is the yen."
  },
  {
    "word": "online",
    "phonetic": "[,ɔn'lain]",
    "root": "online (& adv 在线上网)",
    "meaning": "& adv 在线上网",
    "example": "It is online."
  },
  {
    "word": "ad",
    "phonetic": "[æd]",
    "root": "ad (广告)",
    "meaning": "广告",
    "example": "He ran ad."
  },
  {
    "word": "canon",
    "phonetic": "['kænən]",
    "root": "canon (佳能（照相机牌名）)",
    "meaning": "佳能（照相机牌名）",
    "example": "I like the canon."
  },
  {
    "word": "shape",
    "phonetic": "[ʃeip]",
    "root": "shape (形状外形)",
    "meaning": "形状外形",
    "example": "I can see the shape."
  },
  {
    "word": "decision",
    "phonetic": "[di'siʒən]",
    "root": "decision (决定)",
    "meaning": "决定",
    "example": "Look at the decision."
  },
  {
    "word": "form",
    "phonetic": "[fɔ:m]",
    "root": "form (表格)",
    "meaning": "表格",
    "example": "Look at the form."
  },
  {
    "word": "credit",
    "phonetic": "['kredit]",
    "root": "词根 cred(相信)",
    "meaning": "信用",
    "example": "I can see the credit."
  },
  {
    "word": "successfully",
    "phonetic": "[sək'sesfəli]",
    "root": "successful(成功的 有成就的) + -ly(副词（...地）)",
    "meaning": "圆满地,顺利地,成功地",
    "example": "He ran successfully."
  },
  {
    "word": "interest",
    "phonetic": "['intərist]",
    "root": "interest (兴趣)",
    "meaning": "兴趣",
    "example": "This is the interest."
  },
  {
    "word": "forever",
    "phonetic": "[fə'revə]",
    "root": "forever (永远总是)",
    "meaning": "永远总是",
    "example": "He ran forever."
  },
  {
    "word": "suit",
    "phonetic": "[su:t]",
    "root": "suit (一套衣服)",
    "meaning": "一套衣服",
    "example": "We suit it."
  },
  {
    "word": "opera",
    "phonetic": "['ɔpərə]",
    "root": "opera (歌剧)",
    "meaning": "歌剧",
    "example": "I like the opera."
  },
  {
    "word": "huge",
    "phonetic": "[hju:dʒ]",
    "root": "huge (巨大的)",
    "meaning": "巨大的",
    "example": "It is huge."
  },
  {
    "word": "rewarding",
    "phonetic": "[ri'wɔ:diŋ]",
    "root": "rewarding (值得作的)",
    "meaning": "值得作的",
    "example": "It is rewarding."
  },
  {
    "word": "grateful",
    "phonetic": "['greitfəl]",
    "root": "词根 grat(感激)",
    "meaning": "感激的感谢的",
    "example": "It looks grateful."
  },
  {
    "word": "wag",
    "phonetic": "[wæg]",
    "root": "wag (摆动摇动（尾巴等）)",
    "meaning": "摆动摇动（尾巴等）",
    "example": "We wag it."
  },
  {
    "word": "tail",
    "phonetic": "[teil]",
    "root": "tail (尾巴尾部)",
    "meaning": "尾巴尾部",
    "example": "Look at the tail."
  },
  {
    "word": "lonely",
    "phonetic": "['ləunli]",
    "root": "lonely (孤独的寂寞的)",
    "meaning": "孤独的寂寞的",
    "example": "It is lonely."
  },
  {
    "word": "success",
    "phonetic": "[sək'ses]",
    "root": "success (成就成功)",
    "meaning": "成就成功",
    "example": "I like the success."
  },
  {
    "word": "scotland",
    "phonetic": "['skɔtlənd]",
    "root": "scotland (苏格兰)",
    "meaning": "苏格兰",
    "example": "Look at the scotland."
  },
  {
    "word": "vet",
    "phonetic": "[vet]",
    "root": "vet (（口语）兽医)",
    "meaning": "（口语）兽医",
    "example": "I can see the vet."
  },
  {
    "word": "mostly",
    "phonetic": "['məustli]",
    "root": "most(大部分 大多数) + -ly(副词（...地）)",
    "meaning": "主要地大部分",
    "example": "He did it mostly."
  },
  {
    "word": "heal",
    "phonetic": "[hi:l]",
    "root": "heal (使（伤病）痊愈)",
    "meaning": "使（伤病）痊愈",
    "example": "I heal it."
  },
  {
    "word": "pig",
    "phonetic": "[pig]",
    "root": "pig (猪)",
    "meaning": "猪",
    "example": "The pig is fat."
  },
  {
    "word": "education",
    "phonetic": "[,edjukeiʃn]",
    "root": "education (教育培养)",
    "meaning": "教育培养",
    "example": "Look at the education."
  },
  {
    "word": "countryside",
    "phonetic": "['kʌntri'said]",
    "root": "countryside (乡下农村)",
    "meaning": "乡下农村",
    "example": "I can see the countryside."
  },
  {
    "word": "treat",
    "phonetic": "[tri:t]",
    "root": "treat (治疗对待)",
    "meaning": "治疗对待",
    "example": "You can treat it."
  },
  {
    "word": "regard",
    "phonetic": "[ri'gɑ:d]",
    "root": "词根 reg(统治/规则)",
    "meaning": "看待当作",
    "example": "Please regard it."
  },
  {
    "word": "exactly",
    "phonetic": "[ig'zæktli]",
    "root": "exact(精确的确切的) + -ly(副词（...地）)",
    "meaning": "准确地严格地",
    "example": "He did it exactly."
  },
  {
    "word": "experience",
    "phonetic": "[iks'piəriəns]",
    "root": "experience (经验体验)",
    "meaning": "经验体验",
    "example": "This is the experience."
  },
  {
    "word": "injection",
    "phonetic": "[in'dʒekʃən]",
    "root": "injection (注射打针)",
    "meaning": "注射打针",
    "example": "I like the injection."
  },
  {
    "word": "painful",
    "phonetic": "['peinfəl]",
    "root": "pain(疼痛 疼) + -ful(充满...的)",
    "meaning": "疼痛的痛苦的",
    "example": "It is painful."
  },
  {
    "word": "earthquake",
    "phonetic": "['ə:θkweik]",
    "root": "earth(地) + quake(震动)",
    "meaning": "地震",
    "example": "I can see the earthquake."
  },
  {
    "word": "as if",
    "phonetic": "[əz 'if]",
    "root": "as(按照 如同) + if(假如 如果)",
    "meaning": "好像,似乎",
    "example": "I like tea as if coffee."
  },
  {
    "word": "grab",
    "phonetic": "[græb]",
    "root": "grab (抓取…夺取)",
    "meaning": "抓取…夺取",
    "example": "I grab it."
  },
  {
    "word": "crash",
    "phonetic": "[kræʃ]",
    "root": "crash (坠落冲撞)",
    "meaning": "坠落冲撞",
    "example": "Please crash it."
  },
  {
    "word": "mobile",
    "phonetic": "['məubil]",
    "root": "词根 mob(移动)",
    "meaning": "可移动的",
    "example": "It looks mobile."
  },
  {
    "word": "beat",
    "phonetic": "[bi:t]",
    "root": "beat (打败敲打)",
    "meaning": "打败敲打",
    "example": "You can beat it."
  },
  {
    "word": "goal",
    "phonetic": "[gəul]",
    "root": "goal (（足球）球门得分)",
    "meaning": "（足球）球门得分",
    "example": "I like the goal."
  },
  {
    "word": "realize",
    "phonetic": "['riəlaiz]",
    "root": "real(真正的真实的) + -ize(使...化)",
    "meaning": "察觉领悟了解",
    "example": "You can realize it."
  },
  {
    "word": "training",
    "phonetic": "['treiniŋ]",
    "root": "training (训练培养)",
    "meaning": "训练培养",
    "example": "This is the training."
  },
  {
    "word": "captain",
    "phonetic": "['kæptin]",
    "root": "词根 cap(拿/取)",
    "meaning": "（足球队等）队长",
    "example": "Look at the captain."
  },
  {
    "word": "deserve",
    "phonetic": "[di'zə:v]",
    "root": "deserve (应得值得…)",
    "meaning": "应得值得…",
    "example": "You can deserve it."
  },
  {
    "word": "confident",
    "phonetic": "['kɔnfidənt]",
    "root": "confident (有自信的确信的)",
    "meaning": "有自信的确信的",
    "example": "It is very confident."
  },
  {
    "word": "striker",
    "phonetic": "['straikə]",
    "root": "striker (（足球）前锋)",
    "meaning": "（足球）前锋",
    "example": "Look at the striker."
  },
  {
    "word": "midfield",
    "phonetic": "['midfi:ld]",
    "root": "mid-(中) + field(地 田地)",
    "meaning": "中场",
    "example": "This is the midfield."
  },
  {
    "word": "excellent",
    "phonetic": "['eksələnt]",
    "root": "excellent (极好的优秀的)",
    "meaning": "极好的优秀的",
    "example": "It looks excellent."
  },
  {
    "word": "nervous",
    "phonetic": "['nə:vəs]",
    "root": "nervous (紧张不安的)",
    "meaning": "紧张不安的",
    "example": "It looks nervous."
  },
  {
    "word": "lazy",
    "phonetic": "['leizi]",
    "root": "lazy (懒惰的)",
    "meaning": "懒惰的",
    "example": "It is very lazy."
  },
  {
    "word": "final",
    "phonetic": "['fainl]",
    "root": "词根 fin(结束/界限)",
    "meaning": "最后的",
    "example": "It looks final."
  },
  {
    "word": "amazing",
    "phonetic": "[ə'meiziŋ]",
    "root": "amazing (令人惊奇的)",
    "meaning": "令人惊奇的",
    "example": "This is very amazing."
  },
  {
    "word": "performance",
    "phonetic": "[pə'fɔ:məns]",
    "root": "perform(表演履行行动) + -ance(名词（性质/状态）)",
    "meaning": "演出成果成绩",
    "example": "Look at the performance."
  },
  {
    "word": "teamwork",
    "phonetic": "['ti:mwə:k]",
    "root": "team(团队) + work(工作)",
    "meaning": "合作协同工作",
    "example": "This is the teamwork."
  },
  {
    "word": "baseball",
    "phonetic": "['beis,bɔ:l]",
    "root": "base(垒) + ball(球)",
    "meaning": "棒球",
    "example": "Look at the baseball."
  },
  {
    "word": "boring",
    "phonetic": "['bɔ:riŋ]",
    "root": "boring (令人厌烦的)",
    "meaning": "令人厌烦的",
    "example": "This is very boring."
  },
  {
    "word": "rule",
    "phonetic": "[ru:l]",
    "root": "rule (规则规定)",
    "meaning": "规则规定",
    "example": "Look at the rule."
  },
  {
    "word": "against",
    "phonetic": "[ə'genst]",
    "root": "against (与…对抗对着)",
    "meaning": "与…对抗对着",
    "example": "They leaned against the wall."
  },
  {
    "word": "expect",
    "phonetic": "[iks'pekt]",
    "root": "expect (期望预期)",
    "meaning": "期望预期",
    "example": "We expect it."
  },
  {
    "word": "rough",
    "phonetic": "[rʌf]",
    "root": "rough (粗鲁的激烈的)",
    "meaning": "粗鲁的激烈的",
    "example": "This is very rough."
  },
  {
    "word": "necklace",
    "phonetic": "['neklis]",
    "root": "necklace (项链)",
    "meaning": "项链",
    "example": "This is the necklace."
  },
  {
    "word": "detective",
    "phonetic": "[di'tektiv]",
    "root": "detect(察觉 发觉 侦察) + -ive(有...性质的)",
    "meaning": "侦探",
    "example": "I can see the detective."
  },
  {
    "word": "inspector",
    "phonetic": "[in'spektə]",
    "root": "inspect(检查检验审视) + -or(人/物)",
    "meaning": "警官监督员",
    "example": "I like the inspector."
  },
  {
    "word": "thief",
    "phonetic": "[θi:f]",
    "root": "thief (贼)",
    "meaning": "贼",
    "example": "This is the thief."
  },
  {
    "word": "robber",
    "phonetic": "['rɔbə]",
    "root": "robber (强盗盗贼)",
    "meaning": "强盗盗贼",
    "example": "This is the robber."
  },
  {
    "word": "escape",
    "phonetic": "[i'skeip]",
    "root": "escape (& v 逃亡逃走逃避)",
    "meaning": "& v 逃亡逃走逃避",
    "example": "I can see the escape."
  },
  {
    "word": "victim",
    "phonetic": "['viktim]",
    "root": "词根 vict(征服)",
    "meaning": "受害者受骗者",
    "example": "Look at the victim."
  },
  {
    "word": "conversation",
    "phonetic": "[,kɔnvə'seiʃən]",
    "root": "conversation (会话谈话)",
    "meaning": "会话谈话",
    "example": "I like the conversation."
  },
  {
    "word": "robbery",
    "phonetic": "['rɔbəri]",
    "root": "robbery (抢劫案抢劫)",
    "meaning": "抢劫案抢劫",
    "example": "I like the robbery."
  },
  {
    "word": "description",
    "phonetic": "[di'skripʃən]",
    "root": "description (描述描写)",
    "meaning": "描述描写",
    "example": "Look at the description."
  },
  {
    "word": "steep",
    "phonetic": "[sti:p]",
    "root": "steep (陡峭的险峻的)",
    "meaning": "陡峭的险峻的",
    "example": "It is steep."
  },
  {
    "word": "british",
    "phonetic": "['britiʃ]",
    "root": "british (英国人的)",
    "meaning": "英国人的",
    "example": "It is british."
  },
  {
    "word": "misty",
    "phonetic": "['misti]",
    "root": "misty (有雾的雾大的)",
    "meaning": "有雾的雾大的",
    "example": "It is very misty."
  },
  {
    "word": "mist",
    "phonetic": "[mist]",
    "root": "mist (雾)",
    "meaning": "雾",
    "example": "I can see the mist."
  },
  {
    "word": "club",
    "phonetic": "[klʌb]",
    "root": "club (俱乐部社团)",
    "meaning": "俱乐部社团",
    "example": "This is the club."
  },
  {
    "word": "expert",
    "phonetic": "[ek'spə:t]",
    "root": "expert (专家内行)",
    "meaning": "专家内行",
    "example": "This is the expert."
  },
  {
    "word": "trap",
    "phonetic": "[træp]",
    "root": "trap (使…陷入困境设陷阱捕捉)",
    "meaning": "使…陷入困境设陷阱捕捉",
    "example": "I can see the trap."
  },
  {
    "word": "tent",
    "phonetic": "[tent]",
    "root": "tent (帐篷)",
    "meaning": "帐篷",
    "example": "I like the tent."
  },
  {
    "word": "alive",
    "phonetic": "[ə'laiv]",
    "root": "alive (活着的)",
    "meaning": "活着的",
    "example": "The fish is still alive."
  },
  {
    "word": "anytime",
    "phonetic": "['enitaim]",
    "root": "any(任何) + time(时间)",
    "meaning": "在任何时候",
    "example": "She spoke anytime."
  },
  {
    "word": "progress",
    "phonetic": "['prəuɡres]",
    "root": "progress (进步提高前进)",
    "meaning": "进步提高前进",
    "example": "I can see the progress."
  },
  {
    "word": "self-respect",
    "phonetic": "['selfri'spekt]",
    "root": "self + respect",
    "meaning": "自尊自重",
    "example": "I can see the self-respect."
  },
  {
    "word": "essential",
    "phonetic": "[i'senʃəl]",
    "root": "essential (本质的主要的必需的)",
    "meaning": "本质的主要的必需的",
    "example": "It looks essential."
  }
];
