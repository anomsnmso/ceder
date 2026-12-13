// ─────────────────────────────────────────────────────────────
// Single source of truth for the whole site.
// Every fact here comes from Amadi's CV (cv/Amadi-Chigaemezu-Cedar-CV.pdf).
// Edit this file, then run:  node _src/build.mjs
// ─────────────────────────────────────────────────────────────

export const site = {
  // Change this to your real domain once deployed (no trailing slash).
  url: "https://cedar-amadi.vercel.app",
  lang: "en",
  themeLight: "#FBE3EE",
  themeDark: "#1C0A14",
};

export const person = {
  brand: "Amadi Cedar",
  brandFirst: "Amadi",
  brandLast: "Cedar",
  fullName: "Amadi Chigaemezu Cedar",
  variants: ["Amadi Chigaemezu Cedar", "Amadi Cedar", "Cedar Amadi", "Chigaemezu Amadi", "Chigaemezu Cedar Amadi"],
  initials: ["A", "C"],
  roles: ["AI Research & Evaluation", "Data Analysis", "Health Research"],
  roleShort: "AI Research & Evaluation and Data Analyst",
  level: "Undergraduate, B.Sc. Physiology (expected 2028)",
  experience: "UNICEF Social Policy Trainee (3-month contract, 2026); freelance work since 2022",
  country: "Nigeria",
  countryCode: "NG",
  location: "Nigeria",
  openTo: "Part-time remote roles in AI training and evaluation, data annotation and research",
  languages: ["English"],
  email: "amadicedar87@gmail.com",
  phone: "+234 810 901 8110",
  phoneE164: "+2348109018110",
  linkedin: "https://www.linkedin.com/in/amadi-cedar-b04426295/",
  github: null,
  whatsapp: null,
  cv: "/cv/Amadi-Chigaemezu-Cedar-CV.pdf",
  cvLabel: "Amadi Chigaemezu Cedar, CV (PDF)",
  currently: "B.Sc. Physiology student, University of Calabar",
  summary:
    "Research-oriented Physiology undergraduate with practical experience in social policy research, data analysis, health content development and digital technology.",
  pitch: "Clear, checked findings from health and social data.",
};

export const hero = {
  sub: "I turn health and social data into clear, checked findings.",
  body:
    "I'm a Physiology undergraduate at the University of Calabar. In 2026 I completed a three-month Social Policy Trainee contract with UNICEF, analysing state-level demographic and health indicators in Excel and Power BI. I now want part-time remote work in AI training and evaluation, data annotation and research.",
  proof: [
    "UNICEF Social Policy Trainee, 2026",
    "Won a problem-solving competition, University of Calabar",
    "B.Sc. Physiology, University of Calabar",
  ],
  // Rendered as a "release notes" panel in the hero. Facts only, from the CV.
  log: [
    { tag: "2026.10", title: "Completed UNICEF Social Policy Trainee contract", note: "Aug – Oct 2026 · three months" },
    { tag: "2026", title: "Analysed state-level DHS indicators", note: "Excel · Power BI · UNICEF workshop" },
    { tag: "2026", title: "Won a problem-solving competition", note: "Student mental-health stigma proposal" },
    { tag: "2028", title: "B.Sc. Physiology, University of Calabar", note: "Expected graduation" },
  ],
};

export const intro = {
  statement:
    "I work where health, data and careful reading meet: compiling indicators, checking sources, finding what the numbers say and writing it down so a team can act on it.",
  capabilities: [
    {
      title: "Research & evaluation",
      text: "Scientific literature research, information verification and synthesis, and AI-assisted research workflows, with critical thinking applied to what comes back.",
    },
    {
      title: "Data analysis & visualisation",
      text: "Demographic and health indicators analysed in Microsoft Excel and Google Sheets, charted in Power BI, and shared as plain outputs a team can use.",
    },
    {
      title: "Health communication",
      text: "Educational material and written research on women's health, mental health and child health, plus survey design and data collection.",
    },
  ],
};

