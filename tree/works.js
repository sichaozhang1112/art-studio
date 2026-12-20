// Each entry identifies the selected work separately from its tree cover.
// [title, primary source, publisher & type, optional plate, credit, plate source]
const works = {...historyWorks,...theoryWorks,...formWorks,...mediaWorks}
const films = {
  b10g0l2:['1894 · 弗雷德·奥特打喷嚏','Edison_kinetoscopic_record_of_a_sneeze%2C_January_7%2C_1894.webm'],
  b10g0l3:['工厂大门 · 第三版','La_Sortie_de_l%27usine_Lumi%C3%A8re_%C3%A0_Lyon%2C_III.webm'],
  b10g0l4:['1896 · 贵妇失踪记','Escamotage_d%E2%80%99une_dame_chez_Robert-Houdin_by_Georges_M%C3%A9li%C3%A8s.ogv'],
  b10g0l5:['安娜贝尔的蛇形舞 · 手工着色','Annabelle_Serpentine.ogv']
}
const texts = {
  b9g7l0:['无边落木萧萧下，','不尽长江滚滚来。'],
  b9g7l1:['寻寻觅觅，','冷冷清清，','凄凄惨惨戚戚。'],
  b9g8l0:['Longtemps, je me suis couché','de bonne heure.']
}
const studyHints = {
  b11g1l0:'点入新的斑点，观察边缘如何相接。',
  b11g1l1:'放入一枚滑翔机，追踪它留下的四代套色。',
  b11g2l0:'点按让附近的鸟散开，看转向如何传到后排。',
  b11g6l0:'点按切换两路频率比，留意相位移动留下的余辉。'
}

function playerUrl(link) {
  const u=new URL(link)
  if(u.hostname==='www.youtube.com'&&u.searchParams.has('v'))
    return 'https://www.youtube-nocookie.com/embed/'+u.searchParams.get('v')
  if(u.hostname==='vimeo.com'&&/^\/\d+$/.test(u.pathname))
    return 'https://player.vimeo.com/video'+u.pathname
  if(u.hostname==='www.nfb.ca'&&/^\/film\/[\w-]+\/$/.test(u.pathname))
    return link+'embed/player/'
  return ''
}

function artworkModes(node) {
  const id=node.id
  const [,link,,file]=works[id]
  const modes=[]
  if(texts[id])modes.push(['text','原文选读'])
  if(films[id])modes.push(['film','影片'])
  if(recordings[id])modes.push(['recording','聆听'])
  if(liveStudies[id])modes.push(['study','互动示例'])
  if(playerUrl(link))modes.push(['online','播放'])
  if(file&&!recordings[id])modes.push(['plate','作品图版'])
  if(id==='b7g9l0')modes.push(['print','广重原版画'])
  if(!modes.length)modes.push(['source','作品入口'])
  if(file!==figure(node)[0]||modes.length>1)modes.push(['cover','封面'])
  return modes
}
function still(pic) {
  return `<button class="big" aria-label="放大或还原图像"><img src="${esc(asset(pic[0]))}" alt="${esc(pic[1])}"></button>`
}
function studyMarkup(node,mode) {
  const id=node.id
  const [name,url,provider,file,creditLine,source]=works[id]
  const plate=file?[file,name,creditLine,source||url]:null
  const cover=figure(node)
  if(mode==='text')return `<figure class="readingPlate">${image(node)}<blockquote>${texts[id].join('<br>')}</blockquote></figure><div class="credit">原文节选 · ${external(provider,url)}</div>`
  if(mode==='print')return still(formImages.b7g9)+credit(formImages.b7g9)
  if(mode==='film'){

    const [label,filename]=films[id]
    return `<video poster="${asset(`tree/art/media-works/${id}-still.jpg`)}" src="${asset(`tree/art/media-works/${id}.mp4`)}" preload="metadata" controls playsinline aria-label="${esc(name)}"></video>
      ${credit(['',label,'维基共享资源 · 公版 · 无声转码','https://commons.wikimedia.org/wiki/File:'+filename])}`
  }
  if(mode==='recording'){
    const [path,performer,href]=recordings[id]
    return `${still(plate||cover)}
      <audio controls preload="metadata" src="${asset(path)}" aria-label="${esc(name)}"></audio>
      ${credit(['','录音',performer,href])}${plate?credit([file,'图版',creditLine,source||url]):credit(cover)}`
  }
  if(mode==='study'){
    return `<canvas width="720" height="480" aria-label="${liveStudies[id]}"></canvas>
      <div class="credit">原创互动示例 · ${liveStudies[id]}　${studyHints[id]}</div>`
  }
  if(mode==='plate')return still(plate)+credit([file,'图版',creditLine,source||url])
  if(mode==='cover')return still(cover)+credit(cover)
  const play=mode==='online'&&location.protocol!=='file:'
  const action=/原文|诗人|译本|试读|书页|文库|文献|手稿|文章|原书/.test(provider)?'阅读原文':/音频|试听|录音|歌曲/.test(provider)?'收听作品':/影片|录像|演出选段|视频|放映|演示|片段|视频|短片/.test(provider)?'查看影像':/交互|游戏|模拟|互动/.test(provider)?'前往体验':'查看作品'
  return `<div class="workLink">
    ${image(node)}
    ${play?`<button data-play>▶　加载${esc(new URL(url).hostname.replace(/^www\./,''))} 播放器</button>`:external(action,url)}
  </div><div class="credit">上图为封面 · ${esc(cover[1])}</div>`
}

let discontinue
function stopMedia(){
  discontinue?.()
  discontinue=null
  viewer.querySelectorAll('audio,video').forEach(m=>m.pause())
  viewer.querySelector('iframe')?.remove()
}
function displayMode(node,key) {
  stopMedia()
  viewer.classList.remove('expanded')
  viewer.querySelectorAll('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.mode===key))
  const area=viewer.querySelector('.artwork')
  area.dataset.mode=key
  area.innerHTML=studyMarkup(node,key)
  viewer.scrollTop=0
  if(key==='study')discontinue=playStudy(node.id,area.querySelector('canvas'))
  const play=area.querySelector('[data-play]')
  if(play)play.onclick=()=>{
    const [name,url]=works[node.id]
    area.innerHTML=`<iframe title="${esc(name)}" src="${esc(playerUrl(url))}" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
  }
}
function workStrip(items) {
  return `<div class="workStrip">${items.map(n=>{
    const [name,,,file]=works[n.id]
    const src=films[n.id]?`tree/art/media-works/${n.id}-still.jpg`:file||figure(n)[0]
    return `<button data-find="${n.id}"><img loading="lazy" src="${esc(asset(src))}" alt=""><span>${esc(name)}</span></button>`
  }).join('')}</div>`
}

function workHeader(node){
  const modes=artworkModes(node)
  const [title,url,provider]=works[node.id]
  return `<div class="artbar">${modes.map(([key,label])=>`<button data-mode="${key}">${label}</button>`).join('')}
    <button class="close" aria-label="收起图像">×</button></div>
    <div class="artwork"></div>
    <div class="workTitle"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}<span>↗</span></a><small>${esc(provider)}</small></div>`
}
