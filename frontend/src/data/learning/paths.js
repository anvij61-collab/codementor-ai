function text(en, hi, hinglish) {
  return { en, hi, hinglish }
}

const PROJECT_TITLES = {
  'artificial-intelligence': [
    text('Maze pathfinder', 'भूलभुलैया मार्ग खोजक', 'Maze pathfinder'),
    text('Constraint puzzle solver', 'Constraint puzzle solver', 'Constraint puzzle solver'),
    text('Uncertainty-aware decision system', 'अनिश्चितता-सचेत decision system', 'Uncertainty-aware decision system'),
  ],
  'machine-learning': [
    text('Dataset quality report', 'Dataset quality report', 'Dataset quality report'),
    text('Classifier with error analysis', 'Error analysis वाला classifier', 'Error analysis wala classifier'),
    text('Fairness and drift evaluation', 'Fairness और drift evaluation', 'Fairness aur drift evaluation'),
  ],
  'deep-learning': [
    text('Tensor shape playground', 'Tensor shape playground', 'Tensor shape playground'),
    text('Image classifier with error analysis', 'Error analysis वाला image classifier', 'Error analysis wala image classifier'),
    text('Efficient inference benchmark', 'Efficient inference benchmark', 'Efficient inference benchmark'),
  ],
  'generative-ai': [
    text('Prompt evaluation notebook', 'Prompt evaluation notebook', 'Prompt evaluation notebook'),
    text('Source-grounded local knowledge search', 'Source-grounded local knowledge search', 'Source-grounded local knowledge search'),
    text('Retrieval system safety review', 'Retrieval system safety review', 'Retrieval system safety review'),
  ],
  'web-development': [
    text('Accessible personal profile', 'Accessible personal profile', 'Accessible personal profile'),
    text('Data dashboard with filters', 'Filters वाला data dashboard', 'Filters wala data dashboard'),
    text('Full-stack learning planner', 'Full-stack learning planner', 'Full-stack learning planner'),
  ],
  'data-science': [
    text('Dataset cleaning notebook', 'Dataset cleaning notebook', 'Dataset cleaning notebook'),
    text('Exploratory analysis report', 'Exploratory analysis report', 'Exploratory analysis report'),
    text('Baseline model evaluation', 'Baseline model evaluation', 'Baseline model evaluation'),
  ],
  'cloud-computing': [
    text('Cloud architecture map', 'Cloud architecture map', 'Cloud architecture map'),
    text('Local containerized service', 'Local containerized service', 'Local containerized service'),
    text('Observability and recovery runbook', 'Observability और recovery runbook', 'Observability aur recovery runbook'),
  ],
  cybersecurity: [
    text('Personal notes app threat model', 'Personal notes app threat model', 'Personal notes app threat model'),
    text('Secure code review checklist', 'Secure code review checklist', 'Secure code review checklist'),
    text('Incident response tabletop', 'Incident response tabletop', 'Incident response tabletop'),
  ],
  'app-development': [
    text('Offline-first habit tracker', 'Offline-first habit tracker', 'Offline-first habit tracker'),
    text('API-backed recipe explorer', 'API-backed recipe explorer', 'API-backed recipe explorer'),
    text('Accessible personal finance app', 'Accessible personal finance app', 'Accessible personal finance app'),
  ],
}

