# How strong the bots really are

Measured on 15 December 2026 with `tools/calibrate-bots.mjs` and `tools/calibrate-summary.mjs`.
Opponent: Stockfish 19 (lite, WASM) with `UCI_LimitStrength` at a fixed Elo (its minimum is 1320), 60 ms per move,
colours alternated. Bot against bot games place the levels below 1320.

## Results

| Bot | Engine | Rating shown | Evidence |
|---|---|---|---|
| Pip | built-in, depth 1 | about 350 | Loses to every other bot. Rough: far below Bishop. |
| Rook | built-in, depth 1 | about 500 | Beats Pip 93%, loses to everything else. Rough. |
| Knight | built-in, depth 2, no capture search | about 700 | Beats Rook 98%. Loses 11 of 12 to Bishop. Rough. |
| Nib | built-in, depth 2 + captures, noisy | about 950 | Scores 13% against Bishop (20 games). |
| Tam | built-in, depth 2 + captures, careful | about 1050 | Scores 21% against Bishop (12 games). |
| Bishop | built-in, depth 2 + captures | about 1300 | 50% against Stockfish 1320, 23% against 1500 (20 games each). |
| Queen | built-in, depth 3 + captures | about 1500 | 80% against Stockfish 1320, 43% against 1500, 23% against 1700. |
| Ilya, Noor, Rex, Nyx | Stockfish at 1700, 1950, 2250, 2550 | exact | The engine's own calibrated setting. |

## Limits of these numbers

- Stockfish's Elo scale is anchored to engine rating lists, not to human online ratings. Expect a human on Lichess
  to be a few hundred points different.
- Results from different opponent types do not add up exactly. Queen beats Bishop 93% of the time here (about +450),
  but against Stockfish the two are about 200 apart. Treat every built-in rating as plus or minus 150, and the three
  weakest as "beginner levels", not precise numbers. That is why the app shows `~` for them.
- 12 to 20 games per pairing is a small sample.
- The built-in engine's strength is set by a depth cap, a node cap and randomness, never by the clock, so it is the
  same on every phone.

## Redoing it

```bash
npm install stockfish --prefix /tmp/sf                      # the WASM engine, used here under Node
export STOCKFISH_DIR=/tmp/sf
node tools/calibrate-bots.mjs --level 5 --ref 1500 --games 20 > out/l5-r1500.jsonl
node tools/calibrate-bots.mjs --level 4 --vs-level 3 --games 20 > out/l4-v3.jsonl
ANCHORS=bot4=1300 node tools/calibrate-summary.mjs out/*.jsonl
```

Run at most three matches at a time and with `nice`: `xargs -P 3`. A shell loop that checks `jobs` inside a pipe starts
every match at once and makes the machine unusable.
