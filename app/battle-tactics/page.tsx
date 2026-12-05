import type { Metadata } from "next";
import Image from "next/image";
import { SiteLogo } from "@/components/site-logo";
import { battleTactics, tacticsReviewedOn } from "@/content/battle-tactics";
import { loadYouTubeTactics } from "@/lib/youtube-tactics";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "いま話題の戦術｜Poké Analytics",
  description: "ポケモンチャンピオンズで話題の戦術と関連するYouTube動画を、対戦形式とレギュレーションごとに紹介します。",
  alternates: { canonical: "https://poke-analytics.com/battle-tactics/" },
};

const formats = [
  { id: "singles", label: "シングル" },
  { id: "doubles", label: "ダブル" },
  { id: "unconfirmed", label: "形式未確認" },
] as const;

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  dateStyle: "medium",
  timeZone: "Asia/Tokyo",
});

export default async function BattleTacticsPage() {
  const snapshot = await loadYouTubeTactics();
  const listedTactics = snapshot?.tactics ?? battleTactics;
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto max-w-2xl px-4 py-7 sm:px-6 sm:py-12">
        <header className="mb-6">
          <SiteLogo compact />
          <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">いま話題の戦術</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">ポケモンチャンピオンズの戦術や構築を、関連するYouTube動画から探せます。</p>
          <p className="mt-2 text-xs text-slate-500">
            掲載内容の確認日 <time dateTime={tacticsReviewedOn}>{dateFormatter.format(new Date(tacticsReviewedOn))}</time>
          </p>
          {snapshot && (
            <p className="mt-1 text-xs text-slate-500">
              YouTubeの最終巡回日 <time dateTime={snapshot.checkedAt}>{dateFormatter.format(new Date(snapshot.checkedAt))}</time>
            </p>
          )}
        </header>

        <nav aria-label="対戦形式" className="mb-8 flex flex-wrap gap-2">
          {formats.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-blue-200 bg-white px-4 text-sm font-bold text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
              {label}
            </a>
          ))}
        </nav>

        <div className="space-y-9">
          {formats.map(({ id, label }) => {
            const tactics = listedTactics.filter((tactic) => tactic.format === id);
            const regulations = [...new Set(tactics.map((tactic) => tactic.regulation))];

            return (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
                <h2 id={`${id}-title`} className="text-xl font-black">{label}</h2>
                {regulations.map((regulation) => (
                  <div key={regulation} className="mt-3">
                    <h3 className="text-sm font-bold text-blue-800">レギュレーション {regulation}</h3>
                    <div className="mt-2 space-y-3">
                      {tactics.filter((tactic) => tactic.regulation === regulation).map((tactic) => (
                        <article key={tactic.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                          <h4 className="text-base font-black">{tactic.title}</h4>
                          {tactic.regulationEvidence === "inferred" && (
                            <p className="mt-1 text-xs text-slate-600">公開日からレギュレーションを推定</p>
                          )}
                          <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                            {[...tactic.videos].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn)).map((video) => (
                              <li key={video.youtubeId} className="pt-3">
                                <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} className="group flex items-start gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                                  <Image
                                    src={`https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`}
                                    alt=""
                                    width={320}
                                    height={180}
                                    unoptimized
                                    referrerPolicy="no-referrer"
                                    className="aspect-video w-24 shrink-0 rounded-md bg-slate-100 object-contain sm:w-32"
                                  />
                                  <span className="min-w-0">
                                    <span className="block break-words text-sm font-semibold leading-5 text-blue-800 group-hover:underline group-focus-visible:underline">
                                      {video.title}
                                    </span>
                                    <span className="mt-1 block text-xs leading-5 text-slate-600">
                                      {video.channel} · <time dateTime={video.publishedOn}>{dateFormatter.format(new Date(video.publishedOn))}</time>
                                    </span>
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            );
          })}
        </div>

        <footer className="mt-8 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">
          掲載順は使用率や勝率を示すものではありません。
        </footer>
      </div>
    </main>
  );
}
