// "Learn AI" course — a beginner's college-style course that lives on the site.
// Lessons are added one at a time, in order. Each lesson is a list of blocks
// rendered by app/learn/[slug]/page.tsx. Educational only.

export type LessonBlock =
  | { type: "part"; title: string; minutes: number }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "term"; term: string; definition: string }
  | { type: "map"; text: string }
  | {
      type: "quiz";
      question: string;
      options: string[];
      answer: number;
      explanation: string;
    };

export interface Lesson {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  minutes: number;
  objectives: string[];
  blocks: LessonBlock[];
  nextTitle?: string;
}

export const COURSE_TITLE = "AI 101 — Learn AI From the Ground Up";
export const COURSE_BLURB =
  "A beginner's course in how artificial intelligence actually works — plain language, no math degree, no hype. Each lesson is about 30 minutes and ends by pointing at the real companies on the map that make that part of AI happen. Take them in order.";

// Topics planned for the rest of the course. They unlock one at a time.
export const COURSE_SYLLABUS: { number: number; title: string }[] = [
  { number: 1, title: "What AI Actually Is" },
  { number: 2, title: "How a Model Is Trained — Data, Chips, and the Data-Center Bill" },
  { number: 3, title: "Talking to the Machine — Prompts, Context, and Chatbots" },
  { number: 4, title: "AI That Sees and Hears — Images, Video, and Voice" },
  { number: 5, title: "Agents — When AI Stops Answering and Starts Doing" },
  { number: 6, title: "Limits, Risks, and What AI Can't Do" },
];

