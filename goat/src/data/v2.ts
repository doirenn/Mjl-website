import { images, schedule as liveSchedule } from './goat';

/**
 * Enlaces de pago de Thinkific para /v2.
 * Reemplaza cada '#' con la URL del producto.
 * El botón de la tarjeta abre la opción seleccionada.
 * Al cargar, queda marcada la opción de pago completo.
 */
export const checkoutLinks = {
  goat: {
    full: 'https://manifestingmiracles.thinkific.com/enroll/3949598?price_id=4926493', // Pay in full $777
    three: 'https://manifestingmiracles.thinkific.com/enroll/3949598?price_id=4926496', // 3 monthly payments of $259
    six: 'https://manifestingmiracles.thinkific.com/enroll/3949598?price_id=4926495', // 6 monthly payments of $129.50
  },
  spotlight: {
    full: 'https://manifestingmiracles.thinkific.com/enroll/3963351?price_id=4942291', // Pay in full $2,222
    six: 'https://manifestingmiracles.thinkific.com/enroll/3963351?price_id=4942297', // 6 monthly payments of $370.33
    twelve: 'https://manifestingmiracles.thinkific.com/enroll/3963351?price_id=4942298', // 12 monthly payments of $185.17
  },
  legend: {
    full: 'https://manifestingmiracles.thinkific.com/enroll/3963356?price_id=4942301', // Pay in full $5,555
    six: 'https://manifestingmiracles.thinkific.com/enroll/3963356?price_id=4942307', // 6 monthly payments of $925.83
    nine: 'https://manifestingmiracles.thinkific.com/enroll/3963356?price_id=4942308', // 9 monthly payments of $617.22
    twelve: 'https://manifestingmiracles.thinkific.com/enroll/3963356?price_id=4942309', // 12 monthly payments of $462.92
    eighteen: 'https://manifestingmiracles.thinkific.com/enroll/3963356?price_id=4942310', // 18 monthly payments of $308.61
  },
};

const pay = (label: string, url: string) => ({ label, url });

const goatPlans = [
  pay('Pay in full $777', checkoutLinks.goat.full),
  pay('3 monthly payments of $259', checkoutLinks.goat.three),
  pay('6 monthly payments of $129.50', checkoutLinks.goat.six),
];

const spotlightPlans = [
  pay('Pay in full $2,222', checkoutLinks.spotlight.full),
  pay('6 monthly payments of $370.33', checkoutLinks.spotlight.six),
  pay('12 monthly payments of $185.17', checkoutLinks.spotlight.twelve),
];

const legendPlans = [
  pay('Pay in full $5,555', checkoutLinks.legend.full),
  pay('6 monthly payments of $925.83', checkoutLinks.legend.six),
  pay('9 monthly payments of $617.22', checkoutLinks.legend.nine),
  pay('12 monthly payments of $462.92', checkoutLinks.legend.twelve),
  pay('18 monthly payments of $308.61', checkoutLinks.legend.eighteen),
];

const shot = (file: string, alt: string) => ({
  src: `/images/v2/${file}`,
  suggestedSrc: `/images/v2/${file}`,
  alt,
  placeholder: alt,
  sourceUrl: '',
});

const earlyBird = {
  bonusLabel: 'Early-Bird Bonus',
  bonusBody: 'The first 10 people to enroll get a free 30 minutes 1:1 session with Michelle. (Only 2 left) ($111 Value)',
  bonusHighlight: '$777 instead of $888. Save $111 when you enroll by January 7, 2027 at 11:59 PM ET.',
};

// Ribbon counts. Change the labels here. This is the only place those numbers are set.
// earlyBirdSoldOut: set to true when the 10 bonus spots are gone.
// That adds the class mk-eb-sold, which hides the "2 LEFT" ribbon and shows the two-line SOLD / OUT ribbon.
export const seatMarks = {
  goat: '21 LEFT',
  nextLevel: '8 LEFT',
  legend: '2 LEFT',
  earlyBird: '2 LEFT',
  earlyBirdSoldOut: false,
};

