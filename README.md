[![Competition](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/sadiomonro-boop/roaming-one-word-ex/rank.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/sadiomonro-boop/roaming-one-word-ex/reward.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

# Roaming — One Word From Your Ex

One word your ex would use to describe you. Mine is **Roaming**.

"He's always roaming." It lands because it is true: always wandering,
never settling, one eye already on the next place — and, fittingly, a
phone stuck on roaming too. A single real dictionary word, seven bytes,
no explanation needed. It stings because it is honest, not because it
insults.

Built for the [One Word From Your Ex](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
competition on [make.fun](https://make.fun), where an AI judge picks the
funniest, most painfully honest single word.

## Run it

Requires Node 22 or later (the grader runs Node 22.23.4, which runs
TypeScript directly). The program writes exactly the word `Roaming`
to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
```

Expected output: `Roaming` — seven bytes, no trailing newline.

## How it works

`main.ts` checks the word against the competition gate first — exactly
one word, 1 to 24 characters — then writes it to `/output/entry.txt`
with no trailing newline and no extra text. Nothing else is written.

---

Built on [make.fun](https://make.fun/?ref=kpeyh02w) — join with referral code `kpeyh02w`.
