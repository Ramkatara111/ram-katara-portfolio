/* Everything personal on the site lives here. Edit this file, nothing else. */
window.SITE = {
  first: "RAM", last: "KATARA", name: "Ram Katara", initials: "RK",
  email: "ramkatara1115off@gmail.com",
  github: "https://github.com/Ramkatara111", githubName: "Ramkatara111",
  linkedin: "https://www.linkedin.com/in/ram-katara1115",
  resume: "",              // paste a Google Drive link here and the resume button appears in the nav
  portrait: "assets/portrait.webp",

  roles: ["Full stack developer", "Web developer", "Backend developer", "Vice President, GDG MAIT"],
  tagline: ["Building full-stack web apps,", "secure REST APIs, and", "AI-powered tools that make", "everyday decisions simpler."],

  board: [["REACT", "React"], ["NODE.JS", "Node"], ["MONGODB", "Mongo"], ["FASTAPI", "FastAPI"], ["PYTHON", "Python"], ["GEMINI", "Gemini"], ["DOCKER", "Docker"]],
  stats: [["3", "Live projects"], ["400+", "Automated tests"], ["10+", "Hackathons"], ["6+", "Events organized"]],

  projects: [
    { slug: "doctime", image: "assets/doctime.webp", category: "Healthcare", title: "DocTime", subtitle: "Doctor Appointment Booking Platform",
      text: "DocTime is a full-stack appointment platform with separate patient, doctor and admin portals. Patients can discover doctors, book and track appointments, while doctors manage their own availability.",
      details: "JWT authentication with role-based access control, slot validation that prevents double bookings, and image uploads through Multer and Cloudinary.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary", "Multer"],
      code: "https://github.com/Ramkatara111/Doctime", live: "https://doc-time-rust.vercel.app/" },
    { slug: "finsage", image: "assets/finsage.webp", category: "AI finance", title: "FinSage", subtitle: "AI-Powered Personal Finance Manager",
      text: "FinSage helps people track monthly budgets and category-wise expenses through interactive dashboards. Google Gemini adds risk-categorized investment recommendations and a chat assistant.",
      details: "JWT in HTTP-only cookies, bcrypt password hashing, protected API routes and user-specific data models, with fallback handling that keeps the AI features reliable.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Recharts", "Gemini API", "JWT"],
      code: "https://github.com/Ramkatara111/Finsage", live: "https://fin-sage-rho.vercel.app/" },
    { slug: "sahayak", image: "assets/sahayak.webp", category: "Civic tech", title: "Sahayak", subtitle: "Government Scheme Eligibility Finder",
      text: "Sahayak checks eligibility for 100+ government schemes using fixed rules, then uses Gemini to explain how to apply. It asks 9 basic questions, then only the follow-ups that can change the result, instead of a fixed 23-question form.",
      details: "Available in 10 Indian languages, with automatic checks that translations never change a number or a link, and 400+ automated tests.",
      tech: ["Python", "FastAPI", "React", "Tailwind CSS", "Gemini API", "Pytest"],
      code: "https://github.com/Ramkatara111/Sahayak", live: "https://sahayak-zeso.onrender.com" }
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
