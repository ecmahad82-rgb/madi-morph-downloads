'use strict';
const H=document.documentElement,$=(s,o=document)=>o.querySelector(s),$$=(s,o=document)=>[...o.querySelectorAll(s)],URL_='https://rovhfjqmwvtvciubaolf.supabase.co',KEY='sb_publishable_yoQ2nQTTL6ZMMfOgKqegbA_QhM04fTh',SND={"bubble1": "/a/snd/bubble1.mp3?f833f0f8", "bubble2": "/a/snd/bubble2.mp3?4e6364a2", "bubble3": "/a/snd/bubble3.mp3?dbbc6e08", "click": "/a/snd/click.mp3?f27d2eb8", "close": "/a/snd/close.mp3?48aaf66f", "error": "/a/snd/error.mp3?331a2861", "go": "/a/snd/go.mp3?69ab0262", "hover": "/a/snd/hover.mp3?65c8cf54", "intro": "/a/snd/intro.mp3?136cfe6c", "open": "/a/snd/open.mp3?20ddef1b", "pop": "/a/snd/pop.mp3?18c0c3f3", "success": "/a/snd/success.mp3?2096c78f", "swish1": "/a/snd/swish1.mp3?00b0e781", "swish2": "/a/snd/swish2.mp3?58aeef54", "swish3": "/a/snd/swish3.mp3?47444626", "toggle": "/a/snd/toggle.mp3?fae1f248"},D=JSON.parse($('#data').textContent||'{}');
const keep=(k,v,s=localStorage)=>{try{v==null?s.removeItem(k):s.setItem(k,v)}catch(e){}},got=(k,s=localStorage)=>{try{return s.getItem(k)}catch(e){return null}};
/* ---------- sound. Browsers stay silent until the first click or key, so everything waits for that */
let ctx,vol,buf={},last={};const LOUD={hover:.08,click:.26,open:.24,close:.22,toggle:.32,intro:.5,pop:.5,swish1:.14,swish2:.14,swish3:.14,go:.34,bubble1:.34,bubble2:.34,bubble3:.34,success:.4,error:.34};
function wake(){if(ctx)return ctx;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A();vol=ctx.createGain();vol.connect(ctx.destination);for(const k in SND)fetch(SND[k]).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>{buf[k]=b;if(k==='intro')intro()}).catch(()=>{});return ctx}
function play(k,at=0){if(H.classList.contains('mute')||!ctx||ctx.state!=='running'||!buf[k])return;const n=performance.now();if(n-(last[k]||0)<60)return;last[k]=n;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf[k];g.gain.value=LOUD[k]||.5;s.connect(g).connect(vol);s.start(0,at)}
let sw=0;const swish=()=>{play('pop');play('swish'+(1+sw++%3))},bubble=()=>play('bubble'+(1+Math.floor(Math.random()*3)));
let t0=performance.now(),opening=document.body.classList.contains('home')&&!H.classList.contains('seen'),rang=false;
function intro(){const at=(performance.now()-t0)/1000;if(opening&&!rang&&ctx&&ctx.state==='running'&&buf.intro&&at<3){rang=true;play('intro',at)}}
if(!H.classList.contains('mute')){wake();ctx&&ctx.addEventListener('statechange',intro)}
const unlock=()=>{if(!H.classList.contains('mute')){wake();ctx&&ctx.state!=='running'&&ctx.resume().then(intro).catch(()=>{})}};for(const e of['pointerdown','keydown','touchend'])addEventListener(e,unlock,{passive:true});
document.addEventListener('visibilitychange',()=>{if(ctx&&vol)vol.gain.value=document.hidden?0:1});
const mute=$('#mute');function say(){const m=H.classList.contains('mute'),x=m?mute.dataset.off:mute.dataset.on;mute.setAttribute('aria-pressed',m);mute.setAttribute('aria-label',x);mute.title=x}say();
mute.onclick=e=>{e.stopPropagation();const m=!H.classList.contains('mute');if(m){play('toggle');setTimeout(()=>{H.classList.add('mute');say()},90)}else{H.classList.remove('mute');wake();ctx&&ctx.resume().then(()=>setTimeout(()=>play('toggle'),80));say()}keep('mm-mute',m?'1':'0')};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const b=e.target.closest('.b,summary');if(b&&!b.contains(e.relatedTarget))play('hover')});
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(s)return play(s.parentNode.open?'close':'open');const b=e.target.closest('a,button');if(b&&b!==mute)b.dataset.s==='pop'?swish():play(b.dataset.s||'click')});
/* ---------- opening */
keep('mm-seen','1',sessionStorage);
if(document.body.classList.contains('home'))$('#logo').onclick=e=>{e.preventDefault();scrollTo(0,0)};
/* ---------- show parts while scrolling */
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.show').forEach(x=>io.observe(x));
$$('.lang').forEach(d=>document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false}));addEventListener('keydown',e=>{if(e.key==='Escape')$$('.lang[open]').forEach(d=>d.open=false)});
const down=()=>H.classList.toggle('down',scrollY>70);addEventListener('scroll',down,{passive:true});down();
/* ---------- the tools that take turns and colour the page */
let cur=0,turn,T=D.tools||[];
function go(i,quiet){const n=T.length;if(!n)return;cur=(i+n)%n;const t=T[cur],say=$('.say');document.body.style.setProperty('--c',t.c);$('meta[name=theme-color]').content=t.c;
 $$('.obj').forEach((o,k)=>{const r=(k-cur+n)%n;o.className='obj '+(r===0?'now':r===1?'next':r===n-1?'gone':'wait')});$$('.tabs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===cur));
 if(!quiet)say.classList.add('quick');$('h1').innerHTML=t.h;const p=$('.lead'),q=p.cloneNode();q.textContent=t.p;p.replaceWith(q);
 const f=$('.facts');f.replaceChildren(...t.f.map(([a,b])=>{const d=document.createElement('div'),x=document.createElement('b'),y=document.createElement('span');x.dir='ltr';x.textContent=a;y.textContent=b;d.append(x,y);return d}));
 const s=$('a.shot');if(s){s.href=t.u;const m=$('img',s),z=new Image;z.onload=()=>{m.src=z.src};z.src=t.s}}
function hand(i){clearInterval(turn);turn=0;go(i)}
if(T.length){$$('.tabs button').forEach((b,k)=>b.onclick=()=>k!==cur&&hand(k));$('#prev').onclick=()=>hand(cur-1);$('#next').onclick=()=>hand(cur+1);$$('.obj').forEach((o,k)=>o.onclick=()=>{if(k!==cur){hand(k);swish()}});
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!calm)setTimeout(()=>{if(turn!==0)turn=setInterval(()=>{if(!document.hidden&&scrollY<(innerWidth<1000?120:600))go(cur+1)},5200)},opening?3000:400);
 let x0;const st=$('.stage');st.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});st.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50){hand(cur+(d<0?1:-1));swish()}},{passive:true})}
