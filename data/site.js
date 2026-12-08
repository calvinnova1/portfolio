// ─────────────────────────────────────────────────────────────
//  Site copy and profile content.
//  Projects are managed from the /admin dashboard once Supabase is
//  connected. The `seedProjects` below are shown until then, and are
//  also what `supabase/seed.sql` loads into the database.
//  Copy rules: plain and factual. Only publish results that were measured.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Emmanuel Nwankwo",
  firstName: "Emmanuel",
  wordmark: "Emmanuel N.",
  legalName: "Nwankwo Emmanuel Friday",
  role: "Statistician & Machine Learning Engineer",
  description:
    "Emmanuel Nwankwo is a statistician and machine learning engineer in Enugu, Nigeria. He builds predictive models in Python and ships them as dashboards, APIs and data pipelines.",
  // TODO: set to the final domain for correct SEO and social previews.
  url: "https://portfolio-pied-iota-5g57b24msx.vercel.app",
  location: "Enugu, Nigeria",
  portrait: "/portrait.jpg",
  availability: "Open to ML, AI and data roles",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  hello: "Hello! I'm Emmanuel.",
  // Words wrapped in *asterisks* are set in the italic serif.
  headline: "I turn raw data into *models* people can actually *use.*",
  intro:
    "Statistician and machine learning engineer. I clean the data, test the assumptions, build the model, then ship it as a dashboard, an API or a pipeline someone can rely on.",
};

export const intro = {
  label: "The statistician's advantage",
  heading: "Rigour first, then *code.*",
  paragraphs: [
    "My training is in statistics at the University of Nigeria, Nsukka. That shapes how I work: before any model, I look hard at the data, the sampling and the question being asked.",
    "Then I build. I've trained recommendation and deep learning models, served them behind Flask APIs and dashboards, and built async data pipelines with Redis and Docker.",
  ],
};

export const services = [
  {
    title: "Statistical analysis",
    text: "Hypothesis testing, regression, correlation, time series and experimental design. Clear answers to business questions, with the uncertainty stated honestly.",
    tags: ["Hypothesis testing", "Regression", "Time series"],
  },
  {
    title: "Machine learning",
    text: "Predictive models from first baseline to tuned final model: recommendation systems, classification and deep learning sequence models, all evaluated on held-out data.",
    tags: ["scikit-learn", "TensorFlow / Keras", "Evaluation"],
  },
  {
    title: "Deployment & data pipelines",
    text: "Models wrapped in Flask APIs and dashboards. Async ingestion pipelines with rate-limit handling, retries and Docker so the work runs outside a notebook.",
    tags: ["Flask", "SQL", "Docker", "Redis"],
  },
];

export const process = [
  { title: "Frame", text: "Pin down the decision the model supports and how success will be measured." },
  { title: "Explore", text: "Clean, profile and visualise the data. Check assumptions before trusting them." },
  { title: "Model", text: "Start with a simple baseline, then earn every bit of extra complexity." },
  { title: "Ship", text: "Package it as an API, dashboard or pipeline, with tests and documentation." },
];

export const toolkit = [
  "Python",
  "pandas",
  "NumPy",
  "scikit-learn",
  "TensorFlow",
  "Keras",
  "SQL",
  "matplotlib",
  "Flask",
  "Docker",
  "Redis",
  "Git",
  "Excel",
];

export const faqs = [
  {
    q: "What do you do?",
    a: "I analyse data and build machine learning models in Python, then deploy them as tools: dashboards, REST APIs and data pipelines.",
  },
  {
    q: "What kind of roles are you looking for?",
    a: "Machine learning engineer, AI engineer, data scientist and data analyst roles, remote or on-site. I'm also open to freelance analysis and modelling work.",
  },
  {
    q: "What's your background?",
    a: "A B.Sc. in Statistics from the University of Nigeria, Nsukka (final defence completed, award pending), plus training in machine learning and data analytics.",
  },
  {
    q: "How do I get in touch?",
    a: "Email is fastest. You can also reach me on LinkedIn or see my code on GitHub. All links are at the bottom of this page.",
  },
];

export const about = {
  summary:
    "I'm a statistician and data analyst who builds machine learning systems. I'm skilled in statistical analysis, data cleaning, visualisation and predictive modelling with Python, SQL and Excel, and I care about the part most notebooks skip: getting a model into a form people can use.",
  // Facts, not metrics. Keep every item verifiable.
  highlights: [
    { value: "B.Sc.", label: "Statistics, University of Nigeria, Nsukka" },
    { value: "03", label: "End-to-end projects built and on GitHub" },
    { value: "03", label: "Certifications in ML, data analytics and Python" },
    { value: "Py", label: "Python is my daily language, with SQL beside it" },
  ],
  stack: [
    { group: "Languages & data", items: ["Python", "SQL", "pandas", "NumPy", "Excel"] },
    { group: "Machine learning", items: ["scikit-learn", "TensorFlow", "Keras", "Recommendation systems"] },
    { group: "Statistics", items: ["Hypothesis testing", "Regression", "Correlation", "Time series", "Experimental design"] },
    { group: "Engineering", items: ["Flask", "Async SQLAlchemy", "Redis", "Docker", "Git & GitHub"] },
  ],
  education: [
    {
      title: "B.Sc. Statistics",
      org: "University of Nigeria, Nsukka",
      note: "Final defence completed, award pending. Final-year project: a hybrid machine learning movie recommendation system.",
    },
  ],
  certifications: [
    { title: "Machine Learning & AI", org: "Prime Robotics and Artificial Intelligence" },
    { title: "Data Analytics", org: "Udemy" },
    { title: "Python", org: "Udemy" },
  ],
};

