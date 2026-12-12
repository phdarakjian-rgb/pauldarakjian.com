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
  /* Strictly Business — hidden for now. Remove the comment markers to show it again.
  {
    title: "Strictly Business",
    type: "Board game",
    start: "2024-09",
    end: "2026-06",
    dek: "A business strategy board game. I took it from the first idea through design and playtesting, worked with a manufacturer on production, and pitched it.",
    href: ""
  }
  */
];
