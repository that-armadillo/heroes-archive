export type Category = 'Film' | 'TV' | 'Game' | 'Comics' | 'Literature'

export type Hero = {
  id: string
  name: string
  alias?: string
  source: string
  category: Category
  image: string
  virtues: Virtue[]
  primaryVirtue: Virtue
  shortDescription: string
  lookToThemWhen: string
  needs: Need[]
  strengths: string[]
  flaws: string[]
  lesson: string
}

export const virtues = [
  'Courage',
  'Compassion',
  'Duty',
  'Responsibility',
  'Leadership',
  'Resilience',
  'Integrity',
  'Wisdom',
  'Self-Control',
  'Hope',
  'Loyalty',
  'Humility',
  'Justice',
  'Curiosity',
  'Discipline',
  'Mercy',
  'Conviction',
  'Adaptability',
] as const

export type Virtue = (typeof virtues)[number]

// The situations under "What do you need today?". Two or three heroes each keeps the answer short.
export const needs = [
  "I'm overwhelmed",
  "I've been knocked down",
  'I have to lead',
  "I'm angry",
  'I need hope',
  "I can't decide",
  'I feel alone',
  'I regret something',
  'I have to stand my ground',
  'I need discipline',
  "I'm stuck on a problem",
] as const

export type Need = (typeof needs)[number]

export const categories: Category[] = ['Film', 'TV', 'Game', 'Comics', 'Literature']