export const LESSONS: Lesson[] = [
  {
    slug: "lesson-1-what-ai-actually-is",
    number: 1,
    title: "What AI Actually Is",
    subtitle:
      "Programs follow rules people wrote. AI learns the rules from examples. That one difference explains almost everything else in this course.",
    minutes: 30,
    objectives: [
      "Explain in one sentence what today's AI actually does",
      "Tell the difference between a normal program and a learned model",
      "Explain training vs. using a model (inference), and what a parameter is",
      "Say why chatbots sometimes state false things with total confidence",
      "Point at the layers of the web where each idea from this lesson lives",
    ],
    blocks: [
      { type: "part", title: "First, what the word “AI” is hiding", minutes: 5 },
      {
        type: "p",
        text: "“Artificial intelligence” sounds like one thing. It isn't. It's an umbrella word for a family of techniques that let computers do tasks that used to require human judgment — recognizing a face, understanding a sentence, predicting what happens next.",
      },
      {
        type: "p",
        text: "Every AI system you can use today is what researchers call **narrow AI**: it is very good at one kind of task and helpless outside it. The AI that beats the world champion at chess cannot drive a car. The AI that writes essays cannot fold laundry. The all-purpose, human-level machine intelligence of movies — “general AI” — does not exist yet, and nobody can tell you when, or if, it will.",
      },
      {
        type: "p",
        text: "So for the rest of this course, when we say AI, we mean the real, narrow, working kind — the kind that is already inside your phone, your search results, and the companies on this website's map.",
      },
      { type: "part", title: "The old way vs. the AI way", minutes: 5 },
      {
        type: "p",
        text: "Traditional software works like a recipe. A programmer writes exact rules: *if this happens, do that*. A thermostat is a recipe. A calculator is a recipe. Recipes are reliable, but they break the moment the world does something the programmer didn't think of — and for things like “is this photo a cat?” nobody can write the recipe. What is the exact rule for a cat? Fur? Pointy ears? Every rule you write has exceptions.",
      },
      {
        type: "p",
        text: "AI takes the opposite approach. Instead of writing rules, you show the computer **millions of examples** — photos labeled “cat” and “not cat” — and let it work out its own internal rules for telling them apart. Nobody programs the rules. The machine *learns* them from data. That approach has a name:",
      },
      {
        type: "term",
        term: "Machine learning",
        definition:
          "Software that improves at a task by studying examples (data), instead of following rules a programmer wrote by hand. Almost everything called AI today is machine learning.",
      },
      {
        type: "p",
        text: "This is the single most important idea in the course, so let's make it concrete. A spam filter built the old way has rules like “block emails containing 'FREE MONEY'.” Spammers just change the spelling. A spam filter built with machine learning studies millions of real spam and real emails and learns thousands of subtle patterns no human would ever write down — and keeps learning as spam changes. That's why the second kind won.",
      },
      { type: "part", title: "The core trick: prediction", minutes: 6 },
      {
        type: "p",
        text: "Underneath, almost all of today's AI runs on one trick, repeated at enormous scale: **prediction**. Given what it has seen, what is most likely to come next?",
      },
      {
        type: "p",
        text: "Your phone's keyboard does this in miniature. Type “I'll be there in five…” and it suggests “minutes.” It has no idea what you're doing — it just knows that after those words, “minutes” is statistically likely. Now scale that one trick up almost beyond imagining: a system that has read a huge share of the public internet, predicting one word-fragment at a time, so well that its predictions turn into essays, poems, computer code, and answers to exam questions. That is, honestly and without hype, what a chatbot is.",
      },
      {
        type: "list",
        items: [
          "**Language AI** predicts the next word (or word-fragment).",
          "**Image AI** predicts what a picture shows — or predicts the next patch of pixels to draw one.",
          "**Recommendation AI** (Netflix, TikTok, Amazon) predicts what you'll click, watch, or buy next.",
          "**Forecasting AI** predicts demand, weather patterns, or which warehouse needs stock — prediction again.",
        ],
      },
      {
        type: "p",
        text: "Different products, same engine. Once you see AI as “prediction learned from examples,” the magic drains out of it — and what replaces the magic is more useful: an understanding of what it can and can't do, which we'll cash in at the end of this lesson.",
      },
      { type: "part", title: "How the learning actually happens", minutes: 7 },
      {
        type: "p",
        text: "The thing that learns is called a **model**. A model is not a database of facts and it is not a set of written rules. A model is better pictured as a machine with billions of tiny adjustable knobs. Each knob is a number. The position of every knob, all together, is what the model “knows.”",
      },
      {
        type: "term",
        term: "Parameter",
        definition:
          "One adjustable number inside a model — one “knob.” Modern AI models have billions of them. When you hear “a 70-billion-parameter model,” that's how many knobs it has.",
      },
      {
        type: "p",
        text: "**Training** is the process of setting those knobs, and it works like this, over and over, billions of times:",
      },
      {
        type: "list",
        items: [
          "Show the model an example — say, a sentence with the last word hidden.",
          "The model guesses the missing word, using its current knob settings.",
          "Measure how wrong the guess was.",
          "Nudge every knob a tiny amount in the direction that would have made the guess a little less wrong.",
        ],
      },
      {
        type: "p",
        text: "That's it. Guess, check, nudge — repeated more times than there are stars you can see, on more text than any human could read in a thousand lifetimes. Slowly, the knobs settle into positions that encode real patterns of language, facts about the world, even styles of reasoning — not because anyone programmed them in, but because predicting well *requires* absorbing those patterns.",
      },
      {
        type: "p",
        text: "The structure doing this is called a **neural network** — layers of simple math units loosely inspired by brain cells. “Deep learning” just means the network has many layers. You do not need the math for this course; the knobs-and-guessing picture will carry you surprisingly far.",
      },
      {
        type: "term",
        term: "Training vs. inference",
        definition:
          "Training is the long, expensive learning phase — like studying for months. Inference is using the finished model — like taking the test in seconds. When you send a message to a chatbot, that's inference. Almost all the cost and electricity stories in AI are about one of these two phases.",
      },
      {
        type: "map",
        text: "Training is why the map exists. Training a big model takes thousands of specialized chips (the Chips layer — NVIDIA and friends) running for weeks inside data centers (the Data Center layer), eating power (the Energy layer), fed with data that people collected and labeled (the Data and Training & Workforce layers). Every knob-nudge in this lesson is a real electricity bill somewhere.",
      },
      { type: "part", title: "Language models, tokens, and attention", minutes: 4 },
      {
        type: "p",
        text: "Three quick ideas complete the picture for chatbots specifically. First, the model doesn't read letters or whole words — it reads **tokens**, chunks of text roughly three-quarters of a word long. “Understanding” becomes “under-standing” becomes pieces. AI services literally charge by the token.",
      },
      {
        type: "term",
        term: "Token",
        definition:
          "A chunk of text — usually a word piece — that a language model reads and writes one at a time. Roughly 750 words ≈ 1,000 tokens.",
      },
      {
        type: "p",
        text: "Second, the breakthrough that made modern AI work is a mechanism called **attention** (the architecture is named a *Transformer*, which is why so many models have “GPT” — Generative Pre-trained Transformer — in their family tree). Attention lets each word in a sentence look at the other words and decide which ones matter to it. In “The animal didn't cross the street because it was too tired,” attention is what lets the model figure out that “it” means the animal, not the street. That sounds small. It was the missing piece that let models handle long, complicated text — and it only arrived in 2017.",
      },
      {
        type: "p",
        text: "Third: **scale**. Researchers found, to many people's surprise, that making models bigger — more data, more knobs, more computing — kept making them better at prediction, and at some point better prediction started looking like new abilities: translation, summarization, coding, passing bar exams. Nobody fully designed those abilities in. They *emerged* from prediction at scale. That surprise is the reason the entire industry — and the entire map on this site — is now in an arms race to build bigger.",
      },
      { type: "part", title: "What AI can't do (yet)", minutes: 3 },
      {
        type: "p",
        text: "Because a language model is a prediction machine, its failures are predictable too:",
      },
      {
        type: "list",
        items: [
          "**Hallucination.** Ask for something it doesn't know and it will often invent a confident, plausible-sounding answer — a fake court case, a wrong date, a book that doesn't exist. It isn't lying; lying requires knowing the truth. It's predicting what a good answer *looks like*, and sometimes the look is all there is.",
          "**No checking step.** The model generates text the way your keyboard suggests words — it does not stop and verify facts unless someone builds a separate system around it to do that.",
          "**It learns our biases.** Trained on human text, models absorb human patterns — including the unfair ones.",
          "**It's frozen in time.** A model's knobs stop changing when training ends. Anything after its training cutoff, it knows only if someone connects it to live tools.",
        ],
      },
      {
        type: "p",
        text: "Keep hallucination in your pocket. It's the failure mode behind most AI headlines, most AI lawsuits, and — for an investor — most of the gap between AI demos and AI products.",
      },
      {
        type: "map",
        text: "Now look at the map again with Lesson 1 eyes. The Foundation Models layer (OpenAI, Anthropic, Google) owns the knobs. The Chips and Data Center layers sell the training. The Data layer sells the examples. The apps you actually touch are just the last, thinnest layer on top. When we get to investing themes later in this course, notice how often the money collects in the layers *underneath* the famous names.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "What is the core trick underneath almost all of today's AI?",
        options: [
          "It looks up answers in a giant database of facts",
          "It predicts what's most likely to come next, using patterns learned from examples",
          "Programmers wrote a rule for every situation it might face",
          "It searches the live web before answering anything",
        ],
        answer: 1,
        explanation:
          "Prediction learned from data. There's no database of answers and no rulebook — the model generates the most likely continuation, which is why it can answer questions nobody ever asked it before.",
      },
      {
        type: "quiz",
        question: "“Training” a model means…",
        options: [
          "Typing instructions into it until it behaves",
          "Showing it examples and nudging its billions of parameters a little after every wrong guess",
          "Connecting it to the internet so it can learn live",
          "Hiring people to answer questions on its behalf",
        ],
        answer: 1,
        explanation:
          "Guess, check, nudge — repeated billions of times. The parameters (knobs) end up encoding the patterns in the data. Using the finished model afterward is called inference.",
      },
      {
        type: "quiz",
        question: "Why does a chatbot sometimes state false things with total confidence?",
        options: [
          "It is deliberately deceiving the user",
          "Its database has been corrupted",
          "It generates text that looks like a good answer; looking right and being right aren't the same thing",
          "Other users have taught it wrong answers on purpose",
        ],
        answer: 2,
        explanation:
          "That's a hallucination. The model predicts plausible text — when it doesn't know, plausible is all it has, and it sounds exactly as confident as when it's correct.",
      },
      {
        type: "quiz",
        question: "A “70-billion-parameter model” is a model with…",
        options: [
          "70 billion facts stored in it",
          "70 billion users",
          "70 billion adjustable numbers set during training",
          "70 billion lines of code written by programmers",
        ],
        answer: 2,
        explanation:
          "Parameters are the knobs. Nobody wrote them and they aren't stored facts — they're numbers settled into place by training, and together they are what the model knows.",
      },
    ],
    nextTitle: "How a Model Is Trained — Data, Chips, and the Data-Center Bill",
  },
];

