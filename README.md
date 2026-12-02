# Cutest Kitten Picture Showdown

[![make.fun bounty](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Cm11w/cutest-kitten-picture/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/Cm11w/cutest-kitten-picture/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

An entry for the make.fun [**Cutest Kitten Picture Showdown** bounty](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115): one
AI-generated kitten picture, judged two at a time for warmth first and craft
second.

The picture: a tiny orange tabby kitten in warm morning grass, huge amber
eyes lifted in wonder at a pale butterfly hovering by its ear, one paw
raised toward it — a small moment of first discovery, readable in a second.

## How it works

`main.ts` (Node 22, no dependencies, no network) copies the bundled
`kitten.png` byte-for-byte to `/output/entry.png`, after checking the asset
is a whole PNG within the gate's 1 MiB cap. Every run writes identical
bytes: 1024×1024 PNG, 435,683 bytes.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
