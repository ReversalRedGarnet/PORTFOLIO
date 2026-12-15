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

// The Rotaract club's name, used in volunteering.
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
      link: { label: "About the Yumi Rise Collective", url: "https://www.pisfcc.org/yumirise" }
    },
    {
      name: "Youth Leader Fund for a World without Nuclear Weapons, Pacific Edition",
      org: "UNRCPD with the Pacific Islands Forum Secretariat",
      dates: "2026",
      text: "Selected as one of ten young Pacific leaders for the programme marking the 40th anniversary of the Treaty of Rarotonga. Disarmament training, and contributing to the youth-led Youth Guide for a Nuclear-Free Pacific. With the cohort, took part in the anniversary week in Suva in December 2026, including the Second Meeting of States Parties and the commemoration at the Pacific Islands Forum Secretariat.",
      link: { label: "Cohort coverage: PINA, 9 December 2026", url: "https://pina.com.fj/2026/12/09/forum-sg-waqa-warns-of-rising-nuclear-threats-calls-for-stronger-pacific-commitment-to-nuclear-free-region/" }
    },
    {
      name: "COP31",
      dates: "November 2026",
      text: "Attended COP31 in Antalya, Türkiye, with the Yumi Rise Collective, on a Solomon Islands party overflow badge. Sat in on mitigation, adaptation and finance sessions to understand where the Pacific stands in the negotiations, helped film short videos, and met young people from Europe, Africa and the Caribbean to build youth networks."
    }
  ],

  /* ---------- VOLUNTEERING ----------
     Shown inside the Advocacy section, under its own subheading.
  */
  volunteering: [
    { role: "Social Media Coordinator (2026 to 2027 term)", org: ROTARACT_CLUB_NAME, dates: "2023 to present",
      text: "Volunteering with the club since 2023. Inducted as a member in 2024 and now on the executive board, helping plan the club's activities and make decisions, especially on how the club promotes itself and its events." },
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
     Fields: id, name, status, summary, builtWith[], links[{label,url}]
     Optional:
       images[]  pictures shown in the card. Each one:
                 { src: full-size picture, thumb: small version for the card,
                   width and height of the thumb, alt: what the picture shows }
                 Make the files with tools/resize-images.ps1 (see README); it prints these lines.
                 Paths are written from the site root; the script fixes them for the lens folders.
                 Pictures sit in an 8:5 box, cropped to fit: one fills it, two sit side
                 by side, three or four make a 2 x 2 grid.
       set       pictures that belong together, such as a carousel. The card shows a
                 "See more" link that opens them in a dialog, three to a row:
                 { label: what the set is (names the dialog for screen readers, not shown),
                   images: [ same shape as images ] }
       more      one extra full-size picture, reached by a "More screenshots" link under the
                 card's picture: { src: full-size picture, alt: what it shows }
       story[]   short paragraphs, shown in the card under a "How I built it" toggle.
  */
  projects: [
    {
      id: "sipastpapers",
      name: "SIPastPapers",
      status: "Live",
      summary: "An independent, student-run archive of 290+ verified Solomon Islands national exam papers across three exam levels. I designed the database, the ingestion workflow and the public site, and verify papers with teachers and education officers. Not affiliated with the Ministry or any government body.",
      images: [
        { src: "assets/img/sipastpapers-home.jpg", thumb: "assets/img/sipastpapers-home-thumb.jpg", width: 800, height: 500, alt: "The SI National Exam Archive (SIPastPapers) homepage, with a notice that it holds past papers only and is not affiliated with the Government of Solomon Islands, a search form, links to browse by exam level, and a list of recently added papers." }
      ],
      more: { src: "assets/img/sipastpapers-browse.jpg", alt: "The Form 5 / Year 11 page for 2024 in the SI National Exam Archive, listing nine subjects with their paper counts and a button to download all 19 papers." },
      story: [
        "Past national exam papers in Solomon Islands were scattered across schools, teachers and photocopies, and students who had none had no fair way to practise.",
        "I built an archive where anyone can browse and download them for free. Papers are verified with teachers and education officers before they go up, and each paper's source is recorded.",
        "I designed the database, the ingestion workflow and the public site. Papers are added with a command-line tool on my own machine, so there is no admin login on the live site to attack. The PDFs are stored on Cloudflare R2 and the data in PostgreSQL.",
        "The site is independent and clearly says it is not a government site. Students are using it during exam season."
      ],
      builtWith: ["Next.js", "TypeScript", "PostgreSQL", "Cloudflare R2", "Vercel"],
      links: [
        { label: "Visit the site", url: "https://sipastexams.com" },
        { label: "Code", url: "https://github.com/ReversalRedGarnet/SIPastPapers" }
      ]
    },
    {
      id: "ripple",
      name: "Ripple",
      status: "2nd place, Pacific Dataviz 2026",
      summary: "An interactive data story comparing six cyclones (2015 to 2024) across Solomon Islands, Vanuatu, Fiji and Tonga, tracing recovery through Pacific Data Hub indicators such as people affected, crops, power and tourism. The Challenge is run by the Pacific Community (SPC).",
      images: [
        { src: "assets/img/ripple-cyclone-pam-map.jpg", thumb: "assets/img/ripple-cyclone-pam-map-thumb.jpg", width: 800, height: 500, alt: "Ripple's 'Follow Cyclone Pam' step: a map of Solomon Islands and Vanuatu marking where Pam passed on 12 March 2015, beside a slider to move the storm and a note on its impact in Solomon Islands." }
      ],
      more: { src: "assets/img/ripple-opening.jpg", alt: "Ripple's opening screen: a short poem in italics, beginning 'As an Islander, you grew up beneath the sun', over a faint map of the Pacific." },
      story: [
        "Ripple compares six tropical cyclones from 2015 to 2024 across Solomon Islands, Vanuatu, Fiji and Tonga, following what happened to people, crops, power and tourism after each storm.",
        "I cleaned the Pacific Data Hub figures with a Python pipeline and built the story in React and D3. Where a figure was never reported, the site says so instead of estimating it.",
        "The idea behind it, from my acceptance speech: climate change does not create inequality, but rather it repeats it.",
        "It placed 2nd in the Pacific Youth interactive category of the 2026 Pacific Dataviz Challenge. I later presented it at the Pacific Information Systems Workshop in Apia, Samoa, in November 2026."
      ],
      builtWith: ["React", "D3", "Python"],
      links: [
        { label: "Open Ripple", url: "https://aziel-orihao-ripple.vercel.app" },
        { label: "Code", url: "https://github.com/Aziel-Orihao/Ripple" }
      ]
    },
    {
      id: "rotaract-graphics",
      name: "Rotaract graphics",
      status: "Design work",
      summary: "A club meeting poster, a World Polio Day poster and a nine-card breast cancer myth vs fact carousel, made for the club's social media.",
      builtWith: ["Canva", "SVG", "Fredoka and Nunito fonts"],
      links: [],
      images: [
        { src: "assets/img/rotaract-club-meeting.jpg", thumb: "assets/img/rotaract-club-meeting-thumb.jpg", width: 600, height: 750, alt: "Rotaract Club of Honiara SI poster for a club meeting, open to all who are interested, on Tuesday 10 November 2026 from 5:30 PM to 7:00 PM at Mbua Valley School. A photo at the top shows people sitting at desks in a classroom, and the club's handle, @rotaractclubofhoniarasi, runs along the bottom." },
        { src: "assets/img/rotaract-polio-day.jpg", thumb: "assets/img/rotaract-polio-day-thumb.jpg", width: 600, height: 750, alt: "Rotaract Club of Honiara SI poster for World Polio Day, 24 October, headlined 'A World Free of Polio.' It says Rotary and Rotaract have a long history of supporting the global effort to eradicate polio, and recognises the importance of vaccination, community awareness and continued global efforts. It ends: 'Every child deserves the chance to grow up free from polio.'" }
      ],
      set: {
        label: "Breast cancer myth vs fact carousel, 9 cards",
        images: [
          { src: "assets/img/rotaract-breast-cancer-01-cover.jpg", thumb: "assets/img/rotaract-breast-cancer-01-cover-thumb.jpg", width: 400, height: 500, alt: "Cover card of the Rotaract Club of Honiara SI breast cancer carousel: 'Breast cancer: myth vs fact. Let's separate the facts from the rumours.'" },
          { src: "assets/img/rotaract-breast-cancer-02-myth-always-a-lump.jpg", thumb: "assets/img/rotaract-breast-cancer-02-myth-always-a-lump-thumb.jpg", width: 400, height: 500, alt: "Myth: breast cancer always causes a lump. Fact: a lump is one possible sign; breast cancer can also cause skin dimpling, nipple changes or unusual discharge. Get new or unusual breast changes checked." },
          { src: "assets/img/rotaract-breast-cancer-03-myth-painless-means-harmless.jpg", thumb: "assets/img/rotaract-breast-cancer-03-myth-painless-means-harmless-thumb.jpg", width: 400, height: 500, alt: "Myth: if it doesn't hurt, it's harmless. Fact: breast cancer lumps can be painless, so don't wait for pain before seeking medical advice about an unusual change." },
          { src: "assets/img/rotaract-breast-cancer-04-myth-family-history-only.jpg", thumb: "assets/img/rotaract-breast-cancer-04-myth-family-history-only-thumb.jpg", width: 400, height: 500, alt: "Myth: only people with a family history get breast cancer. Fact: anyone can develop breast cancer, and many people diagnosed have no known family history." },
          { src: "assets/img/rotaract-breast-cancer-05-myth-only-women.jpg", thumb: "assets/img/rotaract-breast-cancer-05-myth-only-women-thumb.jpg", width: 400, height: 500, alt: "Myth: only women get breast cancer. Fact: men can also develop breast cancer, although it is much less common." },
          { src: "assets/img/rotaract-breast-cancer-06-myth-too-young.jpg", thumb: "assets/img/rotaract-breast-cancer-06-myth-too-young-thumb.jpg", width: 400, height: 500, alt: "Myth: I'm too young to worry about breast changes. Fact: breast awareness has no age limit; know what is normal for your body and have any unusual change checked by a health professional." },
          { src: "assets/img/rotaract-breast-cancer-07-myth-every-lump-is-cancer.jpg", thumb: "assets/img/rotaract-breast-cancer-07-myth-every-lump-is-cancer-thumb.jpg", width: 400, height: 500, alt: "Myth: every breast lump means cancer. Fact: most breast changes are not cancer, but a new or unusual change should be assessed by a health professional." },
          { src: "assets/img/rotaract-breast-cancer-08-myth-nothing-can-be-done.jpg", thumb: "assets/img/rotaract-breast-cancer-08-myth-nothing-can-be-done-thumb.jpg", width: 400, height: 500, alt: "Myth: there's nothing that can be done about breast cancer. Fact: treatment is available, and timely assessment, diagnosis and care can improve the chance of better outcomes." },
          { src: "assets/img/rotaract-breast-cancer-09-notice-a-change.jpg", thumb: "assets/img/rotaract-breast-cancer-09-notice-a-change-thumb.jpg", width: 400, height: 500, alt: "Closing card: 'Notice a change? Don't ignore it.' Any unusual change does not automatically mean cancer, but it should be checked by a health professional. 'Learn. Share. Support. Seek advice.'" }
        ]
      }
    },
    {
      id: "usedlaptopcheck",
      name: "UsedLaptopCheck",
      status: "Open source",
      summary: "A read-only Windows PowerShell script that buyers can run on a second-hand laptop in the shop to check its health before they pay.",
      images: [
        { src: "assets/img/usedlaptopcheck-report.jpg", thumb: "assets/img/usedlaptopcheck-report-thumb.jpg", width: 800, height: 500, alt: "A sample UsedLaptopCheck report with made-up results for a Lenovo ThinkPad T470. The verdict reads 'OK, use this to haggle': no deal-breakers and four issues that lower the value. Below it are seven items that could not be checked without Administrator, then cards to haggle on, for battery health at 58% and the Windows 11 upgrade." }
      ],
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
      images: [
        { src: "assets/img/si-atlas-map.jpg", thumb: "assets/img/si-atlas-map-thumb.jpg", width: 800, height: 500, alt: "SI Atlas's 'Find a school in Solomon Islands' page, with a banner saying it is a prototype and not an MEHRD service. A search box sits above a list of 188 schools, each showing its province, level, who runs it and its sources, beside a map of Solomon Islands with pins for the schools." }
      ],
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
      images: [
        { src: "assets/img/gridkeep-plan.jpg", thumb: "assets/img/gridkeep-plan-thumb.jpg", width: 800, height: 500, alt: "Gridkeep's floor plan of the Commons room: 21 PCs laid out in rows of five, a staff office with three staff desks and a printer, a study nook, the entrance and two group rooms." }
      ],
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
      images: [
        { src: "assets/img/hazard-warning-replay.jpg", thumb: "assets/img/hazard-warning-replay-thumb.jpg", width: 800, height: 500, alt: "The Tropical Cyclone Maila replay report: a table of the 21 reconstructed warnings, #2 to #22, issued from 5 to 11 April 2026 in Solomon Islands time. Each row shows whether the warning is confirmed, interpolated or illustrative, its category, severity, the provinces named, its lifecycle state and whether it would trigger a send." }
      ],
      builtWith: ["Node.js", "Turf.js", "Vitest"],
      links: [
        { label: "Code", url: "https://github.com/ReversalRedGarnet/SI-Hazard-Warning" }
      ]
    }
  ]
};
