# Checking the Romanian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday
   standard Romanian: *tu* with friends, the polite form with strangers. If people would say it differently,
   change it.
2. **The pronunciation guide** under each phrase (*bună dimineața* → *BOO-nuh dee-mee-NYAH-tsah*).
   It is a hand-made list, `GUIDE` in [app/lang.js](../app/lang.js), so any word in it can be wrong, above all
   the stressed syllable. Correct it there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **Word building and the sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `please` | *Te rog* and *vă rog*: is the explanation fair? |
| `excuse-me` | *Nu vă supărați* to stop a stranger: or *Scuzați-mă*? |
| `speak-please` | *Putem vorbi în română?* |
| `this-one` | *Îl iau pe acesta*: or *Îl iau pe ăsta*? |
| `to-go` | *La pachet* for take-away |
| `late` | *Trenul are întârziere* |
| `check-out` | *Până la ce oră eliberăm camera?* |
| `gate` | *Unde e poarta cinci?* |
| `partner` | *Prietena mea*, *prietenul meu*: natural for a partner? |
| `until-then` | *Pe curând!* |
| `went`, `i-was` | *Am fost la Brașov* taught as "I went to Brașov" |
| `draught`, `leave-it`, `longing` | Are the notes on *curent*, *lasă că merge și așa* and *dor* fair and kind? |
| `easter-greeting`, `god-help`, `candle` | The church phrases and their notes |
| the guide | The stress of *duminică*, *niciodată*, *întotdeauna*, *stomacul*, and *era* (yeh-RAH) |
| Tricky sounds | The word pairs, above all *var* / *văr* and *rată* / *rață* |
| `podul`, `veste` (songs) | The words as most people sing them? |
| `desteapta` (song) | The first verse of the anthem, letter for letter? |
| `psalm` (song) | *Domnul mă paște și nimic nu-mi va lipsi*: the old Orthodox Bible? |