if(matchMedia('(hover:hover)').matches&&$('.hero .stage'))$('.hero').addEventListener('pointermove',e=>{const s=$('.stage');s.style.setProperty('--ry',((e.clientX/innerWidth-.5)*22).toFixed(1)+'deg');s.style.setProperty('--rx',((.5-e.clientY/innerHeight)*16).toFixed(1)+'deg')});
/* ---------- the page is an edit: scrolling moves the playhead. Values follow softly, so a mouse wheel does not jump */
const edit=$('.edit'),cuts=$('.cuts'),line=$('.tline');
if(edit){const C=$$('.cut'),n=C.length,bar=$('.bar1 i'),out=$('.out1'),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let at=scrollY,run=0,was=0,box={};const size=()=>{const y=scrollY,f=e=>{const r=e.getBoundingClientRect();return[r.top+y,r.height]};box={h:innerHeight,e:f(edit),c:f(cuts),o:f(out),all:H.scrollHeight-innerHeight};lay()};
 const clips=$$('[data-clip]').map(s=>({s,n:s.dataset.clip,k:s.dataset.k})),trk=$('.trk'),tc=$('.tc'),head=document.createElement('u');
 clips.forEach(c=>{const d=document.createElement('button');d.tabIndex=-1;d.style.setProperty('--k',c.k);d.innerHTML='<span></span>';d.firstChild.textContent=c.n;c.d=d;trk.append(d)});trk.append(head);
 function lay(){clips.forEach((c,i)=>{const k=C.indexOf(c.s);c.y=k>0?box.c[0]+(k-.3)/(n-1)*(box.c[1]-box.h):i?(k?c.s:cuts).getBoundingClientRect().top+scrollY-60:0});clips.forEach((c,i)=>{const z=i<clips.length-1?clips[i+1].y:box.all;c.w=innerWidth>1000?c.n.length*7.2+20:Math.max(.045,(z-c.y)/box.all)});const sum=clips.reduce((a,c)=>a+c.w,0);let x=0;clips.forEach(c=>{c.w/=sum;c.x=x;x+=c.w;c.d.style.cssText+=';left:'+c.x*100+'%;width:calc('+c.w*100+'% - 3px)'})}
 const toX=y=>{for(let i=clips.length-1;i>=0;i--)if(y>=clips[i].y||!i){const z=i<clips.length-1?clips[i+1].y:box.all;return clips[i].x+clips[i].w*clamp((y-clips[i].y)/Math.max(1,z-clips[i].y))}},toY=x=>{for(let i=clips.length-1;i>=0;i--)if(x>=clips[i].x||!i){const z=i<clips.length-1?clips[i+1].y:box.all;return clips[i].y+(z-clips[i].y)*clamp((x-clips[i].x)/clips[i].w)}};
 const draw=()=>{const p=clamp((at-box.e[0])/(box.e[1]-box.h));edit.style.setProperty('--p',ease(clamp(p/.72)).toFixed(4));edit.style.setProperty('--q',clamp((p-.68)/.2).toFixed(3));edit.style.setProperty('--f',clamp(p/.3).toFixed(3));
  const q=clamp((at-box.c[0])/(box.c[1]-box.h))*(n-1);let on=0;C.forEach((c,i)=>{const v=i?ease(clamp((q-(i-1)-.38)/.62)):1;if(v>.5)on=i;c.style.setProperty('--q',v.toFixed(4));c.style.visibility=v>0&&(i===n-1||q<i+1)?'visible':'hidden'});if(on!==was){was=on;swish()}
  bar.style.transform='scaleX('+clamp((at+box.h*.95-box.o[0])/Math.max(1,Math.min(box.h*.55,box.all+box.h*.95-box.o[0]))).toFixed(3)+')';
  const x=toX(at);head.style.left=x*100+'%';clips.forEach(c=>c.d.classList.toggle('on',x>=c.x-1e-4&&x<c.x+c.w));const f=Math.round(x*113*60),z=v=>String(v).padStart(2,'0');tc.textContent=z(Math.floor(f/3600))+':'+z(Math.floor(f/60)%60)+':'+z(f%60)};
 const tick=()=>{const d=scrollY-at;at=Math.abs(d)<.4||still?scrollY:at+d*.17;draw();run=at===scrollY?0:requestAnimationFrame(tick)},go1=()=>{run=run||requestAnimationFrame(tick)};
 addEventListener('scroll',go1,{passive:true});let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide||matchMedia('(hover:hover)').matches){wide=innerWidth;size();draw()}});addEventListener('load',()=>{size();draw()});size();draw();new ResizeObserver(()=>{if(Math.abs(H.scrollHeight-innerHeight-box.all)>4){size();draw()}}).observe(document.body);
 let hold=false;const scrub=e=>{const r=trk.getBoundingClientRect();scrollTo({top:toY(clamp((e.clientX-r.left)/r.width)),behavior:'instant'})};trk.addEventListener('pointerdown',e=>{hold=true;trk.setPointerCapture(e.pointerId);scrub(e)});trk.addEventListener('pointermove',e=>hold&&scrub(e));for(const k of['pointerup','pointercancel'])trk.addEventListener(k,()=>hold=false);
 if(matchMedia('(hover:hover)').matches){const sc=$('.scene');let m=0,tx=0,ty=0,cx=0,cy=0;const sway=()=>{cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;sc.style.setProperty('--mx',cx.toFixed(2));sc.style.setProperty('--my',cy.toFixed(2));m=Math.abs(tx-cx)+Math.abs(ty-cy)>.01?requestAnimationFrame(sway):0};$('.hold').addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;m=m||requestAnimationFrame(sway)},{passive:true})}}
