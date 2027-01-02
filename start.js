let 못받음=false;addEventListener('error',e=>{const n=e.target;if(n===window||!/^(SCRIPT|LINK)$/.test(n?.tagName||'')||/(textures|sounds)(-[mo])?\.js/.test(n.src||''))return;if(못받음)return;못받음=true;try{const c=+sessionStorage.getItem('모코코다시')||0;if(c>3)return;sessionStorage.setItem('모코코다시',c+1);setTimeout(()=>location.reload(),500+c*900)}catch{}},true);
addEventListener('load',()=>{try{if(!못받음)sessionStorage.removeItem('모코코다시')}catch{}});      // 통신이 나빠 파일 하나라도 못 받으면 첫 화면에서 스스로 다시 받음(네 번까지)
const 모코코가볍게=!matchMedia('(hover:hover) and (pointer:fine)').matches&&Math.min(screen.width,screen.height)<700;
const 지문={"textures":"6595539f","textures-m":"21f8819e","sounds":"42dcb35e","sounds-m":"c4321f42","sounds-o":"9d616eff"};
const 받기=f=>new Promise((ok,no)=>{const go=n=>{const s=document.createElement('script');s.src=f+'.js?v='+지문[f];s.onload=ok;s.onerror=()=>{s.remove();n?setTimeout(go,800,n-1):no()};document.head.append(s)};go(2)});
/* 받는 차례: 첫 화면의 로고 → 프로그램 → 재질 → 소리. 소리를 꺼 둔 사람은 켤 때 받음 */
const 재질받음=받기('textures'+(모코코가볍게?'-m':'')).then(()=>모코콩재질,()=>null);
let 소리받음=null;const 소리받기=()=>소리받음||=재질받음.then(async()=>{const mp3=()=>받기('sounds'+(모코코가볍게?'-m':'')).then(()=>모코콩소리);if(!모코코가볍게||!/Android/.test(navigator.userAgent))return mp3();await 받기('sounds-o');return {...모코콩소리O,alt:mp3}}).catch(e=>{소리받음=null;throw e});
