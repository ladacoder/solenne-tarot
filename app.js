/* ==========================================================================
   SOLENNE TAROT — Interactive Tarot & SVG Showcase (GitHub Pages Demo Edition)
   --------------------------------------------------------------------------
   Non-commercial, educational front-end project.
   - No bookings, payments, prices, or commercial checkout flows.
   - No data collection: no forms sending data, no fetch/XHR calls, no cookies,
     no localStorage/sessionStorage, no analytics or tracking pixels.
   - All state below lives only in memory for the current page view.
   ========================================================================== */
(function () {
  "use strict";

  const PROJECT_URL_FALLBACK = "https://ladacoder.github.io/solenne-tarot/";

  // Theme groups used by the library filter pills (a card can belong to several)
  const CARD_CATEGORIES = {
    fool: ["change", "career"],
    magician: ["career"],
    priestess: ["inner"],
    empress: ["love", "inner"],
    lovers: ["love"],
    chariot: ["career"],
    strength: ["inner"],
    hermit: ["inner"],
    wheel: ["change"],
    temperance: ["love", "inner"],
    star: ["inner", "change"],
    moon: ["inner"],
    sun: ["love", "career"],
    world: ["change"]
  };

  const SPREAD_POSITIONS = [
    { label: "Card 1", title: "The thread so far", subtitle: "What led here — patterns & context" },
    { label: "Card 2", title: "Where you stand now", subtitle: "Active energy & present truth" },
    { label: "Card 3", title: "A possible next step", subtitle: "A constructive direction to consider" }
  ];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, rootEl = document) => rootEl.querySelector(sel);
  const $$ = (sel, rootEl = document) => Array.from(rootEl.querySelectorAll(sel));

  const escapeHTML = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));

  const getDeck = () => (Array.isArray(window.TAROT_DECK) ? window.TAROT_DECK : []);
  const findCard = (id) => getDeck().find((c) => c.id === id) || null;

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function cardArtHTML(id) {
    return window.TarotArt && typeof window.TarotArt.face === "function"
      ? window.TarotArt.face(id)
      : "";
  }

  function cardBackHTML() {
    return window.TarotArt ? window.TarotArt.back : "";
  }

  function toast(message) {
    const region = $("#toastRegion");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 280);
    }, 3600);
  }

  function pageShareBase() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.origin + window.location.pathname;
    }
    return PROJECT_URL_FALLBACK;
  }

  /* ========================================================================
     Footer year, header, mobile menu & scroll spy
     ======================================================================== */
  const yearEl = $("#yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const siteHeader = $("#siteHeader");
  const menuToggle = $("#menuToggle");
  const primaryNav = $("#primaryNav");

  function onHeaderScroll() {
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  }
  window.addEventListener("scroll", onHeaderScroll, { passive: true });
  onHeaderScroll();

  function closeMenu() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNav.classList.remove("is-open");
  }
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.setAttribute("aria-label", open ? "Open navigation menu" : "Close navigation menu");
      primaryNav.classList.toggle("is-open", !open);
    });
    primaryNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".site-header")) closeMenu();
    });
  }

  const navLinks = $$('#primaryNav a[href^="#"]:not(.btn)');
  const spyMap = new Map();
  navLinks.forEach((link) => {
    const sec = document.getElementById(link.getAttribute("href").slice(1));
    if (sec) spyMap.set(sec, link);
  });
  if ("IntersectionObserver" in window) {
    const spyObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("is-active"));
          spyMap.get(entry.target)?.classList.add("is-active");
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    spyMap.forEach((_, sec) => spyObs.observe(sec));
  }

  /* ========================================================================
     Starfield canvas (subtle twinkling, pauses off-screen / hidden tab)
     ======================================================================== */
  (function initStarfield() {
    const canvas = $("#heroStars");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let w = 0, h = 0, rafId = null, visible = true;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(130, Math.floor((w * h) / 9500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
        gold: Math.random() > 0.65
      }));
      draw(0);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const alpha = prefersReducedMotion ? 0.45 : 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? `rgba(241, 213, 152, ${alpha})` : `rgba(246, 239, 226, ${alpha * 0.8})`;
        ctx.fill();
      }
    }

    function loop(t) {
      rafId = null;
      if (!visible || document.hidden || prefersReducedMotion) return;
      draw(t);
      rafId = requestAnimationFrame(loop);
    }

    function kick() {
      if (!rafId && visible && !document.hidden && !prefersReducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    kick();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", kick);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        kick();
      }).observe(canvas);
    }
  })();

  /* ========================================================================
     Hero tarot cards + pointer parallax
     ======================================================================== */
  (function renderHeroCards() {
    const wrap = $("#heroCards");
    if (wrap && window.TarotArt) {
      const trio = [
        { id: "moon", cls: "hero-card-1" },
        { id: "star", cls: "hero-card-2" },
        { id: "sun", cls: "hero-card-3" }
      ];
      wrap.innerHTML = trio.map((t) =>
        `<div class="hero-card ${t.cls}"><div class="float-inner">${cardArtHTML(t.id)}</div></div>`
      ).join("");
    }

    const stage = $("#heroVisual");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (stage && finePointer && !prefersReducedMotion) {
      stage.addEventListener("mousemove", (e) => {
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty("--px", `${(nx * 20).toFixed(1)}px`);
        stage.style.setProperty("--py", `${(ny * 16).toFixed(1)}px`);
      });
      stage.addEventListener("mouseleave", () => {
        stage.style.setProperty("--px", "0px");
        stage.style.setProperty("--py", "0px");
      });
    }
  })();

  /* ========================================================================
     Reusable modal (card details + privacy/terms info) with focus trap
     ======================================================================== */
  const backdrop = $("#modalBackdrop");
  const modalDialog = $("#modalDialog");
  const modalBody = $("#modalBody");
  let lastFocused = null;

  function openModal(html, options = {}) {
    if (!backdrop || !modalBody || !modalDialog) return;
    lastFocused = document.activeElement;
    modalBody.innerHTML = html;
    modalDialog.classList.toggle("modal--wide", Boolean(options.wide));
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalClose")?.focus();
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.hidden = true;
    modalBody.innerHTML = "";
    modalDialog?.classList.remove("modal--wide");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  $("#modalClose")?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (!backdrop || backdrop.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") {
      const focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modalDialog)
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ========================================================================
     Card detail modal (shared by library, card draw, and 3-card spread)
     ======================================================================== */
  function orientationBlockHTML(orientationData, orientation) {
    const isReversed = orientation === "reversed";
    return `
      <span class="orientation-pill ${isReversed ? "is-reversed" : ""}">${isReversed ? "Reversed" : "Upright"}</span>
      <div class="keyword-chips card-modal-chips">
        ${orientationData.keywords.map((k) => `<span class="keyword-chip keyword-chip-dark">${escapeHTML(k)}</span>`).join("")}
      </div>
      <p class="card-modal-meaning">${escapeHTML(orientationData.meaning)}</p>
      <blockquote class="card-modal-prompt">
        <span>Journal prompt</span>
        <p>&ldquo;${escapeHTML(orientationData.prompt)}&rdquo;</p>
      </blockquote>
      <div class="card-modal-step">
        <strong>A gentle next step:</strong> ${escapeHTML(orientationData.step)}
      </div>
    `;
  }

  function openCardModal(cardId, orientation = "upright") {
    const card = findCard(cardId);
    if (!card) return;
    let currentOrientation = orientation === "reversed" ? "reversed" : "upright";

    openModal(`
      <div class="card-modal-grid">
        <div class="card-modal-art-col">
          <div class="card-modal-art ${currentOrientation === "reversed" ? "is-rotated" : ""}" id="cardModalArt">${cardArtHTML(card.id)}</div>
          <span class="card-modal-art-caption">${currentOrientation === "reversed" ? "Shown reversed" : "Shown upright"}</span>
        </div>
        <div class="card-modal-info-col">
          <span class="card-modal-num">Major Arcana · ${escapeHTML(card.num)}</span>
          <h3 id="modalTitle">${escapeHTML(card.name)}</h3>
          <p class="card-modal-theme">Theme: ${escapeHTML(card.theme)}</p>

          <div class="orientation-toggle" role="group" aria-label="Choose card orientation">
            <button type="button" class="orientation-tab ${currentOrientation === "upright" ? "is-active" : ""}" data-modal-orient="upright" aria-pressed="${currentOrientation === "upright"}">Upright</button>
            <button type="button" class="orientation-tab ${currentOrientation === "reversed" ? "is-active" : ""}" data-modal-orient="reversed" aria-pressed="${currentOrientation === "reversed"}">Reversed</button>
          </div>

          <div class="card-modal-detail" id="cardModalDetail" aria-live="polite"></div>
          <p class="card-modal-disclaimer">For self-reflection and entertainment only (18+). Not medical, psychological, legal, or financial advice.</p>
        </div>
      </div>
    `, { wide: true });

    const renderOrientation = () => {
      const detail = $("#cardModalDetail");
      const art = $("#cardModalArt");
      if (detail) detail.innerHTML = orientationBlockHTML(card[currentOrientation], currentOrientation);
      if (art) art.classList.toggle("is-rotated", currentOrientation === "reversed");
      const caption = $(".card-modal-art-caption");
      if (caption) caption.textContent = currentOrientation === "reversed" ? "Shown reversed" : "Shown upright";
      $$("[data-modal-orient]").forEach((btn) => {
        const active = btn.dataset.modalOrient === currentOrientation;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    };

    $$("[data-modal-orient]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentOrientation = btn.dataset.modalOrient === "reversed" ? "reversed" : "upright";
        renderOrientation();
      });
    });

    renderOrientation();
  }

  // Global delegated triggers for opening cards and closing modals
  document.addEventListener("click", (e) => {
    const openTrigger = e.target.closest("[data-open-card]");
    if (openTrigger) {
      openCardModal(openTrigger.dataset.openCard, openTrigger.dataset.cardOrient || "upright");
      return;
    }
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  /* ========================================================================
     Major Arcana Library (render, filter by theme, live keyword search)
     ======================================================================== */
  (function initLibrary() {
    const grid = $("#libraryGrid");
    if (!grid) return;
    const searchInput = $("#librarySearch");
    const countEl = $("#libraryCount");
    const emptyEl = $("#libraryEmpty");
    const resetBtn = $("#libraryResetBtn");
    const state = { cat: "all", query: "" };
    const deck = getDeck();

    grid.innerHTML = deck.map((card) => {
      const cats = CARD_CATEGORIES[card.id] || ["inner"];
      const topKeywords = card.upright.keywords.slice(0, 3);
      return `
        <article class="lib-card" data-lib-card="${escapeHTML(card.id)}" data-cats="${escapeHTML(cats.join(" "))}">
          <button type="button" class="lib-card-art-btn" data-open-card="${escapeHTML(card.id)}" aria-label="Read meanings for ${escapeHTML(card.name)}">
            <span class="lib-card-art">${cardArtHTML(card.id)}</span>
          </button>
          <div class="lib-card-body">
            <span class="lib-card-num">Major Arcana · ${escapeHTML(card.num)}</span>
            <h3>${escapeHTML(card.name)}</h3>
            <p class="lib-card-theme">${escapeHTML(card.theme)}</p>
            <div class="lib-card-keywords">
              ${topKeywords.map((k) => `<span>${escapeHTML(k)}</span>`).join("")}
            </div>
            <button type="button" class="lib-card-open" data-open-card="${escapeHTML(card.id)}">
              Upright &amp; reversed <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `;
    }).join("");

    const searchableText = new Map(deck.map((card) => [
      card.id,
      [
        card.name,
        card.num,
        card.theme,
        ...card.upright.keywords,
        ...card.reversed.keywords
      ].join(" ").toLowerCase()
    ]));

    function applyFilter() {
      let shown = 0;
      const cards = $$(".lib-card", grid);
      cards.forEach((el) => {
        const id = el.dataset.libCard;
        const cats = (el.dataset.cats || "").split(/\s+/);
        const catOk = state.cat === "all" || cats.includes(state.cat);
        const queryOk = !state.query || (searchableText.get(id) || "").includes(state.query);
        const visible = catOk && queryOk;
        el.hidden = !visible;
        if (visible) shown += 1;
      });

      if (countEl) {
        countEl.textContent = shown === deck.length
          ? `Showing all ${deck.length} cards`
          : `Showing ${shown} of ${deck.length} cards`;
      }
      if (emptyEl) emptyEl.hidden = shown !== 0;
    }

    $$("[data-lib-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.cat = btn.dataset.libFilter || "all";
        $$("[data-lib-filter]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        applyFilter();
      });
    });

    searchInput?.addEventListener("input", () => {
      state.query = searchInput.value.trim().toLowerCase();
      applyFilter();
    });

    resetBtn?.addEventListener("click", () => {
      state.cat = "all";
      state.query = "";
      if (searchInput) searchInput.value = "";
      $$("[data-lib-filter]").forEach((b) => {
        const active = b.dataset.libFilter === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      applyFilter();
    });

    applyFilter();
  })();

  /* ========================================================================
     Reflection prompt selector (pre-written prompts only — nothing typed/stored)
     ======================================================================== */
  const promptState = { text: "" };
  const activePromptBanner = $("#activePromptBanner");
  const activePromptText = $("#activePromptText");

  function syncPromptBanner() {
    if (!activePromptBanner || !activePromptText) return;
    activePromptBanner.hidden = !promptState.text;
    activePromptText.textContent = promptState.text ? `“${promptState.text}”` : "";
    $$("[data-prompt]").forEach((btn) => {
      btn.classList.toggle("is-selected", Boolean(promptState.text) && btn.dataset.prompt === promptState.text);
    });
  }

  $$("[data-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      promptState.text = btn.dataset.prompt || "";
      syncPromptBanner();
      $("#card-draw")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      toast("Reflection question selected — draw a card below");
    });
  });

  $("#clearPromptBtn")?.addEventListener("click", () => {
    promptState.text = "";
    syncPromptBanner();
  });

  /* ========================================================================
     Interactive Free Card Draw (3D flip, upright/reversed, copy & share)
     ======================================================================== */
  (function initCardDraw() {
    const stage = $("#drawStage");
    if (!stage || !window.TarotArt) return;
    let phase = "idle"; // idle | revealing | revealed
    let currentAssignment = [];
    let currentCard = null;
    let currentReversed = false;
    let lastShownId = null;

    function dealNewCards() {
      const deck = getDeck();
      let pool = shuffleArray(deck);
      // Avoid repeating the last drawn card among the immediate candidates if possible
      if (pool.slice(0, 3).some((c) => c.id === lastShownId) && deck.length > 3) {
        pool = shuffleArray(deck.filter((c) => c.id !== lastShownId)).concat(deck.find((c) => c.id === lastShownId));
      }
      currentAssignment = pool.slice(0, 3).map((card) => ({
        card,
        reversed: Math.random() < 0.38
      }));
    }

    function buildStage() {
      dealNewCards();
      stage.innerHTML = [0, 1, 2].map((i) => `
        <button type="button" class="draw-card-btn" data-index="${i}" aria-label="Choose card ${i + 1} of 3">
          <span class="draw-flip">
            <span class="draw-face draw-card-back-face">${cardBackHTML()}</span>
            <span class="draw-face draw-face-front"></span>
          </span>
        </button>
      `).join("");
    }

    buildStage();

    function renderReading(card, reversed) {
      const data = reversed ? card.reversed : card.upright;
      const orientationText = reversed ? "Reversed" : "Upright";

      $("#drawResult").innerHTML = `
        <div class="reading-top">
          <div>
            <span class="reading-num">Major Arcana · ${escapeHTML(card.num)}</span>
            <h3 class="reading-title">${escapeHTML(card.name)}</h3>
          </div>
          <span class="orientation-pill ${reversed ? "is-reversed" : ""}">${orientationText}</span>
        </div>
        ${promptState.text ? `<p class="reading-context">Reflecting on: &ldquo;${escapeHTML(promptState.text)}&rdquo;</p>` : ""}
        <div class="keyword-chips">
          ${data.keywords.map((k) => `<span class="keyword-chip">${escapeHTML(k)}</span>`).join("")}
        </div>
        <p class="reading-meaning">${escapeHTML(data.meaning)}</p>
        <blockquote class="reading-prompt">
          <span>A question to sit with</span>
          <p>&ldquo;${escapeHTML(data.prompt)}&rdquo;</p>
        </blockquote>
        <div class="reading-step">
          <span aria-hidden="true">✦</span>
          <div><strong>A gentle next step:</strong> ${escapeHTML(data.step)}</div>
        </div>
        <div class="reading-actions">
          <button type="button" class="btn btn-gold" data-open-card="${escapeHTML(card.id)}" data-card-orient="${reversed ? "reversed" : "upright"}">Full card details →</button>
        </div>
        <div class="reading-secondary-actions">
          <button type="button" class="text-action" id="drawAnotherBtn">← Draw another card</button>
          <button type="button" class="text-action" id="shareCardBtn">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>
            Copy &amp; share this card
          </button>
        </div>
      `;

      $("#drawPlaceholder").hidden = true;
      $("#drawResult").hidden = false;

      $("#drawAnotherBtn")?.addEventListener("click", resetDraw);
      $("#shareCardBtn")?.addEventListener("click", async () => {
        const promptLine = promptState.text ? `\nQuestion: "${promptState.text}"` : "";
        const shareText = `I drew ${card.name} (${orientationText}) — ${data.keywords.join(" · ")}.${promptLine}\nFrom the free Solenne Tarot demo (no sign-up): ${pageShareBase()}#card-draw`;
        try {
          await navigator.clipboard.writeText(shareText);
          toast("Card message copied to your clipboard");
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = shareText;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); toast("Card message copied to clipboard"); }
          catch (e2) { toast("Couldn't copy automatically — your browser blocked clipboard access."); }
          ta.remove();
        }
      });
    }

    function resetDraw() {
      phase = "idle";
      currentCard = null;
      buildStage();
      const result = $("#drawResult");
      if (result) { result.hidden = true; result.innerHTML = ""; }
      if ($("#drawPlaceholder")) $("#drawPlaceholder").hidden = false;
      if ($("#drawHint")) $("#drawHint").textContent = "Trust your first instinct — there are no wrong cards.";
    }

    $("#shuffleBtn")?.addEventListener("click", () => {
      resetDraw();
      toast("Deck shuffled — three fresh cards are ready");
    });

    stage.addEventListener("click", (e) => {
      const btn = e.target.closest(".draw-card-btn");
      if (!btn || phase !== "idle") return;

      phase = "revealing";
      const idx = Number(btn.dataset.index);
      const deal = currentAssignment[idx];
      if (!deal) return;
      currentCard = deal.card;
      currentReversed = deal.reversed;
      lastShownId = currentCard.id;

      const faceFront = $(".draw-face-front", btn);
      if (faceFront) {
        faceFront.innerHTML = `<div class="reversed-art">${cardArtHTML(currentCard.id)}</div>` +
          (currentReversed ? `<div class="card-caption-ribbon">${escapeHTML(currentCard.num)} · ${escapeHTML(currentCard.name)}</div>` : "");
        if (currentReversed) faceFront.classList.add("is-reversed");
      }

      btn.classList.add("is-chosen", "is-flipped", "is-revealed-glow");
      btn.setAttribute("aria-label", `Your card: ${currentCard.name}, ${currentReversed ? "reversed" : "upright"}`);

      $$(".draw-card-btn", stage).forEach((b) => {
        if (b !== btn) {
          b.disabled = true;
          setTimeout(() => b.classList.add("is-dismissed"), 90);
        }
      });

      if ($("#drawHint")) $("#drawHint").textContent = "The card you were drawn to — let's see what it's saying.";
      setTimeout(() => {
        renderReading(currentCard, currentReversed);
        phase = "revealed";
      }, prefersReducedMotion ? 50 : 520);
    });
  })();

  /* ========================================================================
     Three-card reflection spread (Past thread / Present lens / Possible path)
     ======================================================================== */
  (function initSpread() {
    const grid = $("#spreadGrid");
    const dealBtn = $("#dealSpreadBtn");
    const dealLabel = $("#dealSpreadLabel");
    if (!grid) return;
    let dealToken = 0;
    let timers = [];

    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }

    function renderIdle() {
      clearTimers();
      dealToken += 1;
      grid.innerHTML = SPREAD_POSITIONS.map((pos, idx) => `
        <article class="spread-slot is-pending">
          <button type="button" class="spread-back-btn" data-spread-deal aria-label="Deal a card for position ${idx + 1}: ${escapeHTML(pos.title)}">
            <span class="spread-card-visual">${cardBackHTML()}</span>
          </button>
          <div class="spread-slot-body">
            <span class="spread-pos-label">${escapeHTML(pos.label)}</span>
            <h3>${escapeHTML(pos.title)}</h3>
            <p class="spread-pos-sub">${escapeHTML(pos.subtitle)}</p>
            <p class="spread-waiting-note">Face down — press “Deal” or tap a card to reveal</p>
          </div>
        </article>
      `).join("");
    }

    function dealSpread() {
      clearTimers();
      dealToken += 1;
      const token = dealToken;
      const deck = shuffleArray(getDeck()).slice(0, 3);
      if (!deck.length) return;

      const deals = deck.map((card, idx) => ({
        card,
        pos: SPREAD_POSITIONS[idx],
        reversed: Math.random() < 0.35
      }));

      // Render face-down slots immediately, then reveal one by one
      grid.innerHTML = deals.map((d, idx) => `
        <article class="spread-slot is-dealing" data-spread-index="${idx}">
          <div class="spread-card-visual-wrap">
            <div class="spread-card-visual" id="spreadArt${idx}">${cardBackHTML()}</div>
          </div>
          <div class="spread-slot-body">
            <span class="spread-pos-label">${escapeHTML(d.pos.label)}</span>
            <h3>${escapeHTML(d.pos.title)}</h3>
            <p class="spread-pos-sub">${escapeHTML(d.pos.subtitle)}</p>
            <div class="spread-detail-slot" id="spreadDetail${idx}">
              <p class="spread-waiting-note">Turning card…</p>
            </div>
          </div>
        </article>
      `).join("");

      if (dealLabel) dealLabel.textContent = "Shuffle & deal again";

      deals.forEach((d, idx) => {
        const delay = prefersReducedMotion ? idx * 20 : 220 + idx * 320;
        timers.push(setTimeout(() => {
          if (token !== dealToken) return;
          const artEl = $(`#spreadArt${idx}`);
          const detailEl = $(`#spreadDetail${idx}`);
          const slotEl = $(`[data-spread-index="${idx}"]`, grid);
          const data = d.reversed ? d.card.reversed : d.card.upright;

          if (artEl) {
            artEl.innerHTML = cardArtHTML(d.card.id);
            artEl.classList.toggle("is-rotated", d.reversed);
            artEl.classList.add("is-flipped-in");
          }
          if (detailEl) {
            detailEl.innerHTML = `
              <div class="spread-card-headline">
                <strong class="spread-card-name">${escapeHTML(d.card.name)}</strong>
                <span class="orientation-pill ${d.reversed ? "is-reversed" : ""}">${d.reversed ? "Reversed" : "Upright"}</span>
              </div>
              <div class="spread-keywords">${data.keywords.map((k) => `<span>${escapeHTML(k)}</span>`).join("")}</div>
              <p class="spread-meaning">${escapeHTML(data.meaning)}</p>
              <blockquote class="spread-prompt">&ldquo;${escapeHTML(data.prompt)}&rdquo;</blockquote>
              <button type="button" class="spread-more-btn" data-open-card="${escapeHTML(d.card.id)}" data-card-orient="${d.reversed ? "reversed" : "upright"}">Full card details &amp; next step →</button>
            `;
          }
          slotEl?.classList.remove("is-dealing");
          slotEl?.classList.add("is-revealed");
        }, delay));
      });
    }

    dealBtn?.addEventListener("click", dealSpread);
    grid.addEventListener("click", (e) => {
      if (e.target.closest("[data-spread-deal]")) dealSpread();
    });

    renderIdle();
  })();

  /* ========================================================================
     FAQ Accordion (accessible single-open accordion)
     ======================================================================== */
  (function initFAQ() {
    const items = $$("#faqList .faq-item");
    items.forEach((item) => {
      const btn = $(".faq-question", item);
      const panel = $(".faq-answer", item);
      if (!btn || !panel) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      panel.hidden = false;
      panel.classList.toggle("is-open", open);
      item.classList.toggle("is-open", open);

      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        items.forEach((other) => {
          if (other !== item) {
            $(".faq-question", other)?.setAttribute("aria-expanded", "false");
            $(".faq-answer", other)?.classList.remove("is-open");
            other.classList.remove("is-open");
          }
        });
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.classList.toggle("is-open", !isOpen);
        item.classList.toggle("is-open", !isOpen);
      });
    });
  })();

  /* ========================================================================
     Honest privacy & disclaimer modals (no fake commercial policies)
     ======================================================================== */
  const LEGAL_CONTENT = {
    privacy: {
      title: "Privacy & Data",
      body: `
        <p><em>This educational demo collects no personal information from visitors.</em></p>
        <h4>What this site collects: nothing</h4>
        <p>This website has no contact forms, newsletter signups, account logins, payment fields, or comment boxes. Card draws and spreads use JavaScript randomness in your own browser and are never saved or sent anywhere.</p>
        <h4>Cookies, storage &amp; analytics</h4>
        <p>This site sets no cookies and uses no localStorage or sessionStorage. Search text you type into the card library filter exists only in your browser tab's memory and disappears when you close or reload the page. There are no analytics scripts, advertising pixels, or third-party trackers.</p>
        <h4>Web fonts &amp; hosting</h4>
        <p>Typography is loaded from Google Fonts, and static files are served by GitHub Pages. Like any web host, GitHub's servers process standard technical request logs (such as IP address and browser user agent) to deliver and secure the site under <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub's Privacy Statement</a>.</p>
      `
    },
    terms: {
      title: "Disclaimer & Project Terms",
      body: `
        <p><em>Educational, non-commercial project — please read before relying on any tarot content.</em></p>
        <h4>Fictional brand, educational purpose</h4>
        <p>Solenne Tarot is a fictional brand created to demonstrate front-end web design and SVG illustration. It is not a real tarot practice, is not affiliated with any commercial tarot service or practitioner, and does not sell readings or take bookings. It is hosted on GitHub Pages as a project showcase in accordance with GitHub's Terms of Service, Additional Product Terms for Pages, and Acceptable Use Policies.</p>
        <h4>Age &amp; scope of content (18+)</h4>
        <p>Tarot interpretations, card draws, and spreads on this site are provided for self-reflection and entertainment only, for visitors aged 18 and older. They are not predictions of guaranteed outcomes and are not medical, psychological, psychiatric, legal, or financial advice. Always consult a qualified professional for health, legal, or financial decisions. If you are in crisis or need urgent support, contact local emergency or mental-health services.</p>
        <h4>Open-source code &amp; artwork</h4>
        <p>The source code and original SVG tarot illustrations in this repository are shared under the MIT License. If you adapt them for a commercial tarot website, host it on a platform that permits commercial use, use truthful business identity details, publish only genuine client testimonials obtained with permission (consistent with FTC endorsement guidelines), and follow applicable consumer-protection laws.</p>
      `
    }
  };

  document.addEventListener("click", (e) => {
    const legalTrigger = e.target.closest("[data-legal]");
    if (!legalTrigger) return;
    const c = LEGAL_CONTENT[legalTrigger.dataset.legal];
    if (c) {
      openModal(`<h3 id="modalTitle">${escapeHTML(c.title)}</h3><div>${c.body}<button type="button" class="btn btn-dark" style="margin-top:16px;width:100%;" data-close-modal>Close</button></div>`);
    }
  });

  /* ========================================================================
     Mobile sticky bar (shows past hero, hides over the card draw section)
     ======================================================================== */
  (function initMobileBar() {
    const bar = $("#mobileDrawBar");
    const hero = $(".hero");
    const drawSec = $("#card-draw");
    if (!bar || !hero) return;
    let pastHero = false, overDraw = false;

    function sync() {
      const show = pastHero && !overDraw;
      bar.classList.toggle("is-visible", show);
      bar.setAttribute("aria-hidden", String(!show));
      const link = $("a", bar);
      if (link) link.tabIndex = show ? 0 : -1;
    }
    window.addEventListener("scroll", () => {
      pastHero = window.scrollY > hero.offsetHeight - 120;
      sync();
    }, { passive: true });

    if ("IntersectionObserver" in window && drawSec) {
      new IntersectionObserver((entries) => {
        overDraw = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.08 }).observe(drawSec);
    }
    sync();
  })();

  /* ========================================================================
     Gentle scroll reveals (self-cleaning so hover transforms stay intact)
     ======================================================================== */
  (function initReveals() {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
    const targets = [
      ...$$(".section-head"),
      ...$$(".step-card"),
      ...$$(".prompt-panel"),
      ...$$(".guarantee-bar"),
      ...$$(".about-copy"),
      ...$$(".about-visual"),
      ...$$(".faq-item")
    ];
    targets.forEach((el) => el.classList.add("js-reveal"));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("is-inview");
          obs.unobserve(el);
          setTimeout(() => el.classList.remove("js-reveal", "is-inview"), 850);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    targets.forEach((el) => obs.observe(el));
  })();
})();