export const projects = [
  {
    slug: "state-dhs-indicator-analysis",
    name: "State-Level Demographic and Health Data Analysis",
    domain: "Data analysis",
    org: "UNICEF Social Policy Workshop",
    tagline: "Analysing state-level Demographic and Health Survey indicators for a UNICEF social policy workshop.",
    problem:
      "Social policy teams need state profile indicators compiled and kept current so trends in maternal and child health, immunisation and nutrition can be compared and discussed.",
    role: "Social Policy Trainee (team work)",
    period: "2026",
    tools: "Microsoft Excel, Power BI",
    status: "Completed",
    team: true,
    stack: ["Microsoft Excel", "Power BI", "DHS data", "Data visualisation"],
    visualWords: ["DHS", "Maternal health", "Child health", "Immunisation", "Nutrition"],
    caseStudy: {
      did: [
        "Analysed state-level Demographic and Health Survey (DHS) indicators using Microsoft Excel.",
        "Examined demographic, maternal health, child health, immunisation, nutrition and other development indicators.",
        "Created charts and visual representations in Power BI and shared the findings with team members.",
        "Supported data compilation of state profile indicators, used for the update and trend analysis of indicators across UNICEF sections.",
      ],
      wider:
        "The analysis was part of a UNICEF social policy workshop that worked with state-level DHS data, within a wider effort to keep state profile indicators up to date across UNICEF sections.",
      mine:
        "My part: compiling indicator data, analysing it in Excel, building the Power BI charts and sharing those outputs with the team. The workshop, the wider indicator update and any decisions made from it belong to the UNICEF team.",
      notes: [
        "Indicators covered: demographic, maternal health, child health, immunisation, nutrition and other development indicators.",
        "Analysis tool: Microsoft Excel. Visualisation tool: Power BI.",
        "Outputs were charts and visual summaries shared with team members, not a public publication.",
      ],
    },
  },
  {
    slug: "student-mental-health-research",
    name: "Student Mental Health Research & Problem-Solving Initiative",
    domain: "Health research",
    org: "University of Calabar",
    tagline: "A student survey on mental-health challenges and stigma that led to a competition-winning proposal.",
    problem:
      "Students facing mental-health challenges often avoid support because of stigma. Understanding what students actually experience is the first step to a solution that works for them.",
    role: "Researcher",
    period: "2026",
    tools: "Google Forms, Outlook",
    status: "Won a problem-solving competition",
    team: false,
    stack: ["Survey design", "Google Forms", "Outlook", "Research synthesis"],
    visualWords: ["Survey", "Stigma", "Students", "Proposal", "Won"],
    caseStudy: {
      did: [
        "Designed a student survey using Google Forms and distributed it through Outlook email.",
        "Investigated student mental-health challenges and the stigma surrounding mental-health support.",
        "Used the research findings to inform a proposed solution addressing mental-health stigma among students in Calabar.",
        "Entered the proposal in a problem-solving competition, which it won.",
      ],
      wider: null,
      mine: null,
      notes: [
        "Data collection: an online survey built in Google Forms, shared by Outlook email.",
        "Focus: mental-health challenges among students and the stigma around seeking support.",
        "Outcome: a proposed solution for students in Calabar that won a problem-solving competition.",
      ],
    },
  },
  {
    slug: "health-educational-content",
    name: "Health Research & Educational Content Development",
    domain: "Health communication",
    org: "Independent and collaborative contributions",
    tagline: "Health educational materials on women's health, mental health and child health.",
    problem:
      "Health information is only useful if people can read and trust it. Educational material needs accurate sources and plain writing.",
    role: "Writer and researcher",
    period: "Ongoing",
    tools: "Scientific literature research",
    status: "Independent and collaborative",
    team: false,
    stack: ["Medical writing", "Literature research", "Information synthesis", "Health communication"],
    visualWords: ["Women's health", "Mental health", "Child health"],
    caseStudy: null,
    bullets: [
      "Developed health-related educational materials.",
      "Contributed to research and writing on women's health, mental health and child health.",
      "Applied scientific literature research and information synthesis to health communication.",
    ],
  },
];

