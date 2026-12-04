const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
requestAnimationFrame(()=>document.body.classList.add('ready'));
// mobile menu
const b=$('.burger'),n=$('nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
// active link + page transition
const here=location.pathname.split('/').pop()||'index.html';
$$('nav a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('on')});
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||a.target)return;e.preventDefault();
 document.body.classList.add('leave');setTimeout(()=>location.href=a.href,350)}));
window.addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leave')});
// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
$$('.reveal').forEach(el=>io.observe(el));
// menu tabs
const M={"Fish":[["Grilled Hilsa","ইলিশ পোড়া","Whole hilsa over charcoal with mustard and green chili paste.","৳ 950"],["Koi Bhuna","কই ভুনা","Climbing perch slow-cooked with onion and whole spices.","৳ 520"],["Chingri Malai Curry","চিংড়ি মালাই","River prawn in coconut milk, ghee and cardamom.","৳ 780"]],
"Meat":[["Kacchi Biryani","কাচ্চি বিরিয়ানি","Mutton and aged rice sealed in a clay pot.","৳ 480"],["Beef Bhuna","গরুর ভুনা","Dark, slow-cooked, served with paratha.","৳ 420"],["Desi Chicken Roast","দেশি মুরগি","Village chicken roasted with ground spices.","৳ 560"]],
"Vegetables":[["Shutki Bhorta","শুঁটকি ভর্তা","Dried fish mash with roasted chili and garlic.","৳ 180"],["Begun Bhaja","বেগুন ভাজা","Fried eggplant with mustard oil.","৳ 140"],["Dal and Rice","ডাল ভাত","Masoor dal with steamed aromatic rice.","৳ 160"]],
"Sweets":[["Mishti Doi","মিষ্টি দই","Set yogurt in a clay bowl, caramelized.","৳ 120"],["Payesh","পায়েস","Rice pudding with date molasses.","৳ 140"]]};
const tabs=$('#tabs'),list=$('#list');
if(tabs){const show=k=>{$$('button',tabs).forEach(x=>x.classList.toggle('on',x.dataset.k===k));
 list.innerHTML=M[k].map((d,i)=>`<div class="card pop" style="--d:${i}"><h3>${d[0]}</h3><span class="bn">${d[1]}</span><p>${d[2]}</p><span class="pr">${d[3]}</span></div>`).join('')};
 Object.keys(M).forEach(k=>{const x=document.createElement('button');x.textContent=k;x.dataset.k=k;x.onclick=()=>show(k);tabs.append(x)});show('Fish')}
// reservation form
const f=$('#f');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),o=$('#ok');
 o.textContent=`Thank you, ${d.get('n')}. We have your request for ${d.get('g')} on ${d.get('d')} at ${d.get('t')}. We will call to confirm.`;
 o.classList.remove('show');void o.offsetWidth;o.classList.add('show');f.reset()});
