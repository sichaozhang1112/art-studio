const $ = selector => document.querySelector(selector)
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num = n=>String(n).padStart(2,'0')
const colors = ['#b1512f','#326c59','#365e91','#7e5082']
const metView = (file,work,date,object)=>['27Q1/images/'+file+'.jpg',work,date+' · 大都会艺术博物馆','https://www.metmuseum.org/art/collection/search/'+object]
const plates = [
  museumPlates[4],museumPlates[1],museumPlates[2],
  metView('08','葛饰北斋《凯风快晴》','约 1830–1832 年',57007),
  metView('04','马远《月下赏梅图》','南宋，13 世纪初',44638),
  metView('07','维米尔《持水壶的年轻女子》','约 1662 年',437881),
  metView('hands','纳图瓦尔《手的习作》','约 1761 年',655422),
  museumPlates[0],
  metView('05','伊斯法罕《礼拜龛》','1354–1355 年',449537),
  museumPlates[3],null,null,
  metView('09','安娜·阿特金斯《Dictyota dichotoma》','约 1853 年',291515)
]
const questions=[
  '看器物曲面怎样规定图像被看见的先后顺序。若把它摊成平面，谁会变成故事的主角？',
  '只沿色块的边界读一次，再按故事里人物的目光读一次。两条路线何时相遇？',
  '把画幅缩到手掌大小。有哪种色彩关系比物象辨认维持得更久？',
  '山体的轮廓在色块改变的地方依然连续。换一种套印次序，红色还一样重吗？',
  '遮住梅枝，天空是一块空白。移开手，它为什么读成一种天气？',
  '先看窗上的亮色，再找它在人物和器物上留下的回声。谁在安排我们进入这个房间的方式？',
  '找同一根手指旁留下的几条试探线。哪一条线说明画家改变了判断？',
  '在放大的局部里找一条路径，再回看更大的一段画面。你错过的过渡发生在哪里？',
  '从拱券边缘找一个被截断的纹样。平面重复如何服从建筑的凹入和转折？',
  '把视线从舞者转向画框边缘。等待和表演，哪一种占据的时间更长？',
  '沿两次相邻的轨迹找出重叠处。如果把图当作一整段动作的记录，它丢掉了哪些时间信息？',
  '沿着一条线走，再退远看整块密度。整体图案是否实际存在于任何一条单独的线上？',
  '看分枝的末端、重叠处和纸的边界。哪里是植物本身的结构，哪里只是一种留下轮廓的技术？'
]
const cache=new Map()
function artwork(i) {
  if(!cache.has(i)) {
    if(plates[i]) cache.set(i, (profile?'../':'')+plates[i][0])
    else cache.set(i,URL.createObjectURL(new Blob([studyPlate(i===10?3:2)],{type:'image/svg+xml;charset=utf-8'})))
  }
  return cache.get(i)
}
function openArt(i) {
  const p=plates[i]
  $('#picture figure').innerHTML=`<img alt="${esc(p?.[1]||'生成版画')}" src="${artwork(i)}"><figcaption>
    <strong>${p?esc(p[1]):i===10?'《相邻的时刻》':'《微小偏差》'}</strong>
    ${p?external([p[2],p[3]]):'艺术树 · 原创生成版画'}
    <p>${questions[i]}</p></figcaption>`
  $('#picture').showModal()
}
const plateNames=['余光','重写','微小偏差','相邻的时刻','回应','留声','经纬']
function vignette(i) {
  return `<figure class="vignette" aria-label="艺术树原创生成版画 · ${plateNames[i]}">${studyPlate(i)}
  <figcaption>图版 ${num(i+1)}　${plateNames[i]}<small>生成版画</small></figcaption></figure>`
}
const branches = [...pastBranches,styleBranch,...thoughtBranches,...formBranches,timeBranch,computeBranch,siteBranch]
const groups=[], leaves=[]
const profile=window.studioProfile
if(profile) profile.cases.forEach((d,i)=>leads[i].anchors=[...new Set([...leads[i].anchors,...d.extra||[]])])
const mark=new Set(leads.flatMap(x=>x.anchors))
const known=new Set(profile?.known||[])
const keywords={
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
const byName=new Map()
const lookup=new Map()
branches.forEach((b,i)=>{
  b.id='b'+i
  b.color=colors[i<4?0:i<7?1:i<10?2:3]
  b.n=i+1
  b.leaves=[]
  lookup.set(b.id,b)
  b.groups.forEach((g,j)=>{
    g.branch=b
    g.id=b.id+'g'+j
    groups.push(g)
    lookup.set(g.id,g)
    g.items=g.leaves.map(([name,work,question],k)=>{
      const item={name,work,question,id:g.id+'l'+k,group:g,branch:b}
      item.search=[name,work,question,g.name,b.name,keywords[name]||'',profile?.aliases[name]||''].join(' ').toLowerCase()
      leaves.push(item)
      b.leaves.push(item)
      byName.set(name,item)
      lookup.set(item.id,item)
      return item
    })
  })
})
const storage=profile?'art-tree-private-v1':'art-tree-selections-v1'
let saved=new Set()
try {saved=new Set(JSON.parse(localStorage.getItem(storage)||'[]').filter(id=>lookup.get(id)?.group||(/^s\d+$/.test(id)&&seminars[Number(id.slice(1))])))}catch{}
const moreSources={
  '卡波耶拉的应答':['联合国教科文组织 · Capoeira circle','https://ich.unesco.org/en/RL/capoeira-circle-00892'],
  '声画重复与情绪':['Criterion · In the Mood for Love','https://www.criterion.com/current/posts/197'],
  '天气的人工性':['Studio Olafur Eliasson · The weather project','https://olafureliasson.net/artwork/the-weather-project-2003'],
  '共在与个别声音':['MoMA · The Forty Part Motet','https://www.moma.org/calendar/exhibitions/3745'],
  '水面干涉':['Interaction Lab · Summer Pond','https://sichaozhang1112.github.io/interaction-lab/cyanotype-summer-pond.html'],
  '示波器绘图':['Interaction Lab · Oscilloscope','https://sichaozhang1112.github.io/interaction-lab/cyanotype-oscilloscope.html']
}
const itemLink=(id,label,cls='')=>`<a href="#${id}" class="${cls}">${label}</a>`
const external=([label,url])=>`<a class="external" rel="noopener noreferrer" target="_blank" href="${esc(url)}">${esc(label)} ↗</a>`
const match=leaf=>known.has(leaf.name)?'实作':mark.has(leaf.name)?'线索':''
const isSaved=x=>saved.has(x)
const saveButton=id=>`<button class="save" data-add="${id}" aria-pressed="${isSaved(id)}">${isSaved(id)?'✓ 已选 · 移出':'＋ 加入选题夹'}</button>`
const nodeTag=x=>match(x)?`<i>${match(x)}</i>`:''
const listRow=(x,note='')=>itemLink(x.id,`<span>${esc(x.name)}${nodeTag(x)}${note?`<small>${esc(note)}</small>`:''}</span><em>${isSaved(x.id)?'✓':'↗'}</em>`,'line')
const joinNodes=names=>`<div class="chips">${names.map(n=>byName.get(n)).filter(Boolean).map(x=>itemLink(x.id,esc(x.name))).join('')}</div>`
const count=x=>x.groups?x.leaves.length:x.items.length
const summary=(a,b)=>`<div class="eyebrow">${a}</div><h1>${esc(b)}</h1>`
const section=(a,b)=>`<h3>${a}</h3>${b}`
const point=(angle,r)=>[500+Math.cos(angle)*r,383+Math.sin(angle)*r]
const xy=p=>p.map(x=>x.toFixed(1)).join(',')
function twig(a,r,b,s,width,opacity) {
  const start=point(a,r), end=point(b,s)
  return `<path d="M${xy(start)}C${xy(point(a,r+(s-r)*.47))} ${xy(point(b,s-(s-r)*.25))} ${xy(end)}" fill="none" stroke="currentColor" stroke-width="${width}" opacity="${opacity}"/>`
}
function spot(a,r,n,col='currentColor',attrs=''){
  const [x,y]=point(a,r)
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n}" fill="${col}" ${attrs}/>`
}
function jewel(x,y,active,leaf) {
  return `<a href="#${leaf.id}" tabindex="-1"><title>${esc(leaf.name)}</title>
    <g transform="translate(${x} ${y}) rotate(45)"><rect x="-4.6" y="-4.6" width="9.2" height="9.2" fill="${isSaved(leaf.id)?'#182121':known.has(leaf.name)?'#db4018':'#fff1c9'}" stroke="${active?'#ad350e':'#c54b24'}" stroke-width="2"/></g></a>`
}
function overview(selected) {
  const sector=2*Math.PI/branches.length
  let svg=[100,186,294].map(r=>spot(0,0,r,'none','stroke="#b2b0a5" stroke-width=".85" opacity=".65" stroke-dasharray="1 5"')).join('')
  const atop=[]
  svg+='<g opacity=".4" stroke="#7d8270">'+Array.from({length:180},(_,k)=>{
    const angle=k*Math.PI/90
    return '<path d="M'+xy(point(angle,303))+' L'+xy(point(angle,k%5===0?310:306))+'" stroke-width=".65"/>'
  }).join('')+'</g>'
  svg+='<g fill="none" stroke="#898b78" opacity=".28">'+Array.from({length:16},(_,i)=>
    '<ellipse cx="500" cy="383" rx="71" ry="49" stroke-width=".75" transform="rotate('+i*11.25+' 500 383)"/>'
  ).join('')+'</g>'
  for(let k=0;k<4;k++){
    const a=(-Math.PI/2)+(k===0?2:2.5+3*k)*sector
    svg+=`<g color="${colors[k]}">${twig(a-.18,30,a,86,4.8,.93)}${spot(a,87,5)}</g>`
  }
  branches.forEach((b,i)=>{
    const a=(i+.5)*sector-Math.PI/2
    const left=Math.cos(a)<-.06, middle=Math.abs(Math.cos(a))<.06
    const root= i<4?2:i<7?5.5:i<10?8.5:11.5
    const ra=root*sector-Math.PI/2
    const lit=!selected||b.leaves.some(l=>selected.has(l.id))
    svg+=`<a class="limb" href="#${b.id}" style="color:${b.color};opacity:${lit?1:.34}" aria-label="${b.name}">
      <title>${b.name} · ${count(b)} 个细分方向</title>
      <path d="M${xy(point(a-sector*.48,147))}L${xy(point(a-sector*.48,306))}A306 306 0 0 1 ${xy(point(a+sector*.48,306))}L${xy(point(a+sector*.48,147))}Z" fill="transparent"/>
      ${twig(ra,84,a,163,3.2,.95)}${spot(a,161,7.7,'#faf8f1','stroke="currentColor" stroke-width="2.4"')}${spot(a,161,3.5)}`
    b.groups.forEach((g,j)=>{
      const ga=a+sector*.9*((j+.5)/b.groups.length-.5)
      const gr=206+15*Math.sin(j*6.3+i*3+j)
      const has=!selected||g.items.some(x=>selected.has(x.id))
      svg+=twig(a,168,ga,gr,has?1.55:1.1,has?.88:.5)+spot(ga,gr,has?3.6:2.3)
      g.items.forEach((l,k)=>{
        const la=ga+sector*.84*((k+.5)/g.items.length-.5)/b.groups.length
        const r=238+57*(.5+.5*Math.sin((j+1)*23.7+i*15.6+k*4.1))
        const hot=selected?.has(l.id)
        svg+=twig(ga,gr,la,r,hot?2:1.12,hot?1:.64)+spot(la,r,hot?4:2+(k%3)*.42)
        if(hot||(!selected&&(match(l)||isSaved(l.id))))atop.push(jewel(...point(la,r),!!hot,l))
      })
    })
    const [x,y]=point(a,320)
    const dx=middle?0:left?-9:9
    const align=middle?'middle':left?'end':'start'
    const ty=y+(middle?10:0)
    svg+=`<path d="M${xy(point(a,300))}L${xy([x,y])}h${dx*.6}" stroke="currentColor" fill="none" stroke-width="1.2"/>
      <text text-anchor="${align}" x="${x+dx}" y="${ty}" fill="currentColor" font-size="19" font-weight="650">${b.name}</text>
      <text text-anchor="${align}" x="${x+dx}" y="${ty+21}" font-size="13" class="aux">${num(i+1)}　/　${b.leaves.length} 项</text></a>`
  })
  svg+=atop.join('')+`<a href="#index" aria-label="全部细目">${spot(0,0,44,'#f9f8f1','stroke="#233732" stroke-width="1"')}${spot(0,0,39,'#1b322e')}
    <text x="500" y="391" fill="#fffefa" text-anchor="middle" class="serif" font-size="24">艺术</text></a>`
  return svg
}
function focusTree(branch,g,leaf) {
  const entries=g?g.items:branch.groups
  const gap=Math.min(122,656/entries.length)
  const trunk=133
  let svg=`<g style="color:${branch.color}"><text x="57" y="43" font-size="17" fill="currentColor">${esc(branch.name)}　/　${esc(g?.name||'专题')}</text>`
  entries.forEach((item,i)=>{
    const y=392+(i-(entries.length-1)/2)*gap, current=item.id===leaf?.id
    svg+=`<a class="limb" href="#${item.id}"><rect fill="${current?'#e6e7db':'transparent'}" x="290" y="${y-gap*.42}" width="662" height="${gap*.84}"/>
    <path d="M${trunk} 392 C180 392 160 ${y} 300 ${y}" stroke="currentColor" stroke-width="${current?4:1.9}" opacity=".8" fill="none"/>
    <circle cx="302" cy="${y}" r="5" fill="currentColor"/><text x="325" y="${y+7}" fill="currentColor" font-size="${g?24:20}">${esc(item.name)}</text>`
    if(!g) {
      item.items.forEach((l,j)=>{
        const x=825+j*16, r=match(l)||isSaved(l.id)
        svg+=`<circle cx="${x}" cy="${y}" r="${r?5:3.5}" fill="${r?'#c54b24':'currentColor'}"/>`
      })
    } else {
      svg+=`<text x="325" y="${y+34}" font-size="16" class="aux">${esc(item.work.length>35?item.work.slice(0,34)+'…':item.work)}</text>`
      if(match(item)||isSaved(item.id))svg+=`<text x="934" y="${y}" fill="#b33a16" font-size="18" text-anchor="end">◆ ${isSaved(item.id)?'已选':match(item)}</text>`
    }
    svg+='</a>'
  })
  return svg+`<defs><clipPath id="lens"><circle cx="128" cy="392" r="106"/></clipPath></defs>
    <g role="button" tabindex="0" class="lens" data-plate="${branch.n-1}" aria-label="查看这条分支的旁读图版">
      <circle cx="128" cy="392" r="116" fill="#f9f8f2" stroke="currentColor"/>
      <circle cx="128" cy="392" r="111" fill="none" stroke="currentColor" stroke-dasharray="1 3"/>
      <image x="22" y="286" width="212" height="212" preserveAspectRatio="xMidYMid slice" clip-path="url(#lens)" href="${artwork(branch.n-1)}"/>
      <text x="128" y="539" text-anchor="middle" fill="currentColor" font-size="17">旁读图版　＋</text></g>
    <a href="#${g?branch.id:'map'}"><text x="128" y="587" text-anchor="middle" fill="currentColor" font-size="20">← 返回</text></a></g>`
}
function draw(current,selected) {
  const b=current?.branch||current, g=current?.group||(current?.items?current:null)
  const crumbs=[itemLink('map','全树'),b&&itemLink(b.id,b.name),g&&itemLink(g.id,g.name)]
  $('#crumbs').innerHTML=crumbs.filter(Boolean).join('<span>/</span>')
  $('#diagram').innerHTML=`<svg viewBox="0 0 1000 770" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="交互艺术树">${b?focusTree(b,g,current):overview(selected)}</svg>
    <div class="mob">${(g?g.items:b?b.groups:branches).map(n=>itemLink(n.id,esc(n.name))).join('')}</div>`
}
function pathView(i) {
  const p=leads[i], detail=profile?.cases[i]
  const relevant=seminars.flatMap(([name,,,,,names],s)=>names.some(n=>p.anchors.includes(n))?[itemLink('s'+s,name)]:[])
  return `${itemLink('map','← 全部线索','back')}${summary(num(i+1)+'　/　'+p.area,p.name)}
    ${vignette(i)}<p>${detail?.claim||p.claim}</p>
    ${detail?section('依据 · '+detail.strength,detail.evidence.map(([s,refs])=>`<p>${s}</p><div class="refs">${refs.map(k=>external(profile.sources[k])).join('')}</div>`).join('')):''}
    ${section('沿着这些枝条看',joinNodes(p.anchors))}
    ${section('另一种解释',`<p>${detail?.contrast||p.contrast}</p>`)}
    ${detail?section('怎样区分',`<p>${detail.test}</p>`):''}
    ${section('相关研讨课',`<div class="chips">${relevant.join('')}</div>`)}`
}
function overviewPanel(){
  return `${summary(profile?'私人版　/　研究侧写':'选题地图　/　跨域阅读',profile?'你的研究线索':'从一个问题出发')}
    ${vignette(0)}<p>${profile?profile.intro:'点选树上的分支，逐层找到研究对象与问题。也可以从下面的七条线索横穿不同媒介、历史与理论。'}</p>
    ${profile?itemLink('portrait','查看完整侧写与证据边界 ↗','more'):''}
    <div class="paths">${leads.map((l,i)=>itemLink('p'+i,`<b>${num(i+1)}</b><span>${l.name}<small>${l.area}</small></span><em>↗</em>`,'line')).join('')}</div>
    <p class="minor">◆ ${profile?'实心红菱形标出与已有实作相关的方向，空心是待检验的关联。':'菱形标出跨分支的研究线索。'} 选方向或研讨课即可加入选题夹。</p>`
}
function onTree(x){
  const g=x.group||(x.items?x:null)
  if(!g)return `${itemLink('map','← 全树','back')}${summary(x.groups.length+' 组　/　'+count(x)+' 个方向',x.name)}
      ${x.groups.map(g=>listRow(g,`${g.items.length} 项　${g.items.slice(0,2).map(l=>l.name).join('、')}…`)).join('')}`
  const intro=`${itemLink(x.group?g.id:g.branch.id,'← '+(x.group?g.name:g.branch.name),'back')}`
  if(!x.group)return `${intro}${summary(g.branch.name,g.name)}<p>${g.lens}</p>
    ${g.items.map(l=>listRow(l,l.work)).join('')}<h3>专题文献入口</h3>${external(g.source)}`
  const related=leads.flatMap((p,i)=>p.anchors.includes(x.name)?[itemLink('p'+i,p.name)]:[])
  const topics=seminars.flatMap(([title,,,,,names],i)=>names.includes(x.name)?[itemLink('s'+i,title)]:[])
  return `${intro}${summary(x.branch.name+(match(x)?'　◆ '+match(x):''),x.name)}
    <h3>研究对象</h3><p>${esc(x.work)}</p>
    <h3>切入问题</h3><p class="question">${esc(x.question)}</p>${saveButton(x.id)}
    ${profile?.links[x.name]?section('与你的关联',`<p>${profile.links[x.name]}</p>`):''}
    <h3>专题争议</h3><p>${esc(g.lens)}</p>${external(moreSources[x.name]||g.source)}
    ${related.length?section('交叉线索',`<div class="chips">${related.join('')}</div>`):''}
    ${topics.length?section('相邻研讨课',`<div class="chips">${topics.join('')}</div>`):''}
    ${section('同枝比较',joinNodes(g.items.filter(t=>t!==x).map(t=>t.name)))}`
}
function course(i){
  const [name,q,school,code,title,anchors]=seminars[i]
  return `${itemLink('seminars','← 全部研讨课','back')}${summary('候选研讨课　/　'+num(i+1),name)}<p class="question">${q}</p>${saveButton('s'+i)}
    ${section('关联方向',joinNodes(anchors))}
    <h3>可比较的案例</h3>${anchors.map(n=>byName.get(n)).filter(Boolean).map(x=>listRow(x,x.work)).join('')}
    <h3>真实院校课程参照</h3><p>${code} · ${esc(title)}</p>${external(catalogs[school])}
    <p class="minor">编号和英文原名来自学校研究生目录。这里的中文题目、选例与比较问题为独立拟题，供选课讨论。</p>`
}
function seminarList(){
  return `${summary('公立大学研究生目录参照','候选研讨课')}<p>先选想争论的问题。中文题目为本项目拟定，点开可看对应的真实课程编号、目录与案例。暂不安排课时和作业。</p>
    ${seminars.map(([s,q],i)=>itemLink('s'+i,`<b>${num(i+1)}</b><span>${s}<small>${q}</small></span><em>${saved.has('s'+i)?'✓':'↗'}</em>`,'line')).join('')}`
}
function savedPanel(){
  const rows=Array.from(saved).map(id=>{
    const leaf=lookup.get(id),s=seminars[+id.slice(1)]
    return leaf?[id,leaf.name,leaf.work,leaf.question]:[id,s[0],'候选研讨课',s[1]]
  })
  const write=rows.map(([,name,obj,q])=>`## ${name}\n${obj}\n\n${q}`).join('\n\n')
  return `${summary('本机保存　/　'+rows.length+' 项','选题夹')}
    ${rows.length?`<p>并置问题与研究对象，看看哪些题目在追问同一件事。可以只留一个，也可以把几项发给我继续讨论。</p>
    <a class="save" download="我的选题.md" href="data:text/markdown;charset=utf-8,${encodeURIComponent(write)}">导出所选题目 ↓</a>
    ${rows.map(([id,name,obj,q])=>`<section>${itemLink(id,esc(name)+' ↗','pick')}<small>${esc(obj)}</small><p>${esc(q)}</p><button data-add="${id}">移出</button></section>`).join('')}`:
    `<p>暂时没有选择。点击一项细分方向或候选研讨课，可以先将它留在这里。选择仅保存在当前浏览器。</p>${itemLink('index','浏览全部方向 →','more')}`}`
}
function portrait(){
  return `${itemLink('map','← 全树','back')}${summary('仅在本机　/　创作侧写','你怎样让世界显形')}
    ${profile.story.map(([title,txt,refs])=>section(title,`<p>${txt}</p><div class="refs">${refs.map(k=>external(profile.sources[k])).join('')}</div>`)).join('')}
    ${leads.map((l,i)=>itemLink('p'+i,`<span>${l.name}<small>${profile.cases[i].strength}</small></span><em>↗</em>`,'line')).join('')}`
}
function about(){
  return `${summary('阅读说明','一棵可修订的树')}
    <p>这里按历史、审美、媒介和研究问题组织材料。树枝表示查找路径，不宣称一种风格从另一种风格演化而来。同一件作品可以进入多条路径。</p>
    <p>时代划分只是检索便利，不能套用于所有地区。艺术的边界持续变化，这份选择性索引无法囊括每一种地方传统与当代实践。可用全树索引和搜索查找被不同命名遮蔽的关系。</p>
    <h3>资料怎样使用</h3><p>各组提供博物馆、学术机构或创作者的研究入口。入口为专题提供背景，未必收录组内每一件作品。研究问题是供质疑的命题，不代表馆方结论。</p>
    <h3>图版与作品</h3><p>七幅横向题图为程序绘制的原创版画。分支里的圆形图版可以放大。分支图版供对照观看，具体研究对象以各个细目的题名为准。</p><div class="refs">${plates.filter(Boolean).map(p=>external([p[1],p[3]])).join('')}</div><h3>公立大学研究生课程目录</h3>${catalogs.map(c=>`<p>${external(c)}</p>`).join('')}
    <p>目录用于核对课程编号与研究方向，不保证在某一学期开设。选题夹的保存与导出在本机完成。</p>${itemLink('map','返回艺术树 →','more')}`
}
const panel=$('#read')
const input=$('input')
const catalog=()=>`${summary(`${groups.length} 组　/　${leaves.length} 项`,'细目索引')}
  <p>展开后选择任一细目。搜索同时查找分支、作品名与研究问题。</p>
  ${branches.map(b=>`<details><summary style="--tone:${b.color}">${b.name}<small>${count(b)}</small></summary>
    ${b.groups.map(g=>`<h3>${itemLink(g.id,esc(g.name)+' ↗')}</h3>${joinNodes(g.items.map(x=>x.name))}`).join('')}</details>`).join('')}`
