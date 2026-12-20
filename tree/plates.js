function studyPlate(index) {
  const id = 'study' + index
  let seed = 57311 + 38167 * index
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const { sin, cos, exp, PI } = Math
  const paper = '#f6eed6', ink = '#142728', red = '#e74425'
  const point = (x,y) => Math.round(x*10)/10 + ',' + Math.round(y*10)/10
  const line = (x,y,u,v) => 'M'+point(x,y)+'L'+point(u,v)
  const series = (count,draw) => Array.from({length:count},(_,i)=>draw(i)).join('')
  let body = ''
  const rect = (x,y,w,h,c,a=1) => body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${a}"/>`
  const path = (d,c,w=0,a=1) => body += `<path d="${d}" fill="${w?'none':c}" stroke="${w?c:'none'}" stroke-width="${w}" opacity="${a}"/>`
  const ring = (x,y,r,c,w=0,a=1) => body += `<circle cx="${x}" cy="${y}" r="${r}" fill="${w?'none':c}" stroke="${w?c:'none'}" stroke-width="${w}" opacity="${a}"/>`
  const polar = (x,y,r,t) => point(x+r*cos(t),y+r*sin(t))
  const ticks = (x,y,r,start,span,n,c) => path(series(n+1,i=>{
    const t = start+span*i/n
    return 'M'+polar(x,y,r,t)+'L'+polar(x,y,r+(i%10===0?10:i%5===0?6:2),t)
  }),c,.65)

  if (index === 0) {
    rect(0,0,720,288,'#072744')
    body += `<defs><linearGradient id="${id}sky" x2="0" y2="1"><stop stop-color="#0b3366"/><stop offset=".68" stop-color="#659db8"/><stop offset="1" stop-color="#cce0d4"/></linearGradient></defs>`
    rect(0,0,720,166,`url(#${id}sky)`)
    ring(491,103,46,paper)
    for (let n=0;n<4;n++) {
      let drift = 0
      const skyline = series(361,i=>{
        const x = i*2
        drift = .86*drift + (rand()-.5)*4
        const y = 56+n*28+34*sin(x*.006-1+n*.5)+9*cos(x*.024+n)+drift
        return 'L'+point(x,Math.min(164,y))
      })
      path('M0,166'+skyline+'V166Z',['#80adbf','#4e89ad','#255d8d','#0b355c'][n])
      path(series(40,()=>line(rand()*700,120+n*12+rand()*12,rand()*700,120+n*12+rand()*12)),paper,.45,.06)
    }
    path(series(390,()=>{
      const x = rand()*720, y = 166+rand()**2*126
      return line(x,y,x+rand()*39,y)
    }),'#70c0ce',.8,.46)
    for (let i=0;i<8;i++) {
      const r = 14+i*i*3
      body += `<ellipse cx="223" cy="216" rx="${r}" ry="${r*.194}" fill="none" stroke="#a2d7dc" stroke-width=".75"/>`
    }
    path(series(235,()=>{
      const d = rand()**1.6, x = 491+(rand()-rand())*(20+88*d), y = 166+122*d
      return line(x,y,x+rand()*12,y)
    }),paper,1.1,.87)
    path(series(72,()=>{
      const x=40+rand()*424,y=95+rand()**.42*89
      return line(x,y,x+rand()*1.8,y)
    }),'#fff5bd',1.6,.85)
    ring(223,216,2.4,'#ffc461')
  }

  if (index === 1) {
    rect(0,0,720,288,'#e9e1c9')
    for(const r of [125,169,218,243]) ring(364,208,r,'#626952',.47)
    ticks(364,208,245,-PI-.3,PI+.6,310,ink)
    const fan = (i,r) => {
      const t = (i-105)*.016
      const edge = 183+13*cos(7*t)+8*sin(21*t)+4*cos(45*t)+rand()*4-79*exp(-135*t*t)
      return point(364+1.11*edge*sin(t)*r,208-edge*cos(t)*r)
    }
    const tips = Array.from({length:211},(_,i)=>fan(i,1))
    const leaf = 'M364,208Q344,197 '+tips[0]+'L'+tips.slice(1).join(' ')+'Q391,193 364,208Z'
    body += '<g transform="translate(8 -3)">'
    path(leaf,red,.9)
    body += '</g>'
    path(leaf,'#133f36')
    path('M364,204Q364,244 318,303','#133f36',5)
    path(tips.map((p,i)=>'M364,208Q'+fan(i,.52)+' '+p).join(''),'#acc3a1',.64,.8)
    path(series(80,i=>'M'+fan(i*2.6,.35+rand()*.27)+'L'+tips[Math.floor(i*2.6)]),paper,.46,.86)
    path('M0 111H720M364 0V288M85 21V260H655M245 0V288',red,.68)
    path(series(143,i=>'M'+(i*5+5)+',260v'+(i%10===9?13:i%2?7:3)),ink,.72)
    ring(245,111,34,red,1.2)
    ring(245,111,3,red)
    ring(364,208,4,paper)
  }

  if (index === 2) {
    rect(0,0,720,288,'#efe5c3')
    ring(460,144,169,red)
    for(const [x,y] of [[303,165],[360,125]]) {
      for(let i=1;i<114;i++) ring(x,y,4*i,ink,i%13===0?2.05:1.74)
    }
    ring(303,165,6,red)
    ring(360,125,6,paper)
  }

  if (index === 3) {
    rect(0,0,720,288,'#103731')
    const pivot = (r,t)=>polar(360,-159,r,PI/2-t)
    for(let j=0;j<26;j++) {
      const r = 375+j*2
      path('M'+pivot(r,-1.2)+'A'+r+','+r+' 0 0 0 '+pivot(r,1.2),'#b3c5a2',.52,j%4===0?.78:.32)
    }
    ticks(360,-159,441,.54,PI-1.08,180,'#c9cb92')
    for(let i=0;i<=42;i++) {
      const a = -.99*cos(PI*i/42)
      const x = Math.round(360+397*sin(a)), y = Math.round(-159+397*cos(a))
      path('M360 -159L'+point(x,y),paper,i%6===0?1.25:.58,.7)
      ring(x,y,17,'#f5cd86',.87)
      ring(x,y,2,paper)
    }
    path(series(350,()=>{
      const t = rand()*2-1, d = 369+rand()*54
      return 'M'+pivot(d,t)+'l'+point(rand()*1.6,-rand()*.8)
    }),paper,.67,.5)
    path('M360 -159V237',red,2)
    ring(360,238,20,'#ff572f')
    path(series(18,i=>{
      const d = Math.sqrt(19**2-(2*i-17)**2)
      return line(343+2*i,238-d,343+2*i,238+d)
    }),ink,.7,.6)
  }

  if (index === 4) {
    rect(0,0,720,288,'#e7dfc8')
    for (const side of [1,-1]) {
      const c = side===1?'#103c59':'#cd3e24'
      body += side===1?'<g>':'<g transform="rotate(180 360 144)">'
      for(let layer=0;layer<3;layer++) {
        const flock = series(156,()=>{
          const t = rand()**.77, s = 1.8+rand()*3+layer
          const x = 338-365*t
          const y = 145+sin(t*5.5)*58 + (rand()+rand()+rand()-1.5)*(12+135*t)
          const v = -.74*cos(t*5.5)+(rand()-.5)*.58
          return 'M'+point(x+s,y+s*v)+'l'+point(-2*s,-2*s*v-s*.48)+'l'+point(s*.36,s*(v*.36+.48))+'l'+point(-s*.36,s*(.48-v*.36))+'Z'
        })
        path(flock,c,0,.42+.25*layer)
      }
      path('M334 154Q344 139 357 143Q352 150 334 154L330 148L330 156Z',c)
      ring(353,145,1,paper)
      body+='</g>'
    }
  }

  if (index === 5) {
    rect(0,0,720,288,'#191c22')
    path(series(36,i=>'M'+i*21+',0V288')+series(14,i=>'M0,'+i*21+'H720'),'#628083',.52,.43)
    const sample = Array.from({length:245},(_,i)=>{
      const envelope = 106*exp(-(((i-32)/19)**2))+67*exp(-(((i-80)/28)**2))+46*exp(-(((i-140)/12)**2))+27*exp(-(((i-171)/26)**2))
      return (1.4+envelope)*(.37+rand()*.81)
    })
    for(let j=3;j>=0;j--) {
      const x = 83+154*j
      path(sample.map((h,i)=>{
        const a = h*.69**j
        return line(x+i,144-a,x+i,144+a)
      }).join(''),[paper,'#ff6439','#65c6be','#8a9ba2'][j],.85)
      path('M'+x+' 18V270',red,.9)
      ring(x,18,3.5,red)
    }
    path('M0 144H720',paper,.9)
    path(series(180,i=>'M'+(4*i)+',268v'+(i%10===0?12:4)),paper,.75,.8)
  }

  if (index === 6) {
    rect(0,0,720,288,'#ded2ac')
    const yarn = ['#264746','#177b76','#152c3d','#e5b44f','#df4925','#951f18','#ece0ba']
    const warp = [0,2,2,3,1,1,2,6,4,4,5,6,1,2,2,0,3,4,5,5]
    for (let i=0;i<20;i++) rect(i*36,0,36,288,yarn[warp[i]])
    for (let j=0;j<8;j++) {
      const y = j*36
      for (let i=0;i<20;i++) {
        const x=i*36, weft=yarn[(j*3+2)%7]
        if ((i+j)%5<2) rect(x,y,36,36,weft)
        else if ((i+2*j)%3===0) path('M'+point(x,y)+'h36v36Z',weft)
      }
      path(series(14,i=>'M'+point(0,y+i*2.6)+'h720'),yarn[(j*3+2)%7],1.35,.64)
    }
    path(series(240,i=>line(i*3,0,i*3+rand()*2-1,288)),paper,.52,.63)
    path(series(144,i=>line(0,i*2,720,i*2+rand())),ink,.44,.78)
    path(series(330,()=>{
      const x=rand()*720,y=rand()*288
      return line(x,y,x+(rand()-.5)*11,y+.7)
    }),paper,.58,.64)
    const thread='M0 75H156C220 75 239 24 295 43S345 205 429 211S505 154 720 154'
    body+='<g transform="translate(0 2)">'
    path(thread,ink,3,.45)
    body+='</g>'
    path(thread,paper,2.3)
  }

  if (index === 7) {
    rect(0,0,720,288,'#113539')
    ;[paper, red].forEach((color,r)=>{
      for(let j=0;j<42;j++){
        path(series(128,n=>{
          const t=n/127, envelope=sin(t*PI)
          const y=142+(r?1:-1)*envelope*(82*cos(11*t+j*.018)+22*sin(t*26+j*.03))+(j-22)*1.07
          return (n?'L':'M')+point(56+605*t,y)
        }),color,.68,.76)
      }
      for(let k=0;k<=18;k++)ring(55+k*34,r?264:25,k%(r?2:3)===0?4:1.4,color)
    })
  }
  body += `<filter id="${id}grain"><feTurbulence type="fractalNoise" baseFrequency=".73" numOctaves="3" seed="${index+3}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="720" height="288" filter="url(#${id}grain)" opacity=".24"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 288" width="720" height="288">${body}</svg>`
}
