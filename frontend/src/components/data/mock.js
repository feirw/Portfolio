// Portfolio data aligned with CV (Eleni Zafeiri)
export const portfolioData = {
  personal: {
    name: "Eleni Zafeiri",
    tagline:
      "Computer Science, University of Athens · Founder & Product Manager, TechNotesGR · Open to remote",
    bio: "I am a Computer Science student at the National and Kapodistrian University of Athens, with a GPA of 8.2/10. I am Founder & Product Manager of TechNotesGR, an EdTech platform for Panhellenic Computer Science exam preparation, and I was Product Owner of Honglong, an online Chinese-learning platform. Educational content on TikTok and Instagram has passed 500K views. I am based in Athens and open to remote work.",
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
      title: "Product",
      items: ["Roadmapping", "Backlog Prioritization", "Requirements Gathering", "User Stories", "Sprint Planning", "Agile/Scrum"],
    },
    {
      title: "Languages",
      items: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++", "SQL"],
    },
    {
      title: "Frontend & Tools",
      items: ["React.js", "Tailwind CSS", "Responsive Design", "Git", "GitHub", "VS Code", "Jira", "CI/CD Workflows"],
    },
    {
      title: "AI Tools",
      items: ["Claude Code", "Prompt Engineering", "AI-Assisted Development", "LLM-Based Workflows"],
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
        "EdTech platform for Panhellenic Computer Science exam preparation.",
      achievements: [
        "Built and launched an EdTech platform for Panhellenic Computer Science exam preparation, featuring interactive quizzes, spaced-repetition flashcards, algorithm and data-structure visualizations, and curriculum progress tracking.",
        "Owned the product end to end: defined the roadmap, prioritized features around student needs, and shipped releases.",
        "Generated 500K+ views on TikTok and Instagram and 10,000 annual visits through educational content, giving students across Greece free access to Computer Science learning resources.",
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
        "Online Chinese-learning platform.",
      achievements: [
        "Owned vision, roadmap, and backlog of an online Chinese-learning platform, prioritizing student and instructor needs.",
        "Turned learner feedback into user stories and acceptance criteria, coordinating developers and designers through sprints.",
        "Partnered with 3 instructors to align course content and platform features with students’ learning goals.",
      ],
    },
    {
      id: 3,
      company: "Threenitas",
      position: "Business Analyst Intern",
      duration: "Sep 2025 – Oct 2025",
      location: "Hybrid",
      description:
        "Business analysis internship.",
      achievements: [
        "Gathered business requirements from stakeholders and translated them into functional specifications and user stories.",
        "Analyzed workflows and data to identify process improvements, presenting recommendations to the team.",
        "Collaborated with developers and stakeholders to refine the backlog and keep requirements aligned with business goals.",
      ],
    },
  ],

  education: {
    degree: "B.Sc. in Computer Science",
    university: "National and Kapodistrian University of Athens",
    location: "Athens, Greece",
    gpa: "8.2/10",
    highlights: [
      "Admitted with 19,000/20,000 Panhellenic points; scholarships and Eurobank academic excellence award.",
    ],
    relevant_courses1: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Business Management",
      "UI/UX Design",
      "Product Management",
    ],
  },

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
        "Developed and pitched a tourism-focused business concept, presenting market analysis and a go-to-market strategy to a panel of judges. Prize: full scholarship for a master’s degree at the University of Southampton.",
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
        "Represent Athens in Hackathon Hub EU’s network of 110+ city ambassadors, connecting builders with global events.",
      linkUrl: "https://hackathonhub.eu/",
      linkLabel: "View website",
    },
    {
      id: 5,
      role: "Technology Mentor",
      organization: "OpenConf",
      duration: "Oct 2026 – Nov 2026",
      description:
        "Mentored 20+ children building games with Lovable at the Open4Kids Hackathon, introducing AI-assisted development.",
      linkUrl: "https://open-conf.gr/",
      linkLabel: "View website",
    },
    {
      id: 1,
      role: "Hackathon Coordinator",
      organization: "DiT Coding Club",
      duration: "Dec 2024 – Mar 2026",
      location: "Athens, Greece",
      description:
        "Organized hackathons (Texas A&M University, EKPATHON, Open Innovation), coordinating logistics and judges.",
      linkUrl: "https://codingclub.di.uoa.gr/",
      linkLabel: "View website",
    },
    {
      id: 3,
      role: "Technology Mentor",
      organization: "Sistech Global",
      duration: "Sep 2025 – Dec 2025",
      description:
        "Mentored refugee women transitioning into tech, teaching foundational programming and job-readiness skills.",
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