export const showMediaCards = false;

export const topBar = {
  brand: 'Michelle J. Lamont',
  seats: 'Only 25 seats',
  kickoff: 'Starts Jan 10, 2027',
  enroll: 'Enroll $777',
  checkoutUrl: checkoutLinks.goat.full,
};

export const hero = {
  eyebrow: 'A live transformation starting January 10th',
  season: 'Starts January 10, 2027',
  titleLead: 'G.O.A.T. 2027:',
  titleAccent: 'You Were Never Meant to Be the Best-Kept Secret in the Room.',
  accentClass: 'text-3xl sm:text-4xl lg:text-5xl',
  intro: [
    {
      text: "G.O.A.T. Your 2027 is a live transformation. When you join, you're not signing up for a course, you're stepping into an experience. G.O.A.T. Your 2027: Make the Spotlight Find You is where you retire the version of you that keeps playing small and become the person opportunities can't stop finding. ",
    },
  ],
  tagline: 'Not for a year. For the rest of your life.',
  programTagline: 'Make the Spotlight Find You',
  moods: [
    {
      image: shot('hero-card-goat.webp', 'Michelle on the beach in a blue dress, arm raised, with the words G.O.A.T. Your 2027'),
      caption: 'G.O.A.T. 2027',
      href: checkoutLinks.goat.full,
    },
    {
      image: shot('hero-card-next-level.webp', 'Michelle on the beach in a blue dress, with the words Next Level'),
      caption: 'Next Level',
      href: checkoutLinks.spotlight.full,
    },
    {
      image: shot('hero-card-legend.webp', 'Michelle in a blue dress beside a gold mirror on the beach, with the word Legend'),
      caption: 'Legend',
      href: checkoutLinks.legend.full,
    },
  ],
  cardKicker: '2027 IS YOUR YEAR',
  cardStatus: 'Enrollment Open',
  cardStart: 'Starts January 10, 2027 · 7 PM ET',
  cardTitleLines: ['G.O.A.T. Your 2027:', 'Make the Spotlight Find You'],
  cardTitle: 'G.O.A.T. Your 2027: Make the Spotlight Find You',
  cardBodyLines: [
    'Enrollment is $777 through January 7, 2027 at 11:59 PM ET.',
    'Starting January 8, the price is $888.',
  ],
  cardBody: 'Enrollment is $777 through January 7, 2027 at 11:59 PM ET. Starting January 8, the price is $888.',
  priceLabel: 'Enrollment',
  price: '$777',
  priceAfter: '$888 after',
  priceWindow: 'Through Jan 7, 11:59 PM ET',
  payFull: '',
  plans: goatPlans,
  ...earlyBird,
  cta: 'CLAIM MY G.O.A.T. SEAT',
  checkoutUrl: checkoutLinks.goat.full,
  footnote: '25 seats. Kickoff January 10, 2027, 7 PM EST.',
  background: {
    ...images.heroBackground,
    src: '/images/hero-green.webp',
    suggestedSrc: '/images/hero-green.webp',
  },
  backgroundClass: 'v2-hero-bg',
  ribbons: seatMarks,
};

