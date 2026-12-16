# lighthouse-log-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mfzan/lighthouse-log-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/mfzan/lighthouse-log-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Last Lighthouse Log** — a spot-the-difference mystery. Keeper Maren logged the same coast twice a day for forty years; on the last page she wrote: *"Everything changes. Find it all, and the light is yours."* Six hand-painted coastal scenes (Lighthouse Rock, Salt Harbour, The Evening Ferry, Tide Pools, Signal Station, Storm Cove) are each shown at two logbook times, with 48 differences total — and every difference you find is written into the keeper's journal as a clue. Three modes (Logbook story, Storm Watch timed, Zen), a brass magnifier, hints, lives, streaks and score, keyboard ring + Enter, synthesized WebAudio (gull cries, harbour bells), and original procedural canvas art — no images, no network, no libraries.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
python3 -m http.server 8080 --directory game          # then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mfzan&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
