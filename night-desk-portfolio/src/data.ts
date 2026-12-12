/** Portfolio content transcribed from the supplied resume and verified public links. */
export const profile = {
  name: "Kavya Pogaku",
  first: "Kavya",
  role: "B.Tech Computer Science & Engineering Student",
  phone: "+91 9177835535",
  stack: ["Python", "SQL", "HTML", "CSS", "JavaScript"],
  location: "Hyderabad, Telangana, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  intro: "Computer Science student with foundations in programming, data structures, algorithms, software development, and basic AI/ML. Enthusiastic about applying technical skills to real-world problems and learning new technologies.",
  links: {
    linkedin: "https://www.linkedin.com/in/kavya-pogaku-067070456",
    github: "https://github.com/kavyapogaku999-beep",
    email: "pogakukavya6@gmail.com",
    resume: "/Kavya-Resume.pdf",
  },
};

export const site = {
  url: "",
  title: "Kavya Pogaku · Computer Science Student",
  description: "Portfolio of Kavya Pogaku, Computer Science student at JNTUH University College of Engineering, Manthani.",
};
export const signature = { text: "Kavya" };
export const copy = {
  status: "B.Tech CSE Student",
  headline: "Building thoughtful solutions for students.",
  work: { heading: "Selected projects", intro: "Web and AI projects from coursework and collaboration." },
  projects: { heading: "Projects", moreTitle: "More on GitHub" },
  roadmapHeading: "Education journey.",
  skillsHeading: "Technical skills.",
  contactIntro: "Let’s connect about technology, AI, and student-focused projects.",
  deskNote: "Kavya Pogaku · B.Tech CSE",
  deskNoteSmall: "Hyderabad · Telangana",
  photoCaption: "Kavya Pogaku",
  year: "2026",
};
export const about = {
  paragraphs: [
    "Computer Science student with strong foundations in programming, data structures, algorithms, and software development. Skilled in Python, SQL, and basic AI/ML concepts through coursework and certifications. Enthusiastic about applying technical skills to real-world problems and learning new technologies in software and AI development.",
    "Pursuing a Bachelor of Technology in Computer Science and Engineering at JNTUH University College of Engineering, Manthani. Expected graduation: May 2028.",
  ],
  values: ["Problem-solving", "Teamwork", "Learning new technologies"],
  award: "",
};
export const screenCode = { shipped: [{ key: "degree", value: "B.Tech · CSE" }, { key: "focus", value: "Web · AI/ML" }, { key: "cgpa", value: "7.7 / 10" }] };
export const metrics: { value: string; label: string }[] = [];
export type CaseStudy = {
  id: string; tag: string; title: string; summary: string; problem: string;
  approach: string[]; result: { value: string; label: string }[]; stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};
export const caseStudies: CaseStudy[] = [];
export const experience = [{
  role: "Bachelor of Technology (B.Tech), Computer Science and Engineering",
  company: "JNTUH University College of Engineering, Manthani",
  period: "September 2024 – May 2028",
  place: "Manthani, Telangana",
  points: ["CGPA: 7.7/10", "Coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Introduction to Machine Learning, and Generative AI Concepts."],
}];
export const education = experience[0];
export const activities = [
  { title: "Artificial Intelligence (AI) Workshop", detail: "Participated in a workshop and gained exposure to artificial intelligence concepts and applications." },
  { title: "Smart India Hackathon (SIH)", detail: "Participated as a team member, gaining experience in teamwork, problem-solving, and innovation." },
  { title: "Robotics Workshop", detail: "Participated in a workshop and gained exposure to robotics concepts and practical applications." },
];
export type Project = { title: string; tag: string; description: string; stack: string[]; repo: string; live: string; image: string };
export const projects: Project[] = [
  {
    title: "College Grievance Management System",
    tag: "Web project",
    description: "Developed a web platform for students to submit college-related complaints and track grievance status. Included an admin dashboard to review, manage, and resolve submissions, with a focus on transparency, accessibility, and accountability.",
    stack: [], repo: "", live: "", image: "",
  },
  {
    title: "CampusConnect AI",
    tag: "AI project · Team project",
    description: "Developed an AI-powered platform to connect students with relevant college resources and information. Designed an interactive interface and integrated AI-based assistance for student queries; contributed as a team member to design and functionality.",
    stack: [], repo: "", live: "", image: "",
  },
  {
    title: "Event Registration Form",
    tag: "GitHub project",
    description: "Built a form with required name, email, phone, and ticket-type fields. The front-end demo displays an on-page confirmation and resets the form; it does not send data to a server.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/kavyapogaku999-beep/registration",
    live: "", image: "",
  },
];
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Kavya Pogaku", sub: "B.Tech CSE Student", color: "#1c2a5c" },
  about: { title: "About me", sub: "Profile & education", color: "#22396e" },
  work: { title: "Selected work", sub: "Student projects", color: "#8a6420" },
  projects: { title: "Projects", sub: "Web & AI", color: "#7a2a22" },
  journey: { title: "Education", sub: "B.Tech CSE", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "Technical toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Get in touch", color: "#8f5a1e" },
};
export const journey = [
  { year: "Sep 2024 – May 2028", title: "B.Tech Computer Science & Engineering", place: "JNTUH University College of Engineering, Manthani", text: "CGPA: 7.7/10. Relevant coursework includes data structures, algorithms, OOP, database systems, machine learning, and generative AI concepts.", tag: "Education" },
  { year: "Projects", title: "Student-focused solutions", place: "College Grievance Management System · CampusConnect AI", text: "Worked on a grievance platform with student tracking and an admin dashboard, and an AI-powered platform connecting students with college resources.", tag: "Project work" },
  { year: "Workshops", title: "Learning through participation", place: "AI Workshop · Smart India Hackathon · Robotics Workshop", text: "Explored AI and robotics concepts and participated as a team member in the Smart India Hackathon.", tag: "Activities" },
  { year: "GitHub", title: "Event Registration Form", place: "Public repository", text: "Built a front-end registration form with required attendee and ticket-type fields, local confirmation, and form reset.", tag: "Web project" },
];
export const moreRepos: { name: string; note: string }[] = [];
export const skills = [
  { group: "Programming & Core CS", items: ["Python", "C", "Java", "Data Structures", "OOP"] },
  { group: "AI / Data / Other", items: ["OpenAI", "Gemini", "Prompt Engineering", "TensorFlow"] },
  { group: "Web / App Development", items: ["HTML", "CSS", "JavaScript", "Flutter"] },
  { group: "Databases & Tools", items: ["MySQL", "PostgreSQL", "Git/GitHub"] },
];
