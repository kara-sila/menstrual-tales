/*
  ─────────────────────────────────────────────────────────────
  ALL THE WRITING ON THE PAGE LIVES IN THIS FILE.
  Edit text here; the design updates on its own.
  ─────────────────────────────────────────────────────────────

  HOW TO MARK A CITATION IN YOUR TEXT
  Wrap the words a reference supports in double brackets, then a
  bar, then the reference key(s) from the `references` list below:

      [[the words to highlight|kozubaev2020]]
      [[the words to highlight|bosch2012, bleecker2022]]

  The highlighted words get a colour, a hover card with the
  reference, and a quiet reference list under the paragraph.
  The "Connections" grid is built from these marks automatically.

  A subchapter with `text: null` shows a "writing in progress" slot.
*/

export const thesis = {
  title: 'Menstrual Tales',
  status: 'Thesis in progress',
  // Optional. Leave as null to hide. e.g. author: 'Your Name'
  author: null,
  // Optional. e.g. updated: 'December 2026'
  updated: null,
  bet:
    'Menstrual tales, as collective knowledge, can help shape alternative futures through speculation, fiction and collective futuring.',
  stage: 'Literature review',
  stageNote:
    'Finding references, building the conceptual framework and shaping the main pillars.',
  // Add your next steps here as short lines.
  nextSteps: [],
};

/*
  REFERENCES
  key: a short id you use in the text marks above.
  cite: how it is cited in the text (shown on the card).
  title / source: fill in or correct. Anything left as null shows
  as "Add title" on the page, so nothing is invented.
*/
export const references = {
  kozubaev2020: {
    cite: 'Kozubaev et al., 2020',
    title: null,
    source: null,
  },
  auger2013: {
    cite: 'Auger, 2013',
    title: null,
    source: null,
  },
  dunneraby2013: {
    cite: 'Dunne & Raby, 2013',
    title: null,
    source: null,
  },
  bosch2012: {
    cite: 'Bosch & Brogan, 2012',
    title: null,
    source: null,
  },
  bleecker2022: {
    cite: 'Bleecker, 2022',
    title: null,
    source: null,
  },
  dunne2018: {
    cite: 'Anthony Dunne, 2018',
    title: null,
    source: null,
  },
  disalvo2012: {
    cite: 'DiSalvo, 2012',
    title: null,
    source: null,
  },
};

/*
  CHAPTERS
  image: set `src` to a file in /public (e.g. '/images/grandma.jpg')
  and write `alt`. With src: null a dashed placeholder is shown.
  Leave image out entirely to show no image slot.
*/
export const chapters = [
  {
    n: '1',
    title: 'Tales, Myths & Superstitions',
    sections: [
      {
        n: '1.1',
        title: 'Tales of Our Grandmas, Mothers and Aunts',
        text: null,
        image: { src: null, alt: '', hint: 'Photo or object from a family tale' },
      },
      { n: '1.2', title: 'Tales as Collective Knowledge', text: null },
    ],
  },
  {
    n: '2',
    title: 'Menstruation, Pain & Care',
    sections: [
      { n: '2.1', title: 'Menstruation as a Norm & Stigma', text: null },
      {
        n: '2.2',
        title: 'Menstrual Pain',
        text: null,
        children: [
          { n: '2.2.1', title: 'Physical Pain', text: null },
          { n: '2.2.2', title: 'Psychological Pain', text: null },
        ],
      },
    ],
  },
  {
    n: '3',
    title: 'Producing Speculative Alternatives',
    sections: [
      {
        n: '3.1',
        title: 'Prototyping for Alternative Futures',
        text: null,
        children: [
          { n: '3.1.1', title: 'Prototyping Through Speculation', text: null },
          {
            n: '3.1.2',
            title: 'Participatory Design',
            text: [
              'Within HCI and design research, [[design futuring is increasingly used to stimulate thinking and discussion about alternative presents and preferable futures|kozubaev2020, auger2013]]. While not strictly defined, this term broadly encompasses future-oriented methods like [[speculative design|dunneraby2013]], [[design fiction|bosch2012, bleecker2022]], [[critical design|dunne2018]], and [[adversarial design|disalvo2012]], all of which aim to challenge dominant narratives and create space for critical reflection on societal values.',
            ],
          },
          { n: '3.1.3', title: 'Collective Futuring', text: null },
        ],
      },
      { n: '3.2', title: 'Benefits & Doubts of Speculation', text: null },
    ],
  },
  {
    n: '4',
    title: 'Gathering & Data Collection',
    sections: [
      {
        n: '4.1',
        title: 'Collecting Audial & Written Data',
        text: null,
        image: { src: null, alt: '', hint: 'Recording session or written notes' },
      },
      { n: '4.2', title: 'Decolonial Methods of Data Collection', text: null },
      { n: '4.3', title: 'Review and Taxonomy', text: null },
    ],
  },
];
