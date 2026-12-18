// Single source of truth for all salon info, styles, prices, hours, and promos.
// Edit here and it updates across Home, Booking, and Contact pages.
window.SALON_PRICES = {
  salon: {
    name: "Kyla Slays",
    code: "KSL",
    sms: "+13523565913",
    phoneDisplay: "+1 352-356-5913",
    address: "Columbus, E Hudson Street",
    hours: {0:[13,19],1:[8,20],2:[8,20],3:[8,20],4:[8,20],5:[8,20],6:[7,20]},
    slotMinutes: 30,
    daysAhead: 21
  },
  styles: [
    {id:"knotless", name:"Knotless Braids", cat:"Braids", price:250, mins:360, hair:30, desc:"Light, painless at the root, natural finish.", c:["#A8326F","#E7B6CF"], image:"images/styles/knotless.JPG"},
    {id:"boho", name:"Boho Knotless", cat:"Braids", price:320, mins:420, hair:60, desc:"Knotless with curly human-hair pieces left out.", c:["#7A2B5E","#D9A35B"], image:"images/styles/boho.JPG"},
    {id:"box", name:"Box Braids", cat:"Braids", price:200, mins:300, hair:25, desc:"Classic square parts, lasts 6–8 weeks.", c:["#3B1E40","#B68AC1"], image:"images/styles/box.jpg"},
    {id:"fulani", name:"Fulani Braids", cat:"Braids", price:180, mins:240, hair:20, desc:"Centre cornrow with side braids and beads.", c:["#9A6B12","#F0D49B"], image:"images/styles/fulani.JPG"},
    {id:"bob", name:"Bob Braids", cat:"Braids", price:150, mins:210, hair:20, desc:"Short, chic and quick to make.", c:["#C25B84","#F4C9D9"], noLength:true, image:"images/styles/bob.jpg"},
    {id:"stitch", name:"Stitch Braids", cat:"Cornrows", price:120, mins:150, hair:15, desc:"Neat stitched cornrows, straight back or designs.", c:["#2E5E4E","#A9D4C2"], image:"images/styles/stitch.JPG"},
    {id:"ghana", name:"Ghana Weaving", cat:"Cornrows", price:100, mins:120, hair:15, desc:"Thick feed-in cornrows, any pattern.", c:["#5B3A1E","#E3BE8E"], image:"images/styles/ghana.jpg"},
    {id:"allback", name:"All-Back (Didi)", cat:"Cornrows", price:60, mins:90, hair:10, desc:"Simple all-back cornrows, with or without extensions.", c:["#40305A","#C4B3E3"], noLength:true, noSize:true, image:"images/styles/allback.JPG"},
    {id:"passion", name:"Passion Twist", cat:"Twists", price:200, mins:270, hair:35, desc:"Soft, bouncy, boho twists.", c:["#8C3B2E","#EDB8A8"], image:"images/styles/passion.JPG"},
    {id:"senegalese", name:"Senegalese Twist", cat:"Twists", price:220, mins:300, hair:30, desc:"Sleek rope twists with a glossy finish.", c:["#1F4A63","#9FC8DE"], image:"images/styles/senegalese.JPG"},
    {id:"kinky", name:"Kinky Twist", cat:"Twists", price:210, mins:300, hair:30, desc:"Natural-looking textured twists.", c:["#4A2A20","#CFA089"], image:"images/styles/kinky.JPG"},
    {id:"butterfly", name:"Butterfly Locs", cat:"Locs", price:260, mins:300, hair:40, desc:"Distressed, loopy locs with lots of volume.", c:["#6B2A74","#E0B0E8"], image:"images/styles/butterfly.JPG"},
    {id:"faux", name:"Faux Locs", cat:"Locs", price:280, mins:360, hair:40, desc:"Wrapped locs that look grown-in.", c:["#38261B","#B99472"], image:"images/styles/faux.JPG"},
    {id:"wig", name:"Frontal Wig Install", cat:"Wigs", price:120, mins:120, hair:0, desc:"Lace melt, plucking and styling (wig not included).", c:["#2A1630","#D7A6C4"], noLength:true, noSize:true, image:"images/styles/wig.JPG"},
    {id:"sew-in", name:"Sew-In", cat:"Sew-Ins", price:150, mins:180, hair:0, hairIncluded:true, desc:"Sleek, voluminous sew-in install with styled layers (hair included).", c:["#2A1630","#E7B6CF"], noLength:true, noSize:true, image:"images/styles/sew-in.jpg"},
    {id:"flip-over-sew-in", name:"Flip Over Sew-In", cat:"Sew-Ins", price:160, mins:180, hair:0, hairIncluded:true, desc:"Versatile flip-over sew-in with soft, natural blending and curls (hair included).", c:["#3B1E40","#D7A6C4"], noLength:true, noSize:true, image:"images/styles/flip-over-sew-in.jpg"},
    {id:"sleek-straight-sew-in", name:"Sleek Straight Sew-In", cat:"Sew-Ins", price:170, mins:180, hair:0, hairIncluded:true, desc:"Bone-straight middle-part sew-in with a glassy, flat-ironed finish (hair included).", c:["#1F4A63","#E7B6CF"], noLength:true, noSize:true, image:"images/styles/sleek-straight-sew-in.jpg"},
    {id:"flip-over-sew-in-curls", name:"Flip Over Sew-In — Sculpted Curls", cat:"Sew-Ins", price:160, mins:165, hair:0, desc:"Layered flip-over sew-in styled with feathered waves and laid edges (hair not included).", c:["#38261B","#E3BE8E"], noLength:true, noSize:true, image:"images/styles/flip-over-sew-in-curls.jpg"},
    {id:"closure-sew-in", name:"Closure Sew-In", cat:"Sew-Ins", price:180, mins:210, hair:0, hairIncluded:true, desc:"Seamless lace closure sew-in with zero leave-out and soft layered waves (hair included).", c:["#5B3A1E","#F0D49B"], noLength:true, noSize:true, image:"images/styles/closure-sew-in.jpg"},
    {id:"closure-sew-in-deep-wave", name:"Closure Sew-In (Deep Wave Curl)", cat:"Sew-Ins", price:200, mins:210, hair:0, hairIncluded:true, desc:"Flawless lace closure sew-in styled with lush deep wave curls and glossy volume (hair included).", c:["#38261B","#E7B6CF"], noLength:true, noSize:true, image:"images/styles/closure-sew-in-deep-wave.jpg"},
    {id:"half-up-half-down-sew-in", name:"Half Up Half Down Sew-In", cat:"Sew-Ins", price:200, mins:180, hair:0, hairIncluded:true, desc:"Sleek snatched half-up ponytail flowing into bouncy layered sew-in curls (hair included).", c:["#2A1630","#B68AC1"], noLength:true, noSize:true, image:"images/styles/half-up-half-down-sew-in.jpg"},
    {id:"colorful-closure-sew-in", name:"Colorful Closure Sew-In", cat:"Sew-Ins", price:200, mins:210, hair:0, hairIncluded:true, desc:"Custom-colored closure sew-in with vibrant layered streaks and soft curls (hair included).", c:["#6B2A74","#A9D4C2"], noLength:true, noSize:true, image:"images/styles/colorful-closure-sew-in.jpg"}
  ],
  sizes: [
    {id:"large", label:"Large", note:"Faster", p:0.8, t:0.75},
    {id:"medium", label:"Medium", note:"Standard", p:1, t:1},
    {id:"small", label:"Small", note:"Longer to make", p:1.3, t:1.4}
  ],
  lengths: [
    {id:"shoulder", label:"Shoulder", note:"Short", p:0.9, t:0.9},
    {id:"midback", label:"Mid-back", note:"Standard", p:1, t:1},
    {id:"waist", label:"Waist", note:"Long", p:1.2, t:1.2},
    {id:"hip", label:"Hip / butt", note:"Extra long", p:1.4, t:1.35}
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
  const pct = this.promo.percent;
  const discount = Math.round(amount * pct / 100 / 5) * 5;
  return {
    original: amount,
    final: Math.max(0, amount - discount),
    discount,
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
