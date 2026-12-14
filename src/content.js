/*
  ─────────────────────────────────────────────────────────────
  ALL THE WRITING ON THE PAGE LIVES IN THIS FILE.
  Edit text here; the design updates on its own.
  ─────────────────────────────────────────────────────────────

  HOW TO MARK A CITATION IN YOUR TEXT
  Wrap the words a reference supports in double brackets, then a
  bar, then the reference key(s) from the `references` list below:

      [[the words to highlight|kozubaev2020]]
      [[the words to highlight|pak2024, tang2025]]

  The highlighted words get a colour, and their references light up
  in the column beside the paragraph. The "Connections" grid is
  built from these marks automatically.

  A paragraph can also be a list: { list: ['Form: …', 'Function: …'] }.
  A word before a colon at the start of a list item is set in bold.

  A subchapter with `text: null` shows only its title.
*/

export const thesis = {
  title: 'Menstrual Tales',
  status: 'Thesis in progress',
  // Optional. Leave as null to hide. e.g. author: 'Your Name'
  author: null,

  bet: 'Menstrual tales as collective knowledge can help shape alternative futures through speculation.',

  question: 'How might a collection of tales act as a base for collective futuring around menstrual pain?',
  subQuestions: [
    'What do menstrual tales hold about pain, care and silence, and how are they passed on?',
    'How can tales that are comforting, risky or biased be used as material for dialogue?',
    'If we were the ones leaving tales for the next generation, what would we say?',
  ],

  outputs: [
    {
      title: 'A collection of tales',
      text: 'It is gathered through one-to-one conversations and holds spoken, written and gestural tales.',
    },
    {
      title: 'Collective futuring sessions',
      text: 'In these sessions, the tales are used as prompts to question, reshape and imagine new tales and stories.',
    },
    {
      title: 'A booklet',
      text: 'It brings the collected tales and the newly imagined ones together. The booklet is not the end point of the research. It is a design intervention meant to travel, be read and invite new tales.',
    },
  ],

  guidingQuestions: [
    'Did participants create new tales, or new versions of old ones?',
    'Did tales that were never spoken before find a place in the collection?',
    'How did the participants feel after new tales?',
  ],

  // the photo beside the background text; the file lives in /public/images
  backgroundImage: {
    src: 'images/background.jpg',
    alt: 'An older woman in a headscarf sits on the floor of a family living room, next to a toddler in a blue dress standing by the sofa.',
  },

  background: [
    'I was raised by my grandma, my mom and my aunt. Much of what I know about menstruation was after my first bleeding, and the first one I heard was that I’m a woman now. At home these topics were rarely talked about, and not with men at all.',
    'The knowledge coming from my grandma was purely tales and this project starts from that experience. It starts the tales I grew up with, and those of other women, as knowledge worth gathering.',
    'It also accepts that I am not a neutral listener, I carry some of these tales myself and share a history of silence with many others. I am based in Turkey and Barcelona, so the research comes from mostly an Anatolian and European perspective, although there’s still a lot of stigma especially in the Anatolian part; however, there is privilege too. These points share what I hear and how I interpret it.',
  ],
};

/*
  REFERENCES
  key: a short id you use in the text marks above.
  cite: how it is cited in the text (shown beside the paragraph).
  title / source: fill in or correct. Anything left as null shows
  as "Add title" on the page, so nothing is invented.
*/
const ref = (cite) => ({ cite, title: null, source: null });

