import { useState } from 'react'

// Rashtrakuta lesson: Śabdarūpāṇi, the declensions of nouns and pronouns.

export const cases = [
  ['prathamā', 'Subject', 'Who? What?'],
  ['dvitīyā', 'Direct object, destination', 'Whom? What? Where to?'],
  ['tṛtīyā', 'Instrument, means or accompaniment', 'by, with, through'],
  ['caturthī', 'Recipient, purpose or beneficiary', 'to, for'],
  ['pañcamī', 'Source, origin', 'from, away from'],
  ['ṣaṣṭhī', 'Possession', "of, whose, 's"],
  ['saptamī', 'Location', 'in, on, at'],
  ['sambodhana', 'Addressing, calling someone', 'O!'],
]

export const numbers = [
  ['Ekavacanam', 'Singular'],
  ['Dvivacanam', 'Dual (two)'],
  ['Bahuvacanam', 'Plural'],
]

// Each word's forms: one line per case, in the order above, with the three numbers separated by commas.
// Accepted alternatives share a cell, separated by " / ". Sambodhana is written without "he".
// Pronouns have no sambodhana, so they have seven lines.
function forms(text) {
  return text
    .trim()
    .split('\n')
    .map((line) => line.split(',').map((form) => form.trim()))
}

const word = (id, title, text, label = id) => ({ id, label, title, rows: forms(text) })

const masculine = [
  {
    ending: 'a ending',
    words: [
      word('rāma', 'rāma · Rāma', `
        rāmaḥ, rāmau, rāmāḥ
        rāmam, rāmau, rāmān
        rāmeṇa, rāmābhyām, rāmaiḥ
        rāmāya, rāmābhyām, rāmebhyaḥ
        rāmāt, rāmābhyām, rāmebhyaḥ
        rāmasya, rāmayoḥ, rāmāṇām
        rāme, rāmayoḥ, rāmeṣu
        rāma, rāmau, rāmāḥ`),
      word('deva', 'deva · god', `
        devaḥ, devau, devāḥ
        devam, devau, devān
        devena, devābhyām, devaiḥ
        devāya, devābhyām, devebhyaḥ
        devāt, devābhyām, devebhyaḥ
        devasya, devayoḥ, devānām
        deve, devayoḥ, deveṣu
        deva, devau, devāḥ`),
      word('nara', 'nara · man', `
        naraḥ, narau, narāḥ
        naram, narau, narān
        nareṇa, narābhyām, naraiḥ
        narāya, narābhyām, narebhyaḥ
        narāt, narābhyām, narebhyaḥ
        narasya, narayoḥ, narāṇām
        nare, narayoḥ, nareṣu
        nara, narau, narāḥ`),
    ],
  },
  {
    ending: 'i ending',
    words: [
      word('muni', 'muni · sage', `
        muniḥ, munī, munayaḥ
        munim, munī, munīn
        muninā, munibhyām, munibhiḥ
        munaye, munibhyām, munibhyaḥ
        muneḥ, munibhyām, munibhyaḥ
        muneḥ, munyoḥ, munīnām
        munau, munyoḥ, muniṣu
        mune, munī, munayaḥ`),
      word('hari', 'hari · Hari', `
        hariḥ, harī, harayaḥ
        harim, harī, harīn
        hariṇā, haribhyām, haribhiḥ
        haraye, haribhyām, haribhyaḥ
        hareḥ, haribhyām, haribhyaḥ
        hareḥ, haryoḥ, harīṇām
        harau, haryoḥ, hariṣu
        hare, harī, harayaḥ`),
    ],
  },
  {
    ending: 'u ending',
    words: [
      word('guru', 'guru · teacher', `
        guruḥ, gurū, guravaḥ
        gurum, gurū, gurūn
        guruṇā, gurubhyām, gurubhiḥ
        gurave, gurubhyām, gurubhyaḥ
        guroḥ, gurubhyām, gurubhyaḥ
        guroḥ, gurvoḥ, gurūṇām
        gurau, gurvoḥ, guruṣu
        guro, gurū, guravaḥ`),
      word('śiśu', 'śiśu · child', `
        śiśuḥ, śiśū, śiśavaḥ
        śiśum, śiśū, śiśūn
        śiśunā, śiśubhyām, śiśubhiḥ
        śiśave, śiśubhyām, śiśubhyaḥ
        śiśoḥ, śiśubhyām, śiśubhyaḥ
        śiśoḥ, śiśvoḥ, śiśūnām
        śiśau, śiśvoḥ, śiśuṣu
        śiśo, śiśū, śiśavaḥ`),
    ],
  },
  {
    ending: 'ṛ ending',
    words: [
      word('pitṛ', 'pitṛ · father', `
        pitā, pitarau, pitaraḥ
        pitaram, pitarau, pitṝn
        pitrā, pitṛbhyām, pitṛbhiḥ
        pitre, pitṛbhyām, pitṛbhyaḥ
        pituḥ, pitṛbhyām, pitṛbhyaḥ
        pituḥ, pitroḥ, pitṝṇām
        pitari, pitroḥ, pitṛṣu
        pitaḥ, pitarau, pitaraḥ`),
      word('kartṛ', 'kartṛ · doer', `
        kartā, kartārau, kartāraḥ
        kartāram, kartārau, kartṝn
        kartrā, kartṛbhyām, kartṛbhiḥ
        kartre, kartṛbhyām, kartṛbhyaḥ
        kartuḥ, kartṛbhyām, kartṛbhyaḥ
        kartuḥ, kartroḥ, kartṝṇām
        kartari, kartroḥ, kartṛṣu
        kartaḥ, kartārau, kartāraḥ`),
    ],
  },
  {
    ending: 'n ending',
    words: [
      word('rājan', 'rājan · king', `
        rājā, rājānau, rājānaḥ
        rājānam, rājānau, rājñaḥ
        rājñā, rājabhyām, rājabhiḥ
        rājñe, rājabhyām, rājabhyaḥ
        rājñaḥ, rājabhyām, rājabhyaḥ
        rājñaḥ, rājñoḥ, rājñām
        rājñi / rājani, rājñoḥ, rājasu
        rājan, rājānau, rājānaḥ`),
    ],
  },
]

