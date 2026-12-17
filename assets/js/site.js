(function () {
  "use strict";

  var ROOT = document.body.getAttribute("data-root") || "";
  var PUBS = (window.PUBLICATIONS || []).slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  var SECTION_NAMES = { research: "Research", essays: "Essays" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function url(p) { return /^(https?:)?\/\//.test(p) ? p : ROOT + p; }
  function linkAttrs(p) {
    return 'href="' + esc(url(p.href)) + '"' + (p.pdf ? ' download' : '');
  }
  function fmtDate(d, short) {
    var parts = String(d).split("-");
    var m = MONTHS[parseInt(parts[1], 10) - 1] || "";
    if (short) m = m.slice(0, 3);
    if (parts[2] && !short) return m + " " + parseInt(parts[2], 10) + ", " + parts[0];
    return (m ? m + " " : "") + parts[0];
  }

  /* Masthead date line */
  var today = document.querySelector("[data-today]");
  if (today) {
    today.textContent = new Date().toLocaleDateString("en-US", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  }

  /* Cover photograph fallback */
  function wireCovers(scope) {
    Array.prototype.forEach.call((scope || document).querySelectorAll(".cover img"), function (img) {
      var box = img.parentNode;
      if (!img.getAttribute("src")) { box.classList.add("is-missing"); return; }
      img.addEventListener("error", function () { box.classList.add("is-missing"); });
      if (img.complete && img.naturalWidth === 0) box.classList.add("is-missing");
    });
  }

  /* Featured publication */
  var featuredEl = document.querySelector("[data-featured]");
  if (featuredEl) {
    var f = PUBS.filter(function (p) { return p.featured; })[0] || PUBS[0];
    if (f) {
      featuredEl.innerHTML =
        '<figure class="featured-figure">' +
          '<a class="cover" href="' + esc(url(f.href)) + '" aria-hidden="true" tabindex="-1">' +
            '<img src="' + esc(f.cover ? url(f.cover) : "") + '" alt="">' +
          '</a>' +
          (f.coverCaption ? '<figcaption>' + esc(f.coverCaption) + '</figcaption>' : '') +
        '</figure>' +
        '<div class="featured-body">' +
          '<span class="kicker">Featured ' + esc(SECTION_NAMES[f.section] || "") + ' &middot; ' + esc(f.category) + '</span>' +
          '<h2 class="featured-title"><a href="' + esc(url(f.href)) + '">' + esc(f.title) + '</a></h2>' +
          '<p class="featured-dek">' + esc(f.dek) + '</p>' +
          '<div class="byline"><span>Paul Darakjian</span><span>' + esc(fmtDate(f.date)) + '</span></div>' +
          '<a class="read-link" href="' + esc(url(f.href)) + '">Read the publication</a>' +
        '</div>';
      wireCovers(featuredEl);
    }
  }

  /* Listings: grouped by section + category, newest first */
  function entryHTML(p) {
    return '<li class="entry' + (p.cover ? ' has-thumb' : '') + '">' +
      '<div class="entry-date">' + esc(fmtDate(p.date, true)) + '</div>' +
      '<div class="entry-main">' +
        '<h4 class="entry-title"><a ' + linkAttrs(p) + '>' + esc(p.title) + '</a></h4>' +
        (p.subtitle ? '<p class="entry-sub">' + esc(p.subtitle) + '</p>' : '') +
        (p.dek ? '<p class="entry-dek">' + esc(p.dek) + '</p>' : '') +
        (p.pdf ? '<a class="pdf-link" ' + linkAttrs(p) + '>Download PDF' + (p.pages ? ' &middot; ' + p.pages + (p.pages === 1 ? ' page' : ' pages') : '') + '</a>' : '') +
      '</div>' +
      (p.cover ? '<a class="entry-thumb cover" ' + linkAttrs(p) + ' tabindex="-1" aria-hidden="true"><img src="' + esc(url(p.cover)) + '" alt=""></a>' : '') +
    '</li>';
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-listing]"), function (el) {
    var section = el.getAttribute("data-listing");      // "all", "research", "essays"
    var groupBy = el.getAttribute("data-group") || "category";
    var items = PUBS.filter(function (p) { return section === "all" || p.section === section; });

    if (!items.length) {
      el.innerHTML = '<p class="empty-note">' + esc(el.getAttribute("data-empty") || "Nothing published here yet.") + '</p>';
      return;
    }

    var groups = [], index = {};
    items.forEach(function (p) {
      var key = groupBy === "section"
        ? (SECTION_NAMES[p.section] || p.section) + " " + p.category
        : p.category;
      if (!(key in index)) { index[key] = groups.length; groups.push({ key: key, section: p.section, category: p.category, items: [] }); }
      groups[index[key]].items.push(p);
    });

    el.innerHTML = groups.map(function (g) {
      var label = groupBy === "section" ? (SECTION_NAMES[g.section] || g.section) : g.category;
      var note = groupBy === "section" ? g.category : (g.items.length + (g.items.length === 1 ? " publication" : " publications"));
      return '<section class="listing-group">' +
        '<div class="listing-group-head"><h3>' + esc(label) + '</h3><p>' + esc(note) + '</p></div>' +
        '<ul class="listing">' + g.items.map(entryHTML).join("") + '</ul>' +
      '</section>';
    }).join("");
  });

  /* Projects */
  var PROJECTS = (window.PROJECTS || []).slice().sort(function (a, b) {
    return String(b.start).localeCompare(String(a.start));
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-projects]"), function (el) {
    if (!PROJECTS.length) {
      el.innerHTML = '<p class="empty-note">' + esc(el.getAttribute("data-empty") || "Projects will be listed here.") + '</p>';
      return;
    }
    el.innerHTML = '<ul class="listing listing-open recent-list">' + PROJECTS.map(function (p) {
      var when = fmtDate(p.start, true) + (!p.end || p.end === p.start ? (p.end ? "" : "\u2013Present") : "\u2013" + fmtDate(p.end, true));
      var title = p.href ? '<a ' + linkAttrs(p) + '>' + esc(p.title) + '</a>' : esc(p.title);
      return '<li class="entry' + (p.cover ? ' has-thumb' : '') + '">' +
        '<div class="entry-date">' + esc(when) + '</div>' +
        '<div class="entry-main">' +
          '<span class="kicker">' + esc(p.type) + '</span>' +
          '<h3 class="entry-title entry-title-kicked">' + title + '</h3>' +
          (p.subtitle ? '<p class="entry-sub">' + esc(p.subtitle) + '</p>' : '') +
          (p.dek ? '<p class="entry-dek">' + esc(p.dek) + '</p>' : '') +
          (p.pdf ? '<a class="pdf-link" ' + linkAttrs(p) + '>Download PDF' + (p.pages ? ' &middot; ' + p.pages + (p.pages === 1 ? ' page' : ' pages') : '') + '</a>' : '') +
        '</div>' +
        (p.cover ? '<a class="entry-thumb cover" ' + linkAttrs(p) + ' tabindex="-1" aria-hidden="true"><img src="' + esc(url(p.cover)) + '" alt=""></a>' : '') +
      '</li>';
    }).join("") + '</ul>';
  });

  /* Recently: publications and projects in one feed, newest first */
  Array.prototype.forEach.call(document.querySelectorAll("[data-recent]"), function (el) {
    var limit = parseInt(el.getAttribute("data-limit"), 10) || 8;
    var feed = PUBS.map(function (p) {
      return { date: p.date, label: (SECTION_NAMES[p.section] || "") + " \u00b7 " + p.category,
               title: p.title, subtitle: p.subtitle, dek: p.dek, href: p.href, pdf: p.pdf, pages: p.pages, cover: p.cover };
    }).concat(PROJECTS.map(function (p) {
      return { date: p.end || p.start, label: "Project \u00b7 " + p.type,
               title: p.title, subtitle: p.subtitle, dek: p.dek, href: p.href || "projects.html",
               pdf: p.pdf, pages: p.pages, cover: p.cover };
    })).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, limit);

    if (!feed.length) { el.innerHTML = '<p class="empty-note">Nothing posted yet.</p>'; return; }
    el.innerHTML = '<ul class="listing listing-open recent-list">' + feed.map(function (f) {
      return '<li class="entry' + (f.cover ? ' has-thumb' : '') + '">' +
        '<div class="entry-date">' + esc(fmtDate(f.date, true)) + '</div>' +
        '<div class="entry-main">' +
          '<span class="kicker">' + esc(f.label) + '</span>' +
          '<h3 class="entry-title entry-title-kicked"><a ' + linkAttrs(f) + '>' + esc(f.title) + '</a></h3>' +
          (f.subtitle ? '<p class="entry-sub">' + esc(f.subtitle) + '</p>' : '') +
          (f.dek ? '<p class="entry-dek">' + esc(f.dek) + '</p>' : '') +
          (f.pdf ? '<a class="pdf-link" ' + linkAttrs(f) + '>Download PDF' + (f.pages ? ' &middot; ' + f.pages + (f.pages === 1 ? ' page' : ' pages') : '') + '</a>' : '') +
        '</div>' +
        (f.cover ? '<a class="entry-thumb cover" ' + linkAttrs(f) + ' tabindex="-1" aria-hidden="true"><img src="' + esc(url(f.cover)) + '" alt=""></a>' : '') +
      '</li>';
    }).join("") + '</ul>';
  });

  wireCovers(document);

  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