export const pillars = {
  eyebrow: 'Get excited',
  titleLead: '2027 Greatest of all time.',
  titleAccent: 'Here we go!',
  titleBreak: true,
  hideNumbers: true,
  explainLead: 'Not only is 2027 the year of the goat, but G.O.A.T. means the greatest of all time.',
  explainRest: "So it's the perfect launch to create the spotlight on you.",
  items: [
    {
      number: '01',
      title: 'Be honest. Does this sound like you?',
      body: [
        "You're the one everyone calls for advice, but you're not the one getting the opportunity.",
        'You have an idea you\'ve been "about to start" for years.',
        "You walk into rooms you've earned and somehow make yourself smaller.",
        "You've watched people with half your talent get the spotlight, the clients, and the money.",
        "You start every January on fire, and by March you're back to the old you.",
        "You're doing everything right and still waiting for your life to start.",
      ],
      footer: 'If you nodded even once, keep reading. This was built for you.',
      image: {
        src: '/images/michelle-hero-full.webp',
        suggestedSrc: '/images/michelle-hero-full.webp',
        alt: 'Michelle J. Lamont, G.O.A.T. Your 2027: Make the Spotlight Find You, 25 Seats, Kickoff January 10, 2027',
        placeholder: 'Michelle J. Lamont, G.O.A.T. Your 2027: Make the Spotlight Find You, 25 Seats, Kickoff January 10, 2027',
        sourceUrl: '',
      },
      poster: true,
    },
    {
      number: '02',
      title: "It's not your fault. But it is your move.",
      body: [
        'You\'re not lazy. You\'re not unlucky. And it isn\'t that it\'s "not your time."',
        'Somewhere along the way, a version of you was built to keep you safe. Your family shaped it. School graded it. Religion and society told it what to want and how loud it was allowed to be. And it did its job: it got you here.',
        "But safe means unseen. That version of you picks your words before you speak. It talks you out of the idea before anyone hears it. It shrinks you in every room. And it's so convincing, you think it's your personality.",
        "Your brain defends that identity every single day, through every choice you make, because familiar feels safe, even when it's costing you everything. The good news is your brain can be rewired and your identity can be rebuilt. That's exactly what G.O.A.T. does.",
      ],
      footer: 'Your brain can be rewired. Your identity can be rebuilt.',
      image: shot('card02-grupal-brindis.webp', 'A group toasting together, with the words It is not your fault. But it is your move.'),
      imageFit: 'contain' as const,
    },
    {
      number: '03',
      title: 'Picture who you are by April.',
      body: [
        'You walk into a room, and the energy shifts.',
        'You say the idea out loud, and people lean in.',
        'Opportunities find you that you never applied for.',
        'You ask for more, and you get it.',
        "You make decisions from who you're becoming, not who you've been.",
        'People say your name, and it means something.',
      ],
      footer: "This isn't a plan for 2027. It's who you'll be for the rest of your life.",
      image: shot('card03-black-woman-stage.webp', 'A Black woman on stage, with the words Picture who you are by April.'),
      imageFit: 'contain' as const,
    },
  ],
};

export const about = {
  eyebrow: 'Why G.O.A.T.',
  title: "Why G.O.A.T. is different from every experience you've tried",
  quote:
    'Most transformation programs give you a pep talk and a planner. G.O.A.T. puts together what nobody else puts in one room.',
  facts: [
    { label: 'Neuroscience', title: 'Identity', detail: 'So the change actually sticks' },
    { label: '2027', title: 'An 11 year', detail: 'A master number year' },
    { label: 'With me', title: 'Four months', detail: 'Private group chat' },
    { label: 'The room', title: 'Only 25', detail: 'You will be seen' },
  ],
  markStrong: true,
  paragraphs: [
    [
      {
        text: 'Most transformation programs give you a pep talk and a planner. G.O.A.T. puts together what nobody else puts in one room:',
      },
    ],
    [
      { text: 'The ' },
      { text: 'neuroscience of identity', tone: 'strong' },
      { text: ', so the change actually sticks.' },
    ],
    [
      { text: 'Your ' },
      { text: '2027 astrology and numerology', tone: 'strong' },
      { text: ', so you know exactly where your year wants you to grow. 2027 is ' },
      { text: 'an 11, a master number year', tone: 'strong' },
      { text: '.' },
    ],
    [
      { text: "Techniques you won't find anywhere else: " },
      { text: 'contracts with the universe', tone: 'strong' },
      { text: ', ' },
      { text: 'warding your name', tone: 'strong' },
      { text: ', ' },
      { text: 'the Alter Ego Codex', tone: 'strong' },
      { text: ', and more.' },
    ],
    [
      { text: 'Four months in a private group chat with me', tone: 'strong' },
      { text: '. Not a replay library. Me, in your pocket, while you actually do it.' },
    ],
    [
      { text: 'We come back in ' },
      { text: 'April', tone: 'strong' },
      { text: ', right when most people quit on their goals.' },
    ],
  ],
  close: 'Only 25 people. You will be seen.',
  cta: 'CLAIM MY G.O.A.T. SEAT',
  checkoutUrl: checkoutLinks.goat.full,
};

