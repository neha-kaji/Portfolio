// All site content lives here. Edit text, add projects or jobs without touching components.
export const EMAIL = "nehakaji1606@gmail.com";
export const MAILTO = `mailto:${EMAIL}?subject=Project%20enquiry`;

export const NAV = [
  ["about", "About"],
  ["approach", "Approach"],
  ["work", "Work"],
  ["experience", "Experience"],
  ["community", "Community"],
  ["freelance", "Freelance"],
  ["contact", "Contact"],
];

export const hero = {
  lede: "Software engineer. I build backend services, web apps and Android apps, and I ship them to production.",
  note: "Software engineer in Pune, open to work and freelance projects",
};

export const about = {
  paragraphs: [
    "I studied AI and machine learning at Sanjay Ghodawat University and spent a semester at INTI International University in Malaysia. Before that, a diploma in computer science.",
    "I like work where something real changes. At Magicroast Qoffee I built an ERP that cut payroll processing from days to under an hour, and I set up the CI/CD that shipped it.",
    "I work across the stack, from Node, React and Postgres to native Android in Kotlin and Java.",
  ],
  skills:
    "Node.js, PostgreSQL, REST APIs, React, GitHub Actions, Spring Boot, Firebase, Supabase, Java, Kotlin, Android",
};

export const approach = [
  ["Understand the problem", "I talk to the people who will use the software before I design anything, then turn vague requests into clear features."],
  ["Ship into production", "Role-based access, CI/CD and three zero-downtime releases at Magicroast, so people could rely on it from day one."],
  ["Own it after launch", "I troubleshoot production issues and ship small releases as feedback comes in. At Lumora I handled client support too."],
  ["Test where it runs", "At Qualitas I validated IoT devices in the field, not only on a desk."],
];

// icon: key into components/icons.jsx
export const projects = [
  { icon: "cup", title: "Magicroast Qoffee ERP", stack: "React, Node.js, PostgreSQL, REST",
    text: "A six-module ERP for a coffee company, running in production. Role-based access, inventory, payroll and the APIs that tie them together. Stock discrepancies dropped about 40%, payroll went from days to under an hour, and deploys got about 60% faster with GitHub Actions." },
  { icon: "phone", title: "PayFlow", stack: "Kotlin, Jetpack Compose, MVVM, Room, CameraX, ML Kit",
    text: "A UPI-style payment app. Scan a QR code, pay, and see your history, with sign-in and local storage behind it. Built on Clean Architecture so each layer can change without breaking the others." },
  { icon: "wallet", title: "PerFin", stack: "Android, Java, Firebase, MVVM",
    text: "A personal finance tracker for income, expenses, budgets and goals. Records sync across devices through Firestore." },
  { icon: "sprout", title: "KrishiSahayak", stack: "Android, Java, Firebase",
    text: "An app that puts government schemes and farming resources in one place for farmers, in several languages." },
  { icon: "browser", title: "Vrudhi Heavy Engineers", stack: "React.js",
    text: "A client website for an industrial engineering firm, built from reusable React components and tuned to feel quick on phones, tablets and desktops." },
];

export const jobs = [
  { title: "Software Developer Intern, Magicroast Qoffee", when: "Jan to Apr 2026, Pune",
    text: "Designed and shipped the ERP, wrote the role-based authorization, set up CI/CD, and supported three zero-downtime releases. Turned vague operations requests into features by sitting down with the people who used them." },
  { title: "Android Developer, Lumora", when: "Aug to Dec 2025, Kolhapur",
    text: "Native Android apps in Java with MVVM and Firebase: sign-in, live sync, offline-friendly data, Google Maps. I owned each app from requirements to client support." },
  { title: "IoT Intern, Qualitas Techno Solutions", when: "Jun to Aug 2022, Kolhapur",
    text: "Connected sensors and embedded hardware to cloud services, with data arriving in under two seconds." },
];

export const community = [
  ["GDG Campus Organizer", "2025 to 26. Picked from 10+ students. Ran 5+ workshops for 500+ developers."],
  ["Prabal hackathon", "Managed a national hackathon of 500+ participants and brought in ₹1 lakh in sponsorship with GDG Pune."],
  ["Microsoft Learn Student Ambassador", "2024 to 25. Taught 4+ workshops and mentored student developers."],
  ["Vibrant 2k23", "Co-managed a national tech event with 500+ teams and several sponsors."],
];

export const freelance =
  "I also freelance. I build Android apps, web apps and internal tools for small businesses and startups, from the first conversation to release and support afterwards.";

export const contact = {
  text: "I’m looking for software engineering roles across backend, full-stack and Android. The fastest way to reach me is email. I also take on freelance projects, so write to me about those too.",
  links: [
    [`mailto:${EMAIL}`, EMAIL],
    ["https://linkedin.com/in/neha-kaji", "linkedin.com/in/neha-kaji"],
    ["https://github.com/neha-kaji", "github.com/neha-kaji"],
  ],
};