const feminine = [
  {
    ending: 'ā ending',
    words: [
      word('rāmā', 'rāmā · woman', `
        rāmā, rāme, rāmāḥ
        rāmām, rāme, rāmāḥ
        rāmayā, rāmābhyām, rāmābhiḥ
        rāmāyai, rāmābhyām, rāmābhyaḥ
        rāmāyāḥ, rāmābhyām, rāmābhyaḥ
        rāmāyāḥ, rāmayoḥ, rāmāṇām
        rāmāyām, rāmayoḥ, rāmāsu
        rāme, rāme, rāmāḥ`),
      word('latā', 'latā · creeper', `
        latā, late, latāḥ
        latām, late, latāḥ
        latayā, latābhyām, latābhiḥ
        latāyai, latābhyām, latābhyaḥ
        latāyāḥ, latābhyām, latābhyaḥ
        latāyāḥ, latayoḥ, latānām
        latāyām, latayoḥ, latāsu
        late, late, latāḥ`),
      word('mālā', 'mālā · garland', `
        mālā, māle, mālāḥ
        mālām, māle, mālāḥ
        mālayā, mālābhyām, mālābhiḥ
        mālāyai, mālābhyām, mālābhyaḥ
        mālāyāḥ, mālābhyām, mālābhyaḥ
        mālāyāḥ, mālayoḥ, mālānām
        mālāyām, mālayoḥ, mālāsu
        māle, māle, mālāḥ`),
    ],
  },
  {
    ending: 'ī ending',
    words: [
      word('nadī', 'nadī · river', `
        nadī, nadyau, nadyaḥ
        nadīm, nadyau, nadīḥ
        nadyā, nadībhyām, nadībhiḥ
        nadyai, nadībhyām, nadībhyaḥ
        nadyāḥ, nadībhyām, nadībhyaḥ
        nadyāḥ, nadyoḥ, nadīnām
        nadyām, nadyoḥ, nadīṣu
        nadi, nadyau, nadyaḥ`),
      word('gaurī', 'gaurī · Gaurī', `
        gaurī, gauryau, gauryaḥ
        gaurīm, gauryau, gaurīḥ
        gauryā, gaurībhyām, gaurībhiḥ
        gauryai, gaurībhyām, gaurībhyaḥ
        gauryāḥ, gaurībhyām, gaurībhyaḥ
        gauryāḥ, gauryoḥ, gaurīṇām
        gauryām, gauryoḥ, gaurīṣu
        gauri, gauryau, gauryaḥ`),
    ],
  },
  {
    ending: 'i ending',
    words: [
      word('mati', 'mati · thought', `
        matiḥ, matī, matayaḥ
        matim, matī, matīḥ
        matyā, matibhyām, matibhiḥ
        matyai / mataye, matibhyām, matibhyaḥ
        matyāḥ / mateḥ, matibhyām, matibhyaḥ
        matyāḥ / mateḥ, matyoḥ, matīnām
        matyām / matau, matyoḥ, matiṣu
        mate, matī, matayaḥ`),
    ],
  },
  {
    ending: 'u ending',
    words: [
      word('dhenu', 'dhenu · cow', `
        dhenuḥ, dhenū, dhenavaḥ
        dhenum, dhenū, dhenūḥ
        dhenvā, dhenubhyām, dhenubhiḥ
        dhenvai / dhenave, dhenubhyām, dhenubhyaḥ
        dhenvāḥ / dhenoḥ, dhenubhyām, dhenubhyaḥ
        dhenvāḥ / dhenoḥ, dhenvoḥ, dhenūnām
        dhenvām / dhenau, dhenvoḥ, dhenuṣu
        dheno, dhenū, dhenavaḥ`),
    ],
  },
  {
    ending: 'ṛ ending',
    words: [
      word('mātṛ', 'mātṛ · mother', `
        mātā, mātarau, mātaraḥ
        mātaram, mātarau, mātṝḥ
        mātrā, mātṛbhyām, mātṛbhiḥ
        mātre, mātṛbhyām, mātṛbhyaḥ
        mātuḥ, mātṛbhyām, mātṛbhyaḥ
        mātuḥ, mātroḥ, mātṝṇām
        mātari, mātroḥ, mātṛṣu
        mātaḥ, mātarau, mātaraḥ`),
    ],
  },
]

