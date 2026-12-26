(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var state = {
    activeCategory: "All",
    lastFocusedEl: null,
  };

  /* Helpers
     ====================================================================== */

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeHref(url) {
    if (!url || typeof url !== "string") return false;
    var trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.indexOf("#") === 0) return true;
    if (/^(https?:|mailto:|assets\/|\.\/)/i.test(trimmed)) return true;
    return false;
  }

  function getTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (err) {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      var isDark = next === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function hasProjectImage(project) {
    return Boolean(project.image && isSafeHref(project.image));
  }

  function renderProjectImage(project) {
    return (
      '<img src="' +
      escapeHtml(project.image) +
      '" alt="' +
      escapeHtml(project.title) +
      '" loading="lazy">'
    );
  }

  /* Section Renderers
     ====================================================================== */

  function populateProfile() {
    var p = data.profile;
    document.title = p.name + " — Mechanical Engineering Portfolio";

    var initialsEl = document.getElementById("brand-initials");
    var brandNameEl = document.getElementById("brand-name");
    var tbNameEl = document.getElementById("tb-name");
    var statusEl = document.getElementById("hero-status");
    var roleEl = document.getElementById("hero-role");
    var headlineEl = document.getElementById("hero-title");
    var summaryEl = document.getElementById("hero-summary");
    var footerEl = document.getElementById("footer-copy");

    if (initialsEl) initialsEl.textContent = p.initials || "JT";
    if (brandNameEl) brandNameEl.textContent = p.name;
    if (tbNameEl) tbNameEl.textContent = p.name;
    if (statusEl) statusEl.textContent = p.status;
    if (roleEl) roleEl.textContent = p.role;
    if (headlineEl) headlineEl.textContent = p.headline;
    if (summaryEl) summaryEl.textContent = p.summary;
    if (footerEl) {
      var year = new Date().getFullYear();
      footerEl.textContent = "© " + year + " " + p.name + ". Hosted on GitHub Pages.";
    }

    // Contact links
    var emailLink = document.getElementById("contact-email-link");
    var linkedinLink = document.getElementById("contact-linkedin");
    var githubLink = document.getElementById("contact-github");

    if (emailLink) {
      emailLink.textContent = p.email;
      emailLink.href = "mailto:" + p.email;
    }
    if (linkedinLink && isSafeHref(p.linkedin)) {
      linkedinLink.href = p.linkedin;
    }
    if (githubLink && isSafeHref(p.github)) {
      githubLink.href = p.github;
    }

    // Smart CV links: PDF when configured, otherwise smooth jump to #background
    var hasCv = p.cvUrl && isSafeHref(p.cvUrl);
    var headerCv = document.getElementById("header-cv-btn");
    var mobileCv = document.getElementById("mobile-cv-btn");
    var sectionCv = document.getElementById("section-cv-btn");

    [headerCv, mobileCv].forEach(function (btn) {
      if (!btn) return;
      if (hasCv) {
        btn.href = p.cvUrl;
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
        btn.textContent = "Download CV";
      } else {
        btn.href = "#background";
        btn.removeAttribute("target");
        btn.removeAttribute("rel");
        btn.textContent = "Background & CV";
      }
    });

    if (sectionCv) {
      if (hasCv) {
        sectionCv.href = p.cvUrl;
        sectionCv.target = "_blank";
        sectionCv.rel = "noopener noreferrer";
        sectionCv.hidden = false;
      } else {
        sectionCv.hidden = true;
      }
    }

    // Hero CAD Title Block rows
    var tbRows = document.getElementById("title-block-rows");
    if (tbRows && Array.isArray(data.titleBlock)) {
      tbRows.innerHTML = data.titleBlock
        .map(function (row) {
          return (
            '<div class="title-block-row">' +
            "<dt>" + escapeHtml(row.label) + "</dt>" +
            "<dd>" + escapeHtml(row.value) + "</dd>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function getCategories() {
    var seen = {};
    var cats = ["All"];
    (data.projects || []).forEach(function (proj) {
      if (proj.category && !seen[proj.category]) {
        seen[proj.category] = true;
        cats.push(proj.category);
      }
    });
    return cats;
  }

  function renderFilters() {
    var container = document.getElementById("filter-pills");
    if (!container) return;

    var sampleNote = document.getElementById("sample-note");
    var hasSample = (data.projects || []).some(function (proj) {
      return Boolean(proj.isSample);
    });
    if (sampleNote) sampleNote.hidden = !hasSample;

    var cats = getCategories();
    container.innerHTML = cats
      .map(function (cat) {
        var active = cat === state.activeCategory;
        return (
          '<button class="filter-pill" type="button" data-category="' +
          escapeHtml(cat) +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          escapeHtml(cat) +
          "</button>"
        );
      })
      .join("");
  }

  function renderProjects() {
    var grid = document.getElementById("projects-grid");
    var countEl = document.getElementById("project-count");
    if (!grid) return;

    var all = data.projects || [];
    var filtered =
      state.activeCategory === "All"
        ? all
        : all.filter(function (proj) {
            return proj.category === state.activeCategory;
          });

    if (countEl) {
      countEl.textContent =
        filtered.length + (filtered.length === 1 ? " project" : " projects");
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-state">No projects match this category yet.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(function (proj) {
        var metricsHtml = (proj.metrics || [])
          .slice(0, 3)
          .map(function (m) {
            return (
              '<div class="metric-item">' +
              '<span class="metric-label">' + escapeHtml(m.label) + "</span>" +
              '<span class="metric-value">' + escapeHtml(m.value) + "</span>" +
              "</div>"
            );
          })
          .join("");

        var tagsHtml = (proj.tools || [])
          .slice(0, 3)
          .map(function (t) {
            return '<li class="tag">' + escapeHtml(t) + "</li>";
          })
          .join("");

        var sampleBadge = proj.isSample
          ? '<span class="badge-sample">Sample</span>'
          : "";
        var badgesHtml =
          '<span class="badge-code">' + escapeHtml(proj.id) + "</span>" + sampleBadge;

        // Badges sit on the photo when there is one, otherwise in the meta row.
        var hasImage = hasProjectImage(proj);
        var visualHtml = hasImage
          ? '<div class="project-card-visual">' +
            renderProjectImage(proj) +
            '<div class="visual-badges">' + badgesHtml + "</div>" +
            "</div>"
          : "";

        return (
          '<button class="project-card" type="button" data-project-id="' +
          escapeHtml(proj.id) +
          '" aria-label="View details for ' +
          escapeHtml(proj.title) +
          '">' +
          visualHtml +
          '<div class="project-card-body">' +
          '<div class="project-meta">' +
          '<span class="project-meta-left">' +
          (hasImage ? "" : badgesHtml) +
          '<span class="category">' + escapeHtml(proj.category) + "</span>" +
          "</span>" +
          '<span class="project-year">' + escapeHtml(proj.year) + "</span>" +
          "</div>" +
          '<h3 class="project-card-title">' + escapeHtml(proj.title) + "</h3>" +
          '<p class="project-card-summary">' + escapeHtml(proj.summary) + "</p>" +
          '<div class="metrics-row">' + metricsHtml + "</div>" +
          '<div class="project-card-footer">' +
          '<ul class="tag-list">' + tagsHtml + "</ul>" +
          '<span class="card-cta" aria-hidden="true">Details &rarr;</span>' +
          "</div>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderSkills() {
    var grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(data.skillGroups)) return;

    grid.innerHTML = data.skillGroups
      .map(function (group) {
        var chips = (group.items || [])
          .map(function (item) {
            return '<li class="skill-chip">' + escapeHtml(item) + "</li>";
          })
          .join("");
        return (
          '<article class="skill-card">' +
          '<div class="skill-card-head">' +
          '<span class="skill-code">' + escapeHtml(group.code) + "</span>" +
          "<h3>" + escapeHtml(group.title) + "</h3>" +
          "</div>" +
          '<ul class="skill-chips">' + chips + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderTimelineList(listId, countId, entries) {
    var list = document.getElementById(listId);
    var countEl = document.getElementById(countId);
    var items = Array.isArray(entries) ? entries : [];

    if (countEl) {
      countEl.textContent =
        items.length + (items.length === 1 ? " entry" : " entries");
    }
    if (!list) return;

    list.innerHTML = items
      .map(function (entry) {
        var bullets = (entry.highlights || [])
          .map(function (text) {
            return "<li>" + escapeHtml(text) + "</li>";
          })
          .join("");
        return (
          '<li class="timeline-item">' +
          '<span class="timeline-node" aria-hidden="true"></span>' +
          '<article class="timeline-card">' +
          '<div class="timeline-top">' +
          '<span class="timeline-period">' + escapeHtml(entry.period) + "</span>" +
          '<span class="timeline-type">' + escapeHtml(entry.type) + "</span>" +
          "</div>" +
          "<h4>" + escapeHtml(entry.title) + "</h4>" +
          '<p class="timeline-org">' + escapeHtml(entry.organization) + "</p>" +
          '<ul class="timeline-highlights">' + bullets + "</ul>" +
          "</article>" +
          "</li>"
        );
      })
      .join("");
  }

  /* Project Detail Modal
     ====================================================================== */

  function openModal(projectId, triggerEl) {
    var modal = document.getElementById("project-modal");
    if (!modal) return;
    var proj = (data.projects || []).find(function (item) {
      return item.id === projectId;
    });
    if (!proj) return;

    state.lastFocusedEl = triggerEl || document.activeElement;

    document.getElementById("modal-code").textContent = proj.id;
    document.getElementById("modal-sample").hidden = !proj.isSample;
    document.getElementById("modal-category-year").textContent =
      proj.category + " · " + proj.year;
    var modalVisual = document.getElementById("modal-visual");
    if (hasProjectImage(proj)) {
      modalVisual.innerHTML = renderProjectImage(proj);
      modalVisual.hidden = false;
    } else {
      modalVisual.innerHTML = "";
      modalVisual.hidden = true;
    }
    document.getElementById("modal-title").textContent = proj.title;
    document.getElementById("modal-role").textContent = proj.role || proj.category;
    document.getElementById("modal-challenge").textContent = proj.challenge || "";
    document.getElementById("modal-approach").textContent = proj.approach || "";
    document.getElementById("modal-outcome").textContent = proj.outcome || "";

    document.getElementById("modal-metrics").innerHTML = (proj.metrics || [])
      .map(function (m) {
        return (
          '<div class="modal-metric-box">' +
          '<span class="metric-label">' + escapeHtml(m.label) + "</span>" +
          '<span class="metric-value">' + escapeHtml(m.value) + "</span>" +
          "</div>"
        );
      })
      .join("");

    document.getElementById("modal-tools").innerHTML = (proj.tools || [])
      .map(function (tool) {
        return '<li class="tag">' + escapeHtml(tool) + "</li>";
      })
      .join("");

    var linksEl = document.getElementById("modal-links");
    var validLinks = (proj.links || []).filter(function (lnk) {
      return lnk && lnk.label && isSafeHref(lnk.url);
    });
    if (validLinks.length) {
      linksEl.innerHTML = validLinks
        .map(function (lnk) {
          return (
            '<a class="btn btn-outline btn-sm" href="' +
            escapeHtml(lnk.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(lnk.label) +
            " &nearr;</a>"
          );
        })
        .join("");
      linksEl.hidden = false;
    } else {
      linksEl.innerHTML = "";
      linksEl.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");

    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  /* Copy Email Action
     ====================================================================== */

  function copyEmail() {
    var email = data.profile.email;
    var labelEl = document.getElementById("copy-email-label");
    var btn = document.getElementById("copy-email-btn");
    if (!email || !labelEl || !btn) return;

    function showCopied() {
      labelEl.textContent = "Copied!";
      setTimeout(function () {
        labelEl.textContent = "Copy Email";
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopied).catch(function () {
        fallbackCopy(email, showCopied);
      });
    } else {
      fallbackCopy(email, showCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      onDone();
    } catch (err) {
      // Ignore if clipboard is blocked
    }
  }

  /* Event Binding & Initialization
     ====================================================================== */

  function bindEvents() {
    // Sync theme toggle aria state with pre-painted theme
    setTheme(getTheme());

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        setTheme(getTheme() === "dark" ? "light" : "dark");
      });
    }

    // Mobile navigation drawer
    var mobileBtn = document.getElementById("mobile-menu-toggle");
    var mobileNav = document.getElementById("mobile-nav");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", function () {
        var isOpen = mobileBtn.getAttribute("aria-expanded") === "true";
        mobileBtn.setAttribute("aria-expanded", String(!isOpen));
        mobileNav.hidden = isOpen;
      });
      mobileNav.addEventListener("click", function (ev) {
        if (ev.target.closest("a")) {
          mobileBtn.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        }
      });
    }

    // Category filter pills
    var filterPills = document.getElementById("filter-pills");
    if (filterPills) {
      filterPills.addEventListener("click", function (ev) {
        var pill = ev.target.closest(".filter-pill");
        if (!pill) return;
        state.activeCategory = pill.getAttribute("data-category") || "All";
        renderFilters();
        renderProjects();
      });
    }

    // Project card clicks
    var projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid) {
      projectsGrid.addEventListener("click", function (ev) {
        var card = ev.target.closest(".project-card");
        if (!card) return;
        openModal(card.getAttribute("data-project-id"), card);
      });
    }

    // Modal close button, backdrop click, and Escape key
    var modal = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeModal();
    });

    // Copy email button
    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", copyEmail);
    }
  }

  populateProfile();
  renderFilters();
  renderProjects();
  renderSkills();
  renderTimelineList("experience-timeline", "experience-count", data.experience);
  renderTimelineList("education-timeline", "education-count", data.education);
  bindEvents();
})();
