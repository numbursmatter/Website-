// Numbursmatter — Huge Inc-Inspired Kinetic Choreography & Interactive UX
(() => {
  const WHATSAPP_NUMBER = "919443822553";
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -----------------------------------------------------------------------
     0. Continuous Non-Stop Hero Background Video Watchdog
     ----------------------------------------------------------------------- */
  const heroVideo = document.getElementById("hero-bg-video");
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;

    const ensureHeroPlaying = () => {
      if (document.hidden) return;
      heroVideo.muted = true;
      heroVideo.loop = true;
      if (heroVideo.ended) {
        heroVideo.currentTime = 0;
      }
      if (heroVideo.paused) {
        const playPromise = heroVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    };

    ensureHeroPlaying();
    heroVideo.addEventListener("loadedmetadata", ensureHeroPlaying);
    heroVideo.addEventListener("canplay", ensureHeroPlaying);
    heroVideo.addEventListener("ended", () => {
      heroVideo.currentTime = 0;
      ensureHeroPlaying();
    });
    heroVideo.addEventListener("pause", () => {
      if (!document.hidden) {
        setTimeout(ensureHeroPlaying, 60);
      }
    });
    heroVideo.addEventListener("stalled", ensureHeroPlaying);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) ensureHeroPlaying();
    });
    ["pointerdown", "touchstart", "scroll"].forEach((evt) => {
      window.addEventListener(evt, ensureHeroPlaying, { passive: true, once: true });
    });
  }

  /* -----------------------------------------------------------------------
     1. Sticky Header Scroll State + Mobile Drawer
     ----------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const mobileBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 30);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  if (mobileBtn && mobileDrawer) {
    const toggleDrawer = (force) => {
      const open = typeof force === "boolean" ? force : !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", open);
      mobileBtn.classList.toggle("is-open", open);
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    mobileBtn.addEventListener("click", () => toggleDrawer());
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => toggleDrawer(false));
    });
  }

  /* -----------------------------------------------------------------------
     2. Huge Inc Signature Character-Split Nav Hover
     ----------------------------------------------------------------------- */
  document.querySelectorAll("[data-split-chars]").forEach((el) => {
    const text = el.textContent.trim();
    el.textContent = "";
    [...text].forEach((ch, idx) => {
      const span = document.createElement("span");
      span.className = "split-char";
      span.style.setProperty("--char-i", idx);
      span.textContent = ch === " " ? "\u00A0" : ch;
      el.appendChild(span);
    });
  });

  /* -----------------------------------------------------------------------
     3. Huge Inc Custom Floating Cursor Marquee Pill
     ----------------------------------------------------------------------- */
  const cursorPill = document.getElementById("cursor-pill");
  const cursorPillText = document.getElementById("cursor-pill-text");

  if (cursorPill && cursorPillText && window.matchMedia("(hover: hover)").matches) {
    let cx = -120;
    let cy = -120;
    let tx = -120;
    let ty = -120;

    window.addEventListener("pointermove", (e) => {
      const pillW = cursorPill.offsetWidth || 160;
      const maxX = Math.max(12, window.innerWidth - pillW - 14);
      tx = Math.min(e.clientX + 18, maxX);
      ty = Math.min(e.clientY + 18, window.innerHeight - 48);
    });

    window.addEventListener(
      "scroll",
      () => {
        cursorPill.classList.remove("is-visible");
      },
      { passive: true }
    );

    const tickCursor = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      const visible = cursorPill.classList.contains("is-visible");
      cursorPill.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${visible ? 1 : 0.78})`;
      requestAnimationFrame(tickCursor);
    };
    tickCursor();

    document.querySelectorAll("[data-cursor-text]").forEach((zone) => {
      zone.addEventListener("pointerenter", () => {
        cursorPillText.textContent = zone.getAttribute("data-cursor-text");
        cursorPill.classList.add("is-visible");
      });
      zone.addEventListener("pointerleave", () => {
        cursorPill.classList.remove("is-visible");
      });
    });
  }

  /* -----------------------------------------------------------------------
     4. Rotating Editorial Statement Word Cycler (Huge Signature)
     ----------------------------------------------------------------------- */
  const cyclerTrack = document.getElementById("word-cycler-track");
  if (cyclerTrack && !prefersReducedMotion) {
    const words = cyclerTrack.children;
    let wordIdx = 0;
    setInterval(() => {
      wordIdx = (wordIdx + 1) % words.length;
      cyclerTrack.style.transform = `translateY(-${wordIdx * 1.04}em)`;
    }, 2150);
  }

  /* -----------------------------------------------------------------------
     5. Scroll-Scrubbed Gradient Text Sweep (Huge Paragraph Sweep)
     ----------------------------------------------------------------------- */
  const sweepEls = [...document.querySelectorAll("[data-scroll-sweep]")];

  /* -----------------------------------------------------------------------
     6. Sticky Card Stack Receding Scale & Dim Choreography
     ----------------------------------------------------------------------- */
  const stackCards = [...document.querySelectorAll(".stack-card")];

  /* -----------------------------------------------------------------------
     7. Radial Arc Gentle Scroll Sway
     ----------------------------------------------------------------------- */
  const arcStage = document.getElementById("arc-stage");
  const arcCardsEl = document.getElementById("arc-cards");
  const showreelPip = document.getElementById("showreel-pip");
  const contactSection = document.getElementById("contact");

  const onScrollChoreography = () => {
    const vh = window.innerHeight || 800;

    // Smart PiP reel widget: full preview in hero, compact pill while browsing, tucked away at contact/footer
    if (showreelPip && window.innerWidth > 1080) {
      const pastHero = window.scrollY > vh * 0.65;
      showreelPip.classList.toggle("is-compact", pastHero);
      if (contactSection) {
        const contactTop = contactSection.getBoundingClientRect().top;
        showreelPip.classList.toggle("is-hidden", contactTop < vh * 0.92);
      }
    } else if (showreelPip) {
      showreelPip.classList.remove("is-compact", "is-hidden");
    }

    // Gradient text sweep
    sweepEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.62)));
      const pct = Math.round(12 + progress * 102);
      el.style.setProperty("--sweep", `${pct}%`);
    });

    // Sticky card stack subtle recede when next card arrives (desktop)
    if (window.innerWidth > 1080) {
      stackCards.forEach((card, i) => {
        const next = stackCards[i + 1];
        if (!next) return;
        const nextTop = next.getBoundingClientRect().top;
        const overlap = Math.min(1, Math.max(0, (vh * 0.72 - nextTop) / (vh * 0.55)));
        const scale = 1 - overlap * 0.045;
        const brightness = 1 - overlap * 0.14;
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;
      });
    } else {
      stackCards.forEach((card) => {
        card.style.transform = "";
        card.style.filter = "";
      });
    }

    // Subtle radial arc shift on desktop
    if (arcStage && arcCardsEl && window.innerWidth > 760) {
      const rect = arcStage.getBoundingClientRect();
      const centerProgress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const shift = Math.max(-45, Math.min(45, centerProgress * 55));
      arcCardsEl.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    }
  };

  onScrollChoreography();
  window.addEventListener("scroll", onScrollChoreography, { passive: true });
  window.addEventListener("resize", onScrollChoreography, { passive: true });

  /* -----------------------------------------------------------------------
     8. Interactive 3D Comedy Image Trail (Huge `image-trail-section`)
     ----------------------------------------------------------------------- */
  const trailSection = document.querySelector("[data-image-trail]");
  const trailLayer = document.getElementById("image-trail-layer");
  const trailImages = [
    "assets/service-analytics.jpg",
    "assets/service-paidmedia.jpg",
    "assets/service-creative.jpg",
    "assets/cta-comedy.jpg",
    "assets/step-meet.jpg",
    "assets/step-pdf.jpg",
  ];

  if (trailSection && trailLayer && !prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    let lastTrailTime = 0;
    let lastTrailX = 0;
    let lastTrailY = 0;
    let imgIdx = 0;

    trailSection.addEventListener("pointermove", (e) => {
      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastTrailX, e.clientY - lastTrailY);
      if (now - lastTrailTime < 140 || dist < 72) return;

      lastTrailTime = now;
      lastTrailX = e.clientX;
      lastTrailY = e.clientY;

      const rect = trailSection.getBoundingClientRect();
      const div = document.createElement("div");
      div.className = "trail-thumb";
      div.style.left = `${e.clientX - rect.left}px`;
      div.style.top = `${e.clientY - rect.top}px`;
      div.style.setProperty("--rot", `${(Math.random() * 18 - 9).toFixed(1)}deg`);

      const img = document.createElement("img");
      img.src = trailImages[imgIdx % trailImages.length];
      img.alt = "";
      imgIdx++;
      div.appendChild(img);

      trailLayer.appendChild(div);
      setTimeout(() => div.remove(), 980);
    });
  }

  /* -----------------------------------------------------------------------
     9. Horizontal Craft Showcase Controls & Drag-to-Scroll
     ----------------------------------------------------------------------- */
  const craftViewport = document.getElementById("craft-viewport");
  const craftPrev = document.getElementById("craft-prev");
  const craftNext = document.getElementById("craft-next");

  if (craftViewport) {
    const scrollByCard = (dir) => {
      const card = craftViewport.querySelector(".craft-card");
      const delta = (card ? card.offsetWidth + 28 : 540) * dir;
      craftViewport.scrollBy({ left: delta, behavior: "smooth" });
    };

    craftPrev?.addEventListener("click", () => scrollByCard(-1));
    craftNext?.addEventListener("click", () => scrollByCard(1));

    // Smooth click-drag horizontal panning
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    craftViewport.addEventListener("mousedown", (e) => {
      if (e.target.closest("a, button")) return;
      isDown = true;
      startX = e.pageX - craftViewport.offsetLeft;
      scrollLeft = craftViewport.scrollLeft;
    });
    window.addEventListener("mouseup", () => {
      isDown = false;
    });
    craftViewport.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - craftViewport.offsetLeft;
      craftViewport.scrollLeft = scrollLeft - (x - startX) * 1.35;
    });
  }

  /* -----------------------------------------------------------------------
     10. Interactive 3D Perspective Tilt on Tools & Why-Us Cards
     ----------------------------------------------------------------------- */
  if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 11).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* -----------------------------------------------------------------------
     11. Animated Metric Counters
     ----------------------------------------------------------------------- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-counter") || 0);
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 900;
        const start = performance.now();

        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = Math.round(eased * target);
          el.innerHTML = `${val}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.45 }
  );

  document.querySelectorAll("[data-counter]").forEach((el) => counterObserver.observe(el));

  /* -----------------------------------------------------------------------
     12. Showreel PiP Fullscreen Lightbox Modal
     ----------------------------------------------------------------------- */
  const openReelBtn = document.getElementById("open-reel-btn");
  const closeReelBtn = document.getElementById("close-reel-btn");
  const reelModal = document.getElementById("reel-modal");
  const reelVideo = document.getElementById("reel-modal-video");

  if (openReelBtn && reelModal && reelVideo) {
    const setReelOpen = (open) => {
      reelModal.classList.toggle("is-open", open);
      reelModal.setAttribute("aria-hidden", String(!open));
      if (open) {
        reelVideo.currentTime = 0;
        reelVideo.play().catch(() => {});
      } else {
        reelVideo.pause();
      }
    };

    openReelBtn.addEventListener("click", () => setReelOpen(true));
    closeReelBtn?.addEventListener("click", () => setReelOpen(false));
    reelModal.querySelectorAll("[data-close-reel]").forEach((el) => {
      el.addEventListener("click", () => setReelOpen(false));
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && reelModal.classList.contains("is-open")) {
        setReelOpen(false);
      }
    });
  }

  /* -----------------------------------------------------------------------
     13. Footer WhatsApp Quick-Message Bar + Copy-to-Clipboard Toast
     ----------------------------------------------------------------------- */
  const waForm = document.getElementById("whatsapp-quick-form");
  const waInput = document.getElementById("wa-quick-input");

  if (waForm && waInput) {
    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const customNote = waInput.value.trim();
      const message = customNote
        ? `Hi Numbursmatter! Here's what I'm looking for: "${customNote}". Can we arrange a Google Meet and discuss a custom Price PDF?`
        : "Hi Numbursmatter! I'd love to book a Google Meet to discuss my marketing needs and get a custom Price PDF.";
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2400);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard!`);
      } catch {
        showToast(`Contact: ${value}`);
      }
    });
  });
})();