export const skills = [
  { group: "Data analysis", items: ["Microsoft Excel", "Power BI", "Google Sheets", "Google Forms", "Data visualisation", "Data interpretation"] },
  { group: "Research", items: ["Semantic Scholar", "Scientific literature research", "Information verification", "Information synthesis", "Survey design", "Data collection"] },
  { group: "AI & productivity", items: ["AI-assisted research", "AI-assisted productivity workflows", "Analytical reasoning", "Critical thinking"] },
  { group: "Office & collaboration", items: ["Microsoft Word", "PowerPoint", "Google Workspace", "SharePoint", "Notion", "Outlook"] },
  { group: "Design & content", items: ["Figma", "Canva", "CapCut"] },
  { group: "Communication", items: ["Written communication", "Health communication", "Problem-solving"] },
];

export const training = [
  "Basic Life Support (BLS)",
  "Excel Data Analysis",
  "Data Analysis and Data Management",
  "Social Policy Analysis",
  "Medical Writing and Research",
  "Virtual Assistance",
  "Social Media Management",
  "UI/UX Design",
  "Cybersecurity Awareness",
  "Leadership and Growth Skills",
];

export const experience = [
  {
    org: "UNICEF",
    title: "Social Policy Trainee",
    dates: "Aug 2026 – Oct 2026",
    location: "Nigeria · three-month contract",
    summary: "Research, data and reporting support for the social policy team.",
    bullets: [
      "Supported data compilation of state profile indicators, used for the update and trend analysis of indicators across UNICEF sections.",
      "Took part in a social policy workshop working with state-level Demographic and Health Survey (DHS) data.",
      "Analysed demographic and health indicators in Microsoft Excel, including maternal and child health, immunisation and nutrition.",
      "Built charts and data visualisations in Power BI and shared the outputs with team members.",
      "Contributed to research and writing on women's health, mental health and child health.",
      "Completed several evaluation, security and ethics courses on the UNICEF Agora learning platform.",
    ],
    chips: ["Excel", "Power BI", "DHS data", "Research writing"],
  },
  {
    org: "Freelance",
    title: "Social Media Manager",
    dates: "2024 – 2025",
    location: "Remote",
    summary: "Content research and digital communication.",
    bullets: [
      "Researched digital content trends and audience interests to inform content planning.",
      "Supported social media content development and digital communication.",
      "Used creative tools to develop and manage digital content.",
    ],
    chips: ["Canva", "CapCut", "Content research"],
  },
  {
    org: "Freelance",
    title: "UI/UX Designer",
    dates: "2023 – 2024",
    location: "Remote",
    summary: "Interface and experience design for digital product concepts.",
    bullets: [
      "Worked on freelance design assignments for fintech apps, product apps and a streaming-app concept.",
      "Applied design thinking and problem-solving to digital product concepts.",
      "Used Figma to develop and communicate interface design ideas.",
    ],
    chips: ["Figma", "Design thinking"],
  },
  {
    org: "Independent",
    title: "Dropshipping & Web Development Consultant",
    dates: "2022 – 2023",
    location: "Remote",
    summary: "E-commerce models and online business operations.",
    bullets: [
      "Explored e-commerce and dropshipping business models.",
      "Provided consultation on online business operations and web development.",
      "Built familiarity with digital business processes and online platforms.",
    ],
    chips: ["E-commerce", "Consulting"],
  },
];

export const principles = [
  { title: "Check the source first", text: "Before a figure goes into a chart or a sentence, I find where it came from and what it actually measures." },
  { title: "Know the indicator", text: "Maternal health, immunisation, nutrition: each indicator has a definition. I read it before I compare states or years." },
  { title: "Show it plainly", text: "A chart should answer one question. I keep visuals simple so the team reads the finding, not the formatting." },
  { title: "Ask the people involved", text: "When the question is about students, I ask students. A survey beats an assumption." },
  { title: "AI is a tool, not a source", text: "I use AI to speed up research and drafting, then verify what it gives me against real references." },
  { title: "Write for the reader", text: "Findings only matter if someone can act on them, so I write short, clear and in plain English." },
];

export const education = [
  { school: "University of Calabar, Nigeria", degree: "B.Sc. Physiology", dates: "Expected graduation: 2028" },
];
