// Shared mobile navigation menu toggle and salon metadata hydration.
(function(){
  const btn = document.querySelector(".mobile-menu");
  const nav = document.querySelector(".nav-list");

  if (btn && nav) {
    btn.setAttribute("aria-expanded", "false");

    function setOpen(open){
      nav.classList.toggle("is-open", open);
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    btn.addEventListener("click", e => {
      e.stopPropagation();
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", e => {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", e => {
      if (nav.classList.contains("is-open") && !e.target.closest(".header")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  const P = window.SALON_PRICES;
  if (P && P.salon) {
    const s = P.salon;
    const esc = P.esc || (v => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])));
    const hours = P.hoursSummary ? P.hoursSummary() : "";
    const smsUrl = `sms:${s.sms || "+13523565913"}`;
    document.querySelectorAll("[data-salon='name']").forEach(el => {
      const parts = String(s.name || "").trim().split(/\s+/);
      if (parts.length > 1) {
        el.innerHTML = `<span class="brand-first">${esc(parts[0])}</span> <span class="brand-last">${esc(parts.slice(1).join(" "))}</span>`;
      } else {
        el.textContent = s.name;
      }
    });
    document.querySelectorAll("[data-salon='address']").forEach(el => { el.textContent = s.address; });
    document.querySelectorAll("[data-salon='hours']").forEach(el => { if (hours) el.textContent = hours; });
    document.querySelectorAll("[data-salon='phone']").forEach(el => { el.textContent = s.phoneDisplay; });
    document.querySelectorAll("[data-salon='sms-link']").forEach(el => { el.href = smsUrl; });
  }
})();
