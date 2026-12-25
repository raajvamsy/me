// Everything on the page. Every number and claim here also appears on the resume.

export const numbers = [
  { value: "~150×", label: "faster bug turnaround" },
  { value: "5–7×", label: "faster feature delivery" },
  { value: "7×", label: "faster repeat builds" },
  { value: "3.5×", label: "faster live reload" },
];

// Once a product is hosted, add its `href` and the name becomes a link.
type Project = { name: string; status: string; what: string; href?: string };

export const featured: Project[] = [
  {
    name: "MemoryLayer",
    status: "Live",
    what: "Memory for AI coding agents, built and launched solo. On npm and the MCP Registry.",
    href: "https://memorylayer.in",
  },
  {
    name: "Five AI agent companies",
    status: "Ongoing",
    what: "Software, film, research, game and security teams of agents that share memory and ask a person before risky steps.",
  },
  {
    name: "ChefQuest",
    status: "Live",
    what: "AI cooking helper: finds recipes from what you have, guides each step and checks a photo of the pan.",
    href: "https://chef-quest.vercel.app",
  },
];

export const projects: Project[] = [
  { name: "FlowCodex", status: "Live", what: "Turns any public website into an API, a Google Sheet and change alerts, with no code.", href: "https://flow-codex-z9jg.vercel.app" },
  { name: "Shapes", status: "Live", what: "Turns a logo or a word into a short animation built from small shapes.", href: "https://shapes-logo.vercel.app" },
  { name: "Plantopia", status: "Web", what: "Names a plant or finds what is wrong from a photo, then writes a care plan for the local weather.", href: "https://plantopia-pwa-v3.vercel.app" },
  { name: "CodeChat", status: "Completed", what: "Ask questions about a codebase, answered by a local model.", href: "https://github.com/raajvamsy/CodeChat" },
  { name: "NovelGeneration", status: "Being rebuilt", what: "Characters live in a simulated world; a local model writes the story.", href: "https://github.com/raajvamsy/NovelGeneration" },
  { name: "Hush", status: "Android", what: "Blocks ads and trackers on the phone itself." },
  { name: "facewave", status: "In progress", what: "Wedding guests take one selfie and find the photos they are in." },
  { name: "FilmLayer", status: "Being rebuilt", what: "AI film studio that asks before each video generation." },
  { name: "Live voice agent", status: "Ongoing", what: "Speech assistant you can interrupt mid-reply." },
  { name: "Games and 3D", status: "Personal", what: "Godot games and simulations, a Blender spider rig, an origami engine." },
];

export const roles = [
  {
    title: "Principal Engineer, WaveMaker",
    dates: "Apr 2025 – Present",
    points: [
      "Built an agent pipeline from issue ticket to reproduction project, adopted by QA.",
      "Originated the screenshot-to-code agent, now a standard way apps are built.",
      "Re-architected web preview and built build observability with AI root-cause analysis.",
    ],
  },
  {
    title: "Senior Software Development Engineer, WaveMaker",
    dates: "May 2022 – Apr 2025",
    points: ["Founding engineer of the React Native platform team; owned CLI, build pipeline, Expo and web preview."],
  },
];

export const earlier = [
  ["Freelance developer", "2020 – 2022"],
  ["Software Developer, Pramati", "2019 – 2020"],
  ["Software Trainee, Ingram Micro", "2018"],
  ["Freelance developer", "2017 – 2018"],
];

export const research = [
  { name: "rv", metric: "Own model", what: "Extrapolates number and sequence rules where small neural networks failed. Chat is not there yet." },
  { name: "Living creature", metric: "1 of 3", what: "One learning agent across three simulated bodies: it survives fully in one so far." },
  { name: "FFIC", metric: "−1.5%", what: "Lossless images smaller than JPEG XL (effort 9) on 20 photos, much slower." },
  { name: "FunnelZip", metric: "24 / 27", what: "Test files of 10 KB and up where it beat the best compared compressor." },
  { name: "WaveMind", metric: "< 1 ms", what: "To learn a sentence, with no training run." },
];

export const skills = [
  ["Mobile and web", "React Native, Expo, TypeScript, Next.js, Angular, Spring Boot"],
  ["AI", "Agents, MCP, LLM APIs, RAG, embeddings, OpenCV"],
  ["Backend and data", "Node, Python, PostgreSQL, Supabase, Docker, Cedar, OAuth"],
  ["Also", "Java, C, C++, C#, Godot, Blender"],
];
