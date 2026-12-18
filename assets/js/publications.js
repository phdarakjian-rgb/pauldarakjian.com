/*
  PUBLICATION INDEX
  -----------------
  Every listing on the site (homepage, Research, Essays) is built from this list.
  To publish something new, add one entry and push.

  section   "research" or "essays"
  category  Grouping label shown on the listing (e.g. "Industrial Strategy", "Equity Research")
  date      "YYYY-MM" (or "YYYY-MM-DD"); listings sort newest first
  href      Path from the site root to the publication page or PDF
  cover     Path from the site root to the cover photograph (used for the featured slot)
  featured  true for the one publication shown in the homepage feature
*/
window.PUBLICATIONS = [
  {
    title: "The Infrastructure of the Digital Age",
    subtitle: "Building for a Future We Cannot Fully Predict",
    dek: "What data centers are, why we are building so many, and what the investment means for the economy, local communities, electricity and water, and America's position against the rest of the world.",
    section: "research",
    category: "Technology & Infrastructure",
    date: "2026-11",
    href: "assets/pdf/Darakjian-Infrastructure-of-the-Digital-Age.pdf",
    pdf: true,
    pages: 12,
    cover: "assets/img/infrastructure-digital-age-cover.jpg"
  },
  {
    title: "Information and Execution",
    subtitle: "Turning Knowledge into Favorable Action",
    dek: "A look into why having more information doesn't necessarily make us better decision-makers, and how curiosity, creativity, and openness can help us navigate uncertainty, solve problems, and turn knowledge into favorable action.",
    section: "essays",
    category: "Decision-Making",
    date: "2026-10",
    href: "assets/pdf/Darakjian-Information-and-Execution.pdf",
    pdf: true,
    pages: 4,
    cover: "assets/img/information-and-execution-cover.jpg"
  },
  {
    title: "The Inheritance of Human Experience",
    subtitle: "The Practical and Philosophical Value of History",
    dek: "A case for why knowing history, our own family's and humanity's, makes us better at thinking, planning and making decisions, and how it helps us imagine the future and spot what others missed.",
    section: "essays",
    category: "History",
    date: "2026-10",
    href: "assets/pdf/Darakjian-The-Inheritance-of-Human-Experience.pdf",
    pdf: true,
    pages: 3,
    cover: "assets/img/inheritance-of-human-experience-cover.jpg"
  },
  {
    title: "Lebanon: Eight Decades of Economic and Political Transformation",
    subtitle: "Power, Capital, War, and the Political Economy of a Nation, 1943\u20132026",
    dek: "An attempt to create the most comprehensive account of how Lebanon went from a liberal commercial economy at independence to the financial collapse of 2019, and what has followed: the war years, reconstruction finance, the banks and the central bank, Hezbollah's influence, and how Lebanese society has adapted.",
    section: "research",
    category: "Political Economy",
    date: "2026-12-12",
    href: "assets/pdf/Darakjian-Lebanon-Eight-Decades.pdf",
    pdf: true,
    pages: 165,
    cover: "assets/img/lebanon-eight-decades-cover.jpg"
  },
  {
    title: "From Silicon Valley to the Factory Floor",
    subtitle: "Can startups rebuild America's industrial edge?",
    dek: "Where America's new industrial startups are succeeding, what lets them grow, and a four-question test (buyer, price, capability, quantity) for deciding where America should build, where government should buy, and where it should trade.",
    section: "research",
    category: "Industry & Geopolitics",
    date: "2026-11-04",
    href: "assets/pdf/Darakjian-From-Silicon-Valley-to-the-Factory-Floor.pdf",
    pdf: true,
    pages: 9,
    cover: "assets/img/sv-factory-floor-cover.jpg",
    featured: true
  }

  /* Template — copy, fill in, and add a comma after the entry above.
     For a PDF, put the file in assets/pdf/ and set pdf: true.
  ,{
    title: "",
    subtitle: "",
    dek: "",
    section: "essays",
    category: "",
    date: "2027-01-15",
    href: "assets/pdf/your-file.pdf",
    pdf: true,
    pages: 0,
    cover: "assets/img/your-cover.jpg"
  }
  */
];

/*
  PROJECTS
  --------
  Shown on the homepage and the Projects page, newest first (sorted by "start").
  start / end  "YYYY-MM"; leave end empty for ongoing work
  href         Optional link to a project page, PDF or outside site
*/
window.PROJECTS = [
  {
    title: "Strictly Business",
    subtitle: "A Board Game About Business and Investing",
    type: "Board game",
    start: "2026-06",
    end: "2026-06",
    dek: "A board game I designed and produced to make business, investing and personal finance easier to learn. The goal is for people to practice trade-offs, planning, capital allocation, competition, and have fun.",
    href: "assets/pdf/Darakjian-Strictly-Business.pdf",
    pdf: true,
    pages: 1,
    cover: "assets/img/strictly-business-cover.jpg"
  }
];
