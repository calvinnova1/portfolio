// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your portfolio.
//  Every piece of text, link and project on the site lives here.
//  Copy rules: plain and factual, no taglines, no unverified metrics.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Emmanuel Nwankwo",
  legalName: "Nwankwo, Emmanuel Friday",
  shortName: "Emmanuel",
  role: ["Machine Learning Engineer", "& Statistician"],
  description:
    "Portfolio of Emmanuel Nwankwo, a machine learning engineer and statistician who builds models in Python and ships them as tools people can use.",
  // TODO: set this to your deployed URL (e.g. https://emmanuelnwankwo.dev) for correct SEO/social links.
  url: "https://example.com",
  // TODO: city and country, e.g. "Lagos, Nigeria". Leave "" to hide the hero pill.
  location: "",
  // TODO: path to a high-res portrait in /public, e.g. "/portrait.jpg".
  // Leave "" to use the fallback hero (name marquee on a flat background).
  portrait: "",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export const about = {
  statement:
    "I'm a statistician and machine learning engineer. I build models in Python and ship them as tools people can use.",
  paragraphs: [
    "My background is in statistics. I work mostly in Python on data analysis, predictive modelling and applied machine learning, starting from clean data and careful evaluation.",
    "I'm building out a portfolio of end-to-end projects and looking for roles in machine learning engineering, AI engineering and data science.",
  ],
  // Leave a value as "" to hide that column.
  facts: [
    { label: "Based in", value: "" }, // TODO: same as site.location
    { label: "Currently", value: "Building portfolio projects" },
    { label: "Looking for", value: "ML / AI Engineer, Data Scientist roles" },
  ],
};

/*
  PROJECTS
  ─────────
  status:    "planned" | "in-progress" | "completed"
  slug:      URL for the case study page: /work/<slug>
  year:      e.g. "2026"
  thumbnail: 16:10 image in /public, e.g. "/work/movies.png", or "" for a placeholder
  github / demo: URL, or "" to show nothing
  caseStudy: each field is optional; empty fields are left out of the page.
    problem:    what is being predicted or classified, and for whom
    data:       source, size, features, cleaning steps (string or array of strings)
    approach:   models tried, why the final one was chosen
    evaluation: metric, validation method, result. Only measured results.
    results:    optional table: { columns: [...], rows: [[...], ...] }
    next:       what you would do next
*/
export const projects = [
  {
    slug: "movie-recommendation",
    title: "Movie Recommendation System",
    description:
      "Personalised movie recommendations from user ratings, viewing behaviour and sentiment in written reviews.",
    tech: ["Python", "Pandas", "Scikit-learn", "Recommendation Systems"],
    status: "planned",
    year: "2026",
    thumbnail: "",
    github: "",
    demo: "",
    caseStudy: {
      problem: "",
      data: "",
      approach: "",
      evaluation: "",
      results: null,
      next: "",
    },
  },
  {
    slug: "sales-forecasting",
    title: "Sales Forecasting",
    description:
      "Forecasting product sales and demand so a business can plan inventory and operations.",
    tech: ["Python", "Pandas", "Time Series", "Forecasting"],
    status: "planned",
    year: "2026",
    thumbnail: "",
    github: "",
    demo: "",
    caseStudy: {
      problem: "",
      data: "",
      approach: "",
      evaluation: "",
      results: null,
      next: "",
    },
  },
  {
    slug: "fraud-detection",
    title: "Fraud Detection",
    description:
      "Flagging suspicious transactions with classification models trained on heavily imbalanced data.",
    tech: ["Python", "Scikit-learn", "Classification", "Data Analysis"],
    status: "planned",
    year: "2026",
    thumbnail: "",
    github: "",
    demo: "",
    caseStudy: {
      problem: "",
      data: "",
      approach: "",
      evaluation: "",
      results: null,
      next: "",
    },
  },
  {
    slug: "ai-application",
    title: "AI Application",
    description:
      "A machine learning model served behind an API and wrapped in a small user-facing app.",
    tech: ["Python", "FastAPI", "Machine Learning", "REST API"],
    status: "planned",
    year: "2026",
    thumbnail: "",
    github: "",
    demo: "",
    caseStudy: {
      problem: "",
      data: "",
      approach: "",
      evaluation: "",
      results: null,
      next: "",
    },
  },
];

export const STATUS_LABELS = {
  completed: "Completed",
  "in-progress": "In progress",
  planned: "Planned",
};

export const skills = [
  { category: "Programming", items: ["Python"] },
  { category: "Data", items: ["Pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis"] },
  {
    category: "Machine Learning",
    items: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Recommendation Systems",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  { category: "Deployment", items: ["FastAPI", "Flask", "REST APIs"] },
  { category: "Tools", items: ["Git", "GitHub", "Jupyter Notebook"] },
];

/*
  CONTACT
  Anything still containing "your-" or "example.com" is treated as a placeholder
  and hidden or shown as disabled.
*/
export const contact = {
  heading: "Get in touch",
  text: "I'm open to machine learning engineer, AI engineer and data scientist roles. Email is the fastest way to reach me.",
  github: "https://github.com/calvinnova1",
  linkedin: "https://www.linkedin.com/in/emmanuel-nwankwo-0b330329b",
  email: "emmanuelcalvin266@gmail.com",
  resume: "/Nwankwo_Emmanuel_Friday_CV.pdf",
};
