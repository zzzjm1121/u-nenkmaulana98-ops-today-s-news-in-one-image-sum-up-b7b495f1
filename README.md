# Today's News in One Image — Sunday 6 December 2026

A newspaper front page summing up Sunday 6 December 2026's world news, built for the make.fun competition `u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1`.

## The image

Masthead: **ONE DAY — SUNDAY 6 DECEMBER 2026, THE WORLD IN ONE PAGE**.

Lead story — **Five tankers ablaze in the Strait of Hormuz**: explosions and fires break out aboard five oil tankers as Gulf tensions soar.

Six further stories:

1. **Saudi jets hit back as Houthis threaten Riyadh** — the coalition downs a missile bound for the Saudi capital.
2. **Trump: execution was justice** — the President defends the Fort Hood firing squad.
3. **Lula has lesion removed** — Brazil's president undergoes surgery on a cancerous skin spot.
4. **Gaza floods swamp tents** — rising water raises disease fears for displaced families.
5. **19 die in India stampede** — crowd crush at a public event.
6. **Japan plans $18.8bn family aid** — Tokyo weighs yearly household support.

Also: FBI warns AI is automating cyberattacks · Kim returns to North Korea after China trip · US agent shoots man in Texas.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) writes the front page in `front-page.jpg` to `$MAKEFUN_OUTPUT_DIR/entry.png`, byte for byte, and verifies the copy (JPEG magic, 1 MiB cap, 1024×1024 cap). No network, no randomness: repeated runs produce identical output.
