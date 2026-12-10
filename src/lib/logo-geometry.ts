// Logo geometry for the head-office artwork (Dec 2026). Supersedes CROP in logo-paths.ts.
// Frame: 4096 x 2104 artwork, y down.

// Slanted vertical bars framing SOUTH ASIA, drawn outside the flipped group.
export const BARS = [
  "210,1772 298,1772 230,1978 142,1978",
  "3586,1772 3670,1772 3602,1978 3518,1978",
] as const;

// Crop boxes [x, y, width, height]; full and wordmark are widened to include the left bar.
export const CROP = {
  full: [130, 40, 3878, 1970],
  mark: [190, 40, 3818, 1272],
  shield: [2843, 57, 1147, 1238],
  wordmark: [130, 1287, 3582, 715],
  markOnly: [208, 57, 3782, 1238],
} as const;
