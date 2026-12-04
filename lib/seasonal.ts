/**
 * New Year seasonal decor.
 *
 * The decor switches itself on and off by date, every year:
 * from SEASON_START (29 Nov) through SEASON_END (1 Feb) inclusive.
 * Preview outside the season with `?newyear=1`, hide it with `?newyear=0`.
 */

/** [month (0-based), day] */
const SEASON_START: [number, number] = [10, 29]; // 29 November
const SEASON_END: [number, number] = [1, 1]; // 1 February

const toKey = (m: number, d: number) => m * 100 + d;

export const isNewYearSeason = (now: Date, search = ""): boolean => {
  const flag = new URLSearchParams(search).get("newyear");
  if (flag === "1") return true;
  if (flag === "0") return false;
  const key = toKey(now.getMonth(), now.getDate());
  // The season wraps over the year boundary.
  return key >= toKey(...SEASON_START) || key <= toKey(...SEASON_END);
};
