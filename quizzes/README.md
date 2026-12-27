# Quizzes

One file per algorithm, named after its id in the core (`bfs.js`). `npm run build` checks every quiz
against the core and stops if something is wrong.

- `run`: the run behind the "what happens next?" questions, in the format of a lesson's example
  (`algo`, `sample`, `options`, `source`, `target`).
- `questions`: five questions, each with `en` and `ar` texts: `ask`, `choices` (same order in both)
  and `why`, one sentence shown after any answer. `answer` is the place of the right choice, from 0.
  - `kind: 'concept'` is a plain question.
  - `kind: 'next'` plays the run up to step `pause`, asks, and then plays on to step `to`.
    `focus` is what the picture zooms to: vertices (`labels`) or columns of a strip (`cols`).
    `real(run)` reads the right answer from the real run and returns it as the English choice.

`real` gets these helpers (see `tools/quizzes.js`): `run.label(step, vertex)` is the note under a
vertex, `run.panel(step, i)` the items of panel `i`, and `run.current(step)` the vertex being explored.

The core's step messages are English only, so questions never quote them.