const neuter = [
  {
    ending: 'a ending',
    words: [
      word('phala', 'phala · fruit', `
        phalam, phale, phalāni
        phalam, phale, phalāni
        phalena, phalābhyām, phalaiḥ
        phalāya, phalābhyām, phalebhyaḥ
        phalāt, phalābhyām, phalebhyaḥ
        phalasya, phalayoḥ, phalānām
        phale, phalayoḥ, phaleṣu
        phala, phale, phalāni`),
      word('vana', 'vana · forest', `
        vanam, vane, vanāni
        vanam, vane, vanāni
        vanena, vanābhyām, vanaiḥ
        vanāya, vanābhyām, vanebhyaḥ
        vanāt, vanābhyām, vanebhyaḥ
        vanasya, vanayoḥ, vanānām
        vane, vanayoḥ, vaneṣu
        vana, vane, vanāni`),
      word('jala', 'jala · water', `
        jalam, jale, jalāni
        jalam, jale, jalāni
        jalena, jalābhyām, jalaiḥ
        jalāya, jalābhyām, jalebhyaḥ
        jalāt, jalābhyām, jalebhyaḥ
        jalasya, jalayoḥ, jalānām
        jale, jalayoḥ, jaleṣu
        jala, jale, jalāni`),
    ],
  },
  {
    ending: 'i ending',
    words: [
      word('vāri', 'vāri · water', `
        vāri, vāriṇī, vārīṇi
        vāri, vāriṇī, vārīṇi
        vāriṇā, vāribhyām, vāribhiḥ
        vāriṇe, vāribhyām, vāribhyaḥ
        vāriṇaḥ, vāribhyām, vāribhyaḥ
        vāriṇaḥ, vāriṇoḥ, vārīṇām
        vāriṇi, vāriṇoḥ, vāriṣu
        vāri / vāre, vāriṇī, vārīṇi`),
      word('akṣi', 'akṣi · eye', `
        akṣi, akṣiṇī, akṣīṇi
        akṣi, akṣiṇī, akṣīṇi
        akṣṇā, akṣibhyām, akṣibhiḥ
        akṣṇe, akṣibhyām, akṣibhyaḥ
        akṣṇaḥ, akṣibhyām, akṣibhyaḥ
        akṣṇaḥ, akṣṇoḥ, akṣṇām
        akṣṇi / akṣaṇi, akṣṇoḥ, akṣiṣu
        akṣi / akṣe, akṣiṇī, akṣīṇi`),
    ],
  },
  {
    ending: 'u ending',
    words: [
      word('madhu', 'madhu · honey', `
        madhu, madhunī, madhūni
        madhu, madhunī, madhūni
        madhunā, madhubhyām, madhubhiḥ
        madhune, madhubhyām, madhubhyaḥ
        madhunaḥ, madhubhyām, madhubhyaḥ
        madhunaḥ, madhunoḥ, madhūnām
        madhuni, madhunoḥ, madhuṣu
        madhu / madho, madhunī, madhūni`),
    ],
  },
  {
    ending: 'ṛ ending',
    words: [
      word('kartṛ', 'kartṛ · doer', `
        kartṛ, kartṛṇī, kartṝṇi
        kartṛ, kartṛṇī, kartṝṇi
        kartṛṇā / kartrā, kartṛbhyām, kartṛbhiḥ
        kartṛṇe / kartre, kartṛbhyām, kartṛbhyaḥ
        kartṛṇaḥ / kartuḥ, kartṛbhyām, kartṛbhyaḥ
        kartṛṇaḥ / kartuḥ, kartṛṇoḥ / kartroḥ, kartṝṇām
        kartṛṇi / kartari, kartṛṇoḥ / kartroḥ, kartṛṣu
        kartṛ / kartaḥ, kartṛṇī, kartṝṇi`),
    ],
  },
]

