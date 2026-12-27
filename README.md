# Learn Romanian by Ear

*Învață româna cu urechea*

A free, audio-first course in **Romanian** (*română*) for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start**. Every phrase
comes with a **pronunciation guide in English letters**: *bună dimineața* is *BOO-nuh dee-mee-NYAH-tsah*,
*noapte* is *NWAHP-teh*, and the stressed syllable is in capitals.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Turkish by Ear and Learn Indonesian by Ear: the same method and engine, adapted
for Romanian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** The letters that surprise, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is a list, `GUIDE` in `app/lang.js`, with every word of the course, because
  Romanian spelling is regular but never shows the stress. *ă* is uh, *â* and *î* are î (oo said with the lips
  of a smile), *ș* is sh, *ț* is ts, *j* is zh, *ea* is yah, *oa* is wah, and ʸ is the whispered *i* at the end
  of a word. Rules step in for a word that is not in the list, but they guess the stress: add new words to
  `GUIDE`.
- **Sounds** ([app/letters.js](app/letters.js)): 20 cards in 5 groups: what the letters say: *ă*, *â* and *î*, *ș* and *ț*, soft
  *c* and *g*, the vowels that slide together, and the whispered *i*.
  **Read** shows phrases you know by ear in Romanian spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 13 cards that show how *the* goes on the end (*tren*, *trenul*; *casă*,
  *casa*), how the verb says who (*vorbesc*, *vorbești*), the little word *să*, and the past (*am mâncat*).
- **Listen › Tricky sounds:** 15 sets a sound apart: *a* or *ă* (*casa* / *casă*), *î* or *i* (*râd* / *rid*),
  *t* or *ț* (*tare* / *țară*), one or many (*an* / *ani*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Romanian → English) and *How do you say…?* (English → Romanian).
- **Two registers.** The course uses *tu* between friends and the polite form (*vă rog*, *aveți*) with
  strangers: in shops, hotels and the street. Some words change with the speaker, `{obosit|obosită}`, and a few
  with the listener, `{>alergic|alergică}`: each voice says its own form.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): how Romanian grew out of Latin (*lapte*, lactose; *noapte*,
  nocturnal), its Slavic, Turkish and French guests, and words that look like English but aren't.
- **Songs:** *Frate Ioane*, *Podul de piatră*, the carol *O, ce veste minunată*, the first verse of *Deșteaptă-te,
  române!*, and Psalm 23.

### The voices

Microsoft's Romanian neural voices, Emil (called Andrei here) and Alina (Ioana), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 29** and **A2, Units 30 to 35**: 456 phrases, 35 conversations, 140 new sentences for
  listening, 5 songs, 20 sound cards, 13 word-building cards, 15 sound sets, 31 word stories and 16 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Romanian the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the sounds, for the Sounds tab
app/tones.js            the word-building cards and the sound sets for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ro.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('a-coffee', 'a coffee, please', 'O cafea, vă rog.'),
I('tired', 'I’m tired', 'Sunt {obosit|obosită}.'),   // the male voice's name | the female voice's
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
