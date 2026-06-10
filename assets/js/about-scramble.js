(function () {
  const intro = document.querySelector("[data-about-scramble]");
  const illustration = document.querySelector("[data-about-illustration]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (window.gsap && window.ScrambleTextPlugin) {
    gsap.registerPlugin(ScrambleTextPlugin);
  }

  if (illustration) {
    const stage = illustration.querySelector(".about-task-illustration__stage");
    const swipe = illustration.querySelector(".about-task-illustration__swipe");
    const layers = illustration.querySelectorAll(".about-task-illustration__layer");
    const arm = illustration.querySelector(".about-task-illustration__arm");
    const eyes = illustration.querySelector(".about-task-illustration__eyes");
    const computer = illustration.querySelector(".about-task-illustration__computer");
    const themeToggle = illustration.querySelector("[data-about-theme-toggle]");
    const cvToggle = illustration.querySelector("[data-about-cv-toggle]");
    const cvPopup = document.querySelector("[data-about-cv-popup]");
    const cvPopupCloseButtons = document.querySelectorAll("[data-about-cv-close]");
    const storageKey = "aboutAssistantPositionV2";

    function clampAssistantPosition(x, y) {
      const rect = illustration.getBoundingClientRect();
      const padding = 12;
      const maxX = window.innerWidth - rect.width - padding;
      const maxY = window.innerHeight - rect.height - padding;

      return {
        x: Math.min(Math.max(padding, x), Math.max(padding, maxX)),
        y: Math.min(Math.max(padding, y), Math.max(padding, maxY)),
      };
    }

    function setAssistantPosition(x, y) {
      const next = clampAssistantPosition(x, y);

      illustration.style.left = `${next.x}px`;
      illustration.style.top = `${next.y}px`;
      illustration.style.right = "auto";
      illustration.style.bottom = "auto";

      return next;
    }

    function restoreAssistantPosition() {
      try {
        const stored = JSON.parse(window.localStorage.getItem(storageKey));

        if (stored && Number.isFinite(stored.x) && Number.isFinite(stored.y)) {
          setAssistantPosition(stored.x, stored.y);
        }
      } catch (error) {
        window.localStorage.removeItem(storageKey);
      }
    }

    function saveAssistantPosition(position) {
      window.localStorage.setItem(storageKey, JSON.stringify(position));
    }

    restoreAssistantPosition();

    let dragState = null;
    let suppressNextClick = false;

    function setAssistantToolsOpen(isOpen) {
      illustration.classList.toggle("is-tools-open", isOpen);
      illustration.setAttribute("aria-expanded", String(isOpen));
    }

    function toggleAssistantTools() {
      setAssistantToolsOpen(!illustration.classList.contains("is-tools-open"));
    }

    function setCvPopupOpen(isOpen) {
      if (!cvPopup) {
        return;
      }

      cvPopup.classList.toggle("is-open", isOpen);
      cvPopup.setAttribute("aria-hidden", String(!isOpen));
      document.body.classList.toggle("about-cv-popup-open", isOpen);
    }

    if (themeToggle) {
      function updateAssistantThemeToggleLabel() {
        if (typeof determineComputedTheme !== "function") {
          return;
        }

        const theme = determineComputedTheme();
        const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
        themeToggle.setAttribute("aria-label", label);
        themeToggle.setAttribute("title", label);
      }

      themeToggle.addEventListener("pointerdown", function (event) {
        event.stopPropagation();
      });

      themeToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        setAssistantToolsOpen(false);

        if (typeof toggleThemeSetting === "function") {
          toggleThemeSetting();
          updateAssistantThemeToggleLabel();
        }
      });

      updateAssistantThemeToggleLabel();

      const themeObserver = new MutationObserver(updateAssistantThemeToggleLabel);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    }

    if (cvToggle && cvPopup) {
      cvToggle.addEventListener("pointerdown", function (event) {
        event.stopPropagation();
      });

      cvToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        setAssistantToolsOpen(false);
        setCvPopupOpen(true);
      });

      cvPopupCloseButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          setCvPopupOpen(false);
        });
      });
    }

    illustration.addEventListener("pointerdown", function (event) {
      if (event.button !== undefined && event.button !== 0) {
        return;
      }

      const rect = illustration.getBoundingClientRect();

      dragState = {
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
        startX: event.clientX,
        startY: event.clientY,
        moved: false,
      };

      illustration.classList.add("is-dragging");
      illustration.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    illustration.addEventListener("pointermove", function (event) {
      if (!dragState || event.pointerId !== dragState.pointerId) {
        return;
      }

      const position = setAssistantPosition(event.clientX - dragState.offsetX, event.clientY - dragState.offsetY);
      dragState.position = position;
      dragState.moved = dragState.moved || Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY) > 5;
    });

    function endDrag(event) {
      if (!dragState || event.pointerId !== dragState.pointerId) {
        return;
      }

      illustration.classList.remove("is-dragging");

      if (dragState.position) {
        saveAssistantPosition(dragState.position);
      }

      suppressNextClick = dragState.moved;
      dragState = null;
    }

    illustration.addEventListener("pointerup", endDrag);
    illustration.addEventListener("pointercancel", endDrag);
    illustration.addEventListener("click", function (event) {
      if (event.target.closest("[data-about-theme-toggle], [data-about-cv-toggle]")) {
        return;
      }

      if (suppressNextClick) {
        suppressNextClick = false;
        return;
      }

      toggleAssistantTools();
    });

    document.addEventListener("click", function (event) {
      if (!illustration.contains(event.target)) {
        setAssistantToolsOpen(false);
      }
    });

    illustration.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleAssistantTools();
      } else if (event.key === "Escape") {
        setAssistantToolsOpen(false);
        setCvPopupOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setCvPopupOpen(false);
      }
    });
    window.addEventListener("resize", function () {
      const rect = illustration.getBoundingClientRect();
      const position = setAssistantPosition(rect.left, rect.top);

      saveAssistantPosition(position);
    });

    if (prefersReducedMotion || !window.gsap) {
      return;
    }

    gsap.set(stage, { clipPath: "inset(0 100% 0 0)" });
    gsap.set(swipe, { xPercent: -112 });
    gsap.set(layers, { opacity: 0, x: -18 });

    const reveal = gsap.timeline({ defaults: { ease: "power3.out" } });
    reveal
      .to(stage, { clipPath: "inset(0 0% 0 0)", duration: 0.9 })
      .to(swipe, { xPercent: 112, duration: 0.9 }, "<")
      .to(layers, { opacity: 1, x: 0, duration: 0.65, stagger: 0.055 }, "<0.12");

    function moveArm() {
      gsap.to(arm, {
        x: gsap.utils.random(-8, 9, 0.5),
        duration: gsap.utils.random(0.18, 0.72, 0.01),
        delay: gsap.utils.random(0.04, 0.28, 0.01),
        ease: "power1.inOut",
        onComplete: moveArm,
      });
    }

    moveArm();

    const eyeMove = gsap.quickTo(eyes, "x", { duration: 0.32, ease: "power3.out" });
    const eyeLift = gsap.quickTo(eyes, "y", { duration: 0.32, ease: "power3.out" });

    window.addEventListener("pointermove", function (event) {
      const rect = illustration.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = gsap.utils.clamp(-6, 4, ((event.clientX - centerX) / rect.width) * 12);
      const y = gsap.utils.clamp(-5, 3, ((event.clientY - centerY) / rect.height) * 10);

      eyeMove(x);
      eyeLift(y);
    });

    illustration.addEventListener("pointerleave", function () {
      eyeMove(0);
      eyeLift(0);
    });

    gsap.to(computer, {
      filter: "drop-shadow(0 0 12px rgba(39, 130, 255, 0.24))",
      duration: 1.8,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }

  if (!intro || !window.gsap || !window.ScrambleTextPlugin) {
    return;
  }

  const textNodes = [];
  const walker = document.createTreeWalker(intro, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }

      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, noscript")) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    },
  });

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  function scrambleSeed(text) {
    let index = 0;

    return text.replace(/[^\s]/g, function () {
      const char = chars[index % chars.length];
      index += 7;
      return char;
    });
  }

  const spans = textNodes.map(function (node) {
    const span = document.createElement("span");
    const text = node.nodeValue;

    span.className = "about-scramble-text";
    span.dataset.finalText = text;
    span.textContent = scrambleSeed(text);
    node.parentNode.replaceChild(span, node);

    return span;
  });

  gsap.set(spans, { opacity: 0.72 });

  gsap.to(spans, {
    opacity: 1,
    duration: 1.35,
    ease: "power2.out",
    stagger: 0.045,
    scrambleText: {
      text: function (index, target) {
        return target.dataset.finalText;
      },
      chars: "upperAndLowerCase",
      speed: 0.42,
      revealDelay: 0.12,
      delimiter: "",
    },
  });
})();