// Placeholder for a hero with no picture yet. Exported so the build accepts it while every hero has one.
export const portrait = (id: string, initials: string, accent: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 820">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#17120d"/>
          <stop offset=".55" stop-color="#2a241d"/>
          <stop offset="1" stop-color="#0b1114"/>
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".3" r=".72">
          <stop offset="0" stop-color="${accent}" stop-opacity=".42"/>
          <stop offset=".62" stop-color="${accent}" stop-opacity=".08"/>
          <stop offset="1" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="table" tableValues="0 .12"/></feComponentTransfer>
        </filter>
      </defs>
      <rect width="640" height="820" fill="url(#bg)"/>
      <rect width="640" height="820" fill="url(#glow)"/>
      <path d="M92 98h456v624H92z" fill="none" stroke="${accent}" stroke-opacity=".38" stroke-width="3"/>
      <path d="M124 132h392v556H124z" fill="none" stroke="#e6d2a6" stroke-opacity=".12" stroke-width="1"/>
      <circle cx="320" cy="314" r="112" fill="${accent}" fill-opacity=".24" stroke="#f2ddad" stroke-opacity=".28" stroke-width="2"/>
      <path d="M170 612c21-93 80-148 150-148s129 55 150 148" fill="${accent}" fill-opacity=".18" stroke="#f2ddad" stroke-opacity=".22" stroke-width="2"/>
      <text x="320" y="346" text-anchor="middle" font-family="Georgia, serif" font-size="112" fill="#f4ead8" fill-opacity=".88">${initials}</text>
      <text x="320" y="758" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="18" letter-spacing="5" fill="#d2b06f" fill-opacity=".72">${id.replaceAll('-', ' ').toUpperCase()}</text>
      <rect width="640" height="820" filter="url(#grain)" opacity=".42"/>
    </svg>`

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const heroImage = (fileName: string) => `/heroes/${fileName}`

export const heroes: Hero[] = [
  {
    id: 'ted-lasso',
    name: 'Ted Lasso',
    source: 'Ted Lasso',
    category: 'TV',
    image: heroImage('ted-lasso.jpeg'),
    virtues: ['Compassion', 'Hope', 'Humility', 'Leadership'],
    primaryVirtue: 'Hope',
    shortDescription: 'A gentle leader who treats belief as a daily practice, especially when life is unkind.',
    lookToThemWhen: 'You need to lead with warmth without pretending everything is easy.',
    needs: ['I have to lead', 'I need hope'],
    strengths: ['Creates safety for others', 'Finds dignity in ordinary kindness', 'Builds teams through trust'],
    flaws: ['Can hide pain behind optimism', 'May avoid conflict until it demands attention'],
    lesson: 'Kindness is not softness. It can be the discipline that keeps people whole.',
  },
  {
    id: 'bruce-wayne',
    name: 'Bruce Wayne',
    alias: 'Batman',
    source: 'The Dark Knight Trilogy',
    category: 'Film',
    image: heroImage('bruce-wayne.jpeg'),
    virtues: ['Discipline', 'Justice', 'Resilience', 'Self-Control'],
    primaryVirtue: 'Discipline',
    shortDescription: 'A wounded guardian who turns fear and grief into a demanding code of protection.',
    lookToThemWhen: 'You need discipline, restraint, or the will to keep standing after loss.',
    needs: ["I've been knocked down", 'I need discipline'],
    strengths: ['Trains with relentless focus', 'Acts when institutions fail', 'Refuses to be ruled by fear'],
    flaws: ['Can isolate himself', 'May confuse sacrifice with self-erasure'],
    lesson: 'Pain can become purpose, but purpose must not cost you your humanity.',
  },
  {
    id: 'peter-parker',
    name: 'Peter Parker',
    alias: 'Spider-Man',
    source: 'Spider-Man',
    category: 'Film',
    image: heroImage('peter-parker.jpeg'),
    virtues: ['Responsibility', 'Compassion', 'Courage', 'Humility'],
    primaryVirtue: 'Responsibility',
    shortDescription: 'A young hero who keeps choosing responsibility even when life gives him every reason to quit.',
    lookToThemWhen: 'You feel overwhelmed but still know the right thing is yours to do.',
    needs: ["I'm overwhelmed"],
    strengths: ['Protects people at personal cost', 'Keeps humor alive under pressure', 'Learns through failure'],
    flaws: ['Carries guilt too heavily', 'Often tries to handle everything alone'],
    lesson: 'Responsibility is not about being flawless. It is about returning to what matters.',
  },
  {
    id: 'mark-grayson',
    name: 'Mark Grayson',
    alias: 'Invincible',
    source: 'Invincible',
    category: 'TV',
    image: heroImage('mark-grayson.jpeg'),
    virtues: ['Resilience', 'Hope', 'Courage', 'Compassion'],
    primaryVirtue: 'Resilience',
    shortDescription: 'An earnest hero learning that real strength includes tenderness, doubt, and recovery.',
    lookToThemWhen: 'You have been knocked down and need permission to rise imperfectly.',
    needs: ["I've been knocked down"],
    strengths: ['Keeps his heart open', 'Endures brutal setbacks', 'Keeps wrestling with his conscience'],
    flaws: ['Can lose control when his family is threatened', 'Struggles under inherited expectations'],
    lesson: 'Being invincible is less important than staying humane after you have been hurt.',
  },
  {
    id: 'commander-shepard',
    name: 'Commander Shepard',
    source: 'Mass Effect',
    category: 'Game',
    image: heroImage('commander-shepard.jpeg'),
    virtues: ['Leadership', 'Courage', 'Duty', 'Conviction'],
    primaryVirtue: 'Leadership',
    shortDescription: 'A decisive commander who carries impossible responsibility without abandoning their people.',
    lookToThemWhen: 'You need to take command, make a hard choice, or act despite uncertainty.',
    needs: ['I have to lead', "I can't decide"],
    strengths: ['Leads under extreme pressure', 'Inspires loyalty in others', 'Acts decisively when stakes are high'],
    flaws: ['Can carry too much alone', 'May become consumed by duty'],
    lesson: 'You do not need perfect certainty to lead. You need courage, commitment, and responsibility.',
  },
  {
    id: 'thane-krios',
    name: 'Thane Krios',
    source: 'Mass Effect',
    category: 'Game',
    image: heroImage('thane-krios.jpeg'),
    virtues: ['Discipline', 'Humility', 'Wisdom', 'Conviction'],
    primaryVirtue: 'Discipline',
    shortDescription: 'A penitent assassin seeking grace through clarity, service, and honest remembrance.',
    lookToThemWhen: 'You need to face regret without surrendering to it.',
    needs: ['I regret something'],
    strengths: ['Lives with spiritual focus', 'Accepts consequence without theatrics', 'Protects others with precision'],
    flaws: ['Can detach from ordinary life', 'May mistake penance for peace'],
    lesson: 'Redemption begins when you stop hiding from the truth and still choose good.',
  },
  {
    id: 'kaidan-alenko',
    name: 'Kaidan Alenko',
    source: 'Mass Effect',
    category: 'Game',
    image: heroImage('kaidan-alenko.jpeg'),
    virtues: ['Integrity', 'Self-Control', 'Loyalty', 'Responsibility'],
    primaryVirtue: 'Integrity',
    shortDescription: 'A steady officer whose strength is measured by restraint, discernment, and trust earned slowly.',
    lookToThemWhen: 'You need calm judgment instead of intensity for its own sake.',
    needs: ["I'm overwhelmed"],
    strengths: ['Questions authority thoughtfully', 'Maintains emotional steadiness', 'Balances loyalty with conscience'],
    flaws: ['Can become guarded', 'May hesitate when trust has been shaken'],
    lesson: 'Integrity is often quiet. It shows up as consistency when pressure rises.',
  },
  {
    id: 'matt-murdock',
    name: 'Matt Murdock',
    alias: 'Daredevil',
    source: 'Daredevil',
    category: 'TV',
    image: heroImage('matt-murdock.jpeg'),
    virtues: ['Justice', 'Conviction', 'Resilience', 'Mercy'],
    primaryVirtue: 'Conviction',
    shortDescription: 'A conflicted protector wrestling with anger, faith, justice, and the cost of violence.',
    lookToThemWhen: 'You need conviction without letting rage become your compass.',
    needs: ["I'm angry", 'I have to stand my ground'],
    strengths: ['Defends the vulnerable', 'Endures pain with fierce will', 'Keeps searching for mercy'],
    flaws: ['Can be self-destructive', 'May blur justice with punishment'],
    lesson: 'Conviction needs mercy beside it, or it becomes another kind of darkness.',
  },
  {
    id: 'cullen-rutherford',
    name: 'Cullen Rutherford',
    source: 'Dragon Age',
    category: 'Game',
    image: heroImage('cullen-rutherford.jpeg'),
    virtues: ['Responsibility', 'Discipline', 'Humility', 'Resilience'],
    primaryVirtue: 'Responsibility',
    shortDescription: 'A soldier rebuilding himself through accountability, sobriety, and imperfect service.',
    lookToThemWhen: 'You need to change without denying who you have been.',
    needs: ['I regret something', 'I need discipline'],
    strengths: ['Owns past mistakes', 'Creates structure in crisis', 'Chooses recovery day by day'],
    flaws: ['Can be rigid', 'Carries shame longer than needed'],
    lesson: 'Growth is not a grand speech. It is repeated accountability in ordinary moments.',
  },
  {
    id: 'jon-snow',
    name: 'Jon Snow',
    source: 'A Song of Ice and Fire / Game of Thrones',
    category: 'TV',
    image: heroImage('jon-snow.jpeg'),
    virtues: ['Duty', 'Leadership', 'Loyalty', 'Courage'],
    primaryVirtue: 'Duty',
    shortDescription: 'A reluctant leader shaped by life as an outsider, loyalty, and the burden of doing what others avoid.',
    lookToThemWhen: 'You need to do your duty even when it makes you lonely.',
    needs: ['I feel alone', 'I have to stand my ground'],
    strengths: ['Protects people beyond his tribe', 'Leads from the front', 'Chooses principle over comfort'],
    flaws: ['Can be politically naive', 'Tends to absorb burdens silently'],
    lesson: 'Honor matters most when it costs you something and still protects the living.',
  },
  {
    id: 'steve-rogers',
    name: 'Steve Rogers',
    alias: 'Captain America',
    source: 'Marvel Cinematic Universe',
    category: 'Film',
    image: heroImage('steve-rogers.jpeg'),
    virtues: ['Integrity', 'Courage', 'Leadership', 'Loyalty'],
    primaryVirtue: 'Integrity',
    shortDescription: 'A principled soldier whose power comes from moral clarity more than physical strength.',
    lookToThemWhen: 'You need to stand your ground without becoming cruel.',
    needs: ['I have to stand my ground'],
    strengths: ['Acts from conscience', 'Protects the vulnerable', 'Inspires others through example'],
    flaws: ['Can be stubborn', 'May struggle to adapt when ideals meet ambiguity'],
    lesson: 'Your values are real only when they guide you under pressure.',
  },
  {
    id: 'garrus-vakarian',
    name: 'Garrus Vakarian',
    source: 'Mass Effect',
    category: 'Game',
    image: heroImage('garrus-vakarian.jpeg'),
    virtues: ['Loyalty', 'Justice', 'Adaptability', 'Courage'],
    primaryVirtue: 'Loyalty',
    shortDescription: 'A loyal marksman learning to temper righteous anger with trust and perspective.',
    lookToThemWhen: 'You need a loyal friend beside you, or need to refine your sense of justice.',
    needs: ["I'm angry", 'I feel alone'],
    strengths: ['Reliable under fire', 'Learns from mentors and mistakes', 'Acts with protective loyalty'],
    flaws: ['Can become vigilante-minded', 'May chase clean answers in messy systems'],
    lesson: 'Loyalty is strongest when it helps you become wiser, not merely angrier.',
  },
  {
    id: 'clark-kent',
    name: 'Clark Kent',
    alias: 'Superman',
    source: 'Superman',
    category: 'Film',
    image: heroImage('clark-kent.jpeg'),
    virtues: ['Hope', 'Compassion', 'Humility', 'Responsibility'],
    primaryVirtue: 'Hope',
    shortDescription: 'A powerful idealist whose gentleness is the point, not a weakness to overcome.',
    lookToThemWhen: 'You need hope that is active, decent, and grounded in care.',
    needs: ['I need hope'],
    strengths: ['Uses power protectively', 'Believes people can be better', 'Chooses restraint and kindness'],
    flaws: ['Can feel isolated by expectation', 'May over-identify with being a symbol'],
    lesson: 'The highest form of strength is making people feel safe around it.',
  },
  {
    id: 'aragorn',
    name: 'Aragorn',
    source: 'The Lord of the Rings',
    category: 'Film',
    image: heroImage('aragorn.jpeg'),
    virtues: ['Leadership', 'Humility', 'Courage', 'Wisdom'],
    primaryVirtue: 'Leadership',
    shortDescription: 'A hidden king who earns authority through service, patience, and reverence for others.',
    lookToThemWhen: 'You need to accept responsibility without craving status.',
    needs: ['I have to lead'],
    strengths: ['Leads through service', 'Waits until the moment is right', 'Unites people across fear'],
    flaws: ['Can delay claiming his role', 'Carries inherited doubt'],
    lesson: 'True authority is prepared in humility long before it is recognized.',
  },
  {
    id: 'luke-skywalker',
    name: 'Luke Skywalker',
    source: 'Star Wars',
    category: 'Film',
    image: heroImage('luke-skywalker.jpeg'),
    virtues: ['Hope', 'Mercy', 'Courage', 'Conviction'],
    primaryVirtue: 'Mercy',
    shortDescription: 'A hopeful apprentice whose greatest victory is refusing to give up on the good in another.',
    lookToThemWhen: 'You need faith without naivety, or mercy when anger feels justified.',
    needs: ["I'm angry", 'I need hope'],
    strengths: ['Chooses compassion over revenge', 'Grows through failure', 'Trusts the possibility of redemption'],
    flaws: ['Can rush ahead unprepared', 'May fear repeating old failures'],
    lesson: 'Hope is a choice you may have to make while your hands are shaking.',
  },
  {
    id: 'sam-winchester',
    name: 'Sam Winchester',
    source: 'Supernatural',
    category: 'TV',
    image: heroImage('sam-winchester.jpeg'),
    virtues: ['Compassion', 'Resilience', 'Curiosity', 'Loyalty'],
    primaryVirtue: 'Compassion',
    shortDescription: 'A burdened seeker who keeps looking for answers, healing, and the human being behind the monster.',
    lookToThemWhen: 'You need empathy and research in equal measure.',
    needs: ["I'm stuck on a problem"],
    strengths: ['Seeks understanding before judgment', 'Endures long emotional trials', 'Stays loyal through darkness'],
    flaws: ['Can be consumed by guilt', 'May trust dangerous possibilities too long'],
    lesson: 'Compassion can be brave when it looks directly at what others fear.',
  },
  {
    id: 'chidi-anagonye',
    name: 'Chidi Anagonye',
    source: 'The Good Place',
    category: 'TV',
    image: heroImage('chidi-anagonye.jpeg'),
    virtues: ['Wisdom', 'Integrity', 'Compassion', 'Curiosity'],
    primaryVirtue: 'Wisdom',
    shortDescription: 'A moral philosopher learning that ethics must eventually become lived courage.',
    lookToThemWhen: 'You need to think clearly, but also need to stop hiding inside thought.',
    needs: ["I can't decide"],
    strengths: ['Cares deeply about doing right', 'Studies questions with sincerity', 'Teaches with patience'],
    flaws: ['Can become paralyzed by choice', 'May mistake anxiety for rigor'],
    lesson: 'Reflection matters, but goodness also needs action, repair, and practice.',
  },
  {
    id: 'reed-richards',
    name: 'Reed Richards',
    alias: 'Mr. Fantastic',
    source: 'Fantastic Four',
    category: 'Film',
    image: heroImage('reed-richards.jpeg'),
    virtues: ['Curiosity', 'Responsibility', 'Adaptability', 'Wisdom'],
    primaryVirtue: 'Curiosity',
    shortDescription: 'A brilliant explorer learning that intellect is most noble when tethered to family and care.',
    lookToThemWhen: 'You need curiosity, invention, or the humility to let love correct your logic.',
    needs: ["I'm stuck on a problem"],
    strengths: ['Solves problems creatively', 'Keeps reaching beyond known limits', 'Uses knowledge to protect others'],
    flaws: ['Can overlook his family while saving the world', 'May over-trust intellect alone'],
    lesson: 'Genius becomes wisdom when it remembers who it is responsible to.',
  },
  {
    id: 'fox-mulder',
    name: 'Fox Mulder',
    source: 'The X-Files',
    category: 'TV',
    image: portrait('fox-mulder', 'FM', '#6f9f7a'),
    virtues: ['Conviction', 'Curiosity', 'Loyalty', 'Courage'],
    primaryVirtue: 'Conviction',
    shortDescription: 'A gifted profiler who trades his standing at the FBI for a search for his missing sister and a truth few will believe.',
    lookToThemWhen: 'You feel alone in what you believe and need the will to keep asking.',
    needs: ['I feel alone'],
    strengths: ['Keeps going when colleagues dismiss him', 'Takes seriously what others laugh at', 'Values the partner who challenges him'],
    flaws: ['Can let personal feelings cloud his judgment', 'May chase the truth alone and leave Scully to catch up'],
    lesson: 'Belief can survive being laughed at. It stays honest when you let someone question it.',
  },
  {
    id: 'adam-jensen',
    name: 'Adam Jensen',
    source: 'Deus Ex',
    category: 'Game',
    image: portrait('adam-jensen', 'AJ', '#d9a441'),
    virtues: ['Adaptability', 'Resilience', 'Integrity', 'Courage'],
    primaryVirtue: 'Adaptability',
    shortDescription: 'A former SWAT officer rebuilt with augmentations he never asked for, learning to live in a body he did not choose.',
    lookToThemWhen: 'You have been changed by something you did not choose and need to find your footing again.',
    needs: ["I've been knocked down"],
    strengths: ['Refuses an order his conscience rejects', 'Learns to use what was forced on him', 'Stays resourceful when he works alone'],
    flaws: ['Hides pain behind stoicism and dry sarcasm', 'Can fix on a goal and shut out everything else'],
    lesson: 'You may not choose what changes you. You still choose what you do with it.',
  },
  {
    id: 'lucy-maclean',
    name: 'Lucy MacLean',
    source: 'Fallout',
    category: 'TV',
    image: portrait('lucy-maclean', 'LM', '#4f86c6'),
    virtues: ['Compassion', 'Hope', 'Courage', 'Justice'],
    primaryVirtue: 'Compassion',
    shortDescription: 'A sheltered Vault dweller who keeps choosing kindness in a wasteland that rarely returns it.',
    lookToThemWhen: 'Every option looks wrong and you need a principle to decide by.',
    needs: ["I can't decide"],
    strengths: ['Treats others as she wants to be treated', 'Tries to talk before she fights', 'Seeks justice instead of revenge'],
    flaws: ['Can trust strangers too easily', 'May judge others by rules she breaks under pressure'],
    lesson: 'Kindness that has never been tested is only a habit. Keep choosing it once you know what it costs.',
  },
  {
    id: 'maximus',
    name: 'Maximus',
    source: 'Fallout',
    category: 'TV',
    image: portrait('maximus', 'M', '#8a96a3'),
    virtues: ['Courage', 'Resilience', 'Compassion', 'Conviction'],
    primaryVirtue: 'Courage',
    shortDescription: 'An orphan raised by the Brotherhood of Steel who longs to be a knight, then learns that power alone will not make him good.',
    lookToThemWhen: 'You did wrong chasing something you wanted and need to choose better now.',
    needs: ['I regret something'],
    strengths: ['Breaks with the Brotherhood to protect children', 'Defends people who will not stand up for him', 'Keeps fighting when his armor fails'],
    flaws: ['Can act on impulse and anger', 'May lie and hurt others to protect his ambition'],
    lesson: 'Armor can make you powerful. Only your choices can make you good.',
  },
]
