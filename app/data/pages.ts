export interface PageSpread {
  id: number;
  isCover?: boolean;
  isQuestionGate?: boolean;
  // Left page (text side)
  chapter?: string;
  title: string;
  text: string;
  quote?: string;
  quoteAuthor?: string;
  houseWords?: string;
  // Right page (image side)
  imageUrl: string;
  imageAlt: string;
  imageCaption?: string;
  // Optional question gate (must answer to proceed)
  question?: {
    prompt: string;
    answer: string; // case-insensitive match
    hint?: string;
    isYesNo?: boolean; // Shows yes/no buttons instead of text input
  };
}

export const pages: PageSpread[] = [
  {
    id: 0,
    isCover: true,
    title: "A Song of Ice Cream and Fat",
    text: "",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    imageAlt: "Book cover",
  },
  {
    id: 1,
    chapter: "Prologue",
    title: "The Valentine Tournament",
    text: "The king declares the Valentine's Tournament. Knights ride from across the realm, their banners snapping in the winter wind, their armor gleaming with ambition. The prize is no mere gold or glory — it is the hand of Princess Shiny, whose beauty blinds men at forty paces.\n\nThree rounds of combat, three challengers, one champion. The arena fills with noble lords and common folk alike, all eager to witness history unfold beneath the pale February sun.",
    quote: "Hahah did you see Matt Rife referenced the guy in the crowd was black? Wow his humor is almost as good as his botox! So hot.",
    quoteAuthor: "Princess Shiny",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    imageAlt: "A grand tournament arena",
    imageCaption: "The Valentine's Tournament begins",
  },
  {
    id: 2,
    chapter: "Chapter I",
    title: "The Bald Knight Arrives",
    text: "Ser Bald rides in without banners, income, squires, or a single hair on his head. His gleaming scalp catches the sun like a lighthouse, casting reflections across the tournament grounds. The crowd laughs him off — \"A monk who got lost?\" \"Did someone polish a melon and put it on a horse?\"\n\nBut the Bald Knight says nothing. He plants his sword in the dirt and waits. There is something in his silence that makes the laughter fade. You can tell he lifts alot for bench and shoulders. Also he seems to have a personality unlike many of the white knights here. Something in the way the light dances on his head that speaks of battles won and enemies vanquished.",
    quote: "Oh good boy that is an amazing poopy oh wow that's a very good job!",
    quoteAuthor: "Handsome Bald Knight",
    imageUrl: "https://images.unsplash.com/photo-1699500325700-761e52eb8625?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "A knight in shining armor",
    imageCaption: "The bald knight enters the arena",
  },
  {
    id: 3,
    chapter: "Chapter II",
    title: "Ser Boring the Mid White Guy",
    text: "The first challenger steps forward: Ser White, a knight of middling reputation from the middling lands of Middleton. He is tall and very average looking and boring but kills it with basic girls.",
    quote: "Ha. Ha. I.. always.. get.. off.. the.. wrong.. stop..",
    quoteAuthor: "Ser Boring",
    houseWords: "Haha I am white and ignorant come swoon over me.",
    imageUrl: "/3be71d0b4dfc290335b149e098636cfa.webp",
    imageAlt: "A knight defeated in combat",
    imageCaption: "Ser White falls with adequate dignity",
  },
  {
    id: 4,
    isQuestionGate: true,
    title: "Trial of Combat",
    text: "The Bald Knight faces Ser Boring in the arena. Answer to help the Bald Knight win!",
    imageUrl: "/3be71d0b4dfc290335b149e098636cfa.webp",
    imageAlt: "Combat trial",
    question: {
      prompt: "The corgi she tells you to not worry about.",
      answer: "Malatang",
      hint: "YGF",
    },
  },
  {
    id: 5,
    chapter: "Chapter III",
    title: "Ser Tony the Fat",
    text: "The ground trembles. Birds flee from nearby trees. Ser Tony the Fat — also known as the Ugly Knight — enters the arena. He is so massive that his warhorse retired in protest three villages back, and he had to walk the rest of the way so he took his range rover. His armor was forged by twelve blacksmiths working in shifts.",
    quote: "Let's get gen for lunch, I ran out of stuff to eat from my belly button.",
    quoteAuthor: "Ser Tony the Fat",
    houseWords: "Growing fat.",
    imageUrl: "/1c8cb2b8-c08c-43ab-8bd9-91c1cecc9fa3.jpg",
    imageAlt: "A massive knight falls",
    imageCaption: "The bigger they are...",
  },
  {
    id: 6,
    isQuestionGate: true,
    title: "Trial of Combat",
    text: "The Bald Knight faces Ser Tony the Fat in the arena. Answer to help the handsome fat knnight.",
    imageUrl: "/1c8cb2b8-c08c-43ab-8bd9-91c1cecc9fa3.jpg",
    imageAlt: "Combat trial",
    question: {
      prompt: "One for him, and one for her. Also hopefully they like your work experience.",
      answer: "Jellycat",
    },
  },
  {
    id: 7,
    chapter: "Chapter IV",
    title: "Ser Ed, Knight of the Clorox",
    text: "Ser Ed enters in armor so white it hurts to look at. Every piece is cleaned as if keeping things clean grants this loser a sense of control over his life. He fights with a giant sharpened mop and daddy's jewels around his neck.",
    quote: "I work out all day, why am I so small. Wait, cleaning things isn't working out?",
    quoteAuthor: "Ser Ed, Knight of the Clorox",
    houseWords: "Cleaning is coming.",
    imageUrl: "/clorox.png",
    imageAlt: "A pristine knight faces defeat",
    imageCaption: "Some stains never wash out",
  },
  {
    id: 8,
    isQuestionGate: true,
    title: "Trial of Combat",
    text: "The Bald Knight faces Ser Ed in the arena. Answer to help dirty defeat clean.",
    imageUrl: "/istockphoto-468348585-612x612.jpg",
    imageAlt: "Combat trial",
    question: {
      prompt: "Necessary for a princess who spends all days on the iron couch eating and crying.",
      answer: "Tissues",
      hint: "Something from a puddle...",
    },
  },
  {
    id: 9,
    chapter: "Chapter V",
    title: "The Champion's Reward",
    text: "Three challengers. Three victories. The crowd roars as the Bald Knight sheathes his sword and turns toward the royal pavilion. The sun sets behind him, painting the sky in shades of rose and gold — though some say the true glow came from his magnificent scalp.\n\nHe kneels before Princess Shiny, his head bowed — and gleaming. The king rises from his throne and declares him worthy. The princess descends from her seat, and in her smile, the Bald Knight finds something worth more than any crown, any glory, any amount of hair.\n\nSome say she was drawn to his inner beauty. Others say she just really liked shiny things.",
    imageUrl: "triumphant-knight-gleaming-golden-armor-flowing-red-cape-advances-scene-celebration-possibly-victory-391764357.webp",
    imageAlt: "A champion kneels before royalty",
    imageCaption: "Victory belongs to the bald",
  },
  {
    id: 10,
    chapter: "Chapter VI",
    title: "The Kidnapping",
    text: "But fate, as it often does, had other plans. Ser Ed, Knight of the Clorox, could not accept his defeat — nor the stubborn stains that now marred his armor. At the feast later he waits for Princess Shiny at the toilet, spiriting her away to Castle Retard in Columbia.\n\nThe Bald Knight received word after dessert. He said nothing. He simply mounted his horse, checked his reflection in his sword, and rode east. Some quests require many knights. This one required only one — and zero hair.",
    imageUrl: "/medieval-castle-with.jpg",
    imageAlt: "A dark castle looms",
    imageCaption: "Castle Retard awaits",
  },
  {
    id: 11,
    isQuestionGate: true,
    title: "The Rescue",
    text: "The Bald Knight arrives at Castle Retard. He needs help to rescue the princess. He decides to tame a wild dragon.",
    imageUrl: "/medieval-castle-with.jpg",
    imageAlt: "The rescue",
    question: {
      prompt: "What is the dragon's name?",
      answer: "Hotpot",
    },
  },
  {
    id: 12,
    chapter: "Epilogue",
    title: "And So It Was Written",
    text: "Ser White returned to his lands to continue being adequate. He dated an adequate woman and had an adequate number of cats. His tombstone would one day read: \"He Was Fine.\"\n\nSer Tony the Fat opened a meat pie tavern called \"The Ugly Knight.\" It became famous across the realm — not for the quality of the pies, but for the quantity. He died happy, surrounded by pastry.\n\nSer Ed was last seen washing his armor in a river, muttering about stain removal techniques. Some say he wanders still, searching for the perfect cleaning solution.\n\nThe Bald Knight rescued Princess Shiny from Castle Retard and brought her home. They now live happily together on the iron couch, watching shows about dragons and eating takeout. Never revealing his name, never growing a hair, never losing again. And they lived shinily ever after.",
    quote: "It was written, in the chronicles of the realm, that bald > all.",
    imageUrl: "/dragon.png",
    imageAlt: "Happily ever after",
    imageCaption: "The End?",
  },
  {
    id: 13,
    isQuestionGate: true,
    title: "A Valentine's Question",
    text: "The Bald Knight has one final question for you...",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    imageAlt: "A Valentine's question",
    question: {
      prompt: "Will you be the Bald Knight's Valentine?",
      answer: "yes",
      isYesNo: true,
    },
  },
];
