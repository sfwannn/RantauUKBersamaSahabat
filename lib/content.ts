import raw from "@/data/content.json";

// content.json is the single source of truth for all copy.
export const content = raw;
export type Content = typeof raw;
