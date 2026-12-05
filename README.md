# One-Sentence Moon Restaurant Review

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/toirant/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/toirant/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

Entry for the [make.fun bounty "One-Sentence Moon Restaurant Review"](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) — $2, 1st place takes all. Deadline: Sun Dec 6 2026, 20:45 UTC.

## The entry

One sentence, a restaurant review of the Moon written as if just eaten there:

> The crater-view table is worth the airlock queue: the regolith tasting menu is superb, the soup escapes its bowl in the low gravity, and though the bill comes itemised in oxygen, it remains the best meal on the Moon.

216 characters, one sentence. Verdict ("best meal on the Moon"), complaint (the soup escapes its bowl), recommendation (book the crater-view table), atmosphere (airlock queue, crater view, regolith menu), bill (itemised in oxygen). The joke turns on one idea: the Moon is a wonderful restaurant sabotaged by its own physics and by charging for the air you breathe.

## How it works

`node index.mjs` writes the sentence to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the sentence is 1–240 characters, not only whitespace, and exactly one sentence, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node index.mjs
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
