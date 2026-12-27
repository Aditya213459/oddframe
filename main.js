
const WHATSAPP='919329083328';
const $=s=>document.querySelector(s),intro=$('#intro'),v=intro.querySelector('video'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let t;const end=()=>{clearTimeout(t);intro.classList.add('out');v.pause()};
function play(short){intro.classList.remove('out');v.currentTime=short?5.5:0;v.play().catch(end);clearTimeout(t);t=setTimeout(end,short?4000:11000)}
v.onended=()=>setTimeout(end,300);v.onerror=end;$('#skip').onclick=end;$('#replay').onclick=()=>play();
let seen;try{seen=localStorage.of2;localStorage.of2=1}catch(e){}
(calm||location.hash)?end():play(!!seen);
$('#yr').textContent=new Date().getFullYear();
const tick=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,15000);
const say=$('#say');say.innerHTML=say.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
let last=0;function scroll(){const y=scrollY;$('nav').classList.toggle('hide',y>last&&y>200);last=y;const r=say.getBoundingClientRect(),n=(innerHeight*.9-r.top)/(innerHeight*.6);[...say.children].forEach((s,i,a)=>s.classList.toggle('on',calm||i<n*a.length))}
addEventListener('scroll',scroll,{passive:true});scroll();
const f=$('#frame');let p;f.onpointerdown=e=>{p=[e.clientX,e.clientY];f.setPointerCapture(e.pointerId);f.style.transition='none'};
f.onpointermove=e=>{if(p)f.style.transform=`translate(${e.clientX-p[0]}px,${e.clientY-p[1]}px)`};
f.onpointerup=f.onpointercancel=()=>{p=null;f.style.transition='transform .7s cubic-bezier(.16,1,.3,1)';f.style.transform=''};
const dishes=[['Paneer tikka',240],['Masala dosa',160],['Cold coffee',120]],stages=['New','Cooking','Served'];let cart=[],orders=[];
$('#menu').innerHTML=dishes.map((d,i)=>`<div class="item"><span>${d[0]}, ₹${d[1]}</span><button data-i="${i}" aria-label="Add ${d[0]}">Add</button></div>`).join('');
const sum=a=>a.reduce((s,i)=>s+dishes[i][1],0),names=a=>a.map(i=>dishes[i][0]).join(', ');
function draw(){$('#cart').textContent=cart.length?`Cart: ${names(cart)}. ₹${sum(cart)}`:'Your cart is empty.';$('#send').disabled=!cart.length;
$('#kds').innerHTML=orders.length?orders.map((o,n)=>`<div class="ticket"><b>Order ${n+1}, table 4: ${stages[o.s]}</b><p>${names(o.items)}</p><p>Sample bill: ₹${sum(o.items)}</p>${o.s<2?`<button data-n="${n}">Mark ${stages[o.s+1].toLowerCase()}</button>`:''}</div>`).join(''):'<p>No orders yet. Place one from the guest phone.</p>'}
$('#menu').onclick=e=>{const i=e.target.dataset.i;if(i){cart.push(+i);draw()}};
$('#send').onclick=()=>{orders.push({items:cart,s:0});cart=[];draw()};
$('#kds').onclick=e=>{const n=e.target.dataset.n;if(n){orders[n].s++;draw()}};
$('#reset').onclick=()=>{cart=[];orders=[];draw()};draw();
const mo=$('#mo'),mb=$('#mb');
function menu(open){mo.classList.toggle('open',open);mb.textContent=open?'Close ✕':'Menu';mb.setAttribute('aria-expanded',open);
document.body.classList.toggle('mopen',open);document.querySelectorAll('body>section,body>footer').forEach(e=>e.inert=open)}
mb.onclick=()=>menu(!mo.classList.contains('open'));
mo.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&mo.classList.contains('open')){menu(false);mb.focus()}});
const blocks=[...document.querySelectorAll('body>section .b')];
blocks.forEach(b=>b.addEventListener('pointerdown',()=>{b.classList.remove('jolt');void b.offsetWidth;b.classList.add('jolt')}));
document.querySelectorAll('.shot').forEach(x=>x.insertAdjacentHTML('beforeend','<i></i><i></i>'));
new IntersectionObserver(([e])=>$('#wa').classList.toggle('off',e.isIntersecting)).observe($('#contact'));
const seenNow=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('live',e.isIntersecting);e.isIntersecting?seenNow.add(e.target):seenNow.delete(e.target)}));
document.querySelectorAll('.b,.shot').forEach(e=>io.observe(e));
let wait=false;const bar=$('#prog');
function move(){wait=false;bar.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
return;const list=[...seenNow].filter(e=>e.classList.contains('b')&&!e.closest('#mo'));
const tops=list.map(e=>e.getBoundingClientRect().top);
list.forEach((e,i)=>e.style.translate=`${((tops[i]/innerHeight-.5)*(blocks.indexOf(e)%2?-6:6)).toFixed(2)}vw 0`)}
addEventListener('scroll',()=>{if(!wait){wait=true;requestAnimationFrame(move)}},{passive:true});
$('#copy').onclick=e=>navigator.clipboard?.writeText('bhargavgmaditya@gmail.com').then(()=>e.target.textContent='Email copied').catch(()=>e.target.textContent='Copy failed');
