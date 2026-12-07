/* ALLAN — homepage */
(function(){
const {IMG,PRODUCTS,REVIEWS,FAQ} = window.ALLAN;
const {money,ICON,card,framed,tee,mini} = window.R;
const P = id => PRODUCTS.find(p=>p.id===id);

function faqBlock(list){
  return `<div class="acc">${list.map((f,i)=>`<div class="acc-i ${i===0?'open':''}"><button class="acc-q" data-acc>${f[0]}<span class="pm">+</span></button><div class="acc-a"><div><div>${f[1]}</div></div></div></div>`).join('')}</div>`;
}

function home(st){
  const best = PRODUCTS.filter(p=>p.label==='best' || ['night-signal-tee','cloud-forest','contact-sheet-tee','neon-rain'].includes(p.id)).slice(0,8);
  const newA = PRODUCTS.filter(p=>p.label==='new');
  const tab = st.homeTab || 'all';
  const feat = PRODUCTS.filter(p=> tab==='all' ? ['fog-study-tee','quiet-ridge','perspective-tee','morning-veil','contact-sheet-tee','neon-rain','custom-tee','mono-pack'].includes(p.id) : tab==='apparel' ? (p.cat==='apparel'||p.cat==='merch') : (p.cat==='prints'||p.cat==='digital')).slice(0,8);
  const galleryItems = [['mountain','Quiet Ridge','quiet-ridge','Dolomites'],['neon','Neon Rain','neon-rain','Tokyo'],['misty','Morning Veil','morning-veil','Oregon'],['cliff','The Edge','the-edge','Isle of Skye'],['fog','Cloud Forest','cloud-forest','Madeira'],['neonSt','Last Train','last-train','Taipei'],['dusk','Dusk Field','dusk-field','Yorkshire'],['forest','Pines in Mono','pines-mono','Black Forest']];

  return `
<section class="hero" data-screen-label="Home Hero">
  <div class="hero-main">
    <img src="${IMG.hero}" alt="Model wearing an oversized striped tee in an urban setting">
    <div class="hero-tag mono"><span>SS27 Collection</span><span>— Drop 04 “Fog Studies”</span></div>
    <div class="hero-copy">
      <h1><span><b>Wear your style.</b></span><span><b class="it">Frame your perspective.</b></span></h1>
      <div class="hero-sub">
        <p>Heavyweight graphic tees and archival photography prints by Allan — made in small runs, shot on real streets, printed to last.</p>
        <div class="hero-ctas"><a class="btn btn-light" href="#/shop/apparel">Shop Merchandise <span class="arr">→</span></a><a class="btn btn-ghost-w" href="#/shop/prints">Explore Photography</a></div>
      </div>
    </div>
  </div>
  <a class="hero-side" href="#/product/cloud-forest" style="padding:0">
    <div style="position:absolute;inset:0">${framed(P('cloud-forest'),{frame:'oak',width:'72%',wall:'#DCCDB4'})}</div>
    <div class="wall-meta mono" style="z-index:3"><span>Now on the wall</span><span>Nº 13 / 50</span></div>
    <div style="position:absolute;bottom:22px;left:28px;right:28px;z-index:3;display:flex;justify-content:space-between;align-items:end;gap:12px">
      <div><div class="serif" style="font-size:30px;line-height:1">Cloud Forest</div><div class="mono mute" style="margin-top:6px">Madeira, 2025 · Giclée print</div></div>
      <span class="link">From $80</span>
    </div>
  </a>
</section>

<div class="marq" aria-hidden="true"><div class="marq-t">${Array(2).fill(`<span>Heavyweight 240gsm cotton</span><span class="it">Archival giclée prints</span><span>Free shipping over $120</span><span class="it">Printed to order, never mass-made</span><span>Limited editions of 50</span>`).join('')}</div></div>

<section class="sec wrap" data-screen-label="Collections">
  <div class="sec-h rv"><div><span class="eyebrow mono">01 — Two ways in</span><h2>Two collections,<br><i>one point of view.</i></h2></div><p>Everything Allan makes starts with a photograph. Some end up on a wall, some on your back.</p></div>
  <div class="cols2">
    <a class="coll rv" href="#/shop/apparel">
      <div class="bg"><img src="${IMG.mCrop}" alt="Model in graphic tee"></div>
      <span class="num mono">A — Apparel &amp; Merchandise</span>
      <div class="coll-in"><div><h3>Apparel <i>&amp;</i> Merch</h3><ul><li>Graphic Tees</li><li>Custom Shirts</li><li>Lifestyle Merch</li><li>Bestsellers</li></ul></div><span class="go">→</span></div>
    </a>
    <a class="coll gallery rv" href="#/shop/prints">
      <div class="bg">${framed(P('quiet-ridge'),{frame:'black',width:'70%',wall:'#CFC3AE'})}</div>
      <span class="num mono" style="color:var(--ink)">B — Photography &amp; Prints</span>
      <div class="coll-in"><div><h3>Photography <i>&amp;</i> Prints</h3><ul><li>Artistic</li><li>Landscape &amp; Nature</li><li>Collections</li><li>Digital Downloads</li></ul></div><span class="go">→</span></div>
    </a>
  </div>
</section>

<section class="sec wrap" style="padding-top:0" data-screen-label="Featured Products">
  <div class="sec-h rv"><div><span class="eyebrow mono">02 — Featured</span><h2>The current edit</h2></div>
    <div class="tabs">${[['all','All'],['apparel','Apparel'],['prints','Prints']].map(([k,n])=>`<button class="tab ${tab===k?'on':''}" data-hometab="${k}">${n}</button>`).join('')}</div></div>
  <div class="grid">${feat.map(p=>card(p,st)).join('')}</div>
  <div style="text-align:center;margin-top:48px"><a class="btn btn-line" href="#/shop">View all products <span class="arr">→</span></a></div>
</section>

<section class="look" data-screen-label="Lookbook">
  <div class="look-img">
    <img src="${IMG.mBlack}" alt="Model wearing a black graphic tee on an empty street">
    <a class="hot" href="#/product/night-signal-tee" style="top:52%;left:56%">+<span class="tip">Night Signal Tee — $48</span></a>
    <a class="hot" href="#/product/allan-mark-tee" style="top:28%;left:30%">+<span class="tip">Allan Mark Tee — $36</span></a>
  </div>
  <div class="look-copy">
    <div><span class="mono" style="opacity:.6">03 — Lookbook / SS27</span><h2 style="margin-top:20px">Shot where<br>it's <i>worn.</i></h2><p style="margin-top:24px">No studios, no seamless paper. Every piece is photographed on the streets that inspired it — then the photographs become the next collection.</p></div>
    <div class="look-list">${['night-signal-tee','fog-study-tee','perspective-tee'].map(id=>{const p=P(id);return `<a href="#/product/${id}"><span class="th">${mini(p)}</span><span><b style="font-weight:600">${p.name}</b><br><span style="opacity:.6;font-size:13px">${p.type}</span></span><span>${money(p.price)}</span></a>`}).join('')}</div>
  </div>
</section>

<section class="sec wrap" data-screen-label="Best Sellers">
  <div class="sec-h rv"><div><span class="eyebrow mono">04 — Most loved</span><h2>Best sellers</h2></div><div class="rail-ctrl"><button data-rail="best" data-dir="-1" aria-label="Previous">←</button><button data-rail="best" data-dir="1" aria-label="Next">→</button></div></div>
  <div class="rail" id="rail-best">${best.map(p=>card(p,st)).join('')}</div>
</section>

<section class="sec" style="background:var(--paper-2)" data-screen-label="Photography Gallery">
  <div class="wrap">
    <div class="sec-h rv"><div><span class="eyebrow mono">05 — The Gallery</span><h2>Photography, <i>unframed.</i></h2></div><p>Every image here is available as a fine-art print, canvas or digital download. Tap any frame to choose your size.</p></div>
    <div class="gal">${galleryItems.map(([k,n,id,loc],i)=>`<a class="gal-it rv" href="#/product/${id}"><img src="${IMG[k]}" alt="${n} — ${loc}" loading="lazy"><span class="gal-no mono">Nº ${String(i+1).padStart(2,'0')}</span><div class="gal-ov"><span class="mono" style="opacity:.75">${loc}</span><span class="serif">${n}</span><span class="link" style="align-self:flex-start;margin-top:12px">Shop print</span></div></a>`).join('')}</div>
  </div>
</section>

<section class="sec wrap" data-screen-label="New Arrivals">
  <div class="sec-h rv"><div><span class="eyebrow mono">06 — Just landed</span><h2>New arrivals</h2></div><a class="link" href="#/shop/new">Shop all new →</a></div>
  <div class="grid">${newA.slice(0,4).map(p=>card(p,st)).join('')}</div>
</section>

<section class="sec wrap" style="padding-top:0" data-screen-label="Brand Story">
  <div class="story">
    <div class="p1 rv"><img src="${IMG.aFilm}" alt="Allan holding a film camera"></div>
    <div class="rv">
      <span class="mono mute">07 — The story</span>
      <blockquote style="margin-top:24px">“I started printing my photographs on shirts because I wanted people to <i>carry</i> the places I'd been — not just look at them.”</blockquote>
      <div class="sig">— Allan</div>
      <p style="margin-top:20px;color:var(--ink-2);max-width:440px">What began as a single fog-covered roll in 2019 is now a small studio making apparel and prints in limited runs. Same camera, same obsession with quiet light.</p>
      <a class="btn btn-dark" href="#/about" style="margin-top:28px">Read the full story <span class="arr">→</span></a>
    </div>
    <div class="p2 rv"><img src="${IMG.aHand}" alt="Camera in hand outdoors"></div>
  </div>
</section>

<section class="sec" style="background:var(--ink);color:var(--paper)" data-screen-label="Reviews">
  <div class="wrap">
    <div class="sec-h rv"><div><span class="eyebrow mono" style="color:rgba(243,240,234,.5)">08 — Reviews</span><h2>Worn, framed <i>&amp; loved.</i></h2></div>
      <div class="rating-big"><span class="n">4.9</span><div><div class="stars">★★★★★</div><div style="font-size:13px;opacity:.7;margin-top:4px">from 2,184 verified reviews</div></div></div></div>
    <div class="revs">${REVIEWS.map(r=>`<div class="rev rv" style="background:rgba(243,240,234,.06);color:var(--paper)"><div class="stars">${'★'.repeat(r.s)}${'☆'.repeat(5-r.s)}</div><p>“${r.t}”</p><div class="who"><span><b>${r.n}</b><span style="opacity:.6">${r.w}</span></span><span class="mono" style="opacity:.5">Verified</span></div></div>`).join('')}</div>
  </div>
</section>

<section class="sec wrap" data-screen-label="Instagram">
  <div class="sec-h rv"><div><span class="eyebrow mono">09 — @allan.studio</span><h2>Seen in the wild</h2></div><a class="btn btn-line" href="#" onclick="return false">Follow on Instagram <span class="arr">↗</span></a></div>
  <div class="ig">${['mWhite','fog','mCrop','neonSt','mSmile','misty','aCamera','rack','cliff','mBW','dusk','hanger'].slice(0,12).map(k=>`<a href="#" onclick="return false" aria-label="Instagram post"><img src="${IMG[k]}" alt="" loading="lazy"></a>`).join('')}</div>
</section>

<section class="sec wrap" style="padding-top:0" id="faq" data-screen-label="FAQ + Contact">
  <div class="fc">
    <div><span class="mono mute">10 — Help</span><h2 style="font-size:clamp(40px,5vw,76px);margin:16px 0 36px">Questions, <i>answered.</i></h2>${faqBlock(FAQ)}</div>
    <div id="contact"><div class="contact-card dark-f">
      <span class="mono" style="opacity:.6">Contact</span><h3 style="margin-top:14px">Say hello.</h3>
      <p style="opacity:.72;margin-bottom:26px">Custom orders, wholesale, licensing or just a question about sizing — we reply within one business day.</p>
      <form data-form="contact">
        <div class="row2"><div class="fld"><label>Name</label><input class="inp" required placeholder="Your name"></div><div class="fld"><label>Email</label><input class="inp" type="email" required placeholder="you@email.com"></div></div>
        <div class="fld"><label>Topic</label><select class="inp"><option>Order support</option><option>Custom tee request</option><option>Print licensing</option><option>Wholesale</option></select></div>
        <div class="fld"><label>Message</label><textarea class="inp" placeholder="Tell us a little more…"></textarea></div>
        <button class="btn btn-light btn-block">Send message <span class="arr">→</span></button>
      </form>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:28px;font-size:13px;opacity:.75"><div><span class="mono" style="opacity:.7">Email</span><br>hello@allan.studio</div><div><span class="mono" style="opacity:.7">Studio</span><br>Mon–Fri, 9–6 PST</div></div>
    </div></div>
  </div>
</section>`;
}

window.VIEWS = window.VIEWS || {};
window.VIEWS.home = home;
window.VIEWS.faqBlock = faqBlock;
})();
