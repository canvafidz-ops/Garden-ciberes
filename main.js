(function(){
var hdr=document.getElementById('hdr'),burger=document.getElementById('burger'),nav=document.getElementById('nav');
function onScroll(){hdr.classList.toggle('solid',window.scrollY>40)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Tutup menu':'Buka menu')});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});
var els=document.querySelectorAll('.rv-up');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
// status buka/tutup (WIB). Jam buka 06.30 - 05.30 (hari berikutnya)
function wib(){var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());var h=0,m=0;p.forEach(function(x){if(x.type==='hour')h=+x.value%24;if(x.type==='minute')m=+x.value});return h*60+m}
function status(){var t=wib(),open=(t>=390||t<330);var s=document.getElementById('status'),s2=document.getElementById('status2');
 var txt=open?'Buka sekarang · tutup pukul 05.30':'Tutup · buka kembali pukul 06.30';
 if(s){s.setAttribute('data-state',open?'open':'closed');s.querySelector('span').textContent=txt}
 if(s2){s2.textContent=txt;s2.className='status2 '+(open?'open':'closed')}}
try{status()}catch(e){}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
