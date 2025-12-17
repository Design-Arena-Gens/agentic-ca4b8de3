export const navigationLinks = [
  { label: "Courses", href: "#courses" },
  { label: "Paths", href: "#paths" },
  { label: "Instructors", href: "#instructors" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const stats = [
  { heading: "25k+", subheading: "Learners enrolled" },
  { heading: "120+", subheading: "Project-based lessons" },
  { heading: "4.9/5", subheading: "Average course rating" },
];

export const courses = [
  {
    slug: "modern-frontend",
    title: "Modern Frontend Engineering",
    description:
      "Master React, TypeScript, and the tooling that powers world-class design systems while shipping production-ready interfaces.",
    level: "Intermediate",
    duration: "8 weeks",
    lessons: 48,
    projects: 6,
    highlight: "Design systems, performance, accessibility",
    tools: ["React", "TypeScript", "Next.js"],
    color: "from-sky-500 to-blue-600",
  },
  {
    slug: "full-stack-builder",
    title: "Full-Stack Web Builder",
    description:
      "Go from zero to deployment-ready by building APIs, integrating databases, and orchestrating the frontend and backend on Vercel.",
    level: "Beginner → Intermediate",
    duration: "12 weeks",
    lessons: 72,
    projects: 9,
    highlight: "APIs, authentication, DevOps fundamentals",
    tools: ["Node.js", "PostgreSQL", "Prisma"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    slug: "ai-webcraft",
    title: "AI-Powered Webcraft",
    description:
      "Blend AI tooling into your workflow, generate content safely, and automate workflows with serverless functions and edge runtimes.",
    level: "Advanced",
    duration: "6 weeks",
    lessons: 36,
    projects: 5,
    highlight: "LLMs, edge functions, automation",
    tools: ["Next.js", "Supabase", "OpenAI"],
    color: "from-fuchsia-500 to-purple-600",
  },
  {
    slug: "ui-prototyping",
    title: "UI Architecture & Prototyping",
    description:
      "Design with intent. Learn interaction patterns, rapid prototyping, and user testing with modern tooling for collaborative teams.",
    level: "All levels",
    duration: "4 weeks",
    lessons: 24,
    projects: 4,
    highlight: "UX audits, design tokens, prototyping",
    tools: ["Figma", "Storybook", "Framer"],
    color: "from-amber-500 to-orange-500",
  },
];

export const learningPaths = [
  {
    title: "Frontend Foundations",
    description: "Start with semantic HTML, modern CSS, and JavaScript fundamentals before leveling up with frameworks.",
    milestones: ["Responsive layout mastery", "JavaScript patterns & tooling", "React + TypeScript projects"],
    badge: "Beginner friendly",
  },
  {
    title: "Full-Stack Launchpad",
    description: "Build REST and GraphQL APIs, integrate databases, and learn deployment pipelines hands-on.",
    milestones: ["Database modeling", "Auth & security fundamentals", "CI/CD with Vercel workflows"],
    badge: "Career switch ready",
  },
  {
    title: "Production Engineer",
    description: "Lean into performance, observability, and scalable system design with real-world incident playbooks.",
    milestones: ["Edge-first architecture", "Performance budgets & audits", "Observability & SRE tooling"],
    badge: "Advanced",
  },
];

export const categories = [
  {
    name: "Frontend Engineering",
    description: "Sharpen UI craft with modern React, animation, accessibility, and design systems.",
    icon: "🎨",
  },
  {
    name: "Backend & APIs",
    description: "Ship robust services with Node.js, GraphQL, and cloud-native best practices.",
    icon: "🛠️",
  },
  {
    name: "DevOps & Tooling",
    description: "Automate deployments, monitor systems, and build resilient pipelines.",
    icon: "⚙️",
  },
  {
    name: "Product & UX Strategy",
    description: "Collaborate with stakeholders, run discovery, and design user-centric experiences.",
    icon: "🧠",
  },
];

export const instructors = [
  {
    name: "Jada Martinez",
    title: "Principal Frontend Engineer · Vercel",
    bio: "Architected design systems at scale and leads cross-functional delivery teams shipping to millions of users.",
    expertise: ["Design Systems", "Accessibility", "Team Leadership"],
    avatar: "/instructors/jada.jpg",
  },
  {
    name: "Leo Nakano",
    title: "Staff Platform Engineer · Supabase",
    bio: "Builds reliable data infrastructure and API ecosystems with a focus on developer experience and observability.",
    expertise: ["APIs", "PostgreSQL", "Observability"],
    avatar: "/instructors/leo.jpg",
  },
  {
    name: "Priya Kulkarni",
    title: "Head of Product Engineering · Clover",
    bio: "Blends UX research with agile delivery to craft high-impact web products backed by measurable outcomes.",
    expertise: ["UX Strategy", "Leadership", "AI Workflows"],
    avatar: "/instructors/priya.jpg",
  },
];

export const testimonials = [
  {
    name: "Avery Chen",
    role: "Software Engineer · Basecamp",
    quote:
      "The projects mirrored the challenges my team faced. The mentorship and feedback loops made the learning curve feel smooth.",
  },
  {
    name: "Mina Patel",
    role: "Freelance Product Developer",
    quote:
      "Landing clients became easier because I could demo polished prototypes and deploy quickly with confidence.",
  },
  {
    name: "Jonah Russell",
    role: "CTO · Seeded Labs",
    quote:
      "We used the Full-Stack Launchpad curriculum to onboard a new squad in half the usual time—documentation and exercises were gold.",
  },
];

export const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer:
      "Our foundational path starts from first principles. Each cohort pairs you with mentors and structured study plans to keep momentum.",
  },
  {
    question: "How do mentoring sessions work?",
    answer:
      "Weekly live sessions focus on code reviews, architecture critiques, and Q&A. You can also request asynchronous feedback on projects.",
  },
  {
    question: "Are the courses self-paced?",
    answer:
      "Core curriculum is self-paced with guided milestones. Optional cohorts introduce pacing, accountability pods, and live build weeks.",
  },
  {
    question: "Do you issue certificates?",
    answer:
      "Graduates receive verifiable certificates, LinkedIn-ready portfolio assets, and curated interview prep resources.",
  },
];

export const footerLinks = [
  {
    title: "Programs",
    links: [
      { label: "Frontend Foundations", href: "#paths" },
      { label: "Full-Stack Launchpad", href: "#paths" },
      { label: "Production Engineer", href: "#paths" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Curriculum overview", href: "#courses" },
      { label: "Instructor roster", href: "#instructors" },
      { label: "Community portal", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];
