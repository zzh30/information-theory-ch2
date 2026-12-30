'use strict';
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const shapes={
  sigma:'<path d="M19 5V3H5l8 9-8 9h14v-2"/>',
  print:'<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M18 13h.1"/><path d="M6 15h12v6H6z"/>',
  search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  book:'<path d="M12 5.6C9 3.6 5 3.4 2 4.5V20c3-1.1 7-.9 10 1 3-1.9 7-2.1 10-1V4.5c-3-1.1-7-.9-10 1.1ZM12 6v14"/>',
  question:'<path d="M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM14 2v6h5M8.5 12h7M8.5 16h5"/>',
  pen:'<path d="m15 5 4 4M4 16 17.3 2.7a1.5 1.5 0 0 1 2 0l2 2a1.5 1.5 0 0 1 0 2L8 20l-5 1zM13 21h8"/>',
  hide:'<path d="m3 3 18 18M10.3 5.4a10 10 0 0 1 1.7-.15c6.5 0 10 6.75 10 6.75a17 17 0 0 1-2.9 3.75M6.2 7.2A17 17 0 0 0 2 12s3.5 6.75 10 6.75c2 0 3.9-.7 5.6-1.7M10 10a3 3 0 0 0 4 4"/>',
  show:'<path d="M2 12s3.5-6.75 10-6.75S22 12 22 12s-3.5 6.75-10 6.75S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  bulb:'<path d="M9 18h6M10 21h4M9 15.5c0-2-3.5-2.7-3.5-7a6.5 6.5 0 0 1 13 0c0 4.3-3.5 5-3.5 7Z"/>',
  star:'<path d="m12 2.6 2.95 6 6.6.96-4.78 4.66 1.13 6.58L12 17.7l-5.9 3.1 1.13-6.58-4.78-4.66 6.6-.96Z"/>',
  circle:'<circle cx="12" cy="12" r="9.2"/>',
  active:'<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="4.7" fill="currentColor" stroke="none"/>',
  mastered:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="m7.4 12.4 3 3 6.4-6.7" stroke="white" stroke-width="2.2"/>',
  check:'<circle cx="12" cy="12" r="9.4"/><path d="m7.7 12.3 2.9 2.9 5.8-6.1"/>',
  list:'<path d="M3 5h.2M3 12h.2M3 19h.2M8 5h13M8 12h13M8 19h13"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  storage:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>'
};
function icon(name,fill=false,cls=''){
  return `<svg class="ic ${cls}" aria-hidden="true" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
$$('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)));

// Parametric curves are drawn in depth order. The dot grid fades out at the left edge.
function mesh(){
  const point=(u,v)=>{
    const x=-42+u*570-v*94;
    const y=111+38*v-98*Math.exp(-Math.pow((u-.705-.055*v)/.155,2))*Math.exp(-.91*v*v)
      -33*Math.exp(-Math.pow((u-.26+.19*v)/.18,2))+16*Math.cos(11*u+3.8*v+.2);
    return [x,y].map(n=>n.toFixed(1));
  };
  const path=(pts)=>'M'+pts.map(c=>c.join(' ')).join('L');
  const series=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  let svg=`<svg viewBox="0 0 480 154" preserveAspectRatio="none">
  <defs><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r=".86" fill="#6493f9" opacity=".4"/></pattern>
  <linearGradient id="ribbon" gradientTransform="rotate(90)"><stop stop-color="#3575fc" stop-opacity=".3"/><stop offset=".78" stop-color="#a4c9ff" stop-opacity=".34"/><stop offset="1" stop-color="#699aff" stop-opacity=".1"/></linearGradient>
  </defs><rect width="480" height="154" fill="url(#dots)"/>`;
  let back=series(125,u=>point(u,-.77));
  svg+=`<path d="${path(back)} L575 180H-110 Z" fill="url(#ribbon)"/>`;
  for(let j=0;j<=35;j++){
    const v=-.77+1.81*j/35;
    svg+=`<path d="${path(series(98,u=>point(u,v)))}" fill="none" stroke="${j<20?'#2265f1':'#3d7ef3'}" stroke-width="${j%7===0?1.12:.79}" opacity="${.35+.24*Math.sin(j/35*3)}"/>`;
  }
  for(let j=0;j<65;j++){
    svg+=`<path d="${path(series(28,t=>point(j/64,-.77+t*1.81)))}" fill="none" stroke="#488afa" stroke-width=".75" opacity=".39"/>`;
  }
  for(const [u,v] of [[.44,.055],[.68,-.05],[.907,.62],[.54,-.62]]){
    const [x,y]=point(u,v);
    svg+=`<circle cx="${x}" cy="${y}" r="4.6" fill="#326ff7" stroke="#f4faff" stroke-width="1.6"/>`;
  }
  return svg+'</svg>';
}
$('.mesh').innerHTML=mesh();

const venn=`<figure class="diagram">
<svg viewBox="0 0 460 290" role="img" aria-label="熵韦恩图。左右两个圆各为 0.918 比特，左右独有部分各为三分之二，交集为 0.252，比特总量约 1.585。" text-anchor="middle" font-size="17" fill="#19315e">
<circle cx="166" cy="142" r="110" fill="#e2ebff" stroke="#5889f6" stroke-width="1.8"/>
<circle cx="294" cy="142" r="110" fill="#35cfa4" fill-opacity=".17" stroke="#24ae92" stroke-width="1.8"/>
<g font-weight="600"><text x="133" y="23" fill="#2055cd">H(X) ≈ 0.918</text><text x="327" y="23" fill="#0c7967">H(Y) ≈ 0.918</text></g>
<g font-style="italic" font-family="Georgia,serif" font-size="19"><text x="123" y="135">H(X | Y)</text><text x="230" y="135">I(X; Y)</text><text x="337" y="135">H(Y | X)</text></g>
<g font-weight="600"><text x="123" y="164">2/3</text><text x="230" y="164">≈ 0.252</text><text x="337" y="164">2/3</text></g>
<text x="230" y="282">H(X, Y) ≈ 1.585 bit</text></svg></figure>`;
const mapExample=`<div class="mapbox"><svg role="img" aria-label="等概率的负一和一，经指数变换后仍有两个不同输出，经余弦变换后合并成一个输出" viewBox="0 0 436 174" text-anchor="middle" fill="#1b3762" font-size="16"><path d="M218 8v158" stroke="#d3e0f7"/><g font-family="Georgia,serif" font-size="20" font-style="italic"><text x="108" y="27">Y = 2<tspan dy="-7" font-size="13">X</tspan></text><text x="328" y="27">Y = cos X</text></g><g stroke="#5484ec" stroke-width="2" fill="none"><path d="M62 60H150M62 110H150M282 60C322 60 319 85 363 85M282 110C322 110 319 85 363 85"/></g>
${[[44,60,'−1'],[44,110,'1'],[168,60,'1/2'],[168,110,'2'],[264,60,'−1'],[264,110,'1'],[380,85,'cos 1']].map(([x,y,l])=>`<rect x="${x-28}" y="${y-17}" width="56" height="34" rx="9" fill="white" stroke="#a3bff9"/><text x="${x}" y="${y+5}">${l}</text>`).join('')}<text x="108" y="158" fill="#285bcc">仍有 2 种，熵为 1</text><text x="328" y="158" fill="#285bcc">合成 1 种，熵为 0</text></svg></div>`;
function binary(p){return p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p)}
function experiment(value=50){
  let points=Array.from({length:201},(_,i)=>[30+i*1.4,144-binary(i/200)*117].join(',')).join(' ');
  return `<figure class="experiment"><div class="values"><span>概率 <b class="px"></b></span><span>二元熵 <b class="hx"></b></span></div>
  <svg viewBox="0 0 330 174" role="img" aria-label="二元熵曲线，概率为二分之一时熵达到最大值一比特">
  <path d="M30 27H310M30 85.5H310M170 27V144" fill="none" stroke="#c0d1f1" stroke-dasharray="4 3"/>
  <path d="M30 15V144H316" fill="none" stroke="#96abcd"/>
  <polygon points="${points}" fill="#dfeaff" opacity=".7"/>
  <polyline points="${points}" fill="none" stroke="#356af3" stroke-width="2.6"/>
  <line class="probe" y1="144" stroke="#3661c8" stroke-dasharray="4 3"/>
  <circle class="dot" fill="#225ae7" stroke="white" stroke-width="2" r="6"/>
  <g font-size="13" fill="#4d668c" text-anchor="middle"><text x="30" y="164">0</text><text x="170" y="164">0.5</text><text x="310" y="164">1</text><text x="14" y="31">1</text><text x="14" y="90">0.5</text></g></svg>
  <input aria-label="调整概率 p，查看二元熵" type="range" min="0" max="100" value="${value}" step="1"></figure>`;
}
const guesses=`<div class="guessbox">
  <div class="guess-title">试一试，每列选一个你猜的 X</div>
  <div class="guess-grid">
    <div>X</div><div>a</div><div>b</div><div>c</div>
    ${[1,2,3].map(x=>`<div>${x}</div>`+[1,2,3].map(y=>`<button aria-label="当 Y 为 ${'abc'[y-1]} 时猜 ${x}" data-y="${y}" data-x="${x}" aria-pressed="${x===1}">${x===y?'1/6':'1/12'}</button>`).join('')).join('')}
  </div>
  <div class="guess-result" role="status"></div>
</div>`;
function wireGuesses(){
  $$('.guessbox').forEach(box=>{
    const result=box.querySelector('.guess-result');
    function update(){
      const score=[...box.querySelectorAll('[aria-pressed=true]')].reduce((s,b)=>s+(b.dataset.x===b.dataset.y?2:1),0);
      result.textContent='猜对的概率为 '+score+'/12，错误率为 '+(12-score)+'/12。'+(score===6?'已达到最小错误率。':'');
    }
    box.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      box.querySelectorAll('button[data-y="'+b.dataset.y+'"]').forEach(a=>a.setAttribute('aria-pressed',a===b));
      update();
    });
    update();
  });
}

function wireExperiments(){
  wireGuesses();
  $$('.experiment').forEach(el=>{
    const slider=el.querySelector('input');
    slider.oninput=()=>{
      const p=slider.value/100,h=binary(p),x=30+p*280,y=144-117*h;
      el.querySelector('.px').textContent='p = '+p.toFixed(2);
      el.querySelector('.hx').textContent=h.toFixed(3)+' bit';
      slider.setAttribute('aria-valuetext','概率 '+p.toFixed(2)+'，熵 '+h.toFixed(3)+' 比特');
      const c=el.querySelector('.dot'),line=el.querySelector('.probe');
      c.setAttribute('cx',x);c.setAttribute('cy',y);
      line.setAttribute('x1',x);line.setAttribute('x2',x);line.setAttribute('y2',y);
    };
    slider.oninput();
  });
}
function math(src,displayMode=false){
  return katex.renderToString(src,{displayMode,throwOnError:true,trust:false,strict:'error'});
}
// Input is authored locally, with single-line tables and KaTeX snippets.
function inline(text){
  return text.split(/(\$[^$]+\$)/g).map((s,i)=>i%2?'<span class="inline">'+math(s.slice(1,-1))+'</span>':s.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')).join('');
}
function format(raw,number=true){
  let step=0;
  return raw.trim().split('\n').map(l=>{
    const s=l.trim();
    if(!s)return '';
    if(s==='[[venn]]')return venn;
    if(s==='[[map]]')return mapExample;
    if(s==='[[entropy]]')return experiment();
    if(s.startsWith('### '))return '<h3>'+(number?'<span class="step">'+(++step)+'</span>':'')+inline(s.slice(4))+'</h3>';
    if(s.startsWith('<table'))return '<div class="table-box">'+inline(s)+'</div>';
    if(s.startsWith('$$')&&s.endsWith('$$'))return '<div class="eq">'+math(s.slice(2,-2),true)+'</div>';
    return '<p>'+inline(s)+'</p>';
  }).join('');
}
function solution(q,version){
  let s=format(q[version]);
  if(version==='detail' && q.n===2)s+=mapExample;
  if(version==='detail' && q.n===32)s=s.replace('<h3><span class="step">2</span>',guesses+'<h3><span class="step">2</span>');
  if(version==='detail' && q.n===38)s+=experiment(50);
  if(version==='detail' && q.n===24)s+=experiment(25);
  return s;
}
function fitMath(){
  $$('.eq').forEach(el=>{
    if(!el.clientWidth)return;
    const display=el.querySelector('.katex-display');
    display.style.fontSize='';
    const ratio=(el.clientWidth-2)/display.offsetWidth;
    if(ratio<.995)display.style.fontSize=Math.max(.82,ratio-.01)+'em';
    if(el.scrollWidth>el.clientWidth+2){
      el.tabIndex=0;
      el.setAttribute('aria-label','较长公式，可左右滚动');
    }else{el.removeAttribute('tabindex');el.removeAttribute('aria-label')}
  });
}
const reference=String.raw`### 熵与信息量
概率越小，看到它就越意外。概率为 $p$ 的结果带来 $-\log_2 p$ 比特信息。把各结果的信息量按概率加权，就得到熵。
$$H(X)=-\sum_x p(x)\log_2 p(x).$$
约定 $0\log 0=0$。有 $m$ 个可能结果时，$0\le H(X)\le\log_2 m$。结果确定时为零，等概率时取最大值。
### 二元熵
只有两种可能，概率为 $p$ 和 $1-p$。拖动滑块，观察两种结果的概率越来越接近时，熵怎样变化。
$$h(p)=-p\log_2 p-(1-p)\log_2(1-p).$$
[[entropy]]
### 条件熵与链式法则
已知 $Y$ 后，猜 $X$ 还剩多少不确定性？先算每种 $Y$ 下的熵，再按 $Y$ 的概率平均。
$$H(X\mid Y)=\sum_y P(y)H(X\mid Y=y).$$
描述一对结果，可以先说一个，再补上另一个。
$$\begin{aligned} H(X,Y)&=H(X)+H(Y\mid X)\\&=H(Y)+H(X\mid Y).\end{aligned}$$
若 $Y=g(X)$，则 $H(Y\mid X)=0$，从而 $H(Y)\le H(X)$。若还能反推，等号成立。
### 互信息与条件互信息
知道一个变量，平均能少猜多少？把知道前后的熵相减。
$$\begin{aligned}I(X;Y)&=H(X)-H(X\mid Y)\\&=H(Y)-H(Y\mid X)\\&=H(X)+H(Y)-H(X,Y).\end{aligned}$$
$I(X;Y)\ge0$，且等号成立当且仅当二者独立。
$$I(X;Y\mid Z)=H(X\mid Z)-H(X\mid Y,Z).$$
### 相对熵
用 $q$ 代替真实分布 $p$ 时，平均多付出的信息量为
$$D(p\|q)=\sum_{x:p(x)>0}p(x)\log_2\frac{p(x)}{q(x)}\ge0.$$
仅当 $p=q$ 时取等。若 $p(x)>0$ 而 $q(x)=0$，结果为正无穷。通常交换顺序会改变结果。
### 数据处理不等式
若 $X\to Y\to Z$ 是马尔可夫链，给定 $Y$ 后，$Z$ 的分布与 $X$ 无关。后续处理不会增加关于 $X$ 的信息。
$$I(X;Z)\le I(X;Y).$$
### Fano 不等式
根据 $Y$ 猜有 $m\ge2$ 种可能的 $X$。若估计值也在这 $m$ 种里，记错误率为 $P_e$。先说对错，错了再从其余 $m-1$ 个里选。
$$H(X\mid Y)\le h(P_e)+P_e\log_2(m-1).$$
教材的较宽松版本把 $m-1$ 换成 $m$，两式的应用见 2.32。`;

const key='info-ch2-v1';
let state={saved:[],mastered:[],version:'exam',practice:false,last:2};
try{
  const memory=JSON.parse(localStorage.getItem(key));
  if(memory && ['exam','detail'].includes(memory.version)&& Array.isArray(memory.saved)&&Array.isArray(memory.mastered))Object.assign(state,memory);
}catch{}
function store(){
  try{localStorage.setItem(key,JSON.stringify(state))}
  catch{$('#storage').textContent='浏览器限制存储，进度仅本次有效'}
}
const fromURL=()=>questions.find(q=>location.hash==='#2.'+q.n);
let current=fromURL()||questions.find(q=>q.n===state.last)||questions[0];
let filter='all', visible=!state.practice;
let timer;
function toast(msg){
  const box=$('#toast');box.textContent=msg;box.hidden=false;
  clearTimeout(timer);
  timer=setTimeout(()=>box.hidden=true,2200);
}
const norm=t=>t.toLowerCase().replace(/\s+/g,'');
const names={
  2:'指数函数 余弦 函数的熵',4:'函数熵',6:'异或',8:'抽样',10:'有效字母表',
  12:'韦恩图 venn',14:'和的熵',16:'瓶颈',18:'棒球 世界大赛',20:'游程长度',
  22:'逻辑顺序 Jensen 詹森',24:'积分 二元熵',26:'KL散度',28:'混合',
  30:'几何分布',32:'Fano 法诺错误概率',34:'初始条件',36:'相对熵 对称 KL散度',
  38:'提问 二元熵',40:'离散熵',42:'比较大小',44:'三面硬币',46:'香农 归一化 唯一性',48:'停时 停止时间'
};
const includes=(q,query)=>{
  if(!query)return true;
  if(/^\d+(\.\d*)?$/.test(query))return query.includes('.')?('2.'+q.n).startsWith(query):String(q.n).startsWith(query);
  return norm([q.title,q.topic,q.question,q.exam,names[q.n]].join(' ')).includes(query);
};
function matched(){
  const query=norm($('#find').value).replaceAll('。','.');
  return questions.filter(q=>(filter==='all'||(filter==='left'?!state.mastered.includes(q.n):state.saved.includes(q.n)))&&includes(q,query));
}
function adjustIndex(){
  const list=$('#list'),el=$('.item[aria-current]');
  if(!el||!list.clientHeight)return;
  const {top,bottom}=el.getBoundingClientRect(),bounds=list.getBoundingClientRect();
  if(top<bounds.top||bottom>bounds.bottom)list.scrollTop+=(top-bounds.top)-list.clientHeight*.4;
}
function renderList(ensure=false){
  const items=matched();
  $('#progress-count').textContent=state.mastered.length;
  $('progress').value=state.mastered.length;
  $('#mobile-count').textContent='已掌握 '+state.mastered.length+' / 24';
  $$('.filter button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter));
  $('#list').innerHTML=items.map(q=>{
    const active=q===current,done=state.mastered.includes(q.n),saved=state.saved.includes(q.n);
    return `<a class="item${done?' done':''}" href="#2.${q.n}" data-n="${q.n}" ${active?'aria-current="page"':''}>
      <span class="num">2.${q.n}</span><span class="name">${q.title}</span><span class="state" aria-label="${done?'已掌握':'未掌握'}${saved?'，已收藏':''}">${saved?icon('star',true,'saved'):''}${icon(done?'mastered':active?'active':'circle')}</span></a>`;
  }).join('')||'<div class="empty">'+($('#find').value?'没有找到相关题目':filter==='saved'?'还没有收藏。<br>在题目旁点星标即可收藏。':'24 道题都已掌握')+'<button id="clear">查看全部题目</button></div>';
  if(ensure)adjustIndex();
  renderControls();
}
function neighbor(delta){
  const list=matched();
  return delta>0?list.find(q=>q.n>current.n):list.filter(q=>q.n<current.n).at(-1);
}
function renderControls(){
  const saved=state.saved.includes(current.n),done=state.mastered.includes(current.n);
  $('#save').setAttribute('aria-pressed',saved);
  $('#save').innerHTML=icon('star',saved)+(saved?'已收藏':'收藏');
  $('#master').setAttribute('aria-pressed',done);
  $('#master').innerHTML=icon(done?'mastered':'check')+(done?'已掌握':'标记掌握');
  const prev=neighbor(-1),next=neighbor(1);
  $('#prev').disabled=!prev;
  $('#prev').title=prev?'2.'+prev.n+' '+prev.title:'已是第一题';
  $('#next').textContent=next?'下一题':'回到首题';
  $('#next').disabled=!next&&matched().length<2;
  $('#next').title=next?'2.'+next.n+' '+next.title:'已到末题';
  $('#practice').setAttribute('aria-checked',state.practice);
}
function drawAnswer(){
  $('#solution').hidden=!visible;
  $('#blind').hidden=visible;
  for(const el of $$('.tabs button'))el.setAttribute('aria-pressed',el.id===state.version);
  $('#answer').innerHTML=visible?solution(current,state.version):'';
  $('#tip').innerHTML=visible?format(current.tip):'';
  wireExperiments();
  requestAnimationFrame(fitMath);
}
function render(scrollTop=false){
  state.last=current.n;
  document.title='2.'+current.n+' '+current.title+' · 信息论复习册';
  $('#qn').textContent='2.'+current.n;
  $('#qt').textContent=current.title;
  $('#topic').textContent=current.topic;
  $('#page').innerHTML=icon('book')+'教材第 '+current.page+' 页';
  $('#question').innerHTML=format(current.question);
  visible=!state.practice;
  drawAnswer();renderList(true);store();
  if(scrollTop){window.scrollTo(0,0);$('h1').focus({preventScroll:true})}
}
function go(q){
  if(!q)return;
  closeNav();
  if(q!==current){
    history.pushState(null,'','#2.'+q.n);
    current=q;
    render(true);
  }else{window.scrollTo(0,0)}
}
window.addEventListener('popstate',()=>{
  current=fromURL()||questions[0];render(true);
});
function toggle(k){
  const a=state[k],i=a.indexOf(current.n);
  if(i>=0)a.splice(i,1);else a.push(current.n);
  store();renderList();
  toast(k==='saved'?(i<0?'已加入收藏':'已取消收藏'):(i>=0?'已取消掌握标记':a.length===24?'本章 24 题已全部掌握':'已掌握 '+a.length+' / 24 题'));
}
$('#save').onclick=()=>toggle('saved');
$('#master').onclick=()=>toggle('mastered');
$('#next').onclick=()=>go(neighbor(1)||matched()[0]);
$('#prev').onclick=()=>go(neighbor(-1));
$('#practice').onclick=()=>{
  state.practice=!state.practice;visible=!state.practice;
  renderControls();drawAnswer();store();
  toast(state.practice?'自测已开启，切换题目时会隐藏解答':'自测已关闭');
};
$('#reveal').onclick=()=>{visible=true;drawAnswer();$('#'+state.version).focus({preventScroll:true})};
$('#hide').onclick=()=>{visible=false;drawAnswer();$('#reveal').focus({preventScroll:true})};
for(const b of $$('.tabs button'))b.onclick=()=>{
  if(state.version!==b.id){state.version=b.id;drawAnswer();store()}
};
for(const b of $$('.filter button'))b.onclick=()=>{
  filter=b.dataset.filter;renderList();$('#list').scrollTop=0;
};
$('#find').oninput=()=>{renderList();$('#list').scrollTop=0};
$('#find').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go(matched()[0])};
$('#list').onclick=e=>{
  const a=e.target.closest('a');
  if(a){
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    e.preventDefault();go(questions.find(q=>q.n===+a.dataset.n));
  }else if(e.target.id==='clear'){
    $('#find').value='';filter='all';renderList(true);
  }
};
const mobile=matchMedia('(max-width:820px)');
function openNav(){
  if(!mobile.matches)return;
  document.body.classList.add('menu-open');$('#veil').hidden=false;
  $('#reader').inert=true;$('#top').inert=true;
  $('#close-nav').focus();adjustIndex();
}
function closeNav(){
  if(!document.body.classList.contains('menu-open'))return;
  document.body.classList.remove('menu-open');$('#veil').hidden=true;
  $('#reader').inert=false;$('#top').inert=false;
  $('#mobile-index').focus({preventScroll:true});
}
$('#menu').onclick=$('#mobile-index').onclick=openNav;
$('#close-nav').onclick=$('#veil').onclick=closeNav;
mobile.addEventListener('change',()=>{closeNav();adjustIndex()});
$('#formulas').onclick=()=>{
  if(!$('#sheet-content').innerHTML)$('#sheet-content').innerHTML=format(reference,false);
  $('#sheet').showModal();wireExperiments();fitMath();
};
for(const b of $$('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const el of $$('dialog'))el.onclick=e=>{
  if(e.target===el){
    const b=el.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)el.close();
  }
};
document.addEventListener('keydown',e=>{
  if($('dialog[open]')||e.metaKey||e.altKey||e.ctrlKey||e.isComposing)return;
  if(e.key==='Escape'){closeNav();if(document.activeElement===$('#find'))$('#find').blur();return}
  if(e.target.tagName==='INPUT')return;
  if(e.key==='/'){e.preventDefault();openNav();$('#find').focus();return}
  if(document.body.classList.contains('menu-open')||e.target.closest('.eq,.table-box'))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    const q=neighbor(e.key==='ArrowRight'?1:-1);
    if(q){e.preventDefault();go(q)}
  }
});
$('#print').onclick=()=>{
  $('#filtered-label').hidden=!matched().length;
  $('input[name=range][value=one]').checked=true;
  $('input[name=contents][value='+(visible?state.version:'none')+']').checked=true;
  $('#print-box').showModal();
};
function prepPrint(scope,contents){
  const arr=scope==='all'?questions:scope==='one'?[current]:matched();
  $('#printable').innerHTML=arr.map(q=>{
    const sections=(contents==='both'?['exam','detail']:contents==='none'?[]:[contents]);
    return `<article class="print-item ${contents==='exam'||contents==='none'?'compact':''}"><div class="print-meta">信息论复习册　·　第二章偶数题　 /　教材第 ${q.page} 页　 /　默认以 2 为底，单位为 bit</div>
    <h1><span>2.${q.n}</span>${q.title}</h1><div class="text question">${format(q.question)}</div>
    ${sections.map(k=>'<h2>'+(k==='exam'?'考场简写':'基础讲解')+'</h2><div class="text">'+solution(q,k)+'</div>').join('')}
    ${sections.length?'<div class="text print-tip">'+format(q.tip)+'</div>':''}</article>`;
  }).join('');
  document.body.classList.add('prepared');wireExperiments();
}
$('#print-go').onclick=async()=>{
  const b=$('#print-go');b.disabled=true;
  try{
    prepPrint($('input[name=range]:checked').value,$('input[name=contents]:checked').value);
    $('#print-box').close();
    await document.fonts.ready;
    window.print();
  }finally{b.disabled=false}
};
window.addEventListener('afterprint',()=>{
  document.body.classList.remove('prepared');$('#printable').innerHTML='';
});
let raf;
window.addEventListener('resize',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(fitMath)});
document.fonts.addEventListener('loadingdone',fitMath);
if(!fromURL())history.replaceState(null,'','#2.'+current.n);
render();
document.fonts.ready.then(fitMath);

