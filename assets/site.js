// 테마와 언어: 고른 적이 없으면 기기 설정을 따르고, 고르면 이 브라우저에 기억한다.
const root=document.documentElement,$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{}},set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}}};
const url=new URL(location.href),sysDark=matchMedia('(prefers-color-scheme: dark)'),themeButton=document.querySelector('.theme');
const texts=[['[data-en]','en','innerHTML'],['[data-en-label]','enLabel','ariaLabel'],['[data-en-alt]','enAlt','alt'],['[data-en-src]','enSrc','src'],['[data-en-href]','enHref','href']].flatMap(([s,k,p])=>$$(s).map(el=>({el,p,ko:p==='src'||p==='href'?el.getAttribute(p):el[p],en:el.dataset[k]})));
let lang,theme;
const label=()=>{themeButton.ariaLabel=lang==='en'?`Switch to ${theme==='dark'?'light':'dark'} mode`:`${theme==='dark'?'라이트':'다크'} 모드로 전환`};
const setTheme=t=>{theme=root.dataset.theme=t;document.querySelector('meta[name=theme-color]').content=t==='dark'?'#0f0f0f':'#fbfbfb';label()};
const setLang=l=>{lang=root.lang=l;texts.forEach(t=>{if(t.el[t.p]!==t[l])t.el[t.p]=t[l]});$$('[data-lang]').forEach(b=>b.ariaPressed=b.dataset.lang===l);label();store.set('algo-language',l)};
const system=()=>sysDark.matches?'dark':'light';
const load=()=>{
  setTheme(store.get('theme')||system());
  // 알고 소개 페이지와 같은 저장 이름(algo-language)과 주소(?lang=)를 써서 언어가 이어진다.
  setLang([url.searchParams.get('lang'),store.get('algo-language'),/^ko/i.test(navigator.language)?'ko':'en'].find(l=>l==='ko'||l==='en'));
};
load();
sysDark.addEventListener('change',()=>{if(!store.get('theme'))setTheme(system())});
themeButton.onclick=()=>{setTheme(theme==='dark'?'light':'dark');store.set('theme',theme===system()?'':theme)};
const menu=document.querySelector('.lang');
$$('[data-lang]').forEach(b=>b.onclick=()=>{setLang(b.dataset.lang);if(url.searchParams.has('lang')){url.searchParams.delete('lang');history.replaceState(null,'',url)}menu.open=false;menu.firstElementChild.focus()});
addEventListener('pointerdown',e=>{if(!menu.contains(e.target))menu.open=false});
menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.firstElementChild.focus()}});

addEventListener('pageshow',e=>{if(e.persisted)load()});

// 워드마크 글자에 마우스를 올리면 톡 튄다.
document.querySelectorAll('.letters path').forEach(i=>{i.onpointerenter=()=>i.classList.add('go');i.onanimationend=()=>i.classList.remove('go')});
