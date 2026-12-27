
const data={"types": [["妇科炎症", 57.0], ["性早熟", 18.2], ["生长发育咨询", 10.2], ["妇科检查", 5.6], ["月经紊乱", 4.5], ["其他内分泌问题", 1.6], ["生殖器创伤", 0.9], ["手淫综合征", 0.9], ["生殖道畸形", 0.7], ["卵巢和生殖器肿瘤", 0.5]], "ages": [["0-6岁", 50315], ["7-9岁", 26478], ["10-18岁", 20459]], "years": ["2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018"], "allVisits": [7000, 8500, 6000, 5000, 5500, 14000, 15500, 17500, 21500, 20800, 23200, 23500, 26500], "firstVisits": [4500, 4600, 3500, 3000, 3800, 7800, 8200, 8800, 10200, 9500, 11200, 10800, 12000], "regions": [["北京市", "24"], ["天津市", "18"], ["河北省", "8"], ["山西省", "11"], ["内蒙古自治区", "11"], ["辽宁省", "4"], ["吉林省", ""], ["黑龙江省", "7"], ["上海市", "8"], ["江苏省", "30"], ["浙江省", "29"], ["安徽省", "17"], ["福建省", "43"], ["江西省", "26"], ["山东省", "33"], ["河南省", "8"], ["湖北省", "20"], ["湖南省", "11"], ["广东省", "13"], ["广西壮族自治区", "7"], ["海南省", "4"], ["重庆市", "6"], ["四川省", "11"], ["贵州省", "9"], ["云南省", "12"], ["西藏自治区", "3"], ["陕西省", "7"], ["甘肃省", "5"], ["青海省", "5"], ["宁夏回族自治区", "2"], ["新疆维吾尔自治区", "12"], ["台湾省", ""], ["香港特别行政区", ""], ["澳门特别行政区", ""]], "tips": [["外阴白斑硬化", "即外阴硬化性苔藓（Vulvar Lichen Sclerosus, VLS），是一种慢性炎症性非瘤样皮肤病变，主要累及外阴及肛周皮肤黏膜，以萎缩变薄、色素脱失和瘙痒为特征，还会导致排尿困难等。"], ["小海扶手术", "即“海扶刀”技术（高强度聚焦超声消融手术，HIFU），是一种无创治疗技术，利用超声波穿透人体组织后精准聚焦于病灶，通过瞬间高温（60℃~100℃）使病变组织发生凝固性坏死，再经人体自然代谢吸收，从而消除病灶。"], ["鸭嘴钳", "学名叫阴道窥器，医生在检查时会将鸭嘴钳插入阴道内，然后慢慢旋转杆子，使两侧的金属片分开，从而扩张阴道，以便进行检查。"], ["棉签", "多用于妇科检查擦拭分泌物、会阴清洁用。"], ["双合诊/三合诊", "双合诊：检查者戴无菌手套，一手两指或一指放入阴道，另一手在腹部配合检查。三合诊类似，以一手食指伸入阴道，中指伸入直肠，另一手位于腹部检查。"], ["TCT检查（液基薄层细胞检测）", "是一种宫颈癌细胞学检查技术。检查时将刷子平行插入子宫颈内，直到刷子最下面的刷毛暴露在子宫颈外为止。用手轻轻固定，向同一方向旋转3-5圈。"], ["阴超探头", "阴式彩超，全称经阴道超声检查，是一种将高频超声探头经阴道置入以观察盆腔器官的影像学技术。相较于传统腹部超声，其图像分辨率更高且无需憋尿，适用于已婚或有性生活女性。"], ["尿液检查", "尿液检查，是医学的一种检测方式。包括尿常规分析、尿液中有形成分检测、蛋白成分定量测定、尿酶测定等。女性尿道口和阴道口挨的非常近，有些妇科炎症会合并到尿路感染，所以有时一起检查。"]]};
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const count=n=>n.toLocaleString('zh-CN');
const nav=$$('nav a'),chapters=$$('main>section');
function observeValue(el,fn){
 el.addEventListener('focus',fn);
 el.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')fn()})
}
function select(nodes,i){nodes.forEach((el,k)=>el.classList.toggle('highlight',k===i))}
$('#menu').onclick=()=>$('#toc').showModal();
for(const d of $$('dialog')){
 $('.close',d).onclick=()=>d.close();
 d.addEventListener('click',e=>{
  if(e.target!==d)return;
  let r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 })
}
nav.forEach(a=>a.onclick=()=>$('#toc').close());
let activePart=-1;
function update(){
 const h=innerHeight;
 const part=chapters.reduce((v,x,i)=>x.getBoundingClientRect().top<h*.27?i:v,0);
 if(activePart!==part){
  activePart=part;
  nav.forEach((a,i)=>i===part?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  $('#current').textContent=nav[part].lastChild.textContent;
  $('.track output').textContent='0'+(part+1);
  $$('.track a').forEach((a,i)=>i===part?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 $('.mast').classList.toggle('light',$('#part5').getBoundingClientRect().top<65);
 $('#progress').style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-h))+')';
 scrollStory(h);
 printRecord();

}
let pending=false;
function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update()})}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
addEventListener('load',schedule);document.fonts.ready.then(schedule);
if(window.IntersectionObserver){
 document.body.classList.add('motion');
 const show=new IntersectionObserver(list=>list.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('shown');show.unobserve(e.target)}
 }),{rootMargin:'0px 0px -4% 0px'});
 $$('.fade').forEach(el=>show.observe(el));
 const film=$('video');
 const playback=new IntersectionObserver(([item])=>{
  if(item.intersectionRatio>.56&&!film.ended&&!reduce.matches){
   if(!film.dataset.started){film.muted=true;film.dataset.started='1'}
   film.play().catch(()=>{})
  }else if(!item.isIntersecting)film.pause()
 },{threshold:[0,.56]});
 playback.observe(film)
}else $$('.fade').forEach(el=>el.classList.add('shown'));
// 图表中的比例、年龄分组和年度序列均沿用原作。
const palette=['#376a93','#569fd2','#83c6ec','#96a7d5','#6782be','#718499','#43999f','#8eb5b4','#c5cbd5','#d7c788'];
function donut(){
 const keys=$('.keys'),svg=$('.donut svg'),total=data.types.reduce((s,d)=>s+d[1],0);
 let offset=0;
 data.types.forEach(([name,value],i)=>{
  const ratio=value/total*100;
  svg.insertAdjacentHTML('beforeend','<circle transform="rotate(-90 120 120)" cx="120" cy="120" r="86" fill="none" pathLength="100" stroke="'+palette[i]+'" stroke-width="40" stroke-dasharray="'+ratio+' '+(100-ratio)+'" stroke-dashoffset="'+(-offset)+'"/>');
  offset+=ratio;
  keys.insertAdjacentHTML('beforeend','<div tabindex="0" style="--key:'+palette[i]+';--value:'+value+'%">'+name+'<span>'+value.toFixed(1)+'%</span></div>')
 });
 const circles=$$('circle',svg),buttons=$$('div',keys);
 function highlight(i){
  const [title,val]=data.types[i];$('.donut output').innerHTML=title+'<strong>'+val.toFixed(1)+'%</strong>';
  select(buttons,i);circles.forEach((c,j)=>c.style.strokeWidth=i===j?'51':'40')
 }
 buttons.forEach((b,i)=>{observeValue(b,()=>highlight(i));observeValue(circles[i],()=>highlight(i))});
 keys.draw=highlight;highlight(0)
}
function bars(){
 const total=data.ages.reduce((s,d)=>s+d[1],0);
 const buttons=data.ages.map(([age,value],i)=>{
  const b=document.createElement('div');b.tabIndex=0;
  b.innerHTML=count(value)+'<i style="height:'+value/660+'%;--key:'+palette[i]+'"></i>'+age;
  $('.bars').append(b);observeValue(b,()=>highlight(i));return b
 });
 function highlight(i){
  const [age,value]=data.ages[i];select(buttons,i);
  $('#ages output').textContent=age+'　'+count(value)+' 人，占 '+(value*100/total).toFixed(1)+'%'
 }
 $('.bars').draw=highlight;highlight(0)
}
function visits(){
 const svg=$('.lines svg'),keys=$$('.lineKeys span'),values=[data.allVisits,data.firstVisits],colors=['#9fcfee','#5686bc'];
 const x=i=>57+31.1*i,y=n=>224-n/150;
 let html='',year=12;
 for(let v=0;v<=30000;v+=5000){
  html+='<path stroke="#343536" d="M57 '+y(v)+'H430"/><text x="49" y="'+(y(v)+4)+'" fill="#d0d2d4" text-anchor="end">'+count(v)+'</text>'
 }
 data.years.forEach((v,i)=>{if(!(i%2))html+='<text x="'+x(i)+'" y="248" text-anchor="middle" fill="#d0d2d4">'+v+'</text>'});
 html+='<path class="marker" d="M0 18V224" stroke="#ddd" stroke-dasharray="3 4"/>';
 values.forEach((arr,k)=>{
  keys[k].style.setProperty('--key',colors[k]);
  html+='<g class="series" fill="'+colors[k]+'"><polyline stroke="'+colors[k]+'" stroke-width="2.8" fill="none" points="'+arr.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>'+arr.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4"/>').join('')+'</g>'
 });
 svg.innerHTML=html;svg.style.font='16px var(--brush)';
 const groups=$$('.series',svg);
 groups.forEach(g=>{const hint=$('polyline',g).cloneNode();hint.setAttribute('class','future');hint.setAttribute('stroke-width','1.7');g.append(hint)});
 svg.setAttribute('tabindex','0');svg.setAttribute('role','slider');
 svg.setAttribute('aria-valuemin','2006');svg.setAttribute('aria-valuemax','2018');
 function render(i){
  year=clamp(i,0,12);
  $('.marker',svg).setAttribute('transform','translate('+x(year)+',0)');
  let label=data.years[year]+' 年';
  groups.forEach((g,k)=>{
   
   $$('circle',g).forEach((c,n)=>{c.setAttribute('r',n===year?7:3.5);c.classList.toggle('future',n>year)});
   $('polyline',g).style.clipPath='inset(0 '+(100-100*(x(year)+1)/450)+'% 0 0)';
   label+='　'+(k?'首次 ':'全部 ')+count(values[k][year])+' 人'
  });
  $('#visits output').textContent=label;svg.setAttribute('aria-valuenow',data.years[year]);svg.setAttribute('aria-valuetext',label)
 }
 svg.onpointermove=svg.onpointerdown=e=>{const r=svg.getBoundingClientRect();render(Math.round(((e.clientX-r.left)*450/r.width-57)/31.1))};
 svg.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();render(year+(e.key==='ArrowLeft'?-1:1))}};
 svg.draw=render;render(year)
}
function regions(){
 const grid=[
 '.........黑',
 '.....蒙...吉',
 '新....冀京津辽.',
 '.青甘宁晋豫鲁...',
 '.藏川陕鄂皖苏沪..',
 '..渝黔湘赣浙...',
 '..云桂粤闽台...',
 '...琼澳港....'
 ];
 const codes='京津冀晋蒙辽吉黑沪苏浙皖闽赣鲁豫鄂湘粤桂琼渝川贵云藏陕甘青宁新台港澳'.replace('贵','黔');
 const colors=['#c0dbe3','#9ac3d9','#78afce','#518db7','#3e76a6','#305b8b','#203e64'];
 const buttons=data.regions.map(([name,n],i)=>{
  const code=codes[i],row=grid.findIndex(r=>r.includes(code)),col=grid[row].indexOf(code);
  const b=document.createElement('div'),level=Math.min(6,Math.floor(Number(n)/5));
  b.style.cssText='grid-area:'+(row+1)+'/'+(col+1)+';background:'+(n?colors[level]:'#e1dbaf')+';color:'+(level>=3?'white':'#172f3e');
  b.innerHTML='<span>'+code+'</span><span>'+(n||'—')+'</span>';b.tabIndex=0;
  const label=name+'　'+(n?'覆盖 '+n+' 所高校':'原图未列数值');
  b.setAttribute('aria-label',label);$('.tiles').append(b);
  observeValue(b,()=>highlight(i));return b
 });
 function highlight(i){select(buttons,i);$('#regions output').textContent=buttons[i].getAttribute('aria-label')}
 const sorted=data.regions.map((_,i)=>i).sort((a,b)=>Number(data.regions[b][1])-Number(data.regions[a][1]));
 $('.tiles').draw=k=>highlight(sorted[k]);highlight(sorted[0])
}
donut();bars();visits();regions();
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:820px)'),short=matchMedia('(max-height:660px) and (max-width:820px)');
const reels=$$('.reel').map(el=>({el,beats:$$('.beat',el),images:$$('.still',el),active:-1}));
const spreads=$$('.spread').map(el=>[el,$('.back',el)]);
const plots=$$('.plots figure'),notes=$$('.observations .beat');
const dates=$$('.event'),yearMarkers=dates.map(event=>{
 const node=document.createElement('span');
 node.textContent=$('time',event).textContent;
 $('.ticks').append(node);return node
});
const flower=$('.radial svg');
for(let n=0;n<100;n++){
 const petal=document.createElementNS('http://www.w3.org/2000/svg','path');
 petal.setAttribute('d','M200 93 Q193 50 199 '+(12+6*Math.cos(n*7))+' Q203 5 204 45 L202 92 Z');
 petal.setAttribute('transform','rotate('+3.6*n+' 200 200)');
 petal.setAttribute('fill','#376a93');flower.append(petal)
}
const petals=$$('path',flower);
let lastPlot=-1,previousYear=-1,prevEvent=-1,lastPetals=-1,opened=false;
function showPlot(k){
 if(k===2)$('.lines svg').draw(12);
 plots.forEach((el,i)=>{el.classList.toggle('chosen',k===i);el.inert=i!==k});
 }
