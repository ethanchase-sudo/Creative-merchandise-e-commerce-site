/* ALLAN — app shell, state, router, events */
(function(){
const {IMG,PRODUCTS,COLORS} = window.ALLAN;
const {money,ICON,card,mini} = window.R;
const V = window.VIEWS;
const P = id => PRODUCTS.find(p=>p.id===id);
const $ = (s,r=document)=>r.querySelector(s);

const saved = JSON.parse(localStorage.getItem('allan-state')||'{}');
const st = Object.assign({cart:[],wish:['quiet-ridge','night-signal-tee'],orders:[],user:null,ship:'standard',promo:false,homeTab:'all',authMode:'in',acctTab:'orders'}, saved);
st.f = {cats:[],colors:[],labels:[],max:100,q:'',sort:'feat'};
function persist(){ localStorage.setItem('allan-state', JSON.stringify({cart:st.cart,wish:st.wish,orders:st.orders,user:st.user,ship:st.ship,promo:st.promo})); }

/* ——— chrome ——— */
function header(route){
  const on = r => route.startsWith(r)?'on':'';
  return `<div class="announce mono">Free shipping on orders over $120 <span>· Drop 04 “Fog Studies” is live</span></div>
  <header class="hdr"><div class="wrap hdr-in">
    <nav class="nav"><a class="${on('/shop/apparel')}" href="#/shop/apparel">Apparel</a><a class="${on('/shop/prints')}" href="#/shop/prints">Photography</a><a class="${on('/shop/new')}" href="#/shop/new">New</a><a class="${on('/about')}" href="#/about">Story</a></nav>
    <button class="ic burger" data-mnav aria-label="Menu">${ICON.menu}</button>
    <a class="logo" href="#/">Allan<i>.</i><small>STUDIO</small></a>
    <div class="tools">
      <button class="ic" data-search aria-label="Search">${ICON.search}</button>
      <a class="ic" href="#/account" aria-label="Account">${ICON.user}</a>
      <a class="ic" href="#/wishlist" aria-label="Wishlist">${ICON.heart}<span class="badge" id="wb">${st.wish.length||''}</span></a>
      <button class="ic" data-cart aria-label="Bag">${ICON.bag}<span class="badge" id="cb">${st.cart.reduce((a,l)=>a+l.qty,0)||''}</span></button>
    </div></div></header>`;
}
function footer(){
  return `<section class="news"><div class="wrap news-in"><div><span class="mono mute">The Contact Sheet — monthly</span><h2 style="margin-top:16px">First to see<br><i>every drop.</i></h2></div>
  <div><p style="color:var(--ink-2);margin-bottom:24px">New prints, limited tees and field notes from the road. One email a month, 10% off your first order.</p><form class="news-form" data-form="news"><input type="email" required placeholder="Your email address"><button>Subscribe <span>→</span></button></form></div></div></section>
  <footer class="ftr"><div class="wrap">
    <div class="ftr-top">
      <div><a class="logo" href="#/" style="color:var(--paper)">Allan<i>.</i></a><p style="opacity:.65;max-width:340px;margin-top:16px;font-size:14px">Independent apparel and fine-art photography. Shot on real streets, printed in small runs, made to last.</p>
        <form class="ftr-news" data-form="news"><input type="email" required placeholder="Email for drop alerts"><button style="color:var(--paper);font-weight:700">→</button></form>
        <div class="soc"><a href="#" onclick="return false" aria-label="Instagram">${ICON.ig}</a><a href="#" onclick="return false" aria-label="TikTok">${ICON.tt}</a><a href="#" onclick="return false" aria-label="Pinterest">${ICON.pin}</a><a href="#" onclick="return false" aria-label="YouTube">${ICON.yt}</a></div></div>
      <div><h4>Shop</h4><ul><li><a href="#/shop/apparel">Graphic Tees</a></li><li><a href="#/product/custom-tee">Custom Tees</a></li><li><a href="#/shop/prints">Photo Prints</a></li><li><a href="#/shop/digital">Digital Downloads</a></li><li><a href="#/shop/new">New Arrivals</a></li></ul></div>
      <div><h4>Support</h4><ul><li><a href="#/" data-goto="faq">FAQ</a></li><li><a href="#/" data-goto="contact">Contact us</a></li><li><a href="#/account">Track an order</a></li><li><a href="#/product/fog-study-tee">Size guide</a></li></ul></div>
      <div><h4>Policies</h4><ul><li><a href="#/" data-goto="faq">Shipping</a></li><li><a href="#/" data-goto="faq">Returns &amp; exchanges</a></li><li><a href="#" onclick="return false">Privacy Policy</a></li><li><a href="#" onclick="return false">Terms &amp; Conditions</a></li></ul></div>
      <div><h4>Studio</h4><ul><li><a href="#/about">Our story</a></li><li><a href="#/" data-goto="contact">Licensing</a></li><li><a href="#/" data-goto="contact">Wholesale</a></li><li><a href="#/account">Account</a></li></ul></div>
    </div>
    <div class="ftr-big" aria-hidden="true">Allan.</div>
    <div class="ftr-bot"><span>© 2026 Allan Studio. All rights reserved.</span><div class="pay"><span>VISA</span><span>MC</span><span>AMEX</span><span>PAYPAL</span><span>APPLE PAY</span><span>KLARNA</span></div></div>
  </div></footer>`;
}
function overlays(){
  return `<div class="scrim" id="scrim"></div>
  <aside class="drawer" id="cart" aria-label="Shopping bag"></aside>
  <div class="modal" id="modal"><div class="modal-c"><button class="modal-x" data-close>✕</button><div id="modal-b"></div></div></div>
  <div class="search-ov" id="search"><div class="wrap"><div class="big-in">${ICON.search.replace('<svg','<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5"')}<input id="sq" placeholder="Search Allan…"><button class="ic" data-close>✕</button></div>
    <div style="display:flex;gap:8px;margin-top:20px;flex-wrap:wrap"><span class="mono mute" style="align-self:center;margin-right:8px">Popular</span>${['Fog','Tee','Neon','Canvas','Custom','Digital'].map(t=>`<button class="chip" data-sterm="${t}">${t}</button>`).join('')}</div>
    <div class="sr" id="sr"></div></div></div>
  <nav class="mnav" id="mnav"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px"><span class="logo">Allan<i>.</i></span><button class="ic" data-close>✕</button></div>
    <a class="big" href="#/shop/apparel">Apparel</a><a class="big" href="#/shop/prints">Photography</a><a class="big" href="#/shop/new"><i>New</i></a><a class="big" href="#/shop">Shop all</a><a class="big" href="#/about">Our story</a>
    <div style="margin-top:auto;display:grid;gap:10px"><a class="btn btn-line" href="#/account">Account</a><a class="btn btn-line" href="#/wishlist">Wishlist (${st.wish.length})</a></div></nav>
  <div class="toast" id="toast"><i></i><span></span></div>`;
}

/* ——— cart drawer ——— */
function renderCart(){
  const t = V.totals(st), left = Math.max(0,120-t.sub);
  $('#cart').innerHTML = `<div class="dr-h"><span class="serif">Your bag <span class="mute" style="font-size:20px">(${st.cart.reduce((a,l)=>a+l.qty,0)})</span></span><button class="ic" data-close>✕</button></div>
  ${st.cart.length?`<div class="ship-bar">${left?`You're <b>${money(left)}</b> away from free shipping`:`<b>You've unlocked free shipping.</b>`}<div class="tr"><i style="width:${Math.min(100,t.sub/120*100)}%"></i></div></div>`:''}
  <div class="dr-b">${st.cart.length? st.cart.map((l,i)=>{const p=P(l.id);return `<div class="ci"><a class="ci-m" href="#/product/${p.id}">${mini(p,l)}</a><div><div class="nm">${p.name}</div><div class="meta">${V.lineMeta(l)}</div><div class="qty"><button data-cq="${i}:-1">−</button><span>${l.qty}</span><button data-cq="${i}:1">+</button></div></div><div style="text-align:right;display:flex;flex-direction:column;justify-content:space-between"><b>${money(l.price*l.qty)}</b><button class="rm" data-crm="${i}">Remove</button></div></div>`}).join('')
   : `<div class="empty" style="padding:60px 0"><div class="serif" style="font-size:40px">Your bag is empty.</div><p class="mute">Start with a bestseller.</p></div><div class="grid" style="grid-template-columns:1fr 1fr">${['fog-study-tee','quiet-ridge'].map(id=>card(P(id),st)).join('')}</div>`}</div>
  ${st.cart.length?`<div class="dr-f"><div class="tot"><span>Subtotal</span><b>${money(t.sub)}</b></div><div class="mute" style="font-size:12.5px">Taxes and shipping calculated at checkout.</div><a class="btn btn-dark btn-block" href="#/checkout" data-close-all>Secure checkout · ${money(t.sub)}</a><button class="btn btn-line btn-block" data-close>Continue shopping</button></div>`:''}`;
}
function badges(){ const c=st.cart.reduce((a,l)=>a+l.qty,0); $('#cb').textContent=c||''; $('#wb').textContent=st.wish.length||''; }

/* ——— overlays ——— */
function openPanel(id){ const q=quickId; closeAll(); if(id==='modal') quickId=q; $('#'+id).classList.add('open'); if(id!=='search'&&id!=='mnav') $('#scrim').classList.add('open'); document.body.style.overflow='hidden'; }
function closeAll(){ quickId=null; ['cart','modal','search','mnav','scrim','filters'].forEach(i=>{const e=$('#'+i); e&&e.classList.remove('open')}); document.body.style.overflow=''; }
let toastT; function toast(msg){ const t=$('#toast'); t.querySelector('span').textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),2400); }

