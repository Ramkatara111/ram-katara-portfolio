/* Everything personal on the site lives here. Edit this file, nothing else. */
window.SITE = {
  first: "RAM", last: "KATARA", name: "Ram Katara", logo: "ram",
  email: "ramkatara1115off@gmail.com",
  github: "https://github.com/Ramkatara111", githubName: "Ramkatara111",
  linkedin: "https://www.linkedin.com/in/ram-katara1115",
  resume: "",              // paste a Google Drive link here and the resume button appears in the nav
  hero: "figure",          // what sits between the names: "figure", "headphones" or "none"

  roles: ["Full stack developer", "Web developer", "Backend developer", "Vice President, GDG MAIT"],
  tagline: ["Building full-stack web apps,", "secure REST APIs, and", "AI-powered tools that make", "everyday decisions simpler."],

  stats: [["3", "Live projects"], ["400+", "Automated tests"], ["10+", "Hackathons"], ["6+", "Events organized"]],

  projects: [
    { slug: "delvio", image: "assets/delvio.webp", category: "Agentic AI", title: "Delvio", subtitle: "AI Research Agent",
      text: "An autonomous AI research agent that breaks topics into subquestions, searches the web, reads webpages and PDFs, evaluates source reliability, generates cited research reports and remembers findings using RAG.",
      details: "23/23 answerable test questions passed and 7/7 unanswerable questions correctly declined. First-query time reduced from 24s to 7s, backed by 800+ automated tests.",
      tech: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Gemini API", "Tavily", "ChromaDB", "ONNX Runtime"],
      code: "https://github.com/Ramkatara111/Delvio" },
    { slug: "doctime", image: "assets/doctime.webp", category: "Healthcare", title: "DocTime", subtitle: "Doctor Appointment Booking Platform",
      text: "A full-stack appointment booking platform with separate patient, doctor and admin dashboards, role-based access control, secure authentication and appointment management.",
      details: "JWT authentication with role-based access control, slot validation that prevents double bookings, and image uploads through Multer and Cloudinary.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary", "Multer"],
      code: "https://github.com/Ramkatara111/Doctime", live: "https://doc-time-rust.vercel.app/" },
    { slug: "sahayak", image: "assets/sahayak.webp", category: "Civic tech", title: "Sahayak", subtitle: "AI Government Scheme Assistant",
      text: "An intelligent government scheme eligibility platform covering 104 central and state schemes. Uses a deterministic rule engine, adaptive follow-up questions, semantic ranking and AI-powered explanations.",
      details: "Available in 10 Indian languages, with automatic checks that translations never change a number or a link, and 400+ automated tests.",
      tech: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Gemini API", "Pytest", "Vitest"],
      code: "https://github.com/Ramkatara111/Sahayak", live: "https://sahayak-zeso.onrender.com/" },
    { slug: "finsage", image: "assets/finsage.webp", category: "AI finance", title: "FinSage", subtitle: "AI Personal Finance Manager",
      text: "A personal finance management application for tracking income, expenses, budgets and financial performance, with AI-powered investment recommendations and financial chat.",
      details: "JWT in HTTP-only cookies, bcrypt password hashing, protected API routes and user-specific data models, with fallback handling that keeps the AI features reliable.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Recharts", "JWT"],
      code: "https://github.com/Ramkatara111/Finsage", live: "https://fin-sage-rho.vercel.app/" }
  ],

  // second group inside the Projects section
  analytics: [
    { slug: "youtube", image: "assets/youtube-analytics.webp", size: [1536, 864], category: "Power BI", title: "YouTube Performance Analyzer", subtitle: "Channel Performance Dashboard",
      text: "An interactive Power BI analytics project analyzing YouTube channel performance, subscriber growth, engagement, sentiment, upload frequency and content strategy.",
      details: "Three report pages: Channel Overview, Engagement & Behaviour, and Top Channel Deep Dive. One finding: the channel with the most uploads had the lowest engagement rate.",
      tech: ["Power BI", "DAX", "Power Query", "Python", "YouTube API", "Jupyter Notebook", "Data Modeling"],
      code: "https://github.com/Ramkatara111/youtube-performance-analyzer" },
    { slug: "insurance", image: "assets/insurance-claims.webp", size: [1536, 853], category: "Data pipeline", title: "Insurance Claims Analytics Pipeline", subtitle: "ETL, Star Schema and Fraud Risk Scoring",
      text: "An end-to-end analytics pipeline using Python ETL, PostgreSQL and a Kimball-style star schema, with SQL analysis, data quality auditing, fraud risk scoring and Power BI dashboards.",
      details: "Loads a public dataset of 1,000 auto insurance claims and runs 14 data quality checks after every load, keeping the audit history across runs.",
      tech: ["Python", "PostgreSQL 16", "SQL", "Power BI", "Docker", "Docker Compose", "ETL", "Star Schema"],
      code: "https://github.com/Ramkatara111/insurance-claims-analytics" }
  ],

  about: {
    name: "Ram Katara",
    role: "Full Stack Developer",
    location: "Delhi, India",
    education: "B.Tech in Electronics and Communication, MAIT",
    techStack: ["React", "Node.js", "Express", "MongoDB", "FastAPI", "TypeScript", "Python"],
    aiWork: ["Google Gemini API", "LLM Integration"],
    tools: ["Docker", "Git", "Pytest", "Vitest", "Render", "Vercel"],
    community: ["Vice President, GDG MAIT", "Department Co-Head, CDC MAIT"],
    contact: { email: "ramkatara1115off@gmail.com" }
  },

  experience: [
    { mark: "SSPL", date: "June 2025 – August 2025", role: "Web Developer Intern", org: "SSPL, DRDO",
      points: ["Worked with HR stakeholders to gather requirements and build a Recruitment Application Portal in React, Node.js, Express and MongoDB, digitizing candidate registration and management.",
        "Designed a 6-step application workflow capturing 25+ fields across personal, education, NET/GATE and work experience details, with photograph upload through Multer.",
        "Built RESTful APIs for structured data storage in MongoDB.",
        "Implemented a secure admin dashboard with bcrypt-hashed login and token-protected routes, using MongoDB aggregation to show applicant counts by position and qualification."] },
    { mark: "GDG", date: "Leadership", role: "Vice President", org: "Google Developer Groups, MAIT",
      points: ["Elected Vice President of the campus chapter.", "Organized 6+ technical events."] },
    { mark: "CDC", date: "Leadership", role: "Department Co-Head", org: "Career Development Cell, MAIT",
      points: ["Managed 1200+ student records in Excel.", "Coordinated placement workflows with 10+ recruiters."] }
  ],

  education: {
    mark: "MAIT", date: "Graduating June 2027", degree: "Bachelor of Technology", branch: ["Electronics &", "Communication Engineering"],
    school: "Maharaja Agrasen Institute of Technology",
    text: "Studying electronics and communication under G.G.S.I.P.U., Delhi, while working across the full stack: data structures and algorithms, databases, operating systems and computer networks, applied in three live projects.",
    focus: ["C/C++, JavaScript, TypeScript, Python, SQL", "React, Node.js, Express, FastAPI, Tailwind CSS", "MongoDB, MySQL, Google Gemini API", "REST APIs, JWT, role-based access control", "Docker, Git, Pytest, Vitest, Render, Vercel", "DSA, OOP, DBMS, OS, Computer Networks"],
    achievements: ["Top 50 teams, ET AI Hackathon 2026 by The Times of India", "48-hour national hackathon round, HackOn With Amazon 6.0", "10+ hackathons overall", "Certified in AI/ML, Samsung Innovation Campus", "Elected Vice President, GDG MAIT"]
  },

  contactLine: "Whether it's an internship, a collaboration, or just saying hello, I'd love to hear from you.",
  quote: ["Make it work, make it right, make it fast.", "Kent Beck"]
};
