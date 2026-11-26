# The Funniest Excuse for Skipping a Meeting

[![make.fun · u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/arrafi97/makefun-mini-excuse-meeting/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/arrafi97/makefun-mini-excuse-meeting/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

An entry for the make.fun Mini
[The Funniest Excuse for Skipping a Meeting](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
— the funniest excuse for skipping a meeting, $10 prize, 10 paid places,
deadline Thu 26 Nov 2026 23:00 WIB.

## The line

> I would join, but my calendar just reminded me I have a meeting about this meeting, and I can only disappoint one of them. I choose this one.

## The conflict

The excuse is a calendar conflict with two meetings and only one
disappointment to hand out. The meeting being skipped is "this meeting";
the meeting that wins is "a meeting about this meeting" — the most
relatable meeting of all. The punchline picks a side out loud: "I choose
this one." That is the whole gag in four words. The excuse is a choice,
not an accident, and the speaker is proud of it.

## How the program models it

`main.ts` keeps the conflict as a small object — the meeting skipped, the
meeting that wins, the verdict — and a `pickDisappointment()` function
turns it into the excuse. Keeping the facts apart from the sentence means
the wording can change without touching the facts, and the facts can
change without touching the wording.

`validateExcuse()` then checks the bounty gate rule by rule, each with its
own error message: non-blank, a single line with no carriage return, and
1–200 characters counted as Unicode code points. Only then is the line
written — as a `Buffer`, so the exact bytes are explicit — to `entry.txt`,
with no trailing newline, so two runs always produce byte-identical output.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` is a small Node 22 program that uses only the standard library
and never touches the network. It writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`.

## What's here

- `main.ts` — models the conflict, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