function makeStep(path, title, index) {
  const level = index < 2 ? 'beginner' : index < 4 ? 'intermediate' : 'advanced'
  return {
    id: `${path.id}-${index + 1}`,
    title,
    description: text(
      `Learn ${title.en} in the context of ${path.domain.en}. Understand its core ideas, where it is useful, and the trade-offs or limitations that matter.`,
      `${path.domain.hi} के संदर्भ में ${title.hi} सीखें। मुख्य विचार, उपयोग और महत्वपूर्ण trade-offs या सीमाएँ समझें।`,
      `${path.domain.hinglish} ke context mein ${title.hinglish} seekho. Core ideas, use cases aur important trade-offs/limits samjho.`,
    ),
    concepts: [
      title,
      text('Core principles and terminology', 'मुख्य सिद्धांत और शब्दावली', 'Core principles aur terminology'),
      text('Trade-offs and common pitfalls', 'Trade-offs और आम गलतियाँ', 'Trade-offs aur common pitfalls'),
    ],
    exercise: text(
      `Use a small local example to explain ${title.en}, record your assumptions, and verify the result with a test or reference.`,
      `${title.hi} समझाने के लिए छोटा local example लें, assumptions लिखें और test या reference से परिणाम जाँचें।`,
      `${title.hinglish} explain karne ke liye small local example lo, assumptions note karo aur test/reference se verify karo.`,
    ),
    milestone: text(
      `Explain ${title.en} and demonstrate one correct use case.`,
      `${title.hi} समझाएँ और इसका एक सही use case दिखाएँ।`,
      `${title.hinglish} explain karke ek correct use case dikhao.`,
    ),
    level,
  }
}

function makeProjects(path) {
  const projectTitles = PROJECT_TITLES[path.id]
  const stages = [
    {
      id: 'beginner',
      title: text(`${path.domain.en} fundamentals`, `${path.domain.hi} की बुनियाद`, `${path.domain.hinglish} fundamentals`),
      description: text(
        `Create a small, well-documented demonstration of ${path.domain.en} concepts using local data.`,
        `Local data से ${path.domain.hi} concepts का छोटा, documented demonstration बनाएँ।`,
        `Local data par ${path.domain.hinglish} concepts ka small documented demo banao.`,
      ),
      milestone: text('Define scope and demonstrate one core concept.', 'Scope तय करें और एक मुख्य concept दिखाएँ।', 'Scope define karke ek core concept demonstrate karo.'),
    },
    {
      id: 'intermediate',
      title: text(`${path.domain.en} practical application`, `${path.domain.hi} का व्यावहारिक उपयोग`, `${path.domain.hinglish} practical application`),
      description: text(
        `Build a practical ${path.domain.en} project with validation, tests, and clearly stated limitations.`,
        `Validation, tests और स्पष्ट limitations के साथ व्यावहारिक ${path.domain.hi} project बनाएँ।`,
        `Validation, tests aur clear limitations ke saath practical ${path.domain.hinglish} project banao.`,
      ),
      milestone: text('Implement the main workflow and verify it with tests.', 'मुख्य workflow लागू करें और tests से verify करें।', 'Main workflow implement karke tests se verify karo.'),
    },
    {
      id: 'advanced',
      title: text(`Production-ready ${path.domain.en}`, `Production-ready ${path.domain.hi}`, `Production-ready ${path.domain.hinglish}`),
      description: text(
        `Design and evaluate a larger ${path.domain.en} solution with reliability, security, and measurable outcomes in mind.`,
        `Reliability, security और measurable outcomes ध्यान में रखकर बड़ा ${path.domain.hi} solution design व evaluate करें।`,
        `Reliability, security aur measurable outcomes ke saath larger ${path.domain.hinglish} solution design aur evaluate karo.`,
      ),
      milestone: text('Document system trade-offs and present measured results.', 'System trade-offs document करें और measured results प्रस्तुत करें।', 'System trade-offs document karke measured results present karo.'),
    },
  ]

  return stages.map((stage, index) => ({
    id: `${path.id}-project-${stage.id}`,
    levelId: stage.id,
    title: projectTitles[index],
    description: text(
      `${stage.description.en} Start with ${projectTitles[index].en.toLocaleLowerCase()} and keep the input data and assumptions documented.`,
      `${stage.description.hi} ${projectTitles[index].hi} से शुरुआत करें और input data व assumptions दर्ज करें।`,
      `${stage.description.hinglish} ${projectTitles[index].hinglish} se start karke input data aur assumptions document karo.`,
    ),
    skills: text(
      `Core concepts, problem solving, and ${path.domain.en}.`,
      `मुख्य concepts, problem solving और ${path.domain.hi}।`,
      `Core concepts, problem solving aur ${path.domain.hinglish}.`,
    ),
    stack: path.stack,
    outcome: text(
      `Explain the key ${path.domain.en} decisions and demonstrate the result.`,
      `${path.domain.hi} के मुख्य decisions समझाएँ और परिणाम दिखाएँ।`,
      `${path.domain.hinglish} ke key decisions explain karke result dikhao.`,
    ),
    milestones: [
      stage.milestone,
      text('Implement, test, and document the solution.', 'Solution लागू करें, test करें और document करें।', 'Solution implement, test aur document karo.'),
    ],
  }))
}