/* ——— router ——— */
let quickId=null;
function route(){ return (location.hash||'#/').slice(1) || '/'; }
function render(keepScroll){
  const r = route(), parts = r.split('/').filter(Boolean);
  let main;
  if(!parts.length) main = V.home(st);
  else if(parts[0]==='shop') main = V.shop(st, parts[1]);
  else if(parts[0]==='product') main = V.product(st, parts[1]);
  else if(parts[0]==='checkout') main = V.checkout(st);
  else if(parts[0]==='confirmed') main = V.confirm(st);
  else if(parts[0]==='account') main = V.account(st);
  else if(parts[0]==='wishlist') main = V.wishlist(st);
  else if(parts[0]==='about') main = V.about(st);
  else main = V.home(st);
  const bare = parts[0]==='checkout';
  const y = window.scrollY;
  $('#app').innerHTML = (bare?'':header(r)) + `<main>${main}</main>` + (bare||parts[0]==='confirmed'?'':footer());
  if(!$('#scrim')) document.body.insertAdjacentHTML('beforeend', overlays());
  renderCart(); reveal();
  document.title = ({'':'Allan — Wear Your Style. Frame Your Perspective.',shop:'Shop — Allan',product:(P(parts[1])||{}).name+' — Allan',checkout:'Checkout — Allan',account:'Account — Allan',wishlist:'Wishlist — Allan',about:'Our Story — Allan'})[parts[0]||''] || 'Allan';
  window.scrollTo(0, keepScroll?y:0);
}
function rerender(){ render(true); }
function reveal(){
  const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
function refreshQuick(){ if(quickId) $('#modal-b').innerHTML = V.quick(st,quickId); }
function refreshPdp(){ quickId && $('#modal').classList.contains('open') ? refreshQuick() : rerender(); }

/* ——— cart ops ——— */
function addFromPdp(){
  const p = P(st.pdp.id), s = st.pdp;
  if(p.cat==='apparel' && !s.size){ toast('Please choose a size first'); document.querySelectorAll('.sizes').forEach(e=>e.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300})); return false; }
  const line = {id:p.id, qty:s.qty, price:V.unitPrice(p,s)};
  if(p.cat==='apparel') Object.assign(line,{color:s.color,size:s.size,text:p.custom?(s.text||'Your words here'):''});
  if(p.cat==='prints') Object.assign(line,{psize:s.psize,frame:s.frame,format:s.format,lic:s.lic});
  if(p.digital) line.lic=s.lic;
  const key = JSON.stringify({...line,qty:0});
  const ex = st.cart.find(l=>JSON.stringify({...l,qty:0})===key);
  ex ? ex.qty+=line.qty : st.cart.push(line);
  persist(); badges(); renderCart(); return true;
}

