const 모코코가볍게=!matchMedia('(hover:hover) and (pointer:fine)').matches&&Math.min(screen.width,screen.height)<700;
const [재질준비]=['textures','sounds'].map(f=>new Promise(r=>{const go=n=>{const s=document.createElement('script');s.src=f+(모코코가볍게?'-m':'')+'.js';s.onload=r;s.onerror=()=>{s.remove();n?setTimeout(go,800,n-1):r()};document.head.append(s)};go(2)}));
