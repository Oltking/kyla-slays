// Single source of truth for all salon info, styles, prices, hours, and promos.
// Edit here and it updates across Home, Booking, and Contact pages.
window.SALON_PRICES = {
  salon: {
    name: "Kyla Slays",
    code: "KSL",
    sms: "+13523565913",
    whatsapp: "13523565913",
    phoneDisplay: "+1 352-356-5913",
    address: "Columbus, E Hudson Street",
    hours: {0:[13,19],1:[8,20],2:[8,20],3:[8,20],4:[8,20],5:[8,20],6:[7,20]},
    slotMinutes: 30,
    daysAhead: 21
  },
  styles: [
    {id:"sew-in", name:"Sew-In", cat:"Sew-Ins", price:150, mins:180, hair:0, hairIncluded:true, desc:"Sleek, voluminous sew-in install with styled layers (hair included).", c:["#2A1630","#E7B6CF"], sizeType:"weave", lengthType:"weave", image:"images/styles/sew-in.jpg"},
    {id:"flip-over-sew-in", name:"Flip Over Sew-In", cat:"Sew-Ins", price:160, mins:180, hair:0, hairIncluded:true, desc:"Versatile flip-over sew-in with soft, natural blending and curls (hair included).", c:["#3B1E40","#D7A6C4"], sizeType:"weave", lengthType:"weave", image:"images/styles/flip-over-sew-in.jpg"},
    {id:"sleek-straight-sew-in", name:"Sleek Straight Sew-In", cat:"Sew-Ins", price:170, mins:180, hair:0, hairIncluded:true, desc:"Bone-straight middle-part sew-in with a glassy, flat-ironed finish (hair included).", c:["#1F4A63","#E7B6CF"], sizeType:"weave", lengthType:"weave", image:"images/styles/sleek-straight-sew-in.jpg"},
    {id:"quick-weave", name:"Quick Weave", cat:"Sew-Ins", price:160, mins:135, hair:0, desc:"Sculpted side-swept quick weave styled with feathered curls and laid edges (hair not included).", c:["#38261B","#E3BE8E"], sizeType:"weave", lengthType:"weave", image:"images/styles/flip-over-sew-in-curls.jpg"},
    {id:"closure-sew-in", name:"Closure Sew-In", cat:"Sew-Ins", price:180, mins:210, hair:0, hairIncluded:true, desc:"Seamless lace closure sew-in with zero leave-out and soft layered waves (hair included).", c:["#5B3A1E","#F0D49B"], sizeType:"weave", lengthType:"weave", image:"images/styles/closure-sew-in.jpg"},
    {id:"closure-sew-in-deep-wave", name:"Closure Sew-In (Deep Wave Curl)", cat:"Sew-Ins", price:200, mins:210, hair:0, hairIncluded:true, desc:"Flawless lace closure sew-in styled with lush deep wave curls and glossy volume (hair included).", c:["#38261B","#E7B6CF"], sizeType:"weave", lengthType:"weave", image:"images/styles/closure-sew-in-deep-wave.jpg"},
    {id:"half-up-half-down-sew-in", name:"Half Up Half Down Sew-In", cat:"Sew-Ins", price:200, mins:180, hair:0, hairIncluded:true, desc:"Sleek snatched half-up ponytail flowing into bouncy layered sew-in curls (hair included).", c:["#2A1630","#B68AC1"], sizeType:"weave", lengthType:"weave", image:"images/styles/half-up-half-down-sew-in.jpg"},
    {id:"colorful-closure-sew-in", name:"Colorful Closure Sew-In", cat:"Sew-Ins", price:200, mins:210, hair:0, hairIncluded:true, desc:"Custom-colored closure sew-in with vibrant layered streaks and soft curls (hair included).", c:["#6B2A74","#A9D4C2"], sizeType:"weave", lengthType:"weave", image:"images/styles/colorful-closure-sew-in.jpg"},
    {id:"knotless", name:"Knotless Braids", cat:"Braids", price:250, mins:360, hair:30, desc:"Light, painless at the root, natural finish.", c:["#A8326F","#E7B6CF"], image:"images/styles/knotless.JPG"},
    {id:"boho", name:"Boho Knotless", cat:"Braids", price:320, mins:420, hair:60, desc:"Knotless with curly human-hair pieces left out.", c:["#7A2B5E","#D9A35B"], image:"images/styles/boho.JPG"},
    {id:"long-boho-knotless", name:"Long Boho Knotless (Waist)", cat:"Braids", price:170, mins:330, hair:0, desc:"Waist-length boho knotless braids woven with soft curly pieces throughout.", c:["#9D174D","#E8C39E"], image:"images/styles/long-boho-knotless.jpg"},
    {id:"long-boho-knotless-butt", name:"Long Boho Knotless (Butt Length)", cat:"Braids", price:180, mins:360, hair:0, desc:"Extra-long butt-length boho knotless braids with full flowing curls.", c:["#B81D5E","#DFB1C4"], image:"images/styles/long-boho-knotless-butt.jpg"},
    {id:"small-knotless-curls", name:"Small Knotless Curls", cat:"Braids", price:130, mins:300, hair:0, desc:"Small, tension-free knotless braids finished with bouncy spiral curls at the ends.", c:["#6D1D45","#F5D0DF"], image:"images/styles/small-knotless-curls.jpg"},
    {id:"boho-blunt-cut-bob", name:"Boho Blunt Cut Bob", cat:"Braids", price:100, mins:210, hair:0, desc:"Shoulder-grazing boho blunt-cut braided bob finished with soft curls throughout.", c:["#C25B84","#F4C9D9"], image:"images/styles/boho-blunt-cut-bob.jpg"},
    {id:"burgundy-small-knotless", name:"Burgundy Small Knotless", cat:"Braids", price:140, mins:330, hair:0, desc:"Small, neat burgundy knotless braids with sleek tension-free roots.", c:["#6D1D45","#F4BFD4"], image:"images/styles/burgundy-small-knotless.jpg"},
    {id:"box", name:"Box Braids", cat:"Braids", price:200, mins:300, hair:25, desc:"Classic square parts, lasts 6–8 weeks.", c:["#3B1E40","#B68AC1"], image:"images/styles/box.jpg"},
    {id:"fulani", name:"Fulani Braids", cat:"Braids", price:180, mins:240, hair:20, desc:"Centre cornrow with side braids and beads.", c:["#9A6B12","#F0D49B"], image:"images/styles/fulani.JPG"},
    {id:"boho-fulani-braids", name:"Boho Fulani Braids", cat:"Braids", price:150, mins:270, hair:0, desc:"Curved Fulani feed-in crown braids flowing into full, soft boho curls.", c:["#9D174D","#F0D49B"], image:"images/styles/boho-fulani-braids.jpg"},
    {id:"flip-over-fulani-burgundy", name:"Flip Over Fulani Special (Burgundy)", cat:"Braids", price:150, mins:300, hair:0, desc:"Long flip-over Fulani special styled with rich burgundy curly accents throughout.", c:["#7A2B5E","#E7B6CF"], image:"images/styles/flip-over-fulani-burgundy.jpg"},
    {id:"bob", name:"Bob Braids", cat:"Braids", price:150, mins:210, hair:20, desc:"Short, chic and quick to make.", c:["#C25B84","#F4C9D9"], image:"images/styles/bob.jpg"},
    {id:"stitch", name:"Stitch Braids", cat:"Cornrows", price:120, mins:150, hair:15, desc:"Neat stitched cornrows, straight back or designs.", c:["#2E5E4E","#A9D4C2"], image:"images/styles/stitch.JPG"},
    {id:"freestyle-stitch-braids", name:"Freestyle Stitch Braids", cat:"Cornrows", price:130, mins:180, hair:0, desc:"Custom curved and swirled freestyle stitch braid design tailored to your crown.", c:["#40305A","#C4B3E3"], image:"images/styles/freestyle-stitch-braids.jpg"},
    {id:"14-stitch-braids", name:"14 Stitch Braids", cat:"Cornrows", price:100, mins:150, hair:0, desc:"Fourteen clean stitch cornrows sculpted with crisp, symmetrical parting.", c:["#5B3A1E","#E3BE8E"], image:"images/styles/14-stitch-braids.jpg"},
    {id:"passion", name:"Passion Twist", cat:"Twists", price:200, mins:270, hair:35, desc:"Soft, bouncy, boho twists.", c:["#8C3B2E","#EDB8A8"], image:"images/styles/passion.JPG"},
    {id:"butterfly", name:"Butterfly Locs", cat:"Locs", price:260, mins:300, hair:40, desc:"Distressed, loopy locs with lots of volume.", c:["#6B2A74","#E0B0E8"], image:"images/styles/butterfly.JPG"},
    {id:"faux", name:"Faux Locs", cat:"Locs", price:280, mins:360, hair:40, desc:"Wrapped locs that look grown-in.", c:["#38261B","#B99472"], image:"images/styles/faux.JPG"},
    {id:"wig", name:"Frontal Wig Install", cat:"Wigs", price:120, mins:120, hair:0, desc:"Lace melt, plucking and styling (wig not included).", c:["#2A1630","#D7A6C4"], sizeType:"weave", lengthType:"weave", image:"images/styles/wig.JPG"},
    {id:"fulani-quick-weave", name:"Fulani Quick Weave", cat:"Quick Weaves", price:100, mins:150, hair:0, sizeType:"weave", lengthType:"weave", desc:"Intricate feed-in Fulani crown cornrows paired with a voluminous curly quick weave back.", c:["#9A6B12","#F4C9D9"], image:"images/styles/fulani-quick-weave.jpg"}
  ],
  sizes: [
    {id:"large", label:"Large", note:"Faster", p:0.8, t:0.75},
    {id:"medium", label:"Medium", note:"Standard", p:1, t:1},
    {id:"smedium", label:"Smedium", note:"Detailed", p:1.15, t:1.2},
    {id:"small", label:"Small", note:"Longer to make", p:1.3, t:1.4}
  ],
  weaveSizes: [
    {id:"standard", label:"Leave-Out / Standard", note:"Standard", p:1, t:1},
    {id:"closure", label:"5x5 HD Closure", note:"+$25", p:1, t:1.1, add:25},
    {id:"frontal", label:"13x4 HD Frontal", note:"+$45", p:1, t:1.2, add:45}
  ],
  lengths: [
    {id:"shoulder", label:"Shoulder", note:"Short", p:0.9, t:0.9},
    {id:"midback", label:"Mid-back", note:"Standard", p:1, t:1},
    {id:"waist", label:"Waist", note:"Long", p:1.2, t:1.2},
    {id:"hip", label:"Hip / butt", note:"Extra long", p:1.4, t:1.35}
  ],
  weaveLengths: [
    {id:"w14", label:"14\"–16\"", note:"Standard", p:1, t:1},
    {id:"w18", label:"18\"–20\"", note:"+$20", p:1.12, t:1.05, add:20},
    {id:"w22", label:"22\"–24\"", note:"+$40", p:1.24, t:1.1, add:40},
    {id:"w26", label:"26\"–30\"", note:"+$65", p:1.38, t:1.15, add:65}
  ],
  colors: [
    {id:"1b", label:"#1B Natural Black", hex:"#171413", price:0},
    {id:"2", label:"#2 Dark Brown", hex:"#2D211B", price:0},
    {id:"4", label:"#4 Chocolate", hex:"#4A3022", price:15},
    {id:"27", label:"#27 Honey Blonde", hex:"#B98548", price:20},
    {id:"30", label:"#30 Auburn", hex:"#7E3F24", price:20},
    {id:"99j", label:"#99J Burgundy", hex:"#591A25", price:20},
    {id:"1b27", label:"1B/27 Ombre", hex:"linear-gradient(135deg,#171413 45%,#B98548 55%)", price:25},
    {id:"1b30", label:"1B/30 Blend", hex:"linear-gradient(135deg,#171413 45%,#7E3F24 55%)", price:25},
    {id:"42730", label:"4/27/30 Tri-Tone", hex:"linear-gradient(135deg,#4A3022 33%,#B98548 66%,#7E3F24 100%)", price:35}
  ],
  addons: [
    {id:"wash-blow", label:"Wash & blow-dry prep", note:"Arrive detangled", price:30},
    {id:"boho-curls", label:"Extra boho human curls", note:"Added fullness", price:45},
    {id:"curled-ends", label:"Wand / French curled ends", note:"Styled finish", price:25},
    {id:"beads-cuffs", label:"Beads & gold cuffs", note:"Accessories", price:15}
  ],
  promo: {
    active: true,
    code: "DECEMBER2026",
    percent: 20,
    startDate: "2026-12-01",
    endDate: "2026-12-31",
    notice: "December Sale! 20% OFF all styles"
  }
};

