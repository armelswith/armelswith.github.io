/* =========================================================
   Armel Swith — Portfolio
   Interactions : menu mobile, lien actif, apparition au
   défilement, formulaire de contact (mailto / copie).
   Aucune dépendance externe. Aucune donnée envoyée à un serveur.
   ========================================================= */
(function () {
  "use strict";

  var CONTACT_EMAIL = "armelswith@gmail.com";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  /* ---------- Année dans le pied de page ---------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- En-tête : état au défilement ---------- */
  var header = $("#header");

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- Lien de navigation actif ---------- */
  var navLinks = $$(".nav__link");

  if ("IntersectionObserver" in window && navLinks.length) {
    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    // Le hero est observé lui aussi pour retirer l'état actif en haut de page
    var heroSection = document.getElementById("accueil");
    if (heroSection && sections.indexOf(heroSection) === -1) sections.push(heroSection);

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            var active = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- Menu mobile ---------- */
  var burger = $("#burger");
  var mobileNav = $("#mobile-nav");

  function setMenu(open) {
    if (!burger || !mobileNav) return;
    burger.classList.toggle("is-open", open);
    mobileNav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }

  if (burger && mobileNav) {
    burger.addEventListener("click", function () {
      setMenu(!mobileNav.classList.contains("is-open"));
    });

    $$("a", mobileNav).forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setMenu(false);
        burger.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!mobileNav.classList.contains("is-open")) return;
      if (header && !header.contains(event.target)) setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- Apparition progressive au défilement ---------- */
  var revealEls = $$(".reveal");

  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      el.classList.add("reveal--pending");
      revealObserver.observe(el);
    });
  }

  /* ---------- Flottement lié au défilement (images & cartes) ---------- */
  var floatEls = $$("[data-float]");

  if (floatEls.length && !reduceMotion && "requestAnimationFrame" in window) {
    var floatItems = floatEls.map(function (el) {
      var amp = parseFloat(el.getAttribute("data-float-amp"));
      return {
        el: el,
        amp: isNaN(amp) ? 18 : amp,
        current: 0,
        target: 0,
        visible: false
      };
    });

    var floatMobile = window.innerWidth <= 640;
    var floatTicking = false;
    var floatRunning = false;

    function clampFloat(value) {
      return Math.min(1, Math.max(-1, value));
    }

    function findFloatItem(el) {
      for (var i = 0; i < floatItems.length; i++) {
        if (floatItems[i].el === el) return floatItems[i];
      }
      return null;
    }

    function measureFloats() {
      var viewport = window.innerHeight || 800;
      var half = viewport / 2;
      // Sur mobile, le mouvement est plus discret pour rester confortable.
      var factor = floatMobile ? 0.6 : 1;

      floatItems.forEach(function (item) {
        if (!item.visible) return;
        var rect = item.el.getBoundingClientRect();
        var center = rect.top + rect.height / 2;
        // -1 en haut de l'écran, 0 au centre, +1 en bas :
        // l'élément flotte doucement à contre-sens du défilement, vers le bas comme vers le haut.
        var progress = clampFloat((center - half) / (half + rect.height / 2));
        item.target = progress * item.amp * factor;
      });
    }

    function animateFloats() {
      var moving = false;

      floatItems.forEach(function (item) {
        if (!item.visible) return;
        var delta = item.target - item.current;
        if (Math.abs(delta) > 0.05) {
          item.current += delta * 0.12;
          moving = true;
        } else {
          item.current = item.target;
        }
        item.el.style.setProperty("--float-y", item.current.toFixed(2) + "px");
      });

      if (moving) {
        window.requestAnimationFrame(animateFloats);
      } else {
        floatRunning = false;
      }
    }

    function requestFloatFrame() {
      if (floatTicking) return;
      floatTicking = true;
      window.requestAnimationFrame(function () {
        floatTicking = false;
        measureFloats();
        if (!floatRunning) {
          floatRunning = true;
          animateFloats();
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var floatObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var item = findFloatItem(entry.target);
            if (!item) return;
            item.visible = entry.isIntersecting;
            if (item.visible) requestFloatFrame();
          });
        },
        { rootMargin: "18% 0px 18% 0px", threshold: 0 }
      );

      floatItems.forEach(function (item) {
        floatObserver.observe(item.el);
      });
    } else {
      floatItems.forEach(function (item) {
        item.visible = true;
      });
      requestFloatFrame();
    }

    window.addEventListener("scroll", requestFloatFrame, { passive: true });
    window.addEventListener(
      "resize",
      function () {
        floatMobile = window.innerWidth <= 640;
        requestFloatFrame();
      },
      { passive: true }
    );
    window.addEventListener("load", requestFloatFrame);
    requestFloatFrame();
  }

  /* ---------- Formulaire de contact ---------- */
  var form = $("#contact-form");
  var successBox = $("#form-success");

  // Messages préremplis depuis les boutons « Demander une démo »
  $$("[data-prefill-subject]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      if (!form) return;
      var subject = trigger.getAttribute("data-prefill-subject") || "";
      var message = trigger.getAttribute("data-prefill-message") || "";
      var subjectField = $("#sujet");
      var messageField = $("#message");

      if (subjectField && subject) {
        var exists = $$("option", subjectField).some(function (option) {
          return option.value === subject || option.textContent.trim() === subject;
        });
        if (exists) subjectField.value = subject;
      }

      if (messageField && message && messageField.value.trim() === "") {
        messageField.value = message;
      }

      if (successBox) successBox.hidden = true;
    });
  });

  if (form) {
    var fields = {
      nom: $("#nom"),
      email: $("#email"),
      message: $("#message")
    };

    var subjectField = $("#sujet");
    var mailtoFallback = $("#mailto-fallback");
    var copyButton = $("#copy-message");
    var copyLabel = $("#copy-message-label");
    var lastMailto = "";
    var lastMessageText = "";
    var copyResetTimer = null;

    function cleanValue(field) {
      return field.value.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
    }

    function setError(field, message) {
      var errorEl = $("#" + field.id + "-error");
      var wrapper = field.closest(".field");
      if (message) {
        if (wrapper) wrapper.classList.add("is-invalid");
        field.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = message;
      } else {
        if (wrapper) wrapper.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");
        if (errorEl) errorEl.textContent = "";
      }
    }

    function validateField(name) {
      var field = fields[name];
      if (!field) return true;
      var value = cleanValue(field);

      if (name === "nom") {
        if (value.length < 2) {
          setError(field, "Merci d'indiquer votre nom complet.");
          return false;
        }
        if (value.length > 80) {
          setError(field, "Le nom est trop long (80 caractères maximum).");
          return false;
        }
      }

      if (name === "email") {
        if (value === "") {
          setError(field, "Merci d'indiquer votre adresse email.");
          return false;
        }
        if (value.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          setError(field, "Merci d'indiquer une adresse email valide.");
          return false;
        }
      }

      if (name === "message") {
        if (value.length < 10) {
          setError(field, "Décrivez votre projet en quelques mots (10 caractères minimum).");
          return false;
        }
        if (value.length > 2000) {
          setError(field, "Le message est trop long (2000 caractères maximum).");
          return false;
        }
      }

      setError(field, "");
      return true;
    }

    Object.keys(fields).forEach(function (name) {
      var field = fields[name];
      if (!field) return;
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(name);
        if (successBox) successBox.hidden = true;
      });
      field.addEventListener("blur", function () {
        if (field.value.trim() !== "" || field.getAttribute("aria-invalid") === "true") {
          validateField(name);
        }
      });
    });

    if (subjectField) {
      subjectField.addEventListener("change", function () {
        if (successBox) successBox.hidden = true;
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Champ leurre anti-robots : s'il est rempli, on ignore l'envoi
      var honeypot = $("#site_web");
      if (honeypot && honeypot.value.trim() !== "") return;

      var order = ["nom", "email", "message"];
      var firstInvalid = null;

      order.forEach(function (name) {
        var valid = validateField(name);
        if (!valid && !firstInvalid) firstInvalid = fields[name];
      });

      if (firstInvalid) {
        if (successBox) successBox.hidden = true;
        firstInvalid.focus();
        return;
      }

      var nom = cleanValue(fields.nom);
      var email = cleanValue(fields.email);
      var message = cleanValue(fields.message);
      var projet = subjectField ? subjectField.value : "Autre projet";

      var subject = "[Portfolio] " + projet + " — " + nom;
      var body = [
        "Bonjour Armel,",
        "",
        message,
        "",
        "—",
        "Nom : " + nom,
        "Email : " + email,
        "Type de projet : " + projet
      ].join("\n");

      lastMessageText = body;
      lastMailto =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (mailtoFallback) mailtoFallback.href = lastMailto;

      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "nearest"
        });
      }

      // Ouvre la messagerie du visiteur avec le message prérempli.
      // Aucune donnée n'est envoyée ni stockée par le site.
      window.location.href = lastMailto;
    });

    function copyText(text, onDone) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { onDone(true); },
          function () { fallbackCopy(text, onDone); }
        );
      } else {
        fallbackCopy(text, onDone);
      }
    }

    function fallbackCopy(text, onDone) {
      try {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.className = "visually-hidden";
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        onDone(ok);
      } catch (error) {
        onDone(false);
      }
    }

    if (copyButton && copyLabel) {
      copyButton.addEventListener("click", function () {
        if (!lastMessageText) return;
        copyText(lastMessageText, function (ok) {
          copyLabel.textContent = ok ? "Message copié !" : "Copie impossible";
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(function () {
            copyLabel.textContent = "Copier le message";
          }, 2600);
        });
      });
    }
  }
})();
