document.documentElement.classList.add('js');
(function(){
var R=matchMedia('(prefers-reduced-motion: reduce)').matches;
var rv=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window&&!R){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
var prog=document.getElementById('prog'),art=document.querySelector('article');
var toc=[].slice.call(document.querySelectorAll('.toc a')),heads=toc.map(function(a){return document.querySelector(a.getAttribute('href'))});
var secs=[].slice.call(document.querySelectorAll('[data-page]')),pg=document.getElementById('pg');
function tick(){var y=scrollY,h=innerHeight;
 if(prog&&art){var t=art.offsetTop,b=t+art.offsetHeight-h;prog.style.transform='scaleX('+Math.max(0,Math.min(1,(y-t+h*.3)/(b-t+h*.3)))+')'}
 if(toc.length){var k=-1;heads.forEach(function(el,i){if(el&&el.getBoundingClientRect().top<h*.3)k=i});toc.forEach(function(a,i){a.classList.toggle('on',i===k)})}
 if(pg&&secs.length){var c=null;secs.forEach(function(el){if(el.getBoundingClientRect().top<h*.5)c=el});pg.classList.toggle('on',!!c&&y>h*.4);if(c)pg.textContent=c.getAttribute('data-page')}}
addEventListener('scroll',tick,{passive:true});tick();
var ph=document.querySelector('.hero .ph');
if(ph&&!R&&matchMedia('(pointer:fine)').matches){var img=ph.querySelector('img');ph.addEventListener('mousemove',function(ev){var r=ph.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,yy=(ev.clientY-r.top)/r.height-.5;img.style.transform='scale(1.06) translate('+(-x*10)+'px,'+(-yy*10)+'px)'});ph.addEventListener('mouseleave',function(){img.style.transform=''})}
})();
