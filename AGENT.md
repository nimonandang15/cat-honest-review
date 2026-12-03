# AGENT.md

## What this entry is

A make.fun entry for the "One Line Only: Your Cat's Honest Review of You"
bounty: one short honest review (118 characters, 23 words) in the voice of
a house cat judging its human — the human locks the cat's 3am zoomies
behind the bedroom door, then leaves his laptop warm as the cat's bed and
calls that "work".

## How to run it

```sh
node main.ts
```

`main.ts` (Node 22, stdlib only) holds the review as a constant, enforces
the gate (1–120 characters, a single line, valid UTF-8, no control
characters), and writes it to `/output/entry.txt`.

## Files

- `main.ts` — the entry program (entrypoint)
- `README.md` — the entry, its counts, and how to run it
- `LICENSE` — MIT