function filter(){
  const q=input.value.trim().toLowerCase()
  if(!q)return render()
  const tokens=q.replace(/李沙育|利萨如|利沙茹|lissajous/g,'李萨如').split(/\s+/)
  const hits=leaves.filter(x=>tokens.every(t=>x.search.includes(t)))
  const topics=seminars.flatMap(([title,question,,code,en],i)=>tokens.every(t=>(title+question+code+en).toLowerCase().includes(t))?[itemLink('s'+i,title+' ↗','line')]:[])
  panel.innerHTML=`${summary('全树搜索',`${hits.length} 个方向 · ${topics.length} 门课`)}
  ${!hits.length&&!topics.length?'<p>试试更短的词，如「手卷」「李萨如」「知觉」或「参与」。</p>':''}
  ${topics.join('')}${hits.map(x=>listRow(x,x.work)).join('')}`
  panel.scrollTop=0
  draw(null,new Set(hits.map(x=>x.id)))
  $('#workspace').classList.add('filtering')
}
function render() {
  input.value=''
  $('#workspace').classList.remove('filtering')
  const key=location.hash.slice(1)||'map', x=lookup.get(key)
  let page='map', selected
  if(x)panel.innerHTML=onTree(x)
  else if(key==='index'){page='index';panel.innerHTML=catalog()}
  else if(key==='seminars'){page=key;panel.innerHTML=seminarList()}
  else if(key==='saved'){
    page=key;panel.innerHTML=savedPanel()
    selected=new Set(Array.from(saved).flatMap(id=>id.startsWith('s')?seminars[+id.slice(1)][5].map(n=>byName.get(n).id):[id]))
  }
  else if(key==='about')panel.innerHTML=about()
  else if(key==='portrait'&&profile)panel.innerHTML=portrait()
  else if(/^[sp]\d+$/.test(key)&&(key[0]==='s'?seminars:leads)[+key.slice(1)]){
    const i=+key.slice(1),isCourse=key[0]==='s'
    if(isCourse)page='seminars'
    panel.innerHTML=isCourse?course(i):pathView(i)
    selected=new Set((isCourse?seminars[i][5]:leads[i].anchors).map(n=>byName.get(n).id))
  } else panel.innerHTML=overviewPanel()
  draw(x,selected)
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page))
  panel.scrollTop=0
  $('#total').textContent=saved.size
  document.title=panel.querySelector('h1').textContent+' · 艺术树'
  if(matchMedia('(max-width:800px)').matches){
    requestAnimationFrame(()=>{
      if(key==='map')window.scrollTo(0,0)
      else panel.scrollIntoView({block:'start'})
    })
  }
}
function notify(s) {
  const el=$('#toast')
  el.hidden=false
  el.textContent=s
  clearTimeout(notify.timer)
  notify.timer=setTimeout(()=>el.hidden=true,2500)
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-add]')
  const a=e.target.closest('a[href^="#"]')
  if(a&&a.hash===(location.hash||'#map')) {e.preventDefault();render()}
  if(!btn)return
  const id=btn.dataset.add
  if(saved.has(id))saved.delete(id)
  else saved.add(id)
  try{
    localStorage.setItem(storage,JSON.stringify([...saved]))
    notify(saved.has(id)?'已加入选题夹':'已移出选题夹')
  }catch{notify('本机未能持久保存，请在关闭前导出选择。')}
  const position=panel.scrollTop
  render()
  panel.scrollTop=position
})
input.oninput=filter
input.onkeydown=e=>{
  if(e.key==='Escape'){input.value='';render()}
  if(e.key==='Enter'&&input.value.trim())panel.querySelector('a')?.click()
}
window.addEventListener('hashchange',render)
$('#stats').textContent=`${branches.length} 个分支　/　${groups.length} 个专题　/　${leaves.length} 个细目　/　${seminars.length} 门候选课`
render()

