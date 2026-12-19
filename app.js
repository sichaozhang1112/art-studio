const $ = selector => document.querySelector(selector);
const page = $('#page');
const num = n => String(n).padStart(2,'0');
const weekDate = (w,d=0) => {
  const day = new Date(2027,0,4+(w-1)*7+d);
  return `${num(day.getMonth()+1)}.${num(day.getDate())}`;
};
const arrow = '<span aria-hidden="true">↗</span>';
const ext = (url,label) => `<a class="ext" target="_blank" rel="noopener noreferrer" href="${url}">${label} ${arrow}</a>`;
const rubric = [
  ['观察与造型','指向一处实物比例、明度或空间关系，展示观察前后画法的变化。'],
  ['材料与形式','用一对只变一项的试样，解释材料如何影响意义与观看。'],
  ['艺术史与批评','以两件不同语境的作品、可见细节及可查出处，支持并质疑自己的解释。'],
  ['独立研究','分开亲见、推断、引用与未知，保存一个让自己改变主意的反例。'],
  ['创作与呈现','交三件作品、过程版本、陈述与讲评记录，指出观众意见如何影响修改。']
];
const courses = termCourses(0).map(([code,name],i)=>({
  code,name,
  day:['周一','周二','周三','周四','周六'][i],
  time:[60,90,90,60,120][i],
  image:['08.jpg','hands.jpg','form.svg','07.jpg','09.jpg'][i],
  lessons:[historyCourse,drawingCourse,formCourse,theoryCourse,studioCourse][i],
  goal:['用十二件作品串起不同地区的仪式、身体与观看制度。学习把能看见的证据和需要考证的解释分开。','从一只旧鞋画到整间房。用比例、体积、光和边缘组织空间，留下能说明修改过程的大幅素描。','交替处理平面、体积与时间。用对照试样追踪色彩、接缝、受力与观众动作产生的变化。','每周读一个论点，替反方说一次话。把一篇短评改写到既有证据也能回应反驳。','每四周完成一个个人项目。带着问题试作，在讲评后保留能解释修改缘由的前后两版。'][i]
}));
const keyOf = (c,w) => c.code+'/'+w;
const allKeys = Array.from({length:12},(_,i)=>courses.map(c=>keyOf(c,i+1))).flat();
const storageKey = 'art-studio-27Q1-v1';
const blank = () => ({notes:{},done:{},photos:{},scores:{},picks:[]});
const state = blank();
function notice(message,sticky=false) {
  const n = $('#notice');
  clearTimeout(notice.timeout);
  n.textContent = message;
  n.hidden = false;
  if(!sticky) notice.timeout=setTimeout(()=>n.hidden=true,3200);
}
function restore(data) {
  if(data?.version!==1 || !['notes','done','photos','scores'].every(k=>data[k]&&typeof data[k]==='object'&&!Array.isArray(data[k]))) throw Error();
  const next=blank();
  next.picks=[...new Set(Array.isArray(data.picks)?data.picks:[])].filter(i=>Number.isInteger(i)&&i>=0&&i<12).slice(0,2);
  const allowed = [...allKeys,...fields.map((_,i)=>'field'+i),'listening', 'directions', 'baseline', 'assessment','project1','project2','project3'];
  for(const [k,v] of Object.entries(data.notes)) if(allowed.includes(k)&&typeof v==='string') next.notes[k]=v;
  for(const k of allKeys) if(data.done[k]===true) next.done[k]=true;
  for(let i=1;i<=3;i++) if(/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(data.photos[i])) next.photos[i]=data.photos[i];
  rubric.forEach((_,i)=>{if([1,2,3].includes(data.scores[i])) next.scores[i]=data.scores[i]});
  return next;
}
try {
  const saved=localStorage.getItem(storageKey);
  if(saved) Object.assign(state,restore(JSON.parse(saved)));
} catch {notice('无法读取本地档案，请先导出本次笔记以保留记录。',true)}
const snapshot = () => JSON.stringify({...state,version:1});
function save() {
  try {
    localStorage.setItem(storageKey,snapshot());
    return true;
  } catch {
    notice('浏览器未能保存。当前内容仍在本页，请到学习档案导出备份。',true);
    return false;
  }
}
const complete = key => state.done[key]===true;
const tally = (keys=allKeys) => keys.filter(complete).length;
const nextKey = () => allKeys.find(k=>!complete(k));
const heading = (tag,title,body) => `<section class="heading"><div class="tag">${tag}</div><h1>${title}</h1><p>${body}</p></section>`;
const note = (id,label,placeholder) => `<div class="note"><label for="note-${id}">${label}</label><textarea id="note-${id}" rows="4" data-note="${id}" placeholder="${placeholder}"></textarea><small class="saved">记录留在当前浏览器</small></div>`;
const picture = (src,title) => `<button class="art" data-image="27Q1/images/${src}" aria-label="放大${title}"><img src="27Q1/images/${src}" alt="${title}"><span>＋</span></button>`;
function home() {
  const next=nextKey();
  const current=next ? courses.find(c=>next.startsWith(c.code)) : null;
  return `<section class="hero">
    <div><div class="tag"><b>2027 Q1</b> 艺术通识　/　第一学季</div>
    <h1>观看与造物</h1>
    <p>从古埃及的蓝色河马，看到上海街巷里的木蜂。<br class="wide">每周对读一件历史作品与一次当代艺术实验。</p>
    <div class="row lead"><a class="primary" href="#${next||'journal'}">${!next?'回看季度档案':tally()?'继续学习':'开始第一课'} <span>→</span></a><a class="link" href="#now">当代现场 ${arrow}</a><a class="link" href="#start">入学导读 ${arrow}</a></div>
    <div class="meta">${next&&tally()?`下一课　${current.code} · 第 ${next.split('/')[1]} 周`:'01.04 — 03.28　 ·　 12 周　 ·　 每周 7 小时'}</div></div>
    <img class="front" src="27Q1/images/front.png" alt="石膏头像、铅笔手稿、朱红圆面与蓝色笔触的课程拼贴插图">
  </section>
  <section><div class="linehead"><h2>本季课程 <small>05</small></h2><a class="link" href="#schedule">查看周课表 <span>→</span></a></div>
    <div class="cards">${courses.map(c=>{
      const keys=allKeys.filter(k=>k.startsWith(c.code));
      return `<a class="course" href="#${keys.find(k=>!complete(k))||keys[0]}">
      <div class="photo"><img src="27Q1/images/${c.image}" alt=""></div>
      <div class="row"><b class="code">${c.code}</b><small>${c.day} · ${c.time} 分钟</small></div>
      <h3>${c.name} ${arrow}</h3><div class="row meter"><progress value="${tally(keys)}" max="12"></progress><small>${tally(keys)} / 12</small></div></a>`;
    }).join('')}</div>
  </section>
  <a class="item special" href="#now"><b class="code">开学特讲</b> 把一片湖剪成节拍 · 埃利亚松的声光实验 ${arrow}</a>
  <section class="section"><div class="linehead"><h2>个人项目 <small>03</small></h2><a class="link" href="#projects">查看任务书 <span>→</span></a></div>
  ${projects.map((p,i)=>`<a class="projectline" href="#project${i+1}"><b class="code">W${num(i*4+1)} — ${num(i*4+4)}</b><h3>${p.title}</h3><span>${p.medium}</span>${arrow}</a>`).join('')}</section>`;
}
function schedule() {
  return `${heading('2027 Q1　/　01.04 — 03.28','每周课表','每周五节，共 420 分钟，已包含作业与讲评。周五可补课或看展，周日整理档案。选择课名直接进入讲义。')}
    <div class="row tools"><span>已完成 ${tally()} / 60 节</span><button class="link" data-print>打印课表 ↗</button></div>
    <div class="calendar"><div class="week labels"><b>周次</b>${courses.map(c=>`<div><small>${c.day} · ${c.time} 分钟</small><b>${c.name}</b><i>${c.code}</i></div>`).join('')}</div>
    ${Array.from({length:12},(_,i)=>{
      const w=i+1;
      return `<div class="week ${w%4===0?'jury':''}"><div><b>W${num(w)}</b><small>${weekDate(w)} – ${weekDate(w,6)}</small>${w%4===0?'<em>项目讲评</em>':''}</div>${courses.map(c=>{
        const key=keyOf(c,w);
        return `<a class="${complete(key)?'done':''}" href="#${key}"><small>${c.day} ${c.code} · ${c.time} 分钟</small>${complete(key)?'✓ ':''}${c.lessons[i].title}${c.code==='AH101'?`<i class="partner">× ${contemporary[i].artist.split('（')[0]}</i>`:''}</a>`;
      }).join('')}</div>`;
    }).join('')}</div><p class="hint">1 月 1 至 3 日做入学小练习，3 月 29 至 31 日留给改稿和归档。日期为建议节奏，可以顺延。</p>`;
}
function projectView(n) {
  const p=projects[n-1];
  return `<section class="project"><div class="tag">项目 0${n}　 /　 第 ${n*4-3} – ${n*4} 周　 ·　 ${p.medium}</div><h2>${p.title}</h2><p>${p.brief}</p>
    <div class="split"><div><h4>准备</h4><p>${p.materials}</p><h4>提交清单</h4><p>${p.submit}</p></div>
    <div>${studioCourse.slice(n*4-4,n*4).map((s,i)=>{
      const w=n*4-3+i;
      return `<a class="item" href="#STU101/${w}"><b class="code">W${num(w)}</b> ${s.title} <span>${complete('STU101/'+w)?'✓':'↗'}</span></a>`;
    }).join('')}</div></div>
    <details ${state.photos[n]?'open':''}><summary>作品留档 · ${state.photos[n]?'已附代表图':'添加代表图与修改记录'}</summary>
    <div class="split"><div><div id="photo${n}" class="workPhoto"></div>
    <label class="file">${state.photos[n]?'更换':'选择'}一张代表图<input type="file" accept="image/jpeg,image/png,image/webp" data-photo="${n}"></label> <button class="link" data-remove="${n}" ${state.photos[n]?'':'hidden'}>移除</button>
    <small>仅保存压缩预览，请自行保留原件。</small></div>
    ${note('project'+n,'作品说明与修订','题名、尺寸、材料和分工。记录一条反馈原话、修改决定与代价。')}</div></details></section>`;
}
function critique() {
  return `<details class="crit"><summary>25 分钟讲评怎么做</summary>
  <p>2 分钟静看，作者暂时不解释。4 分钟由观看者指出记得最清楚的细节。5 分钟由作者问一个具体问题，例如“在哪一页你开始改变看法？”再给观看者 5 分钟问中性问题，把“为什么不画大点”改成“尺寸是怎么决定的”。</p>
  <p>用 5 分钟在作者同意后分享建议。最后 4 分钟，作者写下要保留和要修改的各一处。下次评图带来两个版本。独自练习时隔夜复看，明记为自评，等有机会再补外部反馈。</p>
  ${ext('https://lizlerman.com/critical-response-process/','讲评参考 · Liz Lerman 的四步回应法')}</details>`;
}
function projectPage(n) {
  return `${heading('STU101　/　工作室任务书','个人项目','第 4、8、12 周各安排一次讲评。每件作品至少带来一个试作和一个修订版，最后把三件作品放在一起展出。')}
  <div class="pills"><a href="#projects" class="${!n?'active':''}">全部</a>${projects.map((p,i)=>`<a class="${n===i+1?'active':''}" href="#project${i+1}">${p.title}</a>`).join('')}</div>
  ${projects.map((_,i)=>!n||n===i+1?projectView(i+1):'').join('')}${critique()}`;
}
const refs = [
  ['https://www.risd.edu/academics/experimental-and-foundation-studies/foundation-year-program','RISD · 基础年工作室','素描、设计、空间动态并行，制作途中与终稿都评图。'],
  ['https://www.arts.ac.uk/subjects/fine-art/undergraduate/ba-hons-fine-art-csm','中央圣马丁 · 纯艺术本科','把作品的制作地点与遇见观众的地点一起研究，让展示从第一年开始。'],
  ['https://arts.columbia.edu/visual-arts-sound-art/graduate','哥伦比亚大学 · 视觉艺术研究生课程','独立创作、批评研讨、开放工作室与两阶段展览并行。'],
  ['https://pz.harvard.edu/resources/see-think-wonder','哈佛 Project Zero · 观察练习','先看，再解释，追问什么证据能支持自己的读法。']
];
function pathView() {
  return `${heading('全年路径　/　2027','一年，四个学季','全年 48 个教学周，每周约 7 小时，合计 336 小时。前三个月打基础，再试十二种媒介，带着两个方向研究同一问题，年底完成一次独立展览。')}
  <aside>这是把本科基础训练和研究生创作方法压缩到一年的自学安排。完成标准看作品、研究与讲评，不对应正式学位。27Q1 已有完整教材，后三季为课程预排。</aside>
  ${terms.map(([title,...args],i)=>`<section class="year"><div><b class="code">${termCode(i)}　/　${['1–3 月 · 通识基础','4–6 月 · 广泛试作','7–9 月 · 方向比较','10–12 月 · 独立研究'][i]}</b><h2>${title}</h2><p>${args[5]}</p></div>
  <div>${args.slice(0,5).map((c,j)=>`<div class="pathcourse"><small>${courses[j].day}</small>${i?c:`<a href="#${courses[j].code}/1">${c} ↗</a>`}</div>`).join('')}
  <h4>季末交付</h4><p>${args[6]}</p><a class="ext" href="${i?(location.protocol==='file:'?'':'https://github.com/sichaozhang1112/art-studio/blob/main/')+termCode(i)+'/README.md':'#schedule'}">${i?'查看季度计划':'打开本季课表'} ↗</a>
  ${i===1?'　<a class="ext" href="#fields">认识十二个方向 ↗</a>':''}</div></section>`).join('')}
  <h2>怎样判断可以结业</h2><p class="reading">请一位熟悉媒介的人和一位陌生观众分别看展。让他们先复述一件作品的问题，再指出最无说服力的地方。你能否用作品细节解释一种形式选择，用资料和反例修正一次判断，并明确交代合作、借用和仍未解决的问题？把回答和改稿编入作品集。若有一项说不清，带着缺口再试一版。</p>
  <a href="#start" class="link">了解课程设计与来源 ↗</a>`;
}
function compareFields() {
  return state.picks.map(i=>`<section><div class="tag">方向 ${num(i+1)}</div><h3>${fields[i].name}</h3>${ext(fields[i].url,fields[i].work)}<p>${fields[i].test}</p>
    <blockquote class="record" data-record="field${i}"></blockquote><button class="link" data-open-field="${i}">回到试作笔记 ↗</button></section>`).join('');
}
function atlas() {
  const choices=fields.map((f,i)=>state.picks.includes(i)?f.name:null).filter(Boolean);
  return `${heading('27Q1 初识　/　27Q2 轮试','方向图鉴','第一季就可以从这里挑作品看。第二季每周深试一种媒介，先记录过程，再选两个值得用同一问题深入比较的方向。')}
  <h2>从三个问题出发</h2>
  <p class="hint">如果时间、自然现象或交互规则经常让你停下，可以从第一组开始。再选一个平时会略过的方向，用实际的制作体验检验兴趣。</p>
  <div class="portfolio routes">
  <section><b class="code">01　时间、声音与装置</b><h3>一分钟能有多长？</h3>
  <p>一首十秒影像诗和一部持续二十四小时的${ext('https://www.moma.org/calendar/exhibitions/5746','马克雷《时钟》')}把时长推向两端。后者把银幕时间与当地钟点对齐。${ext('https://www.akinorigoto.com/toki-walk','后藤映则')}则让光逐次照出旋转雕塑里的步态。我最想让你先试这条路，把观众停留的时间也纳入构图。</p>
  <button class="link" data-open-field="4">05 声音艺术 ↘</button>　<button class="link" data-open-field="7">08 扩展电影 ↘</button></section>
  <section><b class="code">02　规则与生成系统</b><h3>作品能偏离作者吗？</h3>
  <p>${ext('https://iancheng.com/faq','郑伊安的实时模拟')}把角色的行动目标放进不断变化的环境。如果你被摩尔纹或生成花园吸引，试着把“描摹会改变原物”写成三行操作指令。把规则交给一个会误解它的人，比较意外发生时，你急着修正，还是先观察它怎样长下去。</p>
  <button class="link" data-open-field="8">09 生成绘图 ↘</button>　<button class="link" data-open-field="9">10 互动装置 ↘</button></section>
  <section><b class="code">03　场所、记忆与权力</b><h3>谁能讲述这条路？</h3>
  <p>${ext('https://cardiffmiller.com/walks/jena-walk-memory-field/','卡迪夫的耶拿声音漫步')}让脚下的风景与日记、历史声响重叠。同一条路，对居民和访客也可能有截然不同的意义。这一组值得拿来挑战自己，试着让一段被忽略的使用史改变你布置空间的方式。</p>
  <button class="link" data-open-field="3">04 场域装置 ↘</button>　<button class="link" data-open-field="11">12 社会实践 ↘</button></section></div>
  <section class="section"><h2>十二种媒介，十二次试作</h2>
  <p class="hint">也挑一项平常会跳过的方向，例如先给旧衣服缝出重量，再想它是否需要声音。每项末尾可写笔记并纳入下方比较。</p>
  ${fields.map((f,i)=>`<details class="field"><summary><b class="code">${num(i+1)}</b>${f.name}<small>${f.work}</small></summary>
    <div class="reading"><p>${f.concept}</p>${ext(f.url,f.work)}<h4>30 分钟试作</h4><p>${f.test}</p>
    ${note('field'+i,'试作记录','哪一刻最想推翻重来？这个媒介能做到其他媒介做不到的什么？成本和时间允许继续吗？')}
    <button data-pick="${i}" class="link" aria-pressed="${state.picks.includes(i)}">${state.picks.includes(i)?'✓ 已入选 · 移出':'＋ 纳入比较'}</button>　<button class="link" data-compare>查看比较 ↓</button></div></details>`).join('')}
  <h2 id="compare-title">留下两个方向</h2>
  <p id="picked">${choices.length?choices.join('　×　'):'还没有选择。展开任一方向，看代表作和微实验。'}</p>
  <div id="compare" class="split">${compareFields()}</div>
  ${note('directions','我的方向比较','两次试作各有什么值得再做？如果不能用最熟悉的工具，我会选哪种媒介？下次只改什么？')}
  <a class="link" href="#path">带着选择看全年安排 →</a></section>`;
}
function start() {
  return `${heading('入学导读　/　01.01 — 01.03','先看看你怎么观察','用一张纸和一支笔，花 30 分钟做一次不打分的入学练习。结果只决定哪里要多练，不限定将来做哪一类艺术。')}
  <section class="reading">
  <h2>一件物，三次看</h2>
  <p>挑一个有磨损的日用品。先用 3 分钟凭记忆画它，再拿到面前用 10 分钟写生。用 7 分钟只画它周围的空隙。最后 10 分钟对照三张图，量一个比例，找一条之前没看见的边，指出一处你宁愿保留的变形。写一句可以被下一张画推翻的判断。</p>
  ${note('baseline','给第十二周的自己','记忆替我补了什么？有什么证据？我想试一种什么陌生的做法？')}
  <p>如果三张画的比例几乎一样，先量实物校验，再试一次陌生角度。若形准确却说不清为何取舍，在美学课多写一个反例。若容易停在草图阶段，先约好第 4 周的桌面讲评。</p>
  <h2>一周怎样学</h2>
  <p>周一读画，周二画实物，周三做材料试验，周四带着反方读理论，周六完成项目。把一张失败稿、一段原话和一次修改留下来。每节末尾可写笔记并标记完成，勾选只记录进度。第 4、8、12 周用实物或记录复核学习成果。</p>
  <p>先备普通纸、铅笔、橡皮、尺、剪刀、胶带、废包装与两三支色笔。后面按需找布、细杆、夹子、纸板、镜子、台灯和可混色的水粉。大幅画可拼接小纸。外文选读和馆藏链接需联网，中文讲义、实验与课表可离线使用。</p>
  <a class="primary" href="#AH101/1">读第一件作品 <span>→</span></a>　<a class="link" href="#now">试听开学特讲 ↗</a>
  <h2>你的起点</h2>
  <p>从你做过的项目或日常收藏里挑三件东西。逐一写下吸引你停留的瞬间。举例来说，在 ${ext('https://github.com/sichaozhang1112/interaction-lab','Interaction Lab')} 的夏塘里，你更想画清水面的反光、听到涟漪，还是改变鱼群对触碰的反应？三种回答指向不同的练习。</p>
  <p>再找一件原本会略过的作品，先为它写一段最有力的辩护，再决定是否喜欢。用本季的草图、实物和短评判断自己的起点。<a class="ext" href="#fields">看推荐与对照试作 ↗</a></p>
  <h2>课程从哪里来</h2><p>以下是编排参考。课号、一年节奏、练习与评审要求均为这套自学课程设计。</p>
  ${refs.map(([url,label,body])=>`<p>${ext(url,label)}<br>${body}</p>`).join('')}
  ${critique()}
  <h2>图版与使用范围</h2>
  <p>史论课的馆藏和原文链接随课附上。前十件史例使用大都会开放图像与${ext('https://commons.wikimedia.org/wiki/File:The_Four_Trees_MET_DT832.jpg','莫奈公版图档')}。素描课封面为${ext('https://www.metmuseum.org/art/collection/search/655422','纳图瓦尔《手的习作》')}。课程卡片为局部取景，材料课用原创构成示意。首页拼贴与图底练习树图由 AI 生成，仅作教学插图。</p>
  <p>学习记录保存在当前浏览器。线上版与本地版各自保存，切换前请先<a class="ext" href="#journal">导出档案</a>，换到另一边再导入。备份含笔记和作品预览，请妥善保存。</p></section>`;
}
function journal() {
  const notes=allKeys.filter(k=>state.notes[k]?.trim());
  return `${heading('学习档案　/　2027 Q1','把修改过程留下来',`已完成 ${tally()} / 60 节，写下 ${notes.length} 则课堂笔记，收录 ${Object.keys(state.photos).length} 张代表图。进度、文字与预览只存在当前浏览器，建议每周备份。`)}
    <div class="row lead"><button class="primary" id="export">导出档案 ↓</button><label class="file">导入备份<input type="file" id="import" accept=".json"></label><button class="link" data-print>打印档案 ↗</button></div>
    <div class="section"><h2>入学与作品</h2>
    <a class="item" href="#start">入学观察记录 ${arrow}</a><p class="record" data-record="baseline"></p>
    <div class="portfolio">${projects.map((p,i)=>`<section><div id="photo${i+1}" class="workPhoto"></div><a class="item" href="#project${i+1}">${p.title}${arrow}</a><p class="record" data-record="project${i+1}"></p></section>`).join('')}</div></div>
    <div class="section"><h2>方向比较</h2><a class="item" href="#fields">${state.picks.map(i=>fields[i].name).join('　×　')||'展开方向图鉴'} ${arrow}</a><p class="record" data-record="directions"></p>
    ${fields.map((f,i)=>state.notes['field'+i]?`<h4>${f.name}</h4><p class="record" data-record="field${i}"></p>`:'').join('')}
    ${state.notes.listening?'<h4>开学特讲 · 聆听实验</h4><p class="record" data-record="listening"></p>':''}</div><div class="section"><h2>课堂笔记</h2>${notes.length?notes.map(k=>{
      const [code,w]=k.split('/');
      return `<a class="item" href="#${k}"><b class="code">${code} · ${num(w)}</b>${courses.find(c=>c.code===code).lessons[w-1].title} ${arrow}</a><p class="record" data-record="${k}"></p>`;
    }).join(''):'<p>每节课末尾的笔记会汇集在这里。</p>'}</div>
    <div class="section"><h2>季度评审</h2><p>逐项找出实物或文字证据。若仍有缺口，先补一次对应的练习。五项都有证据后，带着外部评语和一个新问题进入 27Q2。</p>
    ${rubric.map(([name,why],i)=>`<div class="grade"><div><h4>${name}</h4><p>${why}</p></div><select aria-label="${name}" data-score="${i}">${['未评','需补练','有证据','经外评修订'].map((v,j)=>`<option value="${j}" ${state.scores[i]===j?'selected':''}>${v}</option>`).join('')}</select></div>`).join('')}
    ${note('assessment','评议与下季问题','每项写一件对应的作品或一段文字。哪一个质疑让你改变了做法？下一季要核实什么？')}
    <a class="link" href="#path">衔接 27Q2 · 媒介轮转 →</a></div>`;
}
function quiz(q) {
  return `<div class="quiz"><h3>辨析练习</h3><p>${q[0]}</p>${q.slice(1,4).map((v,i)=>`<button data-choice="${i}">${'ABC'[i]}　${v}</button>`).join('')}<div role="status" id="reason"></div></div>`;
}
// Synthetic pulses let the listener compare two edits of the same timing data.
function mountListening() {
  const slider = $('#quantize');
  const sample = [[0,.06,.31,1.11,1.78,2.08,2.61,3.04,3.82],[1,.14,.76,1.41,2.28,2.88,3.53],[2,.46,.69,1.64,1.72,2.24,3.24,3.67]];
  const events=sample.flatMap(([row,...times])=>times.map(t=>({row,t})));
  const time=t=>t+(Math.round(t*4)/4-t)*Number(slider.value)/100;
  const colors=['#b93c1f','#0e436f','#464731'];
  function draw() {
    $('#timing').innerHTML=`<svg viewBox="0 0 600 130" role="img" aria-label="三行音符，空圈为原始时刻，实心点为调整后的时刻">
    ${Array.from({length:17},(_,i)=>`<path d="M${12+36*i} 8v114" stroke="${i%4===0?'#99998c':'#d9d6ca'}"/>`).join('')}
    ${events.map(({row,t})=>`<g transform="translate(12 ${26+39*row})"><circle cx="${144*t}" r="6" stroke="${colors[row]}" fill="none"/><circle cx="${144*time(t)}" r="5" fill="${colors[row]}"/></g>`).join('')}</svg>`;
    $('#amount').textContent=slider.value+'%';
  }
  slider.oninput=draw;
  draw();
  const play=$('#hear');
  play.onclick=async()=>{
    if(play.disabled)return;
    play.disabled=true;
    slider.disabled=true;
    let ctx;
    try{
      ctx=new AudioContext();
      await ctx.resume();
      const start=ctx.currentTime+.08;
      play.textContent='播放中…';
      const line=$('#cursor');
      line.hidden=false;
      line.animate([{left:'2%'},{left:'98%'}],{duration:4000,delay:80,fill:'forwards'});
      for(const {row,t} of events) {
        const when=start+time(t);
        const osc=ctx.createOscillator(),gain=ctx.createGain();
        osc.frequency.value=[784,440,220][row];
        gain.gain.setValueAtTime(0,when);
        gain.gain.linearRampToValueAtTime(.065,when+.008);
        gain.gain.exponentialRampToValueAtTime(.0001,when+.16);
        osc.connect(gain).connect(ctx.destination);
        osc.start(when);osc.stop(when+.18);
      }
      await new Promise(resolve=>setTimeout(resolve,4270));
      line.hidden=true;
    } catch { notice('此浏览器暂时无法播放声音。可以看点位的合并与分离。') }
    finally {
      if(ctx)ctx.close();
      slider.disabled=false;
      play.disabled=false;
      play.textContent='▶ 播放 4 秒';
    }
  };
}
function nowBlock(w) {
  const x=contemporary[w-1];
  return `<div class="nowBlock"><div class="tag">当代现场　/　${num(w)}</div>
    <h3>${x.artist}《${x.work}》</h3><small>${x.date}</small>
    <p>${x.method}</p>${ext(x.url,x.source)}${x.more?'　'+ext(...x.more):''}
    <h4>与${historyCourse[w-1].work}对读</h4><p>${x.bridge}</p>
    <h4>10 分钟试验</h4><p>${x.tryIt}</p>
    <a class="link" href="#now">${w===1?'开学特讲与声音实验':'查看全部近期案例'} ↗</a></div>`;
}
function contemporaryPage() {
  return `${heading('27Q1　/　开学特讲','当代现场','每周一，把一件历史作品和一项近期实践放在一起看。看两位创作者怎样处理相近的问题，比较他们能够动用的材料、技术和权力。')}
  <div class="split introNow"><section><h2>把一片湖剪成节拍</h2>
  <p>先看奥拉维尔·埃利亚松的${ext('https://olafureliasson.net/artwork/water-pendulum-2010','《水钟摆》')}。2010 年，他用频闪把摆动的水流切成看似凝固的瞬间。这里有两个时间，一条是水自身的运动，另一条是灯光允许我们看见它的时刻。</p>
  <p>2026 年 3 月 26 日至 4 月 4 日，他在盐湖城呈现了${ext('https://olafureliasson.net/artwork/a-symphony-of-disappearing-sounds-for-the-great-salt-lake-2026/','大盐湖声光装置')}。他与制作人 Koreless 把 150 多段当地动物的野外录音重新编成节奏，户外高悬的球体成为彩色投影的表面。</p>
  <p>这次，时间被剪给耳朵听。鸟鸣变成拍子，或许让更多人记住一座湖。可当它恰好适合人类跳舞时，我们还听得到动物原来的生活节律吗？</p></section>
  <section><div class="lab"><strong>听觉实验 · 同一组声音的两种时间</strong><p>先听散落的三个音高，再把滑块拉到最右。每个点会移到最近的四分之一秒。空圈保留最初位置。哪些音消失了，哪些只是撞在了一起？</p>
    <div class="sound"><div id="timing"></div><i id="cursor" hidden></i></div>
    <label class="row" for="quantize">对齐节拍 <output id="amount"></output></label>
    <input id="quantize" type="range" min="0" max="100" value="0">
    <button class="primary" id="hear">▶ 播放 4 秒</button>
    <small>原创合成音示范，未使用艺术家的录音。</small>
  </div>${note('listening','我的听觉记录','哪一次听起来更像在场？写出一处可以指认的时间差。')}</section></div>
  <section class="section"><h2>每周的当代对读</h2>
  <p class="hint">资料更新至 2026 年 12 月。年份指下列作品、委任或展出版本。10 分钟试验为课程自拟，已计入 AH101 课时。</p>
  ${contemporary.map((x,i)=>`<details class="field"><summary><b class="code">W${num(i+1)}</b>${x.artist}<small>${x.work}</small></summary><div class="reading">${nowBlock(i+1)}<a class="link" href="#AH101/${i+1}">回到对应的艺术史课 · ${historyCourse[i].title} →</a></div></details>`).join('')}</section>`;
}
function historyLesson(l,w) {
  return `<figure>${w<=10?picture(num(w)+'.jpg',l.work):`<a class="externalArt" target="_blank" rel="noopener noreferrer" href="${l.url}">联网查看馆藏原图 ${arrow}</a>`}
  <figcaption><strong>${l.work}</strong><br>${l.date}　${ext(l.url,l.museum)}</figcaption></figure>
  <p class="hint">先看图 5 分钟，记三处细节和一个疑问。用 12 分钟细读讲义，13 分钟读当代案例并试作，25 分钟做作业，最后 5 分钟辨析订正。</p>
  ${l.history.map((p,i)=>`<h3>${['回到当时','细看作品','换一种读法'][i]}</h3><p>${p}</p>`).join('')}${nowBlock(w)}`;
}
function lesson(c,w) {
  const l=c.lessons[w-1], key=keyOf(c,w), idx=allKeys.indexOf(key);
  const studio=c.code==='STU101', project=Math.ceil(w/4);
  return `<div class="crumb"><a href="#home">本季课程</a>　/　${c.code} ${c.name}　/　第 ${w} 周</div>
    <div class="layout"><details class="syllabus" open><summary>课程目录　${c.code}</summary>
    ${c.lessons.map((s,i)=>`<a href="#${keyOf(c,i+1)}" ${i+1===w?'aria-current="page"':''}><b>${complete(keyOf(c,i+1))?'✓':num(i+1)}</b>${s.title}</a>`).join('')}</details>
    <article><div class="tag">W${num(w)}　/　${weekDate(w,[0,1,2,3,5][courses.indexOf(c)])} ${c.day}　·　${c.time} 分钟</div><h1>${l.title}</h1>
    <details class="goal"><summary>${c.name} · 本季目标</summary><p>${c.goal}</p><a href="#schedule" class="link">回到周课表 →</a></details>
    ${l.history?historyLesson(l,w):`
    ${l.author?`<aside><b>${l.author}</b><br>${ext(l.url,l.source)}${w===10?'<br>'+ext('https://www.rct.uk/collection/stories/george-iii-joseph-farington-and-the-royal-academy/the-academicians-of-the-royal-academy','并读 · 王室收藏 RCIN 400747'):''}</aside>`:''}
    ${studio?`<aside><a class="link" href="#project${project}">项目 0${project} · ${projects[project-1].title} ↗</a><p>${projects[project-1].brief}</p></aside>`:''}
    <h3>${l.author?'读懂论点':'本课原理'}</h3><p>${l.concept}</p>
    ${c.code==='DRW101'&&w===9?`<figure>${picture('hands.jpg','手的习作')}<figcaption>${ext('https://www.metmuseum.org/art/collection/search/655422','查尔斯·约瑟夫·纳图瓦尔《手的习作》')} · 约 1761 年，蓝纸上黑白粉笔</figcaption></figure>`:''}
    <h3>${l.author?'分析与反驳':'示范与修正'}</h3><p>${l.demo}</p><div class="lab"></div>`}
    <section class="task"><h3>本周作业</h3><p>${l.task}</p>
    ${l.review?`<h4>完成后检查</h4><p>${l.review}</p>`:''}</section>
    ${studio&&w%4===0?critique():''}${l.quiz?quiz(l.quiz):''}
    ${note(key,'课堂笔记',l.author?'写下论点、依据、最强反驳和你的回应。':l.history?'先记录你看见的，再写一种解释和仍缺少的证据。':'留下初稿与修订稿的编号、遇到的问题和下一步。')}
    <div class="row finish"><button class="primary" id="complete">${complete(key)?'✓ 已完成 · 撤销':'标记完成'}</button>
    <a class="link" href="#${allKeys[idx+1]||'journal'}">${idx===59?'季度评审':`课表下一节 · ${allKeys[idx+1].split('/')[0]}`} →</a></div>
    ${w<12?`<a class="same" href="#${keyOf(c,w+1)}">续读 ${c.code} 第 ${w+1} 周 · ${c.lessons[w].title} →</a>`:`<a class="same" href="#path">下季衔接 · ${terms[1][courses.indexOf(c)+1]} →</a>`}
    </article></div>`;
}
function addPhoto(id) {
  const holder=$('#photo'+id);
  if(!holder||!state.photos[id]) return;
  const img=new Image();
  img.src=state.photos[id];
  img.alt=projects[id-1].title+' · 预览图';
  holder.replaceChildren(img);
}
async function upload(file,id) {
  try {
    const bitmap=await createImageBitmap(file);
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height));
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='white';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    bitmap.close();
    state.photos[id]=canvas.toDataURL('image/jpeg',.8);
    if(save()) notice('已保存作品预览');
    addPhoto(id);
    const remove=$('[data-remove="'+id+'"]');
    if(remove) remove.hidden=false;
  } catch { notice('无法读取，请使用 JPG、PNG 或 WebP 图片。') }
}
function setupArchive() {
  $('#export').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([snapshot()],{type:'application/json'}));
    a.download='art-studio-27Q1-'+new Date().toISOString().slice(0,10)+'.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  };
  $('#import').onchange=async e=>{
    const file=e.target.files[0];
    if(!file)return;
    e.target.value='';
    try {
      const data=restore(JSON.parse(await file.text()));
      if(snapshot()!==JSON.stringify({...blank(),version:1})&&!confirm('导入会替换当前档案。确定已备份需要保留的记录吗？'))return;
      Object.assign(state,data);
      if(save()) notice('已导入本季档案');
      render();
    } catch {notice('无法读取，请选用本季导出的 JSON 备份。')}
  };
}
function render() {
  const route=location.hash.slice(1)||'home';
  const [code,n]=route.split('/');
  const c=courses.find(item=>item.code===code&&allKeys.includes(route));
  const w=Number(n);
  const isProject=/^project[123s]$/.test(route);
  const nav=c?'home':isProject?'projects':route;
  document.querySelectorAll('header a:not(.brand)').forEach(a=>{
    if(a.hash==='#'+nav) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  const views={home,schedule,projects:()=>projectPage(),path:pathView,now:contemporaryPage,fields:atlas,journal,start};
  page.innerHTML=c?lesson(c,w):isProject?projectPage(Number(route.at(-1))):(Object.hasOwn(views,route)?views[route]:home)();
  document.title=$('h1').textContent+' · 艺术自修室 27Q1';
  if(c) {
    if(matchMedia('(max-width: 800px)').matches) $('.syllabus').open=false;
    if($('.lab')) mountLab(c.code,w,$('.lab'));
    if(c.code==='FDN101'&&w===1) $('.lab').insertAdjacentHTML('afterend',`<details><summary>再试一种复杂轮廓 · 树冠</summary>${picture('tree.png','枝叶负形练习插图')}<p>忽略叶子，找三处被枝条围住的天空。只剪出里面最大的一块，旋转纸片，看枝条还能不能被辨认。</p></details>`);
    $('#complete').onclick=()=>{
      if(complete(route))delete state.done[route];else state.done[route]=true;
      const saved=save();
      $('#complete').textContent=complete(route)?'✓ 已完成 · 撤销':'标记完成';
      $('.syllabus [aria-current] b').textContent=complete(route)?'✓':num(w);
      if(saved) notice(complete(route)?'本课已完成，进度已保存':'已撤销完成标记');
    };
    document.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>{
      const q=c.lessons[w-1].quiz,correct=Number(btn.dataset.choice)===q[4];
      document.querySelectorAll('[data-choice]').forEach(b=>b.className='');
      btn.className=correct?'right':'wrong';
      $('#reason').textContent=(correct?'判断成立。':'再看一眼证据。')+q[5];
    });
  }
  if(route==='journal') setupArchive();
  if(route==='now') mountListening();
  document.querySelectorAll('[data-pick]').forEach(btn=>btn.onclick=()=>{
    const i=Number(btn.dataset.pick);
    if(state.picks.includes(i)) state.picks=state.picks.filter(p=>p!==i);
    else if(state.picks.length<2)state.picks.push(i);
    else return notice('已有两个方向，可先移出一个再选。');
    $('#compare').innerHTML=compareFields();
    document.querySelectorAll('#compare [data-record]').forEach(el=>el.textContent=state.notes[el.dataset.record]||'尚无试作记录');
    btn.setAttribute('aria-pressed',state.picks.includes(i));
    btn.textContent=state.picks.includes(i)?'✓ 已入选 · 移出':'＋ 纳入比较';
    $('#picked').textContent=fields.filter((_,j)=>state.picks.includes(j)).map(f=>f.name).join('　×　')||'还没有选择。';
    save();
  });
  for(let id=1;id<=3;id++) addPhoto(id);
  document.querySelectorAll('[data-record]').forEach(el=>el.textContent=state.notes[el.dataset.record]||'');
  document.querySelectorAll('textarea').forEach(el=>{
    el.value=state.notes[el.dataset.note]||'';
    el.oninput=()=>{
      state.notes[el.dataset.note]=el.value;
      const record=document.querySelector('[data-record="'+el.dataset.note+'"]');
      if(record) record.textContent=el.value;
      el.nextElementSibling.textContent=save()?'已保存到本机':'未写入，请导出档案';
    };
  });
  document.querySelectorAll('[data-score]').forEach(el=>el.onchange=()=>{state.scores[el.dataset.score]=Number(el.value);save()});
  document.querySelectorAll('[data-photo]').forEach(el=>el.onchange=()=>{if(el.files[0])upload(el.files[0],el.dataset.photo)});
  document.querySelectorAll('[data-remove]').forEach(el=>el.onclick=()=>{
    if(!confirm('从本季档案移除这张预览？原文件将保留。'))return;
    delete state.photos[el.dataset.remove];save();
    $('#photo'+el.dataset.remove).replaceChildren();
    el.hidden=true;
    el.previousElementSibling.querySelector('input').value='';
  });
  document.querySelectorAll('[data-print]').forEach(btn=>btn.onclick=()=>window.print());
  document.querySelectorAll('[data-image]').forEach(btn=>btn.onclick=()=>{
    const img=$('#viewer img');
    img.src=btn.dataset.image;img.alt=btn.querySelector('img').alt;
    $('#viewer').showModal();
  });
  page.focus({preventScroll:true});
  window.scrollTo(0,0);
}
page.addEventListener('click',e=>{
  const btn=e.target.closest('[data-open-field]');
  if(btn) {
    const field=document.querySelectorAll('.field')[Number(btn.dataset.openField)];
    field.open=true;
    field.scrollIntoView();
    field.querySelector('summary').focus({preventScroll:true});
  }
  if(e.target.closest('[data-compare]')) $('#compare-title').scrollIntoView();
});
$('#viewer').onclick=()=>$('#viewer').close();
window.addEventListener('hashchange',render);
render();
