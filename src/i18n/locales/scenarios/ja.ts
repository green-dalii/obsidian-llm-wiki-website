import type { ScenariosTranslation } from './types';

export const ja: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: '日常生活',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: '1月に保存した健康記事。一度ざっと目を通して、それきり開いていない。睡眠の構造、睡眠負債、実際に効く習慣について。',
      sourceNote: `# 『Why We Sleep』の要点

Matthew Walker の本。睡眠は、脳と体をリセットするために一番効く行為だという話。

## 睡眠の構造
- NREM ステージ3（深睡眠）：体の修復、免疫
- REM：感情の処理、創造性、記憶の定着
- 1サイクル約90分。一晩に4〜5サイクルで足りる

## 睡眠負債の代償
- 6時間睡眠を1週間続けると、認知機能は血中アルコール濃度 0.05% 相当まで落ちる
- 慢性的な睡眠不足はアルツハイマー病と関係する。グリンパティック系の除去能力が60%落ちる
- 5時間睡眠で、健康な若い男性でもテストステロンが10〜15%下がる

## 実際に効く習慣
- 寝室は18〜19°C
- 寝る90分前からブルーライトを避ける。メラノプシンの感度は480nm がピーク
- カフェインの半減期は6時間。14時以降は飲まない
- 就寝時刻より、起床時刻をそろえるほうが効く

## まだ分かっていないこと
- 昼寝で夜の分を取り戻せるのか。証拠は割れている
- メラトニンは0.3mg で3mg と同等。市販のサプリは量が多すぎる`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: 'グリンパティック系', type: 'entity', lineIdx: 0 },
        { name: '睡眠の構造', type: 'concept', lineIdx: 0 },
        { name: '睡眠負債', type: 'concept', lineIdx: 0 },
        { name: 'カフェイン', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'グリンパティック系', path: 'wiki/entities/glymphatic-system.md', tags: ['Neuroscience', 'Brain'], summary: '主に深睡眠中に働く、脳の老廃物を洗い流すしくみ。慢性的な睡眠不足が続くと除去能力は最大60%まで落ちる。睡眠の質とアルツハイマー病リスクをつなぐ、いま一番有力な説明だ。' },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['Scientist', 'Author'], summary: '神経科学者で睡眠研究者。『Why We Sleep』の著者。深睡眠がグリンパティック系の働きを支えていること、睡眠負債が少しずつ認知機能を削ることを、実験データで示した。' },
        { title: '睡眠の構造', path: 'wiki/concepts/sleep-architecture.md', tags: ['Neuroscience', 'Sleep'], summary: '睡眠1サイクルの内訳。体の修復と免疫は NREM ステージ3、感情の処理と記憶の定着は REM が担当する。1サイクルは約90分で、一晩に4〜5回まわすのがよいとされる。' },
        { title: '睡眠負債', path: 'wiki/concepts/sleep-debt.md', tags: ['Health', 'Cognition'], summary: '睡眠不足が積み上がった結果。6時間睡眠を1週間続けると、認知機能は血中アルコール濃度 0.05% 相当まで落ちる。ホルモンバランスの乱れ、インスリン感受性の低下、前頭前野の衰えとも関係する。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: '慢性的な睡眠不足は、長い目で見ると脳にどんな影響がありますか？',
      chatAnswerLead: { text: '[[慢性的な睡眠不足]]は、深睡眠中に働く老廃物の除去機構、[[グリンパティック系]]の働きを鈍らせます。研究では、睡眠不足が続くと除去能力が最大60%まで下がり、神経変性疾患のリスクに直結することが示されています。' },
      chatAnswerDetail: 'グリンパティック系の不調だけでなく、睡眠負債はテストステロンの分泌も乱します（5時間睡眠で10〜15%減）。インスリン感受性も落ち、意思決定や衝動の抑制を担う前頭前野の働きも鈍ります。',
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: '深い読書',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: '『Thinking, Fast and Slow』を読んで、1週間かけて書いた自分のノート。意思決定のしかたが実際に変わったところだけが残っている。',
      sourceNote: `# 『Thinking, Fast and Slow』読書ノート

ダニエル・カーネマンの二重プロセス理論。人は合理的だと思っているが、実際には
直感的なシステム1に動かされていて、そこで系統的な間違いが起きる。

## システム1とシステム2
- システム1：速い、自動、努力不要。顔を見分ける、声の敵意に気づく、2+2 を計算する。常時稼働
- システム2：遅い、慎重、努力が必要。17×24 を計算する、確定申告の書類を書く、
  論理の筋が通っているか確かめる。普段は怠けていて、システム1の判断にそのまま乗る

核心はここ。システム2は怠け者で、システム1が出した瞬間的な判断を検証せずに承認する。
認知バイアスのほとんどは、ここから生まれる。

## 覚えておきたいヒューリスティックとバイアス

**利用可能性ヒューリスティック**
頻度は「思い出しやすさ」で判断される。サメに襲われる事故は、糖尿病の合併症より
身近に感じる。メディアが派手に報じるからだ。だが糖尿病で亡くなる人の数は、その20万倍。

**アンカリング**
最初に見た数字が、そのあとの判断を縛る。不動産の査定では、高い希望価格を見せられた
エージェントの見積もりが、低い価格を見せられた場合より15%高くなる。本人たちは
「アンカーに影響された」と否定する。それでも効果は出る。無意識に働くからだ。

**損失回避**
同じ金額なら、失う痛みは得る喜びの約2倍。だからこうなる。
- 含み損の株を手放さず、利益が出ている株を売ってしまう（処分効果）
- 「5ドル引き」より「送料無料」のほうが効く
- 昇給していても、名目給与が下がると強い不満が出る

## プロスペクト理論（ノーベル賞の理由）
効用は参照点に依存する。人は結果を絶対値ではなく、参照点との差で評価する。
ボーナス1000ドルは嬉しい。だが同僚が2000ドルもらったと聞いたあとの1000ドルは、損失に近い。

## 実際に変えたこと
- 大きな決断の前には、システム2を強制的に起動する。問題を書き出し、当てはまりそうな
  バイアスを並べ、一晩寝かせる
- 会議では、議論を誘導したいとき以外、最初に数字を出さない
- 個人の資産は、判断を自動化してシステム1に任せる。衝動買いの前に貯蓄が動かないようにする

## まだ考えていること
- システム1は訓練できるのか。チェスのグランドマスターのパターン認識が、その証拠になりそう
- システム1がシステム2より強い領域はあるのか（直感と熟考のどちらが勝つか）
- LLM の推論はどう絡むのか。LLM は純粋なシステム2なのか、それともシステム1の直感を模せるのか`,
      extractedItems: [
        { name: 'ダニエル・カーネマン', type: 'entity', lineIdx: 0 },
        { name: 'システム1', type: 'concept', lineIdx: 0 },
        { name: 'システム2', type: 'concept', lineIdx: 0 },
        { name: '利用可能性ヒューリスティック', type: 'concept', lineIdx: 0 },
        { name: 'アンカリング', type: 'concept', lineIdx: 0 },
        { name: '損失回避', type: 'concept', lineIdx: 0 },
        { name: 'プロスペクト理論', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'ダニエル・カーネマン', path: 'wiki/entities/daniel-kahneman.md', tags: ['Psychologist', 'Nobel Laureate'], summary: 'イスラエル生まれの心理学者。プロスペクト理論で2002年のノーベル経済学賞を受けた。アモス・トヴェルスキーとの共同研究が行動経済学の土台を作り、人の判断に潜む系統的なバイアスを明らかにした。' },
        { title: 'システム1', path: 'wiki/concepts/system-1.md', tags: ['Cognition', 'Psychology'], summary: '速くて自動的、努力のいらない思考。ずっと動いていて、パターンを見つけ、瞬間的に判断する。意識の外で働くぶん、認知バイアスのほとんどはここから出てくる。' },
        { title: 'システム2', path: 'wiki/concepts/system-2.md', tags: ['Cognition', 'Psychology'], summary: '遅くて慎重、努力のいる思考。複雑な推論、論理的な分析、意識して決めることが担当。作りからして怠け者で、システム1の判断を確かめずに承認してしまうことが多い。' },
        { title: 'アンカリング効果', path: 'wiki/concepts/anchoring-effect.md', tags: ['Bias', 'Decision-Making'], summary: '最初に見た数字に引きずられて、そのあとの判断が偏る認知バイアス。影響を受けていないと本人が言い張っても、実験では効果がきれいに出る。無意識に働くからだ。' },
        { title: 'プロスペクト理論', path: 'wiki/concepts/prospect-theory.md', tags: ['Behavioral Economics', 'Psychology'], summary: 'カーネマンとトヴェルスキーが作った理論。人は結果を絶対値ではなく、参照点との差で評価する。同じ結果でも、枠の取り方ひとつで感じ方が変わる。' },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: '意思決定の場面で、システム1とシステム2はどう噛み合っていますか？',
      chatAnswerLead: { text: '[[システム1]]は直感と瞬間的な判断を絶えず出していて、[[システム2]]はそのほとんどをろくに確かめずに承認してしまいます。ちゃんと決めたいときは、意識して[[システム2]]を起動する必要があります。問題を書き出して、当てはまりそうなバイアスを並べて、一晩寝かせてから動いてください。' },
      chatAnswerDetail: 'カーネマンの肝は、システム2がシステム1の頼りになるチェック役ではないということです。起動するには意識的な努力が要りますし、動いたとしても、システム1がすでに出した結論を後づけで正当化するだけのことが多いのです。',
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: 'インスピレーション',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: '半年ぶんのクリップ。エッセイ、インタビュー、深夜2時に書いたブログ記事。どれも同じことを言っている気がするのに、それが何なのかは分かっていない。',
      sourceNote: `# メンタルモデルと思考 — 切り抜き帖

思いつくままに足していく。同じメンタルモデルが複数の本や会話に出てきたら、ここに貼る。

## 事実と信念について
> James Clear の記事から

「人は世界を歩くために、ある程度正確な世界の見方を必要とする。だが『正確さ』だけを
脳が優先しているわけではない。ある信念を持つことに報酬があると脳が読めば、脳はその
信念をあっさり採用する。結果として、誤った信念が残るのは、それが正しいからではなく、
仲間との絆を強めるという社会的な役目を果たすからだ。」

## 自分の頭で考えるには
> Paul Graham の記事から

「人と同じように考えていたら、うまくできない種類の仕事がある。厄介なのは、自分が
どちら側にいるかを、人はよく取り違えることだ。いちばん同調的な人が『自分は独立して
いる』と自信満々に言い、本当に独立している人は『自分はまだ足りない』と不安になる。」

## 二次思考
> Farnam Street から

「一次思考は単純で表面的だ。ほとんど誰にでもできる。二次思考は、ある決定からどんな
結果が連鎖するかを追いかける習慣で、これは誰にでもできるものではない。並外れた成果の
多くは、一次ではマイナス、二次ではプラスになる決定から生まれる。」

## 反転思考（インバージョン）
> Farnam Street から

「難しい問題を片方向からだけ見るな、というのが反転思考の前提だ。前からも後ろからも
確かめる。チャーリー・マンガーの言葉——『知りたいのは、自分がどこで死ぬかだけだ。
そこに行かなければいい』。」

## 予測について
> Morgan Housel から

「たいていの問題は見た目より複雑で、たいていの解決策は今より単純であるべきだ。予測を
読む量を減らして、歴史を読む量を増やせ。成功例より失敗例を多く調べろ。」

## つなげたいこと
- 事実と信念 → 社会的な絆のしくみ？
- 二次思考と反転思考 → どちらも広さより深さを取る
- Graham の言う独立した思考 → 自分が実際どこにいるかを知るには？`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'チャーリー・マンガー', type: 'entity', lineIdx: 0 },
        { name: '二次思考', type: 'concept', lineIdx: 0 },
        { name: '反転思考', type: 'concept', lineIdx: 0 },
        { name: '独立した思考', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['Author', 'Habits'], summary: '『Atomic Habits』の著者。意思決定、習慣、人の行動について書く。人の誤った信念はなぜ残るのか、社会的なアイデンティティが「何を納得できるか」をどう変えるのかを追っている。' },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['Founder', 'Essayist'], summary: 'Y Combinator の共同創業者で、スタートアップと技術、思考についてのエッセイで知られる。「How to Think for Yourself」では、独立した思考を3つの要素、つまり事実への細かさ、同調への抵抗、好奇心に分解している。' },
        { title: '二次思考', path: 'wiki/concepts/second-order-thinking.md', tags: ['Mental Model', 'Decision-Making'], summary: '目先の結果の先まで、結果の連鎖を追う習慣。並外れた成果の多くは、一次ではマイナス、二次ではプラスになる決定から生まれる。コツは「で、そのあと何が起きる？」を繰り返し問うこと。' },
        { title: '反転思考', path: 'wiki/concepts/inversion.md', tags: ['Mental Model', 'Decision-Making'], summary: '問題を前からも後ろからも見るやり方。成果をどう出すかではなく、どうすれば確実に失敗するかを先に考える。そして、それを避ける。「愚かさを避けるほうが、才気を探すより楽だ」。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: '二次思考と反転思考の共通点は何ですか？',
      chatAnswerLead: { text: '[[二次思考]]と[[反転思考]]は、どちらも広さより深さを取り、システム1の即断に抵抗することを求めます。二次思考は結果を先へたどり、反転思考は失敗を後ろへたどる。どちらも、当たり前に見えるものの先を見ろと言っています。' },
      chatAnswerDetail: '違うのは向きです。二次思考は足し算（ほかに何が起きる？）、反転思考は引き算（何を避ける？）。2つを並べると、意思決定の型になります。まず反転思考で悪い選択肢を落とし、残ったものを二次思考で評価します。',
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: 'コンテンツ制作',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: 'ポッドキャストの準備メモ。ゲストが誰で、絶対に忘れたくない質問3つと、どういう形の回にしたいか。',
      sourceNote: `# The Knowledge Stack — 第12回 企画

ゲスト：Andy Matuschak さん（独立研究者。元 Apple、元 Khan Academy）
テーマ：「思考のための道具と、読書のこれから」

## ゲストの経歴
- Khan Academy で習熟度学習アルゴリズムの R&D をリード
- Apple で iPad 教育の初期プロジェクト
- いまは思考のための道具を研究する個人研究所を主宰
- 代表作：「Evergreen notes」の方法論、「Working in public」という研究スタイル
- 「Why books don't work」が PKM 界隈で大きな議論を呼んだ

## 聞きたいこと
1. 「本は機能していない」と書かれました。多くの人は読んだ内容の9割を忘れる。
   知識を伝える媒体が「機能する」とは、具体的にどういう状態ですか
2. 「evergreen notes」は、1ノート1アイデアと段階的な要約を重視しています。
   ふつうのノートの取り方と、どこが違うのですか
3. 思考のための道具の研究と、実際の普及のあいだの溝について発信されています。
   いちばん大きい障害は何ですか
4. いまは LLM がどの本についても即座に答える時代です。2026年における
   人間の読書の役割は何ですか
5. 未完成の考えを毎日公開する、という研究スタイルは、ノイズを生みませんか。
   深さと速さはどう両立させていますか

## 触れておきたい文献
- Matuschak, A. (2019). "Why books don't work"
- Nielsen, M. (2018). "Augmenting human intellect"
- Engelbart, D. (1962). "Augmenting Human Intellect" — すべてのデモの原型（ダグラス・エンゲルバート）

## 収録後に考えること
- 収録前に Andy の「Evergreen notes」の全文を読むべきか
- 反対意見を言うゲストをもう1人呼ぶか
- 収録方法：ボイスメモを送り合うか、ライブでビデオか`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'ダグラス・エンゲルバート', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: '思考のための道具', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['Researcher', 'PKM'], summary: '思考のための道具を研究する独立研究者。元 Khan Academy、元 Apple。「Why books don\'t work」と、1ノート1アイデアでリンクさせる「evergreen notes」の方法論で知られる。' },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['Education', 'Nonprofit'], summary: 'Sal Khan が作ったオンライン教育の非営利。習熟度に合わせて進める学習アルゴリズムと、反転授業で知られる。Matuschak は在籍中、適応学習システムの R&D を率いた。' },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', 'Methodology'], summary: '1ノート1アイデア、概念ごとに名前を付ける、段階的に要約する。この3つを軸にしたノートの作り方。思いつきを溜めるのではなく、ずっと使えて育て続けられる形で書く。' },
        { title: '思考のための道具', path: 'wiki/concepts/tools-for-thought.md', tags: ['Technology', 'Cognition'], summary: '人の思考、記憶、創造性を広げるために作られたソフトウェアと仕組み。Engelbart の1962年「Augmenting Human Intellect」が起点。いまの課題は、研究段階の試作と実際の普及のあいだの溝を埋めることだ。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'evergreen notes と、ふつうのノートの取り方は何が違うのですか？',
      chatAnswerLead: { text: '[[Evergreen notes]]は、ずっと使えて育て続けられるように書きます。ふつうのノートは、あとで思い出すための一時的なメモです。evergreen notes が大事にするのは、[[1ノート1アイデア]]、概念で名前を付けること、そして[[段階的な要約]]です。' },
      chatAnswerDetail: '発想の転換は「何を読んだか」から「何を信じているか」へ。ふつうのノートは文献の記録で、evergreen notes は自分の信念の記録です。だから組み合わせられます。元の資料を読み返さなくても、小さなノートをリンクすれば新しい考えが組み立てられます。',
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: '学術研究',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: '論文輪読会用に書いた「Attention Is All You Need」のノート。何度も読み返した段落には、余白に印が付いている。',
      sourceNote: `# Attention Is All You Need — ノート

RNN を終わらせ、Transformer を生んだ論文。Vaswani ら、Google Brain、2017。

## 中心のアイデア
トークンを1つずつ順番に処理する（RNN のやり方）代わりに、「注意」で全部を同時に
処理する。各トークンが他のすべてのトークンを見て、どれが大事かを決める。ポイントは、
逐次処理が特徴ではなくボトルネックだったということ。

## 3つの注意の仕組み
- セルフアテンション：文中の単語が、他のすべての単語に注意を向ける。RNN が50トークン
  くらいで失う長距離の依存を、これで拾える
- マルチヘッドアテンション：注意の計算を8本並列で走らせ、それぞれが違う種類の関係
  （統語、意味、共参照）を学ぶ。最後に結果をつなぐ。ヘッドごとに得意分野が違う
- Scaled Dot-Product：Q·K^T を sqrt(d_k) で割る。このスケーリングがないと、次元が
  大きいときに勾配が吹き飛ぶ

## 位置エンコーディング
再帰構造がないので、モデルには語順の概念がない。そこで、周波数の違う sin/cos の波を
入力の埋め込みに足す。パラメータを増やさずに位置を伝えられる。

## 何が変わったか
- 学習を並列化できる（RNN はトークンごと、Transformer は系列をまとめて学習する）
  → データセットを大きくできる
- 長距離の依存：RNN は50トークン程度しか覚えていなかった。Transformer には固定の
  上限がない（コンテキストウィンドウ次第で、512 から 1M 以上まで伸びた）
- この論文から直接生まれたもの：BERT（2018）、GPT（2018〜）、いまの LLM 全部

## 未解決の問い
- 注意は本当に最終形なのか。State Space Models（Mamba、S4）が、注意の二次の
  計算量に挑んでいる
- 複数のヘッドは本当に別々のパターンを学んでいるのか、それとも冗長なのか`,
      extractedItems: [
        { name: 'Vaswani ら', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: 'セルフアテンション', type: 'concept', lineIdx: 0 },
        { name: 'マルチヘッドアテンション', type: 'concept', lineIdx: 0 },
        { name: '位置エンコーディング', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani ら', path: 'wiki/entities/vaswani-et-al.md', tags: ['AI', 'Researchers'], summary: '2017年に「Attention Is All You Need」を発表し、Transformer を世に出した Google Brain のチーム。RNN を置き換え、大規模な並列学習を可能にし、BERT、GPT、そしていまの LLM すべての出発点になった。' },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['AI', 'NLP'], summary: 'Bidirectional Encoder Representations from Transformers。2018年に Google が発表した。Transformer のエンコーダをそのまま積み上げ、11の NLP タスクで当時の最高性能を出して、事前学習と微調整の強さを見せつけた。' },
        { title: 'セルフアテンション', path: 'wiki/concepts/self-attention.md', tags: ['AI', 'NLP'], summary: 'Transformer の中心の仕組み。系列のすべてのトークンが、同時に他のすべてのトークンへ注意を向け、重み付きの関係を計算する。並列処理ができ、RNN の50トークンという壁を越えて長距離の依存を拾える。' },
        { title: 'マルチヘッドアテンション', path: 'wiki/concepts/multi-head-attention.md', tags: ['AI', 'NLP'], summary: '注意の計算を複数（ふつう8本）並列で走らせ、それぞれに違う種類の関係（統語、意味、共参照）を学ばせる。出力をつないで射影することで、表現の違う部分空間を同時に見られる。' },
        { title: '位置エンコーディング', path: 'wiki/concepts/positional-encoding.md', tags: ['AI', 'NLP'], summary: 'Transformer はトークンを全部まとめて処理するので、語順という概念を持たない。そこで周波数の違う sin/cos の波を入力の埋め込みに足し、学習するパラメータを増やさずに位置を符号化する。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: '注意は最終形なのでしょうか。それとも State Space Models に取って代わられるのでしょうか？',
      chatAnswerLead: { text: '[[注意]]は最終形ではありません。[[State Space Models]]（Mamba、S4）が、すでにその O(n²) の計算量に挑んでいます。SSM は系列長に対して[[線形にスケール]]しながら、長い文脈のタスクでも遜色ない性能を出します。' },
      chatAnswerDetail: 'ただし、注意にはエコシステムという圧倒的な味方がいます。主要な LLM（GPT、Claude、Gemini）はすべて注意の上に建っていて、GPU も行列積が速くなるように作られています。SSM が注意を置き換えるには、理論上の効率だけでなく、大規模での実用上の強さを示す必要があります。',
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: 'ビジネス',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: '取締役会の前の夜に書いた戦略メモ。どこで稼いでいて、成長はどこから来て、何が崩すのか。',
      sourceNote: `# Stripe の戦略の変遷

## 開発者向けツールから、経済のインフラへ

Stripe は「決済を受け付けるのに7行のコード」として始まった。ただ、この言い方は本当の
戦略を見えなくする。決済を簡単にしたから勝ったのではない。開発者を買い手にしたから勝ったのだ。

## 効いた戦略
- **API ファーストで配る**：Stripe を組み込んだ開発者が、その会社の社内の推進役になる。
  中小企業向けの商談に、営業チームは要らない
- **複合製品で重ねる**：Payments → Billing → Tax → Treasury → Issuing。各製品は前の
  製品のデータを使う。乗り換えコストは跳ね上がる。決済代行は差し替えられても、財務の
  スタック全体は差し替えられない
- **カード網の迂回**：Visa / Mastercard と直接つなぐことで、アクワイアラー（加盟店契約の
  仲介）を挟まない。旧来のアクワイアラー経由の競合より、15〜25bps ほどマージンが有利と見られる

## 収益の構造
- 決済1件あたり 2.9% + $0.30（主力の決済）
- Billing / Tax / Radar は、1件あたりさらに 0.4〜0.8%
- 決済以外（Link、Capital、Atlas）の比率が伸びている
- 決済総額は $1T 超（2023年）。純収益は $14B 超とみられる

## 競合の位置
- vs Adyen：開発者体験は Stripe、大企業は Adyen
- vs Square：オンラインは Stripe、店頭は Square。境界は消えつつある
- 脅威：大手の内製（Shopify、DoorDash）

## 未解決の問い
- 融資やその周辺に広がらずに、成長を保てるのか
- 中国・東南アジアはまだ小さい。規制の壁か、あえてやっていないのか`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'API ファースト', type: 'concept', lineIdx: 0 },
        { name: '複合製品', type: 'concept', lineIdx: 0 },
        { name: 'カード網の迂回', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['Fintech', 'SaaS'], summary: '2010年創業の決済インフラ企業。開発者を買い手にする API ファーストの配り方で伸び、いまは Billing、Tax、Treasury、Issuing と製品を重ねている。決済総額は $1T 超、純収益は $14B 超と推定されている。' },
        { title: 'Visa & Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['Fintech', 'Networks'], summary: '消費者決済の大半を処理する、世界のカード網。決済事業者はこのインフラと接続せざるを得ない。アクワイアラーを挟まず直接つなげば、15〜25bps のマージン差が出る可能性がある。' },
        { title: 'API ファースト', path: 'wiki/concepts/api-first-distribution.md', tags: ['Strategy', 'Go-to-Market'], summary: 'API 経由で開発者に直接届ける、市場参入のやり方。組み込んだ開発者が社内の推進役になり、営業チームなしでも下から採用が広がる。Stripe がその代表例だ。' },
        { title: '複合製品', path: 'wiki/concepts/compound-product.md', tags: ['Strategy', 'Product'], summary: '新しい層が前の層のデータを使うように、製品を積み上げていく戦略。乗り換えコストが跳ね上がり、1つなら替えられても、スタック全体はほぼ替えられなくなる。' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: '融資に広がらずに、Stripe は成長を続けられますか？',
      chatAnswerLead: { text: '[[Stripe]]は、よくある成長の天井に差しかかっています。決済のマージンは縮んでいて（2.9% + $0.30 にも、Shopify や DoorDash の内製が圧力をかけている）、このままでは[[成長率]]を落とすか、[[融資]]のようなマージンの大きい隣接領域に踏み込むかのどちらかです。' },
      chatAnswerDetail: '複合製品戦略が Stripe の答えです。各層が前の層の上に積まれ、スタック全体を替えるのはどんどん難しくなります。ただ融資は金融でいちばんマージンが大きく、同時に Stripe がいちばん慎重に近づいてきた領域でもあります。',
      chatSource: 'stripe-strategy.md',
    },
  ],
};
