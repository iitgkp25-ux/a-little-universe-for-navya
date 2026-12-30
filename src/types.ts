export type Photo = {
  id: string;
  shape: "wide" | "tall";
  title: string;
  caption: string;
  date: string;
};

export type LoveReason = { title: string; note: string };

export type EnvelopeIcon = "rain" | "moon" | "smile" | "sleep" | "cloud" | "anchor" | "sun" | "flower";
export type OpenWhen = { icon: EnvelopeIcon; label: string; message: string[] };

export type SceneName = "sunset" | "movie" | "walk" | "explore" | "food" | "songs" | "pictures" | "stars";
export type DateIdea = { scene: SceneName; title: string; note: string };
