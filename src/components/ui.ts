/**
 * One visual rule for the whole site: anything you can click is blue (the accent);
 * anything static (tags, number tiles, info cards) is neutral and never blue.
 */
const base =
  "inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors";

/** Main call to action: solid blue. */
export const btnPrimary = `${base} bg-accent text-paper shadow-sm hover:opacity-90`;

/** Secondary action: blue outline and text, light blue fill on hover. */
export const btnSecondary = `${base} border border-accent/50 bg-surface text-accent hover:border-accent hover:bg-accent-soft`;

/** A whole card that is a link: blue border, light blue fill on hover. */
export const linkCard =
  "group block rounded-xl border border-accent/35 bg-surface p-4 transition-colors hover:border-accent hover:bg-accent-soft";

/** Inline text link: blue and underlined. */
export const textLink =
  "font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";

/** Static information tile (numbers, facts): flat tint, no border, no hover. */
export const statTile = "rounded-lg bg-ink/[0.04] px-3 py-2.5";

/** Static information card: neutral border, no hover. */
export const infoCard = "rounded-xl border border-line bg-surface";
