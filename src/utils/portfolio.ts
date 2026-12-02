import {
  AboutSectionType,
  ContactSectionType,
  ExperienceSectionType,
  FooterSectionType,
  HeroSectionType,
  NavbarSectionType,
  NowSectionType,
  ExploreSectionType,
  PrinciplesSectionType,
  ProjectsSectionType,
  SkillsSectionType,
  SocialSectionType,
} from '../types/sections';
import { StringKeyValueType } from '../types';
import { resumeFileName } from './config';
import { getId } from './helper';

/*
 * =========================
 * AUTHOR INFO
 * =========================
 */

export const socialLinks: StringKeyValueType = {
  github: 'https://github.com/Yuanyuan-Wu1',
  linkedin: 'https://www.linkedin.com/in/yuanyuan-yoyo-wu/',
  calendly: 'https://calendly.com/yuanyuanwu2024/30min',
};

export const author = {
  name: 'Yuanyuan Wu',
  email: 'yuanyuanwu2024@gmail.com',
};

export const seoData = {
  title: 'Yuanyuan Wu | Full-Stack & AI Systems Engineer',
  description:
    'Full-stack engineer building AI-powered products with real-time pipelines, reliable state, and workflows people can trust. U.S. permanent resident, no sponsorship required.',
  author: author.name,
  image:
    '',
  url: '',
  keywords: [
    'Yuanyuan',
    'Yuanyuan Wu',
    '@Yuanyuan Wu',
    'Yuanyuan Wu',
    'Portfolio',
    'Yuanyuan Portfolio ',
    'Yuanyuan Wu Portfolio',
  ],
};

/*
 * =========================
 * SECTIONS
 * =========================
 */

// Navbar Section

export const navbarSection: NavbarSectionType = {
  navLinks: [
    { name: 'about', url: '/#about' },
    { name: 'skills', url: '/#skills' },
    { name: 'experience', url: '/#experience' },
    { name: 'projects', url: '/#projects' },
    { name: 'contact', url: '/#contact' },
  ],
  cta: {
    title: 'resume',
    url: `/${resumeFileName}`,
  },
};

// * Hero Section

