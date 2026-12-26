import sentencesCsv from '../lists/sentences.csv?raw'
import { cleanTyped } from './wordList.js'

// The Rashtrakuta sentence bank (lists/sentences.csv). Columns:
//   sentence: Sanskrit with ___ where the missing form goes
//   answer:   the form that fills the blank; accepted alternatives are separated by " / "
//   word:     the word to decline, shown as a hint (pronouns and kartṛ also give the gender: "tad, m.")
//   case, number: which form it is, shown after answering
//   english:  the translation
// Fields that contain commas are in double quotes, as spreadsheets save them.

function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (ch === '"') quoted = false
      else field += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else field += ch
  }
  if (field || row.length) {
    row.push(field)
    rows.push(row)
  }
  return rows.filter((r) => r.some((f) => f.trim()))
}

const [header, ...lines] = parseCsv(sentencesCsv.normalize('NFC'))
const column = Object.fromEntries(header.map((name, i) => [name.trim(), i]))

export const sentences = lines.map((fields) => {
  const get = (name) => (fields[column[name]] ?? '').trim()
  const answer = get('answer')
  return {
    sentence: get('sentence'),
    answer,
    accepted: answer.split('/').map((a) => cleanTyped(a)),
    word: get('word'),
    case: get('case'),
    number: get('number'),
    english: get('english'),
  }
})

// Special-letter buttons for the letters the answers use, in the word quiz's order.
const SPECIAL_LETTERS = ['ā', 'ī', 'ū', 'ṛ', 'ṝ', 'ḷ', 'ṅ', 'ñ', 'ṭ', 'ḍ', 'ṇ', 'ś', 'ṣ', 'ṃ', 'ḥ']
const used = new Set(sentences.flatMap((s) => [...s.answer]))
export const sentenceLetters = SPECIAL_LETTERS.filter((letter) => used.has(letter))

// A typed answer, as it's compared: the word quiz's cleanup, and no "he" in front (the blank leaves it out).
export function cleanAnswer(text) {
  return cleanTyped(text).replace(/^he /, '')
}
