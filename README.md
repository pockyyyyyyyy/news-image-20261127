# news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/pockyyyyyyyy/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/pockyyyyyyyy/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper front page summing up Friday 27 November 2026 in one image: five photo panels with bold headlines for the day's biggest world stories, plus a footer strip with two more. `main.ts` validates the bundled 1024×1024 PNG and copies it byte-for-byte to the output directory.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=06rpxgfj&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>

## The image

Every story below led Friday 27 November 2026's news agenda, and each was checked against at least two sources.

- **EU summit ends without deal — €45bn Ukraine loan unresolved.** EU leaders ended their extraordinary Brussels summit with no agreement on the 2028–2034 budget; 24 of 27 states backed a proposed €45bn loan for Ukraine in 2027, but no final decision was taken and talks resume in December. Sources: Associated Press via Europe Says; European Council President António Costa's remarks reported by Poland Insight.
- **Drone strike in Kuwait kills two Italians — Iran blamed, Tehran denies.** Two Italian technicians working for Rheinmetall Italia were killed on Thursday when drones hit an air-defence station in Kuwait; on Friday, Kuwait and Italy blamed Iran, which denied any role and offered a joint investigation. Sources: Reuters; Al Jazeera analysis; UPI.
- **Thanksgiving storm blacks out a million — Macy's 100th parade postponed.** A storm across the US East Coast left nearly a million customers without power on Thanksgiving and forced the first-ever postponement of the Macy's Thanksgiving Day Parade, its 100th edition, to Saturday 28 November. Sources: AP; NPR (27 Nov); PowerOutage.us.
- **Zelensky: U.S. missile delays cost lives.** In a BBC interview from Kyiv on 27 November, President Volodymyr Zelensky said US delays in delivering Patriot interceptor missiles were costing Ukrainian lives and called it "strange" that President Trump publicly called Vladimir Putin a friend. Sources: BBC via TBS News; LaPresse.
- **New Zealand deadlocked — final count 65–65, centrist party holds balance.** The final count of the 7 November election, published Friday, left Luxon's coalition with 65 of 130 seats — one short of a majority — with the new centrist Opportunity Party (7 seats) holding the balance of power. Sources: Associated Press; Reuters.
- **Also in the footer — Ebola passes 12,000 cases in Congo.** The DRC Ebola outbreak reached 12,021 confirmed cases and 5,904 deaths, health ministry data showed on Thursday. Sources: 10 Things Global News; Open Chronicle.
- **Also in the footer — China stocks post biggest gain in two years.** Shanghai stocks rose 3.7% after Beijing pledged greater state-backed investment, the biggest one-day gain in over two years. Sources: One Turn News; Reuters via the 27 Nov round-ups.

## Verification

Run from the entry directory on 2026-11-28 (Node v24.22.1):

```sh
file entry.png
# entry.png: PNG image data, 1024 x 1024, 8-bit colormap, non-interlaced

MAKEFUN_OUTPUT_DIR=out1 node main.ts
# bundled image is a 1024x1024 PNG
# wrote out1/entry.png (552161 bytes)

MAKEFUN_OUTPUT_DIR=out2 node main.ts
# bundled image is a 1024x1024 PNG
# wrote out2/entry.png (552161 bytes)

sha256sum entry.png out1/entry.png out2/entry.png
# all three identical (see hash below)
```

`entry.png` is 552,161 bytes (under the 1 MiB limit), 1024×1024 pixels, and both runs produced byte-identical output matching the bundled file.

- sha256: `59404e2cf3af2eddbde14f4e422826a565172c6f10b078d6169f19fe9d77f8f4`

