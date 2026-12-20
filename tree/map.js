const $ = selector => document.querySelector(selector)
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const local = typeof localTree !== 'undefined'
const branches = [...pastBranches,styleBranch,...thoughtBranches,...formBranches,timeBranch,computeBranch,siteBranch]
const groups=[], leaves=[]
const byName=new Map()
const lookup=new Map()
const keywords={
  '云的重量与印刷':'卡森 卡松 几何云朵 加拿大七人画派',
  '两帧之间的动作':'光栅卡 卡波耶拉 Roda',
  '合奏中的空拍':'即兴 爵士 竹笛',
  '纸上风景的软边':'色粉画 油画棒 速写',
  '海藻的接触影像':'蓝晒 蓝印 铁氰酸盐印相 Anna Atkins cyanotype',
  '无相机摄影':'物影照片 photogram',
  '群体避障':'蝶群 蝴蝶 粒子 Interaction Lab boids',
  '邻域聚群':'鱼群 鸟群 群集 boids flocking swarm',
  '元胞自动机':'细胞自动机 康威生命游戏 game of life',
  '反应扩散':'图灵斑图 图灵模式 reaction diffusion',
  '水面干涉':'池塘 水波 涟漪 波纹',
  '描摹改写':'转描 描画 索尔勒维特 Sol LeWitt',
  '摩尔纹叠图':'干涉纹 moire moiré',
  '手绘偏差':'手绘几何 Rafael Araujo',
  '短影像诗与城市节律':'影像诗 诗电影 城市交响曲',
  '李萨如图形与频率比':'声波 示波器 Lissajous 李萨如曲线',
  '耳机叙事与实景':'声音漫步 声音艺术 声音行走 Janet Cardiff sound walk',
  '气氛与身体在场':'氛围 情动 感官 phenomenology atmosphere Böhme',
  '声画重复与情绪':'配乐 剪辑 王家卫 Wong Kar Wai',
  '天气的人工性':'Olafur Eliasson 人造太阳 灯光 气氛 天气装置',
  '光切片与步态':'动态雕塑 后藤映则 Akinori Goto',
  '实时时钟与电影时间':'Christian Marclay 时间艺术 时钟',
  '时间循环':'时间回溯 游戏叙事 peanux',
  '退出权':'交互艺术 互动装置 参与式艺术',
  '规则修辞':'游戏艺术 游戏诗歌 playable poetry',
  '蛛网的振动翻译':'蜘蛛网 物种 萨拉切诺 Tomás Saraceno',
  '示波器绘图':'示波器艺术 音画互动 李萨如曲线'
}

