export const profile = {
  name: "Andrew Tomajian",
  tagline: "Software Engineering student at McGill",
  location: "Montreal, QC",
  email: "andrewtomajian@gmail.com",
  github: "https://github.com/Andrew57T",
  linkedin: "https://www.linkedin.com/in/andrew-tomajian",
  cv: "/Andrew_Tomajian_CV.pdf",
  siteUrl: "https://portfolio-nine-black-asqhxaxyqd.vercel.app",
  about: [
    "I'm in the B.Eng Software Engineering (Co-op) program at McGill, class of 2029, with a 3.97 GPA. Before that I did Pure and Applied Sciences at Marianopolis College.",
    "My first real program was a Python calculator that row-reduces a matrix and prints every step. Since then I've fine-tuned a language model, written all the code for an autonomous robot and placed second at McGill's largest engineering hackathon. The projects below are in the order I built them, and each one taught me something the next one needed.",
    "I speak English, French and Arabic. I'm looking for co-op and internship roles in software engineering.",
  ],
  education: [
    {
      school: "McGill University",
      degree: "B.Eng Software Engineering (Co-op)",
      period: "Sept 2025 – May 2029",
      detail:
        "GPA 3.97/4.0. Coursework: Data Structures and Algorithms, Digital Logic, Programming Languages and Paradigms (OCaml), Model-Based Programming.",
    },
    {
      school: "Marianopolis College",
      degree: "DEC, Pure and Applied Sciences",
      period: "Sept 2023 – May 2025",
    },
  ],
  extras: [
    {
      title: "AWS Certified Cloud Practitioner",
      period: "Aug 2026",
      detail:
        "Core AWS services (EC2, S3, IAM, RDS, DynamoDB), cloud architecture, security and pricing.",
    },
    {
      title: "Machine Learning Bootcamp, McGill AI Society",
      period: "Sept – Dec 2025",
      detail:
        "Implemented KNN and linear regression with grid and random search for hyperparameters, and worked with CNNs. The Reddit classifier (step 2) was the bootcamp's final project.",
    },
  ],
} as const;

export type SkillGroup = { group: string; items: string[] };

/** Every skill shown on the page. Each one is linked to the first project that used it, if any. */
export const skillGroups: SkillGroup[] = [
  { group: "Languages", items: ["Python", "TypeScript", "SQL", "Java", "C", "OCaml", "Bash"] },
  {
    group: "Core",
    items: [
      "Algorithms",
      "Numerical methods",
      "Machine learning",
      "Data pipelines",
      "Sensor fusion",
      "Concurrency",
      "Full-stack web",
      "Database design",
      "LLM integration",
    ],
  },
  {
    group: "Tools and platforms",
    items: [
      "Git",
      "PyTorch / Hugging Face",
      "Raspberry Pi",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Linux",
      "Claude Code",
    ],
  },
];
