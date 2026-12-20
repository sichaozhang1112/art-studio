import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8')
const html=read('tree.html')
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>read(m[1]))
const ui=scripts.pop()
const setup=ui.slice(0,ui.indexOf('const panel='))
const data=runInNewContext([...scripts,setup,'({branches,groups,leaves,leads,seminars,byName,lookup,catalogs})'].join(';\n'),{window:{}})

test('Research questions stay reachable by name, object and URL without ambiguous anchors',()=>{
  const {branches,groups,leaves,byName,lookup}=data
  assert.equal(new Set(branches.map(b=>b.name)).size,branches.length)
  assert.equal(new Set(groups.map(g=>g.name)).size,groups.length)
  assert.equal(byName.size,leaves.length)
  assert.equal(lookup.size,branches.length+groups.length+leaves.length)
  for(const g of groups) {
    assert.ok(g.lens && g.source[0] && g.items.length,g.name)
    assert.equal(new URL(g.source[1]).protocol,'https:')
    for(const l of g.items){
      assert.ok(l.work&&l.question.endsWith('？'),l.name)
      assert.ok(l.search.includes(l.work.toLowerCase()))
      assert.equal(l.branch,g.branch)
    }
  }
  for (const term of ['蓝晒','李萨如','元胞自动机','哥特式','影像诗','气氛','事件谱','交互']) {
    assert.ok(leaves.some(l=>l.search.includes(term)),term)
  }
})
test('Each path and seminar connects multiple fields and refers to a university catalog where applicable',()=>{
  for (const names of [...data.leads.map(l=>l.anchors),...data.seminars.map(s=>s[5])]){
    for (const name of names) assert.ok(data.byName.has(name),name)
    assert.ok(new Set(names.map(name=>data.byName.get(name).branch)).size>1,names.join(' / '))
  }
  for(const [,q,i,code,title] of data.seminars) {
    assert.ok(q.endsWith('？')&&title&&code)
    assert.match(data.catalogs[i][1],/^https:\/\/catalog\./)
  }
})
test('The hosted tree uses no private note or social account links',()=>{
  assert.doesNotMatch([html,...scripts,ui].join('\n'),/notion\.(com|so)\/|xiaohongshu\.com|shimo\.im|\/Users\/|private\/profile\.js|xsec_token/i)
})
