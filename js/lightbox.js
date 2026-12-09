// Full-picture lightbox modal for hairstyle photos.
(function(){
  let dialog = null;
  let list = [];
  let index = 0;
  let onSelectHandler = null;

  const P = () => window.SALON_PRICES || {};
  const money = n => (P().money ? P().money(n) : "$" + Math.round(n).toLocaleString("en-US"));
  const fromPrice = s => (P().fromPrice ? P().fromPrice(s) : Math.round(s.price * (s.noSize ? 1 : 0.8) * (s.noLength ? 1 : 0.9) / 5) * 5);
  const fmtDur = m => (P().fmtDur ? P().fmtDur(m) : (() => { const h = Math.floor(m / 60), mm = m % 60; return ((h ? h + " hr" + (h > 1 ? "s" : "") : "") + (mm ? " " + mm + " min" : "")).trim(); })());

  function ensureDialog(){
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "style-lightbox";
    dialog.setAttribute("aria-labelledby", "lbTitle");
    dialog.innerHTML = `
      <div class="lb-card">
        <button class="lb-close" type="button" aria-label="Close photo">&times;</button>
        <div class="lb-stage">
          <button class="lb-nav lb-prev" type="button" aria-label="Previous style">&#8249;</button>
          <img class="lb-img" alt="">
          <button class="lb-nav lb-next" type="button" aria-label="Next style">&#8250;</button>
        </div>
        <div class="lb-foot">
          <div class="lb-meta">
            <span class="lb-cat" id="lbCat"></span>
            <h3 id="lbTitle"></h3>
            <p id="lbDesc"></p>
            <div class="lb-price" id="lbPrice"></div>
          </div>
          <div class="lb-actions">
            <a class="btn lb-book-link" id="lbBookLink" href="booking.html">Book this style</a>
            <button class="btn lb-select-btn" id="lbSelectBtn" type="button" hidden>Select this style</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(dialog);

    dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".lb-prev").addEventListener("click", () => step(-1));
    dialog.querySelector(".lb-next").addEventListener("click", () => step(1));
    dialog.querySelector("#lbSelectBtn").addEventListener("click", () => {
      const s = list[index];
      if (s && typeof onSelectHandler === "function") onSelectHandler(s.id);
      dialog.close();
    });
    dialog.addEventListener("click", e => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    return dialog;
  }

  function step(delta){
    if (list.length <= 1) return;
    index = (index + delta + list.length) % list.length;
    render();
  }

  function render(){
    const s = list[index];
    if (!s) return;
    const dlg = ensureDialog();
    const stage = dlg.querySelector(".lb-stage");
    const img = dlg.querySelector(".lb-img");
    stage.style.background = `linear-gradient(135deg,${s.c[0]},${s.c[1]})`;
    img.hidden = false;
    img.src = s.image || "";
    img.alt = s.name;
    img.onerror = () => { img.hidden = true; };

    dlg.querySelector("#lbCat").textContent = s.cat;
    dlg.querySelector("#lbTitle").textContent = s.name;
    dlg.querySelector("#lbDesc").textContent = s.desc || "";
    const api = P();
    const orig = fromPrice(s);
    const pr = api.applyPromo ? api.applyPromo(orig) : { original: orig, final: orig, discount: 0, percent: 0, active: false };
    dlg.querySelector("#lbPrice").innerHTML = pr.active && pr.discount > 0
      ? `From <s class="old-price">${money(pr.original)}</s> <span class="new-price">${money(pr.final)}</span> <span class="discount-pill">-${pr.percent}%</span> &middot; &approx; ${fmtDur(s.mins)}`
      : `From ${money(pr.final)} &middot; &approx; ${fmtDur(s.mins)}`;

    const showNav = list.length > 1;
    dlg.querySelector(".lb-prev").hidden = !showNav;
    dlg.querySelector(".lb-next").hidden = !showNav;

    const bookLink = dlg.querySelector("#lbBookLink");
    const selectBtn = dlg.querySelector("#lbSelectBtn");
    if (typeof onSelectHandler === "function") {
      bookLink.hidden = true;
      selectBtn.hidden = false;
    } else {
      bookLink.hidden = false;
      bookLink.href = "booking.html?style=" + encodeURIComponent(s.id);
      selectBtn.hidden = true;
    }
  }

  window.SALON_LIGHTBOX = {
    open(styleId, opts){
      const all = (P().styles) || [];
      list = (opts && Array.isArray(opts.styles) && opts.styles.length) ? opts.styles : all;
      onSelectHandler = (opts && opts.onSelect) || null;
      const idx = list.findIndex(x => x.id === styleId);
      index = idx >= 0 ? idx : 0;
      if (!list.length) return;
      const dlg = ensureDialog();
      render();
      if (!dlg.open) dlg.showModal();
      dlg.querySelector(".lb-close").focus();
    }
  };
})();
