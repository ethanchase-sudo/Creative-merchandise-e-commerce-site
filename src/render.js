/* ALLAN — render helpers (mockups, cards, icons) */
(function(){
const {IMG,COLORS,FRAMES,PRODUCTS} = window.ALLAN;
const money = n => '$' + (Math.round(n*100)/100).toFixed(n%1?2:0);
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const ICON = {
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/></svg>',
  bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6"/></svg>',
  tt:'<svg viewBox="0 0 24 24"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.4 2.6 2.2 4.4 5 4.6"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="m10.5 20 2-8.5"/><path d="M10 13.5c-1-2.8.6-5.5 3-5.5 3.2 0 3.6 4.6 1.1 6.2-1 .6-2.3.3-2.6-.7"/></svg>',
  yt:'<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="3.5"/><path d="m10.5 9.5 4 2.5-4 2.5z"/></svg>',
  lock:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>'
};

/* ——— T-shirt mockup: colour fill masked by the garment PNG + multiplied shading ——— */
function tee(p, colorKey, opt={}){
  const c = COLORS[colorKey] || COLORS.bone;
  const mask = p.ls ? IMG.lsMask : IMG.teeMask;
  const pr = p.print || {kind:'logo'};
  let inner = '';
  if(pr.kind==='photo') inner = `<div class="tee-print"><img src="${IMG[pr.img]}" alt=""><div class="cap">${pr.cap}</div></div>`;
  else if(pr.kind==='type') inner = `<div class="tee-print type">${pr.t}<span class="s">${pr.s}</span></div>`;
  else if(pr.kind==='grid') inner = `<div class="tee-print grid6">${pr.imgs.map(k=>`<img src="${IMG[k]}" alt="">`).join('')}<div class="cap">${pr.cap}</div></div>`;
  else if(pr.kind==='custom') inner = `<div class="tee-print custom">${esc(opt.text||pr.t)}</div>`;
  else inner = `<div class="tee-print logo">Allan<span style="color:var(--accent)">.</span></div>`;
  return `<div class="tee-stage" style="background:${opt.bg||'var(--paper-2)'}"><div class="tee ${p.ls?'ls':''} ${c.d?'dark':''}" style="--c:${c.h};--m:url('${mask}');${opt.scale?`transform:scale(${opt.scale});`:''}">
    <div class="tee-fill"></div><img class="tee-shade" src="${mask}" alt="">${inner}</div></div>`;
}

/* ——— Framed print on a wall ——— */
function framed(p, o={}){
  const fr = o.frame || (p.port ? 'oak' : 'black');
  const fmt = o.format || 'paper';
  const cls = fmt==='canvas' ? 'canvas' : (fr==='none' ? 'none nomat' : fr);
  const w = o.width || (p.port ? '44%' : '66%');
  return `<div class="wall" style="--wall:${o.wall||'#E9E3D8'}"><div class="frame ${cls}" style="--fw:${w};--ar:${p.ar||'3/2'}"><div class="mat"><img src="${IMG[p.img]}" alt="${esc(p.name)} photographic print"></div></div></div>`;
}
function digital(p, o={}){
  return `<div class="wall" style="--wall:${o.wall||'#E4DED2'}"><div style="position:relative;z-index:1;width:74%;display:grid;grid-template-columns:1fr 1fr;gap:6%">
    ${p.imgs.map((k,i)=>`<div class="frame none" style="--fw:100%;transform:rotate(${[-2,1.5,1,-1.5][i]}deg)"><img src="${IMG[k]}" alt=""></div>`).join('')}
  </div><span class="mono" style="position:absolute;bottom:4.5%;z-index:2;color:var(--ink-2)">4 × TIFF · 8000px</span></div>`;
}
function zine(p){
  return `<div class="wall" style="--wall:#DCD3C3"><div class="paper-sheet" style="width:56%;transform:rotate(-3deg)">
    <img src="${IMG[p.img]}" alt="" style="width:100%;aspect-ratio:4/5;object-fit:cover;filter:grayscale(1) contrast(1.2)">
    <div style="font-family:var(--serif);font-size:clamp(14px,2vw,30px);line-height:1;margin-top:8%">Field Notes<br><i>Vol. 2</i></div>
    <div class="ed"><span>ALLAN</span><span>Nº 001/300</span></div></div></div>`;
}
function media(p, o={}){
  if(p.cat==='apparel') return tee(p, o.color || p.colors[0], o);
  if(p.zine) return zine(p);
  if(p.digital) return digital(p,o);
  return framed(p,o);
}
function altFace(p){
  if(p.cat==='apparel') return `<img src="${IMG[p.alt]}" alt="${esc(p.name)} lifestyle">`;
  if(p.img) return `<img src="${IMG[p.img]}" alt="${esc(p.name)}">`;
  if(p.imgs) return `<img src="${IMG[p.imgs[0]]}" alt="">`;
  return '';
}
const LABEL = {best:'Best Seller', new:'New Arrival', featured:'Featured'};
function priceFrom(p){ return p.cat==='prints' ? 'From '+money(p.price) : money(p.price); }
function subline(p){
  if(p.cat==='apparel') return `${p.type} · ${p.colors.length} colours`;
  if(p.cat==='prints') return `${p.series} · ${p.loc}`;
  return p.type;
}

function card(p, st){
  const wish = st.wish.includes(p.id);
  return `<article class="card" data-id="${p.id}"><div class="card-top">
    <a class="card-media" href="#/product/${p.id}" aria-label="${esc(p.name)}">
      ${p.label?`<span class="label ${p.label}">${LABEL[p.label]}</span>`:''}
      <div class="face main">${media(p)}</div>
      <div class="face alt">${altFace(p)}</div>
    </a>
    <button class="heart ${wish?'on':''}" data-wish="${p.id}" aria-label="Add to wishlist">${ICON.heart}</button>
    <div class="qv"><button data-quick="${p.id}">Quick view</button><button data-quickadd="${p.id}">${p.cat==='apparel'||p.cat==='prints'?'Choose options':'Add to bag'}</button></div></div>
    <div class="card-info"><a class="nm" href="#/product/${p.id}">${p.name}</a><span class="pr">${priceFrom(p)}</span><span class="sub">${subline(p)}</span>
      ${p.colors?`<div class="swatches">${p.colors.map((c,i)=>`<span class="sw ${i===0?'on':''}" data-swatch="${c}" title="${COLORS[c].n}" style="background:${COLORS[c].h}"></span>`).join('')}</div>`:''}
    </div></article>`;
}

/* mini thumbnail used in cart/list rows */
function mini(p, line){
  if(p.cat==='apparel') return tee(p, line&&line.color || p.colors[0], {text:line&&line.text});
  if(p.cat==='prints') return framed(p,{frame:line&&line.frame||undefined, format:line&&line.format, width:p.port?'56%':'80%'});
  return media(p);
}

window.R = {money,esc,ICON,tee,framed,media,card,mini,LABEL,priceFrom,subline,altFace};
})();
