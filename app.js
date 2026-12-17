const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const paths={left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',arrow:'M3 12h17m-6-6 6 6-6 6',search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16l6 6',save:'M6 3h12v18l-6-4-6 4Z',wave:'M2 12h3l2-6 4 13 3-16 3 12 2-3h3',pause:'M9 6v12M15 6v12',play:'M7 4l12 8-12 8Z',compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-3 5-5 3 3-5Z'}
const icon=k=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const links={home:'首页',c0:categories[0],c1:categories[1],c2:categories[2],film:'海洋影像',depth:'深海漫游',all:'全部文章',about:'关于本站'}
let fav=[],h=0,b=0,timer,banner,frame,paused=motion.matches
try{fav=JSON.parse(localStorage.deepJournal||'[]')}catch{}
const ids=stories.map((x,i)=>i),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const cover=n=>`<div class="photo ${n?'':'whale'}" style="--x:${(n-1)%3*50}%;--y:${Math.floor((n-1)/3)*50}%"></div>`
const heading=(name,en,key,label='查看全部')=>`<div class="heading"><h2>${name}</h2><small>${en}</small>${key?`<a href="#${key}">${label} ${icon('arrow')}</a>`:''}</div>`
const meta=i=>`<small class="meta">${categories[stories[i][1]]}　·　${Math.max(1,Math.ceil(stories[i].join('').length/215))} 分钟阅读</small>`
const mini=i=>`<a class="mini" href="#a${i}">${cover(stories[i][0])}<div>${meta(i)}<h3>${stories[i][2]}</h3></div></a>`
const card=i=>`<a class="card" href="#a${i}">${cover(stories[i][0])}${meta(i)}<h3>${stories[i][2]}</h3><p>${stories[i][3]}</p></a>`
const grid=arr=>`<div class="grid">${arr.map(card).join('')}</div>`
const tags=()=>`<div class="tags">${[...new Set(stories.map(x=>x[4]))].map(t=>`<a href="#q/${t}">${t}</a>`).join('')}</div>`
$('#search').innerHTML=icon('search');$('#saved').innerHTML=icon('save')
$('#search').onclick=()=>{modal.showModal();$('input').select()}
$('#suggest').innerHTML='探索话题'+tags()
modal.onclick=e=>{if(e.target===modal||e.target.closest('a'))modal.close()}
$('form').onsubmit=e=>{e.preventDefault();modal.close();location.hash=$('input').value.trim()?'q/'+encodeURIComponent($('input').value.trim()):'all'}
const slogans=[['本期特辑　·　跟随座头鲸，穿越蔚蓝大洋','a0'],['互动探索　·　从海面下潜至万米深渊','depth'],['海洋影像　·　看一场无声的水下放映','film']]
function promo(n){
b=(n+3)%3
let a=$('#slogan');a.href='#'+slogans[b][1];a.innerHTML=icon('compass')+slogans[b][0]+icon('arrow')
if(!motion.matches&&a.dataset.ready)a.animate([{opacity:0},{opacity:1}],800)
a.dataset.ready=1;clearInterval(banner)
if(!motion.matches&&!paused)banner=setInterval(()=>{if(!$('#promo').matches(':hover,:focus-within'))promo(b+1)},5000)
}
$('#prev').innerHTML=icon('left');$('#next').innerHTML=icon('right');$('#prev').onclick=()=>promo(b-1);$('#next').onclick=()=>promo(b+1);promo(0)
function swipe(el,fn){let x,y;el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};el.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY))fn(Math.sign(d))}}
swipe($('#promo'),d=>promo(b+d))
let tape=[7,3,13,10,11,16].map(i=>`<a href="#a${i}">${stories[i][2]}</a>`).join('')
$('#ticker').innerHTML=`<div class="wrap"><b>${icon('wave')} 海洋快讯</b><div class="mask"><div class="track"><div>${tape}</div><div inert>${tape}</div></div></div><button id="stop" aria-label="暂停或继续自动轮播"></button></div>`
function toggle(){document.body.classList.toggle('still',paused);$('#stop').innerHTML=icon(paused?'play':'pause');$('#stop').setAttribute('aria-pressed',paused)}
toggle();$('#stop').onclick=()=>{paused=!paused;toggle();promo(b);if($('.hero'))cycle()}
function cycle(){clearInterval(timer);if(!paused&&!motion.matches)timer=setInterval(()=>{if(!document.hidden&&!$('.hero').matches(':hover,:focus-within'))slide(h+1)},6000)}
function slide(n){
h=(n+3)%3
let i=[0,4,5][h],s=stories[i]
$('.story').innerHTML=cover(s[0])+`<div class="caption"><span>封面故事</span><h1>${s[2]}</h1><p>${s[3]}</p></div>`
$('.story').href='#a'+i
$('.dots').innerHTML=[0,1,2].map(k=>`<button onclick="slide(${k})" aria-label="头图 ${k+1}" class="${k===h?'on':''}"></button>`).join('')+`<em>0${h+1}　/　03</em>`
cycle()
}
const films=['光的旅程 · 消失的颜色','深海信号 · 生物发光','水下声呐 · 探测海床']
const reel=()=>`<div class="grid">${films.map((t,i)=>`<a href="#watch/${i}" class="clip">${cover([9,2,7][i])}<span>${icon('play')} 00:15</span><h3>${t}</h3></a>`).join('')}</div>`
function home(){
main.innerHTML=`<section class="lead"><div class="hero"><a class="story"></a><div class="dots"></div><div class="ctrl"><button aria-label="上一张" onclick="slide(h-1)">${icon('left')}</button><button aria-label="下一张" onclick="slide(h+1)">${icon('right')}</button></div></div>
<aside>${heading('本期要闻','', 'all','更多')}${[1,2,7,3].map(mini).join('')}</aside></section>
<section>${heading('深度聚焦','IN FOCUS','all')}${grid([4,6,5])}</section>
<section class="dive"><div><small>INTERACTIVE　 /　 01</small><h2>海面之下，一万米</h2><p>拖动深度尺，看看最后一缕阳光在哪里消失。</p></div><a href="#depth">开始下潜 ${icon('arrow')}</a></section>
<section>${heading('海洋影像','OCEAN FILMS','film')}${reel()}</section>
<section class="grid channels">${[[15,19,16,0],[17,8,10,13],[11,14,18,9]].map((arr,n)=>`<div>${heading(categories[n],'','c'+n,'更多')}${arr.map(i=>`<a class="line" href="#a${i}">${stories[i][2]}</a>`).join('')}</div>`).join('')}</section>
<section class="pair"><div>${heading('海洋图集','GALLERY')}<div class="photos">${[8,9,11,14].map(i=>`<a href="#a${i}">${cover(stories[i][0])}<b>${stories[i][4]}</b></a>`).join('')}</div></div><div>${heading('编辑推荐','TOP 5')}${[0,13,6,17,8].map((i,n)=>`<a class="line" href="#a${i}"><strong>0${n+1}</strong>${stories[i][2]}</a>`).join('')}</div></section>
<section>${heading('探索话题','TOPICS')}${tags()}</section>`
slide(0);swipe($('.hero'),d=>slide(h+d))}
function depth(){
main.innerHTML+=`<section class="ocean"><small>OCEAN DEPTH　 /　 海洋分层示意</small><h1></h1><h2></h2><p></p><input aria-label="深度（米）" type="range" min="0" max="11000" step="10" value="150"><div class="marks">${[0,200,1000,4000,6000,11000].map(n=>`<button onclick="sink(${n})">${n} m</button>`).join('')}</div></section>`+heading('延伸阅读','READ MORE')+grid([13,2,17])
$('.ocean input').oninput=e=>sink(+e.target.value);sink(150)}
function sink(n){
let zone=n<200?0:n<1000?1:n<4000?2:n<6000?3:4
$('.ocean input').value=n;$('.ocean h1').textContent=n.toLocaleString('en-US')+' m'
$('.ocean h2').textContent=['透光层','微光层','午夜层','深渊平原水层','超深渊带'][zone]
$('.ocean p').textContent=['阳光照亮水面，浮游植物在这里进行光合作用。','剩下的微弱光线已很难支撑光合作用。','太阳光几乎消失，生物自己发出的光变得格外醒目。','细小的有机碎屑缓缓沉降，为深处送来食物。','只有少数海沟能抵达这样的深度。这里的生物适应了巨大的水压。'][zone]
$('.ocean').style.setProperty('--sea',['#098caa','#095985','#072b5c','#101439','#030819'][zone])}
function watch(i){
main.innerHTML+=`<h1>${films[i]}</h1><canvas width="1000" height="480"></canvas><div class="player"><button>暂停</button><input type="range" aria-label="进度" min="0" max="15" step=".01" value="0"><span>0 / 15 秒</span></div>`+mini([13,2,17][i])
let c=$('canvas').getContext('2d'),time=0,last=performance.now(),run=true,btn=$('.player button'),r=$('.player input')
btn.onclick=()=>{if(time>=15)time=0;run=!run;btn.textContent=run?'暂停':'播放'}
r.oninput=()=>{time=+r.value}
function draw(now){
if(run)time=Math.min(15,time+(now-last)/1000);last=now
if(time>=15){run=false;btn.textContent='重播'}
r.value=time;$('.player span').textContent=Math.floor(time)+' / 15 秒'
let g=c.createLinearGradient(0,0,0,480);g.addColorStop(0,i===1?'#05283d':'#077da0');g.addColorStop(1,'#020b21');c.fillStyle=g;c.fillRect(0,0,1000,480)
for(let j=0;j<110;j++){c.fillStyle='#c7ffff55';c.fillRect(j*217%1000,(j*97+480-time*12)%480,2,2)}
if(!i){for(let j=0;j<5;j++){c.fillStyle=['#ff6543','#ffa223','#ffe363','#46edad','#4ccfff'][j];c.fillRect(245+j*110,0,70,Math.min(time*40,[65,110,160,235,355][j]))}}
if(i===1){for(let j=0;j<22;j++){let x=j*367%900+50,y=190+Math.sin(j*8+time*.6)*140,a=Math.max(0,Math.sin(time*2+j));let f=c.createRadialGradient(x,y,0,x,y,44);f.addColorStop(0,`rgba(85,255,248,${a})`);f.addColorStop(1,'transparent');c.fillStyle=f;c.fillRect(x-44,y-44,88,88)}}
if(i===2){for(let j=0;j<=40;j++){let x=120+j*19,y=298+Math.sin(j*.24)*58,t=Math.max(0,Math.min(2,(time-j*.26)*.65));c.strokeStyle='#95f9ee55';c.beginPath();c.moveTo(500,38);c.lineTo(500+(x-500)*Math.min(1,t),38+(y-38)*Math.min(1,t));c.stroke();c.fillStyle='#ffc778';let k=1-Math.abs(t-1);c.fillRect(498+(x-500)*k,36+(y-38)*k,5,5);if(t>=1)c.fillRect(x,y,18,5)}}
c.fillStyle='white';c.textAlign='center';c.font='26px sans-serif';c.fillText([['不同颜色的光一起进入海水','红光通常更早衰减','清澈海水里，蓝光可以抵达更深处'],['深海里，许多生命能够自己发光','化学反应释放出可见光','这些光可以帮助觅食、交流或防御'],['声束从船底发出','回波带回海床的距离信息','多个测量点拼出海底剖面']][i][Math.min(2,Math.floor(time/5))],500,433)
frame=requestAnimationFrame(draw)}
frame=requestAnimationFrame(draw)}

