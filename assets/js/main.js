/* ==========================================================================
   SaveAtlas Shared Interactivity (Vanilla JS)
   - Dynamic copyright year
   - Accessible mobile slide-over drawer with Escape & focus restore
   - WCAG 1.4.13 Affiliate popover (hover, focus, click, Escape .is-dismissed)
   - Masked coupon code reveal ("Show Code" → reveals monospace → "Copy Code")
   - Clipboard API + textarea fallback + visible "Copied!" button & live toast
   - Deals page live category filter pills, live search, URL param sync & Reset
   - Categories page dynamic offer counts calculated from SAVEATLAS_DATA
   - FAQ <details> Expand All / Collapse All controls
   - Contact form validation (including Indian +91 phone check)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SAVEATLAS_DATA || {};
  const DEALS = Array.isArray(DATA.deals) ? DATA.deals : [];
  const CATEGORIES = Array.isArray(DATA.categories) ? DATA.categories : [];

  let toastTimer = null;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    let toast = document.getElementById("sa-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "sa-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  function updateCopyrightYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach((node) => {
      node.textContent = year;
    });
  }

  /* Accessible mobile slide-over drawer */
  function initMobileDrawer() {
    const toggleBtn = document.querySelector("[data-drawer-open]");
    const closeBtn = document.querySelector("[data-drawer-close]");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!toggleBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("drawer-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer(restoreFocus) {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("drawer-open");
      if (restoreFocus) toggleBtn.focus();
    }

    toggleBtn.addEventListener("click", () => {
      if (drawer.classList.contains("open")) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeDrawer(true));
    }

    backdrop.addEventListener("click", () => closeDrawer(true));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer(true);
      }
    });
  }

  /* WCAG 1.4.13 Affiliate Popover: hover, focus, click, bridge, Escape .is-dismissed */
  function initAffiliatePopover() {
    const wrappers = document.querySelectorAll(".affiliate-wrapper");
    wrappers.forEach((wrapper) => {
      const btn = wrapper.querySelector(".affiliate-btn");
      if (!btn) return;

      function syncExpanded(expanded) {
        btn.setAttribute("aria-expanded", String(expanded));
      }

      wrapper.addEventListener("pointerenter", () => {
        wrapper.classList.remove("is-dismissed");
        syncExpanded(true);
      });

      wrapper.addEventListener("pointerleave", () => {
        wrapper.classList.remove("is-dismissed");
        if (!wrapper.classList.contains("open")) {
          syncExpanded(wrapper.matches(":focus-within"));
        }
      });

      wrapper.addEventListener("focusin", () => {
        wrapper.classList.remove("is-dismissed");
        syncExpanded(true);
      });

      wrapper.addEventListener("focusout", (event) => {
        if (!wrapper.contains(event.relatedTarget)) {
          wrapper.classList.remove("is-dismissed");
          wrapper.classList.remove("open");
          syncExpanded(false);
        }
      });

      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        wrapper.classList.remove("is-dismissed");
        const isOpen = wrapper.classList.toggle("open");
        syncExpanded(isOpen);
      });

      document.addEventListener("click", (event) => {
        if (!wrapper.contains(event.target)) {
          wrapper.classList.remove("open");
          wrapper.classList.remove("is-dismissed");
          syncExpanded(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          const isActive =
            wrapper.classList.contains("open") ||
            wrapper.matches(":hover") ||
            wrapper.matches(":focus-within");
          if (isActive) {
            wrapper.classList.remove("open");
            wrapper.classList.add("is-dismissed");
            syncExpanded(false);
          }
        }
      });
    });
  }

  /* Clipboard API with textarea fallback */
  function fallbackCopy(code, onDone) {
    const area = document.createElement("textarea");
    area.value = code;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(area);
    onDone(copied);
  }

  function copyCode(code, onSuccess, onFailure) {
    if (!code) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(code).then(
        () => onSuccess(),
        () => fallbackCopy(code, (ok) => (ok ? onSuccess() : onFailure()))
      );
    } else {
      fallbackCopy(code, (ok) => (ok ? onSuccess() : onFailure()));
    }
  }

  /* Coupon Card Renderer — code is intentionally NOT rendered until "Show Code" is clicked */
  function createDealCard(deal) {
    const card = document.createElement("article");
    const hasCode = Boolean(deal.code);
    card.className = hasCode ? "deal-card" : "deal-card is-direct";

    const badgeClass = hasCode ? "badge-saffron" : "badge-olive";
    const actionHtml = hasCode
      ? `<div class="coupon-reveal-slot">
           <div class="masked-code-stub" data-code-display>
             <span aria-hidden="true">&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;</span>
             <span class="sr-only">Promo code hidden until you click Show Code</span>
           </div>
           <button type="button" class="btn btn-primary btn-sm" data-reveal-deal="${escapeHtml(deal.id)}">Show Code</button>
         </div>`
      : `<div class="direct-deal-bar">
           <span class="badge badge-marigold">No Code Needed</span>
           <button type="button" class="btn btn-olive btn-sm" data-direct-deal="${escapeHtml(deal.brand)}">Auto-Applied Note</button>
         </div>`;

    card.innerHTML = `
      <div class="deal-top">
        <div class="store-chip">
          <span class="store-monogram" style="background-color:${escapeHtml(deal.color)}">${escapeHtml(deal.initials)}</span>
          <span>${escapeHtml(deal.brand)}</span>
        </div>
        <span class="badge ${badgeClass}">${escapeHtml(deal.type)}</span>
      </div>
      <p class="deal-value">${escapeHtml(deal.value)}</p>
      <h3 class="deal-title">${escapeHtml(deal.title)}</h3>
      <p class="deal-desc">${escapeHtml(deal.description)}</p>
      <div class="deal-meta">${escapeHtml(deal.categoryLabel)} &middot; ${escapeHtml(deal.note)}</div>
      <div class="deal-footer">${actionHtml}</div>
    `;
    return card;
  }

  function flashCopiedButton(btn, labelAfter) {
    btn.textContent = "Copied!";
    btn.classList.add("btn-copied");
    if (btn.__saTimer) clearTimeout(btn.__saTimer);
    btn.__saTimer = setTimeout(() => {
      btn.textContent = labelAfter;
      btn.classList.remove("btn-copied");
    }, 1800);
  }

  function initCouponActions() {
    document.addEventListener("click", (event) => {
      const revealBtn = event.target.closest("[data-reveal-deal]");
      if (revealBtn) {
        const dealId = revealBtn.getAttribute("data-reveal-deal");
        const deal = DEALS.find((item) => item.id === dealId);
        if (!deal || !deal.code) return;

        const slot = revealBtn.closest(".coupon-reveal-slot");
        const display = slot ? slot.querySelector("[data-code-display]") : null;
        const alreadyRevealed = revealBtn.getAttribute("data-revealed") === "true";

        if (!alreadyRevealed && display) {
          display.textContent = deal.code;
          display.classList.add("is-revealed");
          revealBtn.setAttribute("data-revealed", "true");
          revealBtn.classList.remove("btn-primary");
          revealBtn.classList.add("btn-dark");
          revealBtn.textContent = "Copy Code";
          copyCode(
            deal.code,
            () => {
              flashCopiedButton(revealBtn, "Copy Code");
              showToast(`Code ${deal.code} revealed & copied to clipboard!`);
            },
            () => {
              showToast(`Code revealed: ${deal.code} — select and copy manually.`);
            }
          );
        } else {
          copyCode(
            deal.code,
            () => {
              flashCopiedButton(revealBtn, "Copy Code");
              showToast(`Copied ${deal.code} to clipboard!`);
            },
            () => {
              showToast(`Code: ${deal.code} — please copy manually.`);
            }
          );
        }
        return;
      }

      const directBtn = event.target.closest("[data-direct-deal]");
      if (directBtn) {
        const brand = directBtn.getAttribute("data-direct-deal");
        showToast(`Direct deal at ${brand}: no promo code needed — check cart terms before paying.`);
      }
    });
  }

  function initHomeFeaturedDeals() {
    const grid = document.getElementById("featured-deals-grid");
    if (!grid) return;
    const featured = DEALS.filter((d) => d.featured).slice(0, 6);
    const list = featured.length ? featured : DEALS.slice(0, 6);
    grid.innerHTML = "";
    list.forEach((deal) => grid.appendChild(createDealCard(deal)));
  }

  function initHeroSearch() {
    const form = document.getElementById("hero-search-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector("input[type='search']");
      const q = input ? input.value.trim() : "";
      window.location.href = q ? `deals.html?q=${encodeURIComponent(q)}` : "deals.html";
    });
  }

  function initCategoryCounts() {
    document.querySelectorAll("[data-category-count]").forEach((node) => {
      const catId = node.getAttribute("data-category-count");
      const count = DEALS.filter((deal) => deal.category === catId).length;
      node.textContent = count === 1 ? "1 offer" : `${count} offers`;
    });

    const totalEl = document.querySelector("[data-total-offers]");
    if (totalEl) totalEl.textContent = String(DEALS.length);
  }

  function initDealsPage() {
    const grid = document.getElementById("deals-grid");
    if (!grid) return;

    const filterRow = document.getElementById("deal-filters");
    const searchInput = document.getElementById("deal-search");
    const matchCount = document.getElementById("deal-match-count");
    const resetTopBtn = document.getElementById("reset-filters-btn");

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("category") || "all";
    const validCatIds = new Set(CATEGORIES.map((c) => c.id));
    let activeCategory = initialCat === "all" || validCatIds.has(initialCat) ? initialCat : "all";
    let query = (params.get("q") || "").trim();

    if (searchInput && query) {
      searchInput.value = query;
    }

    function syncUrl() {
      const next = new URLSearchParams();
      if (activeCategory && activeCategory !== "all") next.set("category", activeCategory);
      if (query) next.set("q", query);
      const qs = next.toString();
      const target = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState({}, "", target);
    }

    function resetAll() {
      activeCategory = "all";
      query = "";
      if (searchInput) searchInput.value = "";
      updateFilterActiveStates();
      syncUrl();
      renderDeals();
    }

    function updateFilterActiveStates() {
      if (!filterRow) return;
      filterRow.querySelectorAll(".filter-pill").forEach((pill) => {
        const isActive = pill.getAttribute("data-filter") === activeCategory;
        pill.classList.toggle("active", isActive);
        pill.setAttribute("aria-pressed", String(isActive));
      });
    }

    function renderFilters() {
      if (!filterRow) return;
      const allCount = DEALS.length;
      const buttons = [
        `<button type="button" class="filter-pill" data-filter="all" aria-pressed="false">All Offers (${allCount})</button>`
      ];
      CATEGORIES.forEach((cat) => {
        const count = DEALS.filter((d) => d.category === cat.id).length;
        buttons.push(
          `<button type="button" class="filter-pill" data-filter="${escapeHtml(cat.id)}" aria-pressed="false">${escapeHtml(cat.shortName)} (${count})</button>`
        );
      });
      filterRow.innerHTML = buttons.join("");
      updateFilterActiveStates();

      filterRow.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-filter") || "all";
          updateFilterActiveStates();
          syncUrl();
          renderDeals();
        });
      });
    }

    function renderDeals() {
      const q = query.toLowerCase();
      const filtered = DEALS.filter((deal) => {
        const matchesCat = activeCategory === "all" || deal.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = `${deal.brand} ${deal.value} ${deal.title} ${deal.description} ${deal.categoryLabel} ${deal.note} ${deal.type}`.toLowerCase();
        return haystack.includes(q);
      });

      if (matchCount) {
        const noun = filtered.length === 1 ? "offer" : "offers";
        matchCount.textContent = `Showing ${filtered.length} of ${DEALS.length} ${noun}`;
      }

      if (resetTopBtn) {
        resetTopBtn.hidden = activeCategory === "all" && !query;
      }

      grid.innerHTML = "";
      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.innerHTML = `
          <h3>No matching offers found</h3>
          <p>We could not find any deals matching your current search and category filter. Try a broader keyword or reset your filters.</p>
          <button type="button" class="btn btn-primary" data-reset-deals>Reset Filters</button>
        `;
        grid.appendChild(empty);
        empty.querySelector("[data-reset-deals]").addEventListener("click", resetAll);
        return;
      }

      filtered.forEach((deal) => grid.appendChild(createDealCard(deal)));
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value.trim();
        syncUrl();
        renderDeals();
      });
    }

    if (resetTopBtn) {
      resetTopBtn.addEventListener("click", resetAll);
    }

    renderFilters();
    renderDeals();
  }

  function initFaqControls() {
    const expandBtn = document.getElementById("faq-expand-all");
    const collapseBtn = document.getElementById("faq-collapse-all");
    const items = document.querySelectorAll(".faq-list details");
    if (!items.length) return;

    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        items.forEach((el) => {
          el.open = true;
        });
      });
    }

    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        items.forEach((el) => {
          el.open = false;
        });
      });
    }
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("contact-form-status");
    if (!form || !status) return;

    function setFieldError(fieldId, hasError, message) {
      const input = form.querySelector(`#${fieldId}`);
      const wrap = input ? input.closest(".field") : null;
      const err = wrap ? wrap.querySelector(".field-error") : null;
      if (wrap) wrap.classList.toggle("has-error", hasError);
      if (err && message) err.textContent = message;
    }

    function isValidIndianPhone(raw) {
      if (!raw) return true; // optional unless filled
      const cleaned = raw.replace(/[\s\-()]/g, "");
      return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
    }

    function isValidEmail(raw) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameVal = (form.querySelector("#sender-name")?.value || "").trim();
      const emailVal = (form.querySelector("#sender-email")?.value || "").trim();
      const phoneVal = (form.querySelector("#sender-phone")?.value || "").trim();
      const topicVal = (form.querySelector("#sender-topic")?.value || "").trim();
      const msgVal = (form.querySelector("#sender-message")?.value || "").trim();

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError("sender-name", true, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError("sender-name", false);
      }

      if (!isValidEmail(emailVal)) {
        setFieldError("sender-email", true, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("sender-email", false);
      }

      if (!isValidIndianPhone(phoneVal)) {
        setFieldError("sender-phone", true, "Enter a valid Indian mobile number (e.g. +91 98112 54907).");
        valid = false;
      } else {
        setFieldError("sender-phone", false);
      }

      if (!topicVal) {
        setFieldError("sender-topic", true, "Please choose a reason for contacting us.");
        valid = false;
      } else {
        setFieldError("sender-topic", false);
      }

      if (msgVal.length < 15) {
        setFieldError("sender-message", true, "Please include at least 15 characters in your message.");
        valid = false;
      } else {
        setFieldError("sender-message", false);
      }

      if (!valid) {
        status.className = "form-status show error";
        status.textContent = "Please review the highlighted fields before submitting your message.";
        return;
      }

      status.className = "form-status show success";
      status.textContent =
        `Thank you, ${nameVal}. Your "${topicVal}" inquiry has been validated and prepared locally on this static demo site. For direct assistance, write to support@saveatlas.in or call +91 98112 54907 (Mon–Sat, 10:00 AM – 7:00 PM IST).`;
      form.reset();
      showToast("Inquiry validated — ready for direct email follow-up.");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateCopyrightYear();
    initMobileDrawer();
    initAffiliatePopover();
    initCouponActions();
    initHomeFeaturedDeals();
    initHeroSearch();
    initCategoryCounts();
    initDealsPage();
    initFaqControls();
    initContactForm();
  });
})();