// Asmad and yuṣmad have no gender; the others have a table for each. Short forms (mā, me, naḥ...) follow a slash.
const pronouns = [
  {
    name: 'asmad',
    meaning: 'I',
    words: [
      word('asmad', 'asmad · I', `
        aham, āvām, vayam
        mām / mā, āvām / nau, asmān / naḥ
        mayā, āvābhyām, asmābhiḥ
        mahyam / me, āvābhyām / nau, asmabhyam / naḥ
        mat, āvābhyām, asmat
        mama / me, āvayoḥ / nau, asmākam / naḥ
        mayi, āvayoḥ, asmāsu`),
    ],
  },
  {
    name: 'yuṣmad',
    meaning: 'You',
    words: [
      word('yuṣmad', 'yuṣmad · you', `
        tvam, yuvām, yūyam
        tvām / tvā, yuvām / vām, yuṣmān / vaḥ
        tvayā, yuvābhyām, yuṣmābhiḥ
        tubhyam / te, yuvābhyām / vām, yuṣmabhyam / vaḥ
        tvat, yuvābhyām, yuṣmat
        tava / te, yuvayoḥ / vām, yuṣmākam / vaḥ
        tvayi, yuvayoḥ, yuṣmāsu`),
    ],
  },
  {
    name: 'tad',
    meaning: 'That, he, she, it',
    words: [
      word('tad-m', 'tad · masculine', `
        saḥ, tau, te
        tam, tau, tān
        tena, tābhyām, taiḥ
        tasmai, tābhyām, tebhyaḥ
        tasmāt, tābhyām, tebhyaḥ
        tasya, tayoḥ, teṣām
        tasmin, tayoḥ, teṣu`, 'Puṃliṅgam'),
      word('tad-f', 'tad · feminine', `
        sā, te, tāḥ
        tām, te, tāḥ
        tayā, tābhyām, tābhiḥ
        tasyai, tābhyām, tābhyaḥ
        tasyāḥ, tābhyām, tābhyaḥ
        tasyāḥ, tayoḥ, tāsām
        tasyām, tayoḥ, tāsu`, 'Strīliṅgam'),
      word('tad-n', 'tad · neuter', `
        tat, te, tāni
        tat, te, tāni
        tena, tābhyām, taiḥ
        tasmai, tābhyām, tebhyaḥ
        tasmāt, tābhyām, tebhyaḥ
        tasya, tayoḥ, teṣām
        tasmin, tayoḥ, teṣu`, 'Napuṃsakaliṅgam'),
    ],
  },
  {
    name: 'yad',
    meaning: 'Which, who, that which',
    words: [
      word('yad-m', 'yad · masculine', `
        yaḥ, yau, ye
        yam, yau, yān
        yena, yābhyām, yaiḥ
        yasmai, yābhyām, yebhyaḥ
        yasmāt, yābhyām, yebhyaḥ
        yasya, yayoḥ, yeṣām
        yasmin, yayoḥ, yeṣu`, 'Puṃliṅgam'),
      word('yad-f', 'yad · feminine', `
        yā, ye, yāḥ
        yām, ye, yāḥ
        yayā, yābhyām, yābhiḥ
        yasyai, yābhyām, yābhyaḥ
        yasyāḥ, yābhyām, yābhyaḥ
        yasyāḥ, yayoḥ, yāsām
        yasyām, yayoḥ, yāsu`, 'Strīliṅgam'),
      word('yad-n', 'yad · neuter', `
        yat, ye, yāni
        yat, ye, yāni
        yena, yābhyām, yaiḥ
        yasmai, yābhyām, yebhyaḥ
        yasmāt, yābhyām, yebhyaḥ
        yasya, yayoḥ, yeṣām
        yasmin, yayoḥ, yeṣu`, 'Napuṃsakaliṅgam'),
    ],
  },
  {
    name: 'kim',
    meaning: 'Who? What?',
    words: [
      word('kim-m', 'kim · masculine', `
        kaḥ, kau, ke
        kam, kau, kān
        kena, kābhyām, kaiḥ
        kasmai, kābhyām, kebhyaḥ
        kasmāt, kābhyām, kebhyaḥ
        kasya, kayoḥ, keṣām
        kasmin, kayoḥ, keṣu`, 'Puṃliṅgam'),
      word('kim-f', 'kim · feminine', `
        kā, ke, kāḥ
        kām, ke, kāḥ
        kayā, kābhyām, kābhiḥ
        kasyai, kābhyām, kābhyaḥ
        kasyāḥ, kābhyām, kābhyaḥ
        kasyāḥ, kayoḥ, kāsām
        kasyām, kayoḥ, kāsu`, 'Strīliṅgam'),
      word('kim-n', 'kim · neuter', `
        kim, ke, kāni
        kim, ke, kāni
        kena, kābhyām, kaiḥ
        kasmai, kābhyām, kebhyaḥ
        kasmāt, kābhyām, kebhyaḥ
        kasya, kayoḥ, keṣām
        kasmin, kayoḥ, keṣu`, 'Napuṃsakaliṅgam'),
    ],
  },
  {
    name: 'idam',
    meaning: 'This',
    words: [
      word('idam-m', 'idam · masculine', `
        ayam, imau, ime
        imam, imau, imān
        anena, ābhyām, ebhiḥ
        asmai, ābhyām, ebhyaḥ
        asmāt, ābhyām, ebhyaḥ
        asya, anayoḥ, eṣām
        asmin, anayoḥ, eṣu`, 'Puṃliṅgam'),
      word('idam-f', 'idam · feminine', `
        iyam, ime, imāḥ
        imām, ime, imāḥ
        anayā, ābhyām, ābhiḥ
        asyai, ābhyām, ābhyaḥ
        asyāḥ, ābhyām, ābhyaḥ
        asyāḥ, anayoḥ, āsām
        asyām, anayoḥ, āsu`, 'Strīliṅgam'),
      word('idam-n', 'idam · neuter', `
        idam, ime, imāni
        idam, ime, imāni
        anena, ābhyām, ebhiḥ
        asmai, ābhyām, ebhyaḥ
        asmāt, ābhyām, ebhyaḥ
        asya, anayoḥ, eṣām
        asmin, anayoḥ, eṣu`, 'Napuṃsakaliṅgam'),
    ],
  },
]

