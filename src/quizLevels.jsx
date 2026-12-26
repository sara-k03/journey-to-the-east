import nounsCsv from '../lists/nouns.csv?raw'
import verbsCsv from '../lists/verbs.csv?raw'
import avyayahCsv from '../lists/avyayah.csv?raw'
import { makeWordList } from './wordList.js'
import rajgad from '../images/rajgad-monsoon.jpg'
import hampi from '../images/hampi-sunset.jpg'
import thanjavur from '../images/thanjavur-night.jpg'

// The vocabulary levels: each one is the word quiz over one list in lists/.
// `id` is the route (#/maratha), the theme class in styles.css, and the key progress is saved under.
// `lesson` (optional) opens as a pop-up on arrival and from the light bulb: a title and its content.
export const quizLevels = [
  {
    id: 'maratha',
    name: 'Maratha',
    number: 2,
    description: 'Nāmāni · Nouns',
    label: 'nouns',
    list: makeWordList(nounsCsv),
    background: rajgad,
  },
  {
    id: 'vijayanagara',
    name: 'Vijayanagara',
    number: 3,
    description: 'Kriyāḥ · Verbs',
    label: 'verbs',
    list: makeWordList(verbsCsv),
    background: hampi,
  },
  {
    id: 'chola',
    name: 'Chola',
    number: 4,
    description: 'Avyayāni · Indeclinables',
    label: 'indeclinables',
    list: makeWordList(avyayahCsv),
    background: thanjavur,
    lesson: {
      title: 'Avyayāni · Indeclinables',
      content: (
        <p>
          In Sanskrit, <em lang="sa-Latn">avyayam</em> refers to a word that does not change regardless of
          gender, number, person, tense, or case. This is an umbrella term that covers several categories of
          words in English grammar (for example, adverbs, conjunctions, prepositions, particles, and
          interjections).
        </p>
      ),
    },
  },
]
