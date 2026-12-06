/*
  Builds the page from assets/data/data.js.
  Plain JavaScript, no libraries, no build step.

  Which lens is shown?
  1. The page says so: <body data-lens="web"> (web/index.html, design/index.html, it/index.html)
  2. On the root page only, a link like index.html?view=design also works.
  3. Otherwise the "all" lens.
*/
(function () {
  "use strict";

  var data = window.PORTFOLIO;
  var app = document.getElementById("app");
  if (!app) return;
  if (!data) {
    app.textContent = "The portfolio data file could not be loaded.";
    return;
  }

  var body = document.body;
  var root = body.getAttribute("data-root") || ""; // "" on the root page, "../" inside lens folders
  var lensKey = body.getAttribute("data-lens") || "all";

  if (!root) {
    var asked = new URLSearchParams(window.location.search).get("view");
    if (asked && Object.prototype.hasOwnProperty.call(data.lenses, asked) && asked !== "all") {
      lensKey = asked;
      body.setAttribute("data-lens", asked);
      document.title = data.person.name + ": " + data.lenses[asked].eyebrow;
    }
  }
  if (!Object.prototype.hasOwnProperty.call(data.lenses, lensKey)) lensKey = "all";
  var lens = data.lenses[lensKey];

  /* ---------- tiny helpers ---------- */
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

  /* ---------- pieces ---------- */
  function projectCard(p) {
    var card = h("li", { class: "card" });
    card.appendChild(h("h3", { text: p.name }));
    if (p.status) card.appendChild(h("p", { class: "status", text: p.status }));
    card.appendChild(h("p", { class: "summary", text: p.summary }));

    if (p.images && p.images.length) {
      var imgs = h("div", { class: "card-images" });
      p.images.forEach(function (im) {
        imgs.appendChild(h("img", { src: root + im.src, alt: im.alt || "", loading: "lazy" }));
      });
      card.appendChild(imgs);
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

  function projectGrid(ids) {
    var grid = h("ul", { class: "grid" });
    ids.forEach(function (id) {
      var p = byId(data.projects, id);
      if (p) grid.appendChild(projectCard(p));
    });
    return grid;
  }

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

  /* ---------- page ---------- */
  var mailto = "mailto:" + data.person.email + "?subject=" + encodeURIComponent(lens.mailSubject || "Hello");

  var frag = document.createDocumentFragment();

  frag.appendChild(h("a", { class: "skip-link", href: "#main", text: "Skip to content" }));

  // header
  var viewNote = h("p", { class: "view-note" });
  if (lensKey === "all") {
    viewNote.textContent = "Showing all of my work.";
  } else {
    viewNote.appendChild(document.createTextNode("This is the " + lens.label.toLowerCase() + " view of my portfolio. "));
    viewNote.appendChild(h("a", { href: lensHref("all"), text: "See everything" }));
  }
  frag.appendChild(
    h("header", { class: "site-header" },
      h("div", { class: "wrap header-row" },
        h("a", { class: "brand", href: lensHref("all"), text: data.person.name }),
        viewNote
      )
    )
  );

  var main = h("main", { id: "main" });

  // hero
  main.appendChild(
    h("section", { class: "hero", "aria-labelledby": "hero-title" },
      h("div", { class: "wrap" },
        h("div", { class: "text-col" },
          h("p", { class: "eyebrow", text: lens.eyebrow }),
          h("h1", { id: "hero-title", text: lens.headline }),
          h("p", { class: "intro", text: lens.intro }),
          h("div", { class: "hero-actions" },
            h("a", { class: "button", href: mailto, text: lens.cta }),
            h("a", { class: "button ghost", href: "#work", text: "See my work" })
          )
        )
      )
    )
  );

  // work
  var rest = data.projects
    .map(function (p) { return p.id; })
    .filter(function (id) { return lens.featured.indexOf(id) === -1; });

  var work = h("section", { id: "work", "aria-labelledby": "work-title" });
  var workWrap = h("div", { class: "wrap" });
  workWrap.appendChild(h("h2", { id: "work-title", text: lensKey === "all" ? "My work" : "Featured work" }));
  workWrap.appendChild(projectGrid(lens.featured));
  if (rest.length) {
    workWrap.appendChild(h("h3", { class: "more-heading", text: "More of my work" }));
    workWrap.appendChild(projectGrid(rest));
  }
  work.appendChild(workWrap);
  main.appendChild(work);

  // services
  var list = h("ul", { class: "services" });
  lens.services.forEach(function (id) {
    var s = byId(data.services, id);
    if (s) list.appendChild(h("li", null, h("h3", { text: s.title }), h("p", { text: s.text })));
  });
  main.appendChild(
    h("section", { id: "services", "aria-labelledby": "services-title" },
      h("div", { class: "wrap" },
        h("h2", { id: "services-title", text: "What I can do for you" }),
        list
      )
    )
  );

  // about
  var aboutCol = h("div", { class: "text-col" });
  data.person.about.forEach(function (para) { aboutCol.appendChild(h("p", { text: para })); });
  main.appendChild(
    h("section", { id: "about", class: "about", "aria-labelledby": "about-title" },
      h("div", { class: "wrap" },
        h("h2", { id: "about-title", text: "About me" }),
        aboutCol
      )
    )
  );

  // contact
  var githubLink = externalLink("My GitHub", data.person.github);
  githubLink.className = "button ghost";
  main.appendChild(
    h("section", { id: "contact", class: "contact", "aria-labelledby": "contact-title" },
      h("div", { class: "wrap" },
        h("h2", { id: "contact-title", text: "Get in touch" }),
        h("p", { text: "The easiest way to reach me is email. Tell me a little about what you need and I'll reply as soon as I can. I'm based in " + data.person.location + "." }),
        h("div", { class: "hero-actions" },
          h("a", { class: "button", href: mailto, text: "Email " + data.person.email }),
          githubLink
        )
      )
    )
  );
  frag.appendChild(main);

  // footer: every view, with a copy button so each link can be shared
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

  frag.appendChild(
    h("footer", { class: "site-footer" },
      h("div", { class: "wrap" },
        h("h2", { text: "Other views of this portfolio" }),
        h("p", { text: "This site is one set of building blocks. Each link below arranges the same projects differently, so I can send you the version that fits." }),
        views,
        statusEl,
        h("p", { text: "Built by hand with plain HTML, CSS and JavaScript. All of the content sits in one data file, assets/data/data.js, and the source is on GitHub." })
      )
    )
  );

  app.textContent = "";
  app.appendChild(frag);
})();