// Coordinates refer to the same 1774 × 887 botanical plate at every magnification.
const nests = [
  [244,178],[552,142],[869,103],[1187,137],[1485,177],
  [125,373],[499,344],[1254,337],[1618,377],
  [244,570],[599,558],[1162,561],[1508,576]
]
const addNode=(id,name,parent,x,y,props)=>{
  const node={id,name,parent,x,y,...props}
  node.search=[name,node.work,node.question,node.lens,parent?.name,parent?.parent?.name,keywords[name],node.alias].filter(Boolean).join(' ').toLowerCase()
  lookup.set(id,node)
  return node
}
function position(index,total,cols,dx,dy) {
  const row=Math.floor(index/cols), rows=Math.ceil(total/cols)
  const length=Math.min(cols,total-row*cols)
  return [dx*(index%cols-(length-1)/2+(row%2?.08:-.08)),dy*(row-(rows-1)/2)]
}
const crowns=branches.map((b,i)=>{
  const [x,y]=nests[i]
  const crown=addNode('b'+i,b.name,null,x,y,{type:'crown',i,items:[]})
  b.groups.forEach((g,j)=>{
    const [u,v]=position(j,b.groups.length,b.groups.length>9?4:3,63,47)
    const gx=x+u+3*Math.sin(j+i), gy=y+v+1.75*Math.sin(j*4+i)+Math.abs(u)*.044
    const group=addNode(crown.id+'g'+j,g.name,crown,gx,gy,{type:'group',i,j,lens:g.lens,source:g.source,items:[]})
    groups.push(group)
    crown.items.push(group)
    g.leaves.forEach(([name,work,question],k)=>{
      const dense=g.leaves.length>6
      const [a,b]=position(k,g.leaves.length,g.leaves.length>4?3:2,19.35,dense?14.1:18.2)
      const leaf=addNode(group.id+'l'+k,name,group,gx+a,gy+b,{type:'leaf',work,question,i,j,k,dense,alias:works[group.id+'l'+k][0]})
      leaves.push(leaf)
      group.items.push(leaf)
      byName.set(name,leaf)
    })
  })
  return crown
})
const roots=[
  addNode('paths','研究问题',null,420,760,{type:'root',items:[]}),
  addNode('seminars','研讨课',null,1354,760,{type:'root',items:[]})
]
leads.forEach((l,i)=>{
  const [dx,dy]=position(i,leads.length,4,85,64)
  const parent=roots[0]
  parent.items.push(addNode('p'+i,l.name,parent,parent.x+dx,parent.y+dy,
    {type:'path',i,work:l.area,question:l.claim,contrast:l.contrast,anchors:l.anchors}))
})
seminars.forEach(([name,q,school,code,title,anchors],i)=>{
  const [dx,dy]=position(i,seminars.length,6,65,57)
  const parent=roots[1]
  parent.items.push(addNode('s'+i,name,parent,parent.x+dx,parent.y+dy,
    {type:'seminar',i,work:code+' · '+title,question:q,source:catalogs[school],anchors}))
})
const overviews=[...crowns,...roots]
const choices=roots.flatMap(r=>r.items)
const levels=[overviews,groups,leaves,choices]
const prints=[...leaves,...choices]
prints.forEach((node,index)=>node.cell=index)
const storage=local?'art-tree-private-v1':'art-tree-selections-v1'
const saved=new Set()
try {
  for(const id of JSON.parse(localStorage.getItem(storage)||'[]')) if(lookup.has(id)) saved.add(id)
} catch { /* Reading remains possible when browser storage is disabled. */ }