// All labels remain text in the printable, zoomable tree.
function makePoster() {
  const cols=4, columnWidth=800, width=cols*columnWidth+100
  let sections='',maxY=0
  const offset=Array(cols).fill(225)
  for(let i=0;i<branches.length;i++){
    const b=branches[i],col=i<4?0:i<7?1:i<10?2:3,x=95+col*columnWidth,y=offset[col]
    let pos=70
    const titles=b.groups.map(g=>{
      const start=pos
      const labels=g.items.map(l=>{
        pos+=23
        const hot=mark.has(l.name)||known.has(l.name)
        return `<path d="M266 ${pos-6}h30" stroke="${b.color}"/><circle cx="296" cy="${pos-6}" r="${hot?5:3}" fill="${hot?'#d25427':b.color}"/><text x="309" y="${pos}" font-size="16">${esc(l.name)}</text>`
      }).join('')
      const mid=Math.round((start+pos)/2)+6
      const [name,period]=g.name.split(' · ')
      const lines=[name.slice(0,13),name.slice(13),period].filter(Boolean)
      const title=lines.map((s,k)=>`<text x="24" y="${mid+21*k}" font-size="${k===0?16:14}" font-weight="${k===0?600:400}" fill="${b.color}">${esc(s)}</text>`).join('')
      const group=`<path d="M0 ${mid-6}h16M248 ${mid-6}h18M266 ${start+17}V${pos-6}" stroke="${b.color}" fill="none"/>${title}${labels}`
      pos+=24
      return group
    }).join('')
    offset[col]=y+pos+88
    maxY=Math.max(maxY,y+pos)
    sections+=`<g transform="translate(${x} ${y})"><path d="M0 32V${pos-40}" stroke="${b.color}" opacity=".65"/><text font-size="31" font-weight="700" fill="${b.color}">${num(i+1)}　${b.name}</text>${titles}</g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${maxY+65}" width="${width}" height="${maxY+65}" style="background:#faf8f0" font-family="PingFang SC, Microsoft YaHei, sans-serif" fill="#1b302c"><rect width="100%" height="100%" fill="#faf8f0"/><text x="90" y="106" font-size="58" font-weight="700">艺术树</text><text x="370" y="102" font-size="27">${esc($('#stats').textContent)}　 ·　朱红标记为研究线索</text><path stroke="#4d5147" d="M90 149H${width-90}"/>${sections}</svg>`
}
let posterURL
const dialog=$('#poster')
$('#picture button').onclick=()=>$('#picture').close()
$('#diagram').addEventListener('click',e=>{
  const lens=e.target.closest('[data-plate]')
  if(lens)openArt(Number(lens.dataset.plate))
})
$('#diagram').addEventListener('keydown',e=>{
  if(e.target.hasAttribute('data-plate')&&['Enter',' '].includes(e.key)){
    e.preventDefault()
    openArt(Number(e.target.dataset.plate))
  }
})
$('#showall').onclick=()=>{
  if(!posterURL){
    posterURL=URL.createObjectURL(new Blob([makePoster()],{type:'image/svg+xml;charset=utf-8'}))
    $('#download').href=posterURL
    $('.pan').innerHTML=`<img alt="艺术树全部细目" src="${posterURL}">`
  }
  dialog.showModal()
  $('.pan img').style.width=Math.max(1280,$('.pan').clientWidth)+'px'
}
function zoom(factor) {
  const picture=$('.pan img'),pan=$('.pan'),w=picture.width
  const scale=Math.max(400,Math.min(6400,w*factor))/w
  const x=pan.scrollLeft+pan.clientWidth/2,y=pan.scrollTop+pan.clientHeight/2
  picture.style.width=(w*scale)+'px'
  pan.scrollTo(x*scale-pan.clientWidth/2,y*scale-pan.clientHeight/2)
}
$('#bigger').onclick=()=>zoom(1.5)
$('#smaller').onclick=()=>zoom(1/1.5)
$('#close').onclick=()=>dialog.close()
