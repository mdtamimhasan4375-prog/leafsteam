
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('leafsteam_'+k))??d}catch(e){return d}},set(k,v){localStorage.setItem('leafsteam_'+k,JSON.stringify(v))}};
const money=n=>'$'+n.toFixed(2);
const PRODUCTS=[
{id:'highland-assam',name:'Highland Assam Reserve',type:'Black',mood:'Focus',origin:'Assam, India',alt:'180 m',price:14.5,img:'1417945.jpg',notes:['malty','honey','dark cocoa'],caffeine:'High',temp:'100°C',steep:'3–4 min',rating:4.9,reviews:2841,stock:142,badge:'Bestseller',desc:'A bold, malty second-flush Assam with a honeyed finish — the cup that built our morning ritual. Takes milk beautifully, stands up on its own.'},
{id:'sencha-meadow',name:'Sencha Meadow',type:'Green',mood:'Bright',origin:'Uji, Japan',alt:'320 m',price:16,img:'1793035.jpg',notes:['fresh grass','sea breeze','sweet pea'],caffeine:'Medium',temp:'75°C',steep:'1–2 min',rating:4.8,reviews:1934,stock:98,badge:'New harvest',desc:'Shade-rested, steam-fixed sencha with a vivid green liquor and a clean, sweet finish. Brew it cool and it sings.'},
{id:'gongfu-oolong',name:'Gongfu Amber Oolong',type:'Oolong',mood:'Calm',origin:'Nantou, Taiwan',alt:'1,200 m',price:19.5,img:'230477.jpg',notes:['roasted peach','orchid','warm stone'],caffeine:'Medium',temp:'95°C',steep:'45 sec × 6',rating:5.0,reviews:1207,stock:57,badge:'Small batch',desc:'Hand-rolled high-mountain oolong, lightly roasted. Six infusions, each one a little different — peach first, orchid later.'},
{id:'ceremonial-matcha',name:'Ceremonial Matcha No. 4',type:'Matcha',mood:'Focus',origin:'Uji, Japan',alt:'280 m',price:24,img:'461428.jpg',notes:['umami','white chocolate','spring greens'],caffeine:'High',temp:'80°C',steep:'Whisk 20 sec',rating:4.9,reviews:3412,stock:76,badge:'Stone-milled',desc:'First-harvest tencha, stone-milled in small runs. Whisks to a jade froth with deep umami and almost no bitterness.'},
{id:'masala-chai',name:'Ember Masala Chai',type:'Chai',mood:'Cosy',origin:'Kerala spice blend',alt:'—',price:12.5,img:'5946753.jpg',notes:['cinnamon','cardamom','ginger warmth'],caffeine:'High',temp:'100°C',steep:'5 min, simmer',rating:4.8,reviews:4210,stock:210,badge:'Bestseller',desc:'Cracked cardamom, cinnamon bark, ginger and clove folded through strong Assam. Simmer it with milk the proper way.'},
{id:'glasshouse-blend',name:'Glasshouse Herbal Blend',type:'Herbal',mood:'Calm',origin:'Our blending room',alt:'—',price:11,img:'5946985.jpg',notes:['lemongrass','apple','soft mint'],caffeine:'None',temp:'100°C',steep:'5–7 min',rating:4.7,reviews:987,stock:164,badge:'Caffeine-free',desc:'A bright, caffeine-free evening blend of lemongrass, apple pieces and spearmint. Lovely hot, even better over ice.'},
{id:'hibiscus-rose',name:'Hibiscus Rose Cooler',type:'Herbal',mood:'Bright',origin:'Nile Delta, Egypt',alt:'—',price:11.5,img:'5946993.jpg',notes:['tart berry','rose','citrus zest'],caffeine:'None',temp:'100°C',steep:'6 min',rating:4.7,reviews:764,stock:88,badge:'Iced favourite',desc:'Ruby-red hibiscus with rose petals and orange peel. Tart, floral and made for tall glasses and slow afternoons.'},
{id:'berry-bramble',name:'Berry Bramble Black',type:'Black',mood:'Bright',origin:'Assam + forest fruit',alt:'180 m',price:13.5,img:'5947020.jpg',notes:['blackberry','raspberry','vanilla'],caffeine:'High',temp:'100°C',steep:'3–4 min',rating:4.6,reviews:1102,stock:121,badge:'',desc:'Assam layered with blackberry, raspberry and a whisper of vanilla. A summer pudding in a cup, iced or hot.'},
{id:'citrus-grove',name:'Citrus Grove Green',type:'Green',mood:'Bright',origin:'Zhejiang, China',alt:'450 m',price:13,img:'5947063.jpg',notes:['yuzu','bergamot','green apple'],caffeine:'Medium',temp:'80°C',steep:'2 min',rating:4.7,reviews:856,stock:143,badge:'',desc:'Pan-fired green tea brightened with yuzu peel and bergamot. Sunshine, but make it a Tuesday.'},
{id:'orange-blossom',name:'Orange Blossom White',type:'White',mood:'Calm',origin:'Fujian, China',alt:'800 m',price:18,img:'5947074.jpg',notes:['orange blossom','melon','honeydew'],caffeine:'Low',temp:'85°C',steep:'3 min',rating:4.9,reviews:643,stock:44,badge:'Limited',desc:'Silver-needle white tea scented with orange blossom. Delicate, honeyed, and gone far too quickly.'},
{id:'lemon-ginger',name:'Lemon Ginger Lift',type:'Herbal',mood:'Focus',origin:'Our blending room',alt:'—',price:10.5,img:'5947105.jpg',notes:['lemon','fresh ginger','turmeric'],caffeine:'None',temp:'100°C',steep:'5 min',rating:4.8,reviews:2210,stock:190,badge:'Wellness pick',desc:'The cup we reach for at the first sign of a scratchy throat — lemon, ginger and golden turmeric.'},
{id:'darjeeling-first',name:'Darjeeling First Flush',type:'Black',mood:'Bright',origin:'Darjeeling, India',alt:'2,000 m',price:21,img:'5947120.jpg',notes:['muscatel','apricot','spring flowers'],caffeine:'Medium',temp:'95°C',steep:'3 min',rating:4.9,reviews:1320,stock:39,badge:'First flush',desc:'The champagne of teas, picked in the first spring weeks at 2,000 metres. Muscatel, floral, unmistakable.'},
{id:'reading-room',name:'Reading Room Earl Grey',type:'Black',mood:'Cosy',origin:'Assam + Calabria bergamot',alt:'180 m',price:13,img:'904616.jpg',notes:['bergamot','cornflower','soft malt'],caffeine:'High',temp:'100°C',steep:'3 min',rating:4.8,reviews:3125,stock:175,badge:'Bestseller',desc:'Our house Earl Grey — real Calabrian bergamot oil over a malty Assam base, scattered with cornflowers. Best with a book.'},
{id:'mint-lemonade',name:'Mint Lemonade Green',type:'Green',mood:'Bright',origin:'Morocco mint blend',alt:'—',price:12,img:'4021872.jpg',notes:['spearmint','lemon','cool finish'],caffeine:'Medium',temp:'85°C',steep:'2–3 min',rating:4.6,reviews:734,stock:132,badge:'Iced favourite',desc:'Gunpowder green rolled with spearmint and lemon peel. Brew strong, pour over ice, thank us later.'},
{id:'matcha-latte',name:'Matcha Latte Blend',type:'Matcha',mood:'Cosy',origin:'Kagoshima, Japan',alt:'300 m',price:17.5,img:'4552172.jpg',notes:['creamy','vanilla','sweet greens'],caffeine:'Medium',temp:'80°C',steep:'Whisk + milk',rating:4.8,reviews:1876,stock:104,badge:'Café style',desc:'Culinary-grade matcha blended for milk — sweet, creamy and café-green without the café queue.'},
{id:'wildflower',name:'Wildflower Meadow',type:'Herbal',mood:'Calm',origin:'Our blending room',alt:'—',price:11,img:'1417950.jpg',notes:['chamomile','lavender','wild honey'],caffeine:'None',temp:'100°C',steep:'5–7 min',rating:4.7,reviews:921,stock:97,badge:'Bedtime',desc:'Chamomile, lavender and rose over a soft honey base. The last cup of the day, done properly.'},
{id:'rose-garden',name:'Rose Garden Oolong',type:'Oolong',mood:'Cosy',origin:'Anxi, China',alt:'900 m',price:17,img:'5946737.jpg',notes:['rose','lychee','cream'],caffeine:'Medium',temp:'95°C',steep:'2 min',rating:4.8,reviews:558,stock:63,badge:'',desc:'Tie Guan Yin oolong layered with rose petals — floral and creamy, like walking through a garden after rain.'},
{id:'sunrise-breakfast',name:'Sunrise Breakfast Blend',type:'Black',mood:'Focus',origin:'Assam + Ceylon + Keemun',alt:'—',price:12.5,img:'3014850.jpg',notes:['toast','malt','bright citrus'],caffeine:'High',temp:'100°C',steep:'3–4 min',rating:4.7,reviews:2654,stock:228,badge:'House blend',desc:'Three estates, one dependable sunrise. Strong enough for milk, bright enough to wake the house gently.'}
];
const SIZES=[{g:50,m:0.62,label:'50 g pouch'},{g:100,m:1,label:'100 g pouch'},{g:250,m:2.2,label:'250 g tin'}];
const byId=id=>PRODUCTS.find(p=>p.id===id);
let cart=LS.get('cart',[]), favs=LS.get('favs',[]), user=LS.get('session',null);
function saveCart(){LS.set('cart',cart);renderCartCount()}
function cartCount(){return cart.reduce((a,c)=>a+c.qty,0)}
function cartTotal(){return cart.reduce((a,c)=>a+c.price*c.qty,0)}
function renderCartCount(){document.querySelectorAll('.cart-count').forEach(e=>e.textContent=cartCount())}
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)}
function addToCart(id,sizeIdx=1,qty=1){const p=byId(id);const s=SIZES[sizeIdx];const price=+(p.price*s.m).toFixed(2);const key=id+'_'+s.g;const ex=cart.find(c=>c.key===key);if(ex)ex.qty+=qty;else cart.push({key,id,name:p.name,size:s.label,price,qty,img:p.img});saveCart();toast(p.name+' ('+s.label+') added to your bag');openDrawer()}
function toggleFav(id){if(favs.includes(id)){favs=favs.filter(f=>f!==id);toast('Removed from favourites')}else{favs.push(id);toast(byId(id).name+' saved to favourites')}LS.set('favs',favs);document.querySelectorAll('[data-fav="'+id+'"]').forEach(b=>b.textContent=favs.includes(id)?'♥ Saved':'♡ Save')}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return 'h'+h.toString(36)}
function stars(r){return '★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r))}
function productCard(p){return `<article class="card"><a href="product.html?id=${p.id}"><img class="cover" src="images/${p.img}" alt="${p.name}"></a><div class="card-pad">
<div style="display:flex;justify-content:space-between;gap:8px"><span class="tag">${p.type}</span>${p.badge?`<span class="tag amber">${p.badge}</span>`:''}</div>
<h3 style="margin-top:10px"><a href="product.html?id=${p.id}">${p.name}</a></h3>
<p class="muted small" style="margin:4px 0">${p.origin} · ${p.notes.join(', ')}</p>
<p class="small"><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span class="muted">(${p.reviews.toLocaleString()} reviews)</span></p>
<p class="small muted">Brew ${p.temp} · ${p.steep} · Caffeine: ${p.caffeine}</p>
<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span class="price">${money(p.price)}<span class="muted small"> / 100 g</span></span>
<span><button class="iconbtn" data-fav="${p.id}" onclick="toggleFav('${p.id}')">${favs.includes(p.id)?'♥ Saved':'♡ Save'}</button>
<button class="btn smallbtn" onclick="addToCart('${p.id}')">Add to bag</button></span></div></div></article>`}
function header(){const el=document.getElementById('site-header');if(!el)return;el.innerHTML=`<div class="topbar">Free delivery over $40 · Tea Club members save 15% on every box · First order 10% off with STEEP10</div>
<header class="site"><div class="wrap nav"><a class="logo" href="index.html"><span class="logo-mark">🍃</span>Leaf &amp; Steam</a>
<button class="iconbtn" id="menuBtn" aria-label="Menu">☰</button>
<nav class="links" id="mainNav"><a href="shop.html">Shop teas</a><a href="club.html">Tea Club</a><a href="brew.html">Brew guide</a><a href="gifts.html">Gifts</a><a href="about.html">Our story</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></nav>
<button class="iconbtn" id="themeBtn" title="Theme">🌙</button>
<a class="iconbtn" href="${user?'dashboard.html':'login.html'}">${user?'👤 '+user.name.split(' ')[0]:'Sign in'}</a>
<button class="iconbtn" id="cartBtn">🛍 Bag<span class="badge cart-count">${cartCount()}</span></button></div></header>
<div class="overlay" id="overlay"></div><aside class="drawer" id="drawer"><div style="display:flex;justify-content:space-between;align-items:center"><h3>Your bag</h3><button class="iconbtn" onclick="closeDrawer()">✕ Close</button></div><div id="drawerBody"></div></aside>`;
document.getElementById('menuBtn').onclick=()=>document.getElementById('mainNav').classList.toggle('open');
document.getElementById('cartBtn').onclick=openDrawer;document.getElementById('overlay').onclick=closeDrawer;
const tb=document.getElementById('themeBtn');const setT=()=>{tb.textContent=document.body.classList.contains('dark')?'☀️':'🌙'};setT();
tb.onclick=()=>{document.body.classList.toggle('dark');LS.set('theme',document.body.classList.contains('dark')?'dark':'light');setT()};}
function footer(){const el=document.getElementById('site-footer');if(!el)return;el.innerHTML=`<footer class="site"><div class="wrap"><div class="grid4">
<div><h3 style="color:#fff7e8">🍃 Leaf &amp; Steam</h3><p class="muted">Small-batch loose-leaf tea, blended and packed in our own tea room since 2016. Fresh leaf, honest prices, no dust.</p><p>📍 14 Camellia Lane, Portland<br>☎ +1 (503) 555-0147<br>✉ hello@leafandsteam.example</p></div>
<div><h3 style="color:#fff7e8">Shop</h3><p><a href="shop.html">All teas</a><br><a href="club.html">Tea Club subscription</a><br><a href="gifts.html">Gift sets &amp; cards</a><br><a href="brew.html">Brew guide &amp; timer</a></p></div>
<div><h3 style="color:#fff7e8">Help</h3><p><a href="faq.html">FAQ</a><br><a href="contact.html">Contact us</a><br><a href="policies.html">Shipping &amp; returns</a><br><a href="dashboard.html">My account</a></p></div>
<div><h3 style="color:#fff7e8">The Sunday Steep</h3><p class="muted">One short letter a week: new harvests, brew tips, members-only tastings.</p><form id="newsForm"><input type="email" required placeholder="you@example.com" aria-label="Email"><button class="btn amber" type="submit">Join the letter</button></form></div>
</div><hr style="border-color:#2c5540;margin:34px 0 18px"><p class="small muted" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px"><span>© 2026 Leaf &amp; Steam Tea Co. All rights reserved.</span><span>Tea room open Mon–Sat, 9am–6pm</span></p></div></footer>`;
const nf=document.getElementById('newsForm');if(nf)nf.onsubmit=e=>{e.preventDefault();const em=nf.querySelector('input').value;let list=LS.get('newsletter',[]);if(!list.includes(em))list.push(em);LS.set('newsletter',list);toast('Welcome to The Sunday Steep — first letter arrives Sunday');nf.reset()};}
function openDrawer(){renderDrawer();document.getElementById('drawer').classList.add('open');document.getElementById('overlay').classList.add('show')}
function closeDrawer(){const d=document.getElementById('drawer');if(d)d.classList.remove('open');const o=document.getElementById('overlay');if(o)o.classList.remove('show')}
function renderDrawer(){const b=document.getElementById('drawerBody');if(!b)return;if(!cart.length){b.innerHTML=`<p class="muted">Your bag is empty — the kettle is on, though.</p><p><a class="btn" href="shop.html">Browse teas</a></p>`;return}
const total=cartTotal(),free=total>=40;b.innerHTML=`<p class="small"><b>${free?'🎉 Free delivery unlocked':money(40-total)+' away from free delivery'}</b></p><div class="progress"><i style="width:${Math.min(100,total/40*100)}%"></i></div>`+
cart.map((c,i)=>`<div style="display:flex;gap:12px;margin:16px 0;align-items:center"><img src="images/${c.img}" alt="" style="width:62px;height:62px;object-fit:cover;border-radius:14px"><div style="flex:1"><b>${c.name}</b><br><span class="muted small">${c.size} · ${money(c.price)}</span><br><span class="qty"><button onclick="chgQty(${i},-1)">−</button>${c.qty}<button onclick="chgQty(${i},1)">+</button></span> <button class="iconbtn" onclick="rmItem(${i})">Remove</button></div><b>${money(c.price*c.qty)}</b></div>`).join('')+
`<hr style="border-color:var(--line)"><p style="display:flex;justify-content:space-between"><span>Subtotal</span><b>${money(total)}</b></p><p class="muted small">Delivery ${free?'free':'$4.95'} · taxes calculated at checkout</p><a class="btn" style="display:block;text-align:center" href="checkout.html">Checkout</a><p style="text-align:center"><a href="shop.html">Keep shopping</a></p>`}
function chgQty(i,d){cart[i].qty+=d;if(cart[i].qty<1)cart.splice(i,1);saveCart();renderDrawer()}
function rmItem(i){cart.splice(i,1);saveCart();renderDrawer()}
const FAQS=[['How fresh is the tea?','We blend and pack in small batches every week and stamp the pack date on every pouch. Most teas reach you within 30 days of packing, and we print a best-by date 12 months out.'],
['What is the Tea Club?','Pick three teas and a rhythm — every 2, 4 or 6 weeks — and we ship them with 15% off, free delivery and a tasting card. Skip, swap or cancel anytime from your dashboard; there is no minimum term.'],
['How much leaf per cup?','One heaped teaspoon (about 2.5 g) per 250 ml cup for most teas; a tablespoon for fluffy whites and herbals. Every product page lists its exact water temperature and steep time, and our brew guide has a timer.'],
['Do you ship internationally?','Yes — we ship to 40+ countries. Delivery is free over $40 at home and over $75 internationally; duties are calculated at checkout so there are no surprises.'],
['What if I do not like a tea?','Tell us within 30 days and we will refund or replace it — opened pouch and all. Tea is personal; we would rather find your cup than keep your money.'],
['Is your packaging compostable?','Our pouches are home-compostable and our tins are refillable for life with 10% off refills in the tea room. Shipping boxes are recycled card with paper tape.']];
function faqHtml(list){return list.map(f=>`<div class="faq-item"><button class="faq-q" type="button">${f[0]} <span style="float:right">＋</span></button><div class="faq-a">${f[1]}</div></div>`).join('')}
function wireFaq(scope){(scope||document).querySelectorAll('.faq-q').forEach(q=>q.onclick=()=>q.parentElement.classList.toggle('open'))}
const REVIEWS=[['Priya S.','Portland','The Darjeeling first flush is the real thing — muscatel, floral, gone in a week. I have reordered four times.','Darjeeling First Flush'],['Marcus T.','Austin','Tea Club changed my mornings. Three teas I would never have picked, a tasting card, zero effort. Skipping a month took ten seconds.','Tea Club'],['Elena R.','Chicago','Ember Masala Chai simmered with oat milk tastes like the chai stall near my grandmother’s house. I nearly cried.','Ember Masala Chai'],['Jonah K.','Seattle','Brew timer plus the exact temperatures on every pouch ended my bitter green tea era. Sencha Meadow at 75°C is perfect.','Sencha Meadow']];
function reviewsHtml(){return `<div class="grid4">`+REVIEWS.map(r=>`<div class="card card-pad"><p class="stars">★★★★★</p><p>“${r[2]}”</p><p class="small"><b>${r[0]}</b> · <span class="muted">${r[1]}</span><br><span class="tag">${r[3]}</span></p></div>`).join('')+`</div>`}
document.addEventListener('DOMContentLoaded',()=>{if(LS.get('theme','light')==='dark')document.body.classList.add('dark');header();footer();renderCartCount();wireFaq();const page=document.body.dataset.page;if(PAGES[page])PAGES[page]()});
const PAGES={};
PAGES.home=function(){
document.getElementById('featured').innerHTML=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,6).map(productCard).join('');
document.getElementById('homeReviews').innerHTML=reviewsHtml();
document.getElementById('homeFaq').innerHTML=faqHtml(FAQS.slice(0,3));wireFaq();
const quiz=document.getElementById('quizBtn');if(quiz)quiz.onclick=()=>{const mood=document.getElementById('quizMood').value,caf=document.getElementById('quizCaf').value;let pool=PRODUCTS.filter(p=>p.mood===mood&&(caf==='any'||(caf==='none'?p.caffeine==='None':p.caffeine!=='None')));if(!pool.length)pool=PRODUCTS.filter(p=>p.mood===mood);const pick=pool[Math.floor(Math.random()*pool.length)];document.getElementById('quizOut').innerHTML=`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><img src="images/${pick.img}" style="width:110px;height:110px;object-fit:cover;border-radius:18px" alt=""><div><h3>${pick.name}</h3><p class="muted small">${pick.notes.join(', ')} · brew ${pick.temp}, ${pick.steep}</p><a class="btn smallbtn" href="product.html?id=${pick.id}">See this tea</a> <button class="btn ghost smallbtn" onclick="addToCart('${pick.id}')">Add to bag</button></div></div>`};
};
PAGES.shop=function(){
const types=['All','Black','Green','Oolong','White','Matcha','Chai','Herbal'];let type='All';
const chips=document.getElementById('typeChips');chips.innerHTML=types.map(t=>`<button class="chip${t==='All'?' on':''}" data-t="${t}">${t}</button>`).join('');
chips.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{type=c.dataset.t;chips.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===c));draw()});
['q','mood','caf','sort','maxprice'].forEach(id=>document.getElementById(id).addEventListener('input',draw));
function draw(){const q=document.getElementById('q').value.toLowerCase(),mood=document.getElementById('mood').value,caf=document.getElementById('caf').value,sort=document.getElementById('sort').value,max=+document.getElementById('maxprice').value;
document.getElementById('priceOut').textContent=money(max);
let list=PRODUCTS.filter(p=>(type==='All'||p.type===type)&&(mood==='All'||p.mood===mood)&&(caf==='All'||p.caffeine===caf)&&p.price<=max&&(p.name+' '+p.origin+' '+p.notes.join(' ')).toLowerCase().includes(q));
if(sort==='price-asc')list.sort((a,b)=>a.price-b.price);if(sort==='price-desc')list.sort((a,b)=>b.price-a.price);if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);if(sort==='popular')list.sort((a,b)=>b.reviews-a.reviews);
document.getElementById('count').textContent=list.length+' teas';
document.getElementById('grid').innerHTML=list.length?list.map(productCard).join(''):`<div class="card card-pad"><h3>No teas match that cup</h3><p class="muted">Try widening the price or clearing a filter.</p><button class="btn" onclick="location.reload()">Reset filters</button></div>`}
draw();
};
PAGES.product=function(){
const id=new URLSearchParams(location.search).get('id')||'highland-assam';const p=byId(id)||PRODUCTS[0];document.title=p.name+' · Leaf & Steam';
let sizeIdx=1,qty=1;
function draw(){const s=SIZES[sizeIdx];document.getElementById('prod').innerHTML=`
<div class="grid2" style="align-items:start"><div><img src="images/${p.img}" alt="${p.name}" style="width:100%;height:520px;object-fit:cover;border-radius:28px;box-shadow:var(--shadow)"><div class="grid3" style="margin-top:14px">${PRODUCTS.filter(x=>x.id!==p.id).slice(0,3).map(x=>`<a href="product.html?id=${x.id}"><img src="images/${x.img}" alt="${x.name}" style="width:100%;height:110px;object-fit:cover;border-radius:16px"></a>`).join('')}</div></div>
<div><p class="eyebrow">${p.type} · ${p.origin}${p.alt!=='—'?' · '+p.alt:''}</p><h1 style="font-size:2.8rem">${p.name}</h1>
<p><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span class="muted">· ${p.reviews.toLocaleString()} reviews · ${p.stock} pouches in stock</span></p>
<p class="lead">${p.desc}</p><p>${p.notes.map(n=>`<span class="tag">${n}</span>`).join('')} <span class="tag amber">Mood: ${p.mood}</span></p>
<div class="card card-pad" style="margin:20px 0"><h3>Brewing</h3><div class="grid3"><div><b>${p.temp}</b><br><span class="muted small">Water</span></div><div><b>${p.steep}</b><br><span class="muted small">Steep</span></div><div><b>${p.caffeine}</b><br><span class="muted small">Caffeine</span></div></div><p class="small" style="margin-top:12px"><a href="brew.html" style="font-weight:800;color:var(--amber)">Open the brew timer →</a></p></div>
<label>Size</label><div class="chips">${SIZES.map((x,i)=>`<button class="chip${i===sizeIdx?' on':''}" onclick="setSize(${i})">${x.label} · ${money(p.price*x.m)}</button>`).join('')}</div>
<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:8px"><span class="qty"><button onclick="setQty(-1)">−</button>${qty}<button onclick="setQty(1)">+</button></span>
<button class="btn" onclick="addToCart('${p.id}',${sizeIdx},${qty})">Add to bag · ${money(p.price*s.m*qty)}</button>
<button class="iconbtn" data-fav="${p.id}" onclick="toggleFav('${p.id}')">${favs.includes(p.id)?'♥ Saved':'♡ Save'}</button></div>
<p class="muted small" style="margin-top:16px">🚚 Free delivery over $40 · Packed this week · 30-day taste guarantee · Home-compostable pouch</p>
<p class="small">Tea Club members pay <b>${money(p.price*s.m*0.85)}</b> for this size. <a href="club.html" style="font-weight:800;color:var(--amber)">Join the club →</a></p></div></div>`;
document.getElementById('related').innerHTML=PRODUCTS.filter(x=>x.id!==p.id&&(x.type===p.type||x.mood===p.mood)).slice(0,3).map(productCard).join('');}
window.setSize=i=>{sizeIdx=i;draw()};window.setQty=d=>{qty=Math.max(1,Math.min(20,qty+d));draw()};draw();
};
PAGES.club=function(){
let picked=LS.get('clubPicks',['darjeeling-first','sencha-meadow','masala-chai']);let freq=4;
const grid=document.getElementById('clubGrid');
function draw(){grid.innerHTML=PRODUCTS.map(p=>`<div class="card"><img class="cover" style="height:150px" src="images/${p.img}" alt="${p.name}"><div class="card-pad"><h3 style="font-size:1.1rem">${p.name}</h3><p class="muted small">${p.type} · ${money(p.price)} / 100 g</p><button class="btn smallbtn ${picked.includes(p.id)?'amber':''}" onclick="togglePick('${p.id}')">${picked.includes(p.id)?'✓ In your box':'Add to box'}</button></div></div>`).join('');
const sub=picked.reduce((a,id)=>a+byId(id).price,0);const disc=sub*0.85;
document.getElementById('clubSummary').innerHTML=`<h3>Your Tea Club box</h3><p>${picked.length} of 3 teas chosen · every ${freq} weeks</p>${picked.map(id=>`<p style="display:flex;justify-content:space-between"><span>${byId(id).name}</span><b>${money(byId(id).price)}</b></p>`).join('')||'<p class="muted">Pick three teas to build your box.</p>'}
<hr style="border-color:var(--line)"><p style="display:flex;justify-content:space-between"><span>Regular price</span><s>${money(sub)}</s></p><p style="display:flex;justify-content:space-between;font-size:1.15rem"><span>Club price (15% off)</span><b>${money(disc)}</b></p><p class="muted small">Free delivery every box · skip, swap or cancel anytime · that is ${money(disc/30)} a day for a proper cup.</p>
<button class="btn" style="width:100%" ${picked.length!==3?'disabled style="width:100%;opacity:.5"':''} onclick="joinClub()">Start my Tea Club · ${money(disc)} / box</button>`;LS.set('clubPicks',picked)}
window.togglePick=id=>{if(picked.includes(id))picked=picked.filter(x=>x!==id);else if(picked.length>=3){toast('Your box holds three teas — remove one to swap');return}else picked.push(id);draw()};
document.querySelectorAll('[data-freq]').forEach(b=>b.onclick=()=>{freq=+b.dataset.freq;document.querySelectorAll('[data-freq]').forEach(x=>x.classList.toggle('on',x===b));draw()});
window.joinClub=()=>{const sub=picked.reduce((a,id)=>a+byId(id).price,0)*0.85;LS.set('subscription',{teas:picked,freq,price:+sub.toFixed(2),status:'Active',next:new Date(Date.now()+freq*7*864e5).toISOString().slice(0,10),started:new Date().toISOString().slice(0,10)});toast('Welcome to the Tea Club — first box ships tomorrow');setTimeout(()=>location.href=user?'dashboard.html':'signup.html',900)};
draw();
};
PAGES.brew=function(){
const sel=document.getElementById('brewTea');sel.innerHTML=PRODUCTS.map(p=>`<option value="${p.id}">${p.name} — ${p.temp}, ${p.steep}</option>`).join('');
let total=180,left=180,timer=null;
function fmt(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function show(){document.getElementById('timerOut').textContent=fmt(left);document.getElementById('timerBar').style.width=(total?left/total*100:0)+'%'}
sel.onchange=()=>{const p=byId(sel.value);document.getElementById('brewInfo').innerHTML=`<b>${p.name}</b> · water ${p.temp} · steep ${p.steep} · ${p.notes.join(', ')}`;const m=p.steep.match(/(\d+)/);total=left=m?+m[1]*60:180;if(p.steep.includes('sec'))total=left=+m[1];clearInterval(timer);timer=null;show()};
document.getElementById('timerBtn').onclick=function(){if(timer){clearInterval(timer);timer=null;this.textContent='Resume timer';return}this.textContent='Pause';timer=setInterval(()=>{left--;show();if(left<=0){clearInterval(timer);timer=null;this.textContent='Start timer';toast('🍵 Your tea is ready — pour and enjoy');left=total;show()}},1000)};
document.getElementById('timerReset').onclick=()=>{clearInterval(timer);timer=null;left=total;document.getElementById('timerBtn').textContent='Start timer';show()};
sel.dispatchEvent(new Event('change'));
};
PAGES.gifts=function(){
const gifts=[{id:'gift-trio',name:'The Discovery Trio',price:39,img:'5946985.jpg',desc:'Three 50 g pouches — Darjeeling First Flush, Sencha Meadow and Ember Masala Chai — in a keepsake tin with tasting cards.'},{id:'gift-matcha',name:'Matcha Ceremony Set',price:58,img:'461428.jpg',desc:'Ceremonial Matcha No. 4 with a bamboo whisk, scoop and stoneware bowl. Everything but the quiet.'},{id:'gift-evening',name:'Slow Evening Box',price:34,img:'904616.jpg',desc:'Wildflower Meadow, Glasshouse Herbal and Reading Room Earl Grey, plus a beeswax candle for the last chapter.'},{id:'gift-card',name:'Gift Card',price:25,img:'5946737.jpg',desc:'Delivered by email in minutes, redeemable on every tea, club box and tea-room tasting. Never expires.'}];
let amt=25;
function draw(){document.getElementById('giftGrid').innerHTML=gifts.map(g=>`<article class="card"><img class="cover" src="images/${g.img}" alt="${g.name}"><div class="card-pad"><h3>${g.name}</h3><p class="muted">${g.desc}</p>${g.id==='gift-card'?`<div class="chips">${[25,50,75,100].map(a=>`<button class="chip${a===amt?' on':''}" onclick="setAmt(${a})">$${a}</button>`).join('')}</div>`:''}<div style="display:flex;justify-content:space-between;align-items:center"><span class="price">${money(g.id==='gift-card'?amt:g.price)}</span><button class="btn smallbtn" onclick="addGift('${g.id}')">Add to bag</button></div></div></article>`).join('')}
window.setAmt=a=>{amt=a;draw()};
window.addGift=id=>{const g=gifts.find(x=>x.id===id);const price=id==='gift-card'?amt:g.price;const key=id+'_'+price;const ex=cart.find(c=>c.key===key);if(ex)ex.qty++;else cart.push({key,id,name:g.name,size:id==='gift-card'?'Email delivery':'Gift boxed',price,qty:1,img:g.img});saveCart();toast(g.name+' added to your bag');openDrawer()};
draw();
const f=document.getElementById('giftMsgForm');f.onsubmit=e=>{e.preventDefault();LS.set('giftMessage',{to:f.to.value,msg:f.msg.value});toast('Gift message saved — we will hand-write it on the card');f.reset()};
};
PAGES.checkout=function(){
const box=document.getElementById('summary');let promo=0;
function draw(){const sub=cartTotal();const disc=sub*promo;const ship=sub===0?0:(sub-disc>=40?0:4.95);const tax=(sub-disc)*0.08;const total=sub-disc+ship+tax;
box.innerHTML=cart.length?cart.map(c=>`<p style="display:flex;justify-content:space-between;gap:10px"><span>${c.name} <span class="muted small">(${c.size}) × ${c.qty}</span></span><b>${money(c.price*c.qty)}</b></p>`).join('')+
`<hr style="border-color:var(--line)"><p style="display:flex;justify-content:space-between"><span>Subtotal</span><span>${money(sub)}</span></p>${disc?`<p style="display:flex;justify-content:space-between;color:var(--green2)"><span>Promo</span><span>−${money(disc)}</span></p>`:''}<p style="display:flex;justify-content:space-between"><span>Delivery</span><span>${ship?money(ship):'Free'}</span></p><p style="display:flex;justify-content:space-between"><span>Tax (8%)</span><span>${money(tax)}</span></p><p style="display:flex;justify-content:space-between;font-size:1.2rem"><b>Total</b><b>${money(total)}</b></p>`
:`<p class="muted">Your bag is empty.</p><a class="btn" href="shop.html">Browse teas</a>`;return total}
let total=draw();
document.getElementById('promoBtn').onclick=()=>{const code=document.getElementById('promo').value.trim().toUpperCase();if(code==='STEEP10'){promo=0.10;toast('STEEP10 applied — 10% off')}else if(code==='CLUB15'){promo=0.15;toast('CLUB15 applied — 15% off')}else{promo=0;toast('That code is not valid — try STEEP10')}total=draw()};
document.getElementById('checkoutForm').onsubmit=e=>{e.preventDefault();if(!cart.length){toast('Your bag is empty');return}const f=e.target;
if(f.card.value.replace(/\D/g,'').length<12){toast('Please enter a valid card number');return}
const ref='LS-'+Math.random().toString(36).slice(2,8).toUpperCase();
const orders=LS.get('orders',[]);orders.unshift({ref,date:new Date().toISOString().slice(0,10),total:+total.toFixed(2),items:cart.map(c=>c.name+' ('+c.size+') × '+c.qty),status:'Preparing',name:f.name.value,city:f.city.value});LS.set('orders',orders);
cart=[];saveCart();
document.getElementById('checkoutMain').innerHTML=`<div class="card card-pad" style="text-align:center;padding:54px 30px"><div style="font-size:3.4rem">🍵</div><h2>Order confirmed, ${f.name.value.split(' ')[0]}!</h2><p class="lead" style="margin:auto">Order <b>${ref}</b> · ${money(total)} · arriving in 2–4 days with a hand-stamped pack date.</p><p style="margin-top:22px"><a class="btn" href="dashboard.html">Track in my account</a> <a class="btn ghost" href="shop.html">Keep shopping</a></p></div>`;window.scrollTo(0,0)};
};
function authGuard(){if(!user){location.href='login.html';return false}return true}
PAGES.signup=function(){document.getElementById('authForm').onsubmit=e=>{e.preventDefault();const f=e.target;if(f.password.value.length<6){toast('Password needs at least 6 characters');return}
let users=LS.get('users',[]);if(users.find(u=>u.email===f.email.value.toLowerCase())){toast('An account with that email already exists — sign in instead');return}
const u={name:f.name.value,email:f.email.value.toLowerCase(),pass:hash(f.password.value+'leafsteam'),joined:new Date().toISOString().slice(0,10)};users.push(u);LS.set('users',users);
user={name:u.name,email:u.email};LS.set('session',user);toast('Welcome to Leaf & Steam, '+u.name.split(' ')[0]);setTimeout(()=>location.href='dashboard.html',700)}};
PAGES.login=function(){document.getElementById('authForm').onsubmit=e=>{e.preventDefault();const f=e.target;const users=LS.get('users',[]);
const u=users.find(x=>x.email===f.email.value.toLowerCase()&&x.pass===hash(f.password.value+'leafsteam'));
if(!u){toast('Email or password does not match — try again or create an account');return}
user={name:u.name,email:u.email};LS.set('session',user);toast('Welcome back, '+u.name.split(' ')[0]);setTimeout(()=>location.href='dashboard.html',700)}};
PAGES.forgot=function(){document.getElementById('authForm').onsubmit=e=>{e.preventDefault();const f=e.target;const users=LS.get('users',[]);
if(!users.find(u=>u.email===f.email.value.toLowerCase())){toast('No account found for that email');return}
document.getElementById('resetBox').style.display='block';toast('Reset code sent — enter a new password below (code: STEEP)');
document.getElementById('resetForm').onsubmit=ev=>{ev.preventDefault();const rf=ev.target;if(rf.code.value.trim().toUpperCase()!=='STEEP'){toast('That reset code is not right');return}if(rf.password.value.length<6){toast('Password needs at least 6 characters');return}
let us=LS.get('users',[]);us=us.map(u=>u.email===f.email.value.toLowerCase()?{...u,pass:hash(rf.password.value+'leafsteam')}:u);LS.set('users',us);toast('Password updated — sign in with your new password');setTimeout(()=>location.href='login.html',900)}}};
PAGES.dashboard=function(){if(!authGuard())return;
document.getElementById('dashName').textContent=user.name;
const orders=LS.get('orders',[]),sub=LS.get('subscription',null);
const spent=orders.reduce((a,o)=>a+o.total,0);const points=Math.floor(spent*2)+ (sub?150:0);
document.getElementById('dashStats').innerHTML=[['Orders',orders.length],['Steep Points',points],['Favourites',favs.length],['Tea Club',sub?sub.status:'Not joined']].map(s=>`<div class="card card-pad"><b style="font-family:Georgia,serif;font-size:1.8rem">${s[1]}</b><br><span class="muted">${s[0]}</span></div>`).join('');
document.getElementById('ordersBox').innerHTML=orders.length?`<table><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr>${orders.map((o,i)=>`<tr><td><b>${o.ref}</b></td><td>${o.date}</td><td class="small">${o.items.join('<br>')}</td><td>${money(o.total)}</td><td><span class="tag">${o.status}</span></td><td><button class="iconbtn" onclick="advanceOrder(${i})">Track</button></td></tr>`).join('')}</table>`:`<p class="muted">No orders yet — your first box is waiting.</p><a class="btn" href="shop.html">Browse teas</a>`;
window.advanceOrder=i=>{const stages=['Preparing','Packed','Shipped','Out for delivery','Delivered'];let os=LS.get('orders',[]);const cur=stages.indexOf(os[i].status);os[i].status=stages[Math.min(stages.length-1,cur+1)];LS.set('orders',os);toast('Order '+os[i].ref+': '+os[i].status);PAGES.dashboard()};
document.getElementById('subBox').innerHTML=sub?`<p><b>${sub.teas.map(id=>byId(id).name).join(' · ')}</b></p><p class="muted">Every ${sub.freq} weeks · ${money(sub.price)} per box · status <b>${sub.status}</b> · next box ${sub.next}</p>
<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn smallbtn" onclick="subAction('skip')">Skip next box</button><button class="btn ghost smallbtn" onclick="subAction('pause')">${sub.status==='Paused'?'Resume':'Pause'}</button><a class="btn ghost smallbtn" href="club.html">Swap teas</a><button class="iconbtn" onclick="subAction('cancel')">Cancel club</button></div>`
:`<p class="muted">You are not in the Tea Club yet — three teas, 15% off, free delivery, skip anytime.</p><a class="btn" href="club.html">Build my box</a>`;
window.subAction=a=>{let s=LS.get('subscription',null);if(!s)return;if(a==='skip'){s.next=new Date(Date.now()+s.freq*14*864e5).toISOString().slice(0,10);toast('Next box skipped — see you '+s.next)}if(a==='pause'){s.status=s.status==='Paused'?'Active':'Paused';toast('Tea Club '+s.status.toLowerCase())}if(a==='cancel'){LS.set('subscription',null);toast('Tea Club cancelled — the kettle will miss you');PAGES.dashboard();return}LS.set('subscription',s);PAGES.dashboard()};
document.getElementById('favBox').innerHTML=favs.length?`<div class="grid3">${favs.map(id=>productCard(byId(id))).join('')}</div>`:`<p class="muted">No favourites yet — tap ♡ Save on any tea.</p>`;
const pf=document.getElementById('profileForm');pf.name.value=user.name;pf.email.value=user.email;
pf.onsubmit=e=>{e.preventDefault();user={name:pf.name.value,email:pf.email.value.toLowerCase()};LS.set('session',user);toast('Profile updated');header();PAGES.dashboard()};
document.getElementById('logoutBtn').onclick=()=>{LS.set('session',null);user=null;toast('Signed out — see you at the next steep');setTimeout(()=>location.href='index.html',700)};
};
PAGES.contact=function(){document.getElementById('contactForm').onsubmit=e=>{e.preventDefault();const f=e.target;let msgs=LS.get('messages',[]);msgs.unshift({name:f.name.value,email:f.email.value,topic:f.topic.value,msg:f.msg.value,date:new Date().toISOString().slice(0,10)});LS.set('messages',msgs);toast('Message sent — we reply within one working day');f.reset()}};
PAGES.faq=function(){document.getElementById('faqList').innerHTML=faqHtml(FAQS);wireFaq();
document.getElementById('faqSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.getElementById('faqList').innerHTML=faqHtml(FAQS.filter(f=>(f[0]+f[1]).toLowerCase().includes(q)));wireFaq()})};
