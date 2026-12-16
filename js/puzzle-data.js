// The puzzle library: about 25,000 real puzzles in shards by rating band (data/puzzles/), loaded only when needed.
// `data/puzzles/index.json` lists the bands and how many puzzles each theme has. The old `data/puzzles.json`
// (2,053 puzzles) is the fallback if the shards cannot be read.

let indexPromise = null;
const bands = new Map(); // file -> Promise<array>
let legacy = null;

async function getJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

export function loadIndex() {
  if (!indexPromise) {
    indexPromise = getJson("data/puzzles/index.json").catch(async () => {
      // Fallback: one list, treated as a single band.
      legacy = await getJson("data/puzzles.json").then((data) => (Array.isArray(data) ? data : data.puzzles || []));
      const counts = {};
      for (const puzzle of legacy) for (const theme of puzzle.themes) counts[theme] = (counts[theme] || 0) + 1;
      return { version: 0, total: legacy.length, themes: Object.keys(counts), themeCounts: counts, bands: [{ min: 0, max: 9999, file: "legacy", count: legacy.length }] };
    });
  }
  return indexPromise;
}

function loadBand(band) {
  if (band.file === "legacy") return Promise.resolve(legacy || []);
  if (!bands.has(band.file)) {
    bands.set(band.file, getJson(`data/puzzles/${band.file}`).catch(() => []));
  }
  return bands.get(band.file);
}

/** Every puzzle with a rating from `min` to `max` (inclusive), loading the shards that overlap that range. */
export async function puzzlesBetween(min, max) {
  const index = await loadIndex();
  const wanted = index.bands.filter((band) => band.max >= min && band.min <= max);
  const lists = await Promise.all(wanted.map(loadBand));
  const out = [];
  for (const list of lists) for (const puzzle of list) if (puzzle.rating >= min && puzzle.rating <= max) out.push(puzzle);
  return out;
}

/** The ratings the library covers. */
export async function ratingRange() {
  const index = await loadIndex();
  return { min: Math.min(...index.bands.map((band) => band.min)), max: Math.max(...index.bands.map((band) => band.max)) };
}

/** How many puzzles carry a theme (from the index, nothing is loaded). */
export async function themeCount(theme) {
  const index = await loadIndex();
  return index.themeCounts[theme] || 0;
}

export async function themeCounts() {
  return (await loadIndex()).themeCounts;
}

export async function totalPuzzles() {
  return (await loadIndex()).total;
}