window.SALON_PRICES.esc = function(s){
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
};

window.SALON_PRICES.money = function(n){
  return "$" + Math.round(n).toLocaleString("en-US");
};

window.SALON_PRICES.fmtTime = function(m){
  const h = Math.floor(m / 60);
  const mm = m % 60;
  const ap = h >= 12 ? "PM" : "AM";
  return ((h % 12) || 12) + ":" + String(mm).padStart(2, "0") + " " + ap;
};

window.SALON_PRICES.fmtDur = function(m){
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return ((h ? h + " hr" + (h > 1 ? "s" : "") : "") + (mm ? " " + mm + " min" : "")).trim();
};

window.SALON_PRICES.hoursSummary = function(){
  const hrs = (this.salon && this.salon.hours) || {};
  const wk = hrs[1] || [8, 20];
  const sat = hrs[6] || [7, 20];
  const sun = hrs[0] || null;
  const f = h => this.fmtTime(h * 60).replace(":00", "");
  return `Mon\u2013Fri ${f(wk[0])}\u2013${f(wk[1])} \u00B7 Sat ${f(sat[0])}\u2013${f(sat[1])} \u00B7 Sun ${sun ? f(sun[0]) + "\u2013" + f(sun[1]) : "Closed"}`;
};

window.SALON_PRICES.isPromoActive = function(now){
  const p = this.promo;
  if (!p || !p.active || !(p.percent > 0)) return false;
  const d = now || new Date();
  const start = new Date(p.startDate + "T00:00:00");
  const end = new Date(p.endDate + "T23:59:59");
  return !isNaN(start.getTime()) && !isNaN(end.getTime()) && d >= start && d <= end;
};

window.SALON_PRICES.applyPromo = function(amount){
  if (!this.isPromoActive()) return { original: amount, final: amount, discount: 0, percent: 0, active: false };
  const pct = Math.min(99, this.promo.percent);
  const original = Math.round(amount / (1 - pct / 100) / 5) * 5;
  return {
    original,
    final: amount,
    discount: Math.max(0, original - amount),
    percent: pct,
    active: true
  };
};

window.SALON_PRICES.fromPrice = function(s){
  return Math.round(s.price * (s.noSize ? 1 : 0.8) * (s.noLength ? 1 : 0.9) / 5) * 5;
};

window.SALON_PRICES.smsHref = function(body){
  const target = (this.salon && this.salon.sms) || "+13523565913";
  return `sms:${target}&body=${encodeURIComponent(body || "")}`;
};

window.SALON_PRICES.waHref = function(body){
  const wa = (this.salon && this.salon.whatsapp) || "13523565913";
  return `https://wa.me/${wa}?text=${encodeURIComponent(body || "")}`;
};
