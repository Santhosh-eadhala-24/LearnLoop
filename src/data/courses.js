const quizzes = {
  Web: [
    { type: "single", q: "Which hook stores state?", options: ["useRef", "useState", "useMemo"], answer: [1] },
    { type: "multi", q: "Pick the hooks", options: ["useEffect", "useDOM", "useMemo"], answer: [0, 2] },
    { type: "order", q: "Order the steps", options: ["Plan", "Build", "Test"] },
  ],
  Data: [
    { type: "single", q: "Which clause filters rows?", options: ["GROUP BY", "WHERE", "LIMIT"], answer: [1] },
    { type: "multi", q: "Pick the aggregates", options: ["SUM", "JOIN", "AVG"], answer: [0, 2] },
    { type: "order", q: "Order the clauses", options: ["SELECT", "FROM", "WHERE"] },
  ],
  Design: [
    { type: "single", q: "What does a design token store?", options: ["A password", "A style value", "A route"], answer: [1] },
    { type: "multi", q: "Pick the layout systems", options: ["Grid", "Flexbox", "Canvas"], answer: [0, 1] },
    { type: "order", q: "Order the process", options: ["Research", "Sketch", "Prototype"] },
  ],
  AI: [
    { type: "single", q: "What does RAG stand for?", options: ["Random Access Graph", "Retrieval-Augmented Generation", "Recursive AI Gateway"], answer: [1] },
    { type: "multi", q: "Pick valid LLM techniques", options: ["Few-shot prompting", "CSS Flexbox", "Fine-tuning"], answer: [0, 2] },
    { type: "order", q: "Order a basic RAG pipeline", options: ["Embed query", "Retrieve chunks", "Generate answer"] },
  ],
  ML: [
    { type: "single", q: "What happens when a model memorizes training data?", options: ["Underfitting", "Overfitting", "Normalization"], answer: [1] },
    { type: "multi", q: "Pick supervised learning tasks", options: ["Classification", "Clustering", "Regression"], answer: [0, 2] },
    { type: "order", q: "Order the ML workflow", options: ["Clean data", "Train model", "Evaluate metrics"] },
  ],
  DevOps: [
    { type: "single", q: "Which file defines a Docker image?", options: ["package.json", "Dockerfile", "tsconfig.json"], answer: [1] },
    { type: "multi", q: "Pick CI/CD pipeline stages", options: ["Build", "Deploy", "Wireframe"], answer: [0, 1] },
    { type: "order", q: "Order the Git workflow", options: ["Stage changes", "Commit locally", "Push to remote"] },
  ],
};

const people = [
  { name: "Asha Rao", role: "Frontend Lead", bio: "10 years building UIs." },
  { name: "Marco Silva", role: "Design Engineer", bio: "Design systems specialist." },
  { name: "Priya Nair", role: "Data Analyst", bio: "Turns data into decisions." },
  { name: "Vikram Menon", role: "AI Engineer", bio: "Builds production LLM apps and RAG pipelines." },
  { name: "Elena Park", role: "ML Researcher", bio: "Specializes in deep learning and model evaluation." },
  { name: "David Kim", role: "DevOps Architect", bio: "Automates cloud infrastructure and CI/CD." },
];

const lessonTitles = ["Getting started", "Core concepts", "Putting it together"];

const make = (id, title, category, level, rating, p) => ({
  id, title, category, level, rating,
  instructor: people[p],
  lessons: lessonTitles.map((t, i) => ({
    id: `${id}-${i + 1}`,
    title: t,
    video: "/videos/sample.mp4",
    captions: "/captions/demo.vtt",
    transcript: [
      { t: 0, text: "Welcome to the lesson." },
      { t: 5, text: "Here is the key idea." },
      { t: 10, text: "Now try it yourself." },
    ],
  })),
  quiz: quizzes[category],
});

export const courses = [
  make(1, "React Fundamentals", "Web", "Beginner", 4.8, 0),
  make(2, "Advanced CSS Layouts", "Design", "Intermediate", 4.6, 1),
  make(3, "SQL for Analysts", "Data", "Beginner", 4.7, 2),
  make(4, "Node.js APIs", "Web", "Intermediate", 4.5, 0),
  make(5, "Data Viz with Charts", "Data", "Advanced", 4.9, 2),
  make(6, "UI Design Systems", "Design", "Advanced", 4.4, 1),
  make(7, "JavaScript Deep Dive", "Web", "Advanced", 4.9, 0),
  make(8, "TypeScript for React", "Web", "Intermediate", 4.8, 0),
  make(9, "Next.js App Router", "Web", "Advanced", 4.9, 0),
  make(10, "Python for Data Science", "Data", "Beginner", 4.8, 2),
  make(11, "LLM Apps & Prompting", "AI", "Beginner", 4.9, 3),
  make(12, "RAG & Vector Databases", "AI", "Intermediate", 4.8, 3),
  make(13, "Building AI Agents", "AI", "Advanced", 4.9, 3),
  make(14, "Machine Learning Foundations", "ML", "Beginner", 4.7, 4),
  make(15, "Deep Learning with PyTorch", "ML", "Intermediate", 4.8, 4),
  make(16, "MLOps & Model Deployment", "ML", "Advanced", 4.6, 4),
  make(17, "Git, Docker & CI/CD", "DevOps", "Beginner", 4.7, 5),
  make(18, "System Design Essentials", "DevOps", "Advanced", 4.8, 5),
];
courses[3].quiz = [ // Node.js APIs
  { type: "single", q: "Which method reads a request body in Express?", options: ["app.listen", "express.json()", "res.send"], answer: [1] },
  { type: "multi", q: "Pick the HTTP methods", options: ["GET", "FETCH", "POST"], answer: [0, 2] },
  { type: "order", q: "Order a request flow", options: ["Client request", "Middleware runs", "Response sent"] },
];