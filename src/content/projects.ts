export type Metric = { value: string; label: string };
export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Screenshots: shown wider than the text column, one per row. */
  wide?: boolean;
};
export type DeepDive = { heading: string; body: string[] };

export type Project = {
  slug: string;
  /** Position in the story, starting at 1. */
  step: number;
  title: string;
  period: string;
  context: string;
  role: string;
  team?: string;
  award?: string;
  summary: string;
  story: string[];
  highlights: string[];
  metrics: Metric[];
  /** What this project made possible next: the link to the following step. */
  unlocked: string;
  /** Skills this project introduced. Names must match skillGroups in profile.ts. */
  skillsGained: string[];
  stack: string[];
  repoUrl?: string;
  repoNote?: string;
  demoUrl?: string;
  demoNote?: string;
  images?: ProjectImage[];
  deepDive?: DeepDive[];
  /** Embeds the simulator replay (public/robot-sim, built by scripts/sync-robot-sim.mjs). */
  simulator?: { title: string; body: string[] };
};

export const projects: Project[] = [
  {
    slug: "matrix-rref",
    step: 1,
    title: "Matrix RREF Calculator",
    period: "Before McGill",
    context: "Personal project",
    role: "Solo",
    summary:
      "A command-line Python program that reduces a matrix to reduced row echelon form with Gauss-Jordan elimination and prints every row operation along the way.",
    story: [
      "This is where it started: Gauss-Jordan elimination, the same steps you do by hand in linear algebra (swap rows, scale the pivot row, clear the column, repeat), written as a program. It asks for the matrix size, reads each row as space-separated numbers, then prints the matrix after every swap, normalization and elimination step, and how long the whole thing took.",
      "The first two versions are still in the repo under Preliminary Try. The final one picks the largest available pivot in each column (partial pivoting) instead of the first non-zero one, and treats anything within 1e-10 of zero as zero, so floating-point noise doesn't print as -0.00 or leave a 0.9999999 where a 1 should be.",
    ],
    highlights: [
      "Gauss-Jordan elimination with partial pivoting",
      "Prints the matrix after every swap, normalization and clearing step",
      "Floating-point tolerance (ε = 1e-10) to clean up rounding noise",
      "Times the computation",
    ],
    metrics: [],
    unlocked:
      "Turning a method I knew on paper into code that has to handle every case, including the ones I never hit by hand.",
    skillsGained: ["Python", "Algorithms", "Numerical methods", "Git"],
    stack: ["Python 3"],
    repoUrl: "https://github.com/Andrew57T/Matrix_RREF",
  },
  {
    slug: "reddit-era-classifier",
    step: 2,
    title: "Reddit Comment Era Classifier",
    period: "Sept – Dec 2025",
    context: "McGill AI Society ML Bootcamp (MAIS 202)",
    role: "Team member",
    team: "Team project",
    summary:
      "A fine-tuned RoBERTa model that guesses when a Reddit comment was written from its text alone, served through a small web demo.",
    story: [
      "Reddit's language changes a lot over the years: slang, memes, formatting, punctuation. Our question was whether a model could tell when a comment was written from the text alone.",
      "The data was the public Reddit comment dumps from June 2005 to December 2024, about 1.3 TB. A Bash script cleaned them into monthly CSV files, sampled down to 20,000 comments per month so we could train on our own machines.",
      "We tried linear regression on the year first. It needed a lot of data, trained slowly and plateaued at an MSE of 19, so we reframed the problem as classification into time bins. Two bins reached about 85% accuracy, three about 60% and four about 53%. The final model is RoBERTa-base fine-tuned for 3 epochs at a learning rate of 2e-5, separating 2008–2010 comments from 2020–2022 ones.",
    ],
    highlights: [
      "Cleaned 1.3 TB of raw Reddit dumps down to 20,000 samples per month",
      "Compared regression with 2-, 3- and 4-bin classifiers before choosing a model",
      "Fine-tuned RoBERTa-base: 85.3% accuracy, 87.3% precision, 85.5% F1",
      "Web demo where you paste a comment and get a predicted era",
    ],
    metrics: [
      { value: "85.3%", label: "accuracy" },
      { value: "87.3%", label: "precision" },
      { value: "1.3 TB", label: "raw data processed" },
    ],
    unlocked:
      "Working with data far too big to open, and judging a model by its numbers rather than by whether the code ran.",
    skillsGained: ["Machine learning", "Data pipelines", "PyTorch / Hugging Face", "Bash"],
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "RoBERTa", "Bash", "TypeScript"],
    repoUrl: "https://github.com/Andrew57T/MAIS-project",
    repoNote: "Fork of the team repository",
    demoUrl: "https://mais-frontend-psi.vercel.app/#demo",
    demoNote: "The model backend ran from a team laptop, so predictions may be offline.",
  },
  {
    slug: "snow-removal-robot",
    step: 3,
    title: "Autonomous Snow Removal Robot",
    period: "Sept – Dec 2026",
    context: "ECSE 211 Design Principles and Methods, McGill",
    role: "Software Team Lead",
    team: "Team of 6",
    summary:
      "A Raspberry Pi robot that maps an unknown street on its own, then drives it again to collect “snow” and drop it off, without touching the walls.",
    story: [
      "The course project: a 9 × 5 grid of 30.48 cm tiles with a one-tile-wide street walled in by boxes. The robot gets four points, the street entrance and the drop-off, and nothing else. In Phase 1 it has two minutes to find the street, map it and get back to the origin, and it may touch the walls. In Phase 2 it has two minutes to drive the street with a plow, collect pom-pom snow, drop it in a bucket at the edge of the board and come home, and this time it may not touch anything.",
      "I led the software and wrote the robot's whole Python codebase: six modules for odometry, navigation, mapping, route planning and snow handling, running on a Raspberry Pi with a BrickPi controlling 4 motors and 4 sensors.",
      "In the final demo the robot mapped the street correctly and finished Phase 1 within the limit. Phase 2 worked from start to finish but took about 2 minutes 10 seconds, 10 seconds over. The next thing I'd change is the driving and turning speed in Phase 2.",
    ],
    highlights: [
      "Sensor-fusion mapping (touch, median-filtered ultrasonic, odometry) that reconstructed the full street layout correctly in under 2 minutes",
      "Real-time localization: a 10 ms odometry thread corrected at every gridline by two colour sensors, with under 5 cm of clearance per side, no wall contact and a 1 cm return error",
      "Turn-minimizing Dijkstra pathfinder that routes around every mapped obstacle",
      "An offline simulator that ran the real robot code with collision checks before hardware tests",
    ],
    metrics: [
      { value: "100%", label: "map accuracy" },
      { value: "1 cm", label: "return error" },
    ],
    unlocked:
      "Writing code that has to survive the physical world: noisy sensors, wheel slip, threads sharing state, and a deadline measured in seconds.",
    skillsGained: ["Sensor fusion", "Concurrency", "Raspberry Pi", "Linux"],
    stack: ["Python", "Raspberry Pi", "BrickPi", "Threads", "Dijkstra"],
    repoNote: "Course code is not public. I'm happy to walk through it.",
    images: [
      {
        src: "/projects/robot/plow.jpg",
        alt: "The robot from the front with orange cardboard snow guides attached below the touch sensor",
        caption: "Final build with the Phase 2 plow: flexible cardboard guides funnel snow toward the conveyor.",
        width: 935,
        height: 984,
      },
      {
        src: "/projects/robot/sensors.jpg",
        alt: "Side view of the robot with labels pointing to the front touch sensor and the two colour sensors",
        caption: "Sensor layout: front bumper for walls, colour sensors behind the axle for gridline correction.",
        width: 758,
        height: 988,
      },
    ],
    simulator: {
      title: "Watch the code run",
      body: [
        "Before hardware tests, I checked the code in an offline simulator. It imports the robot's six Python files unchanged and replaces only the motors, sensors and clock, so every decision in the replay below is the real code's: where the street turns, where it ends, which route Dijkstra picks and how each plow turn is driven.",
        "This run uses the sample map from the project handout. Press play or scrub through the run: Phase 1 (blue) maps the street; Phase 2 (green) plows it and drops the snow off. Times are estimates from the speeds in the code, and the robot's outline is approximate.",
      ],
    },
    deepDive: [
      {
        heading: "Knowing where it is",
        body: [
          "A background thread reads both wheel encoders every 10 ms and integrates the robot's position and heading. Odometry drifts, so two colour sensors 19.5 cm apart watch for the black gridlines. When both cross a line, the gap between their crossing points gives the heading error (atan(gap / 19.5 cm)) and the line itself gives an exact coordinate, so the drift resets at every tile.",
          "The map never stores raw odometry. Each position is rounded to the nearest gridline, so any error under half a tile (about 15 cm) never reaches the map.",
        ],
      },
      {
        heading: "Phase 1: mapping with a bumper and one ultrasonic sensor",
        body: [
          "The robot drives the centre of the street until something happens. If the front bumper hits a box and the left-facing ultrasonic sensor sees a wall, the street turns right. If the left is open, it turns left. If the left opens and no box appears where a corner box would be, that's the end of the street. A rolling median of five readings filters the ultrasonic noise.",
          "The street is saved as a short list of turn points in tile units, entrance to corners to end, written to JSON. Because the street is exactly one tile wide, those points describe it completely.",
        ],
      },
      {
        heading: "Phase 2: replaying the map without touching anything",
        body: [
          "Every tile in and around the street is marked off-limits, and Dijkstra searches over (tile, direction) states, costing 1 per tile and 1.5 per 90° turn, so routes prefer fewer turns. The robot replays the street with a multi-arc plow turn at each corner, since a plain turn would swing the plow into the wall. A conveyor running at 450°/s lifts the pom-poms into a box. At the drop-off the robot squares itself on a gridline, reverses exactly 18 cm so the box hangs over the bucket, and tilts the box floor three times.",
        ],
      },
      {
        heading: "Reusing the lab code",
        body: [
          "The low-level driving code came from our earlier labs. Instead of rewriting it, the project's navigation module replaces four of its functions when it's imported: a better spin, debounced line reading, a guarded line correction that rejects any reading claiming the robot is more than 12° crooked, and a faster cruise speed. All the older code picked up the improvements without being edited.",
        ],
      },
    ],
  },
  {
    slug: "ap-automation",
    step: 4,
    title: "AP Automation Web App",
    period: "Nov 2026",
    context: "CodeJam 16, McGill's largest engineering hackathon (Brim challenge)",
    role: "Validation, database and audit trail",
    team: "Team of 4",
    award: "2nd place (FinTech), McGill's largest engineering hackathon",
    summary:
      "A full-stack accounts payable app that takes a supplier invoice from an email inbox to a simulated EFT payment, with AI extraction, automatic checks, approvals and a complete audit trail.",
    story: [
      "Brim's challenge was to automate accounts payable for a small business. In our app an invoice for the fictional company Harborline Logistics goes inbox → read → code → check → approve → pay → audit trail, with one screen per job and six user roles. All data is synthetic and payments are simulated.",
      "Invoices arrive through Gmail or upload, and Claude reads the PDFs and scans. The app also catches duplicate bills and changed bank details, and nothing can be approved until its flags are resolved.",
      "My parts were the validation checks, the audit trail and the PostgreSQL database. The checks compare each invoice with the vendor, contract and purchase-order data, check the Canadian sales tax (GST/HST/PST/QST) against the province of delivery, and redo the arithmetic. Every discrepancy becomes a flag that shows its numbers. The audit trail logs every action, and every payment links back to its invoice, approval chain and accounting codes. The app connects as a restricted database role, and it runs as an in-memory demo with no setup or fully in Docker.",
    ],
    highlights: [
      "End-to-end flow from email intake to simulated EFT payment",
      "AI extraction of invoice data from PDFs and scans",
      "Validation checks against vendor, contract and PO data, with sales tax checked by province of delivery",
      "PostgreSQL schema and audit trail linking every payment to its invoice and approvals",
    ],
    metrics: [
      { value: "2nd", label: "place at McGill's largest engineering hackathon" },
      { value: "4", label: "person team" },
    ],
    unlocked:
      "Building a product with a team under a hard deadline, where the database had to be right before anything else could be.",
    skillsGained: [
      "TypeScript",
      "SQL",
      "Full-stack web",
      "Database design",
      "LLM integration",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "Claude Code",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "PGlite", "Docker", "Claude API", "Gmail API"],
    repoUrl: "https://github.com/Andrew57T/CodeJam_16",
    repoNote: "Fork of the team repository",
    images: [
      {
        src: "/projects/ap/audit-trail.jpg",
        alt: "The app's audit trail for one invoice: a timeline of who requested, approved and scheduled it, then a grid of control checks marked Pass",
        caption:
          "The audit trail for one invoice in the demo data: who did each step, and the separation-of-duties checks, recomputed from the stored records every time the page opens.",
        width: 2000,
        height: 1396,
        wide: true,
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** The first project that introduced each skill. */
export function skillOrigins(): Map<string, Project> {
  const map = new Map<string, Project>();
  for (const p of projects) for (const s of p.skillsGained) if (!map.has(s)) map.set(s, p);
  return map;
}
