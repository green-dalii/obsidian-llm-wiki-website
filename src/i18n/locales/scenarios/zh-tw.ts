import type { ScenariosTranslation } from './types';

export const zhTw: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: '日常生活',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: '你在一月存下的一篇健康文章，掃過一次，就再也沒打開過。睡眠結構、睡眠負債，還有哪些習慣是真的有用。',
      sourceNote: `# 為什麼我們需要睡眠：核心發現

睡眠是我們能為大腦和身體做的最有效的一件事。

## 睡眠結構
- NREM 第三階段（深層睡眠）：修復身體、維持免疫功能
- REM：處理情緒、創造力、鞏固記憶
- 一個週期大約 90 分鐘，每晚理想是 4–5 個週期

## 睡眠負債的代價
- 連續一週每晚只睡 6 小時：認知表現等於血液酒精濃度 0.05%
- 長期睡眠負債和阿茲海默症有關——膠淋巴系統的清除率下降 60%
- 健康年輕男性睡 5 小時 → 睪固酮下降 10–15%

## 實用的睡眠衛生
- 臥室最適溫度：18–19°C
- 睡前 90 分鐘不要看藍光——黑視素對 480nm 波長最敏感
- 咖啡因半衰期 6 小時：最後一杯在下午 2 點前
- 固定起床時間，比固定就寢時間更重要

## 還沒解答的問題
- 午睡能補回晚上的睡眠負債嗎？證據不一致
- 褪黑激素：0.3mg 和 3mg 一樣有效。多數補充品的劑量都太高`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: '膠淋巴系統', type: 'entity', lineIdx: 0 },
        { name: '睡眠結構', type: 'concept', lineIdx: 0 },
        { name: '睡眠負債', type: 'concept', lineIdx: 0 },
        { name: '咖啡因', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: '膠淋巴系統', path: 'wiki/entities/glymphatic-system.md', tags: ['神經科學', '大腦'], summary: '大腦的廢物清除系統，主要在深層睡眠時運作。長期睡眠不足會讓膠淋巴清除率下降多達 60%，把睡不好和阿茲海默症的風險連在一起。' },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['科學家', '作者'], summary: '神經科學家、睡眠研究者，《為什麼要睡覺？》的作者。他證明了深層睡眠在膠淋巴清除裡的關鍵角色，也說清楚睡眠負債累積起來的認知代價。' },
        { title: '睡眠結構', path: 'wiki/concepts/sleep-architecture.md', tags: ['神經科學', '睡眠'], summary: '睡眠週期的結構：NREM 第三階段負責修復身體與免疫功能，REM 負責處理情緒、鞏固記憶。一個週期大約 90 分鐘，每晚理想是 4–5 個週期。' },
        { title: '睡眠負債', path: 'wiki/concepts/sleep-debt.md', tags: ['健康', '認知'], summary: '睡眠不足累積下來的效果。連續一週每晚只睡 6 小時，認知表現等於血液酒精濃度 0.05%。也和荷爾蒙失調、胰島素敏感度變差、前額葉皮質退化有關。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: '長期睡眠不足，會怎麼影響大腦的長期健康？',
      chatAnswerLead: { text: '[[睡眠負債]]會慢慢傷到[[膠淋巴系統]]——那是大腦在深層睡眠時清運廢物的機制。研究顯示，持續睡不夠會讓清除率下降多達 60%，也直接連到神經退化疾病的風險。' },
      chatAnswerDetail: '除了膠淋巴功能變差，睡眠負債也會打亂睪固酮的分泌（只睡 5 小時就掉 10–15%）、讓胰島素敏感度下降，還會讓前額葉皮質的功能退化——那正是負責決策和衝動控制的地方。',
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: '深度閱讀',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: '你自己寫的《快思慢想》讀書筆記，寫了整整一個禮拜。留下來的，大多是改變你判斷方式的那幾段。',
      sourceNote: `# 《快思慢想》閱讀筆記

Kahneman 的雙系統模型。他的主張是：我們自以為理性，
其實被一個會犯系統性錯誤的直覺系統 1 牽著走。

## 系統 1 與系統 2
- 系統 1：快、自動、不費力。認得出臉、聽得出語氣裡的敵意、2+2 隨口就答。永遠開著
- 系統 2：慢、刻意、要花力氣。17×24 要算、稅單要填、論證的有效性要檢查。
  它很懶，常常直接採用系統 1 的判斷

核心問題：系統 2 懶。它不檢查就認可系統 1 的直覺判斷。
大多數認知偏誤就是從這裡來的。

## 幾個關鍵的捷思與偏誤

**可得性捷思**
我們用「例子多容易想起來」判斷頻率。鯊魚攻擊感覺比糖尿病併發症常見，
因為媒體把它們寫得很生動——但糖尿病每年帶走的人，是鯊魚攻擊的 20 萬倍。

**定錨效應**
先看到一個數字，後面的判斷就被它錨住。房仲看到開價高的物件，
估價會比看到開價低的高 15%——即使他們堅持錨點沒有影響。這個效應是無意識的。

**損失趨避**
損失的痛大約是同額獲利的兩倍。這說明了：
- 人會抱著賠錢的股票、賣掉賺錢的（處分效應）
- 「免運」比「折 5 美元」有用
- 減薪會引發眾怒，就算通膨調整後實質薪資是漲的

## 展望理論（讓他拿到諾貝爾獎的那個洞見）
效用是相對於參考點的。我們用參考點評估結果，不用絕對值。
拿到 1,000 美元獎金很高興；但同事拿 2,000 美元、你只拿 1,000 美元，就變成損失。

## 我的心得
- 重大決定之前，強迫系統 2 上工：把問題寫下來、列出可能影響的偏誤、睡一覺再說
- 開會時，除非你想把整場討論定錨，否則不要先報數字
- 個人理財：把決定自動化（交給系統 1），保護存款不被衝動花掉。設好就不再管它

## 還在想的問題
- 系統 1 可以訓練嗎？西洋棋大師的模式辨識看起來是可以。
- 有沒有哪個領域，系統 1 表現得比系統 2 好？（《決斷兩秒間》講的就是這個）
- 這和 LLM 的推理怎麼互動？LLM 是純系統 2，還是也能模擬系統 1 的直覺？`,
      extractedItems: [
        { name: 'Daniel Kahneman', type: 'entity', lineIdx: 0 },
        { name: '系統 1', type: 'concept', lineIdx: 0 },
        { name: '系統 2', type: 'concept', lineIdx: 0 },
        { name: '可得性捷思', type: 'concept', lineIdx: 0 },
        { name: '定錨效應', type: 'concept', lineIdx: 0 },
        { name: '損失趨避', type: 'concept', lineIdx: 0 },
        { name: '展望理論', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Daniel Kahneman', path: 'wiki/entities/daniel-kahneman.md', tags: ['心理學家', '諾貝爾獎'], summary: '以色列裔美國心理學家，以展望理論拿到 2002 年諾貝爾經濟學獎。他和 Amos Tversky 的研究開創了行為經濟學，也指出主導人類決策的那些系統性偏誤。' },
        { title: '系統 1', path: 'wiki/concepts/system-1.md', tags: ['認知', '心理學'], summary: '快、自動、不費力的思考系統，一直在運作。它認模式、下快判斷、靠直覺。因為它在意識底下運作，大多數認知偏誤都從這裡來。' },
        { title: '系統 2', path: 'wiki/concepts/system-2.md', tags: ['認知', '心理學'], summary: '慢、刻意、要花力氣的思考系統，負責複雜推理、邏輯分析和有意識的決定。它天生就懶，常常不驗證就認可系統 1 的判斷。' },
        { title: '定錨效應', path: 'wiki/concepts/anchoring-effect.md', tags: ['偏誤', '決策'], summary: '一種認知偏誤：先接觸到的數字，會不成比例地影響後續判斷。這個效應在無意識中運作——連否認受影響的專家，在控制實驗裡也會出現完整的定錨效果。' },
        { title: '展望理論', path: 'wiki/concepts/prospect-theory.md', tags: ['行為經濟學', '心理學'], summary: '由 Kahneman 和 Tversky 提出。人們評估結果時看的是參考點，不是絕對值。效用是相對於參考點的——同一個結果，換個框架感覺就不一樣。' },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: '系統 1 和系統 2 在決策裡怎麼互動？',
      chatAnswerLead: { text: '[[系統 1]]不停生出直覺和快判斷，[[系統 2]]大多數時候只是懶懶地認可，不加以驗證。要做出好的決定，得刻意啟動[[系統 2]]——寫下問題、列出可能的偏誤、睡一覺再動手。' },
      chatAnswerDetail: 'Kahneman 最關鍵的洞見是：系統 2 不是系統 1 可靠的守門人。要它有意識地用力才會啟動，而大多數時候，它只是替系統 1 已經做好的決定找理由。這也是為什麼「道理我都懂，但就是做不到」——知識在系統 2，行動在系統 1。',
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: '靈感捕捉',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: '半年份的剪藏：文章、訪談、凌晨兩點寫的部落格。看起來都在講同一件事，你到底也說不出是哪件事。',
      sourceNote: `# 心智模型與思考 —— 剪藏集

隨手收集的。同一個心智模型在不同書、不同對話裡出現第三次，我就會把它加進來。

## 關於事實與信念
> 剪自 James Clear
「人需要對世界有大致準確的理解，才有辦法在其中行動。但『準確』不是我們大腦唯一在意的事。如果大腦預期某個信念會帶來回報，它會很樂意採用。結果就是：人會抱著錯誤的信念，不是因為它是真的，而是因為它有用——它幫我們和所屬的群體連在一起。」

## 怎麼獨立思考
> 剪自 Paul Graham
「有些工作，除非你和同儕想得不一樣，不然做不好。難處在於，人常常搞錯自己落在光譜的哪裡。最從眾的人很確定自己很獨立，真正獨立的人反而擔心自己不夠獨立。」

## 二階思考
> 剪自 Farnam Street
「一階思考很簡單、很表面，幾乎人人都會。二階思考是順著一個決定，把後面一連串的後果追下去。很多非凡的結果，來自那些一階是負的、二階是正的決定。」

## 反向思考
> 剪自 Farnam Street
「反向思考的前提是：困難的問題不要只從一個方向看。要正著看一遍，也倒著看一遍。Charlie Munger：『我只想知道我會死在哪裡，這樣我就永遠不會去那裡。』」

## 關於預測
> 剪自 Morgan Housel
「多數問題比看起來複雜，但多數解法應該比現在簡單。少讀一點預測，多讀一點歷史。多研究失敗，少研究成功。」

## 我想接起來的關係
- 事實 vs 信念 → 社會連結的機制？
- 二階思考 + 反向思考 → 兩者都獎勵深度，不獎勵廣度
- Graham 說的光譜 → 我要怎麼知道自己到底落在哪裡？`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'Charlie Munger', type: 'entity', lineIdx: 0 },
        { name: '二階思考', type: 'concept', lineIdx: 0 },
        { name: '反向思考', type: 'concept', lineIdx: 0 },
        { name: '獨立思考', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['作者', '習慣'], summary: '《原子習慣》作者，寫決策、習慣和人的行為。他的文章在問：人為什麼會抱著錯誤的信念，社會認同又怎麼決定我們覺得什麼有說服力。' },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['創業者', '隨筆作家'], summary: 'Y Combinator 共同創辦人，寫新創、科技和思考，影響很大。他的〈怎麼為自己思考〉把獨立思考拆成三塊：對真相的挑剔、對從眾的抵抗，還有好奇心。' },
        { title: '二階思考', path: 'wiki/concepts/second-order-thinking.md', tags: ['心智模型', '決策'], summary: '把後果一路追下去的練習，不只看眼前的結果。很多非凡的結果，來自一階是負、二階是正的決定。關鍵動作：一直問「然後呢？」' },
        { title: '反向思考', path: 'wiki/concepts/inversion.md', tags: ['心智模型', '決策'], summary: '一種同時從正面和反面看問題的解法。與其問怎麼達成目標，不如問怎麼保證失敗，然後避開那些事。「避免愚蠢，比追求卓越容易。」' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: '二階思考跟反向思考，共同的主軸是什麼？',
      chatAnswerLead: { text: '[[二階思考]]和[[反向思考]]都獎勵深度，不獎勵廣度，也都要你抵抗系統 1 的直覺。二階思考往後追後果，反向思考往後追失敗。兩者都逼你看到比顯而易見更深一層的東西。' },
      chatAnswerDetail: '兩者的差別在：二階思考是加法（還會發生什麼？），反向思考是減法（我該避開什麼？）。合起來用就是一套決策框架：先用反向思考刪掉爛選項，再用二階思考評估剩下的。',
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: '內容創作',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: '一集 Podcast 的準備稿。來賓是誰、哪幾個問題絕對不能忘、這一集想走成什麼樣子。',
      sourceNote: `# 《知識堆疊》第 12 集企劃

來賓：Dr. Andy Matuschak（獨立研究者，前 Apple、前 Khan Academy）
主題：「思考工具，還有閱讀的未來」

## 來賓背景
- 在 Khan Academy 帶精熟學習演算法的研發
- 在 Apple 參與早期的 iPad 教育計畫
- 現在自己經營獨立研究實驗室，研究思考工具
- 有名的是：「Evergreen notes」方法論、「Working in public」這種公開做研究的做法
- 他那篇〈Why books don't work〉在 PKM 圈引起很大的討論

## 核心問題
1. 你寫過「書沒有用」——大多數人讀過的東西會忘掉 90%。一個「有用」的知識傳遞媒介，該長什麼樣子？
2. 你的「evergreen notes」系統強調原子化和漸進式摘要。這和傳統做筆記哪裡不一樣？
3. 你一直在講思考工具的研究和主流採用之間的落差。最大的障礙是什麼？
4. LLM 現在什麼書都能馬上回答，那 2026 年人還讀書要做什麼？
5. 你的研究做法非常公開——你每天發表半成品的想法。這樣不會很吵嗎？深度和速度你怎麼拿捏？

## 要提到的關鍵文獻
- Matuschak, A. (2019).〈Why books don't work〉
- Nielsen, M. (2018).〈Augmenting human intellect〉
- Engelbart, D. (1962).〈Augmenting Human Intellect〉——所有 demo 的原點

## 錄完之後要再想的
- 錄之前要不要把 Andy 的「Evergreen notes」全文讀完？
- 需不需要第二位來賓提供對照的觀點？
- 錄音形式：非同步語音備忘錄，還是即時影音？`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'Douglas Engelbart', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: '思考工具', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['研究者', 'PKM'], summary: '研究思考工具的獨立研究者，待過 Khan Academy 和 Apple。以〈Why books don\'t work〉這篇文章，和「evergreen notes」這種原子化、互相連結的知識管理方法聞名。' },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['教育', '非營利'], summary: 'Sal Khan 創辦的線上教育平台。以精熟學習演算法和翻轉教室聞名。Matuschak 在裡面帶適性學習系統的研發。' },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', '方法論'], summary: '一套做筆記的方法，強調原子化、以概念為中心、漸進式摘要。筆記寫來是要長期有用、一直被修，不是拿來捕捉一閃而過的想法。' },
        { title: '思考工具', path: 'wiki/concepts/tools-for-thought.md', tags: ['科技', '認知'], summary: '用來增進人類思考、記憶和創造力的軟體與系統。起源是 Engelbart 1962 年的〈Augmenting Human Intellect〉。最大的挑戰：研究原型和主流採用之間那道落差。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Evergreen notes 和傳統筆記，核心差別在哪裡？',
      chatAnswerLead: { text: '[[Evergreen notes]]是寫來長期有用、可以一直修的；傳統筆記只是把一閃而過的想法記下來，方便短期回想。Evergreen notes 強調[[原子化]]（一則筆記一個想法）、[[概念導向]]（用概念命名，不用來源），還有[[漸進式摘要]]（一層一層濃縮）。' },
      chatAnswerDetail: '關鍵的轉變是從「我讀了什麼」變成「我相信什麼」。傳統筆記是書目性的，evergreen notes 是認識論性的。所以它們可以組合——把原子化的筆記連起來，就能長出新想法，不必回去重讀原始資料。',
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: '學術研究',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: '為論文小組寫的〈Attention Is All You Need〉筆記，讀了兩遍才懂的地方，我在旁邊做了記號。',
      sourceNote: `# 〈Attention Is All You Need〉筆記

終結 RNN、催生 Transformer 的那篇論文。Vaswani 等人，2017。

## 核心想法
不再一個 token 一個 token 地依序處理（RNN 的做法），而是一次全部平行處理，
用「注意力」——讓每個 token 去看所有其他 token，自己決定哪些重要。
關鍵洞見：依序處理是瓶頸，不是優點。

## 三種注意力機制
- 自注意力（Self-Attention）：句子裡每個詞都對其他所有詞投以注意力。這抓到的是
  RNN 大約 50 個 token 之後就丟掉的長距離依賴
- 多頭注意力（Multi-Head Attention）：平行跑 8 組注意力運算，每一組學不同種類的
  關係（句法、語意、指代）。結果接起來。每個頭各自專精一件事
- 縮放點積：Q·K^T 除以 sqrt(d_k)。沒有這個縮放因子，維度一高梯度就爆掉

## 位置編碼
既然沒有循環結構，模型根本不知道詞序。解法：在輸入嵌入上加不同頻率的
正弦、餘弦波。這樣模型就有位置資訊，而且不會多出任何參數。

## 為什麼這改變了一切
- 訓練可以平行化（RNN 一個 token 一個 token 訓練，Transformer 一次吃完一整串）→ 資料量才推得上去
- 長距離依賴：RNN 的記憶大約 50 個 token；Transformer 沒有固定上限（受限於上下文長度，
  而上下文長度已經從 512 長到 1M+ token）
- 這篇直接生出：BERT（2018）、GPT（2018 起），還有每一個現代 LLM

## 還沒想通的地方
- 注意力真的是最後的形態嗎？狀態空間模型（Mamba、S4）正在挑戰注意力的二次方複雜度
- 多個頭真的學到不一樣的模式，還是大部分是重複的？`,
      extractedItems: [
        { name: 'Vaswani 等人', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: '自注意力', type: 'concept', lineIdx: 0 },
        { name: '多頭注意力', type: 'concept', lineIdx: 0 },
        { name: '位置編碼', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani 等人', path: 'wiki/entities/vaswani-et-al.md', tags: ['AI', '研究者'], summary: '2017 年發表〈Attention Is All You Need〉、提出 Transformer 架構的 Google Brain 團隊。他們的工作換掉了 RNN、讓大規模平行訓練變得可行，也直接催生 BERT、GPT 和每一個現代 LLM。' },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['AI', 'NLP'], summary: 'Google 2018 年發表的雙向編碼器表示模型。直接架在 Transformer 的編碼器堆疊上，在 11 項 NLP 任務上刷新紀錄，證明了大規模預訓練加微調的威力。' },
        { title: '自注意力', path: 'wiki/concepts/self-attention.md', tags: ['AI', 'NLP'], summary: 'Transformer 的核心機制：序列裡每個 token 同時對所有其他 token 投以注意力，算出加權的關係。它讓平行處理變得可行，也抓得到 RNN 大約 50 個 token 上限之外的長距離依賴。' },
        { title: '多頭注意力', path: 'wiki/concepts/multi-head-attention.md', tags: ['AI', 'NLP'], summary: '同時跑好幾組注意力運算（通常是 8 個頭），每一組學不同種類的關係（句法、語意、指代）。輸出接起來再投影，讓模型可以從不同的表示子空間一起看。' },
        { title: '位置編碼', path: 'wiki/concepts/positional-encoding.md', tags: ['AI', 'NLP'], summary: 'Transformer 把所有 token 平行處理，天生沒有詞序的概念。位置編碼在輸入嵌入上加不同頻率的正弦、餘弦波，把位置資訊編進去，又不會多出可訓練參數。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: '注意力會是最後形態，還是會被狀態空間模型取代？',
      chatAnswerLead: { text: '[[注意力]]不是最後形態——[[狀態空間模型]]（Mamba、S4）已經在挑戰它的 O(n²) 複雜度。SSM 做到和序列長度成[[線性擴展]]，在長上下文任務上表現也很有競爭力。' },
      chatAnswerDetail: '可是注意力有整個生態系的優勢：每一個主流 LLM（GPT、Claude、Gemini）都蓋在它上面，GPU 硬體也是為矩陣乘法最佳化的。SSM 要證明的不只是理論上有效率，還有大規模跑起來真的比較好，才有機會完全取代注意力。',
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: '商業決策',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: '董事會前一晚寫的策略筆記：錢從哪裡來、成長靠什麼、什麼會把它弄垮。',
      sourceNote: `# Stripe 的策略演進

## 從開發者工具變成經濟基礎設施

Stripe 開始的時候是「七行程式碼就能收錢」。但這個說法蓋住了真正的策略：
他們不是靠「讓收款變簡單」贏的——他們是讓開發者變成買家。

## 幾個關鍵動作
- **API 優先通路**：每一個接 Stripe 的開發者，都變成公司內部的推手。中小企業
  這一段不需要業務團隊
- **疊加式產品**：收款 → 訂閱 → 稅務 → 資金管理 → 發卡。每個產品都用到前一層的
  資料。轉換成本指數上升——換掉一家收款處理商可以，換掉整套金融堆疊不可能
- **繞過卡組織**：Stripe 直接和 Visa、Mastercard 接，少了收單行的中間人。
  相較於走傳統收單行的對手，估計有 15–25 個基點的利潤優勢

## 營收模式
- 每筆交易 2.9% + $0.30（核心收款）
- 訂閱、稅務、Radar：每筆交易再加 0.4–0.8%
- 非收款產品（Link、Capital、Atlas）的營收佔比一直在成長
- 估計總支付金額超過 1 兆美元（2023 年），換算淨營收大約 140 億美元以上

## 競爭位置
- 對 Adyen：Stripe 贏在開發者體驗；Adyen 贏在大型企業
- 對 Square：Stripe 線上優先，Square 實體優先。兩邊正在靠攏
- 威脅：大商家（Shopify、DoorDash）自己跳下來做

## 還沒想清楚的事
- Stripe 有沒有辦法不跨進借貸（或借貸周邊）還能維持成長？
- 中國、東南亞的擴張還是很有限——是監管障礙，還是策略選擇？`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'API 優先通路', type: 'concept', lineIdx: 0 },
        { name: '疊加式產品', type: 'concept', lineIdx: 0 },
        { name: '卡組織經濟學', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['金融科技', 'SaaS'], summary: '2010 年成立的支付基礎設施公司。核心策略：用 API 優先通路，把開發者當買家，再往疊加式產品長（訂閱、稅務、資金管理、發卡）。估計支付金額超過 1 兆美元，淨營收 140 億美元以上。' },
        { title: 'Visa 與 Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['金融科技', '卡組織'], summary: '主導全球的卡組織，大多數消費者付款都經過它們。支付處理商一定得和它們的基礎設施打交道——繞過收單行直接接，可以拿到 15–25 個基點的利潤優勢。' },
        { title: 'API 優先通路', path: 'wiki/concepts/api-first-distribution.md', tags: ['策略', '市場進入'], summary: '一種透過 API 把產品交給開發者的市場進入策略。每個整合的人都在公司內部變成推手，形成由下往上的採用，不需要傳統業務團隊。Stripe 是典型。' },
        { title: '疊加式產品策略', path: 'wiki/concepts/compound-product.md', tags: ['策略', '產品'], summary: '把互相扣合的產品疊起來，每一層都用到前一層的資料。轉換成本指數上升——換掉一個產品不難，換掉整套堆疊幾乎不可能。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Stripe 不跨進借貸，還能維持成長嗎？',
      chatAnswerLead: { text: '[[Stripe]]碰上經典的成長天花板：收款手續費的利潤正在被壓縮（2.9% + $0.30 已經被 Shopify、DoorDash 自己做的系統壓著打）。它要嘛往利潤更高的鄰近服務擴張（借貸、資金），要嘛接受比較低的成長率。' },
      chatAnswerDetail: '疊加式產品策略就是 Stripe 的答案：每一層都站在前一層上，整套堆疊越來越難換掉。但借貸是利潤最高的金融服務——也是 Stripe 一直最不敢碰的那一塊。',
      chatSource: 'stripe-strategy.md',
    },
  ],
};