export const michelle = {
  eyebrow: "Who's guiding you",
  captionKicker: 'Your guide',
  name: 'Michelle J. Lamont',
  image: shot('meet-michelle-arm-up.webp', 'Michelle J. Lamont on the beach in a blue dress, one arm raised in the sunlight'),
  imagePosition: 'top' as const,
  lead: 'I\u2019m Michelle J. Lamont: TEDx speaker, author, former red carpet TV publicist, and creator of Manifesting Miracles Academy. My award-winning podcast, Manifesting Miracles, has 1.3 million downloads and ranks in the top 0.5% of podcasts. And every hurricane season, national TV finds me.',
  paragraphs: [
    [
      {
        text: 'I didn\u2019t get here by chasing the spotlight. I got here by becoming the person it finds. In G.O.A.T. Your 2027, I\u2019ll show you exactly how.',
      },
    ],
  ],
  quote: 'Get ready, because this live experience is about to revolutionize the way that you show up in life.',
};

export const curriculum = {
  eyebrow: 'The curriculum',
  title: 'The G.O.A.T. Journey',
  intro:
    'January, February, March, April.\nAll live classes are Tuesdays and Thursdays at 7 PM ET, except Saturday, February 6.',
  chapters: [
    {
      number: '00',
      label: 'Kickoff',
      title: 'Sunday, January 10',
      aside: '7 PM EST',
      detail:
        'Meet your G.O.A.T. group, get your accountability buddy, and step into the private group chat. Kickoff is Sunday, January 10, 2027 at 7:00 PM EST.',
    },
    {
      number: '01',
      label: 'Week One',
      title: 'The Old Self Autopsy',
      aside: 'January 12 and 14',
      summary:
        "Find out exactly how your old identity has been protecting itself, trace where every belief came from, map the life you actually want, and hold a funeral for the version of you that's done.",
      techniques: [
        'The Defense Audit',
        'The Inheritance Map',
        'The Survival Proof',
        'The Dream Blueprint',
        'The Ordinary Wednesday Test',
        'The Neural Rewiring Protocol',
        'The Character Funeral',
      ],
    },
    {
      number: '02',
      label: 'Week Two',
      title: 'Name Your G.O.A.T.',
      aside: 'January 19 and 21',
      summary:
        'Meet the highest version of you, give it a name, and write the laws it lives by. Decode your 2027 numerology and the area of life your year activates.',
      techniques: [
        'The Alter Ego Codex',
        'The G.O.A.T. Constitution',
        'The Master Year Code',
        'The Profection Map',
        'The Character Resonance Scan',
        'Mirror Imprinting',
      ],
    },
    {
      number: '03',
      label: 'Week Three',
      title: 'Ward and Contract',
      aside: 'January 26 and 28',
      summary: 'Stop begging the universe and start making deals with it. Every practice runs on joy, not need.',
      techniques: ['Universal Contracts', 'The Name Ward', 'Portal Timing', 'Quantum State Scripts', 'Frequency Games'],
    },
    {
      number: '04',
      label: 'Week Four',
      title: 'Take Up Space and The G.O.A.T. Gate',
      aside: 'February 2 and 6',
      summary:
        'Learn the formula for making luck find you and how to own any room. Then on Lunar New Year, the first day of the Year of the Goat, we cross over together.',
      techniques: [
        'Luck Surface Expansion (L = D × T)',
        'The Room Command Method',
        'Spotlight Conditioning',
        'The G.O.A.T. Gate Ceremony',
      ],
    },
    {
      number: '05',
      label: 'Live It',
      title: 'February and March',
      aside: 'Recorded lessons',
      summary:
        'Recorded video and audio lessons, a workbook each month, and me in the group chat while you put it all to work in real life.',
      techniques: ['Goal Ignition', 'The Expansion Filter', 'Unreasonable Belief Training'],
    },
    {
      number: '06',
      label: 'April',
      title: 'Problem to Pipeline',
      aside: 'April 6, 8, 13, 15',
      summary:
        'While everyone else has quit, you come back. Turn every setback into fuel, speak your future in your own name, and step fully into your G.O.A.T.',
      techniques: ['The Emotion Decoder', 'Name Command', 'Pipeline Conversion', 'The Coronation'],
    },
  ],
};

