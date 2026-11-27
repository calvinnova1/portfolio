// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your portfolio.
//  Every piece of text, link and project on the site lives here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "NWANKWO, EMMANUEL FRIDAY", // TODO: replace with your name
  title: "Machine Learning Engineer | Statistician | AI & Data Science",
  description:
    "Portfolio of a Machine Learning Engineer and Statistician building machine learning solutions, data-driven applications, and predictive systems with Python.",
  // Set this to your deployed URL (e.g. https://yourname.dev) for correct SEO/social links.
  url: "https://example.com",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "Open to opportunities",
  headline: "Building intelligent systems that solve real-world problems.",
  subheadline: "Machine Learning Engineer | Statistician | AI & Data Science",
  intro:
    "I build machine learning solutions, data-driven applications, and predictive systems, turning raw data into tools people can actually use.",
  roles: ["Statistician", "ML Engineer", "Data Scientist", "AI Engineer"],
};

export const about = {
  heading: "Statistics meets machine learning.",
  paragraphs: [
    "I come from a background in Statistics and Machine Learning, and I work primarily in Python on data analysis, predictive modeling, and applied machine learning.",
    "I'm interested in using AI to solve real-world problems, and I focus on building practical machine learning solutions: starting from clean data and sound statistical thinking, and ending with something that works in a real product.",
    "I'm currently building out my project portfolio and looking for opportunities in Machine Learning Engineering, AI Engineering, and Data Science.",
  ],
  focus: [
    { title: "Statistical foundation", text: "Careful data analysis, modeling, and evaluation." },
    { title: "Applied ML", text: "Predictive models for recommendation, forecasting, and classification." },
    { title: "Shipping to users", text: "Wrapping models in APIs and applications." },
  ],
};

/*
  PROJECTS
  ─────────
  These are project slots. Update each one as you build it.

  status:   "planned" | "in-progress" | "completed"
  github:   your repository URL, or "" to show a disabled "GitHub Repository" button
  demo:     your live demo URL, or "" to show a disabled "Live Demo" button
  highlights (optional): add real, verified results here once you have them,
            e.g. ["RMSE of 0.87 on held-out test set"]. Leave empty until then.
*/
export const projects = [
  {
    title: "Movie Recommendation System",
    description:
      "Personalized movie recommendations using user ratings, viewing behavior, and sentiment-based textual feedback.",
    tech: ["Python", "Pandas", "Scikit-learn", "Machine Learning", "Recommendation Systems"],
    status: "planned",
    github: "",
    demo: "",
    highlights: [],
  },
  {
    title: "Sales Forecasting",
    description:
      "Forecasting future product sales and demand to help businesses make better inventory and operational decisions.",
    tech: ["Python", "Pandas", "Time Series Analysis", "Machine Learning", "Forecasting"],
    status: "planned",
    github: "",
    demo: "",
    highlights: [],
  },
  {
    title: "Fraud Detection",
    description:
      "Detecting suspicious transactions and identifying potentially fraudulent patterns using machine learning classification techniques.",
    tech: ["Python", "Scikit-learn", "Classification", "Data Analysis"],
    status: "planned",
    github: "",
    demo: "",
    highlights: [],
  },
  {
    title: "AI Application",
    description:
      "A practical AI-powered application that integrates a machine learning model into a user-facing product.",
    tech: ["Python", "Machine Learning", "API", "FastAPI / Flask"],
    status: "planned",
    github: "",
    demo: "",
    highlights: [],
  },
];

/*
  SKILLS
  ──────
  Add or remove items freely. To keep things honest, the skills section shows
  skills as plain tags with no proficiency bars or percentages.
  `icon` must be one of: "code", "database", "brain", "wrench", "server".
*/
export const skills = [
  { category: "Programming", icon: "code", items: ["Python"] },
  {
    category: "Data Science",
    icon: "database",
    items: ["Pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis"],
  },
  {
    category: "Machine Learning",
    icon: "brain",
    items: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Recommendation Systems",
      "Model Evaluation",
      "Feature Engineering",
    ],
  },
  { category: "Tools", icon: "wrench", items: ["Git", "GitHub", "Jupyter Notebook"] },
  {
    category: "Deployment & Backend",
    icon: "server",
    items: ["Flask", "FastAPI", "REST APIs"],
  },
];

/*
  CONTACT
  ───────
  Replace the placeholder values below. Anything still containing "your-" or
  "example.com" is treated as a placeholder and shown as a disabled link.
  Put your resume PDF in /public (e.g. public/resume.pdf) and keep resume: "/resume.pdf".
*/
export const contact = {
  heading: "Let's build something.",
  text: "I'm open to Machine Learning Engineer, AI Engineer, and Data Scientist opportunities. The best way to reach me is by email.",
  github: "https://github.com/calvinnova1",
  linkedin: "www.linkedin.com/in/emmanuel-nwankwo-0b330329b",
  email: "emmanuelcalvin266@gmail.com",
  resume: "/resume.pdf",
};
