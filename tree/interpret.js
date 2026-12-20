// Conceptual plates for b2g1–10, b3g7–12, b4g0–9 and b5–6g0–8.
function interpretPlate(branch, group, leaf = -1) {
  const n = [,, -1, 3, 16, 26, 35][branch] + group
  const k = leaf+1
  let seed = n*4159+k*257+4231
  const rand = () => (seed=seed*16807%2147483647)/2147483647
  const {sin,cos,PI,round} = Math
  const paper='#f2e9d2',black='#1c2121',gold='#fcb446',red='#d04120',blue='#214a68',green='#145245',ice='#9dbbb8',pink='#efa194'
  const bg=[ice,paper,red,blue,black,paper,'#722d26',ice,gold,green,
    '#efd8ae',ice,paper,red,green,pink,
    blue,paper,'#d18147',black,'#d2d2ae','#382f30',red,'#eda942',blue,'#ca8a4b',
    '#eadcbc',ice,gold,paper,'#ba3222',green,paper,black,ice,
    '#e5ab49',red,paper,blue,ice,pink,'#9b4125','#eee5cc',green][n]
  const dark=[3,4,6,9,14,16,19,21,24,31,33,38,41,43].includes(n)
  const ink=dark?paper:black, base=dark?black:paper
  const x=179+18*sin(k+n), y=130+12*cos(k*3+n)
  const tint=[red,blue,gold,green,black,paper]
  const a=t=>round(t*10)/10
  const xy=(u,v)=>a(u)+','+a(v)
  const line=(u,v,h,j)=>'M'+xy(u,v)+'L'+xy(h,j)
  const seq=(l,f)=>Array.from({length:l},(_,i)=>f(i)).join('')
  const rad=(u,v,r,t)=>xy(u+r*cos(t),v+r*sin(t))
  const id='stencil'+n+'_'+k
  let out=''
  const path=(d,c,w=0,b=1)=>out+=`<path d="${d}" ${w?`fill="none" stroke="${c}" stroke-width="${w}"`:`fill="${c}"`} opacity="${b}"/>`
  const box=(u,v,w,h,c,b)=>path('M'+xy(u,v)+'h'+a(w)+'v'+a(h)+'h'+a(-w)+'Z',c,0,b)
  const oval=(u,v,w,h,c,p=0,b=1)=>out+=`<ellipse cx="${a(u)}" cy="${a(v)}" rx="${a(w)}" ry="${a(h)}" fill="${p?'none':c}" stroke="${p?c:'none'}" stroke-width="${p}" opacity="${b}"/>`
  const dot=(u,v,r,c,p,b)=>oval(u,v,r,r,c,p,b)
  function at(u,v,s,t,f) {
    out+=`<g transform="translate(${xy(u,v)}) rotate(${a(t)}) scale(${s})">`
    f()
    out+='</g>'
  }
  function mark(u,v,s,c,t=0) {
    at(u,v,s,t,()=>{
      path('M-38 0Q1 -37 38 0Q1 37 -38 0',paper)
      path('M-38 0Q1 -37 38 0Q1 37 -38 0',c,1.7)
      dot(0,0,17,c)
      path(seq(29,i=>'M'+rad(0,0,7,i*.217)+'L'+rad(0,0,15,i*.217)),paper,.7)
      dot(5,-6,3.8,paper)
    })
  }
  function hatch(u,v,w,h,c,step=5) {
    path(seq(h/step,i=>line(u,v+i*step,u+w*(.56+.44*rand()),v+i*step)),c,step*.43,.84)
  }
  function rails(u,v,w,h,c,n) {
    path(seq(n,i=>line(u+w*i/n,v,u+w*i/n,v+h)),c,.85,.78)
  }
  function print(u,v,s,t,c=paper) {
    at(u,v,s,t,()=>{
      box(-37,-46,75,93,black,.27)
      box(-40,-50,75,93,c)
      hatch(-31,-37,55,29,black,4)
      box(-31,-4,52,2,red)
      hatch(-31,4,55,36,black,3)
    })
  }
  function bloom(u,v,r,count,c) {
    for(let i=0;i<count;i++)at(u,v,r/49,i*360/count,()=>{
      path('M0 0Q-23 -23 0 -49Q23 -23 0 0',c,0,.84)
      path('M0 -2V-43M-6 -30L0 -20L7 -34',c===paper?black:paper,.8)
    })
    dot(u,v,r*.22,c===gold?red:gold)
  }
  function face(u,v,s,t,c) {
    at(u,v,s,t,()=>{
      path('M-14 -66Q-36 -62 -35 -29L-29 17Q-20 44 -3 44L-12 59L-62 75H59L22 50L16 22L33 20L34 9L43 6L33 -21Q31 -79 -14 -66',c)
      path('M-22 -15Q-32 -25 -21 -4L-14 0M5 24L25 21',c===black?paper:black,1.7)
      mark(18,-21,.37,black)
    })
  }
  function figure(u,v,h,c) {
    dot(u,v-h*.89,h*.092,c)
    path('M'+xy(u-h*.1,v-h*.75)+'q'+xy(.1*h,-.12*h)+' '+xy(.2*h,0)+'l'+xy(.06*h,.41*h)+'h-'+a(h*.32)+'Z',c)
    path(line(u-h*.064,v-h*.4,u-h*.116,v)+line(u+h*.064,v-h*.4,u+h*.116,v),c,h*.075)
  }
  function mountain(u,v,h,c) {
    path('M'+xy(u-h,v)+seq(61,i=>'L'+xy(u-h+i*h/30,v-h*(1-Math.abs(i-30)/30)*(.83+.16*rand())))+'Z',c)
    path(seq(38,i=>line(u+i*.018*h,v,u+h*i*.005,v-h*(.78-i*.018))),paper,.54,.45)
  }
  function network(count,c) {
    const points=Array.from({length:count},()=>[42+276*rand(),35+rand()*194])
    for(let i=0;i<count;i++) {
      const [u,v]=points[i]
      path(seq(3,j=>line(u,v,...points[(i*j+7*j+2)%count])),c,.72,.44)
      dot(u,v,2+rand()*4,i%4?c:red)
    }
  }
  function jar(u,v,r,c) {
    at(u,v,r,0,()=>{
      path('M-23 -64H23Q7 -22 35 -11Q57 17 23 56H-23Q-57 17 -35 -11Q-7 -22 -23 -64',c)
      oval(0,-63,24,5,black)
      for(let i=0;i<6;i++)oval(0,1+i*7,39-i,7,c===black?paper:black,1)
    })
  }
  box(0,0,360,270,bg)

  // Modern histories: studio, street, circulation.
  if(n===0) {
    rails(0,0,360,270,green,64)
    at(180,135,1,k===1?-8:0,()=>{
      box(-97,-122,194,252,paper)
      box(-86,-109,172,210,k===4?blue:gold)
      for(let i=0;i<22;i++)path(line(-86,-94+i*9,85,-107+i*9),black,1)
      if(k===5)for(let i=0;i<6;i++)face(-40+i%2*77,-74+Math.floor(i/2)*66,.43,0,black)
      else {
        face(0,12,1.18,k*4-13,black)
        for(let i=0;i<8;i++)dot(-19+28*cos(i*.49),-47-22*sin(i*.49),15,black)
        if(k===3||k===0)bloom(-28,80,23,8,red)
        if(k===2||k===4)mark(-33,79,.68,green)
      }
    })
  }
  if(n===1) {
    print(128,124,2.5,18)
    at(217,113,1,-17,()=>{box(-81,-77,148,146,black);hatch(-70,-66,134,130,paper)})
    path('M17 194L314 50L126 235Z',red)
    if(k===1)for(let i=0;i<13;i++)dot(160,139,i*8+6,gold,2.5)
    else if(k===2)jar(192,139,1.4,paper)
    else mark(178,131,1.7,black,k*12)
    if(k===4||!k)for(let i=0;i<4;i++)dot(256,67,25-i*5,blue,3)
  }
  if(n===2) {
    dot(x,78,63,gold)
    for(let i=0;i<24;i++) {
      const h=rand()*99
      box(i*16,190-h,15,80+h,i%2?blue:green)
      hatch(i*16+3,197-h,10,h,paper,9)
    }
    if(k===3)for(let i=0;i<10;i++)dot(x,y,92-9*i,[black,red,gold][i%3])
    else if(k===5||!k)jar(179,163,1.25,black)
    else for(let i=0;i<(k===1?4:2);i++)face(119+42*i,146,1,15*i-12,i%2?black:paper)
  }
  if(n===3) {
    for(let i=0;i<27;i++) {
      const y0=i*13-60
      if(k===4)path('M0 '+y0+'l120 -45l87 85l106 -31l75 66',tint[i%5],11)
      else path('M0 '+y0+'q93 91 180 24t180 3',tint[i%6],10)
    }
    if(k!==2&&k!==4) {
      dot(x,y,81,black)
      path('M95 163Q220 207 188 54C94 123 276 64 242 151Q221 204 146 202',k===1?gold:paper,11)
      if(k===3)mark(181,127,1,green)
    }
  }
  if(n===4) {
    box(39,21,282,228,paper)
    if(k===5)for(let i=0;i<5;i++)print(101+i*40,138,1.4,(i-2)*12,i%2?red:paper)
    else if(k===3||k===4)for(let i=0;i<60;i++) {
      const u=65+rand()*224,v=40+rand()*192
      path(line(u,21,u,v),black,.7)
      dot(u,v,5+rand()*8,tint[i%5])
    }
    else {
      path(seq(48,i=>(i?'L':'M')+rad(x,y,(i%2?39:97)+rand()*24,i*PI/24))+'Z',k===1?'#853e23':red)
      path(seq(43,i=>(i?'L':'M')+rad(x,y,32+rand()*50,i*PI/21.5))+'Z',ink===paper?black:ink)
      if(k===2)figure(x,y+64,116,paper)
    }
  }
  if(n===5) {
    at(178,132,1,-12+8*k,()=>{
      for(let i=-2;i<=2;i++) {
        const x0=i*45
        path('M'+xy(x0,-91)+'l46,'+(i%2?-21:21)+'v169l-46,'+(i%2?21:-21)+'Z',k===3?(i%2?'#d4d5cf':'white'):tint[i+2])
        rails(x0,-66,46,132,black,k===2?24:6)
      }
      if(k===4)figure(14,110,179,black)
      else path('M-90 78L-37 -109L52 76L136 -107',ink,2)
    })
  }
  if(n===6) {
    for(let j=0;j<4;j++)path(seq(55,i=>{
      const u=rand()*355,v=rand()*270
      return 'M'+xy(u,v)+'q'+xy(33*cos(k+j),21*sin(i))+' '+xy(17*sin(i),48*sin(j+1))
    }),[pink,gold,paper,black][j],1.8+j,.88)
    if(k===1||k===4)box(140,23,86,218,paper,.35)
    if(k===2)face(x,y,1.12,-21,black)
  }
  if(n===7) {
    for(let i=0;i<18;i++)box(i*21,0,7,270,black)
    for(let i=0;i<3;i++)print(97+i*83,y+18*sin(i+k),1.36,6*cos(i+k))
    if(k===2)path('M86 225L161 19L162 136L247 64L201 239Z',red)
    else if(k===3)hatch(72,72,211,133,black,3)
    else if(k===4){box(116,86,127,89,black);box(124,94,111,73,ice)}
    else face(183,137,1.29,-14,k===5?black:red)
  }
  if(n===8) {
    box(61,45,239,194,black)
    for(let i=0;i<6;i++)print(116+66*(i%3),95+Math.floor(i/3)*91,.87,rand()*18-9)
    at(x,y,1,k*18-25,()=>{
      box(-70,-41,140,82,red)
      if(k===1||k===3)hatch(-54,-25,110,56,paper,8)
      else if(k===4)path('M-84 31L-29 6L-42 -19L6 19L25 -5L94 -35',black,9)
      else bloom(0,0,44,5+k,paper)
    })
  }
  if(n===9) {
    network(27,ice)
    for(let i=0;i<4;i++) {
      const u=53+i*29,v=36+i*23
      box(u,v,149,100,black);box(u+2,v+2,145,96,paper)
      box(u+2,v+2,145,11,blue)
      if(i===3) {
        if(k===3)rails(u+8,v+20,130,66,black,60)
        else if(k===5)hatch(u+12,v+22,123,63,blue)
        else mark(u+73,v+57,1.66,black)
      }
    }
    if(k===2)for(let i=0;i<12;i++)box(79+rand()*144,74+rand()*116,92,3,red)
  }

  // Visual vocabularies of modern movements.
  if(n===10) {
    for(let i=0;i<28;i++)at(58+rand()*235,56+rand()*160,.68+rand(),k===5?-25:rand()*160,()=>{
      path('M-23 -51L39 -32L13 64L-67 21Z',k===3?[black,'#846b4e',paper][i%3]:tint[i%6],0,.79)
      hatch(-21,-22,60,47,black,6)
    })
    if(k===1||k===2||k===3)face(x,y,1.25,k*11-31,k===1?green:black)
    else if(k===4)jar(170,136,1.4,gold)
    else if(k===6)print(x,y,1.8,-18)
    else mark(170,142,2,black,17*k)
  }
  if(n===11) {
    for(let i=0;i<13;i++) {
      if(k===2||k===1)dot(123+117*rand(),102+rand()*74,25+rand()*86,tint[i%6],10)
      else at(x,y,1,k===5?0:i*(3+3*k),()=>box(-102+i*6,-71,18+i*5,133,tint[i%6],.92))
    }
    path('M0 222L329 25M82 0L287 270',black,2)
    if(k===4)for(let i=0;i<11;i++)oval(180,218-i*16,90-i*6,31-i,black,2)
  }
  if(n===12) {
    const tone=[red,black,'#74262b','#967480',blue,green,'#307d7c'][k]
    for(let i=0;i<45;i++) {
      if(k===2)box(28+rand()*10,26+75*(i%3)+rand()*12,288,58,tone,.24)
      else if(k===5)path('M'+(52+6*i)+' 23q-21 49 0 104t0 112',tone,2+2*rand())
      else path('M'+xy(rand()*327,rand()*275)+'C'+xy(rand()*360,rand()*270)+' '+xy(rand()*360,rand()*270)+' '+xy(rand()*360,rand()*270),i%4?tone:gold,.7+rand()*(k===3?32:k===6?16:4),.81)
    }
    if(k===4)for(let i=0;i<7;i++)dot(51+i*43,139,13,red)
  }
  if(n===13) {
    if(k===3||k===4||!k)for(const u of [168,191])for(let i=1;i<55;i++)oval(u,142,4*i,(k===4?2.7:4)*i,black,1.64)
    else for(let i=0;i<15;i++) {
      const u=56+61*(i%5),v=51+Math.floor(i/5)*86
      if(k===5)box(u-22,v-16,44,32,black)
      else if(k===6)jar(u,v,.48,ink)
      else face(u,v,.5,rand()*14,i%2?gold:paper)
    }
    if(!k)dot(179,136,37,paper)
    if(k===1)mark(x,y,2,blue)
  }
  if(n===14) {
    box(0,199,360,71,black)
    path(seq(26,i=>line(i*18-50,272,178,61)),ice,.58)
    if(k===1||k===2)print(x,y,1.96,-5)
    else if(k===3)for(let i=0;i<12;i++)figure(80+18*i,181+26*sin(i),67,i%2?paper:gold)
    else if(k===4)for(let i=0;i<19;i++)oval(180+65*sin(i),217-i*6,36,14,i%2?paper:ice)
    else if(k===6) {
      path('M67 97L184 29L221 185L105 218Z',ice)
      path('M144 183L155 122L203 90L244 104L278 177L211 207Z',black)
      hatch(174,115,48,70,paper)
    }
    else {
      box(x-66,142,132,62,paper)
      oval(x,144,66,18,red)
      if(k===7)for(let i=0;i<8;i++)oval(x+55*cos(i*.785),144+13*sin(i*.785),8,5,black)
      else dot(x,y-42,38,gold)
    }
  }
  if(n===15) {
    rails(22,0,316,270,paper,54)
    path('M41 98L177 21L310 98H273V228H87V98Z',blue)
    for(let i=0;i<8;i++)box(94,91+17*i,173,9,i%2?red:gold)
    if(k===2)for(let i=0;i<8;i++)at(166,139,1,i*45,()=>box(-11,-89,22,92,black))
    else if(k===7)for(let i=0;i<61;i++)dot(57+rand()*248,197+rand()*45,6,tint[i%6])
    else if(k>2)face(x,y,1.1,11*k-38,k===6?gold:paper)
    else if(k===1)path('M128 228V117H224V228M178 117V228',black,13)
    else {dot(178,116,55,black);bloom(178,116,51,9,red)}
  }

  // Perception, scale, affect and cultural frameworks.
  if(n===16) {
    dot(x,y-48,k===3?104:54,k===4?pink:gold)
    for(let i=0;i<22;i++)path('M0 '+(82+8*i)+'q117 '+a(49*cos(i+k))+' 212 0T360 '+(94+7*i),paper,1.2,.44)
    if(k===2)for(let i=0;i<11;i++)box(40+i*16,222-11*i,144,9,black)
    if(k===5)for(let i=0;i<13;i++)dot(182+115*cos(i*.48),185+23*sin(i*.48),7,red)
    figure(157,219,83,black)
    if(k===6||!k)figure(198,218,73,paper)
  }
  if(n===17) {
    dot(180,132,111,k===2?green:blue)
    for(let i=0;i<140;i++)path('M'+rad(180,132,85,i*.045)+'L'+rad(180,132,105,i*.045),paper,.62)
    bloom(x,y,81,5+k*2,k===3?red:gold)
    if(k===3)jar(185,163,.96,paper)
    if(k===4||k===1)path('M0 132H360M180 0V270',red,1)
    if(k===5)at(180,132,1,11,()=>mark(0,0,1.35,black))
  }
  if(n===18) {
    dot(244,93,70,paper)
    if(k===4)for(let i=0;i<48;i++)box(0,145+i*3,360,3,i%2?blue:green)
    else if(k===5)for(let i=0;i<23;i++)box(i*8,35+i*10,251,10,i%2?black:blue)
    else if(k===1){path('M-33 258L176 17L413 258Z',black);path('M176 17L236 258H413Z',blue)}
    else {
      mountain(139,277,298,black)
      mountain(295,287,174,blue)
      if(k===2)path('M198 -2L154 66L181 72L125 156L165 140L124 263',paper,4)
    }
    figure(x,236,26,k===4?black:gold)
    box(0,235,360,35,ink)
  }
  if(n===19) {
    dot(180,134,111,red)
    if(k===5) {
      jar(x,y,1.38,black)
      for(let i=0;i<77;i++)path(line(x+56*sin(i),100+i,x+67*sin(i),84+i),paper,1)
    } else {
      face(158,143,1.33,-12,black)
      if(k===3||k===4)face(218,122,1.07,25,paper)
      for(let i=0;i<k+1;i++)mark(146+i*19,126+39*cos(i),1-i*.08,black,42*i)
    }
  }
  if(n===20) {
    dot(x+44,72,36,red)
    if(k!==5) {
      for(let i=0;i<4;i++)mountain(68+95*i,197+i*11,115+64*sin(i+k),i%2?green:blue)
      if(k===1||k===2||k===6)for(let i=0;i<14;i++)path('M'+xy(52+rand()*32,260)+'Q'+xy(264,117+rand()*14)+' '+xy(210+64*cos(k),10),black,1.6,.87)
    }
    for(let i=0;i<42;i++)box(42+rand()*175,199+rand()*38,29+rand()*73,1,black,.65)
    path('M163 204Q202 229 240 201L226 219H178Z',black)
    figure(197,214,33,k===5?black:paper)
  }
  if(n===21) {
    for(let i=0;i<27;i++)box(i*14,0,11,270,i%5===1?'#7b5145':'#4c4037')
    dot(x,y-31,74,k===6?gold:ice)
    if(k===4)for(let i=0;i<12;i++)box(49+rand()*71,75+rand()*73,167,7,black,.53)
    if(k===1)for(let i=0;i<9;i++)bloom(101+146*rand(),71+rand()*121,12,5,pink)
    if(k===5)face(165,124,1.36,-21,black)
    else {
      path('M90 154Q177 136 262 158L224 217H129Z',black)
      oval(176,156,85,11,green)
      path('M175 217L196 177L179 169L194 150',gold,k===3?4:1)
      box(145,217,67,6,black)
    }
  }
  if(n===22) {
    for(let i=0;i<22;i++)dot(x,y,20+i*5,i%4?gold:black,.8)
    bloom(x,y,105,8+k,k===4?paper:pink)
    if(k===5) {
      face(128,125,.88,18,black)
      face(217,150,.88,172,blue)
    } else if(k!==4)mark(x,y,1.37,black,15*k)
  }
  if(n===23) {
    for(let i=0;i<16;i++)at(181,138,1,i*22.5+14*k,()=>oval(0,-52,14,67,tint[(k+i)%6],1.5))
    if(k===4)rails(103,36,154,206,black,55)
    for(let i=0;i<8;i++)dot(180+82*cos(i*1.4),135+61*sin(i*1.4),5+2*i,tint[(i+k)%6])
    mark(180,132,1.6,black)
    if(k===5)figure(186,204,80,red)
  }
  if(n===24) {
    path('M0 243L360 101V271H0Z',black)
    for(let i=0;i<18;i++)path(line(i*20,248-8*i,i*25,271),paper,.58)
    if(k===5)box(162,75,85,71,ice)
    else if(k===4) {
      path('M183 172L186 29L236 22M186 87L118 24',paper,5)
      figure(228,149,77,red)
    } else dot(185,91,72,k===2?paper:red)
    figure(k===3?115:120,194,k===1?109:72,gold)
  }
  if(n===25) {
    for(let i=0;i<35;i++)path('M'+xy(i*11,0)+'q24 82 2 131t4 152','#712f25',2,.66)
    for(const u of k===1||k===2?[180]:[133,224])at(u,135,k===1?1.15:.87,0,()=>{
      path('M-38 -14V-67Q0 -119 38 -67V-14L18 14L39 96H-39L-18 14Z',black)
      for(let i=0;i<12;i++)path(line(-29+i*5,-77,-29+i*5,-46),gold,.95)
      for(const side of [-1,1])oval(13*side,-28,9,3,paper)
      path('M0 -38V-14H7M-8 -4H9',gold,2)
      for(let i=0;i<20;i++)dot(28*cos(i*.31),26+12*sin(i*.31),k===3?5:2,i%2?red:ice)
    })
    if(k===4)box(174,16,12,248,bg)
  }

  // Interpretation, institutions and social conditions of seeing.
  if(n===26) {
    for(let i=0;i<7;i++) {
      box(65+6*i,23+6*i,230-12*i,222-12*i,i%2?paper:black)
    }
    if(k===3||k===4)jar(x,y,.98,red)
    else if(k===2||k===5)path(seq(22,i=>line(98,69+6*i,262-i*7,k===5?65:196)),gold,1.6)
    else if(k===1){face(162,142,.88,0,blue);face(186,142,.88,0,red)}
    else {box(128,170,106,30,red);dot(180,119,47,paper);hatch(164,88,45,69,black)}
  }
  if(n===27) {
    mountain(x,255,235,blue)
    for(let i=0;i<5;i++)oval(173+i*9,140,112,65,paper,1.2)
    if(k===2||k===4)print(185,142,1.61,k===2?-23:18)
    else mark(x,126,2.13,black,k*6)
    figure(139+11*k,233,57,red)
  }
  if(n===28) {
    if(k===1)network(26,blue)
    else for(let j=0;j<3;j++)print(86+j*93,133,1.45,(j-1)*8,j===1?black:paper)
    if(k===2)for(let i=0;i<25;i++)path('M181 213Q'+xy(179+rand()*31,115)+' '+xy(89+i*7,32+rand()*49),ice,2.6)
    else if(k===3||k===5)rails(92,45,163,171,red,55)
    else if(k===4)mark(183,113,1.82,black)
    else {path('M112 159L167 75L231 112L278 54',red,5);dot(167,75,14,blue);dot(231,112,14,gold)}
    box(110,173,148,14,red)
  }
  if(n===29) {
    box(56,27,248,214,'#b2b292')
    for(let i=0;i<6;i++) {
      const u=92+i*35
      path(line(u,38,u,226),black,k===1?3:.83)
      if(k===2||k===1)oval(u,78+14*i,15,29,green)
      else hatch(u+4,45,20,173,black,7)
    }
    if(k===4||k===5)mountain(172,221,148,green)
    if(k!==1)path('M90 211Q169 53 270 49Q197 97 165 149L107 225Z',red)
  }
  if(n===30) {
    for(let i=0;i<5;i++)for(let j=0;j<3;j++) {
      const u=52+64*i,v=51+j*87
      box(u-28,v-38,57,78,black)
      jar(u,v,.47,i+j===k?gold:paper)
    }
    if(k===3)for(let i=0;i<5;i++)dot(x,y,49+i*4,gold,1)
    else at(180,135,1,-34+k*12,()=>{box(-180,-15,360,30,gold);rails(-96,-13,201,26,black,57)})
  }
  if(n===31) {
    if(k===5)for(let i=0;i<8;i++)face(59+i%4*79,84+111*Math.floor(i/4),.6,11*cos(i),i===3?pink:black)
    else {
      face(144,131,1.56,-15,black)
      face(202,141,1.3,29,k===2?pink:gold)
      mark(176,134,1.78,black,9*k)
    }
    if(k===1)rails(56,0,262,270,ice,25)
  }
  if(n===32) {
    for(let i=0;i<17;i++)oval(180,135,32+i*6,101,blue,1)
    for(let i=0;i<13;i++)oval(180,135,129,i*8,blue,.62)
    if(k===3)print(181,123,1.56,12)
    else if(k===5||!k)jar(174,128,1.3,red)
    else face(x,y,1.23,10*k-25,black)
    path(k===5?'M310 136H95L124 112M95 136L124 169':'M52 125H283L261 108M283 125L261 146',red,4)
  }
  if(n===33) {
    for(let i=0;i<63;i++)at(40+i%9*35,30+35*Math.floor(i/9),1,(rand()-.5)*k*15,()=>{
      path('M-14 -14H14V14H-14Z',i%7?(k===5?ice:paper):gold,.89)
      if(rand()>.65)box(-6,-6,12,12,red)
    })
    if(k===3||k===1)network(13,gold)
    else if(k===4)print(179,126,1.4,13)
    else if(k===5)bloom(174,140,92,6,ice)
  }
  if(n===34) {
    dot(x,128,111,green)
    mountain(167,213,141,paper)
    if(k===4)rails(105,146,176,85,gold,56)
    if(k===2)figure(190,225,73,red)
    if(k===5)network(21,paper)
    for(let i=0;i<14;i++)oval(171,199,7+10*i,4+2*i,blue,1.31)
  }

  // Practice, technical examination, archives and the field.
  if(n===35) {
    for(let i=0;i<5;i++)at(180,225,1,(i-2)*14+3*k,()=>{
      box(-44,-179,88,190,black)
      box(-43,-178,86,188,tint[(i+k)%6])
      dot(0,-128,17,ice)
      hatch(-32,-77,64,64,black)
    })
    if(k===3||k===4)path('M40 119Q210 72 164 174C128 224 92 53 287 82',red,7)
  }
  if(n===36) {
    for(let i=0;i<2;i++) {
      const u=112+136*i
      box(u-65,43,130,184,i?black:paper)
      if(k===1)face(u,130,1.19,i*180,i?paper:black)
      else if(k===2)path(seq(28,j=>'M'+xy(u,107)+'L'+rad(u,107,80,j*.224)),blue,1.19)
      else if(k===3||k===4)mountain(u,205,87,i?paper:blue)
      else if(k===5)oval(u,141,34+i*14,49-i*16,i?paper:black)
      else jar(u,129,1.12,i?paper:black)
      rails(u-61,233,120,11,ink,37)
    }
  }
  if(n===37) {
    for(let j=0;j<8;j++) {
      const c=tint[(j+k)%6], o=j*12
      path('M51 '+(120+o)+'l83 -53h175l-71 53Z',black,2)
      path('M51 '+(120+o)+'l83 -53h175l-71 53Z',c,0,.83)
    }
    for(let i=0;i<31;i++)path('M'+xy(69+5*i,207+rand()*16)+'l87 -54',ink,.62)
    if(k===1||k===4)mark(181,153,1.24,black,-13)
    if(k===5)path('M149 41L182 125L147 136L188 250',paper,7)
  }
  if(n===38) {
    for(let i=0;i<6;i++)print(132+i*22,138,1.94,-16+i*5+4*sin(k))
    const u=171+k*9
    if(k===3)jar(u,138,.75,green)
    else {
      dot(u,160,32,red)
      for(let i=0;i<14;i++)path('M'+rad(u,160,9,.45*i)+'L'+rad(u,160,28,.45*i),paper,2)
      if(k===5||k===2)path('M78 63L256 208M98 189L257 79',red,4)
      if(k===4)box(u-37,123,74,74,red,.38)
    }
  }
  if(n===39) {
    for(const j of [-1,1])at(180,134,j+' 1',0,()=>face(-92,0,1.43,0,j<0?blue:black))
    path(seq(81,i=>{
      const h=8+rand()*65*Math.abs(cos(i*.13+k))
      return line(60+3*i,140-h,60+3*i,140+h)
    }),k===3?gold:red,1.35)
    if(k===1||k===5)for(let i=0;i<5;i++)dot(180,139,53-6*i,paper,1.5)
    if(k===4)figure(182,199,104,paper)
  }
  if(n===40) {
    network(13,blue)
    for(let i=0;i<7;i++){
      const t=i*.898+k
      figure(x+89*cos(t),175+64*sin(t),54,i%2?black:blue)
    }
    if(k===2)path('M38 117L209 222L169 72L278 46',red,6)
    else if(k===4)for(let i=0;i<6;i++)box(112+i*21,116,18,39,green)
    else if(k===5)network(22,paper)
    else print(x,137,.99,k*11)
  }
  if(n===41) {
    for(let i=0;i<23;i++){
      const v=12*i
      path('M0 '+v+'q90 '+a(34*sin(i*.6))+' 180 0t180 0',i%3?gold:paper,1+rand()*4,.43)
    }
    if(k===3)for(let j=0;j<6;j++) {box(116+5*j,52+j*23,129-j*10,21,black);oval(180,55+j*23,58-j*5,11,ice)}
    else if(k===4)path('M62 77V45H298V77H209V234H151V77Z',black)
    else if(k===5)print(x,y,1.79,-12)
    else jar(x,y,1.51,black)
    if(k===1||k===5)path('M179 4L156 99L211 139L148 257',red,8)
    if(k===2)rails(71,38,212,80,black,20)
    rails(54,246,247,12,paper,70)
  }
  if(n===42) {
    path('M24 218L40 50L186 16L334 39V221L193 187Z',green)
    const posts=[76,145,216,286]
    for(const [i,u] of posts.entries())at(u,96,1,(i-1.5)*3*k,()=>{
      box(-29,-40,58,80,paper)
      if((i+k)%2)mark(0,0,.63,black)
      else bloom(0,0,21,4+i,red)
    })
    for(let i=0;i<k+2;i++)figure(127+18*i,226+21*sin(i),74,black)
    if(k===1)path('M64 136V161H280V127M177 160V214',gold,2)
  }
  if(n===43) {
    for(let i=0;i<24;i++) {
      const u=38+i%6*49,v=28+Math.floor(i/6)*56
      if(k===5&&i%3===1)continue
      box(u,v,42,47,i===8+2*k?gold:paper)
      hatch(u+6,v+12,34,30,black,5)
    }
    if(k===1||k===2)mark(182,125,1.86,black)
    else if(k===3)for(let i=0;i<11;i++)oval(177,123,17+i*9,91,red,1.8)
    else network(k===5?12:26,red)
  }
  const grain=seq(55,()=>{
    const u=rand()*83,v=rand()*61
    return line(u,v,u+rand()*1.5,v+.3)
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" width="360" height="270"><defs><pattern id="${id}" width="83" height="61" patternUnits="userSpaceOnUse"><path d="${grain}" stroke="${paper}" stroke-width=".8" opacity=".43"/><path d="${grain}" stroke="${black}" transform="translate(7 4)" stroke-width=".66" opacity=".4"/></pattern></defs>${out}<rect width="360" height="270" fill="url(#${id})"/></svg>`
}