// The tabs, in order.
export const genders = [
  { id: 'masculine', sanskrit: 'Puṃliṅgam', english: 'Masculine', groups: masculine },
  { id: 'feminine', sanskrit: 'Strīliṅgam', english: 'Feminine', groups: feminine },
  { id: 'neuter', sanskrit: 'Napuṃsakaliṅgam', english: 'Neuter', groups: neuter },
  { id: 'pronouns', sanskrit: 'Sarvanāmāni', english: 'Pronouns', groups: pronouns },
]

// Practice and Game rebuild one group at a time: an ending (nouns) or a pronoun.
// Ids look like 'masculine-a' or 'pronouns-tad'; progress is saved under them.
export const tableGroups = genders.map((gender) => ({
  ...gender,
  groups: gender.groups.map((group) => {
    const short = group.ending ? group.ending.replace(' ending', '') : group.name
    return {
      id: `${gender.id}-${short}`,
      label: group.ending ?? group.name,
      title: group.ending ? `${gender.english}, ${group.ending}` : `${group.name} · ${group.meaning}`,
      words: group.words,
    }
  }),
}))

export const allGroupIds = tableGroups.flatMap((gender) => gender.groups.map((group) => group.id))

// What goes in a table cell: the form, with "he" in front for sambodhana.
export function cellText(form, caseIndex) {
  return cases[caseIndex][0] === 'sambodhana' ? `he ${form}` : form
}

