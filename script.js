const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sky=$('#sky'),sp=[.04,.1,.22],layers=[];
sp.forEach((v,li)=>{const l=document.createElement('div');l.className='layer';
  const set=document.createElement('div');set.className='set';
  for(let i=0;i<26;i++){const s=document.createElement('i');s.className='s';const z=(li+1)*4+Math.random()*4;
    s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${z}px;height:${z}px;animation-delay:${Math.random()*3}s;opacity:${.4+li*.25}`;set.appendChild(s);}
  l.append(set,set.cloneNode(true));sky.appendChild(l);layers.push([l,v]);});
$('#mq').textContent=Array(10).fill('happy birthday wulan ✦ ♡ 27.01.2027 ✦ ').join('');
function heart(x,y){const h=document.createElement('span');h.className='h';h.textContent='♡';h.style.left=x+'px';h.style.top=y+'px';document.body.appendChild(h);setTimeout(()=>h.remove(),2600);}
let tick=false;
function frame(){tick=false;const y=scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh;
  $('#bar').style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`;
  layers.forEach(([l,v])=>l.style.transform=`translateY(${-((y*v)%vh)}px)`);
  $('#mq').style.transform=`translateX(${-y*.7}px)`;
  const r=$('#big20').getBoundingClientRect(),t=Math.max(0,1-Math.abs(r.top+r.height/2-vh/2)/vh);
  $('#big20').style.setProperty('--s',(.65+t*.55).toFixed(3));$('#big20').style.setProperty('--rot',(-8+t*8).toFixed(2)+'deg');}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
$$('.rv,.pol').forEach(el=>io.observe(el));
$('#moon').addEventListener('click',e=>{if(document.body.classList.contains('open'))return;
  document.body.classList.add('open');
  for(let i=0;i<14;i++)setTimeout(()=>heart(e.clientX+(Math.random()-.5)*180,e.clientY),i*80);
  setTimeout(()=>{$('#start').scrollIntoView({behavior:'smooth'});frame()},700);});
document.addEventListener('click',e=>{if(document.body.classList.contains('open')&&e.target.id!=='moon')heart(e.clientX,e.clientY)});
const lb=$('#lb'),lbi=lb.querySelector('img'),lbp=lb.querySelector('p');
$$('.pol').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();lbi.src=b.querySelector('img').src;lbp.textContent=b.querySelector('span').textContent;lb.classList.add('on')}));
lb.addEventListener('click',()=>lb.classList.remove('on'));
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
frame();
