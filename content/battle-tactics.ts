export const tacticsReviewedOn = "2026-12-05";

type TacticVideo = {
  youtubeId: string;
  title: string;
  channel: string;
  publishedOn: string;
  regulationEstimated?: boolean;
};

type BattleTactic = {
  id: string;
  title: string;
  format: "singles" | "doubles" | "unconfirmed";
  regulation: string;
  regulationEvidence: "explicit" | "inferred";
  videos: TacticVideo[];
};

export const battleTactics: BattleTactic[] = [
  {
    id: "anger-point-psych-up",
    title: "いかりのつぼ＋じこあんじ",
    format: "doubles",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "KU6kF9a0ANU",
        title: "神アプデのお陰で攻撃最大を量産するロマンギミックパーティ〖ポケモンチャンピオンズ〗〖ゆっくり実況〗〖ダブルバトル〗",
        channel: "パデック",
        publishedOn: "2026-12-04",
      },
    ],
  },
  {
    id: "doubles-mega-heatran",
    title: "メガヒードラン軸",
    format: "doubles",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "8MIdd1iYd0U",
        title: "〖つえええええ！〗700族を本気で活かした新型 \"メガヒードラン\" で無双します〖ポケモンチャンピオンズ/ダブルバトル〗",
        channel: "アルカナ/alcana",
        publishedOn: "2026-12-04",
      },
    ],
  },
  {
    id: "bulky-mega-latias",
    title: "耐久型メガラティアス",
    format: "singles",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "vS2qE4HDe-g",
        title: "〖これが700族〗元々高かった種族値が更に強化されて相手を詰ませまくる『メガラティアス』この耐久やばいわ。〖ポケチャン〗",
        channel: "くろこ",
        publishedOn: "2026-12-03",
      },
    ],
  },
  {
    id: "mega-tatsugiri-singles",
    title: "メガシャリタツ軸",
    format: "singles",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "7cyxuhstei8",
        title: "新解禁『メガシャリタツ』←最強級の新特性もらって、回らないお寿司すぎる〖ポケモンチャンピオンズ〗",
        channel: "ライバロリ",
        publishedOn: "2026-12-02",
      },
    ],
  },
  {
    id: "battle-bond-greninja",
    title: "きずなへんげゲッコウガ",
    format: "unconfirmed",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "ElUXXaaAZxQ",
        title: "誰にも止められない新特性「きずなへんげ」ゲッコウガを使う〖ポケモンチャンピオンズ〗",
        channel: "ライバロリ",
        publishedOn: "2026-12-04",
      },
    ],
  },
  {
    id: "disruption-gliscor",
    title: "搦め手型グライオン",
    format: "unconfirmed",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "MzIbd5fqpLQ",
        title: "バカが考えたポケモン『害悪型グライオン』が解禁‼️←これ使えるのマズくねーか？〖ポケモンチャンピオンズ〗",
        channel: "ライバロリ",
        publishedOn: "2026-12-04",
      },
    ],
  },
  {
    id: "gliscor-without-sub-protect",
    title: "みがわり・まもるに頼らないグライオン",
    format: "unconfirmed",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "HYm3o8KXj3M",
        title: "みがまもに頼らないグライオンを開拓するのが鍵になりそう新環境ランクマ〖ポケモンチャンピオンズ〗",
        channel: "シグマ*ポケモン",
        publishedOn: "2026-12-04",
      },
    ],
  },
  {
    id: "md-doubles-team-cores",
    title: "M-Dダブルの構築軸考察",
    format: "doubles",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "eqCvDRCJbis",
        title: "These Cores WILL DOMINATE Pokémon Champions!",
        channel: "GonkasVGC",
        publishedOn: "2026-12-02",
      },
    ],
  },
  {
    id: "latias-mega-mawile",
    title: "ラティクチ（ラティアス＋メガクチート）",
    format: "unconfirmed",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "D1YDuCqRYps",
        title: "『ラティアス×メガクチート』、チャンピオンズ新環境を破壊する最強コンビです。神相性×㊙技採用で簡単爆勝ちの最強サイクルが令和に復活！！！[ポケモンチャンピオンズ]",
        channel: "おちあいと",
        publishedOn: "2026-12-04",
      },
    ],
  },
  {
    id: "mega-heatran-gliscor",
    title: "メガヒードラン＋グライオン",
    format: "unconfirmed",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "k-5m1S8vgnQ",
        title: "『メガヒードラン×グライオン』、チャンピオンズ新環境で激熱の最強コンビです。神相性×最強特性解禁で相手の構築全破壊！！！[ポケモンチャンピオンズ]",
        channel: "おちあいと",
        publishedOn: "2026-12-03",
      },
    ],
  },
  {
    id: "singles-mega-heatran",
    title: "メガヒードラン軸",
    format: "singles",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "UFr66attB0k",
        title: "〖天才〗『メガヒードラン』の一番強い型、発見しました！！！〖ポケモンチャンピオンズ〗",
        channel: "ライバロリ",
        publishedOn: "2026-12-03",
      },
      {
        youtubeId: "1eWt6_NpxrI",
        title: "〖注目株〗期待の新人『メガヒードラン』を早速使ってみた感想はまさかの……。〖ポケモンチャンピオンズ〗",
        channel: "シグマ*ポケモン",
        publishedOn: "2026-12-03",
      },
    ],
  },
  {
    id: "mega-heatran-aurora-veil",
    title: "メガヒードラン＋オーロラベール",
    format: "doubles",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "quBeoL17UP4",
        title: "I won a LOT of games with Mega Heatran",
        channel: "CybertronVGC",
        publishedOn: "2026-12-03",
      },
    ],
  },
  {
    id: "dondozo-tatsugiri-costar-flamigo",
    title: "ヘイラッシャ＋どくどくだまシャリタツ＋きょうえんカラミンゴ",
    format: "doubles",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "pkSoQKxFR34",
        title: "Toxic Orb Tatsugiri + Dondozo's Bestie sweeps Regulation MD! Pokemon Champions VGC Regulation M-D",
        channel: "BlindJon",
        publishedOn: "2026-12-02",
      },
    ],
  },
  {
    id: "scarf-latios",
    title: "こだわりスカーフ・ラティオス",
    format: "singles",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "IEFcfWhkLk0",
        title: "レギュM-Dで追加された『ラティオス』が強すぎる！！『こだわりスカーフ』＆『ラスターパージ』の最強コンボがぶっ壊れ性能ですｗｗ〖ポケモンチャンピオンズ〗",
        channel: "柊みゅうのゲーム実況",
        publishedOn: "2026-12-02",
      },
    ],
  },
  {
    id: "regidrago",
    title: "レジドラゴ軸",
    format: "doubles",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "mQlaATpDVCQ",
        title: "【レジドラゴ】レギュレーションmd来たぞ！！！！色々使う！！【ポケモンチャンピオンズ】【ダブルバトル】",
        channel: "じーん",
        publishedOn: "2026-12-02",
      },
    ],
  },
  {
    id: "toxic-boost-zangoose",
    title: "どくぼうそうザングース",
    format: "unconfirmed",
    regulation: "M-D",
    regulationEvidence: "explicit",
    videos: [
      {
        youtubeId: "HZrnwz41j0M",
        title: "レギュM-Dで毒暴走ザングースが超強化されたらしいのでランクマ配信〖ポケモンチャンピオンズ〗",
        channel: "しぇいどch",
        publishedOn: "2026-12-02",
      },
      {
        youtubeId: "EDRPfy6Wywk",
        title: "〖実況〗突然のどくぼうそう強化で世界を沸かせた「ザングース」の火力がマジでヤバイｗｗｗ〖ポケモンチャンピオンズ〗",
        channel: "シンのたわむれるチャンネル",
        publishedOn: "2026-12-04",
      },
      {
        youtubeId: "5gzDurrvxg4",
        title: "〖M-D開幕〗特性の大幅強化で『ザングース』がチャンピオンズ最高火力を出せるようになった件〖ポケモンチャンピオンズ〗",
        channel: "いろは / いろっちゃんねる",
        publishedOn: "2026-12-03",
      },
    ],
  },
  {
    id: "specs-latios",
    title: "こだわりメガネ・ラティオス",
    format: "singles",
    regulation: "M-D",
    regulationEvidence: "inferred",
    videos: [
      {
        youtubeId: "7ZXQ8MR0cV0",
        title: "〖遂に解禁された注目枠〗超火力すぎて受けを絶対に許さない『ラティオス』再び最強環境戻ってきたわ。〖ポケチャン〗",
        channel: "くろこ",
        publishedOn: "2026-12-02",
      },
    ],
  },
];
