/* ALLAN — shop, product, checkout, account, wishlist, about */
(function(){
const {IMG,COLORS,TEE_SIZES,PRINT_SIZES,FRAMES,FORMATS,PRODUCTS} = window.ALLAN;
const {money,esc,ICON,card,framed,tee,media,mini,LABEL,altFace} = window.R;
const V = window.VIEWS;
const P = id => PRODUCTS.find(p=>p.id===id);

/* ——— SHOP ——— */
const CATS = [['apparel','Apparel'],['merch','Merch & Zines'],['prints','Photo Prints'],['digital','Digital Downloads']];
function filtered(st){
  const f = st.f;
  let list = PRODUCTS.filter(p=>{
    if(f.cats.length && !f.cats.includes(p.cat)) return false;
    if(f.colors.length && !(p.colors||[]).some(c=>f.colors.includes(c))) return false;
    if(f.labels.length && !f.labels.includes(p.label)) return false;
    if(p.price > f.max) return false;
    if(f.q){const q=f.q.toLowerCase(); if(!(p.name+' '+p.type+' '+(p.series||'')+' '+(p.loc||'')).toLowerCase().includes(q)) return false;}
    return true;
  });
  if(f.sort==='low') list.sort((a,b)=>a.price-b.price);
  if(f.sort==='high') list.sort((a,b)=>b.price-a.price);
  if(f.sort==='new') list.sort((a,b)=>(b.label==='new')-(a.label==='new'));
  return list;
}
function shop(st, sub){
  const f = st.f;
  const titles = {apparel:['Apparel','Heavyweight tees, long sleeves and custom pieces.'],prints:['Photography','Fine-art prints, canvases and limited editions.'],new:['New Arrivals','Fresh from the studio this season.'],digital:['Digital','Instant, full-resolution downloads.']};
  const [t,d] = titles[sub] || ['Shop All','Every tee, print and download in one place.'];
  const list = filtered(st);
  const count = c => PRODUCTS.filter(p=>p.cat===c).length;
  const chips = [...f.cats.map(c=>['cats',c,CATS.find(x=>x[0]===c)[1]]),...f.colors.map(c=>['colors',c,COLORS[c].n]),...f.labels.map(l=>['labels',l,LABEL[l]])];
  return `
<section class="wrap page-h" data-screen-label="Shop">
  <div class="crumbs mono"><a href="#/">Home</a><span>/</span><span>Shop</span>${sub?`<span>/</span><span>${t}</span>`:''}</div>
  <div style="display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap"><h1>${t}</h1><p class="mute" style="max-width:340px">${d}</p></div>
</section>
<div class="wrap shop">
  <aside class="filters" id="filters">
    <div class="ftoggle" style="justify-content:space-between;align-items:center"><span class="serif" style="font-size:32px">Filters</span><button class="ic" data-close-filters>✕</button></div>
    <div class="f-grp"><h5>Category</h5>${CATS.map(([k,n])=>`<label class="chk"><input type="checkbox" data-filter="cats" value="${k}" ${f.cats.includes(k)?'checked':''}>${n}<span class="ct">${count(k)}</span></label>`).join('')}</div>
    <div class="f-grp"><h5>Collection</h5>${Object.entries(LABEL).map(([k,n])=>`<label class="chk"><input type="checkbox" data-filter="labels" value="${k}" ${f.labels.includes(k)?'checked':''}>${n}</label>`).join('')}</div>
    <div class="f-grp"><h5>Garment colour</h5><div class="f-sw">${Object.entries(COLORS).map(([k,c])=>`<span class="sw ${f.colors.includes(k)?'on':''}" data-fcolor="${k}" title="${c.n}" style="background:${c.h}"></span>`).join('')}</div></div>
    <div class="f-grp"><h5>Max price — <span id="maxv">${money(f.max)}</span></h5><input class="range" type="range" min="20" max="100" step="5" value="${f.max}" data-fmax></div>
    <button class="btn btn-line" data-clear>Clear all filters</button>
    <button class="btn btn-dark ftoggle" data-close-filters>Show ${list.length} results</button>
  </aside>
  <div>
    <div class="toolbar">
      <label class="search-in">${ICON.search}<input placeholder="Search tees, prints, places…" value="${esc(f.q)}" data-fq></label>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-line ftoggle" style="height:44px" data-open-filters>Filters${chips.length?` (${chips.length})`:''}</button>
        <span class="mute" style="font-size:13px">${list.length} items</span>
        <select class="sel" data-fsort><option value="feat">Featured</option><option value="new" ${f.sort==='new'?'selected':''}>Newest</option><option value="low" ${f.sort==='low'?'selected':''}>Price: low to high</option><option value="high" ${f.sort==='high'?'selected':''}>Price: high to low</option></select>
      </div>
    </div>
    ${chips.length?`<div class="chips" style="margin-bottom:24px">${chips.map(([g,v,n])=>`<button class="chip" data-unchip="${g}:${v}">${n} ✕</button>`).join('')}</div>`:''}
    <div class="grid g3">${list.length? list.map(p=>card(p,st)).join('') : ''}</div>
    ${list.length?'':`<div class="empty"><div class="serif">Nothing in frame.</div><p class="mute">Try removing a filter or searching for something else.</p><button class="btn btn-dark" data-clear style="margin-top:20px">Clear filters</button></div>`}
  </div>
</div>`;
}

/* ——— PRODUCT ——— */
function pdpState(st,p){
  if(!st.pdp || st.pdp.id!==p.id){
    st.pdp = {id:p.id, img:0, qty:1, color:p.colors?p.colors[0]:null, size:null, psize:'12x16', frame:p.port?'oak':'black', format:p.digital?'digital':'paper', wall:'#E9E3D8', text:'', lic:'personal'};
  }
  return st.pdp;
}
function unitPrice(p,s){
  if(p.cat!=='prints') return p.price + (p.digital && s.lic==='commercial' ? 36 : 0);
  if(s.format==='digital') return 24 + (s.lic==='commercial'?36:0);
  const ps = PRINT_SIZES.find(x=>x.k===s.psize);
  return p.price + ps.add + (s.format==='canvas' ? FORMATS.canvas.add : (FRAMES[s.frame].add));
}
function galleryFaces(p,s){
  if(p.cat==='apparel') return [
    tee(p,s.color,{text:s.text}),
    tee(p,s.color,{text:s.text,scale:1.9,bg:'#E3DDD2'}),
    `<img src="${IMG[p.alt]}" alt="">`,
    ...p.colors.filter(c=>c!==s.color).slice(0,2).map(c=>tee(p,c,{text:s.text}))
  ];
  if(p.cat==='prints'){
    const fmt = s.format==='digital'?'paper':s.format;
    return [
      framed(p,{frame:s.frame,format:fmt,wall:s.wall,width:p.port?'46%':({'8x10':'46%','12x16':'58%','18x24':'70%','24x36':'84%'})[s.psize]}),
      `<img src="${IMG[p.img]}" alt="">`,
      framed(p,{frame:s.frame,format:fmt,wall:'#2E2C29',width:p.port?'40%':'60%'}),
      `<div style="position:absolute;inset:0;overflow:hidden"><img src="${IMG[p.img]}" alt="" style="width:100%;height:100%;object-fit:cover;transform:scale(2.4);transform-origin:40% 45%"></div>`
    ];
  }
  if(p.digital) return [media(p), ...p.imgs.map(k=>`<img src="${IMG[k]}" alt="">`)];
  return [media(p), `<img src="${IMG[p.img]}" alt="">`, `<img src="${IMG.aCamera}" alt="">`];
}
function opts(p,s){
  let h='';
  if(p.cat==='apparel'){
    h+=`<div class="opt"><div class="opt-h"><span>Colour — <b>${COLORS[s.color].n}</b></span></div><div class="cswatch">${p.colors.map(c=>`<span class="sw ${c===s.color?'on':''}" data-pcolor="${c}" title="${COLORS[c].n}" style="background:${COLORS[c].h}"></span>`).join('')}</div></div>`;
    h+=`<div class="opt"><div class="opt-h"><span>Size ${s.size?`— <b>${s.size}</b>`:''}</span><button class="link" data-acc-open="size">Size guide</button></div><div class="sizes">${TEE_SIZES.map(z=>`<button class="sz ${s.size===z?'on':''} ${(p.soldOut||[]).includes(z)?'dis':''}" data-psize="${z}">${z}</button>`).join('')}</div><div class="mute" style="font-size:12.5px;margin-top:10px">Relaxed, boxy fit. Between sizes? Size down for a classic fit.</div></div>`;
    if(p.custom) h+=`<div class="opt"><div class="opt-h"><span>Your text</span><span class="mute">${s.text.length}/40</span></div><input class="inp" maxlength="40" placeholder="Type your words — preview updates live" value="${esc(s.text)}" data-ptext></div>`;
  } else if(p.cat==='prints'){
    h+=`<div class="opt"><div class="opt-h"><span>Format</span></div><div class="sizes">${Object.entries(FORMATS).map(([k,f])=>`<button class="sz ${s.format===k?'on':''}" data-pformat="${k}" style="flex:1">${f.n}<small>${k==='digital'?'from $24':k==='canvas'?'+$60':'Giclée'}</small></button>`).join('')}</div><div class="mute" style="font-size:12.5px;margin-top:10px">${FORMATS[s.format].s}</div></div>`;
    if(s.format!=='digital'){
      h+=`<div class="opt"><div class="opt-h"><span>Print size — <b>${PRINT_SIZES.find(x=>x.k===s.psize).n}</b></span></div><div class="sizes">${PRINT_SIZES.map(z=>`<button class="sz ${s.psize===z.k?'on':''}" data-ppsize="${z.k}">${z.n}<small>${money(p.price+z.add)}</small></button>`).join('')}</div></div>`;
      if(s.format==='paper') h+=`<div class="opt"><div class="opt-h"><span>Framing — <b>${FRAMES[s.frame].n}</b></span></div><div class="sizes">${Object.entries(FRAMES).map(([k,f])=>`<button class="sz ${s.frame===k?'on':''}" data-pframe="${k}" style="flex-direction:row;gap:8px"><span style="width:14px;height:14px;border-radius:2px;background:${f.h};box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)"></span>${f.n}${f.add?` <small>+$${f.add}</small>`:''}</button>`).join('')}</div></div>`;
    }
  }
  if(s.format==='digital' || p.digital){
    h+=`<div class="opt"><div class="opt-h"><span>Licence</span></div><div class="radio-c"><label><input type="radio" name="lic" data-plic="personal" ${s.lic==='personal'?'checked':''}><span><b>Personal</b><br><span class="mute" style="font-size:12.5px">Home printing, wallpapers, moodboards</span></span><span class="r">Included</span></label><label><input type="radio" name="lic" data-plic="commercial" ${s.lic==='commercial'?'checked':''}><span><b>Commercial</b><br><span class="mute" style="font-size:12.5px">Client work, editorial, up to 10k prints</span></span><span class="r">+$36</span></label></div></div>`;
  }
  return h;
}
function details(p){
  if(p.cat==='apparel') return [
    ['Details & materials',`<dl class="spec"><dt>Fabric</dt><dd>100% organic combed cotton, 240gsm heavyweight jersey</dd><dt>Fit</dt><dd>Relaxed boxy fit, dropped shoulder, ribbed collar</dd><dt>Print</dt><dd>Water-based screen print / DTG for photographic artwork</dd><dt>Made in</dt><dd>Portugal, in small runs of 150</dd><dt>Care</dt><dd>Wash cold inside-out, hang dry, iron on reverse</dd></dl>`],
    ['Size guide',`<table class="size-tbl"><tr><th>Size</th><th>Chest (in)</th><th>Length (in)</th><th>Sleeve (in)</th></tr>${[['XS',20,26.5,8],['S',21,27.5,8.25],['M',22.5,28.5,8.5],['L',24,29.5,8.75],['XL',25.5,30.5,9],['XXL',27,31.5,9.25]].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table><p class="mute" style="font-size:12.5px;margin-top:10px">Model is 5'9" wearing size M.</p>`,'size'],
    ['Shipping & returns','Ships in 1–2 business days (custom: 3–5). Free standard shipping over $120. 30-day free returns on unworn items — custom pieces are final sale.']
  ];
  if(p.cat==='prints') return [
    ['About this photograph',`<dl class="spec"><dt>Series</dt><dd>${p.series}</dd><dt>Location</dt><dd>${p.loc}</dd><dt>Year</dt><dd>${p.year}</dd><dt>Edition</dt><dd>Open edition (8×10, 12×16) · Limited to 50 (18×24 and above), signed &amp; numbered</dd></dl>`],
    ['Paper, inks & framing','Giclée printed on Hahnemühle Photo Rag 308gsm with archival pigment inks (100+ year rating). Frames are solid wood with UV-protective acrylic glazing, an acid-free 2" mat, and arrive ready to hang.'],
    ['Shipping & returns','Made to order and shipped in 3–5 business days in rigid, corner-protected packaging. Arrived damaged? We\'ll reprint it free. Digital downloads are delivered instantly by email.']
  ];
  return [['Details',p.desc],['Shipping & returns','Ships in 1–2 business days. Digital items are delivered instantly after checkout.']];
}
function product(st,id){
  const p = P(id); if(!p) return `<div class="wrap empty"><div class="serif">Product not found.</div><a class="btn btn-dark" href="#/shop">Back to shop</a></div>`;
  const s = pdpState(st,p);
  const faces = galleryFaces(p,s);
  const i = Math.min(s.img, faces.length-1);
  const wish = st.wish.includes(p.id);
  const related = PRODUCTS.filter(x=>x.id!==p.id && (x.cat===p.cat || (p.cat==='apparel' && x.cat==='prints' && x.img===(p.print&&p.print.img)))).slice(0,4);
  const pairs = p.cat==='apparel' ? PRODUCTS.filter(x=>x.cat==='prints').slice(0,4) : PRODUCTS.filter(x=>x.cat==='apparel').slice(0,4);
  const unit = unitPrice(p,s);
  return `
<div class="wrap" data-screen-label="Product ${esc(p.name)}">
  <div class="crumbs mono" style="padding-top:28px"><a href="#/">Home</a><span>/</span><a href="#/shop/${p.cat==='apparel'||p.cat==='merch'?'apparel':'prints'}">${p.cat==='apparel'||p.cat==='merch'?'Apparel':'Photography'}</a><span>/</span><span>${p.name}</span></div>
  <div class="pdp">
    <div class="pdp-gal">
      <div class="thumbs">${faces.map((f,k)=>`<div class="thumb ${k===i?'on':''}" data-pimg="${k}">${f}</div>`).join('')}</div>
      <div class="main-img" data-zoom>${p.label?`<span class="label ${p.label}">${LABEL[p.label]}</span>`:''}${faces[i]}
        ${p.cat==='prints'&&i===0?`<div class="wall-pick" title="Wall colour">${['#E9E3D8','#C9B89C','#8D9A8A','#3A3835'].map(w=>`<button style="background:${w}" data-pwall="${w}" aria-label="Wall colour"></button>`).join('')}</div>`:''}
      </div>
    </div>
    <div class="pdp-info">
      <span class="mono mute">${p.type}${p.series?' · '+p.series:''}</span>
      <h1>${p.name}</h1>
      <div class="pdp-price"><span id="pprice">${money(unit)}</span><span class="stars" style="font-size:12px">★★★★★</span><a class="mute" style="font-size:13px;text-decoration:underline" href="#reviews">128 reviews</a></div>
      <p style="margin-top:18px;color:var(--ink-2);max-width:520px">${p.desc}</p>
      ${opts(p,s)}
      <div class="buy">
        <div class="qty"><button data-pqty="-1" aria-label="Decrease">−</button><span>${s.qty}</span><button data-pqty="1" aria-label="Increase">+</button></div>
        <button class="btn btn-dark" data-addcart>Add to bag — ${money(unit*s.qty)}</button>
        <button class="heart-lg ${wish?'on':''}" data-wish="${p.id}" aria-label="Wishlist">${ICON.heart}</button>
      </div>
      <button class="btn btn-line btn-block" style="margin-top:10px" data-buynow>Buy it now</button>
      <div class="perks"><div><b>Free shipping</b>On orders over $120</div><div><b>${p.cat==='apparel'?'30-day returns':'Damage-free promise'}</b>${p.cat==='apparel'?'Free & easy':'Reprinted free'}</div><div><b>Secure checkout</b>SSL · Stripe · PayPal</div></div>
      <div class="acc">${details(p).map((d,k)=>`<div class="acc-i ${k===0?'open':''}" ${d[2]?`data-acc-id="${d[2]}"`:''}><button class="acc-q" data-acc>${d[0]}<span class="pm">+</span></button><div class="acc-a"><div><div>${d[1]}</div></div></div></div>`).join('')}</div>
    </div>
  </div>
</div>
<section class="sec wrap" style="padding-top:24px"><div class="sec-h"><div><span class="eyebrow mono">You may also like</span><h2 style="font-size:clamp(36px,4vw,60px)">Related pieces</h2></div></div><div class="grid">${related.map(x=>card(x,st)).join('')}</div></section>
<section class="sec wrap" style="padding-top:0"><div class="sec-h"><div><span class="eyebrow mono">Complete the look</span><h2 style="font-size:clamp(36px,4vw,60px)">${p.cat==='apparel'?'Pair it with a print':'Wear the photograph'}</h2></div></div><div class="grid">${pairs.map(x=>card(x,st)).join('')}</div></section>`;
}

/* ——— QUICK VIEW (modal) ——— */
function quick(st,id){
  const p=P(id); const s=pdpState(st,p); const unit=unitPrice(p,s);
  return `<div class="qv-grid"><div class="main-img" style="aspect-ratio:auto;min-height:520px">${galleryFaces(p,s)[0]}</div>
  <div class="qv-body"><span class="mono mute">${p.type}</span><h2>${p.name}</h2><div class="pdp-price">${money(unit)}</div><p style="margin-top:14px;color:var(--ink-2)">${p.desc}</p>${opts(p,s)}
  <div class="buy" style="grid-template-columns:auto 1fr"><div class="qty"><button data-pqty="-1">−</button><span>${s.qty}</span><button data-pqty="1">+</button></div><button class="btn btn-dark" data-addcart>Add to bag — ${money(unit*s.qty)}</button></div>
  <a class="link" style="display:inline-block;margin-top:20px" href="#/product/${p.id}">View full details →</a></div></div>`;
}

/* ——— CART LINES / CHECKOUT ——— */
function lineMeta(l){
  const p=P(l.id);
  if(p.cat==='apparel') return `${COLORS[l.color].n} · ${l.size}${l.text?` · “${esc(l.text)}”`:''}`;
  if(p.cat==='prints') return l.format==='digital' ? `Digital download · ${l.lic} licence` : `${PRINT_SIZES.find(x=>x.k===l.psize).n} · ${l.format==='canvas'?'Canvas':FRAMES[l.frame].n}`;
  if(p.digital) return `${l.lic} licence`;
  return p.type;
}
function totals(st){
  const sub = st.cart.reduce((a,l)=>a+l.price*l.qty,0);
  const disc = st.promo ? Math.round(sub*0.1*100)/100 : 0;
  const ship = sub===0||sub>=120 ? 0 : (st.ship==='express'?18:8);
  const shipX = st.ship==='express' && sub>=120 ? 12 : 0;
  const tax = Math.round((sub-disc)*0.08*100)/100;
  return {sub,disc,ship:ship+shipX,tax,total:sub-disc+ship+shipX+tax};
}
function summary(st, compact){
  const t=totals(st);
  return `${st.cart.map(l=>{const p=P(l.id);return `<div class="ci" style="grid-template-columns:64px 1fr auto"><div class="ci-m" style="position:relative">${mini(p,l)}<span class="badge" style="top:-6px;right:-6px;background:var(--ink-2)">${l.qty}</span></div><div><div class="nm">${p.name}</div><div class="meta">${lineMeta(l)}</div></div><b style="font-size:14px">${money(l.price*l.qty)}</b></div>`}).join('')}
  <form data-form="promo" style="display:flex;gap:8px;margin:20px 0"><input class="inp" placeholder="Discount code (try FRAME10)" value="${st.promo?'FRAME10':''}"><button class="btn btn-line" style="height:50px">Apply</button></form>
  <div style="display:grid;gap:10px"><div class="tot"><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.disc?`<div class="tot" style="color:var(--accent)"><span>Discount (FRAME10)</span><span>−${money(t.disc)}</span></div>`:''}<div class="tot"><span>Shipping</span><span>${t.ship?money(t.ship):'Free'}</span></div><div class="tot"><span>Estimated tax</span><span>${money(t.tax)}</span></div>
  <div class="tot big" style="border-top:1px solid var(--line-2);padding-top:14px;margin-top:4px"><span>Total</span><span>USD ${money(t.total)}</span></div></div>`;
}
function checkout(st){
  if(!st.cart.length) return `<div class="done-wrap"><h1>Your bag is empty.</h1><p class="mute" style="margin:16px 0 28px">Add a tee or a print to get started.</p><a class="btn btn-dark" href="#/shop">Continue shopping</a></div>`;
  const u = st.user||{};
  return `<div class="co" data-screen-label="Checkout"><div class="co-l">
    <a class="logo" href="#/" style="font-size:40px">Allan<i>.</i></a>
    <div class="steps"><span>Bag</span>›<span class="on">Information & Payment</span>›<span>Confirmation</span></div>
    <div class="mono mute" style="margin-bottom:10px">Express checkout</div>
    <div class="express"><button style="background:#000;color:#fff"> Pay</button><button style="background:#FFC439;color:#1b1a18">PayPal</button><button style="background:#5A31F4;color:#fff">Shop Pay</button></div>
    <div class="or">OR PAY WITH CARD</div>
    <form data-form="checkout">
      <h3>Contact</h3>
      <div class="fld"><input class="inp" type="email" required placeholder="Email address" value="${u.email||''}"></div>
      <label class="chk"><input type="checkbox" checked> Email me about new drops and limited editions</label>
      <h3>Shipping address</h3>
      <div class="row2"><div class="fld"><input class="inp" required placeholder="First name" value="${u.first||''}"></div><div class="fld"><input class="inp" required placeholder="Last name" value="${u.last||''}"></div></div>
      <div class="fld"><input class="inp" required placeholder="Address"></div>
      <div class="fld"><input class="inp" placeholder="Apartment, suite, etc. (optional)"></div>
      <div class="row3"><div class="fld"><input class="inp" required placeholder="City"></div><div class="fld"><select class="inp"><option>CA</option><option>NY</option><option>OR</option><option>WA</option><option>TX</option></select></div><div class="fld"><input class="inp" required placeholder="ZIP"></div></div>
      <h3>Shipping method</h3>
      <div class="radio-c"><label><input type="radio" name="ship" data-ship="standard" ${st.ship!=='express'?'checked':''}><span><b>Standard</b><br><span class="mute" style="font-size:12.5px">3–6 business days · tracked</span></span><span class="r">${totals(st).sub>=120?'Free':'$8'}</span></label>
      <label><input type="radio" name="ship" data-ship="express" ${st.ship==='express'?'checked':''}><span><b>Express</b><br><span class="mute" style="font-size:12.5px">1–2 business days · signature</span></span><span class="r">${totals(st).sub>=120?'$12':'$18'}</span></label></div>
      <h3>Payment</h3>
      <p class="mute" style="font-size:12.5px;margin:-6px 0 12px">All transactions are secure and encrypted.</p>
      <div class="radio-c"><label><input type="radio" name="pay" checked><b>Credit / debit card</b><span class="r mono" style="font-weight:400">VISA · MC · AMEX</span></label>
        <div class="card-box"><div class="fld"><input class="inp" placeholder="Card number  ·  4242 4242 4242 4242" inputmode="numeric"></div><div class="row2"><div class="fld"><input class="inp" placeholder="MM / YY"></div><div class="fld"><input class="inp" placeholder="CVC"></div></div><div class="fld" style="margin:0"><input class="inp" placeholder="Name on card"></div></div>
        <label><input type="radio" name="pay"><b>PayPal</b><span class="r mono" style="font-weight:400">Redirect</span></label>
        <label><input type="radio" name="pay"><b>Klarna — 4 interest-free payments</b><span class="r">${money(totals(st).total/4)}/mo</span></label></div>
      <button class="btn btn-dark btn-block" style="margin-top:24px;height:58px">Pay ${money(totals(st).total)}</button>
      <div class="secure">${ICON.lock} Secured by Stripe · 256-bit SSL encryption · Payment integration placeholder</div>
    </form>
  </div><aside class="co-r"><div class="co-r-in"><div class="mono mute" style="margin-bottom:6px">Order summary</div>${summary(st)}</div></aside></div>`;
}
function confirm(st){
  const o = st.orders[0]; if(!o) return checkout(st);
  return `<div class="done-wrap" data-screen-label="Order Confirmed"><div class="check-c">✓</div><span class="mono mute">Order ${o.no}</span><h1 style="margin:14px 0">Thank you${st.user?', '+st.user.first:''}.</h1>
  <p class="mute" style="max-width:480px;margin:0 auto">Your order is confirmed. A receipt is on its way to your inbox, and you'll get tracking as soon as it ships.</p>
  <div class="timeline"><div class="on"><b>Confirmed</b><br><span class="mute">Today</span></div><div><b>Printing</b><br><span class="mute">1–3 days</span></div><div><b>Shipped</b><br><span class="mute">Tracking via email</span></div><div><b>Delivered</b><br><span class="mute">Est. ${o.eta}</span></div></div>
  <div style="text-align:left;background:var(--paper-2);padding:24px;border-radius:4px">${o.lines.map(l=>{const p=P(l.id);return `<div class="tot" style="padding:6px 0"><span>${l.qty} × ${p.name} <span class="mute">— ${lineMeta(l)}</span></span><b>${money(l.price*l.qty)}</b></div>`}).join('')}<div class="tot big" style="border-top:1px solid var(--line-2);margin-top:10px;padding-top:12px"><span>Total paid</span><span>${money(o.total)}</span></div></div>
  <div style="display:flex;gap:10px;justify-content:center;margin-top:32px;flex-wrap:wrap"><a class="btn btn-dark" href="#/shop">Keep shopping</a><a class="btn btn-line" href="#/account">View order in account</a></div></div>`;
}

/* ——— ACCOUNT ——— */
function account(st){
  if(!st.user) return `<div class="auth" data-screen-label="Sign in"><div class="auth-img"><img src="${IMG.mWhite}" alt=""><div style="position:absolute;left:32px;bottom:32px;color:#fff"><div class="serif" style="font-size:48px;line-height:1">Members get<br><i>first look.</i></div><p style="opacity:.8;margin-top:12px;max-width:320px">Early access to limited editions, order tracking and saved wishlists.</p></div></div>
  <div class="auth-f"><div><h1>${st.authMode==='up'?'Join Allan':'Welcome back'}</h1><p class="mute">${st.authMode==='up'?'Create an account in seconds.':'Sign in to view orders and your wishlist.'}</p>
  <div class="seg"><button class="${st.authMode!=='up'?'on':''}" data-auth="in">Sign in</button><button class="${st.authMode==='up'?'on':''}" data-auth="up">Create account</button></div>
  <form data-form="auth">${st.authMode==='up'?`<div class="row2"><div class="fld"><label>First name</label><input class="inp" name="first" required placeholder="Jordan"></div><div class="fld"><label>Last name</label><input class="inp" name="last" placeholder="Lee"></div></div>`:''}
  <div class="fld"><label>Email</label><input class="inp" type="email" name="email" required placeholder="you@email.com"></div><div class="fld"><label>Password</label><input class="inp" type="password" required placeholder="••••••••"></div>
  <button class="btn btn-dark btn-block" style="margin-top:8px">${st.authMode==='up'?'Create account':'Sign in'}</button></form>
  <div class="or">OR</div><button class="btn btn-line btn-block" data-demo-login>Continue as demo customer</button></div></div></div>`;
  const tab = st.acctTab||'orders';
  const body = tab==='orders' ? (st.orders.length? st.orders.map(o=>`<div class="order"><div><b>Order ${o.no}</b><div class="mute" style="font-size:13px">${o.date} · ${o.lines.reduce((a,l)=>a+l.qty,0)} items</div><div style="display:flex;gap:6px;margin-top:12px">${o.lines.slice(0,4).map(l=>`<div style="width:52px;height:64px;position:relative;border-radius:2px;overflow:hidden">${mini(P(l.id),l)}</div>`).join('')}</div></div><div style="text-align:right"><span class="st">${o.status}</span><div style="font-weight:700;margin-top:6px">${money(o.total)}</div><button class="link" style="margin-top:14px" onclick="return false">Track order</button></div></div>`).join('') : `<div class="empty" style="padding:40px 0"><div class="serif">No orders yet.</div><a class="btn btn-dark" href="#/shop" style="margin-top:16px">Start shopping</a></div>`)
    : tab==='wish' ? `<div class="grid g3">${st.wish.map(id=>card(P(id),st)).join('')||'<p class="mute">Your wishlist is empty.</p>'}</div>`
    : tab==='addr' ? `<div class="order"><div><b>Home</b> <span class="chip" style="height:22px">Default</span><div class="mute" style="margin-top:8px">${st.user.first} ${st.user.last||''}<br>1408 Harbor Lane, Apt 3<br>San Francisco, CA 94110</div></div><button class="link">Edit</button></div><button class="btn btn-line">+ Add address</button>`
    : `<form data-form="profile" style="max-width:520px"><div class="row2"><div class="fld"><label>First name</label><input class="inp" value="${st.user.first}"></div><div class="fld"><label>Last name</label><input class="inp" value="${st.user.last||''}"></div></div><div class="fld"><label>Email</label><input class="inp" value="${st.user.email}"></div><label class="chk"><input type="checkbox" checked> Drop alerts & newsletter</label><button class="btn btn-dark" style="margin-top:16px">Save changes</button></form>`;
  return `<div class="wrap" data-screen-label="Account"><div class="page-h"><span class="mono mute">My account</span><h1 style="margin-top:10px">Hello, <i>${st.user.first}.</i></h1></div>
  <div class="acct"><nav class="acct-nav">${[['orders','Orders'],['wish','Wishlist'],['addr','Addresses'],['profile','Profile']].map(([k,n])=>`<button class="${tab===k?'on':''}" data-acct="${k}">${n}</button>`).join('')}<button data-logout style="color:var(--mute)">Sign out</button></nav>
  <div>${tab==='orders'?`<div class="stat-row"><div><div class="serif">${st.orders.length}</div><span class="mute">Orders</span></div><div><div class="serif">${st.wish.length}</div><span class="mute">Saved items</span></div><div><div class="serif">${120+st.orders.length*45}</div><span class="mute">Studio points</span></div></div>`:''}${body}</div></div></div>`;
}

/* ——— WISHLIST ——— */
function wishlist(st){
  return `<div class="wrap" data-screen-label="Wishlist"><div class="page-h"><span class="mono mute">${st.wish.length} saved</span><h1 style="margin-top:10px">Wishlist</h1></div>
  <div style="padding:40px 0 96px">${st.wish.length?`<div class="grid">${st.wish.map(id=>card(P(id),st)).join('')}</div>`:`<div class="empty"><div class="serif">Nothing saved yet.</div><p class="mute">Tap the heart on any product to keep it here.</p><a class="btn btn-dark" href="#/shop" style="margin-top:20px">Browse the shop</a></div>`}</div></div>`;
}

/* ——— ABOUT ——— */
function about(st){
  return `<div class="wrap" data-screen-label="About">
  <div class="ab-hero"><div><span class="mono mute">The studio</span><h1 style="margin-top:20px">Made by<br><i>looking</i><br>closely.</h1></div>
  <div><p style="font-size:19px;line-height:1.5;color:var(--ink-2);max-width:520px">Allan is a one-photographer studio turned small brand. Every collection starts on foot — a roll of film, a city at 2am, a ridge before sunrise. The best frames become fine-art prints. The ones that feel like a mood become shirts.</p></div></div>
  <div style="aspect-ratio:21/9;overflow:hidden;border-radius:3px" class="rv"><img src="${IMG.mBW}" alt="" style="width:100%;height:100%;object-fit:cover"></div>
  <div class="ab-row"><div style="grid-column:1/6" class="rv"><span class="mono mute">01 — Origin</span><h2 style="font-size:clamp(40px,4.5vw,68px);margin:16px 0 20px">One foggy roll, <i>2019.</i></h2><p style="color:var(--ink-2)">Allan printed a single image from a misty morning onto twenty shirts for friends. They sold out in a day. The next run was fifty. Seven years later the approach hasn't changed: shoot first, design second, print in small numbers.</p></div>
    <div style="grid-column:7/13;aspect-ratio:4/3" class="rv"><img src="${IMG.misty}" alt=""></div></div>
  <div class="ab-row"><div style="grid-column:1/5;aspect-ratio:3/4" class="rv"><img src="${IMG.aPortrait}" alt="Allan with his camera"></div>
    <div style="grid-column:6/12" class="rv"><span class="mono mute">02 — Process</span><h2 style="font-size:clamp(40px,4.5vw,68px);margin:16px 0 20px">Gallery standards, <i>streetwear soul.</i></h2><p style="color:var(--ink-2)">Prints are made on museum-grade cotton rag. Tees are cut from 240gsm organic cotton in Portugal. Nothing sits in a warehouse for years — most pieces are made after you order them, which means less waste and better quality control.</p>
    <div class="sig serif it" style="font-size:40px;margin-top:28px">Allan</div></div></div>
  <div class="ab-num rv" style="margin:40px 0">${[['42','Countries shipped'],['18k','Prints on walls'],['150','Max run per tee'],['0','Warehouses']].map(([n,l])=>`<div><div class="serif">${n}</div><span class="mute">${l}</span></div>`).join('')}</div>
  <div style="text-align:center;padding:40px 0 96px"><h2 style="font-size:clamp(40px,5vw,80px)">See it for <i>yourself.</i></h2><div style="display:flex;gap:10px;justify-content:center;margin-top:28px;flex-wrap:wrap"><a class="btn btn-dark" href="#/shop/apparel">Shop Merchandise</a><a class="btn btn-line" href="#/shop/prints">Explore Photography</a></div></div>
  </div>`;
}

Object.assign(V,{shop,product,quick,checkout,confirm,account,wishlist,about,summary,totals,lineMeta,unitPrice,pdpState,filtered});
})();
