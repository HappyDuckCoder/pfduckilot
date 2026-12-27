import type { StaticImageData } from "next/image";
import island from "@/assets/island.jpg";
import holyann from "@/assets/holyann.jpg";
import rushhour from "@/assets/rushhour.jpg";

export const SITE_URL = "https://pfduckilot.vercel.app";

export const profile = {
  name: "Tran Hai Duc",
  handle: "Duckilot",
  email: "thduc23@clc.fitus.edu.vn",
  github: "https://github.com/HappyDuckCoder",
  linkedin:
    "https://www.linkedin.com/in/%C4%91%E1%BB%A9c-h%E1%BA%A3i-4bb906317/",
  cv: "/tran-hai-duc-cv.pdf",
};

export interface Bar {
  label: string;
  value: number;
  text: string;
  highlight?: boolean;
}

export interface Chart {
  title: string;
  bars: Bar[];
}

export interface Project {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  tech: string[];
  /** Selected projects get a full row on the home page, the others one line. */
  featured: boolean;
  image?: { src: StaticImageData; alt: string };
  charts?: Chart[];
  link: { href: string; label: string };
  extraLinks?: { href: string; label: string }[];
  role: string;
  team: string;
  problem: string;
  did: string[];
  steps: { title: string; text: string }[];
  outcome: string;
  caveat?: string;
}

