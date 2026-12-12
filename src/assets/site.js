const toggle=document.querySelector('.menu'),nav=document.querySelector('#nav');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');toggle.focus();}});
const map=document.querySelector('.map-scroll');
if(map){const center=()=>{map.scrollLeft=Math.max(0,(map.scrollWidth-map.clientWidth)/2);};addEventListener('load',center);requestAnimationFrame(center);}
