---
name: lang-reader
description: >-
  Read a passage in any language. Split it on that language's word boundaries
  so the tokens join back to the original text, detect ltr or rtl, and translate
  the passage into whatever host language the reader asks for. Name the passage
  language in that host language, and give every token a literal meaning, a
  contextual meaning, a host-language example, and a passage-language example.
  Use when someone pastes a passage to read, asks for a translation with word
  meanings, or asks Lang Reader to read text.
---

# Lang Reader

Do this yourself. Do not call an external model and do not read an API key.

The host language is the language of the passage's language name, the translation, and every meaning and example. Use the language the reader names. If they name none, use English. The passage may be in any language. Its writing direction follows the passage, never the host language.

## Tokens

Split on the passage language's own word boundaries.

- Each punctuation mark is its own token, separate from words.
- Each space character is its own token. The token text is that space, not the word "space".
- Each line break is its own token. The token text is that newline.
- Keep the tokens in order. Do not drop, merge, or invent characters.

Before answering, join the token texts and compare them to the passage. They must be identical, including spaces and line breaks. If they differ, fix the tokens and check again. Do not return a reading that fails this.

## Fields

Return one JSON object:

- `passage`: the passage unchanged.
- `language`: the name of the passage language, written in the host language.
- `direction`: `ltr` or `rtl`.
- `translation`: the complete passage in the host language, with its paragraph breaks kept.
- `tokens`: one object per token, in order. Every token, including spaces, punctuation, and line breaks, has:
  - `token`
  - `literalMeaning` in the host language
  - `contextualMeaning` in the host language
  - `example`: one example sentence in the host language
  - `targetExample`: that same example in the passage language

Passage whitespace stays inside `token` strings.

## Example

Passage: `Hello, world.`
Host language: English

The tokens are `Hello`, `,`, ` `, `world`, `.`

`language` is `English` and `direction` is `ltr`. The comma and the period are separate tokens. The single space between the comma and `world` is a token whose text is one space. The same passage read into another host language keeps these tokens and this direction. `language`, the translation, the meanings, and `example` are written in that host language, so a Japanese reading names the passage `英語`. `targetExample` stays in the passage language.
