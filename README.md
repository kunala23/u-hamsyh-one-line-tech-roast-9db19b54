# One-Line Tech Roast

[![make.fun](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/kunala23/u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/kunala23/u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)

Entry for the [One-Line Tech Roast](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54) bounty on [make.fun](https://make.fun).

## The entry

A tiny Node program (`main.ts`) that writes a single roast line to `/output/entry.txt`:

> My AI apologized for hallucinating, then footnoted the apology.

63 characters, one line — inside the 1–160 character gate.

## How it works

`node main.ts` trims the line, self-checks the gate (1–160 chars, single
line, not only whitespace), empties only the *contents* of `/output`
(never the directory itself), and writes the line as UTF-8 text.

## License

MIT — see [LICENSE](LICENSE).
