import type { Article } from '../article-types';

// English master copy of "Engineering factories" (knowledge base): one story, the same line of thought as the film made
// from the owner's talk for chemical engineering design offices, told at reading length (the owner's text of
// 2026-11-29). The article is a story (`layout: 'story'`): one sticky stage beside the text, the chapter titles the
// only headings, the steps flowing paragraphs without titles. Every step's `stage` is `ef-<scene id>`, a drawing from the
// talk's deck (src/data/factories.ts); `figure` names it for screen readers.
export const article: Article = {
  lang: 'en',
  layout: 'story',
  meta: {
    title: 'Engineering factories | Simon Lab',
    description:
      'An AI agent can prepare the documents of every discipline, but it does not know the unwritten culture of a design office. About the form that ties it into a whole, made-to-measure design that will go to the museum, and the two products in the price of a design. With a film.',
  },
  hero: {
    eyebrow: 'Knowledge base · Engineering factories',
    title: 'Engineering factories',
    standfirst:
      'Every design office has something that nobody ever wrote down. An AI agent can already prepare the documents of every discipline, but it does not know that unwritten part. This is a story about tying it into a whole, about why made-to-measure design will go to the museum, and about what will then be left in the price of a design.',
    read: 'Start reading',
    watch: 'Watch the film',
  },
  chapters: [
    {
      id: 'between-the-lines',
      eyebrow: '1 · The culture of the office',
      title: 'Between the lines',
      steps: [
        {
          id: 'ef-wianuszek-ludzi',
          stage: 'ef-wianuszek-ludzi',
          figure: 'The designers of each discipline and the ring of their documents',
          body: [
            'Every design office has something that nobody ever wrote down. It shows in the way an ordinary multi-discipline project comes together.',
            'The process, mechanical, electrical and automation engineers hand in their documents. Each of them worked on their own part, and still the documents fit together and close into one ring. Only that closed ring is the project for the client.',
          ],
        },
        {
          id: 'ef-kultura',
          stage: 'ef-kultura',
          figure: 'A page of a manual with the unwritten customs between its lines',
          body: [
            'They fit because in this office everyone knows how pipes are numbered, who sees a drawing first and where a revision is described. None of it is in any manual. It comes with years of working together at the same desks.',
            'That is the culture of the office. Nobody ever named it, because nobody had to: it sits between the lines, and everyone knows their place in it.',
          ],
        },
        {
          id: 'ef-wianuszek-robotow',
          stage: 'ef-wianuszek-robotow',
          figure: 'AI agents at the desks and a ring of documents that does not close',
          body: [
            'Today an AI agent can prepare such documents. It takes the task, calculates, draws and hands in a document that is good on its own. In the next discipline another AI agent is at work, and its document is good too.',
            'Quality starts to go missing only when the documents have to be joined into a whole. A gap stays here, two documents overlap there, and the ring does not close. An AI agent does not know the culture of the office, because there is nowhere to read it from. Today that is the missing piece.',
          ],
        },
      ],
    },
    {
      id: 'the-form',
      eyebrow: '2 · The form',
      title: 'Simon Lab ties that culture into a whole',
      steps: [
        {
          id: 'ef-forma',
          stage: 'ef-forma',
          figure: 'The Simon Lab form with a slot for every document, and the client looking at the closed ring',
          body: [
            'Simon Lab ties that culture into a whole. It is a form in which every document has its place from the start: what follows from what, how things are numbered, and what has to be checked before a document moves on.',
            'The AI agents of each discipline hand their documents into that form, each into its own slot, and the ring closes again. A client who comes to review a multi-discipline project sees a whole that fits together.',
            'In practice the form is made of applications, one for each discipline of a project.',
          ],
        },
      ],
    },
    {
      id: 'made-to-measure',
      eyebrow: '3 · Made to measure',
      title: 'What a client considers a good design',
      steps: [
        {
          id: 'ef-krawiec',
          stage: 'ef-krawiec',
          figure: 'A tailor measuring a client, and a rail of identical factory suits',
          body: [
            'But what does a client actually consider a good design? Often the one made to their measure: with their numbering, their symbols and their layout of tables.',
            'Suits were once made to measure by a tailor too. They fitted perfectly and were priced accordingly. Today almost every suit comes from a factory. It fits slightly worse and costs a fraction of that price.',
          ],
        },
        {
          id: 'ef-os-czasu',
          stage: 'ef-os-czasu',
          figure: 'A line of factories: cars in 1913, software now, engineering next',
          body: [
            'It has happened in more than one field. Cars were built by hand until the first moving assembly line started in 1913. The same is happening to software right now: programmers write less and less code and more and more often run the factory that produces it.',
            'Engineering is next in line.',
          ],
        },
        {
          id: 'ef-rola-biura',
          stage: 'ef-rola-biura',
          figure: 'Today a drawing board, tomorrow a factory of designs',
          body: [
            'The design office of the future does not make designs. It builds a design factory. Every design firm will have its own, built to its own practice, the way Simon Lab was built to mine.',
            'Designs will leave it in series, and only now and then will someone still adjust one by hand for a client who numbers pipes their own way.',
          ],
        },
        {
          id: 'ef-tesknota',
          stage: 'ef-tesknota',
          figure: 'A museum: the hand-built car and, beside it, design made by hand',
          body: [
            'Made-to-measure design will go to the museum. It will stand there next to the hand-built car and a few other crafts that a factory replaced.',
            'We will miss it, and rightly so, but it is not coming back.',
          ],
        },
      ],
    },
    {
      id: 'two-clients',
      eyebrow: '4 · The client',
      title: 'Two kinds of clients',
      steps: [
        {
          id: 'ef-pid',
          stage: 'ef-pid',
          figure: 'A correct P&ID and a client with two remarks about its form',
          body: [
            'That will leave two kinds of clients. The first takes a design from the factory and looks for problems in it. The diagram is correct, and still it comes back with remarks: a number is different here, a valve symbol is different there.',
          ],
        },
        {
          id: 'ef-gust',
          stage: 'ef-gust',
          figure: 'The same table in four spreadsheet programs',
          body: [
            'None of these remarks is about an error. There is no ideal standard, there is taste. The same table can be made in four spreadsheet programs and each one will be correct, and everyone still prefers the one they are used to.',
          ],
        },
        {
          id: 'ef-pytania-klienta',
          stage: 'ef-pytania-klienta',
          figure: 'A client and five questions about the investment',
          body: [
            'The second client accepts that the design is correct and that this matters more than its shape. Then come the questions the design was made for: whether it pays off, what it will cost, what the next step is, whether a grant is available and what plot of land it will need.',
            'That second client will gain the most from engineering factories: the money goes into answers, not into fitting a drawing to habits.',
          ],
        },
      ],
    },
    {
      id: 'responsibility',
      eyebrow: '5 · Responsibility',
      title: 'Two products in the price of a design',
      steps: [
        {
          id: 'ef-rzemioslo',
          stage: 'ef-rzemioslo',
          figure: 'A workshop with one car and a factory line of cars',
          body: [
            'One thing does not change in all this: responsibility. The engineer still answers for what leaves their factory, just as a car maker answers for the quality and safety of its cars, although it built none of them by hand.',
            'It makes no difference whether a human or an AI agent prepared the design. Using AI changes nothing in the responsibility for the finished product.',
          ],
        },
        {
          id: 'ef-dwie-ceny',
          stage: 'ef-dwie-ceny',
          figure: 'One price that splits into two: the design, which shrinks, and the insurance, which stays',
          body: [
            'That is why the price of a design holds two products, mixed into one amount today. The first is the design itself: models, calculations and drawings. The second is insurance, meaning that someone checked the design, signed it and answers for it.',
            'The design itself will get cheaper, almost down to zero. The second part will never shrink, because someone always has to check safety and guarantee it. The design office becomes an insurer of chemical investments: only its engineers can assess process risk properly, and their competence is what the price of the stamp pays for.',
          ],
        },
      ],
    },
  ],
  closing: {
    eyebrow: 'Film',
    title: 'The same story in two minutes',
    body: ['For those who would rather watch than scroll.'],
    filmTitle: 'Engineering factories',
    filmCaption: 'The story as a short film, with narration and captions.',
    play: 'Play the film',
    cta: { beta: 'Join the beta', apps: 'Explore the applications' },
  },
  notes: [
    'The article grew out of a talk for chemical engineering design offices. It is the author’s view of where design work is heading.',
    'The drawings are illustrations.',
    '1913: the moving assembly line at Ford’s Highland Park plant, where assembling a chassis went from 12.5 hours to 93 minutes (Womack, Jones and Roos 1990).',
  ],
  labels: {
    'ef.figure': 'Illustration',
    'ef.replay': 'Play again',
  },
};