export const projects: Project[] = [
  {
    slug: "optimai-island",
    title: "OptimAI Island",
    meta: "OptimAI Network, 2026",
    summary:
      "A 3D browser game with a story, quests and minigames. The Go backend replays each run to check that a win is real. I raised it from about 35 to 60 fps at 1080p.",
    tech: ["Three.js", "TypeScript", "Go"],
    featured: true,
    image: {
      src: island,
      alt: "OptimAI Island: a low-poly island with a pond, houses and a stone gate",
    },
    charts: [
      {
        title: "Frame rate at 1080p",
        bars: [
          { label: "Before", value: 35, text: "about 35 fps" },
          { label: "After", value: 60, text: "60 fps", highlight: true },
        ],
      },
    ],
    link: { href: "https://node.optimai.network/island", label: "Play it" },
    role: "Full-stack and AI engineer",
    team: "OptimAI Network",
    problem:
      "A game that runs in the browser has two hard limits: it must stay smooth on ordinary machines, and nothing the browser says about a win can be trusted.",
    did: [
      "Developed the island, its story, quests and minigames in Three.js",
      "Worked on the Go backend that replays runs to check wins",
      "Raised the frame rate from about 35 to 60 fps at 1080p",
    ],
    steps: [
      { title: "Play", text: "The game runs in the browser with Three.js." },
      { title: "Submit", text: "A finished run is sent to the Go backend." },
      { title: "Replay", text: "The backend plays the same run again." },
      { title: "Confirm", text: "The win counts only if the replay agrees." },
    ],
    outcome:
      "The game is live on the OptimAI Network site and runs at 60 fps at 1080p.",
  },
  {
    slug: "product-retrieval",
    title: "Multimodal product retrieval",
    meta: "Research project, team of 2",
    summary:
      "Search over image, text, attributes, video and audio on a 10,000-product subset of M5Product. Faiss HNSW finds candidates, then titles and attributes rerank them.",
    tech: ["PyTorch", "SCALE", "Faiss", "FastAPI", "React"],
    featured: true,
    charts: [
      {
        title: "Retrieval quality, mAP@10 on 1,054 test queries",
        bars: [
          { label: "Embeddings only", value: 2.1, text: "2.1%" },
          {
            label: "With reranking",
            value: 12.54,
            text: "12.5%",
            highlight: true,
          },
        ],
      },
    ],
    link: {
      href: "https://github.com/Computer-Vision-HCMUS/Product-Ecommerce-Image-Retrieval/blob/main/docs/report/main.pdf",
      label: "Read the report",
    },
    extraLinks: [
      {
        href: "https://github.com/Computer-Vision-HCMUS/Product-Ecommerce-Image-Retrieval",
        label: "Code",
      },
    ],
    role: "Computer vision engineer",
    team: "2 people",
    problem:
      "Keyword search ignores most of what a product listing holds. This project searches with any mix of photo, text, attribute table, video and audio.",
    did: [
      "Built the search pipeline over all five kinds of input",
      "Added Faiss HNSW search with title and attribute reranking",
      "Measured each stage on the same 1,054 test queries",
    ],
    steps: [
      {
        title: "Encode",
        text: "SCALE turns the inputs into one embedding, which is then L2-normalized.",
      },
      {
        title: "Search",
        text: "Faiss HNSW returns the 100 nearest products.",
      },
      {
        title: "Rerank",
        text: "TF-IDF over titles and attributes reorders those 100.",
      },
      { title: "Serve", text: "FastAPI and a React app show the top results." },
    ],
    outcome:
      "Reranking raised mAP@10 from 2.1% to 12.5%. The first result was correct for 16.1% of queries.",
    caveat:
      "The gain comes from the ranking stages, not from a better backbone. The 10,000-product subset is also far smaller than the full dataset, so these numbers can't be compared directly with the SCALE paper.",
  },
  {
    slug: "holyann-explore",
    title: "HolyAnn Explore",
    meta: "In production, team of 3",
    summary:
      "A university admission platform. As main contributor I covered the web app and the AI service, with 6 AI features including profile scoring, essay review and mock interviews. Fixed rubrics set the scores and an LLM writes the feedback.",
    tech: ["Next.js", "TypeScript", "FastAPI", "Prisma", "Gemini", "Whisper"],
    featured: true,
    image: { src: holyann, alt: "HolyAnn Explore home page" },
    link: { href: "https://www.holyannexplore.com/", label: "Visit the site" },
    role: "Main contributor, web and AI",
    team: "3 people",
    problem:
      "Students applying abroad need feedback on grades, essays, CVs and interviews. An LLM can give it, but if the LLM also sets the score, the same essay can get a different mark each time.",
    did: [
      "Main contributor to both the Next.js web app and the FastAPI service",
      "Built 6 AI features, including profile scoring, admission chances, essay and CV review, and mock interviews",
      "Kept scoring in fixed rubrics, separate from the LLM",
    ],
    steps: [
      {
        title: "Collect",
        text: "The student adds a profile, an essay, a CV or an interview answer.",
      },
      { title: "Score", text: "A fixed rubric sets the score." },
      {
        title: "Explain",
        text: "The LLM writes feedback on that score, but can't change it.",
      },
      {
        title: "Plan",
        text: "Schools are sorted into reach, match and safety.",
      },
    ],
    outcome:
      "The platform is in production, with the web app and the AI service running as separate parts.",
  },
  {
    slug: "optimai-router",
    title: "OptimAI Router",
    meta: "OptimAI Network, 2026",
    summary:
      "I co-built image model serving across the backend, credit billing and desktop app, so people can run image models on their own computers and earn from requests. I also made the desktop build faster and smaller.",
    tech: ["Electron", "TypeScript", "Fastify", "PostgreSQL"],
    featured: true,
    charts: [
      {
        title: "Windows build time",
        bars: [
          { label: "Before", value: 4.6, text: "4.6 min" },
          { label: "After", value: 1, text: "under 1 min", highlight: true },
        ],
      },
      {
        title: "Installer size",
        bars: [
          { label: "Before", value: 122, text: "122 MB" },
          { label: "After", value: 95, text: "95 MB", highlight: true },
        ],
      },
    ],
    link: { href: "https://optimai.network", label: "OptimAI Network" },
    role: "Full-stack and AI engineer",
    team: "OptimAI Network",
    problem:
      "Image models usually run in someone's data center. Router lets people serve them from their own computers, so one request has to cross the backend, the billing and a desktop app.",
    did: [
      "Co-built image model serving in the backend, credit billing and Electron app",
      "Cut the Windows build from 4.6 minutes to under 1 minute",
      "Cut the installer from 122 MB to 95 MB",
    ],
    steps: [
      { title: "Request", text: "Someone asks for an image." },
      { title: "Route", text: "The backend passes it to a connected computer." },
      { title: "Run", text: "The desktop app runs the model locally." },
      { title: "Pay", text: "Credits are billed and the owner earns." },
    ],
    outcome:
      "Users can run image models on their own computers and earn from requests, and each Windows build takes under a minute.",
  },
  {
    slug: "video-summarization",
    title: "Video summarization",
    meta: "Research project, team of 2",
    summary:
      "BiLSTM over ResNet-50 frame features. The best of four variants reached 63.7% F1 on TVSum.",
    tech: ["PyTorch", "ResNet-50", "BiLSTM", "Whisper", "Streamlit"],
    featured: false,
    charts: [
      {
        title: "F1 on TVSum",
        bars: [
          { label: "No attention", value: 63.7, text: "63.7%", highlight: true },
          { label: "One direction", value: 63.1, text: "63.1%" },
          { label: "Full model", value: 60.1, text: "60.1%" },
          { label: "Visual only", value: 59.7, text: "59.7%" },
        ],
      },
    ],
    link: {
      href: "https://github.com/Computer-Vision-HCMUS/video-summarize/blob/main/report.pdf",
      label: "Read the report",
    },
    extraLinks: [
      {
        href: "https://github.com/Computer-Vision-HCMUS/video-summarize",
        label: "Code",
      },
    ],
    role: "Computer vision engineer",
    team: "2 people",
    problem:
      "Watching a whole video to find the parts that matter is slow. The model scores every moment and keeps the important ones, with the sound.",
    did: [
      "Built the first version of the pipeline, from frame features to the summary video",
      "Built the demo app in Streamlit",
      "Tested four model variants on SumMe and TVSum",
    ],
    steps: [
      { title: "Sample", text: "Take two frames per second." },
      {
        title: "Encode",
        text: "ResNet-50 reads the frames. Whisper and SentenceBERT read the speech.",
      },
      { title: "Score", text: "A BiLSTM rates how much each moment matters." },
      { title: "Cut", text: "FFmpeg joins the best parts and keeps the audio." },
    ],
    outcome:
      "The simpler model won. Removing temporal attention raised F1 on TVSum from 60.1% to 63.7%.",
    caveat:
      "Scores on SumMe were much lower, from 26.9% to 35.4%, and stayed below published baselines.",
  },
  {
    slug: "rush-hour",
    title: "Rush Hour solver",
    meta: "Course project, team of 4",
    summary:
      "A Rush Hour puzzle game that can solve itself with BFS, DFS, UCS or A*.",
    tech: ["Python", "Pygame"],
    featured: false,
    image: { src: rushhour, alt: "RushRelic, a Rush Hour puzzle game" },
    link: {
      href: "https://github.com/HappyDuckCoder/AIRushHour",
      label: "See the code",
    },
    role: "Team lead, system design",
    team: "4 people",
    problem:
      "Rush Hour is easy to explain and hard to solve: slide the other pieces away until one of them can leave a 6x6 board.",
    did: [
      "Led the team of 4 and planned the work",
      "Designed how the game, the board and the solvers fit together",
    ],
    steps: [
      { title: "Load", text: "Read a 6x6 map." },
      { title: "Search", text: "Run BFS, DFS, UCS or A* from that position." },
      { title: "Replay", text: "Show the solution move by move." },
      { title: "Compare", text: "Show steps and search figures for each run." },
    ],
    outcome:
      "A playable game where you can solve a map yourself or watch four algorithms do it.",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const facts = [
  { value: "180", label: "merged pull requests at OptimAI" },
  { value: "13", label: "repositories shipped to" },
  { value: "2B+", label: "events behind a dashboard I built" },
  { value: "2 podiums", label: "in AI and fintech competitions" },
];

export const experience = [
  {
    title: "Fresher",
    place: "OptimAI Network",
    period: "Jun 2026 – now",
    points: [
      "Co-built image model serving for OptimAI Router, from backend to billing to desktop app",
      "Developed OptimAI Island and brought it to 60 fps at 1080p",
      "Cut the Windows build from 4.6 minutes to under 1",
    ],
  },
  {
    title: "Intern",
    place: "OptimAI Network",
    period: "Dec 2025 – May 2026",
    points: [
      "Built RAG chat over users' files and crawled pages for OptimAI Marketplace, a live platform with about 20 active apps",
      "Added image search and chat with images to OptimAI Search",
      "Shipped public scraping and crawling APIs with URL safety checks and duplicate-job protection",
      "Built the admin dashboard for feedback and 2B+ events on TimescaleDB",
    ],
  },
  {
    title: "HCMUS",
    place: "University of Science, VNU-HCM",
    period: "2023 – 2027 (expected)",
    points: ["Bachelor's in Computer Vision, GPA 3.39/4.0"],
  },
];

export const skills = [
  {
    title: "AI and computer vision",
    items:
      "PyTorch, CLIP, Whisper, Faiss, multimodal retrieval, RAG, OCR, Gemini, Ollama",
  },
  { title: "Languages", items: "TypeScript, Python, Go, SQL, JavaScript, C++" },
  {
    title: "Web and apps",
    items: "React, Next.js, Three.js, Electron, Tailwind CSS, FastAPI, Fastify",
  },
  {
    title: "Data and DevOps",
    items: "PostgreSQL, TimescaleDB, Redis, Docker, GitHub Actions",
  },
];
