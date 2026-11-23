# Content Archive

This directory holds content that has been **removed from the published site** but
kept in the repository so nothing is lost.

Google AdSense rejected the site for *"low value content"*. The cause was a large
volume of MCQ sets whose per-question explanations were templated filler rather
than real teaching content, for example:

> `X is the correct answer to "…". This question is standard in competitive examination syllabi for Y.`

Roughly 1,677 of 2,075 MCQ sets (~80%) matched that pattern and were archived here.
The ~400 sets that remain in `src/content/mcqs/` each have substantive, specific
explanations and pass the editorial quality gate in `src/lib/content-quality.ts`.

`content-archive/subjects/` holds the subject hub pages that were left with no
remaining question sets.

## Restoring content

Nothing here is built or served. To bring a set back, move it into
`src/content/mcqs/<subject>/`, improve its explanations so it passes the quality
gate, and rebuild.