function makePath(config) {
  const path = {
    ...config,
    levels: [
      { id: 'beginner', steps: config.topics.slice(0, 2).map((topic, index) => makeStep(config, topic, index)) },
      { id: 'intermediate', steps: config.topics.slice(2, 4).map((topic, index) => makeStep(config, topic, index + 2)) },
      { id: 'advanced', steps: config.topics.slice(4, 6).map((topic, index) => makeStep(config, topic, index + 4)) },
    ],
  }
  path.projects = makeProjects(path)
  delete path.topics
  delete path.domain
  return path
}

function resource(id, title, kind, url) {
  return { id, title, kind, url, external: true }
}

export const LEARNING_PATHS = [
  makePath({
    id: 'artificial-intelligence',
    name: text('Artificial Intelligence', 'कृत्रिम बुद्धिमत्ता', 'Artificial Intelligence'),
    domain: text('artificial intelligence', 'कृत्रिम बुद्धिमत्ता', 'artificial intelligence'),
    intro: text('Explore how intelligent systems represent problems, search for solutions, reason with uncertainty, and interact responsibly with people.', 'जानें कि बुद्धिमान systems समस्याओं को कैसे दर्शाते हैं, समाधान खोजते हैं, अनिश्चितता में reasoning करते हैं और जिम्मेदारी से काम करते हैं।', 'Seekho ki intelligent systems problems represent, solutions search aur uncertainty mein reason kaise karte hain.'),
    prerequisites: [text('Basic programming and logical reasoning.', 'बुनियादी programming और logical reasoning।', 'Basic programming aur logical reasoning.'), text('Sets and graphs are helpful, but can be learned along the way.', 'Sets और graphs उपयोगी हैं, पर साथ-साथ सीखे जा सकते हैं।', 'Sets aur graphs helpful hain, lekin saath mein seekh sakte ho.')],
    estimatedHours: 90,
    topics: [
      text('Problem representation and state spaces', 'Problem representation और state spaces', 'Problem representation aur state spaces'),
      text('Uninformed search and heuristics', 'Uninformed search और heuristics', 'Uninformed search aur heuristics'),
      text('Constraint satisfaction and game search', 'Constraint satisfaction और game search', 'Constraint satisfaction aur game search'),
      text('Logic, knowledge, and inference', 'Logic, knowledge और inference', 'Logic, knowledge aur inference'),
      text('Probabilistic reasoning and decision-making', 'Probabilistic reasoning और decision-making', 'Probabilistic reasoning aur decision-making'),
      text('Responsible AI evaluation and limitations', 'Responsible AI evaluation और सीमाएँ', 'Responsible AI evaluation aur limitations'),
    ],
    stack: text('Python, Jupyter, local datasets, graph visualization.', 'Python, Jupyter, local datasets और graph visualization।', 'Python, Jupyter, local datasets, graph visualization.'),
    resources: [
      resource('ai-elements', text('Elements of AI — free course', 'Elements of AI — निःशुल्क course', 'Elements of AI — free course'), 'free-course', 'https://www.elementsofai.com/'),
      resource('ai-video', text('3Blue1Brown on YouTube', 'YouTube पर 3Blue1Brown', 'YouTube par 3Blue1Brown'), 'youtube', 'https://www.youtube.com/@3blue1brown'),
      resource('ai-mlcc', text('Google Machine Learning Crash Course', 'Google Machine Learning Crash Course', 'Google Machine Learning Crash Course'), 'documentation', 'https://developers.google.com/machine-learning/crash-course'),
    ],
  }),
  makePath({
    id: 'machine-learning',
    name: text('Machine Learning', 'मशीन लर्निंग', 'Machine Learning'),
    domain: text('machine learning', 'मशीन लर्निंग', 'machine learning'),
    intro: text('Learn how data, models, objectives, and evaluation work together to make predictions, and how to identify when those predictions are unreliable.', 'जानें कि data, models, objectives और evaluation predictions बनाने में कैसे साथ काम करते हैं और कब predictions भरोसेमंद नहीं होते।', 'Data, models, objectives aur evaluation predictions kaise banate hain aur kab unreliable hote hain, samjho.'),
    prerequisites: [text('Basic Python and high-school algebra.', 'बुनियादी Python और स्कूल-स्तर का algebra।', 'Basic Python aur school-level algebra.'), text('Basic charts and averages are useful starting points.', 'बुनियादी charts और averages उपयोगी शुरुआत हैं।', 'Basic charts aur averages useful starting points hain.')],
    estimatedHours: 120,
    topics: [
      text('Data preparation and feature representation', 'Data preparation और feature representation', 'Data preparation aur feature representation'),
      text('Supervised learning and baseline models', 'Supervised learning और baseline models', 'Supervised learning aur baseline models'),
      text('Train, validation, and test discipline', 'Train, validation और test discipline', 'Train, validation aur test discipline'),
      text('Metrics, class imbalance, and error analysis', 'Metrics, class imbalance और error analysis', 'Metrics, class imbalance aur error analysis'),
      text('Unsupervised learning and clustering', 'Unsupervised learning और clustering', 'Unsupervised learning aur clustering'),
      text('Reproducibility, fairness, and deployment limits', 'Reproducibility, fairness और deployment सीमाएँ', 'Reproducibility, fairness aur deployment limits'),
    ],
    stack: text('Python, pandas, scikit-learn, Jupyter.', 'Python, pandas, scikit-learn और Jupyter।', 'Python, pandas, scikit-learn, Jupyter.'),
    resources: [
      resource('ml-statquest', text('StatQuest on YouTube', 'YouTube पर StatQuest', 'YouTube par StatQuest'), 'youtube', 'https://www.youtube.com/@StatQuest'),
      resource('ml-google', text('Google Machine Learning Crash Course', 'Google Machine Learning Crash Course', 'Google Machine Learning Crash Course'), 'free-course', 'https://developers.google.com/machine-learning/crash-course'),
      resource('ml-kaggle', text('Kaggle Learn', 'Kaggle Learn', 'Kaggle Learn'), 'free-course', 'https://www.kaggle.com/learn'),
    ],
  }),
  makePath({
    id: 'deep-learning',
    name: text('Deep Learning', 'डीप लर्निंग', 'Deep Learning'),
    domain: text('deep learning', 'डीप लर्निंग', 'deep learning'),
    intro: text('Build intuition for neural networks, train small models, and learn how data, optimization, and evaluation shape deep-learning results.', 'Neural networks की समझ बनाएँ, छोटे models train करें और जानें कि data, optimization व evaluation results को कैसे प्रभावित करते हैं।', 'Neural networks samjho, chhote models train karo aur data, optimization, evaluation ka impact seekho.'),
    prerequisites: [text('Python programming and basic linear algebra.', 'Python programming और बुनियादी linear algebra।', 'Python programming aur basic linear algebra.'), text('Some machine-learning concepts are useful.', 'Machine learning की कुछ अवधारणाएँ उपयोगी हैं।', 'Kuch machine-learning concepts helpful hain.')],
    estimatedHours: 130,
    topics: [
      text('Neurons, activations, and tensor shapes', 'Neurons, activations और tensor shapes', 'Neurons, activations aur tensor shapes'),
      text('Loss functions and gradient descent', 'Loss functions और gradient descent', 'Loss functions aur gradient descent'),
      text('Convolutions and computer vision', 'Convolutions और computer vision', 'Convolutions aur computer vision'),
      text('Sequences, embeddings, and attention', 'Sequences, embeddings और attention', 'Sequences, embeddings aur attention'),
      text('Optimization, regularization, and ablations', 'Optimization, regularization और ablations', 'Optimization, regularization aur ablations'),
      text('Reproducible inference and model limitations', 'Reproducible inference और model सीमाएँ', 'Reproducible inference aur model limitations'),
    ],
    stack: text('Python, PyTorch, Jupyter, permitted local datasets.', 'Python, PyTorch, Jupyter और अनुमत local datasets।', 'Python, PyTorch, Jupyter, permitted local datasets.'),
    resources: [
      resource('dl-3b1b', text('3Blue1Brown — visual mathematics', '3Blue1Brown — visual mathematics', '3Blue1Brown — visual mathematics'), 'youtube', 'https://www.youtube.com/@3blue1brown'),
      resource('dl-pytorch', text('PyTorch Tutorials', 'PyTorch Tutorials', 'PyTorch Tutorials'), 'documentation', 'https://docs.pytorch.org/tutorials/'),
      resource('dl-fastai', text('fast.ai — Practical Deep Learning for Coders', 'fast.ai — Practical Deep Learning for Coders', 'fast.ai — Practical Deep Learning for Coders'), 'free-course', 'https://course.fast.ai/'),
    ],
  }),
  makePath({
    id: 'generative-ai',
    name: text('Generative AI', 'जनरेटिव AI', 'Generative AI'),
    domain: text('generative AI', 'जनरेटिव AI', 'Generative AI'),
    intro: text('Understand generative models, retrieval, evaluation, and responsible system design without paid services or API keys.', 'Generative models, retrieval, evaluation और जिम्मेदार system design समझें—paid services या API keys के बिना।', 'Generative models, retrieval, evaluation aur responsible design seekho, paid services/API keys ke bina.'),
    prerequisites: [text('Basic Python and familiarity with machine-learning ideas.', 'बुनियादी Python और machine-learning अवधारणाओं की जानकारी।', 'Basic Python aur ML ideas ki familiarity.'), text('Comfort reading structured text and JSON.', 'Structured text और JSON पढ़ने की सहजता।', 'Structured text aur JSON padhne ki comfort.')],
    estimatedHours: 85,
    topics: [
      text('Tokens, language models, and limitations', 'Tokens, language models और सीमाएँ', 'Tokens, language models aur limitations'),
      text('Clear instructions and prompt evaluation', 'स्पष्ट instructions और prompt evaluation', 'Clear instructions aur prompt evaluation'),
      text('Document retrieval and grounding', 'Document retrieval और grounding', 'Document retrieval aur grounding'),
      text('Output evaluation and failure analysis', 'Output evaluation और failure analysis', 'Output evaluation aur failure analysis'),
      text('System safety and data boundaries', 'System safety और data boundaries', 'System safety aur data boundaries'),
      text('Reproducible quality and trade-offs', 'Reproducible quality और trade-offs', 'Reproducible quality aur trade-offs'),
    ],
    stack: text('Python, local documents, keyword retrieval; local open models optional.', 'Python, local documents, keyword retrieval; local open models वैकल्पिक।', 'Python, local docs, keyword retrieval; local open models optional.'),
    resources: [
      resource('genai-hf-video', text('Hugging Face on YouTube', 'YouTube पर Hugging Face', 'YouTube par Hugging Face'), 'youtube', 'https://www.youtube.com/@huggingface'),
      resource('genai-hf-docs', text('Hugging Face Transformers documentation', 'Hugging Face Transformers documentation', 'Hugging Face Transformers documentation'), 'documentation', 'https://huggingface.co/docs/transformers/index'),
      resource('genai-llm-course', text('Hugging Face LLM Course', 'Hugging Face LLM Course', 'Hugging Face LLM Course'), 'free-course', 'https://huggingface.co/learn/llm-course'),
    ],
  }),
  makePath({
    id: 'web-development',
    name: text('Web Development', 'वेब डेवलपमेंट', 'Web Development'),
    domain: text('web development', 'वेब डेवलपमेंट', 'Web Development'),
    intro: text('Progress from semantic pages to accessible, responsive, data-backed web applications and learn how to ship them reliably.', 'Semantic pages से accessible, responsive और data-backed web applications तक बढ़ें और उन्हें भरोसेमंद तरीके से ship करना सीखें।', 'Semantic pages se accessible, responsive, data-backed web apps tak jao aur reliably ship karna seekho.'),
    prerequisites: [text('A computer and a modern browser.', 'एक computer और modern browser।', 'Computer aur modern browser.'), text('No prior framework experience is needed.', 'पहले से framework अनुभव आवश्यक नहीं।', 'Framework ka prior experience zaroori nahi.')],
    estimatedHours: 140,
    topics: [
      text('Semantic HTML and responsive CSS', 'Semantic HTML और responsive CSS', 'Semantic HTML aur responsive CSS'),
      text('JavaScript and browser APIs', 'JavaScript और browser APIs', 'JavaScript aur browser APIs'),
      text('Components, state, and forms', 'Components, state और forms', 'Components, state aur forms'),
      text('HTTP, APIs, and error handling', 'HTTP, APIs और error handling', 'HTTP, APIs aur error handling'),
      text('Accessibility and performance', 'Accessibility और performance', 'Accessibility aur performance'),
      text('Testing, builds, and safe delivery', 'Testing, builds और safe delivery', 'Testing, builds aur safe delivery'),
    ],
    stack: text('HTML, CSS, JavaScript, React optional, browser developer tools.', 'HTML, CSS, JavaScript, React वैकल्पिक और browser developer tools।', 'HTML, CSS, JavaScript, optional React, browser devtools.'),
    resources: [
      resource('web-freecodecamp', text('freeCodeCamp.org on YouTube', 'YouTube पर freeCodeCamp.org', 'YouTube par freeCodeCamp.org'), 'youtube', 'https://www.youtube.com/@freecodecamp'),
      resource('web-mdn', text('MDN Learn Web Development', 'MDN Learn Web Development', 'MDN Learn Web Development'), 'documentation', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'),
      resource('web-webdev', text('web.dev Learn', 'web.dev Learn', 'web.dev Learn'), 'free-course', 'https://web.dev/learn/'),
    ],
  }),
  makePath({
    id: 'data-science',
    name: text('Data Science', 'डेटा साइंस', 'Data Science'),
    domain: text('data science', 'डेटा साइंस', 'Data Science'),
    intro: text('Learn to ask useful questions of data, clean and explore datasets, build honest analyses, and communicate uncertainty.', 'Data से उपयोगी प्रश्न पूछना, datasets साफ़ व explore करना, ईमानदार analysis बनाना और uncertainty बताना सीखें।', 'Data se useful questions poochna, datasets clean/explore karna aur uncertainty communicate karna seekho.'),
    prerequisites: [text('Basic arithmetic and curiosity about evidence.', 'बुनियादी गणित और evidence में रुचि।', 'Basic maths aur evidence mein interest.'), text('Programming experience is helpful but not required.', 'Programming अनुभव सहायक है, पर जरूरी नहीं।', 'Programming helpful hai, required nahi.')],
    estimatedHours: 120,
    topics: [
      text('Python and tabular data', 'Python और tabular data', 'Python aur tabular data'),
      text('Data cleaning and validation', 'Data cleaning और validation', 'Data cleaning aur validation'),
      text('Exploratory analysis and visualization', 'Exploratory analysis और visualization', 'Exploratory analysis aur visualization'),
      text('Statistics and uncertainty', 'Statistics और uncertainty', 'Statistics aur uncertainty'),
      text('Machine-learning baselines', 'Machine-learning baselines', 'Machine-learning baselines'),
      text('Reproducible reporting and ethics', 'Reproducible reporting और ethics', 'Reproducible reporting aur ethics'),
    ],
    stack: text('Python, pandas, Jupyter, matplotlib or seaborn.', 'Python, pandas, Jupyter, matplotlib या seaborn।', 'Python, pandas, Jupyter, matplotlib ya seaborn.'),
    resources: [
      resource('ds-statquest', text('StatQuest on YouTube', 'YouTube पर StatQuest', 'YouTube par StatQuest'), 'youtube', 'https://www.youtube.com/@StatQuest'),
      resource('ds-pandas', text('pandas Getting Started', 'pandas Getting Started', 'pandas Getting Started'), 'documentation', 'https://pandas.pydata.org/docs/getting_started/index.html'),
      resource('ds-kaggle', text('Kaggle Learn', 'Kaggle Learn', 'Kaggle Learn'), 'free-course', 'https://www.kaggle.com/learn'),
    ],
  }),
  makePath({
    id: 'cloud-computing',
    name: text('Cloud Computing', 'क्लाउड कंप्यूटिंग', 'Cloud Computing'),
    domain: text('cloud computing', 'क्लाउड कंप्यूटिंग', 'Cloud Computing'),
    intro: text('Understand cloud concepts and design deployable, observable, secure systems with local, cost-aware learning exercises.', 'Cloud concepts और deployable, observable, secure systems समझें; अभ्यास local और cost-aware रखें।', 'Cloud concepts aur deployable, observable, secure systems seekho; practice local aur cost-aware rakho.'),
    prerequisites: [text('Basic command-line and networking familiarity.', 'Command line और networking की बुनियादी जानकारी।', 'Command line aur networking ki basic familiarity.'), text('No cloud account is required for these exercises.', 'इन अभ्यासों के लिए cloud account आवश्यक नहीं।', 'Exercises ke liye cloud account required nahi.')],
    estimatedHours: 100,
    topics: [
      text('Cloud service models and shared responsibility', 'Cloud service models और shared responsibility', 'Cloud service models aur shared responsibility'),
      text('Linux, networking, and containers', 'Linux, networking और containers', 'Linux, networking aur containers'),
      text('Identity, permissions, and storage', 'Identity, permissions और storage', 'Identity, permissions aur storage'),
      text('Repeatable deployment and configuration', 'Repeatable deployment और configuration', 'Repeatable deployment aur configuration'),
      text('Reliability and observability', 'Reliability और observability', 'Reliability aur observability'),
      text('Cost awareness and security review', 'Cost awareness और security review', 'Cost awareness aur security review'),
    ],
    stack: text('Docker, local containers, architecture diagrams; cloud account optional.', 'Docker, local containers, architecture diagrams; cloud account वैकल्पिक।', 'Docker, local containers, architecture diagrams; cloud account optional.'),
    resources: [
      resource('cloud-aws-video', text('AWS Developers on YouTube', 'YouTube पर AWS Developers', 'YouTube par AWS Developers'), 'youtube', 'https://www.youtube.com/@awsdevelopers'),
      resource('cloud-google', text('Google Cloud Documentation', 'Google Cloud Documentation', 'Google Cloud Documentation'), 'documentation', 'https://cloud.google.com/docs'),
      resource('cloud-aws-training', text('AWS Training digital courses', 'AWS Training digital courses', 'AWS Training digital courses'), 'free-course', 'https://aws.amazon.com/training/digital/'),
    ],
  }),
  makePath({
    id: 'cybersecurity',
    name: text('Cybersecurity', 'साइबर सुरक्षा', 'Cybersecurity'),
    domain: text('defensive cybersecurity', 'defensive cybersecurity', 'defensive cybersecurity'),
    intro: text('Build defensive security foundations, reduce exposure, test only with authorization, and communicate risk responsibly.', 'Defensive security की बुनियाद बनाएँ, exposure घटाएँ, केवल authorization के साथ test करें और risks जिम्मेदारी से बताएँ।', 'Defensive security seekho, exposure kam karo, authorized testing karo aur risk responsibly communicate karo.'),
    prerequisites: [text('Basic computer and networking knowledge.', 'Computer और networking की बुनियादी जानकारी।', 'Computer aur networking ki basic knowledge.'), text('Practice only in systems or labs you own or are authorized to test.', 'केवल अपने या स्पष्ट रूप से authorized systems/labs पर अभ्यास करें।', 'Sirf apne ya explicitly authorized systems/labs par practice karo.')],
    estimatedHours: 115,
    topics: [
      text('Security principles and threat modeling', 'Security principles और threat modeling', 'Security principles aur threat modeling'),
      text('Networking and operating-system basics', 'Networking और operating-system basics', 'Networking aur operating-system basics'),
      text('Web security and secure design', 'Web security और secure design', 'Web security aur secure design'),
      text('Secure development and dependency hygiene', 'Secure development और dependency hygiene', 'Secure development aur dependency hygiene'),
      text('Detection and incident response', 'Detection और incident response', 'Detection aur incident response'),
      text('Risk, privacy, and responsible disclosure', 'Risk, privacy और responsible disclosure', 'Risk, privacy aur responsible disclosure'),
    ],
    stack: text('Local training labs, Python, unit tests, security checklists.', 'Local training labs, Python, unit tests और security checklists।', 'Local training labs, Python, unit tests, security checklists.'),
    resources: [
      resource('cyber-liveoverflow', text('LiveOverflow on YouTube', 'YouTube पर LiveOverflow', 'YouTube par LiveOverflow'), 'youtube', 'https://www.youtube.com/@LiveOverflow'),
      resource('cyber-owasp', text('OWASP Top 10', 'OWASP Top 10', 'OWASP Top 10'), 'documentation', 'https://owasp.org/www-project-top-ten/'),
      resource('cyber-portswigger', text('PortSwigger Web Security Academy (free)', 'PortSwigger Web Security Academy (निःशुल्क)', 'PortSwigger Web Security Academy (free)'), 'free-course', 'https://portswigger.net/web-security'),
    ],
  }),
  makePath({
    id: 'app-development',
    name: text('App Development', 'ऐप डेवलपमेंट', 'App Development'),
    domain: text('mobile app development', 'मोबाइल ऐप डेवलपमेंट', 'mobile app development'),
    intro: text('Learn mobile interfaces, app state, local persistence, API integration, testing, and responsible release practices.', 'Mobile interfaces, app state, local persistence, API integration, testing और जिम्मेदार release practices सीखें।', 'Mobile UI, app state, local persistence, API integration, testing aur responsible releases seekho.'),
    prerequisites: [text('Basic programming concepts are useful.', 'Programming की बुनियादी अवधारणाएँ उपयोगी हैं।', 'Basic programming concepts helpful hain.'), text('An Android device or emulator helps with practice.', 'अभ्यास के लिए Android device या emulator उपयोगी है।', 'Practice ke liye Android device ya emulator useful hai.')],
    estimatedHours: 130,
    topics: [
      text('Mobile platform structure and lifecycle', 'Mobile platform structure और lifecycle', 'Mobile platform structure aur lifecycle'),
      text('Responsive interface and accessibility', 'Responsive interface और accessibility', 'Responsive interface aur accessibility'),
      text('App state and local persistence', 'App state और local persistence', 'App state aur local persistence'),
      text('Networking and app architecture', 'Networking और app architecture', 'Networking aur app architecture'),
      text('Testing and quality practices', 'Testing और quality practices', 'Testing aur quality practices'),
      text('Permissions, privacy, and release', 'Permissions, privacy और release', 'Permissions, privacy aur release'),
    ],
    stack: text('Kotlin with Android Studio or Flutter with Dart; choose one track.', 'Android Studio के साथ Kotlin या Dart के साथ Flutter; एक track चुनें।', 'Kotlin/Android Studio ya Flutter/Dart mein se ek track choose karo.'),
    resources: [
      resource('app-android-video', text('Android Developers on YouTube', 'YouTube पर Android Developers', 'YouTube par Android Developers'), 'youtube', 'https://www.youtube.com/@AndroidDevelopers'),
      resource('app-android-courses', text('Android Developers Training', 'Android Developers Training', 'Android Developers Training'), 'documentation', 'https://developer.android.com/courses'),
      resource('app-flutter', text('Flutter documentation: Get started', 'Flutter documentation: Get started', 'Flutter documentation: Get started'), 'free-course', 'https://docs.flutter.dev/get-started'),
    ],
  }),
]

export const LEARNING_PATHS_BY_ID = Object.fromEntries(LEARNING_PATHS.map((path) => [path.id, path]))

export function getLearningText(value, language = 'en') {
  if (typeof value === 'string') return value
  if (!value || typeof value !== 'object') return ''
  return value[language] || value.en || value.hinglish || ''
}