/* ——— events ——— */
document.addEventListener('click', e=>{
  const t = e.target.closest('button,a,.sw,.thumb,[data-zoom]'); if(!t) return;
  const d = t.dataset;
  if(d.close!==undefined || d.closeAll!==undefined){ closeAll(); if(d.closeAll===undefined) return; }
  if(e.target===$('#scrim')) closeAll();
  if(d.cart!==undefined){ renderCart(); openPanel('cart'); return; }
  if(d.search!==undefined){ openPanel('search'); setTimeout(()=>$('#sq').focus(),300); doSearch(''); return; }
  if(d.mnav!==undefined){ openPanel('mnav'); return; }
  if(d.sterm){ $('#sq').value=d.sterm; doSearch(d.sterm); return; }
  if(d.wish){ e.preventDefault(); const i=st.wish.indexOf(d.wish); i>-1?st.wish.splice(i,1):st.wish.push(d.wish); persist(); badges();
    document.querySelectorAll(`[data-wish="${d.wish}"]`).forEach(b=>b.classList.toggle('on',i<0)); toast(i<0?'Saved to wishlist':'Removed from wishlist'); if(route().startsWith('/wishlist')) rerender(); return; }
  if(d.quick || d.quickadd){ e.preventDefault(); const p=P(d.quick||d.quickadd);
    if(d.quickadd && !(p.cat==='apparel'||p.cat==='prints')){ V.pdpState(st,p); st.pdp.qty=1; addFromPdp(); toast(p.name+' added to bag'); return; }
    st.pdp=null; quickId=p.id; V.pdpState(st,p); refreshQuick(); openPanel('modal'); return; }
  if(d.swatch){ e.preventDefault(); const c=t.closest('.card'), p=P(c.dataset.id); c.querySelector('.face.main').innerHTML=window.R.tee(p,d.swatch); c.querySelectorAll('.sw').forEach(s=>s.classList.toggle('on',s===t)); return; }
  if(d.hometab){ st.homeTab=d.hometab; rerender(); return; }
  if(d.rail){ const r=$('#rail-'+d.rail); r.scrollBy({left:r.clientWidth*0.75*(+d.dir),behavior:'smooth'}); return; }
  if(d.acc!==undefined){ t.parentElement.classList.toggle('open'); return; }
  if(d.accOpen){ const i=$(`[data-acc-id="${d.accOpen}"]`); if(i){i.classList.add('open'); window.scrollTo({top:i.getBoundingClientRect().top+scrollY-120,behavior:'smooth'})} return; }
  if(d.goto){ e.preventDefault(); const go=()=>{const el=document.getElementById(d.goto); el&&window.scrollTo({top:el.getBoundingClientRect().top+scrollY-90,behavior:'smooth'})}; if(route()!=='/'){location.hash='#/'; setTimeout(go,80)} else go(); return; }
  /* pdp */
  if(st.pdp){
    if(d.pimg){ st.pdp.img=+d.pimg; rerender(); return; }
    if(d.zoom!==undefined && !quickId){ t.classList.toggle('zoom'); return; }
    if(d.pcolor){ st.pdp.color=d.pcolor; st.pdp.img=Math.min(st.pdp.img,1); refreshPdp(); return; }
    if(d.psize){ st.pdp.size=d.psize; refreshPdp(); return; }
    if(d.ppsize){ st.pdp.psize=d.ppsize; st.pdp.img=0; refreshPdp(); return; }
    if(d.pframe){ st.pdp.frame=d.pframe; st.pdp.img=0; refreshPdp(); return; }
    if(d.pformat){ st.pdp.format=d.pformat; refreshPdp(); return; }
    if(d.pwall){ st.pdp.wall=d.pwall; refreshPdp(); return; }
    if(d.pqty){ st.pdp.qty=Math.max(1,st.pdp.qty+(+d.pqty)); refreshPdp(); return; }
    if(d.addcart!==undefined){ if(addFromPdp()){ quickId=null; renderCart(); openPanel('cart'); } return; }
    if(d.buynow!==undefined){ if(addFromPdp()){ location.hash='#/checkout'; } return; }
  }
  /* cart */
  if(d.cq){ const [i,n]=d.cq.split(':').map(Number); st.cart[i].qty+=n; if(st.cart[i].qty<1) st.cart.splice(i,1); persist(); badges(); renderCart(); if(route()==='/checkout') rerender(); return; }
  if(d.crm){ st.cart.splice(+d.crm,1); persist(); badges(); renderCart(); return; }
  /* shop filters */
  if(d.fcolor){ tog(st.f.colors,d.fcolor); rerender(); return; }
  if(d.clear!==undefined){ st.f={cats:[],colors:[],labels:[],max:100,q:'',sort:'feat'}; rerender(); return; }
  if(d.unchip){ const [g,v]=d.unchip.split(':'); tog(st.f[g],v); rerender(); return; }
  if(d.openFilters!==undefined){ $('#filters').classList.add('open'); return; }
  if(d.closeFilters!==undefined){ $('#filters').classList.remove('open'); return; }
  /* account */
  if(d.auth){ st.authMode=d.auth; rerender(); return; }
  if(d.demoLogin!==undefined){ st.user={first:'Jordan',last:'Lee',email:'jordan@allan.studio'}; persist(); rerender(); toast('Signed in as Jordan'); return; }
  if(d.acct){ st.acctTab=d.acct; rerender(); return; }
  if(d.logout!==undefined){ st.user=null; persist(); rerender(); return; }
  if(d.ship){ st.ship=d.ship; persist(); rerender(); return; }
});
$('body').addEventListener('click',e=>{ if(e.target.id==='scrim') closeAll(); });
function tog(arr,v){ const i=arr.indexOf(v); i>-1?arr.splice(i,1):arr.push(v); }

