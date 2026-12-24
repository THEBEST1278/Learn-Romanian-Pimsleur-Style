# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Romanian:** standard Romanian as people speak it: *e* rather than *este*, *o să* for the
  future. *Tu* with friends, the polite form with strangers. Letters with commas (*ș*, *ț*), not cedillas.
- **Spelling:** standard spelling. Write numbers as words.
- **The learner's name:** one of the parts that change with the voice, `{Andrei|Ioana}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` has it. Add every new word to `GUIDE` there, with the
  stressed syllable in capitals.
- **Notes:** a note can have Romanian in it, in [square brackets]; the Romanian voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
