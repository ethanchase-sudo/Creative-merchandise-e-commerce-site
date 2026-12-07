/* ALLAN — catalogue data */
const IMG = {
  hero:'assets/hero-street.jpg', mBlack:'assets/model-black-tee.jpg', mWhite:'assets/model-white-tee.jpg',
  mCrop:'assets/model-crop.jpg', mSmile:'assets/model-smile.jpg', mBW:'assets/model-bw.jpg',
  rackBlack:'assets/tee-black-still.jpg', hanger:'assets/tee-hanger.jpg', rack:'assets/tee-rack.jpg',
  teeMask:'assets/tee-blank-1.jpg', lsMask:'assets/tee-blank-2.jpg',
  mountain:'assets/p-mountain-bw.jpg', forest:'assets/p-forest-bw.jpg', misty:'assets/p-misty-forest.jpg',
  dusk:'assets/p-dusk.jpg', fog:'assets/p-fog-mountain.jpg', cliff:'assets/p-cliff.jpg',
  neon:'assets/p-neon.jpg', neonSt:'assets/p-neon-street.jpg', valley:'assets/p-valley.jpg',
  aPortrait:'assets/allan-portrait.jpg', aCamera:'assets/allan-camera.jpg', aFilm:'assets/allan-film.jpg', aHand:'assets/allan-hand.jpg'
};

for(const k in IMG){ if(window.__resources&&window.__resources[k]) IMG[k]=window.__resources[k]; }

const COLORS = {
  bone:{n:'Bone',h:'#ECE6DA'}, black:{n:'Ink Black',h:'#222120',d:1}, sand:{n:'Sand',h:'#CDB894'},
  clay:{n:'Clay',h:'#A9674A',d:1}, sage:{n:'Sage',h:'#9CA78E'}, charcoal:{n:'Charcoal',h:'#4A4844',d:1}, navy:{n:'Night',h:'#2B3140',d:1}
};

const TEE_SIZES = ['XS','S','M','L','XL','XXL'];
const PRINT_SIZES = [
  {k:'8x10', n:'8 × 10 in', add:0}, {k:'12x16', n:'12 × 16 in', add:40},
  {k:'18x24', n:'18 × 24 in', add:95}, {k:'24x36', n:'24 × 36 in', add:180}
];
const FRAMES = { none:{n:'Unframed',h:'#F6F4EF',add:0}, black:{n:'Matte Black',h:'#1d1c1a',add:85}, white:{n:'Gallery White',h:'#F6F4EF',add:85}, oak:{n:'Natural Oak',h:'#A57D52',add:110} };
const FORMATS = { paper:{n:'Fine Art Paper',s:'Hahnemühle Photo Rag 308gsm'}, canvas:{n:'Stretched Canvas',s:'1.5" gallery wrap, archival inks',add:60}, digital:{n:'Digital Download',s:'Full-res TIFF + JPG, instant'} };