export const contact = {
  heading: "Let's build something *with your data.*",
  text: "Open to machine learning, AI engineering and data roles, and to freelance analysis work. Email is the fastest way to reach me.",
  email: "emmanuelcalvin266@gmail.com",
  github: "https://github.com/calvinnova1",
  linkedin: "https://www.linkedin.com/in/emmanuel-nwankwo-0b330329b",
  resume: "/Nwankwo_Emmanuel_Friday_CV.pdf",
};

export const STATUS_LABELS = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
};

/*
  PROJECT SHAPE (same fields as the `projects` table)
  status:    "planned" | "in-progress" | "completed"
  category:  short label used for filtering, e.g. "Machine Learning"
  thumbnail: image URL, or "" for a generated cover
  case_study: { problem, data, approach, evaluation, results, next }
    results: { columns: [...], rows: [[...]] } or null. Only measured numbers.
*/
export const seedProjects = [
  {
    slug: "hybrid-movie-recommender",
    title: "Hybrid Movie Recommendation System",
    description:
      "A hybrid recommender that blends collaborative and content-based filtering to suggest films. My final-year project at the University of Nigeria, Nsukka.",
    tech: ["Python", "pandas", "scikit-learn", "Recommendation systems"],
    category: "Machine Learning",
    status: "completed",
    year: "2026",
    thumbnail: "",
    github: "",
    demo: "",
    featured: true,
    position: 1,
    case_study: {
      problem:
        "Catalogues are too large to browse. The goal was a model that ranks films a viewer is likely to enjoy, and keeps working for users and titles with few ratings.",
      data: "",
      approach:
        "A hybrid design: collaborative filtering learns from rating behaviour, while content-based filtering uses film attributes to cover new or sparsely rated titles. The two signals are combined into a single ranking.",
      evaluation: "",
      results: null,
      next: "",
    },
  },
  {
    slug: "aapl-stock-forecasting",
    title: "AAPL Stock Price Prediction & Dashboard",
    description:
      "A sequential deep learning model trained on historical AAPL price and volume, served through a Flask API with an interactive Chart.js dashboard.",
    tech: ["Python", "TensorFlow", "Keras", "scikit-learn", "Flask", "Chart.js"],
    category: "Deep Learning",
    status: "completed",
    year: "2026",
    thumbnail: "",
    github: "", // TODO: repository URL
    demo: "",
    featured: true,
    position: 2,
    case_study: {
      problem:
        "Explore how well a sequence model can follow price trends from recent history, and make the predictions viewable without opening a notebook.",
      data: [
        "Historical AAPL daily price and volume data.",
        "Sliding-window sequences built from recent days as model input.",
        "Min-max scaling fitted on training data only, then saved for inference.",
      ],
      approach:
        "A sequential deep learning model in TensorFlow/Keras. The trained model and the preprocessing objects are saved together so inference uses exactly the same transformations as training.\n\nPredictions are served by a Flask API and drawn in an interactive Chart.js dashboard.",
      evaluation: "",
      results: null,
      next: "",
    },
  },
  {
    slug: "b2b-data-refinery",
    title: "B2B SaaS Data Refinery",
    description:
      "An asynchronous pipeline that ingests GitHub issues through the official API, with shared rate-limit tracking, retries and a live event stream.",
    tech: ["Python", "Async SQLAlchemy", "Redis", "Postgres", "Docker"],
    category: "Data Engineering",
    status: "in-progress",
    year: "2026",
    thumbnail: "",
    github: "", // TODO: repository URL
    demo: "",
    featured: true,
    position: 3,
    case_study: {
      problem:
        "Raw data from third-party APIs is rate-limited, slow and messy. This pipeline is the foundation for turning it into clean, queryable data for analysis and models.",
      data: "",
      approach:
        "Async ingestion from the GitHub API with rate-limit state shared in Redis and retry with exponential backoff. An API-key protected REST endpoint and a Server-Sent Events stream expose the data, covered by automated API tests.\n\nDocker Compose runs Postgres and Redis so the whole stack starts with one command.",
      evaluation: "",
      results: null,
      next: "",
    },
  },
  {
    slug: "ethereum-phishing-detection",
    title: "Ethereum Phishing Detection",
    description:
      "Detecting phishing accounts on Ethereum by modelling the transaction network as a graph and learning from its structure.",
    tech: ["Python", "NetworkX", "Graph Neural Networks"],
    category: "Machine Learning",
    status: "planned",
    year: "2026",
    thumbnail: "",
    github: "",
    demo: "",
    featured: false,
    position: 4,
    case_study: {
      problem: "",
      data: "",
      approach: "",
      evaluation: "",
      results: null,
      next: "",
    },
  },
];
