// Renders the site-wide promo announcement bar when a promotion is active.
(function(){
  const P = window.SALON_PRICES;
  if (!P || !P.isPromoActive || !P.isPromoActive()) return;

  const promo = P.promo || {};
  const esc = P.esc || (s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])));
  const onBooking = /(?:^|\/)booking(?:\.html)?$/i.test(location.pathname);

  function mount(){
    if (!document.body || document.querySelector(".promo-banner")) return;
    const bar = document.createElement("div");
    bar.className = "promo-banner";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Promotion announcement");

    const codeHtml = promo.code ? `<span class="promo-code">${esc(promo.code)}</span>` : "";
    const ctaHtml = onBooking
      ? `<span class="promo-applied-note">Applied automatically</span>`
      : `<a class="promo-cta" href="booking.html">Book with ${esc(promo.percent)}% off &rarr;</a>`;

    bar.innerHTML = `<div class="wrap promo-banner-inner"><span class="promo-text"><span aria-hidden="true">&#10024;</span> <strong>${esc(promo.notice || (promo.percent + "% OFF all styles"))}</strong> ${codeHtml}</span>${ctaHtml}</div>`;
    document.body.prepend(bar);
    document.body.classList.add("has-promo");
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
