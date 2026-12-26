// Turns a CSV from lists/ into a word list for the quiz.
// The header says which columns there are: "sanskrit, english" or "sanskrit, english, gender".
// Meanings in the english column are separated by semicolons, so ", " only ever breaks columns.

export const GENDER_LABEL = { m: 'm.', f: 'f.', n: 'n.' }

// The order the special-letter buttons appear in under the written answer box.
const SPECIAL_LETTERS = ['ā', 'ī', 'ū', 'ṛ', 'ṝ', 'ḷ', 'ṅ', 'ñ', 'ṭ', 'ḍ', 'ṇ', 'ś', 'ṣ', 'ṃ', 'ḥ']

export function makeWordList(csv) {
  const [header, ...lines] = csv.trim().split(/\r?\n/)
  const hasGender = header.split(',').length === 3

  const words = lines.map((line) => {
    const first = line.indexOf(', ')
    const last = hasGender ? line.lastIndexOf(', ') : line.length
    const sanskrit = line.slice(0, first).trim().normalize('NFC')
    const english = line.slice(first + 2, last).trim()
    const gender = hasGender ? line.slice(last + 2).trim() : null
    // The quiz asks with the plain meaning; notes like "(+ instr.)" show only after answering.
    const prompt = withoutCaseNotes(english)
    return { sanskrit, english, prompt, gender, senses: prompt.split(';').map(sense) }
  })

  // Index of every word by each of its meanings, so words that share a meaning can find each other.
  const bySense = new Map()
  words.forEach((word, i) => {
    for (const s of word.senses) {
      if (!bySense.has(s)) bySense.set(s, new Set())
      bySense.get(s).add(i)
    }
  })

  // Other words that share at least one meaning with word i (e.g. jalam and udakam, "water").
  function synonymsOf(i) {
    const found = new Set()
    for (const s of words[i].senses) for (const j of bySense.get(s)) if (j !== i) found.add(j)
    return found
  }

  // Wrong choices that look like word i: they start the same way, end the same way and are a
  // similar length. Words that share one of its meanings are left out, since they'd also be right.
  function lookAlikes(i, count = 3) {
    const target = plain(words[i].sanskrit)
    const skip = synonymsOf(i)
    const scored = []
    words.forEach((word, j) => {
      if (j === i || skip.has(j)) return
      const other = plain(word.sanskrit)
      const score =
        2 * sharedStart(target, other) + sharedEnd(target, other) - 0.5 * Math.abs(target.length - other.length)
      scored.push({ j, score })
    })
    scored.sort((a, b) => b.score - a.score)
    return shuffle(scored.slice(0, count * 3)).slice(0, count).map(({ j }) => j)
  }

  // Buttons for just the special letters this list uses.
  const used = new Set(words.flatMap((word) => [...word.sanskrit]))
  const letters = SPECIAL_LETTERS.filter((letter) => used.has(letter))

  return { words, synonymsOf, lookAlikes, letters }
}

// "without (+ instr./acc./abl.)" → "without"; "hail (in offerings; + dat.)" → "hail (in offerings)".
function withoutCaseNotes(text) {
  return text
    .replace(/\s*\(\+[^)]*\)/g, '')
    .replace(/;\s*\+[^);]*(?=\))/g, '')
    .trim()
}

function sense(text) {
  return text.trim().toLowerCase().replace(/^(a|an|the|to) /, '')
}

// Typed IAST as it should be compared: precomposed letters, lower case, single spaces.
// ṁ is a common alternative spelling of ṃ.
export function cleanTyped(text) {
  return text.normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' ').replace(/ṁ/g, 'ṃ')
}

// The same text with its diacritics removed: puruṣaḥ → purusah.
export function plain(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function sharedStart(a, b) {
  let n = 0
  while (n < a.length && a[n] === b[n]) n++
  return n
}

function sharedEnd(a, b) {
  let n = 0
  while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n++
  return n
}

export function shuffle(items) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
