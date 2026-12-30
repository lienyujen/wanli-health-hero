// 萬里國小「防疫小尖兵」題庫設定檔
// 老師們可以直接修改這裡的題目、選項與解析，Push 到 GitHub 後即可更新！
//
// 題型說明：
//   type: 'tf' -> O/X 是非題（options 固定為 ['⭕ 正確', '❌ 錯誤']，answer: 0=正確, 1=錯誤）
//   type: 'mc' -> 單選題（options 為選項陣列，answer 為正確選項的索引，從 0 開始算）
//
// 資料來源：衛生福利部國民健康署、衛生福利部疾病管制署

export const GRADE_LABELS = {
  low: '低年級（1～2 年級）',
  mid: '中年級（3～4 年級）',
  high: '高年級（5～6 年級）',
};

export const AVATARS = [
  { id: 'soap', emoji: '🫧', name: '泡泡洗手俠', color: '#0ea5e9' },
  { id: 'mask', emoji: '🛡️', name: '口罩護衛隊', color: '#10b981' },
  { id: 'food', emoji: '🥗', name: '營養小隊長', color: '#f59e0b' },
  { id: 'mosquito', emoji: '🦟', name: '防蚊特攻隊', color: '#8b5cf6' },
];

export const QUIZ_BANK = {
  // ── 低年級（1～2 年級）：簡單生活好習慣 ─────────────────────
  low: [
    {
      id: 'low-1',
      type: 'tf',
      category: '洗手習慣',
      question: '吃點心和吃午餐之前，要先用肥皂把手洗乾淨嗎？',
      options: ['⭕ 對，要先洗手！', '❌ 不用洗沒關係'],
      answer: 0,
      explanation: '吃東西前一定要用肥皂洗手，才不會把病菌吃進肚子裡喔！',
    },
    {
      id: 'low-2',
      type: 'tf',
      category: '咳嗽禮節',
      question: '打噴嚏的時候，可以直接用手掌心摀住嘴巴嗎？',
      options: ['⭕ 可以', '❌ 不可以'],
      answer: 1,
      explanation: '用手掌摀嘴會把病菌留在手上，應該用衛生紙或「衣袖」遮住口鼻！',
    },
    {
      id: 'low-3',
      type: 'mc',
      category: '洗手步驟',
      question: '洗手的時候，「搓」泡泡至少要搓幾秒鐘？',
      options: ['3 秒', '10 秒', '20 秒（唱兩次生日快樂歌）'],
      answer: 2,
      explanation: '肥皂搓洗至少 20 秒，唱兩次生日快樂歌剛剛好！',
    },
    {
      id: 'low-4',
      type: 'tf',
      category: '生病休息',
      question: '發燒不舒服的時候，要在家裡好好休息看醫生，不要來學校？',
      options: ['⭕ 對，生病在家休息', '❌ 硬撐著來上課'],
      answer: 0,
      explanation: '生病不上課，在家休息才會快快好，也保護同學不被傳染！',
    },
    {
      id: 'low-5',
      type: 'mc',
      category: '均衡飲食',
      question: '國健署「我的餐盤」說，每餐的水果大約有多大？',
      options: ['跟一個「拳頭」一樣大', '跟一粒米一樣小', '跟書包一樣大'],
      answer: 0,
      explanation: '每餐水果拳頭大，每天吃水果身體更有保護力！',
    },
    {
      id: 'low-6',
      type: 'mc',
      category: '洗手時機',
      question: '下面哪一個時候「最需要」立刻去洗手？',
      options: ['剛上完廁所後', '剛睡午覺起來', '正在看繪本'],
      answer: 0,
      explanation: '上完廁所後、吃東西前、擤鼻涕後都要記得洗手喔！',
    },
    {
      id: 'low-7',
      type: 'tf',
      category: '均衡飲食',
      question: '每天早晚各喝一杯牛奶，可以讓骨頭和牙齒更強壯？',
      options: ['⭕ 對，早晚一杯奶', '❌ 不需要'],
      answer: 0,
      explanation: '我的餐盤第一句就是「每天早晚一杯奶」！',
    },
  ],

  // ── 中年級（3～4 年級）：腸病毒、流感、登革熱、餐盤 ─────────
  mid: [
    {
      id: 'mid-1',
      type: 'tf',
      category: '腸病毒防治',
      question: '預防腸病毒，只要噴酒精就夠了，不用用肥皂洗手？',
      options: ['⭕ 正確', '❌ 錯誤'],
      answer: 1,
      explanation: '酒精對腸病毒殺菌效果有限！預防腸病毒一定要用「肥皂或洗手乳」正確洗手。',
    },
    {
      id: 'mid-2',
      type: 'mc',
      category: '洗手步驟',
      question: '正確洗手五步驟「濕、搓、沖、捧、擦」中的「捧」是指什麼？',
      options: ['捧水把水龍頭沖乾淨', '捧著肥皂聞一聞', '捧水洗臉'],
      answer: 0,
      explanation: '「捧」水沖洗水龍頭（感應式不用），避免關水龍頭時又摸回細菌！',
    },
    {
      id: 'mid-3',
      type: 'tf',
      category: '登革熱防治',
      question: '看到花盆底盤有積水，把水倒掉後還要用刷子刷洗內壁？',
      options: ['⭕ 正確', '❌ 錯誤'],
      answer: 0,
      explanation: '蚊子的卵會黏在容器內壁上，要落實「巡、倒、清、刷」才能徹底防蚊！',
    },
    {
      id: 'mid-4',
      type: 'mc',
      category: '咳嗽禮節',
      question: '突然想打噴嚏，但身邊沒有衛生紙，應該怎麼做最正確？',
      options: ['直接用手掌摀住', '用衣袖（手肘內側）遮住口鼻', '憋住不呼吸'],
      answer: 1,
      explanation: '沒有衛生紙時用衣袖遮住口鼻，可以避免飛沫噴出也不會弄髒雙手！',
    },
    {
      id: 'mid-5',
      type: 'mc',
      category: '均衡飲食',
      question: '國健署「我的餐盤」建議，哪一類食物的份量要「比水果多一點」？',
      options: ['糖果餅乾', '青菜（蔬菜類）', '油炸食物'],
      answer: 1,
      explanation: '「菜比水果多一點」，而且深色蔬菜最好占三分之一以上喔！',
    },
    {
      id: 'mid-6',
      type: 'mc',
      category: '洗手時機',
      question: '下列哪一個「不是」疾管署宣導的「洗手五時機」之一？',
      options: ['吃東西前', '擤鼻涕後', '看病前後', '寫完功課後'],
      answer: 3,
      explanation: '標準洗手五時機是：吃東西前、上廁所後、擤鼻涕後、看病前後、跟小寶寶玩之前！',
    },
    {
      id: 'mid-7',
      type: 'tf',
      category: '健康生活',
      question: '每天累積足夠的運動與充足睡眠，可以幫助身體提升免疫力、比較不容易生病？',
      options: ['⭕ 正確', '❌ 錯誤'],
      answer: 0,
      explanation: '均衡飲食、規律運動和睡飽飽，是國健署推薦的最佳保護力配方！',
    },
  ],

  // ── 高年級（5～6 年級）：完整防疫知識與健康素養 ─────────────
  high: [
    {
      id: 'high-1',
      type: 'tf',
      category: '腸病毒防治',
      question: '腸病毒生命力很強，一般 75% 酒精對它的消毒效果有限，環境消毒建議使用稀釋漂白水？',
      options: ['⭕ 正確', '❌ 錯誤'],
      answer: 0,
      explanation: '沒錯！個人衛生用肥皂洗手，一般環境消毒則建議使用 500 ppm 稀釋漂白水擦拭。',
    },
    {
      id: 'high-2',
      type: 'mc',
      category: '均衡飲食',
      question: '國健署「我的餐盤」中，蛋白質（豆魚蛋肉）的建議選擇順序，哪一種排在第一？',
      options: ['紅肉', '蛋類', '豆類', '魚類'],
      answer: 2,
      explanation: '正確順序是「豆 ＞ 魚 ＞ 蛋 ＞ 肉」，植物性蛋白優先、健康又環保！',
    },
    {
      id: 'high-3',
      type: 'mc',
      category: '登革熱防治',
      question: '登革熱主要是透過哪一種病媒蚊叮咬傳播？',
      options: ['埃及斑蚊與白線斑蚊', '果蠅', '小黑蚊（台灣鋏蠓）', '家蠅'],
      answer: 0,
      explanation: '登革熱由埃及斑蚊與白線斑蚊傳播，清除積水孳生源（巡倒清刷）最有效！',
    },
    {
      id: 'high-4',
      type: 'mc',
      category: '洗手口訣',
      question: '洗手七字訣「內、外、夾、弓、大、立、腕」中，「大」是指清洗哪個部位？',
      options: ['大拇指與虎口', '大臂（上臂）', '大腿', '大致搓一下'],
      answer: 0,
      explanation: '「大」是搓揉大拇指與虎口，「弓」是指背，「立」是指尖，「腕」是手腕！',
    },
    {
      id: 'high-5',
      type: 'tf',
      category: '呼吸道禮節',
      question: '有發燒或咳嗽等症狀時，戴口罩、用紙巾或衣袖遮掩口鼻，並遵守「生病不上課」可以有效避免校園群聚感染？',
      options: ['⭕ 正確', '❌ 錯誤'],
      answer: 0,
      explanation: '落實呼吸道禮節與生病在家休息，是保護自己也保護全校同學的關鍵！',
    },
    {
      id: 'high-6',
      type: 'mc',
      category: '健康體位',
      question: '國健署「我的餐盤」建議，堅果種子類每天攝取量大約是多少？',
      options: ['一茶匙（每餐一茶匙，一天約一湯匙）', '一大碗', '完全不要吃', '想吃多少就吃多少'],
      answer: 0,
      explanation: '「堅果種子一茶匙」能補充好油脂，但要注意適量才不會熱量過高喔！',
    },
    {
      id: 'high-7',
      type: 'mc',
      category: '政府分工',
      question: '在台灣，專門負責推動「傳染病防治（如流感、腸病毒、登革熱監測）」的主管機關是？',
      options: ['衛生福利部疾病管制署（CDC）', '交通部氣象署', '內政部消防署', '經濟部標準檢驗局'],
      answer: 0,
      explanation: '衛福部「疾管署」主責傳染病防治，「國健署」則主責健康促進學校、營養與運動保健！',
    },
    {
      id: 'high-8',
      type: 'mc',
      category: '腸病毒警覺',
      question: '如果感染腸病毒後出現「嗜睡、活力不佳、持續嘔吐、手腳無力」，這代表什麼？',
      options: ['快好了，不用管', '可能是重症前兆，應儘速送大醫院', '只要多喝飲料就好'],
      answer: 1,
      explanation: '嗜睡、意識不清、肌躍型抽搐、持續嘔吐、呼吸急促都是腸病毒重症前兆，要馬上就醫！',
    },
  ],
};

