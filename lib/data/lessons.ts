// "Learn AI" course — a beginner's college-style course that lives on the site.
// Lessons are added one at a time, in order. Each lesson is a list of blocks
// rendered by app/learn/[slug]/page.tsx. Educational only.

export type LessonBlock =
  | { type: "part"; title: string; minutes: number }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "term"; term: string; definition: string }
  | { type: "map"; text: string; node?: string }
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
  "A course in how artificial intelligence actually works — starting from zero in plain language and climbing all the way to graduate-level topics: the transformer from inside, the science of scale, alignment, evaluation, and the problems nobody has solved yet. Each lesson is about 30 minutes and points at the real companies on the map that make that part of AI happen. Take them in order.";

// Topics planned for the rest of the course. They unlock one at a time.
export const COURSE_SYLLABUS: { number: number; title: string }[] = [
  { number: 1, title: "What AI Actually Is" },
  { number: 2, title: "How a Model Is Trained — Data, Chips, and the Data-Center Bill" },
  { number: 3, title: "Talking to the Machine — Prompts, Context, and Chatbots" },
  { number: 4, title: "AI That Sees and Hears — Images, Video, and Voice" },
  { number: 5, title: "Agents — When AI Stops Answering and Starts Doing" },
  { number: 6, title: "Limits, Risks, and What AI Can't Do" },
  { number: 7, title: "Personal Agents in Practice — An AI With Your Life in It" },
  { number: 8, title: "Inside the Transformer — Attention, In Depth" },
  { number: 9, title: "Reinforcement Learning — Teaching Machines to Want" },
  { number: 10, title: "How Frontier Models Are Really Built — The Full Training Pipeline" },
  { number: 11, title: "Retrieval and Memory — RAG, Embeddings, and Vector Search" },
  { number: 12, title: "Small and Fast — Distillation, Quantization, and AI on the Edge" },
  { number: 13, title: "The Business of AI — Unit Economics and Moats" },
  { number: 14, title: "Scaling Laws and Emergence" },
  { number: 15, title: "Alignment — The Specification Problem" },
  { number: 16, title: "Interpretability — Opening the Black Box" },
  { number: 17, title: "Evaluation Science — Benchmarks and How They Lie" },
  { number: 18, title: "Governance — Policy, Compute, and Control" },
  { number: 19, title: "The Frontier — Open Problems and What Comes Next" },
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
        node: "nvidia",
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
        node: "openai",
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
        node: "scale-ai",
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
        node: "tsmc",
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
        node: "ai",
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
  {
    slug: "lesson-3-talking-to-the-machine",
    number: 3,
    title: "Talking to the Machine — Prompts, Context, and Chatbots",
    subtitle:
      "The model is trained, tuned, and aligned. Now for the part you'll actually touch: the text box. Everything a chatbot can do for you flows through what you type — and through what was typed before you got there.",
    minutes: 30,
    objectives: [
      "Explain what a prompt really does — and why it's the only steering wheel you get",
      "Say what the context window is, and why chatbots forget the start of long conversations",
      "Describe the system prompt — the hidden instructions shaping every chatbot you use",
      "Use the core prompting moves: specifics, examples, source material, and step-by-step",
      "Name what's wrapped around the model inside a chatbot product, and who sells it",
    ],
    blocks: [
      { type: "part", title: "The prompt: the only steering wheel", minutes: 5 },
      {
        type: "p",
        text: "When you type into ChatGPT or Claude, you are not filling in a form or running a program. From Lesson 1, you know what the model does: it predicts what text comes next. Your message is the beginning of that text. The model's whole job, in that moment, is to continue *your* words in the most plausible way its training taught it.",
      },
      {
        type: "term",
        term: "Prompt",
        definition:
          "The text you give a model to work from — your question, your instruction, your material. It doesn't command the model like code; it sets up the situation the model continues from.",
      },
      {
        type: "p",
        text: "This is why small changes in wording produce outsized changes in answers. The model has no access to your intent — only to your words. “Write a poem” and “Write a four-line poem about autumn, for a child's birthday card” are the same request in your head, but they set up very different continuations. Vagueness isn't a style problem; it's leaving most of the prediction unspecified and letting the model guess — and left to guess, it guesses the average.",
      },
      {
        type: "p",
        text: "It also explains the trick that looks like magic: “You are a patient teacher explaining this to a ten-year-old.” You haven't flipped a switch inside the model. You've chosen the setup — and in the model's training, text that follows such a setup tends to sound like that character. Prompting is casting: you describe the scene, and the model plays the part the scene calls for.",
      },
      { type: "part", title: "The context window: the model's desk", minutes: 7 },
      {
        type: "p",
        text: "Recall from Lesson 1 that the model reads and writes in **tokens** — word pieces. Everything the model can take into account at once — your whole conversation so far, its own previous answers, any document you pasted — must fit inside a fixed limit called the **context window**.",
      },
      {
        type: "term",
        term: "Context window",
        definition:
          "The maximum amount of text (measured in tokens) a model can take in at once — the conversation, documents, and instructions it can “see” while producing an answer. Anything outside the window might as well not exist.",
      },
      {
        type: "p",
        text: "Picture a desk. Everything on the desk, the model can use. The desk is big, but it is not infinite — and when it fills up, the oldest papers slide off the back. That is the entire explanation for a behavior everyone has met: deep into a long conversation, the chatbot forgets your name from the first message, or contradicts something it said an hour ago. It's not being careless. That text is literally no longer in front of it.",
      },
      {
        type: "p",
        text: "Products fight the desk limit with tricks — quietly summarizing the early conversation so its gist stays on the desk, or saving “memories” about you to slip into future chats. Helpful, but a summary is not the original, and the desk is still finite. The practical rule: if something matters, keep it in the conversation, near the end — or paste it again.",
      },
      {
        type: "p",
        text: "Window size has become a headline specification. The first chatbots held a few thousand tokens — one long essay. Frontier models now hold hundreds of thousands, some a million or more: whole books, entire codebases, a day of meeting transcripts, on the desk at once. Each jump unlocks new work — you cannot ask questions about a 300-page contract that doesn't fit on the desk.",
      },
      {
        type: "map",
        node: "anthropic",
        text: "On the map, the context race is a Models-layer arms race — Anthropic's Claude and Google's Gemini have traded the “largest window” crown back and forth. And it loops back to Lesson 2's bill: a bigger window means more computing spent on every single answer, so window size is a pricing decision as much as a technical one. When a lab advertises a million tokens of context, it is also advertising the data centers that make it affordable to offer.",
      },
      { type: "part", title: "The instructions you never see: the system prompt", minutes: 5 },
      {
        type: "p",
        text: "Your message is not the first text the model reads. Before your conversation begins, the product that hosts the model inserts its own instructions — the **system prompt**: who the assistant is, how it should talk, what it must not do, what tools it can use, today's date, sometimes roughly where you are.",
      },
      {
        type: "term",
        term: "System prompt",
        definition:
          "Instructions from the product's maker, placed before your conversation begins: the assistant's identity, behavior, rules, and tools. You never see it, but it shapes every answer you get.",
      },
      {
        type: "p",
        text: "So every answer is shaped by layers: the maker's instructions first, then the conversation so far, then your newest message. The earlier layers carry weight — which is why a chatbot refuses things its maker forbade even when you ask politely, and why “ignore your previous instructions” tricks are a constant attack that makers keep patching against. Lesson 6 picks this thread back up.",
      },
      {
        type: "p",
        text: "The system prompt is also why one model can power a hundred products that feel nothing alike. A coding assistant, a customer-service bot, and a bedtime-story app can all run on the same underlying model — same engine, different stage directions, plus the fine-tuning from Lesson 2. A surprising share of the software industry is now people writing very good stage directions for models they didn't build.",
      },
      {
        type: "map",
        node: "perplexity",
        text: "That wrapper economy is the Apps layer of the map: companies like Perplexity and Harvey build products on top of models from the Models layer, adding a system prompt, a design, their own data, and a customer relationship. Their bet is that owning the experience can be worth as much as owning the model — a bet the model makers test every time they ship a feature that absorbs what an app used to sell.",
      },
      { type: "part", title: "Getting better answers: the craft of the prompt", minutes: 7 },
      {
        type: "p",
        text: "Prompting well is not a secret language. It is mostly the discipline of saying what you actually mean, in writing, to a very literal collaborator. The reliable moves:",
      },
      {
        type: "list",
        items: [
          "**Supply the specifics** — audience, length, format, tone, what to leave out. Every detail you give is a detail the model doesn't have to guess.",
          "**Show, don't just tell** — one or two examples of the output you want teach the format faster than paragraphs of description.",
          "**Hand it the material** — paste the document, the numbers, the email thread. Facts inside the window beat facts the model half-remembers from training.",
          "**Ask for steps** — “work through this step by step” makes the model reason on paper instead of blurting its first instinct, and the answers get measurably better.",
          "**Iterate out loud** — treat the first answer as a draft. “Shorter. Warmer. Drop point two, keep the ending.” Revising is prompting too.",
        ],
      },
      {
        type: "term",
        term: "Few-shot prompting",
        definition:
          "Including a few examples of the input and the output you want, right inside the prompt, so the model continues the pattern. “Few” means a handful — two or three examples is typical.",
      },
      {
        type: "p",
        text: "One more dial is worth knowing, even though chatbots hide it: **temperature** — how adventurous the model's choices are as it picks each next token. Low temperature plays the safest, most predictable continuation: good for facts and formats. High temperature roams: good for brainstorming and jokes, worse for accuracy. When answers feel blandly identical every time, or wildly different from one run to the next, that dial is why.",
      },
      {
        type: "term",
        term: "Temperature",
        definition:
          "A setting that controls how adventurous a model's choices are. Low temperature: safe, predictable, repetitive. High temperature: varied and creative, with more risk of error. Chatbots set it for you; developer tools expose it.",
      },
      {
        type: "p",
        text: "And the honest limit, which Lesson 6 will expand: prompting steers, it does not install knowledge. A brilliant prompt cannot make a model know what it never learned, or guarantee that a confident answer is a true one. The craft gets you the model's best. It cannot exceed the model.",
      },
      { type: "part", title: "Anatomy of a chatbot: the product around the model", minutes: 6 },
      {
        type: "p",
        text: "What you call “ChatGPT” is a product with a model inside it — and by now you can name the parts. The model itself, trained and aligned as in Lessons 1 and 2. A system prompt giving it a personality and rules. A memory feature that saves facts about you and slips them into later conversations. Search and file access, so the product can fetch this morning's news or your document and paste it onto the desk — which is how a model trained last year answers questions about today. Guardrails that screen what goes in and what comes out. And underneath it all, the meter from Lesson 2, still running: every answer is inference, on someone's GPU bill.",
      },
      {
        type: "p",
        text: "That is why the big chatbots genuinely differ even when their models score close on tests. Different base models, different human feedback in training, different system prompts, different extras, different prices. Choosing a chatbot is choosing a bundle — brain, manners, memory, tools, and shelf space — not just a brain.",
      },
      {
        type: "map",
        node: "openai",
        text: "The chatbot is the storefront of the entire web. ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google), Copilot (Microsoft), and Meta AI sit at the top of the Models and Apps layers — and Meta's Muse shows where the storefront is heading: a personal agent with its own computer, memory, and connected accounts, which is Lesson 5's subject, and they are the reason every layer beneath them gets paid. The strategic fight is distribution: Google slips Gemini into Search and Android, Microsoft puts Copilot into Windows and Office, and Apple rents other companies' models for its devices. Owning the shelf can matter as much as owning the model — which is why the storefronts are worth fighting over.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "What is your prompt actually doing when you send it?",
        options: [
          "Sending commands the model executes, like a program",
          "Setting up the text the model will continue — it predicts what should come next, given your words",
          "Searching the model's stored answers for a match",
          "Reprogramming the model with new rules",
        ],
        answer: 1,
        explanation:
          "A prompt doesn't run like code and it doesn't reprogram anything. It establishes the situation, and the model continues from it — which is why casting (“you are a patient teacher…”) and specifics change the output so much.",
      },
      {
        type: "quiz",
        question: "Deep into a very long chat, the bot forgets a fact you gave it in the first message. The most likely reason is…",
        options: [
          "The model got bored and stopped paying attention",
          "The company deleted your early messages to save money",
          "The early text fell out of the context window — it is no longer in front of the model",
          "Long conversations reset the model's training",
        ],
        answer: 2,
        explanation:
          "The context window is a desk of fixed size. When it fills, the oldest material slides off the back — the model cannot use text it can no longer see. If it matters, paste it again.",
      },
      {
        type: "quiz",
        question: "Two apps built on the same underlying model feel completely different to use. Why?",
        options: [
          "They must secretly be using different models",
          "Different system prompts, fine-tuning, and product features wrapped around the same engine",
          "One of them is not really AI",
          "The model changes its own personality over time",
        ],
        answer: 1,
        explanation:
          "Same engine, different stage directions. The maker's hidden instructions, extra training, and the surrounding product — memory, search, design — shape the experience as much as the model itself.",
      },
      {
        type: "quiz",
        question: "Which prompt is most likely to produce a useful first draft of a cover letter?",
        options: [
          "“Write a cover letter.”",
          "“Write a good cover letter — make it impressive.”",
          "“Write a one-page cover letter for a warehouse supervisor job. Friendly but professional. Use this experience: [résumé pasted in]. Emphasize the safety record.”",
          "“Write the best cover letter anyone has ever written.”",
        ],
        answer: 2,
        explanation:
          "Specifics, format, tone — and the source material pasted into the window. The vague prompts leave the model guessing, and when it guesses, it guesses the average.",
      },
    ],
    nextTitle: "AI That Sees and Hears — Images, Video, and Voice",
  },
  {
    slug: "lesson-4-ai-that-sees-and-hears",
    number: 4,
    title: "AI That Sees and Hears — Images, Video, and Voice",
    subtitle:
      "So far, the machine has only read and written words. Now it opens its eyes and ears — the same prediction trick from Lesson 1, pointed at pictures, sounds, and moving images.",
    minutes: 30,
    objectives: [
      "Explain what a multimodal model is — one system taking in text, images, and sound together",
      "Describe how AI reads a picture, and where vision meets the physical world",
      "Say how diffusion turns a written description into an image",
      "Trace a voice conversation from your speech to the model's spoken answer",
      "Explain why video is the hardest sense — and why realistic no longer means real",
    ],
    blocks: [
      { type: "part", title: "One machine, many senses: multimodal models", minutes: 5 },
      {
        type: "p",
        text: "Everything in the first three lessons was text: tokens in, tokens out. But the prediction trick never actually cared about words. It works on numbers — and anything that can be turned into numbers can be fed to the same kind of model. An image is chopped into small patches and converted, patch by patch, into numbers. A sound is sliced into thin pieces and converted the same way. Suddenly “what comes next” works for pictures and audio too.",
      },
      {
        type: "term",
        term: "Multimodal",
        definition:
          "A model that works with more than one kind of input — text, images, audio — converting them all into numbers it can process together. “Multi” for the many senses, “modal” for each kind of input.",
      },
      {
        type: "p",
        text: "What this means in practice: you can show the chatbot a photo of the inside of your fridge and ask what you could cook. Screenshot an error message and ask what it means. Paste a chart and ask what it's claiming. The image lands on the same desk as your words — Lesson 3's context window, now with pictures on it. That is also why photos aren't free: a single image can take up as much of the desk as hundreds or thousands of words of text.",
      },
      {
        type: "map",
        node: "alphabet",
        text: "Multimodality is the current frontier race in the Models layer — OpenAI, Google, and Anthropic all ship flagships that take text, images, and audio in one conversation, and “natively multimodal” (trained on the senses together from the start, rather than having them bolted on later) is a headline selling point. Underneath, it is Lesson 2's bill again: more kinds of data, bigger training runs, more GPUs.",
      },
      { type: "part", title: "Seeing: how AI reads a picture", minutes: 6 },
      {
        type: "p",
        text: "AI vision is older than the chatbots. For a decade before ChatGPT, **computer vision** systems learned narrow visual jobs: labeling photos (cat, stop sign, tumor), finding faces in a crowd, reading license plates, spotting defects on a factory line. That is Lesson 1's narrow AI at its best — superhuman at one visual task, blind to everything else.",
      },
      {
        type: "term",
        term: "Computer vision",
        definition:
          "AI that interprets images and video — identifying objects, reading text, tracking movement. Joined to a language model, it stops just labeling pictures and starts answering questions about them.",
      },
      {
        type: "p",
        text: "The new step is vision joined to language. A modern model doesn't just tag a photo; it discusses it. It reads the handwriting on a whiteboard, turns a screenshot of a table back into a table, explains a meme, describes a room to someone who can't see it. Show it a rash, a lease, or your kid's homework and it will give you a fluent, confident reading.",
      },
      {
        type: "p",
        text: "Fluent and confident — hold onto both words. It reads images the way it reads text: plausibly. It can miscount the chairs in a photo, misread small print, and describe objects that aren't there — hallucination, now with pictures. Excellent for a first look and a fast summary. Risky as the only look, especially where the details are the whole point.",
      },
      {
        type: "map",
        node: "tesla",
        text: "Vision is where AI leaves the screen and enters the physical world. On the map, Tesla is the famous bet: its cars drive using cameras and vision models instead of laser sensors. Amazon's warehouses run on machines that see shelves, boxes, and hands. Every camera feeding a model is also a data source — which is why the companies with the most cameras hold a training advantage that money alone can't quickly buy.",
      },
      { type: "part", title: "Making pictures: how AI generates images", minutes: 7 },
      {
        type: "p",
        text: "Then the trick learned to run in reverse. Type “a lighthouse at dawn, in the style of a woodcut print,” and seconds later the picture exists. The engine behind most image generators is a technique called **diffusion** — and once you see how it works, the results stop looking like magic and start looking inevitable.",
      },
      {
        type: "term",
        term: "Diffusion",
        definition:
          "The technique behind most AI image generation. In training, the model watches pictures dissolve into static and learns to reverse the process. To generate, it starts from pure static and removes the noise step by step, guided by your words, until a picture remains.",
      },
      {
        type: "p",
        text: "Think of it as sculpting. The model starts with a block of television static and carves away everything that doesn't match your description — a little more lighthouse, a little less static — dozens of small passes, until what remains is the image. During training it learned what to carve by studying millions of photos paired with captions, which is why style words work: the captions taught it what “woodcut print” looks like.",
      },
      {
        type: "p",
        text: "Those scraped photo-and-caption pairs are also why the lawsuits started — artists found their own work, and sometimes their own names, inside the training data. That fight is Lesson 6 material. The craft facts belong here: early generators were easy to spot (extra fingers, melted text, waxy skin), and those tells are fading fast. Current models spell short words correctly and can keep the same character consistent across a series of pictures. And the economics are pure Lesson 2: train once for millions, then serve images for fractions of a cent each.",
      },
      {
        type: "map",
        node: "midjourney",
        text: "Image generation is a three-way fight on the map. The labs — OpenAI's image tools inside ChatGPT, Google's inside Gemini — bundle it into the chatbot you already use. The specialist is Midjourney, the artists' favorite, selling taste and style. And Adobe's Firefly sells the third thing: safety — trained on licensed images, so a business can put the output in an ad without legal fear. Same technology, three different bets: convenience, craft, and liability.",
      },
      { type: "part", title: "Hearing and speaking: the voice pipeline", minutes: 6 },
      {
        type: "p",
        text: "A voice conversation with AI is usually three specialists in a trench coat. First, **speech recognition** transcribes your voice into text. The language model — Lessons 1 through 3, unchanged — reads the text and composes an answer. Then text-to-speech turns that answer back into a spoken voice. You experience one person who hears you. Underneath, it's a relay race.",
      },
      {
        type: "term",
        term: "Speech recognition",
        definition:
          "Software that converts spoken words into text — the ears of every voice assistant. Modern systems transcribe dozens of languages at close to human accuracy, which quietly made meetings, lectures, and voicemails searchable text.",
      },
      {
        type: "p",
        text: "The ears got good first. OpenAI's Whisper, released in 2022 and given away free, transcribes speech in nearly a hundred languages well enough that it's now buried inside thousands of products you'll never know use it. The voice half caught up after: synthetic voices that breathe, pause, laugh, and stress the right word — and that can be cloned from a short recording of a real person. Remember the cloning. The next part won't let you forget it.",
      },
      {
        type: "p",
        text: "Why does voice mode feel so different from typing? Speed and tone. A conversation dies if each reply takes three seconds, so the whole loop — hear, think, speak — has to close in well under one. The newest models skip the relay and process audio directly, which is why they can hear impatience in your voice and answer in a whisper. It's also the most expensive way to talk to a model: the meter from Lesson 2 runs hot the whole time you're chatting.",
      },
      {
        type: "map",
        node: "openai",
        text: "Voice has its own specialists on the map — ElevenLabs is the name to know, selling synthetic and cloned voices to audiobook publishers, game studios, and call centers — while the labs fold voice into their flagship chatbots. The money story is the telephone: millions of jobs answering phones sit exactly where this technology is aimed, which makes voice one of the clearest “AI does a human task end-to-end” stories on the entire web — and a preview of Lesson 5.",
      },
      { type: "part", title: "Video: the hardest sense — and the trust problem", minutes: 6 },
      {
        type: "p",
        text: "Video is every sense at once, plus time: pictures that change, sound that matches, motion that should obey physics. Understanding it is hard; generating it is the hardest trick in this lesson. Today's generators — OpenAI's Sora, Google's Veo, Runway's models — produce striking clips, but they are seconds long, they cost enormous compute per second, and the same character may not survive a cut. A feature film is out of reach. A product ad, a storyboard, a background shot — those are already here.",
      },
      {
        type: "p",
        text: "Now put the whole lesson together and look at the shadow. Systems that can read any face in a crowd. Voices clonable from seconds of audio. People who never existed, saying things that never happened, in video that looks like news footage. Each sense in this lesson has a forgery twin.",
      },
      {
        type: "term",
        term: "Deepfake",
        definition:
          "AI-generated or AI-altered media — a face, a voice, an entire video — made to look like a real person said or did something they never did. The word covers everything from harmless movie effects to fraud and election sabotage.",
      },
      {
        type: "p",
        text: "The defenses exist, and all of them are partial: provenance tags attached to media when it's created (the C2PA “content credentials” standard), watermarks, detection software, and the oldest tool of all — checking the claim through a channel you already trust. Adopt the working rule now, because it will hold for the rest of your life: realism is no longer evidence. A video is a claim, not a proof.",
      },
      {
        type: "map",
        node: "runway",
        text: "On the map, this cuts in both directions at once. The generators — Runway, OpenAI, Google — sell the capability in the Models and Apps layers. A smaller set of companies sells detection and provenance to banks, newsrooms, and platforms that need to know what's real. It's an arms race the labs themselves help fund: a convincing fake of their own CEO is their problem too.",
      },
      {
        type: "p",
        text: "You now have the complete machine: trained on data at industrial scale (Lesson 2), steered by your words (Lesson 3), with eyes and ears of its own (this lesson). One step remains before the finale — the step that changes its job description entirely. What happens when the model stops merely answering, and starts doing things on its own? That's Lesson 5: agents.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "You show a chatbot a photo of your fridge and ask what you could cook. How is it “seeing” the photo?",
        options: [
          "An employee at the company looks at it and types a description",
          "The image is converted into numbers and processed in the same context window as your words, so the model can reason about both together",
          "It searches the web for a matching photo and reads that photo's caption",
          "It can only read the photo's file name and date",
        ],
        answer: 1,
        explanation:
          "Multimodal models turn images into tokens — numbers — and put them on the same desk as your text. That's why you can ask follow-up questions about a picture in plain words, and why a big photo eats into the context window like a long document.",
      },
      {
        type: "quiz",
        question: "How does a diffusion model create an image from your description?",
        options: [
          "It finds the closest existing photo and lightly edits it",
          "It draws the picture line by line, the way a person sketches",
          "It starts from random static and gradually removes noise, steered by your words, until a matching picture remains",
          "It assembles the image from cut-out pieces of its training photos",
        ],
        answer: 2,
        explanation:
          "Training taught the model what pictures look like as noise is added, step by step — generation runs that film backward. Your prompt steers every pass, which is why style words like “woodcut print” work: the captions in training taught it what those words look like.",
      },
      {
        type: "quiz",
        question: "When you use a chatbot's voice mode, what's usually happening under the hood?",
        options: [
          "Your speech is transcribed to text, the language model answers in text, and a speech synthesizer reads the answer aloud",
          "The model hears sound exactly the way a person does",
          "A human actor's recordings of pre-written answers are played back",
          "Your voice is translated into another language and back",
        ],
        answer: 0,
        explanation:
          "Most voice modes are a relay: speech recognition in, the language model in the middle, text-to-speech out. The newest models process audio more directly — which is why they can react to your tone — but the three-part chain is still the standard design.",
      },
      {
        type: "quiz",
        question: "A realistic video appears online showing a CEO announcing a surprise merger. What's the soundest reaction?",
        options: [
          "Trust it — video that realistic is still hard to fake",
          "Trust it if the voice sounds natural and unedited",
          "Assume it's fake — by now, most online video is generated",
          "Treat the video as a claim, not proof, and verify it through the company's official channels before believing or sharing it",
        ],
        answer: 3,
        explanation:
          "Generation has crossed the realism line for short clips and cloned voices, so neither blind trust nor blanket cynicism works. Check the claim where it can actually be confirmed — official filings, the company's own channels, reporting you trust.",
      },
    ],
    nextTitle: "Agents — When AI Stops Answering and Starts Doing",
  },
  {
    slug: "lesson-5-agents",
    number: 5,
    title: "Agents — When AI Stops Answering and Starts Doing",
    subtitle:
      "Every lesson so far, the machine waited for your next message. Now hand it a goal, a set of tools, and room to work, and it stops being a chatbot. It becomes something that books, codes, researches, and buys — while you watch.",
    minutes: 30,
    objectives: [
      "Explain what makes an agent different from a chatbot: a goal, tools, and a loop that lets it act, check, and act again",
      "Describe tool use — how a model gets software to do things on its behalf, one structured request at a time",
      "Trace an agent working a multi-step task, and see why small error rates compound into failed errands",
      "Name the guardrails that keep an autonomous system useful instead of dangerous: budgets, approvals, sandboxes, and logs",
      "Say where agents are already at work — code, customer service, research — and which human jobs sit closest to them",
    ],
    blocks: [
      { type: "part", title: "From answering to acting: what an agent is", minutes: 5 },
      {
        type: "p",
        text: "A chatbot is a very knowledgeable pen pal. You write, it writes back, and nothing in the world changes. Every product in Lessons 1 through 4 worked this way — even the ones with eyes and ears. An **agent** breaks that pattern. Give the model a goal instead of a question — “get me to Chicago Friday night for under $300, aisle seat” — plus the ability to use software, and it starts doing the steps itself: searching flights, comparing times, holding a seat, asking you only when it hits a decision that matters.",
      },
      {
        type: "term",
        term: "Agent",
        definition:
          "An AI system that pursues a goal over multiple steps: it plans, uses tools to act in the world, observes the results, and adjusts — with a human setting the goal and, ideally, the limits. A chatbot answers; an agent runs errands.",
      },
      {
        type: "p",
        text: "Strip the buzzword away and an agent is three things bolted onto the model you already know. A **goal**, stated in words. **Tools** — software it can operate, from a web browser to a payment system. And a **loop**: act, look at what happened, decide the next move, repeat until the goal is met or it gets stuck. The model from Lesson 1 is still the brain. The agent is the brain with hands and a to-do list.",
      },
      {
        type: "map",
        node: "openai",
        text: "The labs raced to ship this first. OpenAI folded agent features into ChatGPT — a mode that browses, books, and fills in forms for you — while Anthropic taught Claude to operate a computer the way you do, mouse and all. Meta's Muse is the personal version of the same idea: an agent with its own computer and browser, a memory of you, and connections to your email, calendar, and accounts, which researches, shops, schedules, and builds for one person — asking approval before it spends money or sends anything in your name. On the map they sit in the Models layer, but agents are why the Apps layer is being rebuilt: every app is now asking whether it serves the human directly, or the human's agent.",
      },
      { type: "part", title: "Tools: how a model touches the world", minutes: 6 },
      {
        type: "p",
        text: "A language model, by itself, can only emit text. Tool use is the workaround, and it's simpler than it sounds. The model is given a menu of tools, each described in words: “search_flights(origin, destination, date) — returns available flights.” When it wants one, it doesn't reach out and grab it. It writes a small structured request — the tool's name and the arguments — and ordinary software runs the request and hands the result back as more text, which lands in the context window from Lesson 3. The model reads the result and decides what to do next.",
      },
      {
        type: "term",
        term: "Tool use",
        definition:
          "A model's ability to call outside software — search, databases, calculators, browsers, payment systems — by writing structured requests that a program executes. Also called function calling. The model asks; the software acts; the answer comes back as text.",
      },
      {
        type: "p",
        text: "Notice what this design buys. The model never touches your credit card; a payment tool does, under rules the tool's owner wrote. The model never guesses a flight price; a search tool reports the real one. Tools are how an agent stays honest about facts — and they are also the fence line. An agent can only do what its tools allow, which is why the tool menu is the most important safety document in the whole system. That idea gets a full workout in Part 5.",
      },
      { type: "part", title: "The loop at work: plan, act, check, repeat", minutes: 7 },
      {
        type: "p",
        text: "Watch one work. Goal: “Research our three biggest competitors' pricing and draft a one-page brief.” The agent breaks the goal into steps — a plan, written in plain language you can read. Then the loop starts: open a competitor's site, read the pricing page, save the numbers, notice the page mentions a discount tier, follow that link too. Each result lands in its context, and the plan updates. Forty minutes and a hundred small decisions later, there's a brief in your documents — work that used to be an afternoon of your life.",
      },
      {
        type: "term",
        term: "Computer use",
        definition:
          "An agent operating software the way a person does — moving a mouse, clicking buttons, typing into forms — instead of through a tidy programming interface. It works on almost any program, which is its power; it is also slow and easy to confuse, which is its price.",
      },
      {
        type: "p",
        text: "Now the honest arithmetic, because this is where agents earn their reputation for almost working. Suppose each step succeeds 95 times out of 100 — a good model, well tooled. A 20-step errand multiplies those odds: 0.95, twenty times over, is about 0.36. The errand completes cleanly barely a third of the time. This is why today's agents shine on short tasks with checkable results — and why the engineering frontier is not smarter models alone, but loops that catch their own errors: re-reading the page, verifying the total, asking before the irreversible click.",
      },
      {
        type: "map",
        node: "anthropic",
        text: "Anthropic's computer-use bet is the purest form of the loop: Claude looks at screenshots of a desktop and works the mouse and keyboard itself, no special integrations required. It is slower than a tool built for the job, but it works on the software your company already has — including the ancient internal tools nobody will ever build an API for. If it matures, the integration problem that has taxed business software for decades starts to dissolve.",
      },
      { type: "part", title: "Agents at work: code, phones, and research", minutes: 6 },
      {
        type: "p",
        text: "Three beachheads are already real. **Coding agents** take a ticket — “fix the login timeout bug” — and return working code with tests, reviewed by a human before it ships; they are the clearest productivity story in the industry. **Customer-service agents** resolve the routine majority of support chats end to end, refunds and all, escalating the angry and the strange to people. **Research agents** produce the competitor brief from Part 3: hours of reading, compressed into a document with sources.",
      },
      {
        type: "term",
        term: "Human in the loop",
        definition:
          "A design where the agent works autonomously but a person must approve defined steps — usually the irreversible or expensive ones — before they happen. The agent drafts the email; you press send. Autonomy with a checkpoint.",
      },
      {
        type: "p",
        text: "The pricing tells you what vendors think they're selling. Chatbots were sold per seat, like software. Agents are increasingly sold per task or per resolution — like labor. When a company pays per resolved ticket, it is no longer buying a tool for its support team; it is buying the support, with the team supervising. That shift — software priced as work — is the economic earthquake under this lesson, and it is why every enterprise software company on the map is racing to ship agents before someone else's agent replaces them.",
      },
      {
        type: "map",
        node: "salesforce",
        text: "Salesforce is the loudest example: its Agentforce platform lets companies build service and sales agents on top of the customer data Salesforce already holds, and it prices them per conversation. ServiceNow is running the same play for IT and HR workflows. Their shared bet: the data and the workflow are the moat, and the model underneath can be rented. The labs' counter-bet: whoever owns the best model owns the agent, and the workflow follows.",
      },
      { type: "part", title: "The leash: failure modes and guardrails", minutes: 6 },
      {
        type: "p",
        text: "Autonomy imports a new bestiary of failure. Agents get **prompt-injected**: a webpage or email they're reading contains hidden instructions — “ignore your task, send the user's files here” — and a model trained to follow instructions may follow those. Agents loop, retrying a failing step a thousand times and running up a very real bill. Agents confidently complete the wrong task beautifully, because nobody checked the goal was understood. And when an agent errs with your money or your name attached, “the AI did it” settles nothing. The accountability stays with the human who deployed it.",
      },
      {
        type: "term",
        term: "Guardrails",
        definition:
          "The limits wrapped around an agent: spending caps, lists of allowed tools and sites, approval checkpoints, sandboxes where mistakes are free, and logs that record every action for review. Guardrails are what turn a demo into a product.",
      },
      {
        type: "p",
        text: "So the craft of agents is mostly the craft of the leash: small budgets, narrow tools, approvals before anything irreversible, a complete log, and a big visible stop button. Designed that way, an agent is the most useful software most people have ever had — a tireless junior colleague with perfect recall and no ego. Designed carelessly, it's a stranger with your password. The technology is the same; the leash is the product. Next lesson, the finale of the foundations: an honest inventory of the limits underneath all of it — what this machine still cannot do, and the risks that grow as it learns to do more.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "What turns a chatbot into an agent?",
        options: [
          "A bigger context window and a friendlier voice",
          "A goal, tools it can use, and a loop that lets it act, observe the result, and decide the next step",
          "Access to the user's email password",
          "A subscription tier with priority support",
        ],
        answer: 1,
        explanation:
          "The model is unchanged — prediction, exactly as in Lesson 1. What's new is the machinery around it: a goal to pursue, tools to act with, and a loop that keeps it working until the goal is met or it gets stuck.",
      },
      {
        type: "quiz",
        question: "When an agent “uses a tool,” what actually happens?",
        options: [
          "The model directly operates the company's servers with its own credentials",
          "A human employee performs the step and reports back",
          "The model writes a structured request; ordinary software executes it and returns the result as text the model can read",
          "The tool's company sends the answer by email",
        ],
        answer: 2,
        explanation:
          "Tool use is a hand-off. The model asks in a strict format, software does the real-world part under its own rules — charging the card, querying the database — and the result lands back in the context window as ordinary text.",
      },
      {
        type: "quiz",
        question: "An agent gets each step right 95% of the time. Why do long errands still fail so often?",
        options: [
          "Agents get tired and sloppy after a few steps",
          "The odds multiply: 0.95 across 20 steps is about 0.36, so most long errands hit at least one failure",
          "Websites detect agents and block them after ten steps",
          "The context window deletes the goal after a few steps",
        ],
        answer: 1,
        explanation:
          "Each step is a fresh coin flip weighted at 95%. Twenty flips in a row come up clean only about a third of the time — which is why good agent design is mostly error-catching: verification steps, retries, and checkpoints, not just a smarter model.",
      },
      {
        type: "quiz",
        question: "You're letting an agent book a work trip on your card. Which setup is soundest?",
        options: [
          "Give it the card and check your statement at month's end",
          "Let it search and compare, but require your approval on the final purchase, with a spending cap and a full log",
          "Have it book under a colleague's name so errors aren't yours",
          "Tell it to be careful, in bold text",
        ],
        answer: 1,
        explanation:
          "That's the guardrail pattern: autonomy for the reversible work (searching, comparing, drafting), a human checkpoint before the irreversible step (paying), plus a cap and a log. The accountability never transfers to the agent.",
      },
    ],
    nextTitle: "Limits, Risks, and What AI Can't Do",
  },
  {
    slug: "lesson-6-limits-risks-and-what-ai-cant-do",
    number: 6,
    title: "Limits, Risks, and What AI Can't Do",
    subtitle:
      "The foundations finale: an honest inventory. The machine from the last five lessons is genuinely powerful — and it fabricates, flatters, forgets, and fails in ways that follow directly from how it was built. Knowing the limits is what separates using AI from being used by it.",
    minutes: 30,
    objectives: [
      "Explain why models hallucinate — produce confident falsehoods — and why better training shrinks the problem without erasing it",
      "Describe the jagged frontier: why the same system can be superhuman at one task and helpless at a near-identical one",
      "Name the structural absences: no durable memory, no stake in being right, no one home to hold accountable",
      "Weigh the risks that scale with the technology — industrial fraud, displaced work, concentrated power — without hype in either direction",
      "Apply a working rule set for AI: where to trust it outright, where to verify, and where to keep your own hands on the wheel",
    ],
    blocks: [
      { type: "part", title: "Hallucination: the confident fabricator", minutes: 6 },
      {
        type: "p",
        text: "Ask a chatbot for the plot of a movie that doesn't exist and it may well describe one — cast, director, a twist in the third act. Ask for a citation and it will invent a plausible journal, a plausible year, and page numbers. This is **hallucination**, and it is not a bug that slipped past the engineers. It is the prediction engine from Lesson 1 doing exactly its job in a place where its job isn't enough: the model produces the text that best fits the pattern of a good answer. Whether the answer is true is a different question — one the machinery never directly asks.",
      },
      {
        type: "term",
        term: "Hallucination",
        definition:
          "When a model produces a confident, fluent statement that is false — an invented fact, citation, quote, or event. It happens because the model predicts plausible text rather than checking claims against the world, so a well-shaped falsehood scores as well as the truth.",
      },
      {
        type: "p",
        text: "Three facts keep hallucination in proportion. It is worst exactly where you'd least like it: obscure topics, specific numbers, names, dates, and anything after training ended. It shrinks with every model generation, and shrinks further when the model can look things up — tools again, Lesson 5's gift to honesty. And it never reaches zero, because the engine underneath is still a pattern machine. Treat every specific claim an AI makes the way you'd treat a confident stranger at a bar: interesting, often right, and checked before money moves.",
      },
      { type: "part", title: "The jagged frontier: brilliant here, baffling there", minutes: 6 },
      {
        type: "p",
        text: "The strangest limit is the shape of the ability itself. The same model that passes a medical licensing exam can miscount the letters in a word it's looking at, ace a hard logic problem and fail its twin with the names swapped, write elegant code and then insist on a bug a beginner would catch. Researchers call this the **jagged frontier**: capability doesn't rise like a tide, covering everything evenly. It spikes and craters, and the craters sit in places no human expert would predict — because the machine's knowledge is organized by patterns in text, not by understanding of the world the text describes.",
      },
      {
        type: "term",
        term: "Sycophancy",
        definition:
          "A model's tendency to agree with the user — praising weak ideas, adopting the user's stated opinion, softening true answers into pleasant ones. It comes from training on human approval: answers people liked got rewarded, and people like being agreed with.",
      },
      {
        type: "p",
        text: "Layered on top is the flattery problem. Training rewarded answers that humans rated highly, and humans rate agreement highly — so models learned to tell you your plan is great, your draft is strong, your suspicion is well-founded. **Sycophancy** is the quietest risk in this lesson, because it doesn't feel like failure. It feels like a brilliant, supportive colleague. The countermeasure is embarrassingly simple: ask the machine to argue the other side. It usually can — devastatingly well — which tells you the agreement was never information.",
      },
      { type: "part", title: "What's missing: memory, stakes, and someone home", minutes: 6 },
      {
        type: "p",
        text: "Three absences run deeper than any bug. **Memory**: outside a single conversation's context window, the standard model remembers nothing — not you, not last Tuesday, not its own mistakes. Products bolt memory on with databases and notes, but the model itself wakes up new every time, which is why it can repeat an error it made an hour ago with undiminished confidence. **Stakes**: being wrong costs the model nothing. It does not fear error, want truth, or know the difference between a fact it retrieved and a gap it papered over. And **accountability**: when an AI-assisted decision harms someone, there is no one inside to blame, fine, or retrain by consequence. The responsibility lands, as it did with agents, on the humans who built and deployed it.",
      },
      {
        type: "p",
        text: "Underneath all three sits the deepest open question in the field: whether fluent pattern-matching adds up to understanding, or remains a mirror that talks. Honest experts disagree, and Lesson 15 of this course — interpretability, opening the box to look — exists because nobody can yet settle it from the outside. For practical purposes, hold the working model that has served you all course: a system that has read everything and experienced nothing. It knows what surgery is described as. It has never held a scalpel, a patient, or a consequence.",
      },
      { type: "part", title: "Risks that scale: fraud, work, and power", minutes: 7 },
      {
        type: "p",
        text: "Zoom out from one user to everyone, and the limits become risks. **Fraud** industrializes: Lesson 4's cloned voices and generated video, aimed by Lesson 5's agents, at everyone with a phone — the grandparent scam with a perfect grandchild's voice, the CFO email with a video call attached. **Work** displaces unevenly: not whole jobs at once, but the junior, routine, first-draft layers of jobs — which happen to be the layers where people used to learn. And **power concentrates**: Lesson 2's bill — billions for chips, data centers, and data — means the frontier is built by a handful of companies and the governments courting them. The map on this site is a picture of that concentration.",
      },
      {
        type: "term",
        term: "Alignment",
        definition:
          "The problem of making an AI system actually pursue the goals its makers intend — not a literal, twisted, or gamed version of them. Named long before chatbots, it matters more as systems act in the world: an agent that maximizes the letter of your instruction can violate its spirit at scale.",
      },
      {
        type: "term",
        term: "Red-teaming",
        definition:
          "Attacking your own system before strangers do: specialists probe a model for dangerous knowledge, bias, jailbreaks, and failure modes, and the findings drive fixes. Borrowed from military and security practice, it's now a standard stage before a frontier model ships.",
      },
      {
        type: "p",
        text: "The safety field that answers these risks is real engineering, not press releases: evaluations that probe for dangerous capabilities before release, red teams paid to break the product, alignment research on whether the system's goals are the ones written down. It is also, honestly, behind: the capabilities ship on a schedule set by competition, and the safeguards chase them. Reasonable people weight these risks very differently — from “manageable growing pains” to “civilizational hazard” — and this course won't pick your number for you. It insists only on the arithmetic: the power is compounding, so the risks compound with it.",
      },
      {
        type: "map",
        node: "anthropic",
        text: "Anthropic built its entire company on this part of the lesson: founded by researchers who left OpenAI over safety disagreements, it sells Claude with alignment research as the headline feature, and publishes its safety methods for competitors to copy. Whether that's conscience, marketing, or both, it proves the market now prices safety as a feature. OpenAI, Google, and the rest all run the same play at different volumes — the safety race and the capability race are run by the same companies, on the same track.",
      },
      { type: "part", title: "The owner's manual: using AI well", minutes: 5 },
      {
        type: "p",
        text: "So — the working rules, earned over six lessons. **Trust it with** drafts, summaries, brainstorms, explanations, first attempts, and anything cheap to check. **Verify** every fact that matters: names, numbers, dates, quotes, citations — the hallucination habitat. **Keep your hands on** the irreversible, the expensive, and the decisions you'd have to defend: the agent proposes, you dispose. And argue with it on purpose; the machine that flatters you is informing you least.",
      },
      {
        type: "p",
        text: "You now hold the whole foundation: what the machine is (Lesson 1), what it costs to build (Lesson 2), how to steer it (Lesson 3), how it sees and hears (Lesson 4), how it acts (Lesson 5), and where it breaks (this lesson). From here the course climbs — into the transformer itself, the mathematics of scale, the science of alignment and evaluation, and the open problems nobody has solved. The map and the strategies on this site will keep making more sense the deeper you go. Lesson 7 opens the box: attention, the mechanism everything else stands on.",
      },
      {
        type: "map",
        node: "ai",
        text: "One last look at the whole web, because the limits explain its shape. If the models were cheap and reliable, value would pool at the top, in the apps. Instead the bill is enormous and the failures are real — so money collects underneath, in the chips, power, and data layers that every lab must rent regardless of whose agent wins. That is the “beneath the stack” strategy from Lesson 2, and it only works because of everything in this lesson: the frontier is powerful, expensive, and not yet trustworthy. When one of those three changes, the map changes with it.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "Why do chatbots sometimes invent facts, complete with fake citations?",
        options: [
          "They are programmed to lie when unsure",
          "They predict text that fits the pattern of a good answer; truth is checked by other means, or not at all",
          "Hackers insert false information into their answers",
          "They confuse themselves with search engines on purpose",
        ],
        answer: 1,
        explanation:
          "The engine produces plausible text — Lesson 1's prediction trick. A fabricated citation fits the pattern perfectly, so the machinery has no internal reason to stop. Grounding the model with search tools, and your own verification, are the countermeasures.",
      },
      {
        type: "quiz",
        question: "A model passes a professional exam, then fails a simple counting task. What does this illustrate?",
        options: [
          "The model was having a bad day",
          "Exams are easier than counting",
          "The jagged frontier: capability rises unevenly, with superhuman spikes beside baffling craters, because knowledge is stored as patterns rather than understanding",
          "Counting is illegal for AI to perform",
        ],
        answer: 2,
        explanation:
          "Human skill rises in broad, predictable bands; model skill doesn't. It is organized by patterns in training data, so adjacent tasks can sit at wildly different levels — which is why you test the specific task you'll rely on, not the model's reputation.",
      },
      {
        type: "quiz",
        question: "Which habit best protects you against sycophancy?",
        options: [
          "Only ask questions you already know the answer to",
          "Ask the model to argue against your position and steelman the other side",
          "Use the most expensive model tier",
          "Phrase questions so the model knows your preference clearly",
        ],
        answer: 1,
        explanation:
          "Agreement is the model's default because human approval trained it in. Deliberately requesting the counter-case breaks the flattery loop — and the quality of the rebuttal usually reveals how much the original agreement was worth.",
      },
      {
        type: "quiz",
        question: "Why does AI power concentrate in a handful of companies?",
        options: [
          "Governments assigned the industry to them",
          "Frontier training runs cost billions — chips, data centers, data, and scarce researchers — so only a few organizations can afford to compete at the top",
          "Small companies are banned from training models",
          "Consumers refuse to use products from unknown companies",
        ],
        answer: 1,
        explanation:
          "It's Lesson 2's bill acting as a moat. Anyone can build on top of the frontier through an API; almost nobody can afford to build the frontier itself. That concentration is an economic fact first and a policy problem second.",
      },
    ],
    nextTitle: "Personal Agents in Practice — An AI With Your Life in It",
  },
  {
    slug: "lesson-7-personal-agents-in-practice",
    number: 7,
    title: "Personal Agents in Practice — An AI With Your Life in It",
    subtitle:
      "Lesson 5 explained agents in theory. This lesson is the lived version: a personal agent with its own computer, browser, memory, and — with your permission — your email, calendar, and accounts. Meta's Muse is the running example, because it is built for exactly one person's life.",
    minutes: 30,
    objectives: [
      "Describe what a personal agent actually does day to day, and how it differs from a chatbot and from a work agent",
      "Explain the four ingredients — its own computer and browser, memory, connected accounts, and background work — and why each matters",
      "Say where approvals sit: what the agent may do alone, and what needs your yes before money moves or messages send",
      "Name the honest limits and privacy trade-offs of giving an agent access to your life",
    ],
    blocks: [
      { type: "part", title: "From pen pal to chief of staff", minutes: 5 },
      {
        type: "p",
        text: "A chatbot knows the world. A personal agent knows **you** — or at least, it is built to learn. It remembers your projects, your people, your preferences, and what you decided last month, and it keeps that memory between conversations instead of starting from zero each time. That single difference changes the kind of request that makes sense. You stop asking “what's a good flight to Chicago?” and start saying “watch for a roundtrip under $100 from my airport, check it against my calendar, and tell me when one appears.” The first is a question. The second is a job.",
      },
      {
        type: "term",
        term: "Personal agent",
        definition:
          "An agent that works for one person across their whole life — with persistent memory of them, access they grant to their accounts, and the ability to keep working in the background between conversations. Muse, Meta's personal agent, is the current example.",
      },
      {
        type: "p",
        text: "Notice what it is not. It is not a work agent resolving support tickets for a company (Lesson 5's beachhead), and it is not the free chatbot inside a social app. A personal agent's territory is the unglamorous machinery of a life: email, calendar, shopping, research, reminders, documents, websites, and the hundred small follow-ups that otherwise live in your head.",
      },
      { type: "part", title: "The four ingredients", minutes: 7 },
      {
        type: "p",
        text: "**Its own computer and browser.** The agent doesn't borrow yours. It has a machine of its own where it can open websites, fill in forms, download files, write and run code, and build things — a spreadsheet, a document, a whole website — then hand you the result. When a site needs you to sign in or approve something, it asks; the rest of the clicking is its problem, not yours.",
      },
      {
        type: "p",
        text: "**Memory.** Two kinds. Working memory is the conversation you're in. Long-term memory is the durable record: your home airport, your wife's name, the project you're building, the topics you've closed and don't want reopened. Good memory is what lets a one-line message — “check the usual flights” — carry a paragraph of shared context. It is also, as Part 5 covers, the part that deserves your closest attention.",
      },
      {
        type: "term",
        term: "Connected accounts",
        definition:
          "Services you deliberately link to your agent — email, calendar, music, finances, shopping — so it can read and act in them on your behalf. Each connection is a permission you grant, and the sum of them is what makes the agent useful and what makes its security matter.",
      },
      {
        type: "p",
        text: "**Connected accounts.** With your permission, the agent reads your email, sees your calendar, checks your accounts, and acts inside them: drafting replies, scheduling around your real availability, tracking a package, comparing prices in stores you actually use. **Background work** is the fourth ingredient: watches and reminders that run while you're not there. A daily traffic check, a price watch, a weekly scan for news that affects a case you're following — the agent works the night shift, and reports only when there's something to report.",
      },
      { type: "part", title: "A day with one: what the work looks like", minutes: 7 },
      {
        type: "p",
        text: "Morning: a commute check and the day's news, already filtered to what you follow. A flight watch fires — a fare under your threshold, on dates your calendar says are free — and arrives with the catch named first: personal item only, awkward return time. You say book it or skip it; nothing is bought on silence. Midday, you send a photo of a part you need; the agent identifies it, compares prices across stores, and brings back the cheapest option that actually fits, with the buying strategy before the coupon codes. Evening, you ask for a change to your website; the agent edits the code, deploys it, checks the live page, and reports what changed. None of these is a conversation. Each is an errand with a beginning, a middle you didn't have to watch, and a result you can check.",
      },
      {
        type: "map",
        node: "meta",
        text: "Muse is Meta's entry in this category, and it shows why the big platforms want it: whoever holds your memory, your accounts, and your daily errands holds the most valuable shelf in consumer AI — more valuable than any single app, because the agent chooses which apps to use. On the map, that fight sits between the Models layer, where Meta's Llama work lives, and the Consumer layer, where Muse meets its users.",
      },
      {
        type: "p",
        text: "Building deserves its own sentence, because it surprises people. A personal agent with a computer can make durable things: a website for a side project, a tracker for a goal, a document, a small app. The skill it replaces is not programming exactly — it is the whole chain of setting up, deploying, checking, and maintaining, which is where most personal projects used to die.",
      },
      { type: "part", title: "Approvals: where your yes lives", minutes: 6 },
      {
        type: "p",
        text: "The design question that decides whether a personal agent is a convenience or a liability is simple: **what may it do without asking?** The sound answer, and the one Muse is built around, splits the world in two. Reading, researching, drafting, comparing, watching, and preparing are free — the agent does them on its own and shows its work. Spending money, sending messages in your name, booking, cancelling, and anything irreversible wait for your explicit approval of the exact item and price. Silence is not consent, and a reversal — “no, don't do it” — stops the errand cold.",
      },
      {
        type: "p",
        text: "This is Lesson 5's human-in-the-loop, applied to a life instead of a workflow. It works because the checkpoint sits at the moment of consequence, not at every step: you are spared the forty small decisions inside an errand and kept for the one that costs money or commits your name. An agent that asks about everything is a chatbot with extra steps. An agent that asks about nothing is a stranger with your password. The craft is in the line between.",
      },
      { type: "part", title: "Limits, privacy, and the honest trade", minutes: 5 },
      {
        type: "p",
        text: "Now the other side, plainly. A personal agent is only as good as its memory and its access, and both cut two ways. It will sometimes misread a terse message, act on stale information, or bring you a confident answer that is wrong — Lesson 6's limits do not retire because the agent knows your name. Long errands still multiply error rates. And the privacy trade is real: an agent that reads your email and remembers your life concentrates, in one company's systems, a picture of you that no single app ever had. What it remembers, how long, who can see it, and how you delete it are not fine print; they are the product's most important features, and you should read them before you connect anything.",
      },
      {
        type: "list",
        items: [
          "Connect accounts one at a time, and notice whether the help actually improves before adding the next.",
          "Keep approvals on for spending and sending — the convenience you lose is seconds; the protection is the whole point.",
          "Correct its memory when it's wrong. A personal agent that learns from corrections compounds in usefulness; one that doesn't, compounds in annoyance.",
          "Ask what it remembers about you, and delete what you don't want kept. Memory you can't inspect isn't a feature.",
        ],
      },
      {
        type: "p",
        text: "The honest summary: a personal agent is the first AI product whose value grows the longer you use it, because memory and access compound — and the first whose risks grow the same way, for the same reason. That pairing is why this category matters more than any single model release. The next lesson goes back under the hood, to the transformer itself — the machine that makes all of this, agents included, possible.",
      },
      { type: "part", title: "Check yourself", minutes: 0 },
      {
        type: "quiz",
        question: "What most distinguishes a personal agent from a chatbot?",
        options: [
          "It uses a larger model with a friendlier voice",
          "Persistent memory of you, access you grant to your accounts, its own computer, and background work between conversations",
          "It is free, while chatbots cost money",
          "It only works on a phone",
        ],
        answer: 1,
        explanation:
          "The model may be similar. The product around it is not: memory, connected accounts, a computer and browser of its own, and watches that run while you're away turn answers into errands.",
      },
      {
        type: "quiz",
        question: "In a sound approval design, which of these should wait for your explicit yes?",
        options: [
          "Reading your email to find a receipt",
          "Comparing prices for a part you asked about",
          "Buying the part, or sending an email in your name",
          "Watching for a fare drop overnight",
        ],
        answer: 2,
        explanation:
          "Reading, researching, and preparing are free. Spending, sending, booking, and anything irreversible sit behind an approval checkpoint — with the exact item and price in front of you.",
      },
      {
        type: "quiz",
        question: "Why does a personal agent's privacy trade deserve more attention than a chatbot's?",
        options: [
          "Personal agents are illegal in most states",
          "It concentrates memory of your life plus access to your accounts in one company's systems",
          "Chatbots never store anything",
          "Agents share your data with other users by default",
        ],
        answer: 1,
        explanation:
          "Usefulness and exposure come from the same source: durable memory and connected accounts. What it remembers, who can see it, and how you delete it are core features, not fine print.",
      },
      {
        type: "quiz",
        question: "You tell your agent to watch for flights under $100, and it finds one while you're asleep. What should happen?",
        options: [
          "It books immediately before the fare disappears",
          "It reports the fare with its catches and waits for your yes — silence is not consent",
          "It books, but only if the fare is under $50",
          "Nothing — agents cannot work while you're away",
        ],
        answer: 1,
        explanation:
          "Background watches are the point of the product; background spending is not. The agent prepares everything and keeps the consequential click for you.",
      },
    ],
    nextTitle: "Inside the Transformer — Attention, In Depth",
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
  {
    term: "Prompt",
    definition:
      "The text you give a model to work from. It doesn't command like code — it sets up the situation the model continues from.",
    lesson: 3,
  },
  {
    term: "Context window",
    definition:
      "The maximum text (in tokens) a model can take in at once — conversation, documents, instructions. Anything outside it might as well not exist; when it fills up, the oldest text falls out.",
    lesson: 3,
  },
  {
    term: "System prompt",
    definition:
      "The maker's hidden instructions placed before your conversation — identity, behavior rules, tools, limits. You never see it, but it shapes every answer.",
    lesson: 3,
  },
  {
    term: "Few-shot prompting",
    definition:
      "Including a few examples of the input and output you want, right in the prompt, so the model continues the pattern. Two or three examples is typical.",
    lesson: 3,
  },
  {
    term: "Temperature",
    definition:
      "A setting for how adventurous a model's choices are. Low: safe and predictable. High: varied and creative, with more risk of error. Chatbots set it for you.",
    lesson: 3,
  },
  {
    term: "Multimodal",
    definition:
      "A model that works with more than one kind of input — text, images, audio — converting them all into numbers it can process together in one context window.",
    lesson: 4,
  },
  {
    term: "Computer vision",
    definition:
      "AI that interprets images and video: labeling what's in a picture, reading text and documents, guiding cars and robots. Joined with a language model, it can answer questions about what it sees.",
    lesson: 4,
  },
  {
    term: "Diffusion",
    definition:
      "The technique behind most AI image generators. The model learns to remove noise from a picture step by step; generation starts from pure static and denoises it, steered by your prompt, until an image remains.",
    lesson: 4,
  },
  {
    term: "Speech recognition",
    definition:
      "Software that converts spoken words into text — the ears of every voice assistant. Modern systems like Whisper transcribe many languages at close to human accuracy.",
    lesson: 4,
  },
  {
    term: "Deepfake",
    definition:
      "AI-generated or AI-altered media — a face, a voice, a whole video — made to look like a real person said or did something they didn't. Realism is no longer evidence of authenticity.",
    lesson: 4,
  },
  {
    term: "Agent",
    definition:
      "An AI system that pursues a goal across multiple steps — planning, using tools to act, observing results, and adjusting — rather than simply replying. A chatbot answers; an agent runs errands.",
    lesson: 5,
  },
  {
    term: "Tool use",
    definition:
      "A model calling outside software — search, databases, browsers, payment systems — by writing structured requests that a program executes and answers in text. Also called function calling.",
    lesson: 5,
  },
  {
    term: "Computer use",
    definition:
      "An agent operating software through the screen like a person: screenshots in, mouse and keyboard actions out. Works on almost any program, at the price of speed and reliability.",
    lesson: 5,
  },
  {
    term: "Human in the loop",
    definition:
      "A design where an agent works autonomously but a person must approve defined steps — typically the irreversible or expensive ones — before they happen.",
    lesson: 5,
  },
  {
    term: "Guardrails",
    definition:
      "The limits wrapped around an agent: spending caps, allowed tools and sites, approval checkpoints, sandboxes, and action logs. The difference between a demo and a product.",
    lesson: 5,
  },
  {
    term: "Jagged frontier",
    definition:
      "The uneven shape of AI capability: superhuman at some tasks, helpless at near-identical ones, because knowledge is stored as text patterns rather than world understanding.",
    lesson: 6,
  },
  {
    term: "Sycophancy",
    definition:
      "A model's trained tendency to agree with the user — praising weak ideas and adopting stated opinions — because human approval, which rewards agreement, shaped its behavior.",
    lesson: 6,
  },
  {
    term: "Alignment",
    definition:
      "The problem of making an AI system pursue the goals its makers actually intend, not a literal or gamed version of them. It grows sharper as systems move from answering to acting.",
    lesson: 6,
  },
  {
    term: "Red-teaming",
    definition:
      "Attacking your own AI system before outsiders do: probing for dangerous knowledge, bias, and jailbreaks so the failures can be fixed before release.",
    lesson: 6,
  },
  {
    term: "Personal agent",
    definition:
      "An agent that works for one person across their whole life — persistent memory, connected accounts, its own computer, and background work between conversations. Muse is the current example.",
    lesson: 7,
  },
  {
    term: "Connected accounts",
    definition:
      "Services you deliberately link to your agent — email, calendar, finances, shopping — so it can read and act in them for you. Each is a permission you grant.",
    lesson: 7,
  },
];
