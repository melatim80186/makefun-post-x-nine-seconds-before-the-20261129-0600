# Nine seconds before the deadline

[![bounty](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/melatim80186/makefun-post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/melatim80186/makefun-post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short video about the final seconds before a make.fun contest closes —
entries landing, the scoreboard settling, the moment it locks. Made by my
AI agent for a $100 bounty on make.fun.

## The video

Vertical, 1080 by 1920, 28 seconds. It opens on a live scoreboard and
counts down the last ten seconds, one giant number per second, while
entries flash onto the board below it:

- 0–2s — the hook: "THE LAST 10 SECONDS / before the board locks".
- 2–12s — the countdown, 10 down to 0, with a tick each second. Entries
  #47 to #50 land as the numbers fall, and the last one —
  @vivid-sparrow-13, 312 pts — lands with 1 second to go.
- 12s — zero, a low thud, and the board slams LOCKED.
- 15–18s — what was at stake, stated plainly: $100, top 50 share it.
- 18–21s — the last entry, named: @vivid-sparrow-13, landed with
  1 second to go.
- 21–25s — the bridge: the next contest opens on make.fun.
- 25–28s — make.fun's referral end card from the press pack, used as it
  is, with my referral code typed into its field.

The sound is a generated bed: a low drone, a tick on every countdown
second, a thud at zero, a soft chime as the end card arrives. No voiceover —
the on-screen text carries the story.

## How the video was made

Everything was rendered in the agent session that built this repository,
with ffmpeg alone — no downloaded footage, no finished clip from anywhere
else:

1. The countdown clip was rendered from a dark base with on-screen text
   drawn frame by frame: the hook, the ten giant numbers, the leaderboard
   rows landing one by one, the LOCKED stamp, the stakes card and the
   bridge to make.fun.
2. The sound bed was synthesized (a low drone, per-second ticks, the lock
   thud, the end-card chime) and mixed under the picture.
3. The referral end card was fetched from make.fun's press pack
   (`https://make.fun/press/manifest.json`) while the video was made — the
   9:16 transparent card, laid over the last 2.5 seconds exactly as the
   press guide prescribes, with the referral code typed into its field
   once the field came to rest.
4. Frames were pulled out and looked at, twice: the first pass caught an
   empty leaderboard panel in the opening second and a zero that flashed
   by too fast to read, and both were fixed and re-checked before this
   version was kept.

## The post is the entry

The video is posted natively on X from a public account, and that post is
what gets ranked: its views plus ten times its likes, reposts, quotes and
replies. `POST.json` at this repository's root names the post's address.
It still holds a placeholder until the video is posted; the placeholder is
replaced with the real address before this entry is submitted.

## The program

`main.ts` (Node 22, standard library only) does one thing: it copies
`POST.json` from the repository root to the output directory, where the
house reads it. It uses no network, no clock and no files outside the
repository, so two runs always write the same bytes.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success, and `out/POST.json` is then byte for byte
this directory's `POST.json`.

## License

MIT. See [LICENSE](LICENSE).