function nearest(nodes,y){
 let active=0;
 nodes.forEach((el,i)=>{if(el.getBoundingClientRect().top<=y)active=i});return active
}
function position(el,h){
 const rect=el.getBoundingClientRect();
 return clamp((58-rect.top)/Math.max(1,rect.height-h+58))
}
const mediaSteps=[[$('.illumination'),$('#light')],[$('.postStory'),$('#posts')]];
const cases=$$('.case'),captions=$$('.overlay .outline');
function frame(seq,n){
 if(seq.current===n)return;
 seq.current=n;$$('.frame',seq).forEach((el,i)=>{el.classList.toggle('active',i===n);el.setAttribute('aria-hidden',i!==n)})
}
function scrollStory(h){
 const phone=compact.matches;
 const lead=clamp(scrollY/(h*.6));
 $('#cover').style.setProperty('--lead',reduce.matches?0:lead);
 for(const [el,img] of spreads){
  const box=el.getBoundingClientRect();
  if(box.top<h&&box.bottom>0)img.style.setProperty('--scale',reduce.matches?1:1.075-.12*clamp((h-box.top)/(box.height+h)))
 }
 for(const scene of reels){
  const box=scene.el.getBoundingClientRect();
  if(scene.active!==-1&&(box.top>h||box.bottom<0))continue;
  const k=nearest(scene.beats,h*(phone?.78:.54));
  if(scene.active!==k){
   scene.active=k;
   scene.images.forEach((el,i)=>{el.classList.toggle('on',i===k);el.inert=i!==k})
  }
  const r=scene.beats[k].getBoundingClientRect(),progress=clamp((h*(phone?.8:.56)-r.top)/r.height);
  if(!reduce.matches)scene.images[k].style.setProperty('--scale',.94+.10*progress);
  if(scene.el.id==='intro'){
   const threshold=k>0||progress>.59;
   if(threshold!==opened){opened=threshold;$('.cup').classList.toggle('open',opened)}
  }
 }
 const stat=$('.stat').getBoundingClientRect();
 if(stat.top<h&&stat.bottom>0){
  const amount=reduce.matches?75:Math.round(75*clamp((h*.64-stat.top)/(.62*h)));
  if(amount!==lastPetals){
   petals.forEach((p,i)=>p.setAttribute('fill',i<amount?'#f7ed99':'#376a93'));
   lastPetals=amount
  }
 }
 const chartArea=$('.dataStory').getBoundingClientRect();
 if(lastPlot===-1||chartArea.top<h&&chartArea.bottom>0){
  const k=nearest(notes,h*(phone?.86:.55));
  if(k!==lastPlot){showPlot(k);lastPlot=k;previousYear=-1}
  const rect=notes[k].getBoundingClientRect();
  const t=clamp((h*(phone?.86:.55)-rect.top)/rect.height);
  const idx=k===0?Math.min(9,Math.floor(t*10)):k===1?Math.min(2,Math.floor(t*3)):Math.round(12*clamp(t*1.45));
  if(idx!==previousYear){[$('.keys'),$('.bars'),$('.lines svg')][k].draw(idx);previousYear=idx}
 }
 const era=nearest(dates,h*(phone?.61:.54));
 if(era!==prevEvent){
  $('.decade').textContent=yearMarkers[era].textContent;
  yearMarkers.forEach((b,i)=>{if(i===era)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');dates[i].classList.toggle('active',i===era)});
  prevEvent=era
 }
 const idx=nearest(cases,h*(phone?.73:.54));
 frame($('#exam'),Math.min(4,idx));$('#exam').classList.toggle('tray',idx>=4);
 captions.forEach((c,n)=>c.classList.toggle('lit',n===idx-4));
 cases.forEach((el,n)=>el.classList.toggle('inview',n===idx));
 mediaSteps.forEach(([stage,seq])=>{
  const r=stage.getBoundingClientRect();
  if(r.top>h||r.bottom<0)return;
  const steps=$$('.frame',seq).length;
  frame(seq,Math.min(steps-1,Math.floor(position(stage,h)*steps)))
 });
 const map=$('.tiles'),m=map.getBoundingClientRect();
 if(m.top<h&&m.bottom>0){
  const rank=Math.round(7*clamp((h*.52-m.top)/m.height));
  if(rank!==map.last){map.last=rank;map.draw(rank)}
 }
}
// 打印机的两层原画在出纸口衔接，纸纹与滚动距离同步进退。
const printer=$('.printer'),stage=$('.printStage'),press=$('.press'),paper=$('.paper');
let feed;
function measureRecord(){
 const h=stage.offsetHeight, w=press.offsetWidth, length=paper.offsetHeight;
 const slot=w*1383/1619, top=$('.mast').offsetHeight;
 const start=Math.min(h*.75,slot+top+(h-top-slot)*.36);
 const end=top-3;
 const run=Math.max(h*1.4,length*1.35);
 const read=Math.max(0,length+end-h*.84);
 feed={h,slot,length,start,end,run,read};
 printer.style.height=h+run+read+h*.48+'px';
 schedule()
}
const measure=new ResizeObserver(measureRecord);
[stage,press,paper].forEach(el=>measure.observe(el));
function printRecord(){
 if(!feed)return;
 const {h,slot,length,start,end,run,read}=feed;
 const y=-printer.getBoundingClientRect().top;
 if(y < -h || y>printer.offsetHeight)return;
 const t=clamp((y-.06*h)/run);
 const smooth=n=>n*n*(3-2*n);
 const travel=length*(t*.76+smooth(t)*.24);
 const rise=smooth(clamp((t-.075)/.91));
 const follow=clamp((y-run-.19*h)/Math.max(1,read))*read;
 const mouth=start-(start-end)*rise-follow;
 press.style.transform='translate3d(-50%,'+(mouth-slot)+'px,0)';
 press.style.setProperty('--feed',travel+'px');
 stage.style.setProperty('--sun',smooth(clamp((t-.42)/.58)));
 stage.style.setProperty('--lip',mouth+'px');
 stage.style.setProperty('--fade',Math.max(0,(1-t)*h*.82)+'px');
 stage.style.setProperty('--edge',clamp((t-.80)/.2));
}
measureRecord();update()

