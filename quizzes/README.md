# Quizzes

One file per algorithm, named after its id in the core (`bfs.js`). `npm run build` checks every quiz
against the core, and stops if something is wrong or an algorithm has no quiz.

- `run`: the run behind the "what happens next?" questions, in the format of a lesson's example
  (`algo`, `sample`, `options`, `source`, `target`).
- `questions`: five questions, each with `en` and `ar` texts: `ask`, `choices` (same order in both)
  and `why`, one sentence shown after any answer. `answer` is the place of the right choice, from 0.
  - `kind: 'concept'` is a plain question.
  - `kind: 'next'` plays the run up to step `pause`, asks, and then plays on to step `to`.
    `focus` is what the picture zooms to: vertices (`labels`), columns of a strip (`cols`), or `{}`
    for the whole picture.
    `real(run)` reads the right answer from the real run and returns it as the English choice.

`real` gets these helpers (see `tools/quizzes.js`):

- `run.read(step, pattern)`: the part of a step's message that the pattern captures. It fails if the
  message does not match.
- `run.label(step, vertex)`: the note under a vertex.
- `run.panel(step, i)`: the items of panel `i`.
- `run.current(step)`: the vertex being explored.

The core's step messages are English only, so questions never quote them.
