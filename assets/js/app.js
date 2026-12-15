/*
  Builds the page from assets/data/data.js.
  Plain JavaScript, no libraries, no build step.

  Which lens is shown?
  1. The page says so: <body data-lens="web"> (web/, design/, it/, climate/ index.html)
  2. On the root page only, a link like index.html?view=design also works.
  3. Otherwise the "all" lens.

  Page order: header, hero, then the sections the lens lists (lens.sections),
  then contact, then the footer. A lagoon strip sits in each gap between sections.

  The file is in blocks:
    1. setup and helpers        5. footer
    2. theme (light/dark)       6. card rows, scroll effects (sticky header, reveal)
    3. header, hero, dot field  7. hidden terminal
    4. sections                 8. lagoon strips
*/
(function () {
  "use strict";

  /* ============ 1. setup and helpers ============ */
  var data = window.PORTFOLIO;
  var app = document.getElementById("app");
  if (!app) return;
  if (!data) {
    app.textContent = "The portfolio data file could not be loaded.";
    return;
  }

  var html = document.documentElement;
  var body = document.body;
  var root = body.getAttribute("data-root") || ""; // "" on the root page, "../" inside lens folders
  var lensKey = body.getAttribute("data-lens") || "all";

  if (!root) {
    var asked = new URLSearchParams(window.location.search).get("view");
    if (asked && Object.prototype.hasOwnProperty.call(data.lenses, asked) && asked !== "all") {
      lensKey = asked;
      body.setAttribute("data-lens", asked);
      document.title = data.person.name + ": " + data.lenses[asked].title;
    }
  }
  if (!Object.prototype.hasOwnProperty.call(data.lenses, lensKey)) lensKey = "all";
  var lens = data.lenses[lensKey];

  // Does the visitor ask for less motion? Then nothing animates.
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // h("p", { class: "x", text: "Hello" }, child, child...) makes an element.
  // Text always goes in with textContent, never as HTML.
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") el.textContent = attrs[k];
        else if (k === "class") el.className = attrs[k];
        else el.setAttribute(k, attrs[k]);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child == null) continue;
      el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return el;
  }

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function lensHref(key) {
    var p = data.lenses[key].path;
    return root + p || "./";
  }

  function externalLink(label, url) {
    return h("a", { href: url, target: "_blank", rel: "noopener noreferrer", text: label });
  }

  /* ============ 2. theme (light/dark) ============
     The script in each index.html <head> has already set data-theme before the page
     was drawn. Here we only switch it and remember the choice.
  */
  var THEME_KEY = "theme";
  var themeButton = null;
  var lagoon = null; // the lagoon strips (block 8), redrawn in the new colours when the theme changes

  function currentTheme() {
    return html.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function setTheme(theme, remember) {
    html.setAttribute("data-theme", theme);
    if (remember) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage blocked: still works for this page */ }
    }
    if (themeButton) {
      var label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("title", label);
    }
    if (lagoon) lagoon.theme();
  }

  function toggleTheme() {
    setTheme(currentTheme() === "dark" ? "light" : "dark", true);
    return currentTheme();
  }

  // If the <head> script did not run for some reason, fall back to dark.
  if (!html.getAttribute("data-theme")) setTheme("dark", false);

  // A half-filled circle icon, drawn with SVG.
  function themeIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var ring = document.createElementNS(ns, "circle");
    ring.setAttribute("cx", "12"); ring.setAttribute("cy", "12"); ring.setAttribute("r", "8.5");
    ring.setAttribute("fill", "none"); ring.setAttribute("stroke", "currentColor"); ring.setAttribute("stroke-width", "1.75");
    var half = document.createElementNS(ns, "path");
    half.setAttribute("d", "M12 3.5a8.5 8.5 0 0 1 0 17z");
    half.setAttribute("fill", "currentColor");
    svg.appendChild(ring);
    svg.appendChild(half);
    return svg;
  }

  /* ============ 3. header and hero ============ */
  var person = data.person;
  var titles = data.sectionTitles;
  var sections = lens.sections || [];
  var mailto = "mailto:" + person.email + "?subject=" + encodeURIComponent(lens.mailSubject || "Hello");

  var frag = document.createDocumentFragment();

  frag.appendChild(h("a", { class: "skip-link", href: "#main", text: "Skip to content" }));

  // header: name on the left; "Views" link and theme button on the right
  themeButton = h("button", { class: "theme-toggle", type: "button" }, themeIcon());
  themeButton.addEventListener("click", toggleTheme);
  setTheme(currentTheme(), false); // sets the button's label

  var header = h("header", { class: "site-header" },
    h("div", { class: "wrap header-row" },
      h("a", { class: "brand", href: lensHref("all"), text: person.name }),
      h("div", { class: "header-tools" },
        h("a", { class: "nav-link", href: "#views", text: "Views" }),
        themeButton
      )
    )
  );
  frag.appendChild(header);

  var main = h("main", { id: "main" });

  // focus line (lens views only), ending with a link back to the full portfolio
  var focusLine = null;
  if (lensKey !== "all" && lens.focus) {
    focusLine = h("p", { class: "focus" },
      lens.focus + " ",
      h("a", { href: lensHref("all"), text: "See everything" })
    );
  }

  // hero: the same headline and intro on every view, then the focus line and buttons
  var heroActions = h("div", { class: "hero-actions" },
    h("a", { class: "button", href: mailto, text: lens.cta })
  );
  if (sections.indexOf("work") !== -1) {
    heroActions.appendChild(h("a", { class: "button ghost", href: "#work", text: "See my work" }));
  }
  var dots = dotField();
  main.appendChild(
    h("section", { class: "hero", "aria-labelledby": "hero-title" },
      h("div", { class: "wrap hero-grid" },
        h("div", { class: "hero-text" },
          h("h1", { id: "hero-title", text: person.headline }),
          h("p", { class: "intro", text: person.intro }),
          focusLine,
          heroActions
        ),
        dots
      )
    )
  );

  /* Dot field: a loose arc of small grey dots with a few gold ones, like a data plot.
     Purely decorative (aria-hidden). A fixed seed means it looks the same on every load.
     A few dots twinkle (CSS, opacity only), and the dots are grouped in four rings that turn
     slowly around the arc's centre (CSS) and lean towards the mouse (followPointer below).
     All of it stops for reduced motion, in a hidden tab and when the hero is out of view.
  */
  function dotField() {
    var seed = 20261206;
    function rand() { // small seeded random number generator (mulberry32)
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function bell() { return (rand() + rand() + rand()) / 1.5 - 1; } // -1 to 1, mostly near 0

    var ns = "http://www.w3.org/2000/svg";
    function el(tag, attrs) {
      var node = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
      return node;
    }
    var svg = el("svg", { class: "dot-field", viewBox: "0 0 800 800", "aria-hidden": "true", focusable: "false" });

    // Four rings around the arc's centre (400, 400), by distance: the sprinkle inside the arc,
    // then the inner, middle and outer edge of the arc. Each ring is two groups:
    // .ring (moved by the "follow" style) holding .spin (turned by CSS).
    // Every ring has its own faint, grey and gold dots.
    var RING_LIMITS = [240, 285, 320]; // a dot further out than all of these is in the outer ring
    var rings = [];
    for (var n = 0; n < 4; n++) {
      var spin = el("g", { class: "spin" });
      var ring = el("g", { class: "ring ring-" + (n + 1) });
      ring.appendChild(spin);
      svg.appendChild(ring);
      rings.push({
        ring: ring,
        faint: spin.appendChild(el("g", { class: "grey", "fill-opacity": "0.45" })),
        grey: spin.appendChild(el("g", { class: "grey", "fill-opacity": "0.9" })),
        gold: spin.appendChild(el("g", { class: "gold" }))
      });
    }

    function dot(kind, x, y, r, twinkleChance) {
      var attrs = { cx: Math.round(x), cy: Math.round(y), r: r.toFixed(1) };
      if (rand() < twinkleChance) attrs["class"] = "t" + (1 + Math.floor(rand() * 4));
      var dist = Math.sqrt((x - 400) * (x - 400) + (y - 400) * (y - 400));
      var n = 0;
      while (n < RING_LIMITS.length && dist > RING_LIMITS[n]) n++;
      rings[n][kind].appendChild(el("circle", attrs));
    }

    // the arc: about 290 degrees of a circle, dots scattered either side of the line
    for (var i = 0; i < 150; i++) {
      var angle = (200 + rand() * 290) * Math.PI / 180;
      var spread = bell();
      var radius = 300 + spread * 70;
      var size = (4.2 + rand() * 5.8) * (1 - 0.4 * Math.abs(spread));
      var x = 400 + radius * Math.cos(angle);
      var y = 400 + radius * Math.sin(angle);
      if (rand() < 0.08) dot("gold", x, y, size + 2, 0.5);
      else dot("grey", x, y, size, 0.12);
    }
    // a light sprinkle inside the arc
    for (var j = 0; j < 30; j++) {
      var a = rand() * Math.PI * 2;
      var d = Math.sqrt(rand()) * 230;
      dot("faint", 400 + d * Math.cos(a), 400 + d * Math.sin(a), 3 + rand() * 3, 0.1);
    }
    // drop the groups that ended up empty
    [].slice.call(svg.querySelectorAll("g.grey, g.gold")).forEach(function (g) {
      if (!g.firstChild) g.parentNode.removeChild(g);
    });

    // the rings turn slowly (CSS); with a mouse or trackpad they also lean towards the pointer
    followPointer(svg, rings);

    // pause all of it while the tab is hidden, or while the hero is scrolled out of view
    document.addEventListener("visibilitychange", function () {
      svg.classList.toggle("is-paused", document.hidden);
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        svg.classList.toggle("is-offscreen", !entries[0].isIntersecting);
      }).observe(svg);
    }
    return svg;
  }

  /* The rings lean a few pixels towards the mouse, the outer rings more than the inner.
     The easing is a CSS transition on the four ring groups (never single dots); the mouse only
     sets where they are heading, at most four times a second, so nothing runs every frame.
     Desktop only (a mouse or trackpad), and never with reduced motion. */
  function followPointer(svg, rings) {
    if (reduceMotion || !window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var REACH = [3, 6, 10, 14];  // how far each ring may lean, in dot-field units (800 across)
    var last = { x: 0, y: 0 }, mouse = null, timer = null;

    function clamp(v) { return Math.max(-1, Math.min(1, v)); }
    function apply() {
      timer = null;
      if (document.hidden || svg.classList.contains("is-offscreen")) return;
      var next = { x: 0, y: 0 };  // no mouse (it left the window): back to the middle
      if (mouse) {
        var box = svg.getBoundingClientRect();  // read here, not on every mouse move
        next.x = clamp((mouse.x - (box.left + box.width / 2)) / (window.innerWidth / 2));
        next.y = clamp((mouse.y - (box.top + box.height / 2)) / (window.innerHeight / 2));
      }
      if (Math.abs(next.x - last.x) + Math.abs(next.y - last.y) < 0.02) return;
      last = next;
      rings.forEach(function (r, i) {
        r.ring.style.transform = "translate(" + (last.x * REACH[i]).toFixed(1) + "px, " + (last.y * REACH[i]).toFixed(1) + "px)";
      });
    }
    function later() { if (!timer) timer = setTimeout(apply, 250); }
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      later();
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { mouse = null; later(); });
  }

  /* ============ 4. sections ============
     Each function below builds one section. The lens's "sections" list decides
     which of them are used, and in what order.
  */

  // A section with an id, a heading and whatever goes inside it.
  function section(id, title, extraClass) {
    var heading = h("h2", { id: id + "-title", text: title });
    var inner = h("div", { class: "wrap" }, heading);
    var el = h("section", { id: id, "aria-labelledby": id + "-title" }, inner);
    if (extraClass) el.className = extraClass;
    return { el: el, inner: inner };
  }

  // A small chevron for the "How I built it" toggle (points right when closed, down when open).
  function chevron() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("class", "chevron");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var line = document.createElementNS(ns, "path");
    line.setAttribute("d", "M6 3.5 10.5 8 6 12.5");
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "currentColor");
    line.setAttribute("stroke-width", "2");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-linejoin", "round");
    svg.appendChild(line);
    return svg;
  }

  // pictures: small versions in the card, each linking to the full-size picture
  function cardImages(list, className) {
    var imgs = h("div", { class: className });
    list.forEach(function (im) {
      var img = h("img", {
        src: root + (im.thumb || im.src), alt: im.alt || "",
        loading: "lazy", decoding: "async"
      });
      // width and height reserve the space, so the page does not jump while pictures load
      if (im.width && im.height) { img.setAttribute("width", im.width); img.setAttribute("height", im.height); }
      imgs.appendChild(
        h("a", { class: "card-image", href: root + im.src }, img, h("span", { class: "visually-hidden", text: " (full size)" }))
      );
    });
    return imgs;
  }

  /* A set of pictures that belong together, such as a carousel, opens in a dialog from a
     "See more" button: three to a row, each linking to its full-size picture. Escape, the
     Close button or a click outside closes it, and focus goes back to "See more".
     While it is open the page underneath is held still (style.css, "Carousel dialog").
     The dialogs go at the end of the page, like the terminal. */
  var galleries = [];
  var canShowDialog = typeof document.createElement("dialog").showModal === "function";

  function seeMore(set) {
    var opener = h("button", { class: "link-button", type: "button" }, "See more",
      set.label ? h("span", { class: "visually-hidden", text: ": " + set.label }) : null);
    var closeBtn = h("button", { class: "button ghost small", type: "button", text: "Close" });
    var dialog = h("dialog", { class: "gallery" },
      h("div", { class: "gallery-inner" },
        h("div", { class: "gallery-bar" }, closeBtn),
        cardImages(set.images, "gallery-images")
      )
    );
    if (set.label) dialog.setAttribute("aria-label", set.label);
    opener.addEventListener("click", function () { if (!dialog.open) dialog.showModal(); });
    closeBtn.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () { opener.focus({ preventScroll: true }); });
    galleries.push(dialog);
    return opener;
  }

  /* A project card. Every card has the same slots in the same order, and cards side by side
     line up slot by slot (CSS subgrid; the slot rows are set in style.css):
       1 title  2 status  3 pictures  4 picture links  5 summary  6 "How I built it"
       7 built-with tags  8 links
     A card leaves out what it does not have; that slot stays blank. */
  function projectCard(p) {
    var card = h("li", { class: "card" });
    card.appendChild(h("h3", { text: p.name }));
    if (p.status) card.appendChild(h("p", { class: "status", text: p.status }));

    // pictures: one fills the 8:5 box, two sit side by side in it
    if (p.images && p.images.length) {
      card.appendChild(cardImages(p.images, "card-images" + (p.images.length === 1 ? " single" : "")));
    }

    // picture links: "More screenshots" (one extra picture) and "See more" (a set, in a dialog)
    var pictureLinks = [];
    if (p.more && p.more.src) {
      pictureLinks.push(
        h("a", { href: root + p.more.src },
          "More screenshots",
          p.more.alt ? h("span", { class: "visually-hidden", text: ": " + p.more.alt }) : null
        )
      );
    }
    var inlineSet = null;
    if (p.set && p.set.images && p.set.images.length) {
      if (canShowDialog) {
        pictureLinks.push(seeMore(p.set));
      } else {
        // no dialogs in this browser: the set shows in the card, three to a row
        inlineSet = cardImages(p.set.images, "gallery-images");
        inlineSet.setAttribute("role", "group");
        if (p.set.label) inlineSet.setAttribute("aria-label", p.set.label);
      }
    }
    if (pictureLinks.length || inlineSet) {
      var more = h("div", { class: "card-more" });
      pictureLinks.forEach(function (l) { more.appendChild(l); });
      if (inlineSet) more.appendChild(inlineSet);
      card.appendChild(more);
    }

    card.appendChild(h("p", { class: "summary", text: p.summary }));

    // "How I built it": a native <details>, so it works with keyboard and screen readers as is
    if (p.story && p.story.length) {
      var storyBody = h("div", { class: "story-body" });
      p.story.forEach(function (para) { storyBody.appendChild(h("p", { text: para })); });
      card.appendChild(
        h("details", { class: "story" },
          h("summary", null, chevron(), h("span", { text: "How I built it" })),
          storyBody
        )
      );
    } else {
      // only the divider line, shown when another card in the same row has a story (see watchGrid)
      card.appendChild(h("div", { class: "story-line", "aria-hidden": "true" }));
    }

    if (p.builtWith && p.builtWith.length) {
      var tools = h("ul", { class: "built", "aria-label": "Built with" });
      p.builtWith.forEach(function (t) { tools.appendChild(h("li", { text: t })); });
      card.appendChild(tools);
    }

    if (p.links && p.links.length) {
      var links = h("div", { class: "card-links" });
      p.links.forEach(function (l) { links.appendChild(externalLink(l.label, l.url)); });
      card.appendChild(links);
    }
    return card;
  }

  var projectGrids = []; // watched once the page is built (watchGrid, block 6)

  function projectGrid(ids) {
    var grid = h("ul", { class: "grid" });
    ids.forEach(function (id) {
      var p = byId(data.projects, id);
      if (p) grid.appendChild(projectCard(p));
    });
    grid.appendChild(tideLine());
    projectGrids.push(grid);
    return grid;
  }

  /* The tide line: a still wave of gold dots that fills the empty columns after a grid's
     last card. Decorative only (aria-hidden), no animation. watchGrid places and shows it.
     53 dots across a 760 by 420 box, highest opacity in the middle, fading to nothing at
     the ends. */
  var TIDE = { w: 760, h: 420, r: 2.4, minPx: 2 }; // minPx: dots never drawn smaller than this radius on screen
  function tideLine() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + TIDE.w + " " + TIDE.h);
    svg.setAttribute("focusable", "false");
    for (var x = 10; x <= 738; x += 14) {
      var c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x);
      c.setAttribute("cy", (210 + 34 * Math.sin(x / 105)).toFixed(2));
      c.setAttribute("r", TIDE.r);
      c.setAttribute("opacity", (0.6 * Math.sin(Math.PI * x / TIDE.w)).toFixed(3));
      svg.appendChild(c);
    }
    return h("li", { class: "tide", "aria-hidden": "true" }, svg);
  }

  // A plain one-column list. Each item: date (mono), heading, a line of details,
  // optional text and link. heading can be text or an element (for example a link).
  function entryList(items, toEntry) {
    var list = h("ul", { class: "entries" });
    items.forEach(function (item) {
      var e = toEntry(item);
      var entryBody = h("div", { class: "entry-body" }, h("h3", null, e.heading));
      var meta = (e.meta || []).filter(Boolean).join(" · ");
      if (meta) entryBody.appendChild(h("p", { class: "meta", text: meta }));
      if (e.text) entryBody.appendChild(h("p", { class: "entry-text", text: e.text }));
      if (e.link) entryBody.appendChild(h("p", { class: "entry-link" }, externalLink(e.link.label, e.link.url)));
      list.appendChild(h("li", null, h("p", { class: "entry-date", text: e.date || "" }), entryBody));
    });
    return list;
  }

  var builders = {
    work: function () {
      var s = section("work", lensKey === "all" ? titles.work : titles.featuredWork);
      var rest = data.projects
        .map(function (p) { return p.id; })
        .filter(function (id) { return lens.featured.indexOf(id) === -1; });
      s.inner.appendChild(projectGrid(lens.featured));
      if (rest.length) {
        s.inner.appendChild(h("h3", { class: "more-heading", text: titles.moreWork }));
        s.inner.appendChild(projectGrid(rest));
      }
      return s.el;
    },

    experience: function () {
      var s = section("experience", titles.experience);
      s.inner.appendChild(entryList(data.experience, function (x) {
        return { heading: x.role, date: x.dates, meta: [x.org], text: x.text };
      }));
      return s.el;
    },

    education: function () {
      var s = section("education", titles.education);
      s.inner.appendChild(entryList(data.education, function (x) {
        return { heading: x.qualification, date: x.dates, meta: [x.place] };
      }));
      return s.el;
    },

    training: function () {
      var s = section("training", titles.training);
      s.inner.appendChild(entryList(data.training, function (x) {
        return { heading: x.course, date: x.date, meta: [x.provider] };
      }));
      return s.el;
    },

    // Advocacy, with volunteering underneath under its own subheading
    advocacy: function () {
      var s = section("advocacy", titles.advocacy);
      s.inner.appendChild(entryList(data.advocacy, function (x) {
        return { heading: x.name, date: x.dates, meta: [x.org], text: x.text, link: x.link };
      }));
      if (data.volunteering && data.volunteering.length) {
        s.inner.appendChild(h("h3", { class: "more-heading", text: titles.volunteering }));
        s.inner.appendChild(entryList(data.volunteering, function (x) {
          return { heading: x.role, date: x.dates, meta: [x.org], text: x.text };
        }));
      }
      return s.el;
    },

    // Press: the headline links to the article, then the outlet, then my own one-liner
    press: function () {
      var s = section("press", titles.press);
      s.inner.appendChild(entryList(data.press, function (x) {
        return { heading: externalLink(x.title, x.url), date: x.date, meta: [x.outlet], text: x.note };
      }));
      return s.el;
    },

    services: function () {
      var s = section("services", titles.services);
      var list = h("ul", { class: "services" });
      lens.services.forEach(function (id) {
        var sv = byId(data.services, id);
        if (sv) list.appendChild(h("li", null, h("h3", { text: sv.title }), h("p", { text: sv.text })));
      });
      s.inner.appendChild(list);
      return s.el;
    },

    about: function () {
      var s = section("about", titles.about, "about");
      var col = h("div", { class: "text-col" });
      person.about.forEach(function (para) { col.appendChild(h("p", { text: para })); });
      s.inner.appendChild(col);
      return s.el;
    },

    contact: function () {
      var s = section("contact", titles.contact, "contact");
      var githubLink = externalLink("My GitHub", person.github);
      githubLink.className = "button ghost";
      s.inner.appendChild(h("p", { text: "The easiest way to reach me is email. Tell me a little about what you need and I'll reply as soon as I can. I'm based in " + person.location + "." }));
      s.inner.appendChild(
        h("div", { class: "hero-actions" },
          h("a", { class: "button", href: mailto, text: "Email " + person.email }),
          githubLink
        )
      );
      return s.el;
    }
  };

  // Build the sections in the lens's order. Contact is left out here and added last.
  sections.forEach(function (name) {
    if (name === "contact") return;
    if (!Object.prototype.hasOwnProperty.call(builders, name)) {
      console.warn('Unknown section "' + name + '" in the ' + lensKey + " lens. Check assets/data/data.js.");
      return;
    }
    main.appendChild(builders[name]());
  });
  main.appendChild(builders.contact());

  // A lagoon strip in every gap between sections, the hero's included (block 8 draws them).
  // Decorative only: hidden from screen readers and never focusable.
  [].slice.call(main.children, 1).forEach(function (sec) {
    main.insertBefore(h("div", { class: "wrap lagoon", "aria-hidden": "true" }, h("canvas")), sec);
  });

  frag.appendChild(main);

  /* ============ 5. footer ============
     Every view, with a copy button so each link can be shared.
  */
  function copyText(text, statusEl, label) {
    function done(ok) {
      statusEl.textContent = ok ? "Copied the link to the " + label + " view." : "Could not copy. Select the link and copy it by hand.";
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      return;
    }
    var ta = h("textarea", { "aria-hidden": "true" });
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  var statusEl = h("p", { class: "copy-status", role: "status", "aria-live": "polite" });
  var views = h("ul", { class: "views" });
  Object.keys(data.lenses).forEach(function (key) {
    var l = data.lenses[key];
    var href = lensHref(key);
    var li = h("li", null, h("span", { class: "view-name", text: l.label }));
    if (key === lensKey) {
      li.appendChild(h("span", { class: "current", text: "You are here" }));
    } else {
      li.appendChild(h("a", { href: href, text: "Open" }));
    }
    var btn = h("button", { class: "button ghost small", type: "button", text: "Copy link", "aria-label": "Copy link to the " + l.label + " view" });
    btn.addEventListener("click", function () {
      copyText(new URL(href, window.location.href).href, statusEl, l.label);
    });
    li.appendChild(btn);
    views.appendChild(li);
  });

  // "psst, press ~": also a real button, so phones (no ~ key) can open the terminal
  var hintButton = h("button", { class: "hint", type: "button", "aria-label": "psst, press ~ to open the hidden terminal", text: "psst, press ~" });

  frag.appendChild(
    h("footer", { class: "site-footer" },
      h("div", { class: "wrap" },
        h("h2", { id: "views", text: "Other views of this portfolio" }),
        h("p", { text: "This site is one set of building blocks. Each link below arranges the same content differently, so I can send you the version that fits." }),
        views,
        statusEl,
        h("p", { text: "Built by hand with plain HTML, CSS and JavaScript. All of the content sits in one data file, assets/data/data.js, and the source is on GitHub." }),
        hintButton
      )
    )
  );

  /* ============ 7. hidden terminal (built here, wired up below) ============ */
  var terminal = buildTerminal();
  frag.appendChild(terminal.dialog);
  galleries.forEach(function (g) { frag.appendChild(g); }); // the "See more" carousels

  app.textContent = "";
  app.appendChild(frag);
  lagoon = lagoonStrips([].slice.call(main.querySelectorAll(".lagoon")));
  projectGrids.forEach(watchGrid);

  /* ============ 6. card rows and scroll effects ============ */

  /* Card rows. Cards side by side line up slot by slot in CSS (subgrid), but three things
     depend on which cards share a row, and CSS cannot see that. This works it out from the
     grid's column count (1, 2 or 3, set in style.css) and again whenever that changes:
     - in a row where any card has "How I built it", every card shows its divider line;
     - the cards in the last row lose their bottom margin, so the grid ends at the cards;
     - the tide line spans the empty columns after the last card (none with one column).
     The tide's dots are also kept at least TIDE.minPx in radius on screen as it shrinks. */
  function watchGrid(grid) {
    var cards = [].filter.call(grid.children, function (c) { return c.classList.contains("card"); });
    var tide = grid.querySelector(".tide");
    var circles = [].slice.call(tide.querySelectorAll("circle"));
    var cols = 0, radius = "";

    function columnCount() {
      var t = getComputedStyle(grid).gridTemplateColumns;
      return t && t !== "none" ? t.split(" ").length : 1;
    }
    function sizeTide() {
      if (!tide.classList.contains("is-shown")) return;
      var box = tide.getBoundingClientRect();
      var scale = Math.min(box.width / TIDE.w, box.height / TIDE.h);
      if (!(scale > 0)) return;
      var r = Math.max(TIDE.r, TIDE.minPx / scale).toFixed(2);
      if (r === radius) return;
      radius = r;
      circles.forEach(function (c) { c.setAttribute("r", r); });
    }
    function arrange() {
      var now = columnCount();
      if (now !== cols) {
        cols = now;
        var lastRowStart = cards.length - ((cards.length - 1) % cols + 1);
        for (var i = 0; i < cards.length; i += cols) {
          var row = cards.slice(i, i + cols);
          var anyStory = row.some(function (c) { return !!c.querySelector(".story"); });
          row.forEach(function (c) {
            c.classList.toggle("story-row", anyStory);
            c.classList.toggle("last-row", i >= lastRowStart);
          });
        }
        var empty = (cols - cards.length % cols) % cols;
        tide.classList.toggle("is-shown", empty > 0);
        tide.style.gridColumn = empty > 0 ? "span " + empty : "";
      }
      sizeTide(); // the row's height changes too, for example when a story opens
    }
    arrange();
    if ("ResizeObserver" in window) new ResizeObserver(arrange).observe(grid);
    else window.addEventListener("resize", arrange);
  }

  // Sticky header: add a blurred background once the page has scrolled.
  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Reveal: sections fade up as they come into view.
  // Only switched on when it can work; otherwise everything simply shows.
  if (!reduceMotion && "IntersectionObserver" in window) {
    try {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      var toReveal = main.querySelectorAll("main > section:not(.hero), main > .lagoon");
      for (var i = 0; i < toReveal.length; i++) observer.observe(toReveal[i]);
      html.classList.add("js-reveal"); // added last, so a failure above never hides anything
    } catch (e) {
      html.classList.remove("js-reveal");
    }
  }

  // Printing: open every "How I built it" so the stories are on paper, then put them back.
  var openedForPrint = [];
  window.addEventListener("beforeprint", function () {
    openedForPrint = [].filter.call(document.querySelectorAll("details.story"), function (d) {
      if (d.open) return false;
      d.open = true;
      return true;
    });
  });
  window.addEventListener("afterprint", function () {
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
  });

  /* ============ 7. hidden terminal ============
     Opens with ~ or ` (not while typing in a field), or the "psst" button.
     Commands come from a fixed list. Nothing typed is ever run as code or
     inserted as HTML: output is always plain text (textContent).
  */
  function buildTerminal() {
    var output = h("div", { class: "terminal-output", role: "log", "aria-live": "polite" });
    var input = h("input", {
      id: "terminal-input", type: "text", autocomplete: "off", autocapitalize: "off",
      spellcheck: "false", maxlength: "200", enterkeyhint: "go"
    });
    var form = h("form", { class: "terminal-form" },
      h("label", { class: "visually-hidden", for: "terminal-input", text: "Command" }),
      h("span", { class: "prompt", "aria-hidden": "true", text: "$" }),
      input
    );
    var closeBtn = h("button", { class: "terminal-close", type: "button", "aria-label": "Close terminal", text: "×" });
    var dialog = h("dialog", { class: "terminal", "aria-labelledby": "terminal-title" },
      h("div", { class: "terminal-inner" },
        h("div", { class: "terminal-bar" },
          h("p", { id: "terminal-title", text: "~/portfolio" }),
          closeBtn
        ),
        output,
        form
      )
    );
    return { dialog: dialog, output: output, input: input, form: form, closeBtn: closeBtn };
  }

  var lastFocus = null;

  // Adds one line of plain text to the terminal.
  function writeLine(text, className) {
    var line = h("div", { text: text });
    if (className) line.className = className;
    terminal.output.appendChild(line);
    terminal.output.scrollTop = terminal.output.scrollHeight;
  }

  function openTerminal() {
    var d = terminal.dialog;
    if (d.open || typeof d.showModal !== "function") return;
    lastFocus = document.activeElement;
    d.showModal();
    if (!terminal.output.childNodes.length) writeLine("Type help to see the commands.");
    terminal.input.focus();
  }

  function closeTerminal() {
    if (terminal.dialog.open) terminal.dialog.close();
  }

  // Whatever closes the dialog (exit, Escape, the × button), focus goes back.
  terminal.dialog.addEventListener("close", function () {
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  });
  // A click on the dark area around the terminal closes it too.
  terminal.dialog.addEventListener("click", function (e) {
    if (e.target === terminal.dialog) closeTerminal();
  });
  terminal.closeBtn.addEventListener("click", closeTerminal);
  hintButton.addEventListener("click", openTerminal);

  // Hide the hint if this browser cannot show the terminal.
  if (typeof terminal.dialog.showModal !== "function") hintButton.hidden = true;

  function isTypingIn(el) {
    if (!el || el === document.body) return false;
    if (el.isContentEditable) return true;
    var tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "~" && e.key !== "`") return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    if (isTypingIn(e.target) || terminal.dialog.open) return;
    e.preventDefault();
    openTerminal();
  });

  var commands = {
    help: function () {
      writeLine([
        "help          list the commands",
        "views         list the views",
        "open <view>   go to that view",
        "email         write me an email",
        "github        open my GitHub",
        "theme         switch light / dark",
        "clear         clear the screen",
        "exit          close the terminal"
      ].join("\n"));
    },
    views: function () {
      writeLine(Object.keys(data.lenses).map(function (key) {
        return key + "  " + data.lenses[key].label + (key === lensKey ? "  (you are here)" : "");
      }).join("\n"));
    },
    open: function (arg) {
      if (!arg) { writeLine("usage: open <view>. Type views to see them."); return; }
      if (!Object.prototype.hasOwnProperty.call(data.lenses, arg)) {
        writeLine("no such view: " + arg.slice(0, 40) + ". Type views to see them.");
        return;
      }
      writeLine("opening " + arg + "...");
      window.location.href = lensHref(arg);
    },
    email: function () {
      writeLine("opening your email app...");
      window.location.href = mailto;
    },
    github: function () {
      writeLine("opening GitHub in a new tab...");
      window.open(person.github, "_blank", "noopener");
    },
    theme: function () {
      writeLine("theme: " + toggleTheme());
    },
    clear: function () {
      terminal.output.textContent = "";
    },
    exit: function () {
      closeTerminal();
    }
  };

  terminal.form.addEventListener("submit", function (e) {
    e.preventDefault();
    var typed = terminal.input.value.trim();
    terminal.input.value = "";
    if (!typed) return;
    writeLine("$ " + typed, "echo");
    var parts = typed.toLowerCase().split(/\s+/);
    var name = parts[0];
    if (Object.prototype.hasOwnProperty.call(commands, name)) {
      commands[name](parts[1] || "");
    } else {
      writeLine("command not found: " + typed.slice(0, 40));
    }
  });

  /* ============ 8. lagoon strips ============
     A thin band of small gold dots in each gap between sections, drawn on a canvas.
     Five rows give it depth: the back row is small, faint and close-set, the front row
     bigger, brighter and further apart. At rest the dots only sway a fraction of a pixel.

     A mouse or trackpad moving over a strip leaves a wake of small ripples. On a phone or
     with a pen nothing happens until a tap, which drops one stone. Dragging a finger does
     nothing and the page still scrolls (touch-action: pan-y in style.css). Every ripple
     starts on the strip's middle line, wherever the pointer is up or down.

     It only runs while a strip is on screen and the tab is visible. With reduced motion the
     dots are drawn once, still, and nothing reacts. The colour and resting opacity come from
     style.css (--gold, --lagoon-rest, --lagoon-depth), so each theme can set its own.
  */
  function lagoonStrips(els) {
    var HEIGHT = 48;            // px; must match .lagoon's height in style.css
    var MID = HEIGHT / 2;       // ripples start on this line
    var TOP = 9;                // y of the back row; the front row is DEPTH below it
    var DEPTH = 30;
    var ROWS = 5;
    var FADE = 40;              // dots fade out over the first and last 40px
    var MOUSE = { speed: 38, width: 6, life: 1.8, strength: 0.6 }; // speed px/s, width px, life s
    var STONE = { speed: 55, width: 9, life: 3, strength: 1 };
    var MOUSE_EVERY = 60;       // ms between ripples while the mouse moves
    var MAX_RIPPLES = 70;       // per strip; the oldest goes first
    var TAP_SLOP = 10;          // a tap moves less than 10px...
    var TAP_TIME = 500;         // ...and lasts less than 500ms
    var CAP = 1.4, SOFT = 0.75; // the summed ripples are capped, then softened

    var look = { gold: "#d4a84b", rest: 0.15, depth: 0.24 };
    var frame = 0;
    var strips = els.map(function (el) {
      var canvas = el.querySelector("canvas");
      return { el: el, canvas: canvas, ctx: canvas.getContext("2d"), w: -1, dpr: 0, rows: [], ripples: [], onScreen: false };
    });
    if (!strips.length || !strips[0].ctx) return null;

    function readLook() {
      var cs = getComputedStyle(html);
      var rest = parseFloat(cs.getPropertyValue("--lagoon-rest"));
      var depth = parseFloat(cs.getPropertyValue("--lagoon-depth"));
      look.gold = cs.getPropertyValue("--gold").trim() || look.gold;
      if (!isNaN(rest)) look.rest = rest;
      if (!isNaN(depth)) look.depth = depth;
    }

    // Size the canvas for the screen's pixel density and lay out the dots. False if nothing changed.
    function layout(s) {
      var w = s.el.clientWidth;
      var dpr = window.devicePixelRatio || 1;
      if (w === s.w && dpr === s.dpr) return false;
      s.w = w;
      s.dpr = dpr;
      s.canvas.width = Math.round(w * dpr);
      s.canvas.height = Math.round(HEIGHT * dpr);
      s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.rows = [];
      for (var r = 0; r < ROWS; r++) {
        var f = r / (ROWS - 1);  // 0 is the back row, 1 the front
        var gap = 5 + f * 4;
        var count = Math.floor(w / gap) + 1;
        var start = (w - (count - 1) * gap) / 2;  // centred, so both ends match
        var y = TOP + Math.pow(f, 1.3) * DEPTH;
        var row = { index: r, f: f, y: y, radius: 0.7 + f * 0.9, lift: 6 * (0.5 + f * 0.5), dy2: 4 * (y - MID) * (y - MID), xs: [], edge: [] };
        for (var i = 0; i < count; i++) {
          var x = start + i * gap;
          var edge = Math.min(1, x / FADE, (w - x) / FADE);
          if (edge <= 0) continue;
          row.xs.push(x);
          row.edge.push(edge);
        }
        s.rows.push(row);
      }
      return true;
    }

    // Draw one frame. t is the time in seconds, or null for still dots (no sway).
    function draw(s, t) {
      var ctx = s.ctx;
      // Each ripple's ring for this frame, worked out once. A dot more than 3 ring widths from
      // the ring gets under about 1% of its lift, so it is skipped before any sqrt or exp:
      // first on its x distance alone, then on its squared distance.
      var rings = s.ripples.map(function (p) {
        var k = p.kind;
        var age = Math.max(0, t - p.born);
        var radius = age * k.speed;
        var inner = Math.max(0, radius - 3 * k.width);
        var outer = radius + 3 * k.width;
        return { x: p.x, radius: radius, outer: outer, inner2: inner * inner, outer2: outer * outer,
                 spread: 2 * k.width * k.width, power: (1 - age / k.life) * k.strength };
      });
      ctx.clearRect(0, 0, s.w, HEIGHT);
      ctx.fillStyle = look.gold;
      for (var r = 0; r < s.rows.length; r++) {
        var row = s.rows[r];
        var rest = look.rest + row.f * look.depth;
        for (var i = 0; i < row.xs.length; i++) {
          var x = row.xs[i];
          var b = 0;
          for (var j = 0; j < rings.length; j++) {
            var g = rings[j];
            var dx = x - g.x;
            if (dx > g.outer || dx < -g.outer) continue; // outside the ring's band
            var d2 = dx * dx + row.dy2;                     // the vertical distance counts double (dy2)
            if (d2 > g.outer2 || d2 < g.inner2) continue; // not near the ring
            var off = Math.sqrt(d2) - g.radius;
            b += Math.exp(-off * off / g.spread) * g.power;
          }
          b = Math.min(b, CAP) * SOFT;
          var y = row.y - b * row.lift;
          if (t !== null) y += Math.sin(t * 0.9 + x * 0.03 + row.index * 0.7) * 0.4;
          ctx.globalAlpha = Math.min(1, rest + b * 0.6) * row.edge[i];
          ctx.beginPath();
          ctx.arc(x, y, row.radius + b * 0.8, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function prune(s, t) {
      s.ripples = s.ripples.filter(function (p) { return t - p.born < p.kind.life; });
    }

    // Draw a strip now, outside the animation loop (after a resize or a theme change).
    function paint(s) {
      if (reduceMotion) { draw(s, null); return; }
      var t = performance.now() / 1000;
      prune(s, t);
      draw(s, t);
    }

    function resized() {
      strips.forEach(function (s) { if (layout(s)) paint(s); });
    }

    readLook();
    resized();
    // a strip's width changes with the window (and when a scrollbar appears); a zoom changes the density
    if ("ResizeObserver" in window) {
      var sizes = new ResizeObserver(resized);
      strips.forEach(function (s) { sizes.observe(s.el); });
    }
    window.addEventListener("resize", resized);

    var api = { theme: function () { readLook(); strips.forEach(paint); } };
    if (reduceMotion) return api; // still dots: no animation and nothing reacts

    function tick(now) {
      frame = 0;
      if (document.hidden) return;
      var t = now / 1000, any = false;
      strips.forEach(function (s) {
        if (!s.onScreen) return;
        any = true;
        prune(s, t);
        draw(s, t);
      });
      if (any) frame = requestAnimationFrame(tick);
    }

    function wake() {
      if (frame || document.hidden) return;
      if (strips.some(function (s) { return s.onScreen; })) frame = requestAnimationFrame(tick);
    }

    function addRipple(s, clientX, kind) {
      if (s.ripples.length >= MAX_RIPPLES) s.ripples.shift();
      s.ripples.push({ x: clientX - s.el.getBoundingClientRect().left, born: performance.now() / 1000, kind: kind });
      wake();
    }

    // Each event is judged by its own pointer type, not by the screen size.
    strips.forEach(function (s) {
      var tap = null, lastDrop = -Infinity;
      s.el.addEventListener("pointermove", function (e) {
        if (e.pointerType === "mouse") {
          if (e.timeStamp - lastDrop < MOUSE_EVERY) return;
          lastDrop = e.timeStamp;
          addRipple(s, e.clientX, MOUSE);
        } else if (tap && e.pointerId === tap.id && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) >= TAP_SLOP) {
          tap = null; // a drag, not a tap
        }
      }, { passive: true });
      s.el.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.pointerType === "pen") tap = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp };
      }, { passive: true });
      s.el.addEventListener("pointerup", function (e) {
        if (tap && e.pointerId === tap.id && e.timeStamp - tap.at < TAP_TIME &&
            Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < TAP_SLOP) {
          addRipple(s, e.clientX, STONE);
        }
        tap = null;
      }, { passive: true });
      // the browser took over (for example to scroll the page): not a tap
      s.el.addEventListener("pointercancel", function () { tap = null; }, { passive: true });
    });

    // run only while a strip is on screen and the tab is visible
    if ("IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          strips.forEach(function (s) {
            if (s.el !== entry.target) return;
            s.onScreen = entry.isIntersecting;
            if (s.onScreen) paint(s);
          });
        });
        wake();
      });
      strips.forEach(function (s) { seen.observe(s.el); });
    } else {
      strips.forEach(function (s) { s.onScreen = true; });
      wake();
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      } else {
        wake();
      }
    });
    return api;
  }
})();
