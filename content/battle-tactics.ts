export const tacticsReviewedOn = "2026-12-05";

type TacticVideo = {
  youtubeId: string;
  title: string;
  channel: string;
  publishedOn: string;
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
    format: "unconfirmed",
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
