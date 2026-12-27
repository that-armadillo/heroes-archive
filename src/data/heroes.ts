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
    strengths: ['Builds teams through trust', 'Forgives Rebecca for hiring him to fail', 'Learns to ask for help'],
    flaws: ["Hides his panic attacks and his father's suicide behind jokes", 'May avoid conflict until it demands attention'],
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
    shortDescription: 'A wounded guardian who turns grief into a code, takes the blame for Harvey Dent, and finally lets the mask go.',
    lookToThemWhen: 'You need discipline, restraint, or the will to keep standing after loss.',
    needs: ["I've been knocked down", 'I need discipline'],
    strengths: ['Trains with relentless focus', 'Takes the blame so Gotham can keep its hope', "Refuses to kill the Joker, even after Rachel's death"],
    flaws: ['Shuts himself away for eight years after losing Rachel', 'May confuse sacrifice with self-erasure'],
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
    shortDescription: 'A young hero who loses Aunt May, lets the world forget him, and still chooses to help.',
    lookToThemWhen: 'You feel overwhelmed but still know the right thing is yours to do.',
    needs: ["I'm overwhelmed"],
    strengths: ['Tries to cure his enemies instead of sending them to die', 'Gives up everyone who knows him to keep them safe', 'Keeps humor alive under pressure'],
    flaws: ["Carries guilt too heavily, above all for Aunt May's death", 'Cuts himself off from the people he loves to protect them'],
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
    shortDescription: "An earnest hero who survives his father's betrayal and has to decide what his own strength is for.",
    lookToThemWhen: 'You have been knocked down and need permission to rise imperfectly.',
    needs: ["I've been knocked down"],
    strengths: ['Refuses to help his father conquer Earth', 'Gets back up after Omni-Man and Conquest nearly kill him', 'Stays open to repairing things with his father'],
    flaws: ['Loses control when his family is hurt, as with Angstrom Levy', 'Carries impossible choices alone, like the truce with Thragg'],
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
    shortDescription: 'A decisive commander who dies, comes back, and unites a divided galaxy without abandoning their people.',
    lookToThemWhen: 'You need to take command, make a hard choice, or act despite uncertainty.',
    needs: ['I have to lead', "I can't decide"],
    strengths: ['Leads under extreme pressure', 'Turns a crew of outsiders into a loyal team', 'Faces the last choice at the Crucible when no option is clean'],
    flaws: ['Can carry too much alone, above all the loss on Virmire', 'May become consumed by duty'],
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
    shortDescription: 'A dying assassin who seeks forgiveness for the lives he took and the family he left unprotected.',
    lookToThemWhen: 'You need to face regret without surrendering to it.',
    needs: ['I regret something'],
    strengths: ['Stops his son from becoming a killer', 'Spends his last strength protecting the salarian councilor', 'Says his last prayer for Shepard, not himself'],
    flaws: ['Left his family alone, and his wife was killed for his work', 'Can detach from his own actions, as if only his body acted'],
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
    shortDescription: 'A steady officer who lost control once, killed a cruel teacher, and has chosen restraint ever since.',
    lookToThemWhen: 'You need calm judgment instead of intensity for its own sake.',
    needs: ["I'm overwhelmed"],
    strengths: ['Turns a painful past into self-control', 'Challenges even Shepard over working with Cerberus', 'Balances loyalty with conscience'],
    flaws: ['Can hold back trust long after it is earned', 'May judge a friend before he hears the whole story'],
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
    shortDescription: 'A blind lawyer and vigilante torn between faith, rage, and the belief that even his enemies can be saved.',
    lookToThemWhen: 'You need conviction without letting rage become your compass.',
    needs: ["I'm angry", 'I have to stand my ground'],
    strengths: ['Defends the vulnerable', 'Takes a bullet for Fisk, the man he has most reason to hate', 'Gives up his secret in court to save Karen'],
    flaws: ["Tries to kill Bullseye in revenge for Foggy's murder", 'Can be self-destructive'],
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
    shortDescription: 'A former templar, scarred by torture, who gives up lyrium and rebuilds himself through imperfect service.',
    lookToThemWhen: 'You need to change without denying who you have been.',
    needs: ['I regret something', 'I need discipline'],
    strengths: ['Stands up to Meredith when her orders go too far', 'Owns how wrongly he once saw mages', 'Chooses recovery day by day'],
    flaws: ['Let trauma harden into prejudice', 'Carries shame longer than needed'],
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
    shortDescription: 'An outsider who is murdered for doing right, comes back, and still puts duty above love and a crown.',
    lookToThemWhen: 'You need to do your duty even when it makes you lonely.',
    needs: ['I feel alone', 'I have to stand my ground'],
    strengths: ['Lets the wildlings through the Wall to save them', 'Refuses the throne he was born to', 'Stops Daenerys, though he loves her'],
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
    shortDescription: 'A principled soldier who gives up approval, and finally the shield itself, to live by his conscience.',
    lookToThemWhen: 'You need to stand your ground without becoming cruel.',
    needs: ['I have to stand my ground'],
    strengths: ['Jumps on the grenade before he has any power', 'Refuses to sign the Accords against his conscience', 'Passes the shield to Sam when it is time'],
    flaws: ["Hides the truth about the death of Tony's parents", 'Can be so sure he is right that he splits his own team'],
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
    shortDescription: 'A loyal marksman who loses his squad to a betrayal and has to choose between revenge and justice.',
    lookToThemWhen: 'You need a loyal friend beside you, or need to refine your sense of justice.',
    needs: ["I'm angry", 'I feel alone'],
    strengths: ['Becomes Archangel when the law will not act', 'Learns from mentors and mistakes', 'Stands by Shepard to the end'],
    flaws: ['Hunts Sidonis for revenge and calls it justice', 'Pushes his own team past its limits'],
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
    shortDescription: 'A powerful idealist who dies for a world that fears him. His gentleness is the point, not a weakness to overcome.',
    lookToThemWhen: 'You need hope that is active, decent, and grounded in care.',
    needs: ['I need hope'],
    strengths: ['Gives his life to stop Doomsday', 'Believes people can be better', 'Uses power protectively'],
    flaws: ['Has to live with killing Zod to save a family', 'Can feel isolated by expectation'],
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
    strengths: ['Lets Frodo go when he could take the Ring', 'Comforts Boromir instead of judging him', 'Marches on the Black Gate to give Frodo a chance'],
    flaws: ['Can delay claiming his role', "Fears that he carries Isildur's weakness"],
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
    shortDescription: 'A hopeful Jedi who saves his father by refusing to kill him, then fails his nephew and has to find hope again.',
    lookToThemWhen: 'You need faith without naivety, or mercy when anger feels justified.',
    needs: ["I'm angry", 'I need hope'],
    strengths: ['Sees good in Vader when no one else does', 'Throws away his lightsaber rather than kill his father', 'Gives his last strength to save the Resistance'],
    flaws: ['Draws his lightsaber on his sleeping nephew in a moment of fear', 'Hides in exile after he fails'],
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
    shortDescription: 'A hunter who looks for the human being behind the monster, and gives himself up to end the apocalypse he helped start.',
    lookToThemWhen: 'You need empathy and research in equal measure.',
    needs: ["I'm stuck on a problem"],
    strengths: ['Seeks understanding before judgment', 'Drags Lucifer back into the Cage and goes in with him', 'Stays loyal through darkness'],
    flaws: ['Trusts Ruby and becomes addicted to demon blood', 'Can be consumed by guilt'],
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
    shortDescription: 'A moral philosopher whose fear of choosing wrong gets him killed, until he learns to choose and be at peace.',
    lookToThemWhen: 'You need to think clearly, but also need to stop hiding inside thought.',
    needs: ["I can't decide"],
    strengths: ['Teaches Eleanor to be good, with real patience', 'Gives up his memories of her to protect the experiment', 'Walks through the last door without fear'],
    flaws: ['Hurts the people he loves by never deciding', 'May mistake anxiety for rigor'],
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
    shortDescription: 'A brilliant explorer who has to solve an impossible problem without giving up his son.',
    lookToThemWhen: 'You need curiosity, invention, or the humility to let love correct your logic.',
    needs: ["I'm stuck on a problem"],
    strengths: ['Refuses to trade Franklin for the safety of Earth', 'Keeps looking for a third way when offered two bad ones', 'Uses knowledge to protect others'],
    flaws: ['Uses his own son as bait when the plan needs it', 'May over-trust intellect alone'],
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
    shortDescription: 'A gifted profiler who gives up his standing at the FBI to find his sister, and in the end has to let her go.',
    lookToThemWhen: 'You feel alone in what you believe and need the will to keep asking.',
    needs: ['I feel alone'],
    strengths: ['Keeps going when colleagues dismiss him', 'Values the partner who challenges him', 'Accepts that Samantha is dead and finds peace'],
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
    shortDescription: 'A former SWAT officer rebuilt without his consent, who learns that people he trusted had been using his DNA.',
    lookToThemWhen: 'You have been changed by something you did not choose and need to find your footing again.',
    needs: ["I've been knocked down"],
    strengths: ['Refuses an order to shoot a boy', 'Learns to use what was forced on him', 'Shuts down the signal that drives augmented people mad'],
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
    shortDescription: 'A Vault dweller who keeps choosing kindness, even after she learns that her father destroyed a city.',
    lookToThemWhen: 'Every option looks wrong and you need a principle to decide by.',
    needs: ["I can't decide"],
    strengths: ['Gives the Ghoul his medicine after he sold her', 'Tries to talk before she fights', "Rejects her father's peace because it takes away free will"],
    flaws: ['Can trust strangers too easily', 'Breaks her own rule and puts the control chip in her father'],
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
    shortDescription: 'An orphan of Shady Sands who longs to be a Brotherhood knight, then learns that power alone will not make him good.',
    lookToThemWhen: 'You did wrong chasing something you wanted and need to choose better now.',
    needs: ['I regret something'],
    strengths: ['Turns on the Brotherhood to save ghoul children', 'Faces a Deathclaw without his armor to protect Freeside', 'Makes peace with Thaddeus after trying to kill him'],
    flaws: ['Lets Knight Titus die and takes his name', 'Can act on impulse and anger'],
    lesson: 'Armor can make you powerful. Only your choices can make you good.',
  },
]
