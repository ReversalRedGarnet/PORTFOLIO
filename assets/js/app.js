/*
  Builds the page from assets/data/data.js.
  Plain JavaScript, no libraries, no build step.

  Which lens is shown?
  1. The page says so: <body data-lens="web"> (web/, design/, it/, climate/ index.html)
  2. On the root page only, a link like index.html?view=design also works.
  3. Otherwise the "all" lens.

  Page order: header, hero, then the sections the lens lists (lens.sections),
  then contact, then the footer.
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
      document.title = data.person.name + ": " + data.lenses[asked].title;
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
  var person = data.person;
  var titles = data.sectionTitles;
  var sections = lens.sections || [];
  var mailto = "mailto:" + person.email + "?subject=" + encodeURIComponent(lens.mailSubject || "Hello");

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
        h("a", { class: "brand", href: lensHref("all"), text: person.name }),
        viewNote
      )
    )
  );

  var main = h("main", { id: "main" });

  // hero: the same name, headline and intro on every view, plus the lens's focus line
  var heroActions = h("div", { class: "hero-actions" },
    h("a", { class: "button", href: mailto, text: lens.cta })
  );
  if (sections.indexOf("work") !== -1) {
    heroActions.appendChild(h("a", { class: "button ghost", href: "#work", text: "See my work" }));
  }
  main.appendChild(
    h("section", { class: "hero", "aria-labelledby": "hero-title" },
      h("div", { class: "wrap" },
        h("div", { class: "text-col" },
          h("p", { class: "eyebrow", text: person.name }),
          h("h1", { id: "hero-title", text: person.headline }),
          h("p", { class: "intro", text: person.intro }),
          lens.focus ? h("p", { class: "focus", text: lens.focus }) : null,
          heroActions
        )
      )
    )
  );

  /* ---------- sections ----------
     Each function below builds one section. The lens's "sections" list decides
     which of them are used, and in what order.
  */

  // A section with an id, a heading and whatever goes inside it.
  function section(id, title, extraClass) {
    var inner = h("div", { class: "wrap" }, h("h2", { id: id + "-title", text: title }));
    var el = h("section", { id: id, "aria-labelledby": id + "-title" }, inner);
    if (extraClass) el.className = extraClass;
    return { el: el, inner: inner };
  }

  // A plain one-column list. Each item: heading, a line of details, optional text and link.
  // heading can be text or an element (for example a link).
  function entryList(items, toEntry) {
    var list = h("ul", { class: "entries" });
    items.forEach(function (item) {
      var e = toEntry(item);
      var li = h("li", null, h("h3", null, e.heading));
      var meta = e.meta.filter(Boolean).join(" · ");
      if (meta) li.appendChild(h("p", { class: "meta", text: meta }));
      if (e.text) li.appendChild(h("p", { text: e.text }));
      if (e.link) li.appendChild(h("p", { class: "entry-link" }, externalLink(e.link.label, e.link.url)));
      list.appendChild(li);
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
        return { heading: x.role, meta: [x.org, x.dates], text: x.text };
      }));
      return s.el;
    },

    education: function () {
      var s = section("education", titles.education);
      s.inner.appendChild(entryList(data.education, function (x) {
        return { heading: x.qualification, meta: [x.place, x.dates] };
      }));
      return s.el;
    },

    training: function () {
      var s = section("training", titles.training);
      s.inner.appendChild(entryList(data.training, function (x) {
        return { heading: x.course, meta: [x.provider, x.date] };
      }));
      return s.el;
    },

    // Advocacy, with volunteering underneath under its own subheading
    advocacy: function () {
      var s = section("advocacy", titles.advocacy);
      s.inner.appendChild(entryList(data.advocacy, function (x) {
        return { heading: x.name, meta: [x.org, x.dates], text: x.text, link: x.link };
      }));
      if (data.volunteering && data.volunteering.length) {
        s.inner.appendChild(h("h3", { class: "more-heading", text: titles.volunteering }));
        s.inner.appendChild(entryList(data.volunteering, function (x) {
          return { heading: x.role, meta: [x.org, x.dates] };
        }));
      }
      return s.el;
    },

    // Press: the headline links to the article, then outlet and date, then my own one-liner
    press: function () {
      var s = section("press", titles.press);
      s.inner.appendChild(entryList(data.press, function (x) {
        return { heading: externalLink(x.title, x.url), meta: [x.outlet, x.date], text: x.note };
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
        h("p", { text: "This site is one set of building blocks. Each link below arranges the same content differently, so I can send you the version that fits." }),
        views,
        statusEl,
        h("p", { text: "Built by hand with plain HTML, CSS and JavaScript. All of the content sits in one data file, assets/data/data.js, and the source is on GitHub." })
      )
    )
  );

  app.textContent = "";
  app.appendChild(frag);
})();