export const references = {
  buckley1988: ref('Buckley & Gottlieb, 1988'),
  portelli1991: ref('Portelli, 1991'),
  haraway1988: ref('Haraway, 1988'),
  leguin1986: ref('Le Guin, 1986'),
  federici2004: ref('Federici, 2004'),
  sankey2024: ref('Sankey, 2024'),
  dunneraby2013: ref('Dunne & Raby, 2013'),
  johnston2013: ref('Johnston-Robledo & Chrisler, 2013'),
  winkler2024: ref('Winkler, Khaki & Baumann, 2024'),
  campo2025: ref('Campo Woytuk et al., 2025'),
  li2022: ref('Li, 2022'),
  pak2024: ref('Pak et al., 2024'),
  tang2025: ref('Tang, Kagawa & Kakehi, 2025'),
  sanchez2025: ref('Sánchez-López et al., 2025'),
  park2024: ref('Park et al., 2024'),
  justpainful2024: ref('“Just” a Painful Period, 2024'),
  puig2017: ref('Puig de la Bellacasa, 2017'),
  betweenbreaths: ref('“In Between Breaths”, RCA'),
  tuhiwai1999: ref('Tuhiwai Smith, 1999'),
  braun2006: ref('Braun & Clarke, 2006'),
  kozubaev2020: ref('Kozubaev et al., 2020'),
  auger2013: ref('Auger, 2013'),
  bleecker2022: ref('Bleecker, Foster, Girardin & Nova, 2022'),
  dunne2005: ref('Dunne, 2005'),
  hopfengaertner2009: ref('Hopfengaertner, 2009'),
  prado2014: ref('Prado de O. Martins, 2014'),
  simonsen2013: ref('Simonsen & Robertson, 2013, cited in Tang, Kagawa & Kakehi, 2025'),
  bardzell2018: ref('Bardzell, 2018'),
  sondergaard2021: ref('Søndergaard et al., 2021'),
  turner2021: ref('Turner & Taboada, 2021'),
  escobar2018: ref('Escobar, 2018'),
  rissmann2025: ref('Rissmann & Bianco, 2025'),
  prado2014b: ref('Prado de O. Martins & Vieira de Oliveira, 2014'),
  farias2020: ref('Farias, TU Delft, 2020'),
};