document.addEventListener('change', e=>{
  const d=e.target.dataset;
  if(d.filter){ tog(st.f[d.filter], e.target.value); rerender(); }
  if(d.fsort){ st.f.sort=e.target.value; rerender(); }
  if(d.fmax){ st.f.max=+e.target.value; rerender(); }
  if(d.plic){ st.pdp.lic=d.plic; refreshPdp(); }
  if(d.ship){ st.ship=d.ship; persist(); rerender(); }
});
let qT;
document.addEventListener('input', e=>{
  const d=e.target.dataset;
  if(d.fmax){ $('#maxv').textContent=money(+e.target.value); }
  if(d.fq!==undefined){ st.f.q=e.target.value; clearTimeout(qT); qT=setTimeout(()=>{ rerender(); const i=$('[data-fq]'); i.focus(); i.setSelectionRange(i.value.length,i.value.length); },250); }
  if(d.ptext!==undefined){ st.pdp.text=e.target.value; const p=P(st.pdp.id);
    document.querySelectorAll('.tee-print.custom').forEach(x=>x.textContent=e.target.value||p.print.t);
    const c=e.target.closest('.opt').querySelector('.mute'); c.textContent=e.target.value.length+'/40'; }
  if(e.target.id==='sq') doSearch(e.target.value);
});
function doSearch(q){
  const ql=q.toLowerCase().trim();
  const res = PRODUCTS.filter(p=>!ql || (p.name+' '+p.type+' '+(p.series||'')+' '+(p.loc||'')+' '+p.cat).toLowerCase().includes(ql)).slice(0,10);
  $('#sr').innerHTML = res.length? res.map(p=>`<a href="#/product/${p.id}" data-close-all style="display:block"><div class="card-media">${window.R.media(p)}</div><div style="margin-top:10px;font-weight:600;font-size:14px">${p.name}</div><div class="mute" style="font-size:13px">${window.R.priceFrom(p)}</div></a>`).join('') : `<p class="mute">No results for “${q}”.</p>`;
}
document.addEventListener('submit', e=>{
  e.preventDefault(); const f=e.target.dataset.form;
  if(f==='news'){ e.target.reset(); toast('Welcome in — check your inbox for 10% off'); }
  if(f==='contact'){ e.target.reset(); toast('Message sent — we\'ll reply within a day'); }
  if(f==='profile'){ toast('Profile saved'); }
  if(f==='promo'){ const v=e.target.querySelector('input').value.trim().toUpperCase(); if(v==='FRAME10'){st.promo=true; persist(); rerender(); toast('FRAME10 applied — 10% off');} else toast('That code isn\'t valid'); }
  if(f==='auth'){ const fd=new FormData(e.target); const em=fd.get('email'); st.user={first:fd.get('first')||em.split('@')[0].replace(/^\w/,c=>c.toUpperCase()),last:fd.get('last')||'',email:em}; persist(); rerender(); toast('Signed in'); }
  if(f==='checkout'){ const t=V.totals(st); const eta=new Date(Date.now()+6*864e5).toLocaleDateString('en-US',{month:'short',day:'numeric'});
    st.orders.unshift({no:'#AL-'+(10400+st.orders.length*7+Math.floor(Math.random()*6)),date:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),lines:st.cart.slice(),total:t.total,status:'Confirmed',eta});
    st.cart=[]; st.promo=false; persist(); location.hash='#/confirmed'; }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeAll(); });
window.addEventListener('hashchange',()=>{ closeAll(); quickId=null; if(!route().startsWith('/product')) st.pdp=null; render(); });
render();
})();
