import type { Metadata } from "next";
import Image from "next/image";
import { SiteLogo } from "@/components/site-logo";
import { battleTactics, tacticsReviewedOn } from "@/content/battle-tactics";
import { loadYouTubeTactics } from "@/lib/youtube-tactics";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "いま話題の戦術｜Poké Analytics",
  description: "ポケモンチャンピオンズで話題の戦術と関連するYouTube動画を、レギュレーションと対戦形式が分かるタグ付きで紹介します。",
  alternates: { canonical: "https://poke-analytics.com/battle-tactics/" },
};

const formatTags = {
  singles: { label: "シングル", color: "bg-blue-50 text-blue-800" },
  doubles: { label: "ダブル", color: "bg-violet-50 text-violet-800" },
};

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "medium",
  timeZone: "Asia/Tokyo",
});

export default async function BattleTacticsPage() {
  const snapshot = await loadYouTubeTactics();
  const listedTactics = snapshot?.tactics ?? battleTactics;
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto max-w-2xl px-3 py-4 sm:px-5 sm:py-6">
        <header className="mb-3">
          <SiteLogo compact />
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">いま話題の戦術</h1>
          <p className="mt-1 flex flex-wrap gap-x-3 text-xs leading-5 text-slate-600">
            <span>掲載内容の確認日 <time dateTime={tacticsReviewedOn}>{dateFormatter.format(new Date(tacticsReviewedOn))}</time></span>
            {snapshot && (
              <span>YouTubeの最終巡回日 <time dateTime={snapshot.checkedAt}>{dateFormatter.format(new Date(snapshot.checkedAt))}</time></span>
            )}
          </p>
        </header>

        <div className="space-y-2">
          {listedTactics.map((tactic) => {
            const formatTag = tactic.format === "unconfirmed" ? null : formatTags[tactic.format];
            const [latestVideo, ...otherVideos] = [...tactic.videos].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
            return (
              <article key={tactic.id} className="rounded-xl border border-slate-200 bg-white px-3 py-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {!tactic.id.startsWith("youtube-") && <h2 className="text-sm font-bold">{tactic.title}</h2>}
                  <div className="flex flex-wrap items-center gap-1 text-xs font-semibold">
                    <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-slate-700">
                      {tactic.regulation}
                      {tactic.regulationEvidence === "inferred" && "（公開日から推定）"}
                    </span>
                    {formatTag && (
                      <span className={`rounded-full px-1.5 py-0.5 ${formatTag.color}`}>{formatTag.label}</span>
                    )}
                  </div>
                </div>
                {latestVideo && <VideoRow video={latestVideo} />}
                {otherVideos.length > 0 && (
                  <details>
                    <summary className="w-fit cursor-pointer rounded px-2 py-1 text-xs font-semibold text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600">
                      ほか{otherVideos.length}本の動画
                    </summary>
                    <ul className="divide-y divide-slate-100">
                      {otherVideos.map((video) => <li key={video.youtubeId}><VideoRow video={video} /></li>)}
                    </ul>
                  </details>
                )}
              </article>
            );
          })}
        </div>

        <footer className="mt-4 border-t border-slate-200 pt-2 text-xs leading-5 text-slate-600">
          掲載順は使用率や勝率を示すものではありません。
        </footer>
      </div>
    </main>
  );
}

type TacticVideo = (typeof battleTactics)[number]["videos"][number];

function VideoRow({ video }: { video: TacticVideo }) {
  return (
    <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} className="group flex min-h-11 items-center gap-2 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-blue-600">
      <Image
        src={`https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`}
        alt=""
        width={320}
        height={180}
        unoptimized
        referrerPolicy="no-referrer"
        className="aspect-video w-16 shrink-0 rounded bg-slate-100 object-contain sm:w-20"
      />
      <span className="min-w-0">
        <span className="line-clamp-2 break-words text-sm font-semibold leading-5 text-blue-800 group-hover:underline group-focus-visible:underline" title={video.title}>
          {video.title}
        </span>
        <span className="block text-xs leading-4 text-slate-600">
          {video.channel} · <time dateTime={video.publishedOn}>{dateFormatter.format(new Date(video.publishedOn))}</time>
          {video.regulationEstimated && " · レギュレーション推定"}
        </span>
      </span>
    </a>
  );
}
