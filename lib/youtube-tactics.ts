import { battleTactics } from "@/content/battle-tactics";

const snapshotUrl = "https://github.com/ryotryo/pokemon/releases/download/youtube-tactics-data/youtube-tactics.json";
const maxSnapshotAge = 7 * 24 * 60 * 60 * 1000;
type Video = (typeof battleTactics)[number]["videos"][number];

export async function loadYouTubeTactics() {
  try {
    const response = await fetch(snapshotUrl, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const snapshot = await response.json();
    const age = Date.now() - Date.parse(snapshot?.checkedAt);
    if (!Number.isFinite(age) || age < 0 || age >= maxSnapshotAge || !Array.isArray(snapshot?.videos)) return null;

    const published = new Set(battleTactics.flatMap(tactic => tactic.videos.map(video => video.youtubeId)));
    const byTactic = new Map<string, Video[]>();
    const recent: typeof battleTactics = [];
    for (const video of snapshot.videos) {
      if (typeof video?.youtubeId !== "string" || !/^[\w-]{11}$/.test(video.youtubeId) || published.has(video.youtubeId)) continue;
      if (typeof video.title !== "string" || !video.title || typeof video.channel !== "string" || !video.channel) continue;
      if (typeof video.publishedOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(video.publishedOn) || !Number.isFinite(Date.parse(video.publishedOn))) continue;
      const item: Video = { youtubeId: video.youtubeId, title: video.title, channel: video.channel, publishedOn: video.publishedOn, regulationEstimated: video.regulationEstimated === true };
      if (video.tacticId === null) {
        recent.push({
          id: `youtube-${item.youtubeId}`,
          title: item.title,
          format: video.format === "singles" || video.format === "doubles" ? video.format : "unconfirmed",
          regulation: "M-D",
          regulationEvidence: item.regulationEstimated ? "inferred" : "explicit",
          videos: [item],
        });
      } else {
        if (!battleTactics.some(tactic => tactic.id === video.tacticId && tactic.format !== "unconfirmed")) continue;
        const items = byTactic.get(video.tacticId) ?? [];
        items.push(item);
        byTactic.set(video.tacticId, items);
      }
      published.add(video.youtubeId);
    }

    return {
      checkedAt: snapshot.checkedAt as string,
      tactics: [...recent, ...battleTactics.map(tactic => ({
        ...tactic,
        videos: [...tactic.videos, ...(byTactic.get(tactic.id) ?? [])],
      }))],
    };
  } catch {
    return null;
  }
}
