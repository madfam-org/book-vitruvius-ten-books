# Vitruvius, *The Ten Books on Architecture*

The manuscript of an edition for the web: 123 pieces and 61 figures that move. English.

## Where the words come from

- *The Ten Books on Architecture*, translated by Morris Hicky Morgan and completed by Albert A. Howard, Harvard University Press, Cambridge, 1914. Transcription no. 20239 of Project Gutenberg, compared with two scanned copies of the print; its Greek words were read again from images of the pages.

The page [`nodes/vi-001.md`](nodes/vi-001.md) tells the reader what is here and what is not, how the text was made, and what was
printed wrong and stays.

## What is in the folders

| Path | What it is |
|---|---|
| `work.yaml` | The title, the languages, the authors and translators, the order of the contents |
| `nodes/` | One file for each piece |
| `figures/` | Each figure with its page, its code and its still drawings. Made by `workshop/build.sh` |
| `references.json` | The books and scans that are cited, in CSL-JSON |
| `workshop/` | The source of the figures, and the kit that makes them |

`workshop/build.sh` makes the figures again. `node workshop/figkit/every.mjs . 30` then draws each one in many of its states and
says whether anything is missing.

The edition is made by MADFAM's publishing platform, which reads this folder as it is, at one exact commit.

## Rights

The named authors and translators died in or before 1925, and the printed books came out before 1931: the words are in the public domain
in Mexico and in the United States. The figures, their code, the captions and the notes of this edition are MADFAM's. No licence has
been chosen for them yet, so all rights in them are reserved. None of the illustrations of the print of 1914 is here: every drawing is new.
