import animalSortImg from "../assets/games/animal-sort.png";
import fantasySurvivorsImg from "../assets/games/fantasy-survivors.png";
import puzzleOnlineImg from "../assets/games/puzzle-online.png";
import capisAdventureImg from "../assets/games/capis-adventure.png";

export const profile = {
  fullName: "Lê Minh Phương",
  displayName: "LE MINH PHUONG",
  handle: "TooSlothfulToCode",
  role: "GAME DEVELOPER",
  subtitle: "FOURTH-YEAR UNDERGRADUATE STUDENT",
  university: "Posts and Telecommunications Institute of Technology (PTIT)",
  major: "Information Technology - Software Engineering",
  period: "2023 - Present",
  gpa: "3.50 / 4.00",
  location: "Hà Đông, Hà Nội",
  phone: "0398 132 716",
  phoneHref: "tel:0398132716",
  email: "lmp1972005@gmail.com",
  emailHref: "mailto:lmp1972005@gmail.com",
  cvUrl: "./Le-Minh-Phuong-CV.pdf",
  introduction: [
    "I am a fourth-year undergraduate student passionate about game development, with a particular interest in creating diverse and engaging experiences for players. I am curious about what motivates players, how they perceive and interact with game elements, and how those insights translate into practical design decisions and solid technical implementation.",
    "As a gamer myself, I am drawn to the subtle details that shape player experience — from visual and audio feedback to responsive mechanics and small interactions. Through hands-on projects, playtesting, feedback, and collaboration, I continuously refine both my game design thinking and engineering skills.",
  ],
  socials: [
    {
      name: "ITCH.IO",
      label: "tooslothfultocode.itch.io",
      url: "https://tooslothfultocode.itch.io/",
      accent: "#FA5C5C",
    },
    {
      name: "GITHUB",
      label: "github.com/LeeMinhPhuowng",
      url: "https://github.com/LeeMinhPhuowng/",
      accent: "#FFD700",
    },
    {
      name: "FACEBOOK",
      label: "facebook.com/slothprofessor",
      url: "https://facebook.com/slothprofessor/",
      accent: "#5C94FC",
    },
    {
      name: "TIKTOK",
      label: "@lee.minh.phuowng",
      url: "https://tiktok.com/@lee.minh.phuowng",
      accent: "#25F4EE",
    },
  ],
};

