/*
  ALL THE CONTENT LIVES HERE.
  Edit this one file to change what the site says. The page layout (app.js, style.css)
  never needs to change for ordinary updates.

  How the "lenses" work
  - Every project and service below is a building block with tags.
  - Each lens (all, web, design, it) is a preset: it picks the headline, the intro text,
    which projects come first, and the order of the services.
  - Projects a lens does not feature still appear, lower down under "More of my work".
  - The root page (index.html) shows the "all" lens. The folders web/, design/ and it/
    each hold a tiny page that loads the same code with a different lens, so each link
    can have its own preview text when shared.
*/

window.PORTFOLIO = {
  person: {
    name: "Aziel Orihao",
    fullName: "Aziel Douglas Orihao",
    location: "Honiara, Solomon Islands",
    email: "dorihaop@gmail.com",
    github: "https://github.com/Aziel-Orihao",
    about: [
      "I'm Aziel, from Solomon Islands. I hold a Diploma in Information Systems from the University of the South Pacific (Solomon Islands campus) and I'm studying part-time towards a Bachelor of Software Engineering. I'm currently an ICT intern in the Solomon Islands government.",
      "I volunteer with the Rotaract Club of Honiara, where I make the posters and social media content. I like building things that people here actually use, and I'm happy to learn whatever a job needs."
    ]
  },

  /* ---------- LENSES ---------- */
  lenses: {
    all: {
      path: "",
      label: "Everything",
      eyebrow: "Portfolio",
      headline: "I build websites, tools and graphics from Honiara.",
      intro: "I'm a software engineering student and ICT intern in Solomon Islands. Below is what I've built, what I can do for you, and how to reach me.",
      cta: "Get in touch",
      mailSubject: "Hello from your portfolio",
      featured: ["sipastpapers", "ripple", "rotaract-graphics", "usedlaptopcheck", "si-atlas", "gridkeep", "hazard-warning"],
      services: ["websites", "dataviz", "design", "it"]
    },
    web: {
      path: "web/",
      label: "Web",
      eyebrow: "Websites and web apps",
      headline: "Fast, simple websites and web apps that stay easy to run.",
      intro: "I build lightweight sites and interactive tools: an exam archive that students use, and a data story that placed 2nd in the Youth Pacific category of the 2026 Pacific Dataviz Challenge.",
      cta: "Talk about a website",
      mailSubject: "Website enquiry",
      featured: ["sipastpapers", "ripple", "si-atlas", "gridkeep"],
      services: ["websites", "dataviz", "it", "design"]
    },
    design: {
      path: "design/",
      label: "Design",
      eyebrow: "Graphics and content",
      headline: "Posters, social media graphics and short videos with a warm, consistent look.",
      intro: "I've made posters, carousels and short videos for the Rotaract Club of Honiara and for small local businesses. I also take event photos and edit them myself.",
      cta: "Talk about a design",
      mailSubject: "Design enquiry",
      featured: ["rotaract-graphics", "ripple", "sipastpapers"],
      services: ["design", "websites", "dataviz", "it"]
    },
    it: {
      path: "it/",
      label: "IT",
      eyebrow: "IT support and tools",
      headline: "Practical IT support: set-up, scripts and checks.",
      intro: "I set up and configure Windows PCs, automate repetitive installs with scripts, and build small tools for checking computers.",
      cta: "Ask about IT support",
      mailSubject: "IT support enquiry",
      featured: ["usedlaptopcheck", "hazard-warning", "gridkeep", "sipastpapers"],
      services: ["it", "websites", "dataviz", "design"]
    }
  },

  /* ---------- SERVICES ---------- */
  services: [
    {
      id: "websites",
      title: "Websites",
      text: "Simple, fast sites for organisations and small businesses. They work well on phones and slow connections and are cheap to keep running."
    },
    {
      id: "dataviz",
      title: "Interactive data stories",
      text: "Turning figures into a page people actually read, with charts, maps and a clear argument."
    },
    {
      id: "design",
      title: "Posters and social media graphics",
      text: "Event posters, carousels and flyers with one consistent look across a campaign. I also take event photos and edit short videos."
    },
    {
      id: "it",
      title: "IT support and set-up",
      text: "Windows PC installation and configuration, scripted app installs, basic diagnostics, and checks before you buy a used laptop."
    }
  ],

  /* ---------- PROJECTS ----------
     Fields: id, name, status, summary, builtWith[], links[{label,url}], images[{src,alt}] (optional)
     To add pictures: put files in assets/img/ and list them under images,
     for example images: [{ src: "assets/img/poster.png", alt: "Describe the picture" }]
     (paths are written from the site root; the script fixes them for the lens folders).
  */
  projects: [
    {
      id: "sipastpapers",
      name: "SIPastPapers",
      status: "Live",
      summary: "An independent, student-run archive of past Solomon Islands national exam papers that anyone can browse and download. It is not affiliated with the Ministry or any government body.",
      builtWith: ["Next.js", "PostgreSQL", "Cloudflare R2", "Vercel"],
      links: [
        { label: "Visit the site", url: "https://sipastexams.com" },
        { label: "Code", url: "https://github.com/ReversalRedGarnet/SIPastPapers" }
      ]
    },
    {
      id: "ripple",
      name: "Ripple",
      status: "2nd place, Youth Pacific, Pacific Dataviz Challenge 2026",
      summary: "An interactive, scroll-driven story of how tropical cyclones have hit Pacific island nations, with nation-by-nation figures on deaths, damage and humanitarian response.",
      builtWith: ["React", "D3"],
      links: [
        { label: "Open Ripple", url: "https://aziel-orihao-ripple.vercel.app" },
        { label: "Code", url: "https://github.com/Aziel-Orihao/Ripple" }
      ]
    },
    {
      id: "rotaract-graphics",
      name: "Rotaract Club of Honiara graphics",
      status: "Design work",
      summary: "Meeting posters, a World Polio Day poster and a nine-card breast cancer myth-versus-fact carousel, all in one warm, phone-readable style with small hand-drawn doodles and the club emblem.",
      builtWith: ["Canva", "SVG", "Fredoka and Nunito fonts"],
      links: [],
      images: []
    },
    {
      id: "usedlaptopcheck",
      name: "UsedLaptopCheck",
      status: "Open source",
      summary: "A read-only Windows PowerShell script that buyers can run on a second-hand laptop in the shop to check its health before they pay.",
      builtWith: ["PowerShell"],
      links: [
        { label: "Code", url: "https://github.com/ReversalRedGarnet/UsedLaptopCheck" }
      ]
    },
    {
      id: "si-atlas",
      name: "SI Atlas",
      status: "Prototype",
      summary: "A searchable directory and map of schools in Solomon Islands. It is the first step towards open, sourced data on public services, with unknown details left blank rather than guessed.",
      builtWith: ["HTML, CSS and JavaScript", "Leaflet", "OpenStreetMap"],
      links: [
        { label: "Code", url: "https://github.com/ReversalRedGarnet/SI-Atlas" }
      ]
    },
    {
      id: "gridkeep",
      name: "Gridkeep",
      status: "Prototype",
      summary: "A floor-plan based tool for inspecting rooms and tracking IT equipment, aimed at schools and small organisations. It runs in the browser with no backend and can be installed as an app.",
      builtWith: ["JavaScript", "Progressive web app"],
      links: [
        { label: "Code", url: "https://github.com/ReversalRedGarnet/Interface-NEXT" }
      ]
    },
    {
      id: "hazard-warning",
      name: "SI Hazard Warning",
      status: "In development",
      summary: "A pipeline that reads official cyclone alerts, works out which Solomon Islands provinces are affected, and prepares SMS warnings. It has been tested by replaying Tropical Cyclone Maila (April 2026). SMS sending still uses a test provider.",
      builtWith: ["Node.js", "Turf.js", "Vitest"],
      links: [
        { label: "Code", url: "https://github.com/ReversalRedGarnet/SI-Hazard-Warning" }
      ]
    }
  ]
};
