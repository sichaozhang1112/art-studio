import {readFileSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8')
const html=read('tree.html')
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>read(m[1]))
const ui=scripts.pop()
const setup=ui.slice(0,ui.indexOf('const canvas='))
const data=runInNewContext([...scripts,setup,'({branches,groups,leaves,leads,seminars,byName,lookup,catalogs,figure,choices,overviews,levels,works,recordings,films,artworkModes})'].join(';\n'),{URL,Blob})

test('Research questions stay reachable by name, object and URL without ambiguous anchors',()=>{
  const {branches,groups,leaves,byName,lookup}=data
  assert.equal(new Set(branches.map(b=>b.name)).size,branches.length)
  assert.equal(new Set(groups.map(g=>g.name)).size,groups.length)
  assert.equal(byName.size,leaves.length)
  assert.equal(lookup.size,data.overviews.length+groups.length+leaves.length+data.choices.length)
  for(const g of groups) {
    assert.ok(g.lens && g.source[0] && g.items.length,g.name)
    assert.equal(new URL(g.source[1]).protocol,'https:')
    for(const l of g.items){
      assert.ok(l.work&&l.question.endsWith('？'),l.name)
      assert.ok(l.search.includes(l.work.toLowerCase()))
      assert.equal(l.parent,g)
      assert.ok(Number.isFinite(l.x)&&Number.isFinite(l.y))
    }
  }
  for (const term of ['蓝晒','李萨如','元胞自动机','哥特式','影像诗','气氛','事件谱','交互']) {
    assert.ok(leaves.some(l=>l.search.includes(term)),term)
  }
})
test('Each path and seminar connects multiple fields and refers to a university catalog where applicable',()=>{
  for (const names of [...data.leads.map(l=>l.anchors),...data.seminars.map(s=>s[5])]){
    for (const name of names) assert.ok(data.byName.has(name),name)
    assert.ok(new Set(names.map(name=>data.byName.get(name).parent.parent)).size>1,names.join(' / '))
  }
  for(const [,q,i,code,title] of data.seminars) {
    assert.ok(q.endsWith('？')&&title&&code)
    assert.match(data.catalogs[i][1],/^https:\/\/catalog\./)
  }
})
test('Every visible branch, topic and reading has a real image or a labeled original illustration',()=>{
  const nodes=[...data.lookup.values()]
  assert.equal(new Set(data.levels.flat()).size,nodes.length)
  for(const n of nodes){
    const [file,title,credit,href]=data.figure(n)
    assert.ok(file&&title&&credit,n.id)
    if (file.startsWith('blob:')) {
      assert.match(credit,/原创示意图/)
    } else {
      assert.ok(statSync(new URL('../'+file,import.meta.url)).size>1000,file)
      if(href)assert.equal(new URL(href).protocol,'https:')
    }
  }
  for(const g of data.groups){
    const images=new Set(g.items.map(n=>data.figure(n)[0]))
    assert.ok(images.size>1,'Missing visual distinction in '+g.name)
  }
})
test('Every leaf has a work source and preserves access to its original cover',()=>{
  const {works,leaves,artworkModes,figure}=data
  assert.equal(Object.keys(works).length,leaves.length)
  for(const node of leaves) {
    const [title,link,provider,file,credit,source]=works[node.id]
    assert.ok(title.trim()&&provider.trim(),node.id)
    assert.equal(new URL(link).protocol,'https:',node.id)
    assert.doesNotMatch(link,/google\.com\/search|bing\.com\/search|xsec_token/i)
    if(file){
      assert.match(file,/^(tree\/art|27Q1\/images)\//)
      assert.ok(credit.trim()&&statSync(new URL('../'+file,import.meta.url)).size>500,node.id)
      if(source)assert.equal(new URL(source).protocol,'https:')
    }
    const modes=artworkModes(node).map(([m])=>m)
    assert.notEqual(modes[0],'cover')
    if(file!==figure(node)[0])assert.ok(modes.includes('cover'),node.id)
  }
})

test('Films, tracks and interactive pieces remain playable from the selected work',()=>{
  const {recordings,films,artworkModes,lookup}=data
  for(const [id,[file,credit,href]] of Object.entries(recordings)){
    assert.equal(artworkModes(lookup.get(id))[0][0],'recording')
    assert.equal(new URL(href).protocol,'https:')
    assert.ok(credit&&statSync(new URL('../'+file,import.meta.url)).size>10000)
  }
  for(const id of Object.keys(films)){
    assert.equal(artworkModes(lookup.get(id))[0][0],'film')
    for(const suffix of ['.mp4','-still.jpg'])assert.ok(statSync(new URL('art/media-works/'+id+suffix,import.meta.url)).size>1000)
  }
  for(const id of ['b11g1l0','b11g1l1','b11g2l0','b11g6l0']){
    assert.equal(artworkModes(lookup.get(id))[0][0],'study')
  }
})

test('The hosted tree uses no private note or social account links',()=>{
  assert.doesNotMatch([html,...scripts,ui].join('\n'),/notion\.(com|so)\/|xiaohongshu\.com|shimo\.im|\/Users\/|private\/profile\.js|xsec_token/i)
})