// Key terms from all published lessons, for the course glossary on /learn.
export const GLOSSARY: { term: string; definition: string; lesson: number }[] = [
  {
    term: "Machine learning",
    definition:
      "Software that improves at a task by studying examples (data), instead of following rules a programmer wrote by hand.",
    lesson: 1,
  },
  {
    term: "Model",
    definition:
      "The trained system itself — billions of adjusted numbers that encode patterns learned from data. Not a database, not a rulebook.",
    lesson: 1,
  },
  {
    term: "Parameter",
    definition:
      "One adjustable number inside a model — one “knob.” Model sizes are quoted in parameters (e.g. 70 billion).",
    lesson: 1,
  },
  {
    term: "Training",
    definition:
      "The learning phase: guess, measure the error, nudge the parameters — repeated billions of times on huge amounts of data.",
    lesson: 1,
  },
  {
    term: "Inference",
    definition:
      "Using a finished, trained model to produce an answer. Every chatbot reply you receive is inference.",
    lesson: 1,
  },
  {
    term: "Token",
    definition:
      "A chunk of text — usually a word piece — that a language model reads and writes one at a time. ~750 words ≈ 1,000 tokens.",
    lesson: 1,
  },
  {
    term: "Hallucination",
    definition:
      "When a model confidently states something false. It generates text that looks like a good answer; looking right and being right differ.",
    lesson: 1,
  },
  {
    term: "Narrow AI vs. general AI",
    definition:
      "Narrow AI is excellent at one kind of task — everything that exists today. General AI (human-level at everything) is still hypothetical.",
    lesson: 1,
  },
];
