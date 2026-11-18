// ============================================================
// portfolioData.js — Real portfolio content for Keerthana R
// This file controls all text and links on the website.
// ============================================================

export const personalInfo = {
  name: "Keerthana R",
  firstName: "Keerthana R",
  brandName: "Keerthana R",
  title: "Data Analyst",
  location: "Bengaluru, India",
  phone: "9363594489",
  emails: {
    primary: "Keerthanaravindran1106@gmail.com",
    secondary: "",
  },
  summary: "An MBA graduate who transform data into meaningful business insights and data -driven decisions.",
  resumeUrl: "/Resume.pdf",
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/keerthana1106-design",
  linkedin: "https://linkedin.com/in/keerthana1106",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Keerthana R",
  titleHighlight: "Data Analyst",
  subtitle: "Transforming complex datasets into actionable business intelligence, interactive dashboards, and strategic growth opportunities through data-driven problem solving.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:Keerthanaravindran1106@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Keerthana R</span>, an MBA graduate and Data Analyst based in Bengaluru, India. I specialize in turning raw business numbers into clear dashboards and actionable growth insights, sharpening my skills through the placement training program at TAP Academy. Passionate about continuous learning, I leverage Python, SQL, and Power BI to empower strategic decision-making.`,
  techStack: ["Python", "MySQL", "Power BI", "PostgreSQL", "Excel"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world products",
  description: "A structured approach to transforming business challenges into reliable data intelligence.",
  cards: [
    { number: "01", title: "Research", text: "Understand core business objectives, define key performance indicators (KPIs), and identify relevant data sources." },
    { number: "02", title: "Design", text: "Model relational database schemas and draft intuitive, user-centric dashboard wireframes." },
    { number: "03", title: "Develop", text: "Clean, transform, and analyze datasets using Python and SQL, building automated Power BI dashboards." },
    { number: "04", title: "Deploy", text: "Deliver interactive reports and executive presentations that drive informed, data-driven decisions." },
  ],
  endText: "Ready to deliver insights!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming & Analysis",
      skills: [{ name: "Python" }, { name: "Pandas" }, { name: "NumPy" }],
    },
    {
      title: "Databases",
      skills: [{ name: "MySQL" }, { name: "PostgreSQL" }],
    },
    {
      title: "Data Visualization & BI",
      skills: [{ name: "Power BI" }, { name: "Excel" }, { name: "Business Dashboards" }],
    },
    {
      title: "Tools & Platforms",
      skills: [{ name: "Jupyter Notebook" }, { name: "Git & GitHub" }, { name: "VS Code" }],
    },
  ],
};

export const leadershipList = [
  {
    title: "Debate Competition",
    description: "Demonstrated financial and psychological insights, enhancing persuasive communication and analytical presentation skills at VIMS.",
    role: "Winner",
    badge: "Winner",
  },
  {
    title: "Enthusiastic Performer Award",
    description: "Recognized for exceptional participation, proactive initiative, and cross-functional team collaboration across events at Gonzaga College.",
    role: "Award Recipient",
    badge: "Award",
  },
  {
    title: "Essay Writing Competition",
    description: "Secured second place showcasing structured writing, research clarity, and analytical documentation skills.",
    role: "2nd Prize",
    badge: "Achievement",
  },
];

export const internshipsList = [
  {
    organization: "TAP Academy",
    role: "Data Analyst Trainee",
    duration: "2025 - Present",
    skills: ["Data Analysis", "Dashboard Automation", "Business Intelligence", "Relational Modeling"],
    tech: ["Python", "MySQL", "Power BI", "PostgreSQL"],
  },
];

export const softSkillsList = [
  { name: "Analytical Thinking", icon: "📈", desc: "Dissecting complex datasets to uncover spending patterns, anomalies, and actionable trends." },
  { name: "Communication", icon: "💬", desc: "Translating technical findings into clear, executive-ready stories and business recommendations." },
  { name: "Adaptability", icon: "🔄", desc: "Quickly learning new analytical libraries, data tools, and adapting to dynamic project requirements." },
  { name: "Time Management", icon: "⏱️", desc: "Prioritizing high-impact analysis milestones to deliver comprehensive reports on schedule." },
];

export const projects = [
  {
    id: "project-one",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Customer Shopping Behavior Analysis",
    description: "Uncovers insights into spending patterns, customer segments, product preferences, and subscription behavior to guide strategic business decisions.",
    techTags: ["Python", "PostgreSQL", "Power BI"],
    links: { github: "https://github.com/keerthana1106-design/Customer_trend_data_analysis-SQL-Python-Power-BI", demo: "" },
    isFlagship: true,
  },
  {
    id: "project-two",
    number: "02",
    badge: null,
    title: "Atliq Hardware Sales Analysis",
    description: "An automated Power BI Dashboard connected to a MySQL database that distills complex sales metrics into clear, actionable charts—saving hours of reporting and revealing immediate growth opportunities.",
    techTags: ["Python", "MySQL", "Power BI"],
    links: { github: "https://github.com/keerthana1106-design/atliq-hardware-sales-analysis", demo: "" },
    isFlagship: false,
  },
];

// Used only by the optional Certificates component (bonus step)
export const certificates = {
  featured: [],
  viewAllUrl: "https://linkedin.com/in/keerthana1106",
};

export const education = {
  degree: "MBA",
  institution: "Vivekandha Institute of Information and Management Studies",
  cgpa: "2023 - 2025",
  graduation: "2025",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Data Analyst & MBA Graduate",
    "Python · SQL · Power BI · Business Intelligence",
    "Transforming Raw Data into Strategic Business Value",
  ],
  credential: "MBA",
  copyright: `© ${new Date().getFullYear()} Keerthana R | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
