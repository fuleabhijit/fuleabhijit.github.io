/* =========================================================
   app.js — shared shell + home page behaviour
   ========================================================= */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = reducedMotion.matches;
  var calendlyWidgetPromise;

  function loadCalendlyStyles() {
    if (document.querySelector("[data-calendly-widget-styles]")) {
      return Promise.resolve();
    }

    return new Promise(function (resolve, reject) {
      var stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "https://assets.calendly.com/assets/external/widget.css";
      stylesheet.setAttribute("data-calendly-widget-styles", "");
      stylesheet.onload = resolve;
      stylesheet.onerror = function () {
        stylesheet.remove();
        reject(new Error("Calendly widget styles could not be loaded."));
      };
      document.head.appendChild(stylesheet);
    });
  }

  function loadCalendlyScript() {
    if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
      return Promise.resolve(window.Calendly);
    }

    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = function () {
        if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
          resolve(window.Calendly);
        } else {
          script.remove();
          reject(new Error("Calendly popup API was not available after the widget loaded."));
        }
      };
      script.onerror = function () {
        script.remove();
        reject(new Error("Calendly widget script could not be loaded."));
      };
      document.head.appendChild(script);
    });
  }

  function loadCalendlyWidget() {
    if (!calendlyWidgetPromise) {
      calendlyWidgetPromise = Promise.all([loadCalendlyStyles(), loadCalendlyScript()])
        .then(function (results) { return results[1]; })
        .catch(function (error) {
          calendlyWidgetPromise = null;
          throw error;
        });
    }

    return calendlyWidgetPromise;
  }

  /* ---------------- icons ---------------- */
  var ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .3.2.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.2 8.65 22 11 22 14.1V21h-4v-6.1c0-1.45-.03-3.3-2-3.3-2.01 0-2.32 1.57-2.32 3.2V21h-4z"/></svg>',
    whatsapp: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3.5a12.1 12.1 0 0 0-10.4 18.3L4 28l6.5-1.7A12.1 12.1 0 1 0 16 3.5Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.2 9.5c.3-.6.6-.6.9-.6h.7c.2 0 .4.1.5.4l1 2.3c.1.3.1.5-.1.7l-.7.8c-.2.2-.2.4 0 .7.7 1.1 1.6 2 2.7 2.6.3.2.5.1.7-.1l.9-1c.2-.2.4-.3.7-.2l2.2 1.1c.3.1.4.3.4.5 0 .3-.2 1.5-1 2.1-.7.6-1.5.8-2.3.6-.7-.1-1.6-.5-2.7-1.1-1.7-.9-3.2-2.3-4.3-3.8-.8-1-1.3-2.2-1.4-3.1-.1-.7.2-1.3.8-1.9Z" fill="currentColor"/></svg>'
  };

  /* ---------------- shared shell ---------------- */
  function fillShell() {
    $$("[data-site-name]").forEach(function (el) { el.textContent = SITE.name; });
    $$("[data-site-role]").forEach(function (el) { el.textContent = SITE.role; });
    $$("[data-availability]").forEach(function (el) { el.textContent = SITE.availability; });
    if (SITE.whatsappNumber && SITE.whatsappMessage) {
      var whatsappLink = document.createElement("a");
      whatsappLink.className = "whatsapp-float";
      whatsappLink.href = "https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(SITE.whatsappMessage);
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
      whatsappLink.setAttribute("aria-label", "Chat with Abhijit on WhatsApp (opens in a new tab)");
      whatsappLink.title = "Chat on WhatsApp";
      whatsappLink.innerHTML = ICONS.whatsapp;
      document.body.appendChild(whatsappLink);
    }
    var bookingHref = SITE.calLink || "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Let's talk about a project");
    $$("[data-booking-link]").forEach(function (el) {
      el.href = bookingHref;
      if (SITE.calLink) {
        el.addEventListener("click", function (event) {
          event.preventDefault();
          loadCalendlyWidget().then(function (calendly) {
            calendly.initPopupWidget({ url: bookingHref });
          }).catch(function (error) {
            console.error("Could not open the Calendly popup. Opening the booking page instead.", error);
            window.location.assign(bookingHref);
          });
        });
      }
    });
    var socials = $("[data-socials]");
    if (socials) {
      socials.innerHTML = [
        ['instagram', SITE.socials.instagram, "Instagram"],
        ['github', SITE.socials.github, "GitHub"],
        ['linkedin', SITE.socials.linkedin, "LinkedIn"]
      ].filter(function (s) { return s[1]; }).map(function (s) {
        return '<a class="icon-btn" href="' + s[1] + '" target="_blank" rel="noopener" aria-label="' + s[2] + '">' + ICONS[s[0]] + "</a>";
      }).join("");
      socials.hidden = !socials.innerHTML;
    }

    var bio = $("[data-bio]");
    if (bio) {
      bio.innerHTML = SITE.bioStart + "<span class=\"mark-mint mark-tight\">" + SITE.bioMark + "</span>" + SITE.bioEnd;
    }

    $$("[data-client-list]").forEach(function (list) {
      CLIENTS.forEach(function (name) {
        var item = document.createElement("li");
        item.textContent = name;
        list.appendChild(item);
      });
    });
  }

  function initEnding() {
    var ending = $("[data-ending]");
    if (!ending) return;
    var firstName = SITE.wordmark || SITE.name.trim().split(/\s+/)[0].toLowerCase();
    var socialLinks = [
      ["LinkedIn", SITE.socials.linkedin],
      ["GitHub", SITE.socials.github]
    ].filter(function (social) { return social[1]; }).map(function (social) {
      return '<a href="' + social[1] + '" target="_blank" rel="noopener" data-scramble-link>' + social[0] + "</a>";
    }).join("");
    ending.innerHTML =
      '<div class="ending__art" aria-hidden="true"><img src="assets/hands-light.webp?v=1" alt="" width="2400" height="760" loading="lazy" /></div>' +
      '<div class="container ending__inner">' +
        '<div class="ending__mid">' +
          '<p class="ending__status"><span class="dot" aria-hidden="true"></span><span>' + SITE.availability + '</span></p>' +
          '<nav class="ending__cols" aria-label="Footer">' +
            '<div class="ending__col">' +
              '<p class="ending__label">Menu</p>' +
              '<a href="index.html" data-scramble-link>Home</a>' +
              '<a href="index.html#projects" data-scramble-link>Work</a>' +
              '<a href="about.html" data-scramble-link>About</a>' +
              '<a href="index.html#contact" data-scramble-link>Contact</a>' +
            '</div>' +
            '<div class="ending__col">' +
              '<p class="ending__label">Contact</p>' +
              '<a href="mailto:' + SITE.email + '" data-scramble-link>Email</a>' +
              socialLinks +
            '</div>' +
          '</nav>' +
        '</div>' +
        '<p class="ending__credit"><span>Designed and built by <strong>' + SITE.name.split(/\s+/)[0] + '</strong></span><span class="ending__sep" aria-hidden="true">·</span><span>' + SITE.copyright + '</span></p>' +
        '<p class="ending__wordmark" aria-hidden="true" data-scramble-once data-scramble-text="' + firstName + '">' + firstName + '</p>' +
      '</div>';
    if (location.pathname.endsWith("/about.html")) {
      $$("[data-scramble-link], [data-scramble-once]", ending).forEach(function (el) {
        el.removeAttribute("data-scramble-link");
        el.removeAttribute("data-scramble-once");
        el.removeAttribute("data-scramble-text");
      });
    }
  }

  function initEndingReveal() {
    var ending = $("[data-ending]");
    if (!ending) return;
    if (!("IntersectionObserver" in window) || reduced) {
      ending.classList.add("is-in");
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          ending.classList.add("is-in");
          observer.unobserve(ending);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    observer.observe(ending);
  }

  function initMagneticCta() {
    var cta = $(".nav__cta");
    if (!cta) return;
    var coarsePointer = window.matchMedia("(pointer: coarse)");
    var rect = null;
    cta.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "mouse" && !coarsePointer.matches && !reducedMotion.matches) {
        rect = cta.getBoundingClientRect();
        cta.classList.add("is-magnetic");
      }
    });
    cta.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse" || coarsePointer.matches || reducedMotion.matches || !rect) return;
      var x = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
      var y = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
      cta.style.transform = "translate(" + (x * 6).toFixed(1) + "px," + (y * 4).toFixed(1) + "px)";
    });
    cta.addEventListener("pointerleave", function () {
      rect = null;
      cta.classList.remove("is-magnetic");
      cta.style.transform = "";
    });
    var resetForReducedMotion = function (event) {
      if (!event.matches) return;
      rect = null;
      cta.classList.remove("is-magnetic");
      cta.style.transform = "";
    };
    reducedMotion.addEventListener ? reducedMotion.addEventListener("change", resetForReducedMotion) : reducedMotion.addListener(resetForReducedMotion);
  }

  /* ---------------- reveal on scroll ---------------- */
  function initReveal() {
    var supportsViewTimeline = window.CSS &&
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: entry 10% cover 32%");
    var targets = supportsViewTimeline
      ? $$(".hero__copy, .collab__card, .reveal .eyebrow--underlined")
      : $$(".reveal");
    if (!("IntersectionObserver" in window) || reduced) {
      targets.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- projects gallery ---------------- */
  function initProjects() {
    var stack = $("[data-stack]");
    if (!stack) return;

    $("[data-projects-heading]").textContent = PROJECT_SECTION.heading;
    $("[data-projects-lede]").textContent = PROJECT_SECTION.lede;
    var upcoming = $("[data-projects-upcoming]");
    if (upcoming) {
      upcoming.textContent = PROJECT_SECTION.upcoming || "";
      upcoming.hidden = !PROJECT_SECTION.upcoming;
    }

    var dashes = $("[data-dashes]");
    if (!PROJECTS.length) {
      stack.remove();
      if (dashes) dashes.remove();
      $("#projects").classList.add("projects--empty");
      return;
    }
    dashes.innerHTML = PROJECTS.map(function (p, i) {
      return '<button class="dash' + (i === 0 ? " is-active" : "") + '" type="button" aria-label="Scroll to ' + p.title + '" aria-current="' + (i === 0 ? "step" : "false") + '" data-dash="' + i + '"></button>';
    }).join("");

    stack.innerHTML = PROJECTS.map(function (p, i) {
      var preview = p.href && p.image
        ? '<a class="case__media" href="' + p.href + '" target="_blank" rel="noopener" aria-label="' + p.title + ' — open site">' +
            '<img src="' + p.image + '" alt="' + p.title + ' screenshot" loading="lazy" width="1200" height="750" />' +
            '<span class="case__scrim" aria-hidden="true"></span>' +
          '</a>'
        : "";
      var features = (p.tech || []).slice(0, 4).map(function (t) { return '<span class="chip">' + t + '</span>'; }).join("");
      var visitLink = p.href
        ? '<a class="case__link" href="' + p.href + '" target="_blank" rel="noopener">View site <span aria-hidden="true">→</span></a>'
        : "";
      return '' +
        '<article class="case" data-i="' + i + '" aria-labelledby="project-title-' + i + '">' +
          preview +
          '<div class="case__body">' +
            '<div class="case__meta">' +
              '<span class="case__index">' + String(i + 1).padStart(2, "0") + '</span>' +
              (p.tag ? '<span class="tag tag--sm">' + p.tag + '</span>' : "") +
              visitLink +
            '</div>' +
            '<h3 class="case__title" id="project-title-' + i + '">' + p.title + '</h3>' +
            '<p class="case__line">' + p.summary + '</p>' +
            (features ? '<div class="chips chips--sm">' + features + '</div>' : "") +
          '</div>' +
        '</article>';
    }).join("");
  }

  function initStack() {
    var stack = $("[data-stack]");
    if (!stack || !PROJECTS.length) return null;
    var cards = $$(".case", stack);
    var dashes = $("[data-dashes]");
    var dashEls = $$("[data-dash]", dashes);
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var active = -1;

    function setActive(index) {
      if (index === active) return;
      active = index;
      cards.forEach(function (card, i) {
        card.classList.toggle("is-active", i === index);
      });
      dashEls.forEach(function (dash, i) {
        dash.classList.toggle("is-active", i === index);
        dash.setAttribute("aria-current", i === index ? "step" : "false");
      });
    }

    function readFrame() {
      var middle = window.innerHeight / 2;
      var closest = 0;
      var closestDistance = Infinity;
      cards.forEach(function (card, i) {
        var rect = card.getBoundingClientRect();
        var distance = Math.abs(rect.top + rect.height / 2 - middle);
        if (distance < closestDistance) {
          closest = i;
          closestDistance = distance;
        }
      });
      return closest;
    }

    function paint(index) {
      setActive(index);
    }

    dashEls.forEach(function (dash, i) {
      dash.addEventListener("click", function () {
        cards[i].scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
      });
    });

    paint(readFrame());

    return { read: readFrame, paint: paint };
  }

  function initScrollMotion(stackController) {
    var nav = $(".nav");
    var progress = $("[data-scroll-progress]");
    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var raf = null;
    var listening = false;

    function setListening(shouldListen) {
      if (listening === shouldListen) return;
      if (shouldListen) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
      } else {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
      listening = shouldListen;
    }

    function update() {
      raf = null;

      var scrollY = window.scrollY;
      var viewportHeight = window.innerHeight;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
      var pageProgress = scrollY / maxScroll;
      var stackFrame = stackController ? stackController.read() : null;

      if (!motionQuery.matches) {
        if (nav) nav.classList.toggle("is-scrolled", scrollY > 80);
        if (progress) {
          progress.style.transform = "scaleX(" + Math.max(0, Math.min(1, pageProgress)).toFixed(4) + ")";
        }
      }
      if (stackController) stackController.paint(stackFrame);
    }

    function schedule() {
      if (raf !== null) return;
      raf = requestAnimationFrame(update);
    }

    function syncMotion() {
      setListening(!motionQuery.matches || Boolean(stackController));
      if (motionQuery.matches) {
        if (nav) nav.classList.remove("is-scrolled");
        if (progress) progress.style.transform = "scaleX(0)";
        if (stackController) {
          schedule();
        } else {
          if (raf !== null) window.cancelAnimationFrame(raf);
          raf = null;
        }
      } else {
        schedule();
      }
    }

    setListening(!motionQuery.matches || Boolean(stackController));
    if (listening) schedule();
    motionQuery.addEventListener ? motionQuery.addEventListener("change", syncMotion) : motionQuery.addListener(syncMotion);
  }

  function initAbout() {
    var root = $("[data-about-page]");
    if (!root) return;

    function create(tag, className, text) {
      var el = document.createElement(tag);
      if (className) el.className = className;
      if (text !== undefined) el.textContent = text;
      return el;
    }

    $("[data-about-eyebrow]", root).textContent = ABOUT.eyebrow;
    var heading = $("[data-about-heading]", root);
    heading.textContent = ABOUT.heading;
    heading.setAttribute("aria-label", ABOUT.heading);
    $("[data-about-lede]", root).textContent = ABOUT.lede;

    var body = $("[data-about-body]", root);
    ABOUT.body.forEach(function (copy) {
      body.appendChild(create("p", "about-page__paragraph", copy));
    });

    var facts = $("[data-about-facts]", root);
    ABOUT.facts.forEach(function (fact) {
      var item = create("div", "about-page__fact");
      item.appendChild(create("dt", "about-page__fact-label", fact.label));
      item.appendChild(create("dd", "about-page__fact-value", fact.value));
      facts.appendChild(item);
    });

    var experience = $("[data-about-experience]", root);
    ABOUT.experience.forEach(function (item) {
      var entry = create("article", "about-page__entry");
      var top = create("div", "about-page__entry-top");
      var title = create("div", "about-page__entry-title");
      title.appendChild(create("p", "about-page__entry-role", item.role));
      title.appendChild(create("h3", "about-page__entry-company", item.company));
      top.appendChild(title);
      var meta = create("div", "about-page__entry-meta");
      meta.appendChild(create("p", "", item.period));
      meta.appendChild(create("p", "", item.place));
      top.appendChild(meta);
      entry.appendChild(top);

      var points = item.points.filter(function (point) { return point.charAt(0) !== "["; });
      if (points.length) {
        var list = create("ul", "about-page__entry-points");
        points.forEach(function (point) { list.appendChild(create("li", "", point)); });
        entry.appendChild(list);
      }
      experience.appendChild(entry);
    });

    $("[data-about-cta-line]", root).textContent = ABOUT.cta.line;
    var cta = $("[data-about-cta]", root);
    cta.textContent = ABOUT.cta.label;
    cta.href = ABOUT.cta.href.charAt(0) === "#" ? "index.html" + ABOUT.cta.href : ABOUT.cta.href;
  }

  /* ---------------- collab + contact ---------------- */
  function initStatic() {
    var ce = $("[data-collab-eyebrow]"); if (ce) ce.textContent = COLLAB_BAND.eyebrow;
    var ch = $("[data-collab-heading]"); if (ch) ch.textContent = COLLAB_BAND.heading;
    var cb = $("[data-collab-body]"); if (cb) cb.textContent = COLLAB_BAND.body;
    var cc = $("[data-collab-cta]"); if (cc) cc.textContent = COLLAB_BAND.cta;

    var cte = $("[data-contact-eyebrow]"); if (cte) cte.textContent = CONTACT.eyebrow;
    var contactHeading = $("[data-contact-heading]");
    if (contactHeading) {
      contactHeading.innerHTML = CONTACT.headingStart + '<span class="mark-mint">' + CONTACT.headingMark + '</span>.';
      contactHeading.setAttribute("aria-label", CONTACT.headingStart + CONTACT.headingMark + ".");
    }
    var ctb = $("[data-contact-body]"); if (ctb) ctb.textContent = CONTACT.body;
    var contactEmail = $("[data-contact-email]");
    if (contactEmail) {
      contactEmail.textContent = SITE.email;
      contactEmail.href = "mailto:" + SITE.email;
    }
    var ln = $("[data-label-name]"); if (ln) ln.textContent = CONTACT.labels.name;
    var le = $("[data-label-email]"); if (le) le.textContent = CONTACT.labels.email;
    var lm = $("[data-label-message]"); if (lm) lm.textContent = CONTACT.labels.message;
    var ph = $("[data-placeholder]"); if (ph) ph.placeholder = CONTACT.placeholder;
    var sb = $("[data-submit-label]"); if (sb) sb.textContent = CONTACT.submit;
    var submit = $("[data-submit]");
    if (submit) submit.setAttribute("aria-label", CONTACT.submit);
    var note = $("[data-form-note]");
    if (note) note.textContent = CONTACT.note;

    var form = $("[data-form]");
    if (form) {
      var fields = $$("input, textarea", form);
      var status = $("[data-form-status]", form);
      function syncField(field) {
        var wrapper = field.parentNode;
        wrapper.classList.toggle("is-filled", Boolean(field.value.trim()));
      }
      fields.forEach(function (field) {
        syncField(field);
        field.addEventListener("input", function () {
          syncField(field);
          field.parentNode.classList.remove("is-invalid");
          field.removeAttribute("aria-invalid");
        });
      });

      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        var ok = true;
        var firstInvalid = null;
        fields.forEach(function (f) {
          var invalid = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
          var wrapper = f.parentNode;
          if (invalid) {
            ok = false;
            f.setAttribute("aria-invalid", "true");
            wrapper.classList.remove("is-invalid");
            if (!reducedMotion.matches) void wrapper.offsetWidth;
            wrapper.classList.add("is-invalid");
            if (!firstInvalid) firstInvalid = f;
          } else {
            f.removeAttribute("aria-invalid");
            wrapper.classList.remove("is-invalid");
          }
        });
        if (!ok) {
          if (status) status.textContent = "Please check the highlighted fields.";
          firstInvalid.focus();
          return;
        }
        var btn = $("[data-submit]");
        var label = $("[data-submit-label]", btn);
        var original = label.textContent;
        if (!SITE.formEndpoint) {
          var data = new FormData(form);
          var subject = encodeURIComponent("Website inquiry from " + data.get("name"));
          var message = encodeURIComponent(
            "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message")
          );
          var mailto = "mailto:" + SITE.email + "?subject=" + subject + "&body=" + message;
          if (status) {
            status.textContent = "Your email app should open with this message. If it doesn't, ";
            var fallback = document.createElement("a");
            fallback.href = mailto;
            fallback.textContent = "send it by email";
            status.appendChild(fallback);
            fallback.focus();
          }
          window.location.href = mailto;
          return;
        }

        btn.disabled = true;
        btn.setAttribute("aria-label", "Sending message");
        label.textContent = "Sending…";
        btn.classList.add("is-sending");
        try {
          var response = await fetch(SITE.formEndpoint, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new FormData(form)
          });
          if (!response.ok) throw new Error("Form endpoint returned " + response.status);
          var success = CONTACT.success;
          window.scrambleText(label, success, 500);
          btn.setAttribute("aria-label", success);
          btn.classList.remove("is-sending");
          btn.classList.add("is-sent");
          if (status) status.textContent = success;
          form.reset();
          fields.forEach(function (field) {
            syncField(field);
            field.removeAttribute("aria-invalid");
          });
          setTimeout(function () {
            label.textContent = original;
            btn.setAttribute("aria-label", original);
            btn.classList.remove("is-sent", "is-sending");
            btn.disabled = false;
          }, 4000);
        } catch (error) {
          console.error("Contact form submission failed:", error);
          btn.classList.remove("is-sending");
          btn.disabled = false;
          btn.setAttribute("aria-label", original);
          label.textContent = original;
          if (status) status.textContent = CONTACT.error.replace("{email}", SITE.email);
        }
      });
    }
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillShell();
    initEnding();
    initEndingReveal();
    initAbout();
    initMagneticCta();
    initStatic();
    initProjects();
    var stackController = initStack();
    initScrollMotion(stackController);
    initReveal();
  });
})();
