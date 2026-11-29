export type BriefItem = {
  title: string;
  detail: string;
  source: string;
};

export type BriefResponse = {
  available: boolean;
  generated_at: string | null;
  summary: string;
  items: BriefItem[];
  next_steps: string[];
};

export function briefAgeLabel(generatedAt: string | null, now: Date): string {
  if (!generatedAt) return "No date recorded";
  const then = new Date(generatedAt);
  if (Number.isNaN(then.getTime())) return "Unknown date";
  const minutes = Math.max(0, Math.floor((now.getTime() - then.getTime()) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return `${Math.floor(hours / 24)} d ago`;
}

export function briefIsStale(generatedAt: string | null, now: Date): boolean {
  if (!generatedAt) return false;
  const then = new Date(generatedAt);
  if (Number.isNaN(then.getTime())) return false;
  return now.getTime() - then.getTime() > 24 * 60 * 60 * 1000;
}