export const heroSection: HeroSectionType = {
  subtitle: "Hello  👋, I'm ",
  title: 'Yuanyuan Wu.',
  tagline: 'Full-Stack × AI Systems',
  description:
    'I build full-stack products where AI has to work in production: real-time pipelines, reliable state, and workflows people can trust.',
  specialText:
    'M.S. in Computer Science, Northeastern University (Dec 2025) · Open to full-time Software Engineer roles (Full-Stack / Backend / AI Apps)',
  chips: [
    'React / Next.js',
    'Backend & AI Workflows',
    'U.S. Permanent Resident · No Sponsorship Required',
  ],
  ctas: [
    { title: 'see projects', url: '/#projects', sameTab: true },
    { title: 'resume', url: `/${resumeFileName}` },
    { title: 'email me', url: `mailto:${author.email}`, sameTab: true },
  ],

  cta: {
    title: 'see my resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};

// * Now Section

export const nowSection: NowSectionType = {
  title: 'now',
  updated: 'December 2026',
  items: [
    {
      label: 'Building',
      status: 'In progress',
      text: 'Habit-driven Math Kangaroo practice app: short daily sets for young learners, with progressive AI hints that nudge problem-solving without giving the answer away.',
    },
    {
      label: 'Evaluating',
      status: 'Part-time',
      text: 'AI data and model evaluation: reviewing LLM responses, reasoning quality and edge-case failure modes, then turning what I find into clearer prompts, guardrails and state design.',
    },
    {
      label: 'Exploring next',
      status: 'Curious',
      text: 'AI inference and infrastructure for real-time experiences, such as AI learning companions and conversational toys: latency, streaming and reliability.',
    },
  ],
};

// * Explore Section

export const exploreSection: ExploreSectionType = {
  title: 'explore by interest',
  items: [
    { label: "I'm judging the engineering", target: 'Featured projects', url: '/#projects' },
    { label: 'I want real product work', target: 'Experience', url: '/#experience' },
    { label: 'I need the resume fast', target: 'Resume PDF', url: `/${resumeFileName}`, external: true },
    { label: "Let's talk", target: 'Contact', url: '/#contact' },
  ],
};

// * Principles Section

export const principlesSection: PrinciplesSectionType = {
  title: 'how i think & build',
  items: [
    { heading: 'Find the friction', text: "Start from what breaks for a real user, not from a tech list." },
    { heading: 'Prototype the riskiest part first', text: 'A small end-to-end slice beats a perfect plan.' },
    { heading: 'Make state explicit', text: 'State machines, idempotency and reconnects over hope.' },
    { heading: 'Verify before calling it done', text: 'Tests, coverage gates and cross-device checks.' },
  ],
};

// * About Section

export const aboutSection: AboutSectionType = {
  title: 'about me',
  description:
    "I am a results-driven software engineer specializing in the intersection of *full-stack development* and *artificial intelligence*. My passion lies in *architecting robust, scalable systems* from the ground up and embedding *intelligent, data-driven features* at their core.\n\nWhether it's designing a *CI/CD orchestration engine on Kubernetes*, implementing *real-time AI-powered communication platforms*, or *optimizing database performance* for high-traffic applications, I thrive on solving complex engineering challenges. My goal is to leverage this *dual expertise in software architecture and AI* to build *next-generation intelligent applications* that are not only powerful but also intuitive and user-centric.",
  list: {
    title: 'My technical toolkit includes:',
    items: [
      {
        category: 'Languages',
        skills: ['Java', 'Python', 'JavaScript/TypeScript'],
      },
      {
        category: 'Frontend',
        skills: [
          'React',
          'Next.js',
          'Redux',
          'TailwindCSS',
          'HTML/CSS',
          'Figma',
        ],
      },
      {
        category: 'Backend',
        skills: ['Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'RESTful APIs'],
      },
      {
        category: 'AI/ML',
        skills: ['OpenAI API', 'LLM Integration', 'Whisper AI'],
      },
      {
        category: 'Databases & Data Streaming',
        skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'WebSockets'],
      },
      {
        category: 'DevOps & Cloud',
        skills: [
          'Docker',
          'Kubernetes',
          'CI/CD',
          'GitHub Actions',
          'AWS',
        ],
      },
    ],
  },
  img: '/yuanyuan-wu.jpg',
};

// * Skills Section

export const skillsSection: SkillsSectionType = {
  title: 'what i do',
  skills: [
    {
      id: getId(),
      title: 'AI-Powered Full-Stack Development',
      lottie: {
        light: '/lotties/Web Development.json',
        dark: '/lotties/Web Development.json',
      },
      points: [
        'End-to-end products with AI built in: React/Next.js front ends, Node.js/Express and Java/Spring Boot services, OpenAI and Whisper integrations.',
        'Real-time features such as WebSocket streaming, reconnects and message flows that stay consistent under retries.',
      ],
      softwareSkills: [
        { name: 'React', icon: 'logos:react' },
        { name: 'Node.js', icon: 'logos:nodejs-icon' },
        { name: 'Python', icon: 'logos:python' },
        { name: 'Java', icon: 'logos:java' },
        { name: 'Spring', icon: 'logos:spring-icon' },
        { name: 'OpenAI', icon: 'logos:openai-icon' },
        { name: 'MongoDB', icon: 'logos:mongodb-icon' },
      ],
    },
    {
      id: getId(),
      title: 'Cloud & DevOps Engineering',
      lottie: {
        light: '/lotties/cloudinfra.json',
        dark: '/lotties/cloudinfra.json',
      },
      points: [
        'CI/CD pipelines, Docker containers and Kubernetes (local minikube) deployments, with automated test and coverage gates.',
        'Cloud infrastructure on AWS and Render for services that need to ship and stay up.',
      ],
      softwareSkills: [
        { name: 'Docker', icon: 'logos:docker-icon' },
        { name: 'Kubernetes', icon: 'logos:kubernetes' },
        { name: 'Git', icon: 'logos:git-icon' },
        { name: 'GitHub Actions', icon: 'logos:github-actions' },
        { name: 'AWS', icon: 'logos:aws' },
        { name: 'Nginx', icon: 'logos:nginx' },
        { name: 'PostgreSQL', icon: 'logos:postgresql' },
      ],
    },
  ],
};

// * Experience Section

export const experienceSection: ExperienceSectionType = {
  title: "My experience",
  experiences: [
    {
      company: 'EZASPIE',
      tabLabel: 'EZASPIE · Engineer',
      companyUrl: 'https://web.archive.org/web/20250814071638/http://ezaspie.ai/',
      role: 'Software Engineer',
      started: 'Sep 2025',
      upto: 'Dec 2025',
      tasks: [
        'Contributed to an AI website generator using GPT-4o-mini, producing structured JSON with 8 page components.',
        'Built an SMS lead-intake assistant with Twilio and OpenAI, using a 6-step state machine stored in MongoDB.',
        'Implemented Stripe payments with webhook verification and idempotency checks to prevent duplicate charges.',
        'Built a leads export feature (CSV) and a start-a-chat modal aligned to Figma designs.',
      ],
    },
    {
      company: 'EZASPIE',
      tabLabel: 'EZASPIE · Intern',
      companyUrl: 'https://web.archive.org/web/20250814071638/http://ezaspie.ai/',
      role: 'Software Engineering Intern',
      started: 'June 2025',
      upto: 'Aug 2025',
      tasks: [
        'Contributed to the core AI communication engine by implementing backend features in Node.js/Express.js, integrating OpenAI GPT and Twilio APIs to enable intelligent, automated SMS support systems.',
        'Developed and implemented full-stack features for an AI-powered SaaS platform, translating Figma designs into responsive React/Next.js components and ensuring seamless integration with backend services.',
        'Improved API performance and reliability by diagnosing and resolving backend routing conflicts, and contributed to data model integrity by proposing and assisting with Mongoose schema optimizations.',
        'Actively participated in the end-to-end development lifecycle, from debugging and cross-browser testing to collaborating effectively in a fast-paced, async environment within a complex cloud stack (AWS, Docker).',
      ],
    },
  ],
};

// * Projects Section

export const projectsSection: ProjectsSectionType = {
  title: 'my projects',
  projects: [
    {
      id: getId(),
      name: 'EZaspie AI: Website Generator, SMS Leads & Payments',
      img: '/ezaspie.png',
      url: 'https://web.archive.org/web/20250814071638/http://ezaspie.ai/',
      repo: '',
      year: 2025,
      friction:
        'A small business needs a website, a way to capture leads by text, and payments that never charge a customer twice.',
      system:
        'Contributed to an AI website generator (GPT-4o-mini producing structured JSON for 8 page components), built an SMS lead-intake assistant with Twilio and OpenAI, and implemented Stripe payments with a CSV leads export.',
      mechanism:
        'The SMS conversation runs as a 6-step state machine stored in MongoDB, so each reply knows where the lead is. Stripe webhooks are verified and idempotent, so a retried event never creates a duplicate charge.',
      tags: ['AI', 'Node.js', 'React', 'MongoDB', 'OpenAI', 'Twilio', 'Stripe'],
    },
    {
      id: getId(),
      name: 'AI Meeting Transcription (Chrome Extension)',
      img: '/meeting-transcription.png',
      url: '',
      repo: 'https://github.com/Yuanyuan-Wu1/ai-power',
      year: 2025,
      friction:
        'Live captioning usually means sending meeting audio to a cloud service. I wanted transcript and summary with no cloud API involved: Whisper and the summarizing LLM both run on my own machine.',
      system:
        'MV3 extension streams tab audio over a WebSocket (heartbeat, exponential back-off reconnect) to a FastAPI backend: one ffmpeg process per client, faster-whisper on ~5 s windows, local LLM summary via LM Studio.',
      mechanism:
        'Windows are cut at the quietest pause, not at fixed 5 s. Switching to faster-whisper cut per-window latency 5,082 ms to 463 ms (~11x) and memory ~85% on an M1 Pro (synthetic 45 s clip).',
      note: 'Known limitation: a mid-recording reconnect needs a restart.',
      tags: ['AI', 'Python', 'FastAPI', 'faster-whisper', 'ffmpeg', 'WebSocket', 'Chrome MV3', 'Docker', 'LM Studio'],
    },
    {
      id: getId(),
      name: 'CI/CD Pipeline Visualizer (t5_grp)',
      img: '/cicd.png',
      url: 'https://pypi.org/project/t5_grp/',
      repo: 'https://github.com/CS6510-SEA-F24/t5-project.git',
      videoUrl: '',
      year: 2024,
      friction:
        'A pipeline YAML with stages, jobs, dependencies and artifacts is hard to reason about as text.',
      system:
        'pip install t5_grp gives a cicd CLI that validates a pipeline YAML and renders an interactive HTML diagram with dependency arrows, artifacts and light/dark themes.',
      mechanism:
        'YAML (PyYAML) to validated model to Jinja2 template to standalone HTML, so the output needs no server. Published to PyPI with Poetry, Nox, pytest and GitHub Actions.',
      tags: ['Python', 'Jinja2', 'PyYAML', 'Poetry', 'GitHub Actions', 'pytest', 'Nox', 'CI/CD'],
    },
    {
      id: getId(),
      name: 'CI/CD Orchestration Platform (t3-cicd, team project)',
      img: '/t3-cicd-architecture.png',
      url: '',
      repo: 'https://github.com/CS6510-SEA-F24/t3-cicd-cli',
      year: 2024,
      friction:
        'Teams need to validate and run pipelines the same way locally and against a remote server, without retyping flags.',
      system:
        'I built the Python/Click CLI: check configuration file, dry run (prints job execution order), local run option, persistent config, and a guard against running with uncommitted changes. Teammates built the Spring Boot + Kubernetes backend: an ingress routes CLI calls to a config-service (validates the config, clones the repo to a shared volume) and a pipeline-service (generates Argo YAML, runs each job as a pod, tracks status in PostgreSQL).',
      mechanism:
        'GitLab-CI-style YAML for stages, jobs and dependencies; 80% coverage gate, Nox, Black/flake8, and a PR-size check plus auto reviewer assignment in GitHub Actions.',
      tags: ['Python', 'Click', 'pytest', 'Nox', 'GitHub Actions', 'Spring Boot', 'Kubernetes', 'CI/CD'],
    },
    {
      id: getId(),
      name: "My Travel Map",
      url: "",
      repo: "",
      img: "/project-map.jpg",
      year: 2023,
      friction:
        'Travel notes live in scattered apps, and none of them are tied to where you actually were.',
      system:
        'A map-based web app: React + Redux front end on an interactive Leaflet/OpenStreetMap map with place search and a locate-me control, plus login and profile pages backed by a Node/Express/MongoDB API.',
      mechanism:
        'Map controls (search, geolocation) are separate components layered onto one map container, and user session state lives in a Redux store shared by the login, profile and map routes.',
      tags: ["React", "Redux", "Leaflet", "Bootstrap", "Node.js", "Express", "MongoDB"],
    },
    {
      id: getId(),
      name: "Social Media Website (Tuiter)",
      url: "https://aquamarine-croquembouche-7d27fa.netlify.app/tuiter/homescreen/",
      repo: "https://github.com/Yuanyuan-Wu1/Social-Media-Website.git",
      img: "/tuiter.png",
      year: 2023,
      friction:
        'I wanted to understand how a Twitter-style product holds together end to end: feed, profiles and a real persistent backend.',
      system:
        'A MERN app: React + Redux front end (home feed, explore, profile and edit-profile pages, who-to-follow) talking to a Node/Express REST API for tuits and users (create, read, update, delete) on MongoDB, containerized with Docker and deployed on Render.',
      mechanism:
        'Tuit state is managed with Redux thunks over a service layer, and avatar updates are checked against a whitelist on the server before being saved.',
      tags: ["React", "Redux", "Bootstrap", "Node.js", "Express", "MongoDB", "Docker", "Render"],
    },
    {
      id: getId(),
      name: "Dash Bot",
      url: "",
      repo: "https://github.com/Yuanyuan-Wu1/Dash-Bot.git",
      img: "/Dash-Bot.png",  // 作为视频封面图
      videoUrl: "https://www.youtube.com/embed/cVOmJRHzG6k",
      year: 2022,
      tags: ["Java",
        "Gradle",
        "MongoDB",
        "Docker",
        "MVC",
        "Discord API",
        "fly.io"],
    },
    {
      id: getId(),
      name: "Voyage Web Application",
      url: "",
      repo: "https://github.com/Yuanyuan-Wu1/Voyage-Web-Application.git",
      img: "/voyage.png",
      year: 2021,
      tags: [
        "Java",
        "JSP",
        "MySQL",
        "Tomcat",
        "MVC",
        "HTML/CSS",
        "JavaScript"
      ],
    },
    {
      id: getId(),
      name: "AI Connect Four Game",
      url: "",
      repo: "https://github.com/Yuanyuan-Wu1/Connect_Four_Game.git",
      img: "/project-cntfour.jpg",
      year: 2021,
      tags: ["Python", "Processing", "AI", "Game Development"],
    },
    {
      id: getId(),
      name: "Kangaroo Math Lab",
      url: "https://kangaroo-math-lab.vercel.app/",
      repo: "",
      year: 2026,
      tags: ["Next.js", "React"],
    }
  ],
};

// * Contact Section

export const contactSection: ContactSectionType = {
  title: 'get in touch',
  subtitle: "what's next",
  paragraphs: [
    "I'm actively looking for full-stack, backend and AI-application roles.",
    "If you have a problem where AI has to be reliable, not just impressive, I'd love to talk.",
  ],
  link: `mailto:${author.email}`,
};

// Social Links Section

export const socialSection: SocialSectionType = {
  socialLinks: [
    {
      icon: 'tabler:brand-github',
      url: socialLinks.github,
    },
    {
      icon: 'lucide:linkedin',
      url: socialLinks.linkedin,
    },
    {
      icon: 'mdi:calendar-clock',  // Calendly 的图标
      url: socialLinks.calendly,
    },
  ],
};

// Footer Section

export const footerSection: FooterSectionType = {
  title: '© 2026 Yuanyuan Wu. Built with Next.js & TailwindCSS',
  link: 'https://github.com/Yuanyuan-Wu1',
};
