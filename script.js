(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#yr').textContent=new Date().getFullYear();

// Scroll reveal (staggered)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});

// Progress bar + active nav link
const bar=$('.progress'),links=$$('nav a'),secs=$$('main section');
addEventListener('scroll',()=>{
  const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100+'%';
  let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
  links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
},{passive:true});

// Mobile menu
const burger=$('.burger'),menu=$('#menu');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
links.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeLb()}});

// Certificate lightbox
const lb=$('#lb'),lbi=$('img',lb);let lastBtn;
function closeLb(){lb.hidden=true;lastBtn&&lastBtn.focus()}
$$('.cert').forEach(b=>b.onclick=()=>{lastBtn=b;lbi.hidden=false;lbi.src=b.dataset.img;lbi.alt=$('h3',b).textContent+' certificate';lb.hidden=false;$('.x',lb).focus()});
lbi.onerror=()=>{lbi.hidden=true};
lb.onclick=e=>{if(e.target!==lbi)closeLb()};

// Contact form: opens the visitor's email app (works on static GitHub Pages)
$('#form').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,st=$('#status');
  if(!f.checkValidity()){st.textContent='Please fill in all fields with a valid email.';return}
  const d=new FormData(f);
  location.href='mailto:logeswarimurugesan0104@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\nFrom: '+d.get('name')+' ('+d.get('email')+')');
  st.textContent='Opening your email app…';
});

// Molecular particle background
const cv=$('#bg'),c=cv.getContext('2d');let W,H,P=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(70,W/18|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*2.5+1}))}
size();addEventListener('resize',size);
function draw(){
  c.clearRect(0,0,W,H);
  for(const p of P){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H}
  for(let i=0;i<P.length;i++){const a=P[i];
    for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<120){c.strokeStyle=`rgba(100,255,218,${.22*(1-d/120)})`;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
    c.fillStyle='rgba(100,255,218,.55)';c.beginPath();c.arc(a.x,a.y,a.r,0,7);c.fill()}
  if(!reduce&&!document.hidden)requestAnimationFrame(draw)
}
draw();document.addEventListener('visibilitychange',()=>!document.hidden&&!reduce&&draw());
})();
