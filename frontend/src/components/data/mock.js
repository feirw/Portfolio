// Portfolio data aligned with CV (Eleni Zafeiri)
export const portfolioData = {
  personal: {
    name: "Eleni Zafeiri",
    tagline:
      "Computer Science, University of Athens · Founder & Product Manager, TechNotesGR · Open to remote",
    bio: "I am a Computer Science student at the National and Kapodistrian University of Athens, with a GPA of 8.2/10. I am Founder & Product Manager of TechNotesGR, an EdTech platform for Panhellenic Computer Science exam preparation, and I was Product Owner of Honglong, an online tutoring platform for Asian languages. Educational content on TikTok and Instagram has passed 500K views. I am based in Athens and open to remote work.",
    email: "elenzaff@icloud.com",
    phone: "+30 698 342 6662",
    location: "Athens, Greece · Open to remote",
    languages: [
      { name: "English", level: "C2 – ECPE, LRN" },
      { name: "French", level: "B2 – DELF" },
      { name: "Greek", level: "Native" },
    ],
    social_links: {
      github: "https://github.com/feirw",
      linkedin: "https://www.linkedin.com/in/elenizafeiri",
      instagram: "https://instagram.com/technotesgr",
    },
  },

  skills: [
    {
      title: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "Swift", "SQL", "HTML/CSS"],
    },
    {
      title: "Frontend",
      items: ["React.js", "Tailwind CSS", "Responsive Design", "Component-Based Architecture"],
    },
    {
      title: "Development tools",
      items: ["Git", "GitHub", "VS Code", "Jira", "Agile/Scrum", "CI/CD Workflows"],
    },
    {
      title: "AI tools",
      items: ["Claude Code", "Lovable", "OpenAI API", "Prompt Engineering", "AI-Assisted Development", "LLM-Based Workflows"],
    },
    {
      title: "Collaboration",
      items: ["Async Remote Work", "Written Communication", "Cross-Functional Teamwork", "Ownership"],
    },
  ],

  softskills: {
    corporate: [
      "Leadership",
      "Product Strategy",
      "Stakeholder Management",
      "Project Planning",
      "Mentoring",
      "Public Speaking",
    ],
  },

  projects: [],

  experience: [
    {
      id: 1,
      company: "TechNotesGR",
      position: "Founder & Product Manager",
      duration: "Jul 2024 – Present",
      location: "Remote",
      description:
        "EdTech platform that helps students prepare for the Panhellenic Computer Science exam.",
      achievements: [
        "Built and launched interactive quizzes, spaced-repetition flashcards, algorithm visualizations, an online GLOSSA interpreter, data structure visualizations, and curriculum progress tracking.",
        "Generated 500K+ views across TikTok and Instagram through educational content, helping students throughout Greece access free Computer Science learning resources.",
        "Traveled to San Francisco and Silicon Valley for professional development, visiting the headquarters of Google, Apple, and GitHub and discussing EdTech with industry experts.",
      ],
      website_url: "https://www.technotes.gr/",
    },
    {
      id: 2,
      company: "Honglong",
      position: "Product Owner",
      duration: "Sep 2025 – Jun 2026",
      location: "Remote",
      description:
        "Online tutoring platform for learning Asian languages.",
      achievements: [
        "Defined the product vision and roadmap and prioritized the backlog based on student and instructor needs.",
        "Translated learner feedback and business goals into user stories and acceptance criteria, coordinating developers, designers, and language instructors through sprint planning and reviews.",
        "Collaborated with instructors to align course content and platform features with students’ learning goals, improving the online learning experience.",
      ],
    },
  ],

  education: {
    degree: "B.Sc. in Computer Science",
    university: "National and Kapodistrian University of Athens",
    location: "Athens, Greece",
    gpa: "8.2/10",
    relevant_courses1: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Business Management",
      "UI/UX Design",
      "Product Management",
    ],
  },

  /* Certificates: reverse chronological (newest first) by issue month/year */
  certificates: [
    {
      id: 4,
      title: "GitHub Foundations",
      issuer: "Microsoft",
      date: "8/2026",
      description:
        "Version control with Git and collaboration on GitHub: repositories, branches, commits, and pull requests.",
      link: "https://learn.microsoft.com/en-us/training/paths/github-foundations/",
    },
    {
      id: 0,
      title: "Prompt Engineering",
      issuer: "Amazon Web Services (AWS)",
      date: "12/2025",
      description: "Effective prompting for generative AI workflows.",
      link: "https://www.aws.training/",
      certificatePdf: "/certificates/prompt.pdf",
    },
    {
      id: 2,
      title: "Data Storytelling",
      issuer: "Deloitte",
      date: "1/2025",
      description: "Data storytelling and communicating technical findings with clarity.",
      link: "https://www2.deloitte.com/",
      certificatePdf: "/certificates/deloite.pdf",
    },
  ],

  hackathons: [
    {
      id: 7,
      title: "OpenAI Community Hackathon",
      organizer: "OpenAI",
      period: "July 2026",
      description:
        "Built Reelio, an AI video editor that turns raw footage into ready-to-publish social content in minutes.",
      skills: ["Python", "FFmpeg", "OpenAI API"],
      highlight: "1st place",
    },
    {
      id: 6,
      title: "OpenHackathon",
      organizer: "OpenConf",
      period: "May 2026",
      description:
        "Built Epirus Shield, a real-time scam call detection system for the Bank of Epirus.",
      skills: ["TypeScript", "Swift", "JavaScript"],
      highlight: "1st place",
      linkUrl: "https://github.com/artemisln/epirus-shield",
      linkLabel: "View repository",
    },
    {
      id: 5,
      title: "Crazy Business Ideas Hackathon",
      organizer: "IST College",
      period: "March 2026",
      description:
        "Developed and pitched a tourism-focused business concept, presenting market analysis and a go-to-market strategy to a panel of judges.",
      highlight: "3rd place",
    },
    {
      id: 3,
      title: "2nd Blue & Circular Economy Hackathon",
      organizer: "Odyssea",
      period: "December 2024",
      description:
        "Built Hook & Grab, a marketplace enabling amateur fishers to buy and sell second-hand fishing equipment.",
      skills: ["JavaScript", "HTML", "CSS"],
      highlight: "1st place",
      linkUrl: "https://github.com/feirw/hook-and-grab",
      linkLabel: "View repository",
    },
  ],

  volunteer: [
    {
      id: 0,
      role: "Athens Ambassador",
      organization: "Hackathon Hub EU",
      duration: "Sep 2026 – Present",
      location: "Athens, Greece",
      description:
        "Represent Athens in Hackathon Hub EU’s network of 110+ city ambassadors, connecting local builders, organizers, and communities with international hackathon opportunities.",
      linkUrl: "https://hackathonhub.eu/",
      linkLabel: "View website",
    },
    {
      id: 6,
      role: "Hackathon & Event Planner",
      organization: "Vibe and Build",
      duration: "Jul 2026 – Present",
      location: "Greece",
      description:
        "Organize events and hackathons for the Lovable community in Greece.",
      linkUrl: "https://vibeandbuild.gr/",
      linkLabel: "View website",
    },
    {
      id: 5,
      role: "Technology Mentor",
      organization: "OpenConf",
      duration: "Oct 2026 – Nov 2026",
      description:
        "Mentored 20+ children in developing their own games using Lovable, introducing them to AI-assisted software development at the Open4Kids Hackathon.",
      linkUrl: "https://open-conf.gr/",
      linkLabel: "View website",
    },
    {
      id: 1,
      role: "Technical Project Manager",
      organization: "DiT Coding Club",
      duration: "Dec 2024 – Mar 2026",
      location: "Athens, Greece",
      description:
        "Organized hackathons, including Texas A&M University, EKPATHON, and Open Innovation events, coordinating logistics, mentors, and judging panels.",
      linkUrl: "https://codingclub.di.uoa.gr/",
      linkLabel: "View website",
    },
    {
      id: 3,
      role: "Tech Mentor",
      organization: "Sistech Global",
      duration: "Sep 2025 – Dec 2025",
      description:
        "Mentored refugee women transitioning into tech careers, teaching foundational programming concepts and providing guidance on job-readiness skills.",
      linkUrl: "https://sis.tech/greece/",
      linkLabel: "View website",
    },
    {
      id: 4,
      role: "Volunteer for Tech Events",
      organization: "WE LEAD",
      duration: "Mar 2025 – Aug 2025",
      description:
        "Coordinated logistics and workshops for 3+ tech events reaching 100+ participants.",
      linkUrl: "https://www.joinwelead.org/",
      linkLabel: "View website",
    },
  ],
};

export default portfolioData;
