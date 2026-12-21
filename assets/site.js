
(()=>{const d=document,h=d.querySelector('.top'),bar=d.querySelector('.mbar'),hero=d.querySelector('.hero')||d.querySelector('.phero');
addEventListener('scroll',()=>h&&h.classList.toggle('scrolled',scrollY>20),{passive:true});
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 d.querySelectorAll('.rv').forEach(el=>io.observe(el));
 if(bar&&hero) new IntersectionObserver(([e])=>bar.classList.toggle('show',!e.isIntersecting),{threshold:0}).observe(hero);
}else d.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));
const mt=d.querySelector('.menu-btn'),nav=d.querySelector('.nav');
if(mt) mt.addEventListener('click',()=>{const o=nav.classList.toggle('open');mt.setAttribute('aria-expanded',o)});
d.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mt&&mt.setAttribute('aria-expanded','false')}));
const v=d.querySelector('video.hero-video');
if(v){const rm=matchMedia('(prefers-reduced-motion: reduce)');
 const pick=()=>{const m=matchMedia('(max-width: 760px)').matches;if(m&&v.dataset.mposter)v.poster=v.dataset.mposter;v.querySelectorAll('source').forEach(s=>{s.src=m?s.dataset.m:s.dataset.d});v.load();v.play&&v.play().catch(()=>{})};
 if(rm.matches){v.removeAttribute('autoplay');v.pause();if(matchMedia('(max-width: 760px)').matches&&v.dataset.mposter)v.poster=v.dataset.mposter}else pick();}
})();
