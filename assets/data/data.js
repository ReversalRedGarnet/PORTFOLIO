/*
  ALL THE CONTENT LIVES HERE.
  Edit this one file to change what the site says. The page layout (app.js, style.css)
  never needs to change for ordinary updates.

  How the "lenses" work
  - The name, headline and intro (in person) are the same on every view.
  - Each lens (all, web, design, it, climate) is a preset. It picks:
      focus     one short line shown under the intro (leave it out for none)
      featured  which projects come first
      services  the order of the services
      sections  which sections appear, and in what order
  - The hero (name, headline, intro, focus, buttons) is always first.
    Contact is always last.
  - A section that a lens does not list is not shown on that view.
  - Projects a lens does not feature still appear, lower down under "More of my work".
  - The root page (index.html) shows the "all" lens. The folders web/, design/, it/ and
    climate/ each hold a tiny page that loads the same code with a different lens, so each
    link can have its own preview text when shared.

  Section names you can use in "sections":
    work, experience, education, training, advocacy, press, services, about, contact
*/

// The Rotaract club's name, used in volunteering and in the graphics project.
var ROTARACT_CLUB_NAME = "Rotaract Club of Honiara";

window.PORTFOLIO = {
  person: {
    name: "Aziel Orihao",
    fullName: "Aziel Douglas Orihao",
    location: "Honiara, Solomon Islands",
    email: "dorihaop@gmail.com",
    github: "https://github.com/Aziel-Orihao",
    // Shared by every view. Do not move these into a lens.
    headline: "I build websites, tools and data stories from Honiara.",
    intro: "I'm a software engineering student at the University of the South Pacific and an ICT intern with the Solomon Islands Government. I run an archive of 290+ verified Solomon Islands exam papers, and my cyclone data story placed 2nd for Pacific Youth at the 2026 Pacific Dataviz Challenge.",
    about: [
      "I'm Aziel Douglas Orihao, from Solomon Islands. I hold a Diploma in Information Systems from the University of the South Pacific and I'm studying part-time towards a Bachelor of Software Engineering, while interning in ICT with the Solomon Islands Government.",
      "Outside work I'm part of the inaugural Yumi Rise Collective cohort for Pacific climate justice and the Youth Leader Fund's Pacific Edition. I like building things people here actually use, and I'm happy to learn whatever a job needs."
    ]
  },

  /* ---------- SECTION HEADINGS ---------- */
  sectionTitles: {
    work: "My work",             // used on the "all" view
    featuredWork: "Featured work", // used on every other view
    moreWork: "More of my work",
    experience: "Experience",
    education: "Education",
    training: "Courses completed",
    advocacy: "Advocacy",
    volunteering: "Volunteering",  // subheading inside Advocacy
    press: "In the news",
    services: "What I can do for you",
    about: "About me",
    contact: "Get in touch"
  },

  /* ---------- LENSES ----------
     path:  the folder for this view ("" for the root page)
     title: used in the browser tab, after the name
  */
  lenses: {
    all: {
      path: "",
      label: "Everything",
      title: "Portfolio",
      cta: "Get in touch",
      mailSubject: "Hello from your portfolio",
      featured: ["sipastpapers", "ripple", "rotaract-graphics", "usedlaptopcheck", "si-atlas", "gridkeep", "hazard-warning"],
      services: ["websites", "dataviz", "design", "it"],
      sections: ["work", "experience", "advocacy", "press", "services", "education", "training", "about", "contact"]
    },
    web: {
      path: "web/",
      label: "Web",
      title: "Websites and web apps",
      focus: "This version focuses on websites and web apps.",
      cta: "Talk about a website",
      mailSubject: "Website enquiry",
      featured: ["sipastpapers", "ripple", "si-atlas", "gridkeep"],
      services: ["websites", "dataviz", "it", "design"],
      sections: ["work", "services", "experience", "press", "education", "about", "contact"]
    },
    design: {
      path: "design/",
      label: "Design",
      title: "Graphics and content",
      focus: "This version focuses on posters, social media graphics and video.",
      cta: "Talk about a design",
      mailSubject: "Design enquiry",
      featured: ["rotaract-graphics", "ripple", "sipastpapers"],
      services: ["design", "websites", "dataviz", "it"],
      sections: ["work", "services", "advocacy", "press", "about", "contact"]
    },
    it: {
      path: "it/",
      label: "IT",
      title: "IT support and tools",
      focus: "This version focuses on IT support, set-up and scripting.",
      cta: "Ask about IT support",
      mailSubject: "IT support enquiry",
      featured: ["usedlaptopcheck", "hazard-warning", "gridkeep", "sipastpapers"],
      services: ["it", "websites", "dataviz", "design"],
      sections: ["experience", "work", "training", "services", "education", "about", "contact"]
    },
    climate: {
      path: "climate/",
      label: "Climate",
      title: "Climate and advocacy",
      focus: "This version focuses on climate justice, advocacy and the data behind it.",
      cta: "Talk about climate work",
      mailSubject: "Climate and advocacy enquiry",
      featured: ["ripple", "hazard-warning", "si-atlas"],
      services: ["dataviz", "websites", "design", "it"],
      sections: ["press", "work", "advocacy", "services", "experience", "about", "contact"]
    }
  },

  /* ---------- EXPERIENCE ---------- */
  experience: [
    {
      role: "ICT Next Generation Professional Program Intern",
      org: "Solomon Islands Government",
      dates: "June 2026 to present",
      text: "Rotated across the Desktop Support, Client Services and On-Site Support teams, resolving hardware, software and account issues for staff across government ministries. Deployed and configured Windows 11 Enterprise and Citrix desktops, and fixed Active Directory trust-relationship failures to restore domain connectivity."
    },
    {
      role: "Information Technology Intern",
      org: "The University of the South Pacific (Solomon Islands Campus)",
      dates: "February 2025 to June 2026",
      text: "Helpdesk and user support for staff and students, plus troubleshooting and repairing network and hardware faults."
    }
  ],

  /* ---------- EDUCATION ---------- */
  education: [
    { qualification: "Bachelor of Software Engineering", place: "USP Solomon Islands Campus", dates: "Ongoing" },
    { qualification: "Diploma in Information Systems", place: "USP Solomon Islands Campus", dates: "2025 to 2026" },
    { qualification: "Certificate in Computing", place: "USP Solomon Islands Campus", dates: "2024 to 2025" }
  ],

  /* ---------- TRAINING ----------
     Completed courses, not certifications.
  */
  training: [
    { course: "CompTIA Network+ (N10-009) full course and practice exam", provider: "Udemy Business, via the ICT Next Gen Program", date: "October 2026" },
    { course: "The Complete Cyber Security Course: End Point Protection", provider: "Udemy Business", date: "October 2026" },
    { course: "IT Support and Service Desk crash course", provider: "Udemy Business", date: "October 2026" }
  ],

  /* ---------- ADVOCACY ----------
     link is optional: { label, url }
  */
  advocacy: [
    {
      name: "Yumi Rise Collective",
      org: "Inaugural Pacific Climate Justice Leadership Cohort",
      dates: "April to November 2026",
      text: "Selected as one of 12 inaugural Pacific climate justice leaders in a nine-month programme run by Pacific Islands Students Fighting Climate Change (PISFCC), focused on climate justice, advocacy and youth-led action across the Pacific.",
      link: { label: "About the Yumi Rise Collective", url: "https://www.pisfcc.org/yrc" }
    },
    {
      name: "Youth Leader Fund for a World without Nuclear Weapons, Pacific Edition",
      org: "UNRCPD with the Pacific Islands Forum Secretariat",
      dates: "2026",
      text: "Selected as one of ten young Pacific leaders for the programme marking the 40th anniversary of the Treaty of Rarotonga. Disarmament training, and contributing to the youth-led Youth Guide for a Nuclear-Free Pacific."
    },
    // TO CONFIRM: Aziel will confirm the wording of this COP31 entry.
    {
      name: "COP31",
      dates: "November 2026",
      text: "Attended COP31."
    }
  ],

  /* ---------- VOLUNTEERING ----------
     Shown inside the Advocacy section, under its own subheading.
  */
  volunteering: [
    { role: "Social Media Coordinator (2026 to 2027 term)", org: ROTARACT_CLUB_NAME, dates: "Member since January 2024" },
    { role: "Online volunteer", org: "The Big Listen global campaign, UN Secretariat on Youth, Peace and Security", dates: "December 2025 to January 2026" },
    { role: "Volunteer", org: "Taep fo Laef programme, Blind and Visually Impaired People of the Solomon Islands", dates: "August to December 2024" }
  ],

  /* ---------- PRESS ----------
     Link out with one line in my own words. Never copy article text.
  */
  press: [
    {
      outlet: "Solomon Times",
      date: "19 October 2026",
      title: "Solomon Islands Entrant Wins Pacific Dataviz Prize for Cyclone Visualisation",
      url: "https://www.solomontimes.com/news/solomon-islands-entrant-wins-pacific-dataviz-prize-for-cyclone-visualisation/13316",
      note: "News coverage of Ripple placing 2nd for Pacific Youth at the 2026 Pacific Dataviz Challenge."
    },
    {
      outlet: "Tavuli News",
      date: "19 October 2026",
      title: "Solomon Islands data storyteller wins prize for cyclone visualisation",
      url: "https://www.tavulinews.com.sb/solomon-islands-data-storyteller-pacific-dataviz-award/",
      note: "News coverage of Ripple placing 2nd for Pacific Youth at the 2026 Pacific Dataviz Challenge."
    }
  ],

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
      summary: "An independent, student-run archive of 290+ verified Solomon Islands national exam papers across three exam levels. I designed the database, the ingestion workflow and the public site, and verify papers with teachers and education officers. Not affiliated with the Ministry or any government body.",
      builtWith: ["Next.js", "TypeScript", "PostgreSQL", "Cloudflare R2", "Vercel"],
      links: [
        { label: "Visit the site", url: "https://sipastexams.com" },
        { label: "Code", url: "https://github.com/ReversalRedGarnet/SIPastPapers" }
      ]
    },
    {
      id: "ripple",
      name: "Ripple",
      status: "2nd place, Pacific Youth (Interactive), Pacific Dataviz Challenge 2026",
      summary: "An interactive data story comparing six cyclones (2015 to 2024) across Solomon Islands, Vanuatu, Fiji and Tonga, tracing recovery through Pacific Data Hub indicators such as people affected, crops, power and tourism. The Challenge is run by the Pacific Community (SPC).",
      builtWith: ["React", "D3", "Python"],
      links: [
        { label: "Open Ripple", url: "https://aziel-orihao-ripple.vercel.app" },
        { label: "Code", url: "https://github.com/Aziel-Orihao/Ripple" }
      ]
    },
    {
      id: "rotaract-graphics",
      name: ROTARACT_CLUB_NAME + " graphics",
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