const got = (strong: string, rest: string) => ({ strong, rest });

export const tiers = {
  eyebrow: 'Enrollment options',
  title: 'Claim your seat',
  ribbons: seatMarks,
  intro: 'Choose how you want to G.O.A.T. your 2027.',
  between:
    'Want to go further? G.O.A.T. starts your transformation. These two options keep you in it all year.',
  items: [
    {
      id: 'tier1',
      anchor: 'checkout-tier1',
      tone: 'light' as const,
      featured: true,
      badge: 'Only 25 seats',
      level: 'Level 01',
      title: 'G.O.A.T. Your 2027: Make the Spotlight Find You',
      price: '$777',
      priceSuffix: 'after',
      struck: '$888',
      priceNote: '',
      plans: goatPlans,
      checkoutUrl: checkoutLinks.goat.full,
      inclusions: [
        got('12 live classes', ' plus a live kickoff, with replays'),
        got('', '2 recorded video lessons and 3 recorded audio lessons'),
        got('', '4 workbooks, one for each month from January through April'),
        got('', 'Four months in a private group chat with me, January through April.'),
        got('', 'An accountability buddy from your G.O.A.T. group'),
      ],
      ...earlyBird,
      cta: 'CLAIM MY G.O.A.T. SEAT',
    },
    {
      id: 'tier2',
      anchor: 'checkout-tier2',
      tone: 'light' as const,
      featured: false,
      badge: '10 seats',
      level: 'Level 02 · Year-long',
      title: 'Next Level',
      price: '$2,222',
      priceSuffix: '',
      struck: '',
      priceNote: '',
      plans: spotlightPlans,
      checkoutUrl: checkoutLinks.spotlight.full,
      inclusions: [
        got('Everything in G.O.A.T., plus:', ''),
        got('The Spotlight Circle.', ' A quarterly group coaching day with me, four times a year, February through December.'),
        got('The Signal Check.', ' A private 30-minute check-in with me every quarter.'),
        got('The Inner Circle.', ' A small circle capped at 10 people, the same faces all year.'),
      ],
      bonusLabel: '',
      bonusBody: '',
      earlyBirdBox: {
        bonusLabel: earlyBird.bonusLabel,
        bonusBody: earlyBird.bonusBody,
        bonusHighlight: '',
      },
      bonusHighlight: 'You will be in a 10-person private group with 4 one-on-one sessions with Michelle in 2027.',
      cta: 'CLAIM MY NEXT LEVEL SEAT',
    },
    {
      id: 'tier3',
      anchor: 'checkout-tier3',
      tone: 'dark' as const,
      featured: false,
      badge: 'Only 4 seats',
      level: 'Level 03 · One on one',
      title: 'Legend',
      price: '$5,555',
      priceSuffix: '',
      struck: '',
      priceNote: '',
      plans: legendPlans,
      checkoutUrl: checkoutLinks.legend.full,
      inclusions: [
        got('Everything in G.O.A.T., plus:', ''),
        got('Legend Sessions.', ' Two private sessions with me each month for 12 months: One Deep Dive (up to an hour), and one for 30 minutes (a touchstone).'),
        got('The Legend Review.', ' Every quarter we look at your results and raise the target.'),
        got('Legend Mastermind Circle.', ' Our four of us meet quarterly, February through December, to expand and grow your focus.'),
        got('Private one-on-one Voxer communication (private chat).', ''),
        got('', 'A two-day intensive digital retreat with Michelle.'),
        got('Four Seats Only.', ' Only 4 seats.'),
      ],
      bonusLabel: 'Live 1-on-1 with Michelle',
      bonusBody: '',
      bonusHighlight: 'Once you enroll you will have a welcome 1-on-1 zoom with Michelle to go over the details of Legend',
      cta: 'CLAIM MY LEGEND SEAT',
    },
  ],
};