$$('.more .menu a').forEach(x=>x.addEventListener('click',()=>x.closest('details').open=false));
/* ---------- before and after */
$$('.cmp').forEach(c=>{let at=50,held=false;const f=$('input',c),set=v=>{v=Math.max(0,Math.min(100,v));c.style.setProperty('--x',v+'%');f.value=v;if(Math.abs(v-at)>7){at=v;bubble()}},to=e=>{const r=c.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};
 f.addEventListener('input',()=>set(+f.value));c.addEventListener('pointerdown',e=>{if(e.button)return;held=true;try{c.setPointerCapture(e.pointerId)}catch(x){}to(e)});c.addEventListener('pointermove',e=>{if(held)to(e)});for(const k of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(k,()=>held=false)});
/* ---------- live price and places: shown only when the server has just said them */
const put=(k,v)=>$$('[data-v='+k+']').forEach(x=>x.textContent=v);
async function rpc(f,token){const r=await fetch(URL_+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:'{}'});if(!r.ok)throw Object.assign(new Error(f),{code:r.status});return r.json()}
const state=rpc('app_state').then(s=>{const o=s.offer||{};if(o.price){put('price',o.price);put('normal',o.normal_price);put('limit',o.limit);put('left',o.left);if(o.active)$$('.left').forEach(x=>x.hidden=false);else $$('.offer').forEach(x=>x.hidden=true)}return s}).catch(()=>null);
/* ---------- Google sign-in (PKCE): this page never sees a password */
const me=()=>{try{return JSON.parse(got('mm-login'))}catch(e){return null}},save=d=>keep('mm-login',JSON.stringify({a:d.access_token,r:d.refresh_token,t:Date.now()+(d.expires_in||3600)*1000,m:(d.user||{}).email||(me()||{}).m||''}));
const forget=()=>{keep('mm-login',null);H.classList.remove('user')},b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function auth(q,b){const r=await fetch(URL_+'/auth/v1/token?grant_type='+q,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw Object.assign(new Error(q),{code:r.status});const d=await r.json();save(d);H.classList.add('user');return d}
const acc=$('#acc');
if(acc){const at=s=>acc.dataset.at=s,bad=()=>{$('.err').hidden=false;play('error')},here=location.origin+location.pathname;
 $('#google').onclick=async()=>{const v=b64(crypto.getRandomValues(new Uint8Array(48))),c=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));keep('mm-v',v);location.href=URL_+'/auth/v1/authorize?'+new URLSearchParams({provider:'google',redirect_to:here,code_challenge:c,code_challenge_method:'s256',scopes:'email profile'})};
 $('#leave').onclick=()=>{const m=me();forget();at('out0');if(m)fetch(URL_+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+m.a}}).catch(()=>{})};
 const pay=s=>{const p=$('#pay'),l=((s&&s.settings&&s.settings.payment||{}).methods||[]).filter(m=>m.on);p.replaceChildren(...l.map(m=>{const d=document.createElement('div'),x=document.createElement('span'),b=document.createElement('b'),c=document.createElement('button');x.textContent=m.name;b.textContent=m.value;b.dir='ltr';x.append(b);c.textContent=p.dataset.copy;c.onclick=()=>navigator.clipboard.writeText(m.value).then(()=>{c.textContent=p.dataset.copied;setTimeout(()=>c.textContent=p.dataset.copy,1800)});d.append(x,c);return d}))};
 (async()=>{const q=new URLSearchParams(location.search),v=got('mm-v');let fresh=false;
  try{if(q.get('error')){history.replaceState(0,'',here);at('out0');return bad()}
   if(q.get('code')&&v){keep('mm-v',null);history.replaceState(0,'',here);await auth('pkce',{auth_code:q.get('code'),code_verifier:v});fresh=true}
   let m=me();if(!m)return at('out0');if(Date.now()>m.t-60000){await auth('refresh_token',{refresh_token:m.r});m=me()}
   const r=await rpc('app_account',m.a);put('mail',r.gmail);if(r.state==='licensed'){at('yes');if(fresh)play('success')}else if(r.state==='blocked')at('blocked');else{pay(await state);at('none')}
  }catch(e){if([400,401,403].includes(e.code))forget();at('out0');bad()}})()}
