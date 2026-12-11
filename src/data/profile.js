// The landing page (About) and the header read from this file.

export const profile = {
  name: 'Yaokai Zhang',
  intro: 'ML and AI engineer. Models, data pipelines, agent systems.',
  location: 'Helsinki, Finland',
  links: {
    github: 'https://github.com/YaokaiZhang',
    linkedin: '',
  },

  // Set to '' to show an empty frame instead.
  photo: 'media/about/portrait.jpg',

  about: [
    'I’ve worked in research and industry, across ML/AI, data, and signal processing.',
    'I work mostly on data and ML. I also build the software around it, and keep an eye on what it costs to run.',
  ],

  // Folded "Outside work" section under the about text. Set facts to null to hide it.
  facts: {
    lead: 'I like books, movies, photography, and sports.',
    list: [
      ['Writers', 'Milan Kundera, Italo Calvino, and Wu Nien-jen'],
      ['Directors', 'Wes Anderson, Hirokazu Kore-eda, and Jean-Luc Godard'],
      ['Sports', 'Swimming, badminton, and basketball. I’m exploring skiing.'],
    ],
  },
};
