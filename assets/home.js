// 카드: 마우스의 가로 위치(--p)로 휴대폰 속 화면을 넘기고, 휴대폰을 마우스 쪽으로 기울인다.
const still=matchMedia('(prefers-reduced-motion: reduce)');
const cards=[...document.querySelectorAll('.app')].map(el=>{
  const strip=el.querySelector('.strip'),n=strip.children.length;
  const show=(p,x=0,y=0)=>{el.style.setProperty('--p',p);el.style.setProperty('--x',still.matches?0:x);el.style.setProperty('--y',still.matches?0:y);el.classList.toggle('on',p>.3);strip.style.transform=`translateX(${-100*Math.min(n-1,Math.floor(p*n))}%)`};
  let timer;
  const stop=()=>{clearTimeout(timer);show(0)};
  // 마우스가 없을 때(터치, 키보드) 화면을 한 번 차례로 보여주고 처음으로 돌아온다.
  const play=(k=1)=>{clearTimeout(timer);const last=Math.max(n-1,1);if(k>last)return stop();show(k/last);timer=setTimeout(play,n>1?1500:2600,k+1)};
  el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;clearTimeout(timer);const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;show(Math.max(0,Math.min(1,(x-.1)/.8)),x*2-1,y*2-1)});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')stop()});
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))play()});
  el.addEventListener('blur',stop);
  return{el,play,stop};
});
addEventListener('pageshow',e=>{if(e.persisted)cards.forEach(c=>c.stop())});
if(!matchMedia('(hover: hover)').matches&&!still.matches){
  const seen=new IntersectionObserver(list=>list.filter(x=>x.isIntersecting).forEach((x,i)=>{seen.unobserve(x.target);setTimeout(()=>cards.find(c=>c.el===x.target).play(),1200+i*700)}),{threshold:.8});
  cards.forEach(c=>seen.observe(c.el));
}
