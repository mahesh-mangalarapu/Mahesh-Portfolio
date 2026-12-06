// =====================================================================
//  ALL YOUR CONTENT LIVES HERE.  Edit this file to update the website.
//  Lists that are empty ([]) are hidden automatically.
// =====================================================================

export const profile = {
  name: "Mahesh Mangalarapu",
  headline: "I build web apps and make sense of data.",
  intro:
    "Computer Engineering student at the University of Mumbai. I'm learning full-stack development and data analytics by building real projects.",
  availability: "Open to internships",
  location: "Mumbai, India",
  email: "maheshmangalarapu.05@gmail.com",
  github: "https://github.com/mahesh-mangalarapu",
  linkedin: "https://www.linkedin.com/in/mahesh-mangalarapu/",
  // Put a square photo in the /public folder (e.g. public/photo.jpg) and set: photo: "photo.jpg"
  photo: "Mahesh Photo.jpg",
  // Put your CV at public/resume.pdf — the Resume button appears automatically.
  resume: "resume.pdf",
  // Optional: free form endpoint from https://formspree.io, e.g. "https://formspree.io/f/abcdwxyz"
  formEndpoint: "",
};

export const about = [
  "I'm a Computer Engineering student at the University of Mumbai. I like turning an idea into something people can click on, and turning raw numbers into something people can understand.",
  "Right now I'm strengthening my frontend and backend skills, practising Java and data structures, and exploring SQL, Python analytics and AI applications.",
];

export const services = [
  { title: "Web applications", text: "Responsive interfaces in React, backed by Node.js or Flask and a database." },
  { title: "APIs and authentication", text: "REST APIs, login flows and data models with Express, Flask, MongoDB and MySQL." },
  { title: "Data analysis and dashboards", text: "Cleaning, querying and visualising data with SQL, Pandas and Power BI." },
  { title: "AI and NLP prototypes", text: "Applying machine learning and language models to practical problems." },
];

export const skillGroups = [
  { title: "Frontend", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Backend", skills: ["Node.js", "Express", "Python", "Flask"] },
  { title: "Databases", skills: ["MongoDB", "MySQL", "SQL"] },
  { title: "Data and AI", skills: ["Pandas", "NumPy", "Power BI", "NLP", "LLMs"] },
  { title: "Computer science", skills: ["Java", "Data structures", "OOP", "Problem solving"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Postman"] },
];

// category must be one of the filter names; filters are built automatically.
// status: "Completed" | "In progress" | "Planned" | "Academic project" ...
// Add github / demo links and an image (put the file in public/projects/) when ready.
export const projects = [
  {
    title: "Loan Application Risk Analysis",
    category: "AI and NLP",
    status: "Academic project",
    summary: "Combines text and financial information to estimate loan application risk, with a Flask web interface.",
    stack: ["Python", "Flask", "NLP", "Logistic Regression", "Naive Bayes"],
    github: "",
    demo: "",
    image: "",
  },
  {
    title: "GeneNutri AI",
    category: "AI and NLP",
    status: "Major project",
    summary: "Explores how genetic markers and personal inputs can support personalised nutrition recommendations.",
    stack: ["Python", "AI", "Genetic data", "Web"],
    github: "",
    demo: "",
    image: "",
  },
  {
    title: "Business Analytics Dashboard",
    category: "Analytics",
    status: "Planned",
    summary: "Clean and query a sales dataset, then present the findings in an interactive dashboard.",
    stack: ["SQL", "Python", "Pandas", "Power BI"],
    github: "",
    demo: "",
    image: "",
  },
  {
    title: "Full-Stack Task Manager",
    category: "Web development",
    status: "Planned",
    summary: "A task app with user accounts, a REST API and a database.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "",
    demo: "",
    image: "",
  },
];

export const focus = [
  { title: "Full-stack development", text: "React, Node.js, APIs and database fundamentals.", state: "Learning" },
  { title: "Java and data structures", text: "Programming fundamentals and regular problem solving.", state: "Practising" },
  { title: "Data analytics and AI", text: "SQL, Python analytics, dashboards and LLM applications.", state: "Exploring" },
];

export const education = [
  {
    school: "University of Mumbai",
    degree: "Bachelor of Engineering, Computer Engineering",
    note: "Programming, data structures, databases and software engineering.",
    // years: "2022 – 2026",
  },
];

// Add internships / work here later:
// { role: "Intern", org: "Company", period: "Jun 2026 – Aug 2026", points: ["What you built", "Result"] }
export const experience = [];

// { title: "Certificate name", issuer: "Coursera", year: "2026", link: "https://..." }
export const certificates = [];

// { title: "Hackathon finalist", detail: "Event name, 2026" }
export const achievements = [];