/*
  CHAPTERS
  intro: the paragraph under the chapter title.
*/
export const chapters = [
  {
    n: '1',
    title: 'Tales, Myths & Superstitions',
    intro: [
      'Menstruation has always been surrounded by stories: what to eat, what not to touch, what eases the pain, what it means to bleed. [[These beliefs vary widely across cultures, from taboo to reverence|buckley1988]]. This chapter looks at these tales as a living body of knowledge that is passed on, reshaped and sometimes contested. It treats them as something worth listening to.',
    ],
    sections: [
      {
        n: '1.1',
        title: 'Tales of Our Grandmas, Mothers and Aunts',
        text: [
          'Most of us first heard about menstruation from someone close to us. A grandma’s warning, aunt’s hot water bottle, someone else’s whispered remedy. This section focuses on the women who carry these tales and on the intimate, often domestic moments in which they are shared. [[Oral history treats such moments as meaningful in themselves|portelli1991]].',
        ],
      },
      {
        n: '1.2',
        title: 'Tales as Collective Knowledge',
        text: [
          'A single tale might look like a personal memory. Placed next to many others, it becomes a shared archive of how bodies and bleeding have been understood, cared for and controlled. [[Each tale is a situated knowledge|haraway1988]], it comes from a body, a place and a relationship. The collection shouldn’t erase this. [[It works like a container that gathers and holds many stories side by side|leguin1986]]. This knowledge has often been dismissed as “old-wives’ tales” or in Turkish “kocakarı masalları”. [[This dismissal connects to a longer history of pushing women’s healing knowledge to the margins|federici2004]] [[where what felt unfamiliar or unsettling could be named witchcraft and remedies read as spell|sankey2024]]. Much of what is known about menstruating bodies was produced without them in mind, which calls for [[looking critically at existing knowledge and at alternatives that expose the limits of what is considered normal|dunneraby2013]].',
        ],
      },
      {
        n: '1.3',
        title: 'Tales as Benefit, Risk and Bias',
        text: [
          'Tales are not the single truth. Some soothe, some connect, some offer real comfort. Others carry shame, restrict or [[repeat beliefs about menstruation as impure|johnston2013]], [[a pattern that appears in different forms around the world|winkler2024]]. This project doesn’t try to sort tales as good or bad, and it doesn’t test them against scientific knowledge. The project aims to hold them as material for dialogue. Each tale shows what a community valued, feared or hoped for, and that is where speculation can begin.',
        ],
      },
    ],
  },
  {
    n: '2',
    title: 'Menstruation, Pain & Care',
    intro: [
      'This chapter sets the ground the tales grow from: a cycle that is common yet treated as abnormal, a pain that is widespread yet rarely taken seriously, and the forms of care people build. Each section asks what this ground means for the tales.',
    ],
    sections: [
      {
        n: '2.1',
        title: 'Menstruation as a Norm & Stigma',
        text: [
          'Menstruation is a regular part of life for half the world’s population, yet it is still marked as something to hide. [[Its forms differ but menstrual stigma persists almost everywhere|winkler2024]]. The same silence extends to the body’s own matter: [[menstrual and vaginal fluids are largely ignored, even though they could tell us a lot about the cycle|campo2025]], and [[more artistic practices have started to make this hidden material visible|li2022]]. Bleeding is still expected to stay hidden while people keep functioning and producing, which raises the question of how bleeding and pain will be perceived in a future that values efficiency even more. Tales live inside this stigma. Some of them carry it forward and others work against it by making menstruation speakable.',
        ],
      },
      {
        n: '2.2',
        title: 'Menstrual Pain',
        text: [
          'Menstrual pain sits at the meeting point of the body and the world. It is felt physically, but how it is named, shared and believed depends on the people around us. [[Lived experiences and cultural dynamics deeply shape how this pain is perceived and what people need|pak2024, tang2025]]. Many of the tales this project gathers exist because of this pain.',
        ],
        children: [
          {
            n: '2.2.1',
            title: 'Physical Pain',
            text: [
              'Cramps, back pain, nausea and fatigue are everyday experiences for many menstruating people, and for some they are severe enough to stop daily life. Still, [[this pain is often normalised, attributed to other conditions or treated without proper diagnosis|sanchez2025]]. [[Existing menstrual pain technologies tend to focus on relief or tracking, framing pain as something to be fixed|park2024]]. Tales respond to the same pain in a different way. They offer remedies, positions, foods and rituals.',
            ],
          },
          {
            n: '2.2.2',
            title: 'Emotional Pain',
            text: [
              'Alongside the physical pain comes another layer: the shame of leaking, the loneliness of hiding, the frustration of not being believed. [[People even learn to downplay their own pain|justpainful2024]]. Some tales were maybe born through these and some still reinforce the pain.',
            ],
          },
        ],
      },
      {
        n: '2.3',
        title: 'Care',
        text: [
          'Some menstrual tales are, at their core, acts of care. This section looks at [[care as something practiced between people and across generations|puig2017]]. It also questions technologies that approach menstrual pain only through a cure-oriented lens, [[some other recent critiques has been from a feminist perspective|park2024]].',
        ],
      },
    ],
  },
  {
    n: '3',
    title: 'Gathering & Data Collection',
    intro: [
      'This chapter describes how the tales are collected, listened to and organised. The method follows the material: tales are oral, relational and often bodily, so the way of gathering them needs to be too.',
    ],
    sections: [
      {
        n: '3.1',
        title: 'Collecting Audial, Written & Gestural Data',
        text: [
          'The tales are gathered from women through one-to-one conversations. The tellers do not need to be menstruating today. Grandmothers, mothers and aunts who no longer menstruate often hold the oldest tales, and their voices are central to the collection. Some tales arrive as spoken stories, some as written notes, and some as gestures. [[Oral sources carry meaning in tone, rhythm and silence, not only in words|portelli1991]], and [[working across oral registers means leaving room for the colloquial and for moments of pause|betweenbreaths]]. Moving between languages, and between speech and writing, some of this might inevitably get lost. Instead of smoothing these losses over, the project should record and acknowledge them.',
        ],
      },
      {
        n: '3.2',
        title: 'Methods of Data Collection',
        text: [
          '[[Many research methods extract knowledge from people and reshape it into forms that suit the researcher|tuhiwai1999]]. This project aims to work differently. Participants are knowledge holders. Each tale is taken as the teller presents it. Even so, the project cannot fully escape extraction. Recording, translating, selecting and publishing a tale all move it away from its teller and into a design outcome.',
        ],
      },
      {
        n: '3.3',
        title: 'Review and Categorization',
        text: [
          'Once gathered, the tales need a structure that keeps their variety visible. [[The analysis can follow a reflexive thematic approach|braun2006]]. The taxonomy is proposed along two axes:',
          {
            list: [
              'Form: how the tale exists (audial, written, gestural) and whether it has been spoken before or is shared for the first time.',
              'Function: what the tale does (soothes, explains, warns, restricts).',
            ],
          },
          'A provisional version will be drafted after the first conversations and revised as the collection grows. The aim is not to rank the tales but to make patterns and gaps visible for the speculative work that follows.',
        ],
      },
      {
        n: '3.4',
        title: 'Ethical Tensions',
        text: [
          'Working with menstrual tales brings ethical tensions that cannot be solved once at the start of the project. They need to be acknowledged and designed for at each step: consent, autonomy, ownership, recording, harm, extraction.',
        ],
      },
    ],
  },
  {
    n: '4',
    title: 'Producing Speculative Alternatives',
    intro: [
      'This chapter turns the collection into a space for imagining. If tales are how earlier generations passed on what they knew about menstruation, what tales would we want to leave behind?',
    ],
    sections: [
      {
        n: '4.1',
        title: 'Prototyping for Alternative Futures',
        text: null,
        children: [
          {
            n: '4.1.1',
            title: 'Prototyping Through Speculation',
            text: [
              '[[Design research and HCI have increasingly turned to design futuring as a way to provoke thinking and conversation about alternative presents and preferable futures|kozubaev2020, auger2013]]. The term has no strict definition. It works as an umbrella for future-oriented practices such as [[speculative design|dunneraby2013]], [[design fiction|bleecker2022]], and [[critical design|dunne2005]]. These share an aim of questioning dominant narratives and making room for reflection on social values. [[Critical designs act as testimonials to what could be, offering alternatives that expose the weaknesses of existing normality|dunneraby2013]]. [[Speculation can also work as a cautionary tale: fast-forwarding a probable future and showing its implications can make people question what they take as default|hopfengaertner2009]]. Tales already work in a similar way. Many of them are small fictions about the body, and some are cautionary tales in the most literal sense. [[Feminist speculative design adds a necessary question: whose futures are being imagined, and by whom?|prado2014]]',
            ],
          },
          {
            n: '4.1.2',
            title: 'Participatory Design',
            text: [
              'Speculation becomes more meaningful when the people whose bodies and stories are at stake take part in shaping it. [[Participatory approaches rooted in empowerment and collaboration engage people as active collaborators, so that their lived experiences and values inform what is made|simonsen2013]]. [[Feminist utopian thinking and participatory design can strengthen each other in proposing alternative futures built on democratic values|bardzell2018]]. [[Soma design shows how menstrual experiences can be explored through making and feeling together|sondergaard2021]]. In this project, the women who tell the tales are invited back as co-authors of the futures their tales open up.',
            ],
          },
          {
            n: '4.1.3',
            title: 'Collective Futuring',
            text: [
              'Here the tales become prompts. This builds on [[the idea of story-making together, as a way of imagining pluriversal worlds|turner2021, escobar2018]].',
            ],
          },
        ],
      },
      {
        n: '4.2',
        title: 'Benefits & Doubts of Speculation',
        text: [
          '[[Speculation can make the unspoken discussable and give people permission to imagine otherwise|dunneraby2013]]. [[It has already been proposed as a way to question menstrual stigma through aspirational visions of the future|rissmann2025]]. It also carries risks. [[It can become a privileged exercise detached from the people it speaks about|prado2014b]], and [[it can lose its critical edge once it is opened up to others|farias2020]]. In this project specifically, it can also romanticise tales.',
        ],
      },
    ],
  },
];