// ── 關卡 2：抓抓壞病毒／打擊孳生源（點選小遊戲素材） ────────
export const VIRUS_TARGETS = {
  bad: [
    { emoji: '🦠', label: '壞病毒' },
    { emoji: '🦟', label: '病媒蚊' },
    { emoji: '💧', label: '積水盆' },
    { emoji: '🤧', label: '髒飛沫' },
  ],
  good: [
    { emoji: '🧼', label: '肥皂' },
    { emoji: '😷', label: '口罩' },
    { emoji: '🥦', label: '青菜' },
    { emoji: '🥛', label: '牛奶' },
    { emoji: '🍎', label: '水果' },
  ],
};

// ── 關卡 3：排序小遊戲題庫 ──────────────────────────────────
export const SORT_CHALLENGES = {
  low: [
    {
      id: 'sort-wash5-low',
      title: '排排看：洗手五步驟',
      hint: '按照順序點選正確步驟！',
      steps: ['濕（淋濕雙手）', '搓（肥皂搓20秒）', '沖（清水沖乾淨）', '捧（捧水沖龍頭）', '擦（擦乾雙手）'],
      explanation: '記住口訣：「濕、搓、沖、捧、擦」！',
    },
  ],
  mid: [
    {
      id: 'sort-mosquito-mid',
      title: '排排看：防蚊清除孳生源四步驟',
      hint: '預防登革熱，按照口訣順序排排看！',
      steps: ['巡（檢查積水）', '倒（倒掉積水）', '清（清除容器）', '刷（刷掉蚊卵）'],
      explanation: '記住口訣：「巡、倒、清、刷」，不讓病媒蚊住進校園！',
    },
    {
      id: 'sort-cough-mid',
      title: '排排看：正確打噴嚏咳嗽禮節',
      hint: '突然想打噴嚏，先做什麼再做什麼？',
      steps: ['用衛生紙或衣袖遮住口鼻', '將用過的衛生紙丟垃圾桶', '用肥皂徹底洗淨雙手', '有症狀主動戴上口罩'],
      explanation: '遮口鼻 → 丟垃圾桶 → 洗手 → 戴口罩，保護大家最安心！',
    },
  ],
  high: [
    {
      id: 'sort-wash7-high',
      title: '排排看：洗手七字訣順序',
      hint: '把搓手的七個動作照口訣排出來！',
      steps: ['內（手心）', '外（手背）', '夾（指縫）', '弓（指背）', '大（拇指虎口）', '立（指尖）', '腕（手腕）'],
      explanation: '「內、外、夾、弓、大、立、腕」，每個死角都洗得乾乾淨淨！',
    },
  ],
};

// 產生萬里國小班級清單（101～605）
export function getClassOptions() {
  const classes = [];
  for (let grade = 1; grade <= 6; grade++) {
    for (let room = 1; room <= 5; room++) {
      classes.push({
        value: `${grade}0${room}`,
        label: `${grade}年${room}班（${grade}0${room}）`,
        gradeGroup: grade <= 2 ? 'low' : grade <= 4 ? 'mid' : 'high',
      });
    }
  }
  return classes;
}
