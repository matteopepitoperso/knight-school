# Puzzle dataset

Sharded puzzle data for Knight School, built from the Lichess puzzle database
(`lichess_db_puzzle.csv.zst`, https://database.lichess.org/#puzzles), downloaded 2026-12-16
(about 311 MB compressed, 6.2 million puzzles).

## Files

- `index.json`: `{"version":1,"total":N,"themes":[...],"themeCounts":{...},"bands":[{"min","max","file","count","bytes"}]}`
- `p-0500.json`, `p-0700.json`, ... `p-2700.json`: one shard per 200 rating points, each a compact JSON array sorted by rating then id.

## Puzzle schema

```
{"id":"15cjE","fen":"...","moves":"e1g1 d7e5 e2e5 d8d3","rating":900,"themes":["discoveredAttack"]}
```

`moves` is the Lichess UCI move list. The first move is the opponent's move, played on `fen`
to reach the puzzle position. The remaining moves alternate solver, opponent, solver...
`themes` only holds themes from the app's own list, in a stable order.

## How it was built

`node tools/build-puzzles.mjs <path-to-lichess_db_puzzle.csv.zst>` (run from the repo root;
uses the `zstd` CLI if installed, else Node 22 `zlib.createZstdDecompress()`). The file is
streamed, never loaded in memory.

Filters: Popularity >= 85, NbPlays >= 300, RatingDeviation <= 90, rating 500 to 2800,
2 to 10 plies (including the first opponent move), at least one theme left after keeping only
the app's themes. Each kept puzzle is validated with `vendor/chess.js`: the FEN loads, the side
not to move is not in check, and every move is legal. Failures are dropped.

Balance: per 100-point band, up to 1,100 puzzles. First up to 40 per theme (rarest themes first,
highest Popularity first), then filled by popularity. Selection is deterministic
(ties broken by NbPlays, then id). Some rare themes are thin in some bands (for example
`equality` above 1300, `smotheredMate` and `mateIn1` at the top) because Lichess has few.

## License

The Lichess puzzle database is released under CC0 (public domain).