const PRODUCTS = [
  /* —— Apparel —— */
  {id:'fog-study-tee', cat:'apparel', type:'Graphic Tee', name:'Fog Study Tee', price:48, label:'best',
   colors:['bone','black','sand'], print:{kind:'photo', img:'fog', cap:'FOG STUDY — Nº 04'}, alt:'mBlack', soldOut:['XS'],
   desc:'A slow morning on the ridge, printed small and centred like a contact print. Heavyweight boxy fit with a dropped shoulder.'},
  {id:'perspective-tee', cat:'apparel', type:'Typographic Tee', name:'Frame Your Perspective Tee', price:42, label:'new',
   colors:['black','bone','clay'], print:{kind:'type', t:'Frame<br><i>your</i><br>perspective.', s:'ALLAN STUDIO — EST. 2019'}, alt:'mCrop',
   desc:'Our manifesto in a single line. Serif type, water-based ink that softens with every wash.'},
  {id:'contact-sheet-tee', cat:'apparel', type:'Graphic Tee', name:'Contact Sheet Tee', price:52, label:'featured',
   colors:['bone','sand','charcoal'], print:{kind:'grid', imgs:['mountain','misty','cliff','dusk','forest','valley'], cap:'ROLL 07 · 6 FRAMES'}, alt:'mWhite',
   desc:'Six frames from Roll 07, laid out exactly as they came off the light table.'},
  {id:'night-signal-tee', cat:'apparel', type:'Graphic Tee', name:'Night Signal Tee', price:48,
   colors:['black','charcoal','navy'], print:{kind:'photo', img:'neon', cap:'NIGHT SIGNAL — 02:14 AM'}, alt:'rackBlack',
   desc:'Rain, neon and a city that never quite sleeps. Printed on our deepest black jersey.'},
  {id:'allan-mark-tee', cat:'apparel', type:'Essential Tee', name:'Allan Mark Tee', price:36, label:'best',
   colors:['bone','sage','black','navy','sand'], print:{kind:'logo'}, alt:'rack',
   desc:'The everyday essential. A small embroidered-look serif mark on the chest, nothing else.'},
  {id:'dune-longsleeve', cat:'apparel', type:'Long Sleeve', name:'Valley Hours Long Sleeve', price:58, label:'new', ls:1,
   colors:['sage','bone','charcoal'], print:{kind:'photo', img:'valley', cap:'VALLEY HOURS — 06:40'}, alt:'hanger',
   desc:'Brushed-back long sleeve with the golden-hour valley print. Made for the cold side of the shoot.'},
  {id:'custom-tee', cat:'apparel', type:'Custom Tee', name:'Your Words Custom Tee', price:55, label:'featured', custom:1,
   colors:['bone','black','sand','sage'], print:{kind:'custom', t:'Your words here'}, alt:'mSmile',
   desc:'Write it, we print it. Up to 40 characters set in our signature serif, printed to order in 3–5 days.'},
  {id:'field-zine', cat:'merch', type:'Photo Zine', name:'Field Notes — Zine Vol. 2', price:28, label:'new', zine:1, img:'cliff',
   desc:'48 pages, risograph-printed, numbered edition of 300. Coastlines, fog and the walks between.'},
  /* —— Photography —— */
  {id:'quiet-ridge', cat:'prints', type:'Landscape', name:'Quiet Ridge', price:65, label:'best', img:'mountain', ar:'3/2', series:'Mono Landscapes', loc:'Dolomites, IT', year:2024,
   desc:'Granite under a heavy sky. Shot on a 50mm at dawn, printed with deep, velvety blacks.'},
  {id:'pines-mono', cat:'prints', type:'Nature', name:'Pines in Mono', price:65, img:'forest', ar:'3/2', series:'Mono Landscapes', loc:'Black Forest, DE', year:2023,
   desc:'A stand of pines rendered in pure tone. Quiet enough for a bedroom, strong enough for a hallway.'},
  {id:'morning-veil', cat:'prints', type:'Nature', name:'Morning Veil', price:75, label:'new', img:'misty', ar:'3/2', series:'Fog Studies', loc:'Oregon, US', year:2025,
   desc:'Fog rolling through the evergreens at 6am. Soft greys and muted greens.'},
  {id:'dusk-field', cat:'prints', type:'Landscape', name:'Dusk Field', price:70, img:'dusk', ar:'3/2', series:'Fog Studies', loc:'Yorkshire, UK', year:2024,
   desc:'The last ten minutes of light over a misted field. Warm, low and still.'},
  {id:'cloud-forest', cat:'prints', type:'Landscape', name:'Cloud Forest', price:80, label:'featured', img:'fog', ar:'3/2', series:'Fog Studies', loc:'Madeira, PT', year:2025,
   desc:'Our most-requested image. Ridgeline and cloud layered like ink washes.'},
  {id:'the-edge', cat:'prints', type:'Landscape', name:'The Edge', price:70, img:'cliff', ar:'3/2', series:'Coastlines', loc:'Isle of Skye, UK', year:2024,
   desc:'A cliff dissolving into weather. Dramatic, graphic, made for large formats.'},
  {id:'neon-rain', cat:'prints', type:'Street', name:'Neon Rain', price:60, label:'new', img:'neon', ar:'3/4', port:1, series:'After Hours', loc:'Tokyo, JP', year:2025,
   desc:'Reflections on wet asphalt. Part of the After Hours street series.'},
  {id:'last-train', cat:'prints', type:'Street', name:'Last Train', price:60, img:'neonSt', ar:'3/4', port:1, series:'After Hours', loc:'Taipei, TW', year:2025,
   desc:'The quiet between the last train and the first light.'},
  {id:'valley-hours', cat:'prints', type:'Landscape', name:'Valley Hours', price:55, img:'valley', ar:'3/2', series:'Coastlines', loc:'Faroe Islands', year:2023,
   desc:'Brown hills and low cloud — the image that started the Valley Hours long sleeve.'},
  {id:'mono-pack', cat:'digital', type:'Digital Pack', name:'Mono Landscapes — Digital Pack', price:24, label:'featured', digital:1, imgs:['mountain','forest','cliff','fog'],
   desc:'Four full-resolution files for personal printing, wallpapers and moodboards. Instant download.'}
];

const REVIEWS = [
  {t:'The print quality is unreal — blacks so deep they look like velvet. Framed Quiet Ridge looks like it belongs in a gallery.', n:'Maya R.', w:'Quiet Ridge · 18×24, Oak', s:5},
  {t:'Heaviest tee I own and it hasn\'t shrunk an inch. The Fog Study print is subtle enough to wear anywhere.', n:'Daniel K.', w:'Fog Study Tee · Bone, L', s:5},
  {t:'Ordered a custom tee for my brother\'s band. Arrived in four days, packaging felt like opening a gift.', n:'Priya S.', w:'Your Words Custom Tee', s:5},
  {t:'Bought the digital pack for my studio wallpapers and ended up ordering two canvases. Dangerous store.', n:'Jonas L.', w:'Mono Landscapes Pack', s:4}
];

const FAQ = [
  ['How long does shipping take?','Apparel ships within 1–2 business days; custom tees and framed prints are made to order and ship in 3–5 business days. Standard delivery is 3–6 days domestically and 7–14 days internationally. Every order gets a tracking link.'],
  ['What paper and inks do you use for prints?','All paper prints are giclée on Hahnemühle Photo Rag 308gsm with 12-colour archival pigment inks, rated for 100+ years. Canvases are 1.5" gallery-wrapped on kiln-dried pine.'],
  ['How do digital downloads work?','After checkout you\'ll receive a secure link to full-resolution TIFF and JPG files (up to 8000px). Personal licences cover home printing and wallpapers; commercial licences cover client and editorial use.'],
  ['What is your return policy?','Unworn apparel can be returned within 30 days for a full refund. Prints arriving damaged are replaced free — just send us a photo. Custom tees and digital downloads are final sale.'],
  ['How do the T-shirts fit?','Our tees are a relaxed, boxy fit with a dropped shoulder. If you prefer a classic fit, size down one. See the size guide on each product page.'],
  ['Do you ship internationally?','Yes — we ship to 40+ countries. Duties are calculated at checkout so there are no surprises on delivery.']
];

window.ALLAN = {IMG,COLORS,TEE_SIZES,PRINT_SIZES,FRAMES,FORMATS,PRODUCTS,REVIEWS,FAQ};