export const projects = [
  {
    id: "animal-sort",
    title: "Animal Sort",
    period: "2026 - Present",
    badge: "SEEExIEC 2026 FINALIST",
    badgeColor: "#FFD700",
    genre: "3D Mobile Puzzle",
    platform: "Android / Web",
    teamSize: "Team of 4",
    tagline: "Connect. Sort. Gather the animals.",
    description:
      "Grid-based sorting puzzle where players place mixed-animal dishes onto a 2D board to trigger automatic sorting chain reactions. Consolidating 6 identical animals onto a single dish completes and clears it from the board.",
    highlights: [
      {
        title: "Progression",
        detail:
          "A sense of progression as players advance through increasingly challenging levels, with periodic difficulty relief to help them adapt, reinforce their skills, and prepare for greater challenges ahead.",
      },
      {
        title: "Accomplishment",
        detail:
          "A sense of achievement and satisfaction from successfully organizing animal dishes, completing sorting objectives, and clearing the board.",
      },
      {
        title: "Creative Problem-Solving & Feedback",
        detail:
          "Encouraging experimentation with different placement strategies, allowing players to observe automatic sorting reactions and discover satisfying chain reactions through their decisions.",
      },
      {
        title: "Ownership & Collection",
        detail:
          "A sense of ownership and fulfillment as players expand their collection by unlocking new animal varieties throughout their progression.",
      },
      {
        title: "Curiosity & Discovery",
        detail:
          "Sparking curiosity through the introduction of new gameplay mechanics and puzzle variations, encouraging players to explore unfamiliar sorting possibilities and discover new ways to approach challenges.",
      },
      {
        title: "Relaxation",
        detail:
          "A casual, low-pressure gameplay experience that allows players to unwind at their own pace while enjoying simple interactions and satisfying sorting reactions.",
      },
    ],
    tech: ["Unity", "C#", "3D Puzzle", "Android", "WebGL"],
    cover: animalSortImg,
    itchUrl: "https://tooslothfultocode.itch.io/animal-sort",
    demoUrl:
      "https://drive.google.com/file/d/1vudraZnUE6Vh_XzOJt1tawpETZ3coKE6/view?usp=sharing",
    playableInBrowser: true,
    featured: true,
  },
  {
    id: "fantasy-survivors",
    title: "Fantasy Survivors",
    period: "2025 - 2026",
    badge: "FEATURED CV PROJECT",
    badgeColor: "#FF6B6B",
    genre: "2D Pixel Top-down Survival",
    platform: "Android / PC",
    teamSize: "Team of 2",
    tagline: "Become a knight, mage, or archer and survive procedural dungeons.",
    description:
      "Explore procedurally generated dungeons, defeat relentless enemy waves, manage auto-attacking weapons in a grid inventory, collect EXP, and choose augments to evolve your loadout. Gold and Diamonds power meta-progression.",
    highlights: [
      {
        title: "Accomplishment",
        detail:
          "A growing sense of power as players collect EXP, level up, and make strategic augment choices to strengthen their builds and overcome increasingly challenging enemy waves.",
      },
      {
        title: "Creative Buildcrafting & Feedback",
        detail:
          "Encouraging experimentation with weapon combinations, grid inventory arrangements, and augments to develop unique builds and discover effective combat strategies through gameplay feedback.",
      },
      {
        title: "Curiosity & Discovery",
        detail:
          "Sparking curiosity as players explore procedurally generated dungeons and uncover new ways to shape their loadout.",
      },
      {
        title: "Anticipation",
        detail:
          "Building anticipation and reward as players evolve weapons to their final stages, unlocking distinctive visual transformations and powerful abilities.",
      },
      {
        title: "Loss & Avoidance",
        detail:
          "Creating survival tension through relentless enemy encounters, pushing players to make strategic decisions, adapt their builds, and survive against overwhelming odds.",
      },
    ],
    tech: ["Unity", "C#", "2D Pixel Art", "Survival", "Procedural"],
    cover: fantasySurvivorsImg,
    coverClass: "object-cover object-center pixelated",
    itchUrl: "https://tooslothfultocode.itch.io/fantasy-survivors",
    demoUrl:
      "https://drive.google.com/file/d/1Hq9e_mPHwy8uUTUXdGPtdZbapRxUICtp/view?usp=sharing",
    playableInBrowser: false,
    featured: true,
  },
  {
    id: "puzzle-online",
    title: "Puzzle Online",
    period: "2026",
    badge: "MULTIPLAYER",
    badgeColor: "#4ADE80",
    genre: "Multiplayer Jigsaw Puzzle",
    platform: "PC / Online",
    teamSize: "Indie Release",
    tagline: "Play jigsaw puzzle with friends.",
    description:
      "A collaborative jigsaw puzzle experience built for playing together with friends, featuring synchronized piece placement and accessible casual controls.",
    highlights: [
      {
        title: "Social Relatedness",
        detail:
          "Fostering shared enjoyment as friends collaborate on the same jigsaw board in real time, coordinate placements, and celebrate completing the image together.",
      },
      {
        title: "Accomplishment",
        detail:
          "Delivering a steady sense of satisfaction as scattered pieces snap into place and the full artwork gradually takes shape.",
      },
      {
        title: "Creativity & Feedback",
        detail:
          "Supporting flexible solving approaches—whether building borders first or grouping by color and pattern—backed by crisp piece-snapping feedback.",
      },
      {
        title: "Relaxation",
        detail:
          "A welcoming, low-pressure multiplayer space where players can unwind, chat, and solve puzzles together at their own pace.",
      },
    ],
    tech: ["Unity", "C#", "Puzzle", "Multiplayer"],
    cover: puzzleOnlineImg,
    coverClass: "object-contain bg-[#fefeea] p-3",
    itchUrl: "https://tooslothfultocode.itch.io/puzzle-online",
    demoUrl: null,
    playableInBrowser: false,
    featured: false,
  },
  {
    id: "capis-adventure",
    title: "Capi's Adventure",
    period: "2024",
    badge: "2024 - FIRST EVER PROJECT",
    badgeColor: "#38BDF8",
    genre: "2D Pixel Platformer",
    platform: "Windows",
    teamSize: "Solo Project",
    tagline: "A 5-level 2D pixel-art capybara platformer.",
    description:
      "My very first game project, built in 2024 while learning core 2D game development fundamentals. Play as a capybara escaping the forest across 5 handcrafted pixel-art stages using rock-throwing combat and an energy-charged speed & jump boost.",
    highlights: [
      {
        title: "Accomplishment",
        detail:
          "Building a clear sense of skill mastery as players learn tight platforming controls, overcome escalating obstacles, and clear all 5 handcrafted stages.",
      },
      {
        title: "Empowerment",
        detail:
          "Combining rock-throwing combat with an energy-charged speed and jump boost so players can approach enemies and parkour gaps in expressive, responsive ways.",
      },
      {
        title: "Anticipation",
        detail:
          "Charging the energy bar creates deliberate timing decisions, rewarding players who save their full-energy boost for high jumps and tight sequences.",
      },
      {
        title: "Risk & Avoidance",
        detail:
          "Classic platformer tension through hazards, precision leaps, and enemy encounters that reward careful timing and quick recovery.",
      },
    ],
    tech: ["Unity", "C#", "2D Platformer", "Aseprite"],
    cover: capisAdventureImg,
    coverClass: "object-cover object-center pixelated",
    itchUrl: "https://tooslothfultocode.itch.io/capisadventure",
    demoUrl: null,
    playableInBrowser: false,
    featured: false,
  },
];