export function DeclensionTable({ word, caption = word.title }) {
  return (
    <div className="declension-scroll">
      <table className="declension-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <td />
            {numbers.map(([sanskrit, english]) => (
              <th key={sanskrit} scope="col">
                <span className="row-sanskrit">{sanskrit}</span>
                <span className="row-english">{english}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {word.rows.map((row, i) => {
            const [name, use] = cases[i]
            return (
              <tr key={name}>
                <th scope="row">
                  <span className="row-sanskrit">{name}</span>
                  <span className="row-english">{use}</span>
                </th>
                {row.map((form, j) => (
                  <td key={j} data-number={numbers[j][1]}>
                    {cellText(form, i)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
      {word.rows.length < cases.length && <p className="declension-note">Pronouns have no sambodhana.</p>}
    </div>
  )
}

export default function DeclensionLesson() {
  const [genderId, setGenderId] = useState(genders[0].id)
  // The chosen word on each tab, so switching tabs and back keeps your place.
  const [chosen, setChosen] = useState({})

  const gender = genders.find((g) => g.id === genderId)
  const words = gender.groups.flatMap((g) => g.words)
  const current = words.find((w) => w.id === chosen[genderId]) ?? words[0]

  // Pronouns: one button per pronoun, plus a gender switch for the ones that have genders.
  const [pronoun, setPronoun] = useState(0)
  const [pronounGender, setPronounGender] = useState(0)
  const pronounGroup = pronouns[pronoun]
  const pronounWord = pronounGroup.words[Math.min(pronounGender, pronounGroup.words.length - 1)]

  return (
    <div className="declension-lesson">
      <p className="declension-intro">
        <em lang="sa-Latn">Śabdarūpāṇi</em> are the declensions of Sanskrit nouns and pronouns. The word
        changes based on gender (<em lang="sa-Latn">liṅga</em>), number (<em lang="sa-Latn">vacana</em>), and
        case (<em lang="sa-Latn">vibhakti</em>).
      </p>

      <section>
        <h3>Vibhaktayaḥ · Cases</h3>
        <dl className="case-list">
          {cases.map(([name, use, question]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                {use} <span className="case-question">({question})</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3>Vacanāni · Numbers</h3>
        <dl className="case-list">
          {numbers.map(([sanskrit, english]) => (
            <div key={sanskrit}>
              <dt>{sanskrit}</dt>
              <dd>{english}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3>Śabdarūpāṇi · Declensions</h3>
        <div className="gender-tabs">
          {genders.map((g) => (
            <button
              key={g.id}
              type="button"
              className="gender-tab"
              aria-pressed={g.id === genderId}
              onClick={() => setGenderId(g.id)}
            >
              <span className="row-sanskrit">{g.sanskrit}</span>
              <span className="row-english">{g.english}</span>
            </button>
          ))}
        </div>

        {genderId === 'pronouns' ? (
          <>
            <div className="word-chips pronoun-chips">
              {pronouns.map((group, i) => (
                <button
                  key={group.name}
                  type="button"
                  className="word-chip"
                  aria-pressed={i === pronoun}
                  onClick={() => setPronoun(i)}
                >
                  {group.name}
                </button>
              ))}
            </div>
            {pronounGroup.words.length > 1 && (
              <div className="linga-switch" role="group" aria-label="Gender">
                {pronounGroup.words.map((w, i) => (
                  <button
                    key={w.id}
                    type="button"
                    aria-pressed={w.id === pronounWord.id}
                    onClick={() => setPronounGender(i)}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            )}
            <DeclensionTable
              word={pronounWord}
              caption={`${pronounGroup.name} · ${pronounGroup.meaning}${
                pronounGroup.words.length > 1 ? ` · ${pronounWord.label}` : ''
              }`}
            />
          </>
        ) : (
          <>
            <div className="word-groups">
              {gender.groups.map((group) => (
                <div key={group.ending} className="word-group">
                  <span className="word-group-label">{group.ending}</span>
                  <div className="word-chips">
                    {group.words.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        className="word-chip"
                        aria-pressed={w.id === current.id}
                        onClick={() => setChosen({ ...chosen, [genderId]: w.id })}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <DeclensionTable word={current} />
          </>
        )}
      </section>
    </div>
  )
}