export const schedule = {
  ...liveSchedule,
  title: 'The schedule',
  timeNote: [{ text: 'Live classes are at 7 PM ET.' }],
  kickoffBadge: '7 PM EST',
  gateTitle: 'Tuesday, February 2 & Saturday, February 6 \u2014 The G.O.A.T. Gate',
  gateEmphasis: 'The G.O.A.T. Gate',
  gateTime: '',
  gateBody:
    'The G.O.A.T. Gate: Lunar New Year, the first day of the Year of the Goat (Asian New Year). This Saturday class replaces Thursday, February 4.',
  integrationTitle: 'Recorded video and audio lessons, plus a workbook each month',
  integrationBody:
    'Recorded video and audio lessons, a workbook each month, and the group chat while you put it all to work in real life.',
  comebackKicker: 'April · Problem to Pipeline',
  comebackBody: 'Live classes at 7 PM ET. While everyone else has quit, you come back.',
  notes: [
    { label: 'Private group chat:', text: ' January through April.' },
    {
      label: 'After G.O.A.T.:',
      text: ' Next Level keeps a quarterly Spotlight Circle (one day, four times a year) and a private 30-minute check-in every quarter, February through December. Legend includes two private sessions each month, the Legend Mastermind Circle quarterly, private Voxer, and a two-day intensive. 10 Next Level seats. 4 Legend seats.',
    },
  ],
};

export const faq = {
  eyebrow: 'Questions',
  title: 'Questions',
  items: [
    {
      question: 'Is this the same as MMA?',
      answer:
        'No. MMA is where you get 1% better every week in community. G.O.A.T. is a small, private, four-month transformation with me. Different room, different depth.',
    },
    {
      question: "What if I can't make a class live?",
      answer: 'Every class is recorded, and the private group chat keeps you connected to me and your group.',
    },
    {
      question: "I'm not very spiritual. Will this work for me?",
      answer: "Yes. Every practice comes with the neuroscience behind it, so you'll understand why it works.",
    },
    {
      question: 'Is it too late for me to start over?',
      answer: "It's not too late for you.",
    },
    {
      question: 'What if I fall off?',
      answer: "That's exactly why we come back in April. You won't be doing this alone.",
    },
    {
      question: 'How much time does it take?',
      answer: 'Two live classes a week in January, then recorded lessons and the group chat at your own pace through April.',
    },
    {
      question: 'Are there payment plans?',
      answer: 'Yes. Choose 3 or 6 monthly payments, starting at $129.50.',
    },
  ],
};

export const finalCta = {
  eyebrow: '2027 is your year',
  title: 'Two versions of you\nwill walk into 2027.',
  lead: 'Your G.O.A.T. year starts January 10.',
  closing:
    'One waits for permission. One takes up space and is ready to G.O.A.T. their year. Enrollment is $777, or 6 payments of $129.50.',
  bonusLabel: '',
  bonusBody: '',
  quote: 'Everything is always working out for you.',
  quoteName: 'Michelle J. Lamont',
  cta: 'CLAIM MY G.O.A.T. SEAT',
  checkoutUrl: checkoutLinks.goat.full,
  refunds: '',
};

export const footer = {
  line: 'Everything is always working out for you.',
};
