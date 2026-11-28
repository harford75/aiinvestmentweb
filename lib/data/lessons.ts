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
  {
    slug: "lesson-2-how-a-model-is-trained",
    number: 2,
    title: "How a Model Is Trained — Data, Chips, and the Data-Center Bill",
    subtitle:
      "Lesson 1 ended with billions of knobs being nudged. This lesson follows one real training run from raw internet text to a finished chatbot — and adds up what it costs in data, chips, electricity, and people.",
    minutes: 30,
    objectives: [
      "Walk through the stages of training a big model, in order",
      "Explain where training data comes from — and why it can't be used raw",
      "Say what a GPU does that a normal computer chip can't, and why training takes thousands of them",
      "Explain fine-tuning and RLHF — how a raw text predictor becomes a helpful chatbot",
      "Roughly size the bill for a frontier training run, and name who can afford to pay it",
    ],
    blocks: [
      { type: "part", title: "The recipe, start to finish", minutes: 4 },
      {
        type: "p",
        text: "Training a frontier AI model is less like writing software and more like running an industrial process — part refinery, part power plant, part school. Every big model you've heard of went through the same five stages:",
      },
      {
        type: "list",
        items: [
          "**Gather the data** — trillions of words and images, collected from books, websites, code, and licensed sources.",
          "**Clean it** — filter out duplicates, junk, and the worst of the internet.",
          "**Pre-train** — the long, expensive phase from Lesson 1: guess, check, nudge, billions of times, until the knobs encode the patterns of language and the world.",
          "**Fine-tune** — teach the raw model to follow instructions, using examples of good answers.",
          "**Align it** — have humans rank its answers, and nudge it toward the ones people prefer. Then test it, and ship it.",
        ],
      },
      {
        type: "p",
        text: "Stages 1–3 make a **base model**: a raw prediction engine. Stages 4–5 are what turn it into the assistant you actually talk to. Keep that split in mind — most of the money is in stage 3, and most of the personality is in stages 4 and 5.",
      },
      { type: "part", title: "Step 1 — The data: you are what you read", minutes: 6 },
      {
        type: "p",
        text: "A big language model trains on **trillions of words** — more text than a person could read in a hundred thousand lifetimes. It comes from wherever text exists at scale: public web pages, digitized books, Wikipedia, news archives, computer code from public repositories, and data licensed from publishers. The exact recipe is one of the industry's closest secrets, because data quality is a real competitive edge.",
      },
      {
        type: "p",
        text: "But you cannot just pour the raw internet into the machine. The raw internet is full of duplicate pages, spam, garbled text, and genuinely awful material. Train on it as-is and you get a model that has learned all of that too. So before training, the data goes through an industrial cleaning line: deduplication (the same page copied to 400 sites counts once), quality filters that keep well-written text and drop junk, and screens that remove personal information and the most toxic content. Teams consistently find that *cleaner* data beats *more* data.",
      },
      {
        type: "term",
        term: "Dataset",
        definition:
          "The full collection of examples a model is trained on. For a frontier language model, the pre-training dataset runs to trillions of tokens — and its exact contents are a trade secret.",
      },
      {
        type: "p",
        text: "Two fights live inside this step. The first is legal: much of that text was written by people who never agreed to train AI, which is why publishers and authors are suing AI companies over copyright — the outcome will shape what data costs. The second is human: later training stages need examples that only people can make — good answers written by hand, rankings of which answer is better, expert demonstrations. Armies of contractors do that work, much of it coordinated by companies most people have never heard of.",
      },
      {
        type: "map",
        text: "This step is a whole economy on the map. The Data layer (Scale AI, Surge AI, Labelbox, Innodata) and the Training & Workforce layer (Mercor, Invisible Technologies, Turing, Prolific) sell exactly this: cleaned data and human judgment, by the hour, at industrial scale. When a headline says a lab signed a nine-figure data deal, this is what it bought.",
      },
      { type: "part", title: "Step 2 — The chips: why GPUs run the world", minutes: 6 },
      {
        type: "p",
        text: "Your laptop's main chip — the CPU — is like a few brilliant chefs in a kitchen: each one can handle almost any order, in sequence, very fast. Training an AI model doesn't need brilliance in sequence. It needs the *same simple math operation* — mostly multiplication and addition on huge grids of numbers — performed billions of times at once.",
      },
      {
        type: "p",
        text: "That is what a **GPU** is built for. A GPU is more like ten thousand line cooks, each doing one simple thing, all at the same time. Graphics chips ended up running AI by happy accident: drawing 3D game worlds turned out to require the same kind of parallel math as nudging billions of knobs. When researchers noticed this around 2012, AI progress took off — the hardware already existed, built for gamers.",
      },
      {
        type: "term",
        term: "GPU",
        definition:
          "Graphics Processing Unit — a chip with thousands of small cores that do simple math in parallel. Originally for video games; now the engine of AI training and inference. NVIDIA's are the industry standard.",
      },
      {
        type: "p",
        text: "One GPU is nowhere near enough. A frontier training run links **tens of thousands of GPUs** together with ultra-fast cables so they behave like a single giant computer, splitting the guessing-and-nudging across all of them. The chips also need special high-speed memory (called HBM) sitting right next to them, feeding them numbers fast enough — the memory is so important it's often the bottleneck, and its own supply crunch.",
      },
      {
        type: "p",
        text: "Why does one company — NVIDIA — supply most of them? Two reasons: its chips are excellent, and its software (called CUDA) is what a generation of AI researchers learned to build on. Switching away means rewriting your tools. That's a moat made of habit as much as silicon, and it's why the whole industry watches NVIDIA's earnings like a weather report.",
      },
      {
        type: "map",
        text: "Follow the chip on the map: GPUs are designed in the Chips layer (NVIDIA, AMD), manufactured almost entirely by one company in the Chip Manufacturing layer (TSMC), fed by HBM from the Memory layer (SK hynix, Micron, Samsung), and built from materials in the Materials and Mining layers you met in the supply-chain walkthrough. A GPU is the whole web, condensed into a card the size of a paperback.",
      },
      { type: "part", title: "Step 3 — The training run: a factory that runs for months", minutes: 6 },
      {
        type: "p",
        text: "Put the data and the chips together and you get a **training run**: tens of thousands of GPUs in one building (or a few connected buildings), all working on the same model, 24 hours a day, for weeks to months. Engineers watch one number above all — the **loss**, the model's average wrongness. A healthy run shows the loss falling steadily, like a plane descending. When it spikes, something went wrong and everyone gets paged.",
      },
      {
        type: "term",
        term: "Loss",
        definition:
          "The score of how wrong the model's predictions are, measured during training. Training is the process of driving the loss down — the lower the loss, the better the model predicts.",
      },
      {
        type: "p",
        text: "At this scale, things break constantly. With tens of thousands of machines running flat-out, a component fails every few hours. So the run saves **checkpoints** — full snapshots of all the knobs — and when hardware dies, the run restarts from the last checkpoint instead of from zero. A meaningful share of the engineering genius in AI labs is not the model design; it's keeping this factory running without losing weeks of work.",
      },
      {
        type: "p",
        text: "And it eats. A large training cluster draws **tens of megawatts** of electricity continuously — on the order of a small city's worth — and nearly all of it becomes heat that has to be removed, which is why cooling and water are layers on the map too. The newest AI campuses are measured in *gigawatts*, and their builders negotiate directly with power companies and nuclear plants. When you read that a tech giant signed a 20-year deal with a nuclear station, a training run is what the power is for.",
      },
      { type: "part", title: "Step 4 — From raw model to chatbot: fine-tuning and RLHF", minutes: 5 },
      {
        type: "p",
        text: "When pre-training ends, you do not have ChatGPT. You have a base model: a phenomenal text predictor that will continue *any* text in the style it began — including continuing your question with more questions, or finishing your email in the voice of a pirate, because that's what the text statistically suggests. It has knowledge and skill, but no manners and no job description.",
      },
      {
        type: "p",
        text: "**Fine-tuning** gives it the job. Trainers write tens of thousands of examples — a question, then the ideal helpful answer — and the model trains a little more, just on those. It learns the *shape* of being an assistant: answer the question, don't ramble, use a helpful tone. Same guess-check-nudge process, tiny dataset, huge behavioral effect.",
      },
      {
        type: "term",
        term: "Fine-tuning",
        definition:
          "A second, smaller round of training that adapts a base model to a specific job or style — for example, turning a raw text predictor into a helpful assistant, using examples of the desired behavior.",
      },
      {
        type: "p",
        text: "Then comes the step that made modern chatbots feel different: **RLHF — Reinforcement Learning from Human Feedback**. Human raters are shown several of the model's answers to the same prompt and rank them: this one is helpful, that one is evasive, that one is unsafe. The model is then nudged — the same knob-turning as always — toward producing more of what raters preferred. Repeat this millions of times and the model's “personality” emerges: helpful, cautious, polite. That personality is not programmed. It is *trained in*, by human preference, one ranking at a time.",
      },
      {
        type: "term",
        term: "RLHF",
        definition:
          "Reinforcement Learning from Human Feedback. People rank the model's answers; the model is adjusted to favor what people ranked higher. This is the main technique that turns a base model into a well-behaved assistant — and a big reason the Training & Workforce layer exists.",
      },
      {
        type: "p",
        text: "RLHF is also where the arguments live. Whose preferences? Ranked by whom, under what instructions? Two labs can start from similar base models and ship assistants with noticeably different judgment, because their human feedback differed. The base model is physics; the alignment is culture.",
      },
      { type: "part", title: "The bill, added up", minutes: 3 },
      {
        type: "p",
        text: "Now total it. A single frontier training run costs, by widely reported estimates, **well over $100 million** in computing alone — and the all-in program behind a flagship model (the failed runs, the experiments, the staff, the data deals, the building) runs far higher. The line items:",
      },
      {
        type: "list",
        items: [
          "**Chips** — tens of thousands of GPUs at roughly a luxury car each, plus the HBM memory and networking to connect them.",
          "**Power and cooling** — tens of megawatts for months, and the systems to keep it all from melting.",
          "**The building** — data centers built by the construction layer, at a cost that now rivals the chips inside them.",
          "**People** — a small number of very expensive researchers, and a large number of data workers doing labeling and ranking.",
          "**Data** — licensing deals with publishers and data providers, a cost that is rising as courts weigh in.",
        ],
      },
      {
        type: "p",
        text: "That bill explains the shape of the whole industry. Only a handful of organizations on Earth can write it — which is why frontier AI is concentrated in a few labs backed by Microsoft, Google, Amazon, and Meta-sized balance sheets, and why everyone else builds *on top of* their models instead of training their own. And remember from Lesson 1: training is only the down payment. Every question anyone ever asks the finished model costs a little more electricity in inference, forever.",
      },
      {
        type: "map",
        text: "Step back and the training run is the demand engine for the entire web. One lab deciding to train a bigger model becomes orders for miners, chip fabs, memory makers, construction firms, utilities, and data labelers — six layers deep before a single user types a prompt. That's the “beneath the stack” idea you'll meet in the Strategies section: the chatbot is the tip; the training bill is the iceberg.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "Why are GPUs used to train AI models instead of ordinary computer chips (CPUs)?",
        options: [
          "GPUs are simply cheaper per chip",
          "Training needs huge amounts of simple math done in parallel, and a GPU has thousands of cores doing exactly that",
          "CPUs cannot store enough data",
          "GPUs were designed specifically for AI from the start",
        ],
        answer: 1,
        explanation:
          "A CPU is a few brilliant chefs working in sequence; a GPU is thousands of line cooks working at once. Training is parallel math at enormous scale — and GPUs only ended up here because video games needed the same trick first.",
      },
      {
        type: "quiz",
        question: "Why can't a lab just train on the raw internet as-is?",
        options: [
          "The files are too large to download",
          "It's full of duplicates, junk, and harmful material — the model would learn all of that too, so the data must be cleaned and filtered first",
          "Websites block AI companies completely",
          "The model can only learn from printed books",
        ],
        answer: 1,
        explanation:
          "You are what you read. Deduplication, quality filtering, and removing personal and toxic content happen before training — and teams find cleaner data beats more data.",
      },
      {
        type: "quiz",
        question: "What does RLHF actually do?",
        options: [
          "It connects the model to live human operators who answer for it",
          "It compresses the model so it runs on a phone",
          "Humans rank the model's answers, and the model is nudged toward producing more of what they preferred",
          "It translates the model into other languages",
        ],
        answer: 2,
        explanation:
          "Reinforcement Learning from Human Feedback trains in the assistant's manners — helpful, cautious, polite — one human ranking at a time. The base model is physics; the alignment is culture.",
      },
      {
        type: "quiz",
        question: "A base model, fresh out of pre-training, is best described as…",
        options: [
          "A finished chatbot, ready to ship",
          "A powerful text predictor with knowledge and skill, but no manners or job description yet",
          "A search engine with a chat box attached",
          "An empty system that knows nothing until fine-tuning",
        ],
        answer: 1,
        explanation:
          "Pre-training gives it the patterns of language and the world. Fine-tuning and RLHF come afterward to shape it into an assistant — most of the money is in pre-training, most of the personality is in those later stages.",
      },
    ],
    nextTitle: "Talking to the Machine — Prompts, Context, and Chatbots",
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
  {
    term: "Dataset",
    definition:
      "The full collection of examples a model is trained on. A frontier model's pre-training dataset runs to trillions of tokens, and its contents are a trade secret.",
    lesson: 2,
  },
  {
    term: "GPU",
    definition:
      "Graphics Processing Unit — a chip with thousands of small cores doing simple math in parallel. Built for games, now the engine of AI training and inference.",
    lesson: 2,
  },
  {
    term: "Pre-training",
    definition:
      "The long, expensive first training phase: a model learns the patterns of language and the world from a giant dataset. Produces a base model.",
    lesson: 2,
  },
  {
    term: "Loss",
    definition:
      "The score of how wrong a model's predictions are during training. Training is the process of driving the loss down.",
    lesson: 2,
  },
  {
    term: "Fine-tuning",
    definition:
      "A second, smaller round of training that adapts a base model to a specific job or style, using examples of the desired behavior.",
    lesson: 2,
  },
  {
    term: "RLHF",
    definition:
      "Reinforcement Learning from Human Feedback. People rank the model's answers; the model is adjusted to favor what they ranked higher. It trains in the assistant's manners.",
    lesson: 2,
  },
];
