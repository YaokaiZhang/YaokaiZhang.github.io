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
    'I’ve worked in research and industry, across ML/AI, data, and signal processing. My research and publications in ML during my bachelor’s got me my first job in data and LLMs, where I learned firsthand how much data matters, sometimes more than the algorithm. So now I’m here, doing a master’s in data.',
    'I work mostly on data and AI. I also build the software around it, and keep an eye on what it costs to run. I approach new problems with the same passion for learning that got me into engineering in the first place.',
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