const met=(file,name,id)=>['27Q1/images/'+file+'.jpg',name,'大都会艺术博物馆 · 公版','https://www.metmuseum.org/art/collection/search/'+id]
const covers=[
  museumPlates[4],museumPlates[1],museumPlates[2],met('08','葛饰北斋《凯风快晴》',57007),
  met('04','马远《月下赏梅图》',44638),met('07','维米尔《持水壶的年轻女子》',437881),
  formImages.b6g0,museumPlates[0],met('05','伊斯法罕《礼拜龛》',449537),museumPlates[3],
  null,null,met('09','安娜·阿特金斯《Dictyota dichotoma》',291515)
]
const exact={
  ...pastImages,...formImages,
  b0g8l2:met('03','犍陀罗《佛立像》',38820),
  b7g0l4:museumPlates[2],b2g0l2:museumPlates[3],b1g4l4:museumPlates[0],b12g6l0:covers[12],
  b7g10:met('10','莫奈《四棵树》',437121),
  b7g10l1:['27Q1/images/tree.png','风中的树冠','艺术树 · AI 绘制的对照图',''],
  b7g10l2:museumPlates[0],
  b7g10l3:met('10','莫奈《四棵树》',437121),
  b9g10:formImages.b9g6l0
}
const graphics=new Map()
const topicArt=(name,svg)=>[URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'})),name,'艺术树 · 原创示意图','']
function figure(n) {
  if(graphics.has(n.id))return graphics.get(n.id)
  const {id,i,j,k,type}=n
  let pic
  if(type==='crown')pic=covers[i]||topicArt(n.name,modernPlate(i,i===10?2:3))
  else if(type==='root')pic=id==='paths'?topicArt('余光',studyPlate(0)):topicArt('经纬',studyPlate(6))
  else if(type==='path')pic=topicArt(n.work,studyPlate(i))
  else if(type==='seminar')pic=figure(byName.get(n.anchors[0]))
  else if(exact[id])pic=exact[id]
  else if(i===7&&j===10)pic=topicArt('云与树影',studyPlate(0))
  else if(i===9&&j===10)pic=topicArt(n.name,modernPlate(10,[0,8,9,4][k],k+1))
  else if(i>=10)pic=topicArt(n.name,modernPlate(i,j,k??-1))
  else if(compareImages[id])pic=compareImages[id]
  else if((i===2&&j>0)||(i===3&&j>=7)||(i>=4&&i<=6))pic=topicArt(n.name,interpretPlate(i,j,k??-1))
  else throw Error('缺少图版 '+id)
  graphics.set(n.id,pic)
  return pic
}
function subject(n) {
  return n.type==='group'?n.name.split(' · ')[0]:n.name
}
const canvas=$('#canvas'),world=$('#frames'),viewer=$('#viewer'),input=$('input')
const results=$('#results'),crumbs=$('#crumbs')
const icon=id=>`<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`
const asset=url=>local&&!url.startsWith('blob:')?'../'+url:url
const image=n=>`<img draggable="false" src="${esc(asset(figure(n)[0]))}" alt="${esc(figure(n)[1])}">`
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
const portraitNests=[
  [149,144],[470,118],[790,157],[214,395],[732,401],
  [146,630],[471,604],[793,633],[188,852],[740,854],
  [151,1117],[471,1098],[789,1126],[184,1414],[757,1414]
]
const view={x:0,y:0,z:1}
let portrait,treeWidth,treeHeight
function arrange(tall) {
  const positions=tall?portraitNests:[...nests,[420,760],[1354,760]]
  treeWidth=tall?941:1774
  treeHeight=tall?1672:887
  const oak=$('#oak')
  oak.style.width=treeWidth+'px'
  oak.style.height=treeHeight+'px'
  oak.firstChild.src=asset(tall?'tree/art/oak-tall.png':'tree/art/oak.png')
  overviews.forEach((b,i)=>{
    const dx=positions[i][0]-b.x,dy=positions[i][1]-b.y
    for(const n of [b,...b.items,...b.items.flatMap(x=>x.items||[])]){
      n.x+=dx
      n.y+=dy
    }
  })
  portrait=tall
}
let W,H,fit,level,animation,active,menu
let spread=false
const shown=new Map()
function resize() {
  W=canvas.clientWidth
  H=canvas.clientHeight
  const tall=W/H<1.05
  const wasWhole=!fit||view.z<fit*1.1||tall!==portrait
  if(tall!==portrait) {
    cancelAnimationFrame(animation)
    arrange(tall)
  }
  fit=Math.min(W/(treeWidth+56),H/(treeHeight+(tall?117:45)))
  if(wasWhole)Object.assign(view,{x:treeWidth/2,y:treeHeight/2,z:fit})
  paint()
}
function firstZoom(){return Math.max(fit*1.65,Math.min(1.56,W/540,H/290))}
function lastZoom(){return Math.max(4*fit,Math.min(5.6,W/95,H/75))}
function scaleFor(n) {
  if(n.type==='crown')return clamp(Math.min(W/295,H/215),firstZoom()*1.12,lastZoom()*.76)
  if(n.type==='root')return Math.max(firstZoom()*1.12,Math.min(W/417,H/202))
  if(n.type==='group')return Math.max(lastZoom()*1.11,Math.min(W/65,H/51))
  if(n.type==='leaf')return Math.min(W/34,H/32,26)
  return Math.min(W/140,H/113,8)
}
function point(n) {
  return [W/2+(n.x-view.x)*view.z,H/2+(n.y-view.y)*view.z]
}
function artButton(n,mini) {
  const el=document.createElement('button')
  el.dataset.id=n.id
  el.className='frame '+n.type
  el.setAttribute('aria-label',n.name)
  el.title=n.name
  if(mini){
    el.classList.add('mini')
    const x=n.cell%32,y=Math.floor(n.cell/32)
    el.style.backgroundPosition=(100*x/31)+'% '+(100*y/(Math.ceil(prints.length/32)-1))+'%'
    return el
  }
  const img=n.type==='root'
    ?`<span class="fan">${[n.items[2],n.items[1],n.items[0]].map(x=>image(x)).join('')}</span>`
    :`<span class="mount">${image(n)}</span>`
  el.innerHTML=`${img}<span class="label">${esc(subject(n))}${n.type==='root'?` <small>${n.items.length}</small>`:''}</span>`
  el.classList.toggle('chosen',saved.has(n.id))
  return el
}
function size(n) {
  const z=view.z
  if(spread)return Math.min(280,z*(n.type==='leaf'?(n.dense?13.5:15.4):n.type==='path'?67:52))
  if(n.type==='crown')return clamp(z*(portrait?155:138),31,164)
  if(n.type==='root')return clamp(z*(portrait?204:180),56,180)
  if(n.type==='group')return clamp(z*40,23,184)
  if(n.type==='path'||n.type==='seminar')return clamp(z*45,24,176)
  return clamp(z*(n.dense?13.2:15.1),38,310)
}
function stem(parent,n) {
  const [x,y]=point(parent),[u,v]=point(n)
  const base=y+view.z*(n.type==='leaf'?21:83)
  const w=Math.min(3,size(n)/76)
  const dx=u-x, h=v-base
  const d=`M${x} ${base} C${x+dx*.06} ${base+h*.43} ${u-dx*.24} ${base+h*.51} ${u} ${v}`
  return `<path d="${d}" stroke="#f7f4e9" stroke-width="${w+2}"/><path d="${d}" stroke="#425a47" stroke-width="${w*.72}"/>
    <circle cx="${x}" cy="${base}" r="${w*1.95}" fill="#b34926" stroke="#f7f4e9"/>`
}
function paint() {
  view.z=clamp(view.z,fit,32)
  const {z}=view
  const mx=Math.min(treeWidth/2,W*.31/z),my=Math.min(treeHeight/2,H*.25/z)
  view.x=clamp(view.x,mx,treeWidth-mx)
  view.y=clamp(view.y,my,treeHeight-my)
  if(z<=fit*1.01)Object.assign(view,{x:treeWidth/2,y:treeHeight/2})
  const reveal=threshold=>clamp((z/threshold-.78)/.32,0,1)
  const twigs=spread?1:reveal(firstZoom()), leavesIn=spread?1:reveal(lastZoom())
  level=twigs<.5?0:leavesIn<.5?1:2
  const weights=[1-twigs,twigs-leavesIn,leavesIn,twigs]
  const oak=$('#oak')
  oak.style.transform=`translate(${W/2-view.x*z}px, ${H/2-view.y*z}px) scale(${z})`
  oak.style.opacity=String(spread?1-.78*clamp((z/fit-1)/6,0,1):1-.79*twigs-.16*leavesIn)
  const visible=new Set()
  let paths=''
  for(const [depth,weight] of weights.entries()) {
    if(weight===0)continue
    for(const n of levels[depth]) {
    const [x,y]=point(n)
    const w=size(n)
    if(x<-w||x>W+w||y<-w||y>H+w)continue
    visible.add(n)
    const mini=spread&&w<58
    if(shown.has(n)&&shown.get(n).classList.contains('mini')!==mini){
      shown.get(n).remove()
      shown.delete(n)
    }
    if(!shown.has(n)) {
      const el=artButton(n,mini)
      shown.set(n,el)
      world.append(el)
    }
    const el=shown.get(n)
    el.style.left=x+'px'
    el.style.top=y+'px'
    el.style.setProperty('--unit',w+'px')
    el.style.opacity=weight
    el.style.pointerEvents=weight<.5?'none':'auto'
    el.tabIndex=weight<.5?-1:0
    el.classList.toggle('compact',n.parent&&w<72)
    if(n.parent&&!mini&&weight>=.5)paths+=stem(n.parent,n)
    el.classList.toggle('picked',n===active)
    }
  }
  shown.forEach((el,n)=>{
    if(!visible.has(n)){el.remove();shown.delete(n)}
  })
  $('#stems').innerHTML=paths?`<g fill="none" opacity=".76">${paths}</g>`:''
  $('#percent').textContent=Math.round(z/fit*100)+'%'
  $('#less').disabled=z===fit
  $('#more').disabled=z>=32
  canvas.classList.toggle('nearby',!!level&&(!spread||view.z>fit*1.1))
  updateCrumbs()
}
function updateCrumbs() {
  const near=list=>list.reduce((a,b)=>Math.hypot(a.x-view.x,a.y-view.y)<Math.hypot(b.x-view.x,b.y-view.y)?a:b)
  const top=near(overviews)
  const parts=[`<button data-home>全树</button>`]
  if(level){
    parts.push(`<button data-id="${top.id}">${esc(top.name)}</button>`)
    if(level===2&&top.type==='crown'){
      const g=near(top.items)
      parts.push(`<button data-id="${g.id}">${esc(subject(g))}</button>`)
    }
  }
  const html=parts.join(' <span>›</span> ')
  if(crumbs.innerHTML!==html)crumbs.innerHTML=html
  crumbs.hidden=view.z<=fit*1.08
}
function moveTo(target,done) {
  cancelAnimationFrame(animation)
  hideCard()
  const origin={...view}
  const start=performance.now()
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:480
  const frame=now=>{
    const f=duration?clamp((now-start)/duration,0,1):1
    const a=f*f*(3-2*f)
    const z=origin.z*(target.z/origin.z)**a
    const approach=target.z===origin.z?a:(1-origin.z/z)/(1-origin.z/target.z)
    view.x=origin.x+(target.x-origin.x)*approach
    view.y=origin.y+(target.y-origin.y)*approach
    view.z=z
    paint()
    if(f<1)animation=requestAnimationFrame(frame)
    else done?.()
  }
  animation=requestAnimationFrame(frame)
}
function setSpread(value){
  spread=value
  const label=spread?'收起细目':'展开全树'
  $('#spread').setAttribute('aria-pressed',spread)
  $('#spread').setAttribute('aria-label',label)
  $('#spread span').textContent=label
}
$('#spread').onclick=()=>{
  hideMenu()
  setSpread(!spread)
  moveTo({x:treeWidth/2,y:treeHeight/2,z:fit})
}
function reset(){
  hideMenu()
  setSpread(false)
  moveTo({x:treeWidth/2,y:treeHeight/2,z:fit})
}
function focusNode(n,fromSearch=false) {
  hideMenu()
  if(n.items)setSpread(false)
  const z=scaleFor(n)
  if(n.items)moveTo({x:n.x,y:n.y+4,z})
  else if(fromSearch)moveTo({x:n.x,y:n.y,z},()=>showCard(n))
  else showCard(n)
}
function hideCard(){
  if(active)stopMedia()
  viewer.hidden=true
  if(active)shown.get(active)?.classList.remove('picked')
  active=null
}
function external(label,url) {
  return `<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(label)} ↗</a>`
}
function credit(pic){
  const [,name,source,link]=pic
  const license=source.match(/CC (BY-SA|BY) (\d\.\d)/i)
  let provider=link?external(source,link):esc(source)
  if(license)provider+=`　${external('许可','https://creativecommons.org/licenses/'+license[1].toLowerCase()+'/'+license[2]+'/')}`
  return `<div class="credit">${esc(name)}　${provider}</div>`
}
function row(items) {
  return items.map(n=>`<button data-find="${n.id}">${image(n)}<span>${esc(subject(n))}<small>${esc(n.work||n.lens||'')}</small></span></button>`).join('')
}
function showCard(n) {
  hideCard()
  active=n
  shown.get(n)?.classList.add('picked')
  const g=n.type==='leaf'?n.parent:null
  const parent=n.parent
  const peers=g?choices.filter(c=>c.anchors.includes(n.name)):n.anchors.map(a=>byName.get(a)).filter(Boolean)
  viewer.classList.toggle('left',point(n)[0]>W*.51)
  viewer.innerHTML=`${g?workHeader(n):`<div class="preview">
      <button class="big" aria-label="放大或还原图像">${image(n)}</button>
      <button class="close" aria-label="收起图像">×</button>
    </div>
    ${credit(figure(n))}`}
    <div class="paper">
      <div class="caption">${esc(parent.name)} <button data-save="${n.id}" aria-label="选题" aria-pressed="${saved.has(n.id)}">${icon('star')}<span>${saved.has(n.id)?'已选':'选入'}</span></button></div>
      <h2>${esc(n.name)}</h2>
      ${!g||works[n.id][0]!==n.work?`<strong>${esc(n.work)}</strong>`:''}
      ${g?'':workStrip(peers)}
      <p>${esc(n.question)}</p>
      ${n.contrast?`<p>${esc(n.contrast)}</p>`:''}
      ${g?`<p class="lens">${esc(g.lens)}</p>`:''}
      <div class="ref">${g?'专题资料':n.type==='seminar'?'课程参照':''} ${(n.source||g?.source)?external(...(n.source||g.source)):''}</div>
      ${g&&peers.length?`<h3>相关题目</h3><div class="rows">${row(peers)}</div>`:''}
    </div>
    <div class="step"><button data-step="-1">← 上一幅</button><small>${parent.items.indexOf(n)+1} / ${parent.items.length}</small><button data-step="1">下一幅 →</button></div>`
  if(g)displayMode(n,artworkModes(n)[0][0])
  viewer.hidden=false
  viewer.classList.remove('expanded')
  viewer.scrollTop=0
}
function step(d){
  const list=active.parent.items
  const next=list[(list.indexOf(active)+list.length+d)%list.length]
  const [x,y]=point(next)
  if(x<50||x>W-50||y<50||y>H-50)focusNode(next,true)
  else showCard(next)
}
function hideMenu() {
  menu=''
  input.value=''
  results.hidden=true
  $('#saved').setAttribute('aria-expanded','false')
}
function countSaved() {
  $('#saved b').textContent=saved.size
}
function toggle(n) {
  if(saved.has(n.id))saved.delete(n.id)
  else saved.add(n.id)
  try {localStorage.setItem(storage,JSON.stringify([...saved]))}
  catch {$('#stats').textContent='浏览器未能保存，请在离开前导出选题。'}
  shown.get(n)?.classList.toggle('chosen',saved.has(n.id))
  const btn=$('[data-save]')
  btn.setAttribute('aria-pressed',saved.has(n.id))
  btn.querySelector('span').textContent=saved.has(n.id)?'已选':'选入'
  countSaved()
}
function showMenu(type) {
  hideCard()
  menu=type
  const picks=type==='saved'
  if(type==='sources'){
    const current=[...shown.keys()].filter(n=>n.type!=='root'&&shown.get(n).tabIndex===0)
    results.innerHTML=`<div class="menuTitle"><b>当前画面 · 图版出处</b><button data-dismiss aria-label="收起">×</button></div>
    <div class="rows sources">${current.map(n=>`<div class="attribution">${image(n).replace('<img ','<img loading="lazy" ')}<div><b>${esc(subject(n))}</b>${credit(figure(n))}</div></div>`).join('')}
    <p>这里列的是树上封面。橡树由 AI 绘制。打开细目后，图版与录音另附出处。标有「延伸」的是用来讨论该问题的其他作品。影片为无声转码，录音转为 AAC。原创示意图与互动小品由程序生成。中文研讨题为自拟。</p></div>`
    results.hidden=false
    return
  }
  const tokens=input.value.trim().toLowerCase().replace(/李沙育|利萨如|利沙茹|lissajous/g,'李萨如').split(/\s+/)
  const items=picks?[...saved].map(id=>lookup.get(id)):
    [...overviews,...groups,...leaves,...choices].filter(n=>tokens.every(t=>n.search.includes(t)))
      .sort((a,b)=>Number(b.name.includes(tokens[0]))-Number(a.name.includes(tokens[0])))
  $('#saved').setAttribute('aria-expanded',picks)
  results.hidden=false
  const writing=picks&&items.length?items.map(n=>`## ${n.name}\n\n${n.work}\n\n${n.question}${works[n.id]?'\n\n['+works[n.id][0]+']('+works[n.id][1]+')':''}`).join('\n\n'):''
  results.innerHTML=`<div class="menuTitle"><b>${picks?'选题夹':'匹配'} · ${items.length}</b>
  ${writing?`<a download="我的选题.md" href="data:text/markdown;charset=utf-8,${encodeURIComponent(writing)}">导出 ↓</a>`:''}
  <button data-dismiss aria-label="收起">×</button></div>
  <div class="rows">${items.length?'':picks?'点开一幅图，选择「选入」收藏该题目。':'没有找到。可试试「蓝晒」「视线」「即兴」。'}</div>`
  const box=$('#results .rows')
  let offset=0
  function addRows(){
    box.insertAdjacentHTML('beforeend',row(items.slice(offset,offset+12)))
    offset+=12
  }
  addRows()
  box.onscroll=()=>{if(box.scrollTop+box.clientHeight>box.scrollHeight-150&&offset<items.length)addRows()}
}
function zoomAt(factor,x=W/2,y=H/2) {
  const next=clamp(view.z*factor,fit,32)
  view.x+=(x-W/2)*(1/view.z-1/next)
  view.y+=(y-H/2)*(1/view.z-1/next)
  view.z=next
}
const pointers=new Map()
let dragging=false, origin, scheduled
function requestPaint() {
  if(!scheduled)scheduled=requestAnimationFrame(()=>{scheduled=0;paint()})
}
function gesture(){
  const [a,b=a]=pointers.values()
  return [(a.x+b.x)/2,(a.y+b.y)/2,Math.hypot(a.x-b.x,a.y-b.y)]
}
canvas.onpointerdown=e=>{
  if(e.button!==0)return
  cancelAnimationFrame(animation)
  if(!pointers.size){
    origin={x:e.clientX,y:e.clientY}
    dragging=false
  }else dragging=true
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  canvas.setPointerCapture(e.pointerId)
  origin.target=e.target.closest('[data-id]')?.dataset.id
}
canvas.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  if(!dragging&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)<5)return
  dragging=true
  hideMenu()
  hideCard()
  const [x,y,d]=gesture()
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  const [xx,yy,dd]=gesture()
  if(d>0&&dd>0)zoomAt(dd/d,x,y-canvas.getBoundingClientRect().top)
  view.x-=(xx-x)/view.z
  view.y-=(yy-y)/view.z
  requestPaint()
}
canvas.onpointercancel=e=>pointers.delete(e.pointerId)
canvas.onpointerup=e=>{
  if(!pointers.delete(e.pointerId)||dragging)return
  if(menu){hideMenu();return}
  if(origin.target)focusNode(lookup.get(origin.target),spread&&view.z<3.5)
  else hideCard()
}
canvas.addEventListener('wheel',e=>{
  e.preventDefault()
  hideMenu()
  hideCard()
  cancelAnimationFrame(animation)
  const delta=e.deltaY*(e.deltaMode?16:1)*(e.ctrlKey?.01:.0026)
  zoomAt(Math.exp(-clamp(delta,-.6,.6)),e.clientX,e.clientY-canvas.getBoundingClientRect().top)
  requestPaint()
},{passive:false})
document.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  const {id,find,save,step:amount}=btn.dataset
  if(id&&(!canvas.contains(btn)||!e.detail))focusNode(lookup.get(id))
  if(find)focusNode(lookup.get(find),true)
  if(btn.dataset.mode&&active)displayMode(active,btn.dataset.mode)
  if(save)toggle(lookup.get(save))
  if(amount)step(+amount)
  if(btn.hasAttribute('data-home'))reset()
  if(btn.hasAttribute('data-dismiss'))hideMenu()
  if(btn.classList.contains('close'))hideCard()
  if(btn.classList.contains('big')){viewer.classList.toggle('expanded');viewer.scrollTop=0}
})
function zoomBy(factor) {
  hideMenu()
  const target={...view,z:clamp(view.z*factor,fit,32)}
  if(factor>1&&![...shown.keys()].some(n=>Math.abs(n.x-view.x)*target.z<W*.4&&Math.abs(n.y-view.y)*target.z<H*.4)){
    const nearest=levels[level].reduce((a,b)=>Math.hypot(a.x-view.x,a.y-view.y)<Math.hypot(b.x-view.x,b.y-view.y)?a:b)
    target.x=nearest.x
    target.y=nearest.y
  }
  moveTo(target)
}
$('#sources').onclick=()=>menu==='sources'?hideMenu():showMenu('sources')
$('#saved').onclick=()=>menu==='saved'?hideMenu():showMenu('saved')
$('#brand').onclick=$('#reset').onclick=$('#percent').onclick=reset
$('#less').onclick=()=>zoomBy(.63)
$('#more').onclick=()=>zoomBy(1.6)
input.oninput=()=>input.value.trim()?showMenu('search'):hideMenu()
input.onfocus=()=>{if(menu&&menu!=='search')hideMenu()}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(viewer.classList.contains('expanded'))viewer.classList.remove('expanded')
    else if(menu||active){hideCard();hideMenu()}
    else reset()
    input.blur()
    return
  }
  if(e.target===input){
    if(e.key==='Enter'){$('#results [data-find]')?.click();input.blur()}
    return
  }
  if(['+','='].includes(e.key))zoomBy(1.6)
  if(e.key==='-')zoomBy(.63)
  if(e.key==='Home')reset()
  if(e.key.startsWith('Arrow')){
    if(active&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)
    else if(!active&&!menu){
      const [u,v]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
      view.x+=u*150/view.z
      view.y+=v*150/view.z
      paint()
    }
  }
})
function restoreLink(){
  const key=location.hash.slice(1)
  if(lookup.has(key))focusNode(lookup.get(key),true)
  else if(key==='saved')showMenu('saved')
  else if(key==='index')input.focus()
}
window.addEventListener('resize',resize)
window.addEventListener('hashchange',restoreLink)
countSaved()
$('#stats').textContent=`${branches.length} 个分支　·　${groups.length} 个专题　·　${leaves.length} 个研究细目`
resize()
restoreLink()
