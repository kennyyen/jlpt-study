import { listeningQuestions } from "./sections";

// Original listening questions in the JLPT 聴解 formats. Audio is generated
// from these scripts with VOICEVOX (see scripts/audio). Ids are fixed: saved
// progress refers to them, so never reuse or renumber.

const n3 = listeningQuestions("N3");
const n2 = listeningQuestions("N2");

export const LISTENING = [
  // ── N3 課題理解 ──
  n3(
    "N3-L01",
    "listening-task",
    {
      setup: "会社で男の人と女の人が話しています。",
      question: "男の人はこのあとまず何をしますか。",
      lines: [
        { who: "M", text: "課長、明日の会議の資料、できました。" },
        { who: "F", text: "ありがとう。あ、でも、先週の売り上げの数字がまだ入っていないね。" },
        { who: "M", text: "あ、すみません。すぐ入れます。" },
        { who: "F", text: "それは私がやっておくから、先に会議室の予約をしてくれる？十人入れる部屋がいいんだけど。" },
        { who: "M", text: "わかりました。コピーはどうしましょうか。" },
        { who: "F", text: "コピーは数字を入れてからでいいよ。" },
      ],
    },
    ["資料に売り上げの数字を入れる", "会議室を予約する", "資料をコピーする", "課長に資料を見せる"],
    1,
    "The manager says she'll add the sales figures herself (私がやっておく) and asks him to book the meeting room first (先に). Copying comes after the figures are in.",
  ),
  n3(
    "N3-L02",
    "listening-task",
    {
      setup: "大学で女の学生と男の学生が話しています。",
      question: "女の学生は何を持っていきますか。",
      lines: [
        { who: "F", text: "来週のキャンプ、何を持っていけばいい？" },
        { who: "M", text: "テントと寝袋は大学で借りられるから、いらないよ。" },
        { who: "F", text: "そう。じゃあ、食べ物は？" },
        { who: "M", text: "食べ物はみんなでまとめて買うことになってる。山の上は夜寒いから、厚いセーターは忘れないでね。" },
        { who: "F", text: "わかった。懐中電灯は？" },
        { who: "M", text: "それは僕が持っていくから大丈夫。" },
      ],
    },
    ["テントと寝袋", "食べ物", "厚いセーター", "懐中電灯"],
    2,
    "Tents and sleeping bags can be borrowed, food is bought together, and he brings the flashlight. Only the thick sweater is hers to bring (忘れないでね).",
  ),
  n3(
    "N3-L03",
    "listening-task",
    {
      setup: "市役所で男の人と係の人が話しています。",
      question: "男の人はこのあと何をしなければなりませんか。",
      lines: [
        { who: "M", text: "すみません、引っ越しの手続きをしたいんですが。" },
        { who: "F", text: "はい。こちらの用紙に新しい住所を書いてください。それから、身分証明書はお持ちですか。" },
        { who: "M", text: "パスポートでもいいですか。" },
        { who: "F", text: "はい、大丈夫です。あ、印鑑はいりません。用紙を書いたら、三番の窓口に出してください。" },
        { who: "M", text: "わかりました。" },
      ],
    },
    ["用紙に新しい住所を書く", "印鑑を買いに行く", "パスポートを取りに帰る", "三番の窓口で写真をとる"],
    0,
    "He has his passport with him and no seal (印鑑) is needed. Next he fills in the form with his new address, then hands it in at window 3.",
  ),
  // ── N3 ポイント理解 ──
  n3(
    "N3-L04",
    "listening-point",
    {
      setup: "男の人と女の人が話しています。",
      question: "女の人はどうしてアルバイトをやめましたか。",
      lines: [
        { who: "M", text: "山田さん、駅前の喫茶店のアルバイト、やめたんだって？時給が安かったの？" },
        { who: "F", text: "ううん、お給料は悪くなかったし、店長もやさしかったよ。" },
        { who: "M", text: "じゃあ、どうして？" },
        { who: "F", text: "実は来月から授業が夜まであるの。それで、働ける時間がなくなっちゃって。" },
        { who: "M", text: "そうか。大変だね。" },
      ],
    },
    ["時給が安かったから", "店長が厳しかったから", "授業の時間が増えたから", "店が遠かったから"],
    2,
    "She says the pay was fine and the manager was kind; the reason is that her classes now run into the evening, so she has no time to work.",
  ),
  n3(
    "N3-L05",
    "listening-point",
    {
      setup: "女の人と男の人が電話で話しています。",
      question: "二人は明日、何時にどこで会いますか。",
      lines: [
        { who: "F", text: "もしもし、明日の映画、何時からだっけ？" },
        { who: "M", text: "二時からだよ。一時半に映画館の前で会おうか。" },
        { who: "F", text: "その前に一緒にお昼食べない？駅の近くにおいしいそば屋さんがあるの。" },
        { who: "M", text: "いいね。じゃあ、十二時半に駅の改札で。" },
        { who: "F", text: "うん、わかった。" },
      ],
    },
    ["一時半に映画館の前", "一時半に駅の改札", "十二時半に映画館の前", "十二時半に駅の改札"],
    3,
    "The first plan (1:30 at the cinema) changes when she suggests lunch first. The final plan is 12:30 at the station ticket gate (改札).",
  ),
  n3(
    "N3-L06",
    "listening-point",
    {
      setup: "男の人と女の人が話しています。",
      question: "男の人は新しいパソコンのどこが一番いいと言っていますか。",
      lines: [
        { who: "F", text: "新しいパソコン買ったんだね。速いの？" },
        { who: "M", text: "うん、前のより少し速いけど、それより軽いのがいいんだよ。毎日持って歩くからね。" },
        { who: "F", text: "画面はちょっと小さくない？" },
        { who: "M", text: "うん、それはまあ、仕方ないね。値段も高かったし。" },
      ],
    },
    ["速いところ", "軽いところ", "画面が大きいところ", "値段が安いところ"],
    1,
    "それより軽いのがいい: being light matters more to him than speed, because he carries it every day. The screen is small and it was expensive.",
  ),
  // ── N3 概要理解 ──
  n3(
    "N3-L07",
    "listening-summary",
    {
      setup: "ラジオで女の人が話しています。",
      question: "女の人は何について話していますか。",
      lines: [
        {
          who: "F",
          text: "最近、朝ごはんを食べない人が増えています。忙しくて時間がない、という人が多いようです。でも、朝ごはんを食べないと、午前中、頭がよく働きません。パンを一つ、バナナを一本食べるだけでも違います。少しだけ早く起きて、何か食べるようにしてみてはどうでしょうか。",
        },
      ],
      spokenOptions: true,
    },
    ["忙しい人が増えた理由", "早く起きる方法", "パンとバナナの選び方", "朝ごはんを食べることの大切さ"],
    3,
    "The whole talk argues that you should eat at least a little breakfast because your mind works poorly without it. The other options are only details or aren't mentioned.",
  ),
  n3(
    "N3-L08",
    "listening-summary",
    {
      setup: "学校で先生が話しています。",
      question: "先生は何について話していますか。",
      lines: [
        {
          who: "M",
          text: "来週の金曜日は、町の図書館へ行きます。朝九時に学校の門の前に集まってください。図書館では、自分で選んだ本を一冊読んで、感想を書いてもらいます。お弁当はいりません。お昼までに学校に戻ります。筆記用具を忘れないでください。",
        },
      ],
      spokenOptions: true,
    },
    ["来週の授業の予定", "図書館の使い方", "本の感想の書き方", "お弁当の注文"],
    0,
    "The teacher explains next Friday's class trip: where to meet, what students will do, and what to bring. It's about next week's schedule, not how to use the library.",
  ),
  // ── N3 発話表現 ──
  n3(
    "N3-L09",
    "listening-utterance",
    {
      setup: "友達が重そうな荷物を二つ持っています。手伝いたいです。",
      question: "何と言いますか。",
      lines: [],
      spokenOptions: true,
      optionVoice: "F",
    },
    ["半分持ってくれない？", "半分持とうか。", "半分持ってもらおうか。"],
    1,
    "〜(よ)うか offers to do something for someone: 半分持とうか = shall I carry half? 持ってくれない？ asks the friend to carry them for you.",
  ),
  n3(
    "N3-L10",
    "listening-utterance",
    {
      setup: "レストランで、店の人に水をもう一杯もらいたいです。",
      question: "何と言いますか。",
      lines: [],
      spokenOptions: true,
      optionVoice: "M",
    },
    ["すみません、お水をもう一杯いかがですか。", "すみません、お水をもう一杯さしあげます。", "すみません、お水をもう一杯いただけますか。"],
    2,
    "いただけますか politely asks to receive something. いかがですか offers it to someone, and さしあげます means you give it.",
  ),
  // ── N3 即時応答 ──
  n3(
    "N3-L11",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "M", text: "今日は本当にお世話になりました。" }],
      spokenOptions: true,
      optionVoice: "F",
    },
    ["はい、本当にお世話になりましたね。", "いいえ、こちらこそお世話をしました。", "いいえ、どういたしまして。またいつでもどうぞ。"],
    2,
    "He thanks her for her help. A natural reply declines the thanks: どういたしまして. Repeating お世話になりました back makes no sense here.",
  ),
  n3(
    "N3-L12",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "F", text: "この資料、明日までにコピーしておいてもらえる？" }],
      spokenOptions: true,
      optionVoice: "M",
    },
    ["はい、明日までにコピーしてもらいます。", "はい、わかりました。何部必要ですか。", "いいえ、コピーをお願いします。"],
    1,
    "〜てもらえる？ is a request to him. He accepts and asks how many copies (何部). してもらいます would mean someone else does it for him.",
  ),
  n3(
    "N3-L13",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "M", text: "雨、やみそうにないね。" }],
      spokenOptions: true,
      optionVoice: "F",
    },
    ["うん、晴れてきたね。", "よかった、もうやんだね。", "じゃあ、傘を買って帰ろうか。"],
    2,
    "やみそうにない = it doesn't look like it will stop raining. So the reply suggests buying an umbrella.",
  ),
  n3(
    "N3-L14",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "F", text: "先週貸した本、もう読み終わった？" }],
      spokenOptions: true,
      optionVoice: "M",
    },
    ["うん、貸してくれてありがとう。おもしろかったよ。", "うん、来週貸してあげるよ。", "ううん、まだ借りてないよ。"],
    0,
    "She lent him the book last week (貸した) and asks if he finished it. He did, and thanks her for lending it.",
  ),

  // ── N2 課題理解 ──
  n2(
    "N2-L01",
    "listening-task",
    {
      setup: "会社で女の人と男の人が話しています。",
      question: "男の人はこのあと何をしなければなりませんか。",
      lines: [
        { who: "F", text: "田中さん、来週の新製品の発表会のことなんだけど、会場の準備は進んでる？" },
        { who: "M", text: "はい、会場はもう押さえてあります。あとは招待状を出すだけです。" },
        { who: "F", text: "招待状ね。それ、出す前に部長に一度確認してもらって。前回、取引先の名前を間違えて大変だったでしょう。" },
        { who: "M", text: "そうでしたね。わかりました。" },
        { who: "F", text: "それと、当日配るパンフレット、印刷会社にはもう頼んだ？" },
        { who: "M", text: "はい、先週頼んであります。" },
        { who: "F", text: "じゃあ、それは大丈夫ね。" },
      ],
    },
    ["会場を予約する", "招待状を部長に見てもらう", "招待状を取引先に送る", "パンフレットの印刷を頼む"],
    1,
    "The venue is booked (押さえてあります) and the brochures are ordered. Before sending the invitations, he must have the department head check them.",
  ),
  n2(
    "N2-L02",
    "listening-task",
    {
      setup: "大学で男の学生と事務の人が話しています。",
      question: "男の学生はこのあとまず何をしますか。",
      lines: [
        { who: "M", text: "すみません、奨学金の申し込みをしたいんですが、締め切りはいつですか。" },
        { who: "F", text: "今月の二十日です。申込書と、成績証明書、それから推薦状が必要です。" },
        { who: "M", text: "成績証明書は、どこでもらえますか。" },
        {
          who: "F",
          text: "一階の機械で発行できますよ。推薦状は指導教員の先生に書いてもらってください。時間がかかることもありますから、まずそちらからお願いしたほうがいいですね。",
        },
        { who: "M", text: "わかりました。そうします。" },
      ],
    },
    ["申込書を書く", "成績証明書を発行する", "先生に推薦状を頼む", "事務室に書類を出す"],
    2,
    "The recommendation letter can take time, so she advises asking the professor for it first (まずそちらから). He agrees (そうします).",
  ),
  n2(
    "N2-L03",
    "listening-task",
    {
      setup: "電話で旅行会社の人と女の人が話しています。",
      question: "女の人はこのあと何をしますか。",
      lines: [
        { who: "M", text: "はい、さくら旅行でございます。" },
        { who: "F", text: "あの、来月の京都ツアーを予約した佐藤ですが、参加者を一人増やしたいんです。" },
        { who: "M", text: "佐藤様ですね。お調べします。……はい、まだお席がございます。追加の方のお名前と生年月日をいただけますか。" },
        { who: "F", text: "それが、今、手元にわからなくて。" },
        { who: "M", text: "では、ホームページの予約変更のページから入力していただくこともできます。今週中にお願いできれば、お席はお取りしておきます。" },
        { who: "F", text: "わかりました。じゃあ、そうします。" },
      ],
    },
    ["旅行会社に行って手続きをする", "もう一度電話をかけて名前を伝える", "別のツアーを予約する", "ホームページで追加の人の情報を入力する"],
    3,
    "She doesn't have the extra person's details at hand, so she'll enter them on the website's booking-change page within the week, as suggested.",
  ),
  // ── N2 ポイント理解 ──
  n2(
    "N2-L04",
    "listening-point",
    {
      setup: "男の人と女の人が話しています。",
      question: "女の人が引っ越しを決めた一番の理由は何ですか。",
      lines: [
        { who: "M", text: "引っ越すんだって？今のマンション、駅から近くて便利だったじゃない。" },
        { who: "F", text: "うん、便利だったんだけどね。来年から会社が郊外に移ることになって。" },
        { who: "M", text: "ああ、通勤が大変になるんだ。" },
        { who: "F", text: "そうなの。片道二時間近くかかるから、さすがに無理だと思って。家賃が少し安くなるのはうれしいけどね。" },
      ],
    },
    ["会社が遠くに移るから", "駅から遠くて不便だから", "家賃が高いから", "部屋が狭いから"],
    0,
    "Her office is moving to the suburbs and the commute would be nearly two hours each way. Lower rent is only a bonus, and her current flat is close to the station.",
  ),
  n2(
    "N2-L05",
    "listening-point",
    {
      setup: "男の人と女の人が新しい店について話しています。",
      question: "男の人はこの店の何が問題だと言っていますか。",
      lines: [
        { who: "F", text: "駅前にできたイタリアンのお店、行ってみた？" },
        { who: "M", text: "うん、先週行ったよ。料理はおいしかったし、値段も手ごろだったよ。" },
        { who: "F", text: "雰囲気は？" },
        { who: "M", text: "落ち着いていていいんだけど、とにかく料理が出てくるまでが長くてね。一時間近く待ったよ。昼休みに行くのはちょっと無理だな。" },
      ],
    },
    ["料理の味", "料理の値段", "店の雰囲気", "料理が出るまでの時間"],
    3,
    "Taste, price and atmosphere are all praised. The problem (とにかく…長くて) is the nearly one-hour wait for food.",
  ),
  n2(
    "N2-L06",
    "listening-point",
    {
      setup: "女の人と男の人が話しています。",
      question: "男の人はどうして会議に遅れましたか。",
      lines: [
        { who: "F", text: "珍しいね、会議に遅れるなんて。電車でも止まったの？" },
        { who: "M", text: "いや、電車は時間どおりだったんだけど、駅を出たところで道に迷っているお年寄りがいてね。" },
        { who: "F", text: "ああ、案内してあげたんだ。" },
        { who: "M", text: "うん。それで、そのまま目的地まで送っていったら、思ったより遠くて。" },
      ],
    },
    ["電車が止まったから", "自分が道に迷ったから", "お年寄りを案内していたから", "会場が変わったから"],
    2,
    "The trains ran on time. An elderly person was lost, and he walked them all the way to where they were going, which was farther than he expected.",
  ),
  // ── N2 概要理解 ──
  n2(
    "N2-L07",
    "listening-summary",
    {
      setup: "テレビで男の人が話しています。",
      question: "男の人は主に何について話していますか。",
      lines: [
        {
          who: "M",
          text: "最近、自分の車を持たずに、必要なときだけ車を借りるカーシェアリングを利用する人が増えています。車を持つと、駐車場代や保険料など、使わなくてもお金がかかります。一方、カーシェアリングなら、使った時間の分だけ払えばいいのです。ただ、休日などは予約が取りにくいこともあり、毎日車を使う人には向かないかもしれません。",
        },
      ],
      spokenOptions: true,
    },
    ["車を買うときの注意点", "駐車場代が高くなった理由", "カーシェアリングの良い点と問題点", "休日の車の予約の取り方"],
    2,
    "He gives the advantage of car sharing (pay only for the time you use) and its drawback (hard to book on holidays): its good and bad points.",
  ),
  n2(
    "N2-L08",
    "listening-summary",
    {
      setup: "講演会で女の人が話しています。",
      question: "女の人が一番伝えたいことは何ですか。",
      lines: [
        {
          who: "F",
          text: "皆さんは一日にどのくらい歩いていますか。健康のためには一日一万歩が理想だとよく言われますが、最近の研究では、七千歩程度でも十分な効果があることがわかってきました。大切なのは、無理をして一度にたくさん歩くことよりも、毎日続けることです。エレベーターではなく階段を使う、一つ前の駅で降りる、といった小さな工夫から始めてみてください。",
        },
      ],
      spokenOptions: true,
    },
    ["一日一万歩歩かなければならない", "毎日少しずつでも歩き続けることが大切だ", "階段を使うと足を痛める", "研究によって歩く効果は否定された"],
    1,
    "大切なのは…毎日続けること is her main point. She says 7,000 steps is enough, so 10,000 isn't required, and walking's benefits are confirmed, not denied.",
  ),
  // ── N2 即時応答 ──
  n2(
    "N2-L09",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "F", text: "部長、お先に失礼します。" }],
      spokenOptions: true,
      optionVoice: "M",
    },
    ["どうぞ、お先にいただきます。", "失礼しました。またお越しください。", "お疲れさま。気をつけて帰ってね。"],
    2,
    "お先に失礼します is said when leaving work before others. The usual reply is お疲れさま(でした).",
  ),
  n2(
    "N2-L10",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "M", text: "この企画、もう少し練ったほうがいいんじゃない？" }],
      spokenOptions: true,
      optionVoice: "F",
    },
    ["はい、練習してきました。", "そうですね。もう一度見直してみます。", "ええ、もう少しで終わりそうです。"],
    1,
    "企画を練る = to refine a plan. He suggests improving it, so she agrees to review it again. 練習 is a trap based on the shared kanji.",
  ),
  n2(
    "N2-L11",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "F", text: "明日の打ち合わせ、ずらしてもらうわけにはいかないかな。" }],
      spokenOptions: true,
      optionVoice: "M",
    },
    ["わかりました。何時ごろがよろしいですか。", "はい、明日はずっと会議室にいます。", "いいえ、打ち合わせには行けませんでした。"],
    0,
    "〜てもらうわけにはいかないかな is a polite request: could we move (ずらす) tomorrow's meeting? He agrees and asks what time suits her.",
  ),
  n2(
    "N2-L12",
    "listening-response",
    {
      setup: "",
      question: "最もよい返事はどれですか。",
      lines: [{ who: "M", text: "せっかく作ったのに、誰も食べてくれなかったよ。" }],
      spokenOptions: true,
      optionVoice: "F",
    },
    ["せっかくだから、食べてくれてよかったね。", "作らなくてもよかったのに、ありがとう。", "それは残念だったね。"],
    2,
    "せっかく…のに expresses disappointment: he went to the trouble of cooking but nobody ate. The natural reply is sympathy.",
  ),
];