const refs=[['座头鲸','www.fisheries.noaa.gov/species/humpback-whale'],['海洋中的光','oceanservice.noaa.gov/facts/light_travel.html'],['珊瑚','oceanservice.noaa.gov/facts/coral.html'],['海藻林','oceanservice.noaa.gov/facts/kelp.html']]
function route(){
clearInterval(timer);cancelAnimationFrame(frame);modal.close()
let [k,q]=location.hash.slice(1).split('/');k=k||'home'
try{q=decodeURIComponent(q||'')}catch{q=''}
let i=/^a\d+$/.test(k)?Number(k.slice(1)):-1,s=stories[i]
let active=s?'c'+s[1]:k==='watch'?'film':k
$('nav').innerHTML=Object.entries(links).map(([v,t])=>`<a href="#${v}" class="${active===v?'active':''}">${t}</a>`).join('')
document.body.classList.toggle('inner',k!=='home')
let title=s?s[2]:links[k]||({saved:'我的收藏',q:'搜索结果',about:'关于本站',watch:'海洋影像'})[k]||'全部文章'
document.title=title+' · 深蓝海志'
main.innerHTML=`<div class="crumb"><a href="#home">首页</a>　/　${title}</div>`
if(k==='home')home()
else if(s){
main.innerHTML+=`<article>${meta(i)}<h1>${s[2]}</h1><p class="intro">${s[3]}</p>${cover(s[0])}<small>AI 生成示意图</small>${s.slice(5).map(t=>`<p>${t}</p>`).join('')}<div class="tags"><button id="star"></button><a href="#q/${s[4]}"># ${s[4]}</a><a href="#about">参考资料</a></div></article>`+heading('继续探索','READ MORE')+grid(ids.filter(j=>j!==i&&stories[j][1]===s[1]).slice(0,3))
const star=()=>$('#star').textContent=fav.includes(i)?'已收藏 · 取消':'＋ 加入收藏'
star();$('#star').onclick=()=>{fav=fav.includes(i)?fav.filter(j=>j!==i):[i,...fav];star();try{localStorage.deepJournal=JSON.stringify(fav)}catch{}}
}else if(k==='depth')depth()
else if(k==='watch'&&films[+q])watch(+q)
else if(k==='film')main.innerHTML+=heading('海洋影像','15 秒无声科普动画')+reel()
else if(k==='about')main.innerHTML+=`<article><h1>关于深蓝海志</h1><p>一本以海洋为主题的独立数字样刊。这里的文章为科普短文，快讯为选读标题，不提供实时新闻。图片由 AI 生成，动画为原理示意，颜色、距离和时间均不代表实际测量值。</p><h2>延伸资料 · NOAA</h2>${refs.map(([t,u])=>`<a class="line" href="https://${u}" target="_blank" rel="noopener">${t} ↗</a>`).join('')}</article>`
else{
let list=k==='saved'?fav:ids.filter(j=>k==='q'?stories[j].join('').includes(q):/^c[012]$/.test(k)?stories[j][1]===+k[1]:true)
main.innerHTML+=heading(k==='q'?'“'+esc(q)+'”':title,list.length+' 篇')+(list.length?grid(list):'<p class="empty">这里暂时没有文章。<a href="#all">浏览全部文章 →</a></p>')+tags()}
scrollTo(0,0)}
window.onhashchange=route;route()