export const skillGroups = [
  {
    category: "UNITY ENGINE",
    accent: "#FFD700",
    summary: "Experienced in developing 2D and 3D PC/mobile games using Unity.",
    tags: ["Unity 2D", "Unity 3D", "Mobile & PC Builds", "WebGL", "Gameplay Systems"],
  },
  {
    category: "PROGRAMMING",
    accent: "#4ADE80",
    summary: "Knowledge of multiple programming languages, DSA, OOP, and design patterns.",
    tags: ["C#", "OOP", "Data Structures", "Algorithms", "Design Patterns"],
  },
  {
    category: "TOOLS & WORKFLOW",
    accent: "#38BDF8",
    summary: "Version control, collaborative workflows, and pixel art asset creation.",
    tags: ["Git", "GitHub", "Aseprite", "Playtesting", "Game Design"],
  },
];

export const certifications = [
  {
    year: "2026",
    title: "SEEExIEC Game Challenge 2026 — Finalist & Participation",
    issuer: "SEEExIEC Game Challenge",
    highlight: true,
  },
  {
    year: "2024",
    title: "Applications of Algorithm Certification",
    issuer: "Co-organized by PTIT and Samsung Electronics",
    highlight: false,
  },
  {
    year: "2024",
    title: "Complete C# Unity Game Developer 3D",
    issuer: "Udemy",
    highlight: false,
  },
  {
    year: "2024",
    title: "Complete C# Unity Game Developer 2D",
    issuer: "Udemy",
    highlight: false,
  },
  {
    year: "2023",
    title: "TOEIC Listening & Reading — 870 / 990",
    issuer: "ETS / IIG",
    highlight: false,
  },
];
