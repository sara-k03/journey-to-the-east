// Republic lesson: every letter of the Sanskrit alphabet in IAST, grouped by category.
// Each row is [Sanskrit name, English name, letters].
export const vowels = [
  ['Hrasva', 'Short', ['a', 'i', 'u', 'ṛ', 'ḷ']],
  ['Dīrgha', 'Long', ['ā', 'ī', 'ū', 'ṝ', 'ḹ']],
  ['Sandhyakṣara', 'Diphthongs', ['e', 'ai', 'o', 'au']],
  ['Anusvāra & Visarga', 'Nasal & breath', ['aṃ', 'aḥ']],
]

export const consonants = [
  ['Kavarga', 'Velar', ['ka', 'kha', 'ga', 'gha', 'ṅa']],
  ['Cavarga', 'Palatal', ['ca', 'cha', 'ja', 'jha', 'ña']],
  ['Ṭavarga', 'Retroflex', ['ṭa', 'ṭha', 'ḍa', 'ḍha', 'ṇa']],
  ['Tavarga', 'Dental', ['ta', 'tha', 'da', 'dha', 'na']],
  ['Pavarga', 'Labial', ['pa', 'pha', 'ba', 'bha', 'ma']],
  ['Antaḥsthāḥ', 'Semivowels', ['ya', 'ra', 'la', 'va']],
  ['Ūṣmāṇaḥ', 'Sibilants', ['śa', 'ṣa', 'sa', 'ha']],
  ['Vaidika', 'Vedic', ['ḻa']],
  ['Saṃyuktākṣarāṇi', 'Conjuncts', ['kṣa', 'tra', 'jña']],
]

// The two charts, in the order they're shown.
export const sections = [
  { title: 'Svarāḥ · Vowels', rows: vowels },
  { title: 'Vyañjanāḥ · Consonants', rows: consonants },
]

function LetterTable({ rows }) {
  return (
    <div className="letter-table-scroll">
      <table className="letter-table">
        <tbody>
          {rows.map(([sanskrit, english, letters]) => (
            <tr key={sanskrit}>
              <th scope="row">
                <span className="row-sanskrit">{sanskrit}</span>
                <span className="row-english">{english}</span>
              </th>
              {letters.map((letter) => (
                <td key={letter}>{letter}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function AlphabetLesson() {
  return (
    <div className="alphabet-lesson">
      {sections.map(({ title, rows }) => (
        <section key={title}>
          <h3>{title}</h3>
          <LetterTable rows={rows} />
        </section>
      ))}
    </div>
  )
}