/* ---------- the glow that follows the mouse along the glass edges */
if(matchMedia('(hover:hover)').matches){let ev,busy;const lit=()=>{busy=0;for(const g of $$('.gl,.card')){const r=g.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,n=x>-150&&y>-150&&x<r.width+150&&y<r.height+150;g.classList.toggle('near',n);if(n){g.style.setProperty('--mx',x+'px');g.style.setProperty('--my',y+'px')}}};addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;ev=e;if(!busy){busy=1;requestAnimationFrame(lit)}},{passive:true});document.addEventListener('mouseleave',()=>$$('.near').forEach(g=>g.classList.remove('near')))}
/* ---------- counting, without knowing who: a visit, how long the page was open, and the download button. Only totals reach the server */
if(location.hostname==='madimorph.com'&&!navigator.webdriver&&!/bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent)){
 const sid=crypto.randomUUID(),hit=(w,l='',s=0)=>fetch(URL_+'/rest/v1/rpc/app_hit',{method:'POST',keepalive:true,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_what:w,p_label:l,p_secs:s,p_sid:sid})}).catch(()=>{});
 const page=location.pathname.replace(/^\/([a-z]{2}(-latn)?\/)?/,'').replace(/\/$/,'')||'home',day=new Date(Date.now()+18e6).toISOString().slice(0,10);
 const look=()=>{const q=(new URLSearchParams(location.search).get('from')||'').toLowerCase();if(q)return q;let h='';try{h=new URL(document.referrer).hostname}catch(e){return'direct'}if(h===location.hostname)return'direct';for(const[k,r]of[['google',/google\./],['bing',/bing\./],['youtube',/youtu/],['facebook',/facebook|fb\./],['instagram',/instagram/],['tiktok',/tiktok/],['discord',/discord/],['telegram',/telegram|^t\.me/],['whatsapp',/whatsapp/]])if(r.test(h))return k;return'other'};
 const src=look(),from=()=>{if(src!=='direct')keep('mm-from',src,sessionStorage);return got('mm-from',sessionStorage)||src};
 let since=0;const flush=w=>{if(!since)return;const s=Math.round((performance.now()-since)/1000);hit(w,'',Math.min(s,60));since=w==='leave'?0:performance.now()};
 const start=()=>{if(document.hidden||since)return;since=performance.now();hit('here',page+'|'+from());if(got('mm-day')!==day){keep('mm-day',day);hit('visit',from())}if(!start.seen){start.seen=1;hit('view',page)}};
 setTimeout(start,1500);setInterval(()=>{if(!document.hidden)flush('stay')},30000);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush('leave');else start()});addEventListener('pagehide',()=>flush('leave'));
 document.addEventListener('click',e=>{const a=e.target.closest('a[href*="MADI_MORPH_Setup.exe"]');if(a)hit('download',from())})}
/* the download button answers by itself: the arrow falls while the browser asks where to save, then a tick */
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="MADI_MORPH_Setup.exe"]'),i=a&&a.querySelector('svg');if(!i||a._w)return;const was=i.innerHTML;a._w=1;a.classList.add('go1');setTimeout(()=>{a.classList.remove('go1');a.classList.add('ok1');i.innerHTML='<path d="M5 12.5l4.700 4.700L19.500 7"/>';setTimeout(()=>{i.innerHTML=was;a.classList.remove('ok1');a._w=0},2600)},1100)});
