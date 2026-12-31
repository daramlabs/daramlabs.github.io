const $=s=>document.querySelector(s);

// HALO: 이 페이지 위에 필터를 덮는다. 앱처럼 필터 색을 세기만큼 불투명하게 깔고, 화면 밝기는 검은 막으로 흉내 낸다.
const shade=$('.shade');
if(shade){
  const power=$('.switch'),state=$('.state span'),[tint,dark]=shade.children,range={intensity:$('#intensity'),brightness:$('#brightness')};
  const draw=()=>{
    const on=power.ariaChecked==='true';shade.classList.toggle('on',on);
    state.dataset.en=on?'ON':'OFF';state.textContent=root.lang==='en'?state.dataset.en:on?'켜짐':'꺼짐';
    tint.style.opacity=range.intensity.value/100;dark.style.cssText=`background:#000;opacity:${(1-range.brightness.value/100)*.5}`;
    for(const k in range)$(`output[for=${k}]`).textContent=range[k].value;
  };
  power.onclick=()=>{power.ariaChecked=String(power.ariaChecked!=='true');draw()};
  // 꺼진 채로 조절하면 바뀌는 게 보이지 않으니 켜 준다.
  const touch=()=>{power.ariaChecked='true';draw()};
  Object.values(range).forEach(r=>r.oninput=touch);
  $$('.colors button').forEach(b=>b.onclick=()=>{$$('.colors button').forEach(x=>x.ariaPressed=x===b);tint.style.background=b.dataset.filter;touch()});
  tint.style.background=$('.colors [aria-pressed=true]').dataset.filter;
  new MutationObserver(draw).observe(root,{attributeFilter:['lang']});draw();
}

// 푸시맨: 알림을 밀어 없애도 오른쪽 기록에는 남아 있는 것을 보여 준다.
const tray=$('.tray');
if(tray){
  const notes=$$('.note'),logs=$$('.log article');
  const dismiss=(n,way)=>{
    n.classList.add('gone');n.style.transform=`translateX(${way*120}%)`;
    const log=logs[notes.indexOf(n)];log.classList.add('kept');log.onanimationend=()=>log.classList.remove('kept');
    if(notes.every(x=>x.classList.contains('gone')))tray.classList.add('empty');
  };
  notes.forEach(n=>{
    let from=null,dx=0;
    n.onpointerdown=e=>{if(e.target.closest('button'))return;from=e.clientX;dx=0;n.setPointerCapture(e.pointerId);n.classList.add('drag')};
    n.onpointermove=e=>{if(from===null)return;dx=e.clientX-from;n.style.transform=`translateX(${dx}px)`;n.style.opacity=1-Math.min(.6,Math.abs(dx)/n.offsetWidth)};
    n.onpointerup=n.onpointercancel=e=>{if(from===null)return;from=null;n.classList.remove('drag');n.style.opacity='';if(e.type==='pointerup'&&Math.abs(dx)>70)dismiss(n,Math.sign(dx));else n.style.transform=''};
    n.querySelector('button').onclick=()=>{dismiss(n,1);const next=notes.find(x=>!x.classList.contains('gone'));(next||tray.querySelector('.again')).querySelector('button').focus({preventScroll:true})};
  });
  $('.again button').onclick=()=>{tray.classList.remove('empty');notes.forEach(n=>{n.classList.remove('gone');n.style.transform=''});notes[0].querySelector('button').focus({preventScroll:true})};
}

// 기능을 고르면 옆 휴대폰의 화면이 바뀐다.
const reel=$('.reel');
$$('.tabs button').forEach((b,i,all)=>b.onclick=()=>{all.forEach(x=>x.ariaPressed=x===b);reel.style.transform=`translateX(${-100*i}%)`});

// 알고: 고른 루틴의 작업을 위에서부터 차례로 실행해 보인다.
const run=$('.run');
if(run){
  const picks=$$('.picks button'),routines=$$('.run .routine'),go=$('.play');let timers=[];
  const stop=()=>{timers.forEach(clearTimeout);timers=[];run.classList.remove('on','end');$$('.run .routine li').forEach(li=>li.removeAttribute('class'))};
  picks.forEach((b,i)=>b.onclick=()=>{stop();picks.forEach(x=>x.ariaPressed=x===b);routines.forEach((r,k)=>r.hidden=k!==i)});
  go.onclick=()=>{
    const wasOn=run.classList.contains('on');stop();if(wasOn)return;
    run.classList.add('on');
    const steps=[...routines.find(r=>!r.hidden).querySelectorAll('li')],at=(ms,f)=>timers.push(setTimeout(f,ms));
    steps.forEach((li,i)=>{at(i*1000,()=>li.className='now');at(i*1000+850,()=>li.className='done')});
    at(steps.length*1000,()=>{run.classList.remove('on');run.classList.add('end')});
  };
}
