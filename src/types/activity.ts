export type ActivityTone = "blue" | "emerald" | "gold" | "amber" | "red" | "navy";

export type Activity = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  actor: string;
  tone: ActivityTone;
};
