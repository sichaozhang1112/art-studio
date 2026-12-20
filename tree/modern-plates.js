// Each group is a family of impressions. The opening print precedes the individual studies.
function modernPlate(branch, group, leaf = -1) {
  const scene = (branch - 10) * 12 + group
  const k = leaf + 1
  let seed = (scene + 3) * 57319 + k * 1009
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const {sin,cos,PI,sqrt,abs,round,exp} = Math
  const TAU = 2 * PI
  const paper = '#f5e9c8', ink = '#172326', red = '#e85229', gold = '#efb94e'
  const blue = '#183d65', mint = '#a9d1ba', pine = '#114c48', teal = '#3b9290'
  const ground = [
    ink,paper,'#b5d0b9',blue,paper,'#182533',pine,'#e8d9ad','#17232b',gold,red,ink,
    paper,pine,'#bfd8ce','#143b5e','#f3dba4','#ce4729',ink,blue,paper,'#e6d8b6',ink,pine,
    '#c5d5c8',paper,'#e2a341',blue,'#162737','#b65134','#124671',pine,paper,'#f1d2a0','#ded0ac',blue
  ][scene]
  const id = 'etch' + scene + '_' + k
  const fmt = n => round(n*10)/10
  const xy = (x,y) => fmt(x)+','+fmt(y)
  const pt = (x,y,r,t) => xy(x+r*cos(t),y+r*sin(t))
  const edge = (x,y,u,v) => 'M'+xy(x,y)+'L'+xy(u,v)
  const seq = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('')
  let art = ''
  function paint(d,c,w=0,a=1) {
    art += `<path d="${d}" fill="${w?'none':c}"${w?` stroke="${c}" stroke-width="${w}"`:''} opacity="${a}"/>`
  }
  function rect(x,y,w,h,c,a=1) {
    paint('M'+xy(x,y)+'h'+fmt(w)+'v'+fmt(h)+'h'+fmt(-w)+'Z',c,0,a)
  }
  function oval(x,y,rx,ry,c,w=0,a=1) {
    art += `<ellipse cx="${fmt(x)}" cy="${fmt(y)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${w?'none':c}"${w?` stroke="${c}" stroke-width="${w}"`:''} opacity="${a}"/>`
  }
  const dot = (x,y,r,c,w,a) => oval(x,y,r,r,c,w,a)
  function at(x,y,angle,s,draw) {
    art += `<g transform="translate(${xy(x,y)}) rotate(${fmt(angle)}) scale(${s})">`
    draw()
    art += '</g>'
  }
  function scale(x,y,r,n,c,len=9) {
    paint(seq(n,i=>'M'+pt(x,y,r,i*TAU/n)+'L'+pt(x,y,r+(i%5?len*.35:len),i*TAU/n)),c,.7)
  }
  function grid(spacing,c,a=.25) {
    paint(seq(1+360/spacing,i=>'M'+i*spacing+',0V270')+seq(1+270/spacing,i=>'M0,'+i*spacing+'H360'),c,.5,a)
  }
  function person(x,y,h,c,phase=0,arm=0) {
    at(x,y,0,h/60,()=>{
      const step=14*sin(phase)
      dot(0,-55,4.7,c)
      paint('M-6 -47Q0 -53 6 -47L5 -28L-5 -28Z',c)
      paint(edge(-4,-46,-8-step*.65,-27-arm)+edge(4,-46,10+step*.65,-27-arm*1.4),c,3.2)
      paint('M'+xy(-4+step,-1)+'L-2,-30L3,-30L'+xy(4-step,-1),c,4)
    })
  }
  function eye(x,y,r,c,dx=0) {
    const d='M'+xy(x-r,y)+'q'+xy(r,-r)+' '+xy(2*r,0)+'q'+xy(-r,r)+' '+xy(-2*r,0)
    paint(d,paper)
    paint(d,c,r*.035)
    dot(x+dx,y,r*.46,c)
    scale(x+dx,y,r*.22,57,paper,r*.22)
    dot(x+dx+r*.11,y-r*.13,r*.085,paper)
  }
  function rays(x,y,r,angle,n,c) {
    paint(seq(n,i=>'M'+xy(x,y)+'L'+pt(x,y,r,angle+(i/n-.5)*.72)),c,.7,.65)
  }
  function spiral(x,y,r,count,c,w=1,flat=1) {
    paint(seq(185,i=>{
      const t=i*count*TAU/184
      return (i?'L':'M')+xy(x+r*i*cos(t)/184,y+r*i*sin(t)*flat/184)
    }),c,w)
  }
  function strip(x,y,w,h,c) {
    rect(x,y,w,h,c)
    paint(seq(Math.floor(w/9),i=>'M'+xy(x+3+i*9,y+3)+'h4m-4,'+(h-6)+'h4'),paper,2.5)
  }
  function bird(x,y,size,theta,c) {
    at(x,y,theta,size,()=>{
      paint('M-17 2Q-7 -1 -2 -3Q-6 -14 -15 -19Q-5 -19 2 -4L20 -2L6 0Q0 11 -10 14L-3 1Z',c)
    })
  }
  function flower(x,y,r,n,c) {
    for(let i=0;i<n;i++)at(x,y,360*i/n,r/40,()=>{
      paint('M0 0Q-19 -17 0 -40Q19 -17 0 0',c,0,.78)
      paint('M0 -2L0 -36',ink,.7,.62)
    })
    dot(x,y,r*.24,gold)
  }
  rect(0,0,360,270,ground)

  // Optical devices, montage, documentary, visual poetry.
  if (scene===0) {
    const n=[14,10,12,9,10,8,12][k]
    rays(180,135,300,-.5,42,gold)
    dot(180,135,124,paper)
    dot(180,135,118,ink)
    dot(180,135,102,k===6?red:gold)
    for(let i=0;i<n;i++)at(180,135,360*i/n,1,()=>{
      rect(-2,-120,4,16,paper)
      const t=i/n*TAU
      if(k===1) {
        oval(-2,-74,14,7,ink)
        paint('M5 -76L13 -87L20 -84L23 -78L15 -79L11 -71Z',ink)
        paint('M-13 -76Q-21 -82 -23 -68',ink,2.5)
        for(const u of [-1,1])for(const s of [-1,1])paint(edge(9*s,-71,8*s+9*cos(t+u+.5*s),-60+3*sin(t-u)),ink,2.4)
      }
      else if(k===2) bird(0,-75,.94,42*sin(t),ink)
      else if(k===3) eye(0,-75,17,ink,sin(t)*4)
      else if(k===4) {
        paint('M-17 -55V-88H17V-55',ink,3)
        rect(-17,-88,14*cos(t)+14,33,ink)
        person(10*sin(t),-53,26,red,t*2)
      }
      else if(k===5) {
        paint('M-13 -90V-54M-14 -68H13V-54',ink,3)
        if(i%3!==1)person(0,-55,37,red,t,5)
      }
      else if(k===6)flower(0,-76,7+13*(1+sin(t))*.5,5,ink)
      else person(0,-53,38,ink,t*2,11*(1+cos(t)))
    })
    dot(180,135,47,ink)
    scale(180,135,32,60,paper)
    dot(180,135,20,red)
    dot(180,135,5,paper)
  }
  if (scene===1) {
    const angle=[-12,-25,0,-5,15,-18,6][k]
    at(180,135,angle,1,()=>{
      strip(-230,-97,460,194,ink)
      for(let i=-1;i<2;i++) {
        rect(i*145-70,-83,140,166,[red,mint,blue][i+1])
        if(k===1||i===-1)paint(seq(15,j=>'M'+xy(i*145-70,-68+j*10)+'h'+(132-j*8)),paper,4)
        if(k===2||k===3||i===1)paint(seq(9,j=>'M'+xy(i*145-61+j*15,-83)+'v166'),ink,1.2)
      }
      if(k===6) for(let i=0;i<4;i++)person(-55+i*34,52,80,ink,i)
      else if(k===4||k===5)for(let i=-1;i<2;i++)eye(i*112,-i*15,48,ink,-i*12)
      else eye(0,0,65,ink,k*4)
      paint('M-167 -65L146 63M-177 28L121 -49',red,1.3)
    })
  }
  if (scene===2) {
    dot(276,53,39,k===4?blue:paper)
    for(let j=0;j<3;j++)paint('M0 271'+seq(46,i=>'L'+xy(8*i,80+j*34+23*cos(i*.23+k)+12*random()))+'V271Z',[teal,blue,ink][j])
    if(k===5) for(let i=0;i<7;i++)rect(203+14*i,65+13*sin(i*4),9,127,ink)
    if(k===1)paint('M0 162L58 97L125 162ZM12 179H96L52 153Z',paper)
    if(k===4)paint('M19 226H124L10 254H88L334 241',red,3.5)
    {
      paint('M123 287L172 152L234 287M172 152V286',gold,5)
      rect(110,103,122,75,ground)
      for(const x of [146,211]) {
        dot(x,86,38,ink)
        dot(x,86,34,paper,1)
        for(let i=0;i<5;i++)dot(x+20*cos(i*1.257+k),86+20*sin(i*1.257+k),9,ground)
      }
      paint('M229 133L270 113V169L229 149Z',ink)
      rect(121,123,97,47,ink)
      if(k===2)eye(171,146,36,ink)
      else if(k===3||k===4){person(152,167,40,paper,k);person(191,167,39,red,-k)}
      else if(k===6)rect(146,130,44,33,ground)
      else paint(seq(18,i=>'M'+(134+i*4)+',132v28'),k?paper:red,1.4)
    }
  }
  if (scene===3) {
    const x=175+22*sin(k), y=99+22*cos(k)
    dot(x,y,75,paper)
    for(let i=0;i<23;i++) {
      const h=54+random()*100
      rect(i*16,270-h,17,h,ink)
      paint(seq(9,j=>edge(i*16+4,275-h+j*12,i*16+11,275-h+j*12)),random()>.5?teal:gold,2,.6)
    }
    if(k===1||k===4||!k)paint(seq(180,()=>{
      const x=random()*400,y=random()*260
      return edge(x,y,x-16,y+30)
    }),paper,.64,.67)
    if(k===5)eye(x,y,61,ink)
    else if(k===6)for(let i=0;i<9;i++)paint('M'+xy(x-6*i,y-4*i)+'h'+12*i+'v'+8*i+'h-'+12*i+'Z',red,.85)
    else if(k===2||k===3)for(let i=0;i<k+1;i++)person(x-15+i*19,183,126-18*i,i%2?ink:red,i,14)
    else for(let i=0;i<7;i++)bird(127+i*19,105+19*sin(i),.55+i/24,i*15,ink)
    rect(0,229,360,2,red)
  }
  if (scene===4) {
    grid(k===3?7:24,ink)
    dot(180,138,95,k===4?mint:gold,.0,.8)
    for(let i=0;i<7;i++) {
      const t=i*PI/3+k*.7
      const x=40+46*i,y=204-abs(44*sin(t)),c=i===3?ink:i<3?red:blue
      if(k===4) {
        dot(x,y-40,10,c)
        paint('M'+xy(x,y-40)+'q-42,-42 -11,-81t-16,-39',c,2.5)
      } else if(k===3) {
        paint(seq(24,j=>edge(x+j-12,190,x+j-12,162-68*abs(cos(t+j*.05)))),c,.8)
      } else {
        const u=k===5?0:t
        person(x,y,i===3?124:94,c,u,14+16*cos(u))
        dot(x,y-(i===3?60:45),3.5,paper)
        if(k===1)dot(x,y-76,3,paper)
        if(k===6)paint(seq(12,j=>'M'+xy(x-28,y-39+j*2)+'h64'),paper,1.4)
      }
    }
    paint('M0 215H360M0 219H360',ink,.8)
  }
  if (scene===5) {
    const n=[3,1,5,2,4,6,2][k]
    paint(seq(23,i=>edge(180,118,i*28-120,270)),mint,.54,.55)
    if(k===2)for(let i=0;i<9;i++)oval(180,166,145,12+i*15,mint,.8)
    for(let i=0;i<n;i++) {
      const x=180+(i-(n-1)/2)*(235/n)
      const y=90+21*sin(i*3+k)
      const c=[gold,mint,red,paper][(i+k)%4]
      paint('M'+xy(180+42*cos(i),242)+'L'+xy(x-92/n,y-34)+'v74L'+xy(180+42*cos(i),242),c,0,.24)
      rays(x,y,140,1.4+.3*i,13,c)
      rect(x-90/n,y-35,180/n,72,c,.9)
      if(k===1)oval(x,y,39,34,ground,7)
      else person(x,y+30,53,ink,i)
    }
    person(155,232,60,red,1)
    person(206,253,80,paper,4)
  }
  if (scene===6) {
    scale(178,131,111,80,paper)
    if(k===1)for(let i=0;i<12;i++)person(94+15*i,192,122,i%4?teal:paper,i)
    else if(k===4)for(let i=0;i<21;i++)at(180,133,i*7,1,()=>oval(0,0,99,16+i,paper,1))
    else if(k===6) {
      rect(85,62,190,146,ink)
      for(let i=0;i<36;i++)paint('M95 '+(78+i*3.3)+'q63 65 93 0t76 0',mint,1.5)
      rect(155,39,61,26,red)
    }
    else {
      for(let i=0;i<6;i++) {
        const x=180+42*sin(i*2+k),y=24+i*29
        const d=51+32*sin(i+k)
        paint(edge(x,y-35,x,y)+edge(x-d,y-6,x+d,y+6)+'v32',paper,1.2)
        paint(edge(x-d,y-6,x-d,y+34),paper,.8)
        oval(x-d,y+36,19,9,i%2?gold:paper)
        dot(x+d,y+43,10+i*2,i%2?ink:red)
        if(k===2||k===5)scale(x+d,y+43,15,24,mint,6)
      }
    }
    dot(179,136,7,red)
  }
  if (scene===7) {
    dot(180,135,120,ink)
    for(let i=0;i<3;i++)scale(180,135,78+i*15,60+i*60,paper,9)
    const n=[15,12,24,24,31,6,3][k]
    for(let i=0;i<n;i++)at(180,135,i*360/n,1,()=>{
      paint('M0 0V-'+(38+random()*69),i%3===0?red:mint,i===0?4:.9)
      if(k===3||k===4)rect(-4,-92,8,12,paper)
    })
    if(k===5)rect(117,97,126,76,paper)
    else if(k===6)rect(136,114,88,42,paper)
    else {
      dot(180,135,31,red)
      at(180,135,30+49*k,1,()=>paint('M-8 6H94M0 7V-82',paper,3))
      dot(180,135,4,ink)
    }
  }

  // Sound fields, rhythm, phase and the viewing instrument.
  if (scene===8) {
    const n=[18,40,3,30,9,12,5][k]
    for(let j=0;j<16;j++)oval(180,143,28+8*j,16+5*j,paper,.65,.58)
    for(let i=0;i<n;i++) {
      const t=TAU*i/n
      const x=k===3?50+i*9:180+114*cos(t)
      const y=k===3?118+17*sin(1.7*i):139+73*sin(t)
      if(k===4&&i%3===0)continue
      rect(x-6,y-20,12,23,i%5?mint:red)
      dot(x,y-6,4,ink)
      paint(edge(x,y+2,x,y+22),paper,.9)
      if(k===5)dot(x,y-9,17,gold,1.4)
    }
    if(k===6)for(let i=0;i<8;i++)paint('M'+xy(129+i*6,72+i*6)+'h'+(101-12*i)+'v'+(128-12*i)+'h-'+(101-12*i)+'Z',teal,1)
    person(180,174,56,gold,.4)
  }
  if (scene===9) {
    for(let i=0;i<13;i++) {
      const x=135+10*i
      paint('M'+xy(x,194)+'c-58,-79 -87,-137 -11,-152c83,-16 94,86 31,167s-64,-23 -12,-57q34,-26 7,-54',ink,1.3)
    }
    if(k===1)paint('M87 124A94 100 0 0 1 275 124M92 111v45M272 111v45',blue,13)
    if(k===2)paint('M72 191L162 68H195L284 191M104 146H247M121 126H229M141 101H213',red,4)
    if(k===3)for(let i=0;i<10;i++)oval(181,120,32+i*9,21+i*6,red,1.6)
    if(k===4)for(let i=0;i<6;i++)dot(181,131,52+i*14,paper,2)
    if(k===5)for(let i=0;i<22;i++)rect(42+13*i,183,12,-random()*105,blue,.82)
    if(k===6)rect(0,119,360,160,blue,.88)
    {
      const d=seq(102,i=>{
        const x=i*3.6,y=150+22*cos(i*.16+k),a=4+random()*36
        return edge(x,y-a,x,y+a)
      })
      paint(d,paper,2.3)
      paint(d,k===4?pine:red,1.32)
      dot(175,135,10,red)
    }
  }
  if (scene===10) {
    at(180,135,[-19,17,-31,0,32,0,-15][k],1,()=>{
      strip(-230,-93,460,186,ink)
      if(k===1||k===4)for(let i=0;i<39;i++)dot(i*8-143,56*sin(i*.18),random()*21,i%2?paper:gold,k===4?.9:0)
      else for(let i=0;i<78;i++) {
        const y=k===5?74:12+54*abs(sin(i*.12+k))
        rect(-189+i*5,-y,1+random()*4,2*y,[paper,mint,red,gold][i%4])
      }
      if(k!==5)paint(seq(62,i=>(i?'L':'M')+xy(-181+i*6,42*sin(i*.42+k))),paper,2.7)
      if(k===6)eye(47,0,58,ink)
    })
  }
  if (scene===11) {
    grid(18,mint)
    scale(180,135,117,120,gold)
    const freq=[[3,4],[2,3],[5,3],[1,1],[5,6],[7,3],[2,5]][k]
    for(let j=0;j<4;j++)paint(seq(184,i=>{
      const t=i*TAU/183
      return (i?'L':'M')+xy(180+116*cos(freq[0]*t+.04*j),135+96*sin(freq[1]*t+j*.07))
    }),j===0?paper:mint,j?.9:2,.9)
    if(k===3||k===4)for(const x of [104,256]) {
      dot(x,135,42,ground)
      scale(x,135,28,35,gold)
      for(let i=0;i<3;i++)dot(x+15*cos(i*2.094),135+15*sin(i*2.094),9,paper)
    }
    paint('M0 135H360M180 0V270',red,.9)
  }

  // Procedural drawing and artificial life.
  if (scene===12) {
    grid(30,blue,.17)
    dot(180,135,97,k===2?gold:red)
    if(k===4)for(let i=0;i<37;i++)paint(seq(29,j=>(j?'L':'M')+xy(0+j*13,24+6*i+sin(.37*j+i*.1)*(4+i*.8)+random()*5)),ink,1)
    else if(k===5)for(const [x,y] of [[166,135],[196,134]])for(let i=1;i<57;i++)dot(x,y,i*4,ink,1.6)
    else {
      const n=[73,31,88,121][k]
      const points=Array.from({length:n},(_,i)=>pt(180,135,108+random()*(k===2?9:2),TAU*i/n))
      paint(seq(n,i=>'M'+points[i]+'L'+points[(i*(k+2)+9)%n]),ink,k===3?.95:.72)
      scale(180,135,120,120,ink)
      if(k===2)for(let i=0;i<7;i++)bird(180+80*cos(i*.5),134+80*sin(i*.5),.64,-i*15,paper)
    }
  }
  if (scene===13) {
    const forks=(x,y,len,t,depth)=>{
      const u=x+len*cos(t),v=y+len*sin(t)
      paint(edge(x,y,u,v),depth?mint:gold,depth*.72+.7)
      if(depth)for(const sign of [-1,1])forks(u,v,len*.71,t+sign*(.28+random()*.51),depth-1)
    }
    if(k===1) {
      // Contour a field of interfering spatial frequencies on a staggered grid.
      const field=(x,y)=>sin(x*.16+2*sin(y*.084))+sin(y*.167+2*sin(x*.095))+cos((x+y)*.153)
      const row=seq(45,j=>{
        let start=-1,segments=''
        for(let i=0;i<=60;i++) {
          const x=i*6,y=j*6
          if(i<60&&field(x,y)>0&&(x-180)**2/153**2+(y-135)**2/124**2<1) {
            if(start===-1)start=x
          } else if(start!==-1) {
            segments+=edge(start,y,x,y)
            start=-1
          }
        }
        return segments
      })
      paint(row,mint,6.5)
      paint(row,paper,1.1)
    }
    else if(k===5)forks(180,280,87,-PI/2,6)
    else if(k===2) {
      for(let j=-2;j<4;j++)for(let i=-3;i<5;i++)for(const [x,y] of [[1,0],[2,1],[0,2],[1,2],[2,2]])rect(117+i*49+x*10,86+j*47+y*10,9,9,(i+j)%3===0?gold:mint)
    } else if(k===4) {
      for(let j=0;j<11;j++)forks(180,135,36,j*.57,3)
    } else {
      for(let j=0;j<3;j++) {
        const dots=seq(275,i=>{
          const a=TAU*random(),r=sqrt(random())
          const x=180+156*r*cos(a),y=141+120*r*sin(a)
          const z=cos(.101*x+.87*cos(y*.085))+cos(.085*y+1.4*sin(x*.065))+sin(x*.069+y*.067+.55*k)
          if(k===3&&z<.2)return ''
          return 'M'+xy(x,y)+'l'+xy(3+6*z,7*cos(z*1.2))
        })
        paint(dots,[teal,mint,gold][j],j===0?7:3)
      }
    }
  }
  if (scene===14) {
    dot(180,135,k===4?70:47,k===2?pine:paper)
    if(k===2)for(let i=0;i<11;i++)paint('M'+xy(139+i*8,270)+'q-39,-136 27,-284',ink,1.8)
    if(k===5)grid(30,ink)
    for(let j=0;j<4;j++) {
      const flock=seq(94,()=>{
        const t=random()*TAU, r=(random()+random()-1)*40
        const x=180+(113+r)*cos(t)
        const y=135+(78+r)*sin(t)+(k===4?0:19*cos(t*(k+1)+.38*j))
        const s=2+random()*5
        return 'M'+xy(x,y)+'l'+xy(s*sin(t),-s*cos(t))+'l'+xy(4*cos(t),4*sin(t))+'Z'
      })
      paint(flock,[teal,blue,ink,red][j])
    }
    if(k===3||!k)bird(174,135,1.95,24,red)
    if(k===4)for(let i=0;i<32;i++) {
      const t=(i/32)**1.65*TAU
      at(180+103*cos(t),135+71*sin(t),90+t*180/PI,1,()=>rect(-6,-3,11,6,ink))
    }
    if(k===5)strip(90,113,180,45,ink)
  }
  if (scene===15) {
    for(let j=0;j<4;j++)paint('M0 272'+seq(51,i=>'L'+xy(i*7.2,159+25*j+18*cos(.22*i+j)+12*random()))+'V272Z',[teal,pine,blue,ink][j])
    paint(seq(98,()=>edge(random()*360,0,random()*360,260)),mint,.29,.22)
    if(k===2) {
      for(let i=0;i<29;i++)dot(180,100,i*6,mint,.58,.62)
      dot(180,99,4,paper)
    } else if(k===3) {
      for(const x of [148,212])for(let j=1;j<16;j++)oval(x,165,8*j,j*3,paper,.9)
    } else if(k===4) {
      for(let i=0;i<50;i++)paint('M0 '+(i*4)+'Q90 '+(195-i*4)+' 189 '+(50+i*2)+'T360 '+(i*4),paper,1,.73)
    } else if(k===5) {
      for(let i=0;i<9;i++) {
        const x=56+i*30,y=125+34*cos(i)
        paint(edge(x,y,x+17,185),gold,3)
        dot(x,y,13,mint)
        dot(x,y,6,ink)
      }
    } else {
      const lightning=(x,y,dir,n)=>{
        for(let j=0;j<n;j++) {
          const u=x+dir+random()*28-14,v=y+4+random()*9
          paint(edge(x,y,u,v),paper,n>15?2.9:.84)
          if(n>15&&random()>.62)lightning(x,y,random()<.5?-8:8,8)
          x=u;y=v
        }
      }
      lightning(k===1?196:158,0,k===1?-2:1,24)
      if(!k)dot(238,104,28,gold)
    }
  }
  if (scene===16) {
    for(let j=0;j<12;j++)for(let i=0;i<16;i++) {
      const x=4+i*23,y=6+j*23
      if(k===3&&(x-180)**2+(y-135)**2>103**2){rect(x-4,y-4,23,23,ink,.81);continue}
      if(random()>.44)rect(x,y,26,4,blue)
      if(random()>.52)rect(x,y,4,26,blue)
      if((i+j)%6===0)dot(x+13,y+13,2.8,red)
    }
    if(k===2)spiral(180,135,117,4,red,3)
    else if(k===4)paint('M85 202H153V145H218V121H170V92H237V67H151',red,4)
    else paint('M33 181H85V133H170V87H193V133H236V180H303',red,2.9)
    if(k===5)for(let i=0;i<8;i++)flower(54+32*i,144+63*cos(i),12,5,teal)
    rect(162,112,42,46,ink)
    person(183,154,39,paper,k,8)
  }
  if (scene===17) {
    if(k===2)grid(24,ink,.68)
    for(let i=0;i<14;i++)dot(175,144,12*i,paper,.71,.74)
    const hand='M-37 158L-44 74Q-81 28 -93 -4Q-92 -19 -75 -7L-47 23L-56 -63Q-50 -85 -38 -64L-21 -9L-24 -92Q-16 -111 -7 -90L-3 -15L7 -100Q19 -114 24 -93L17 -10L37 -76Q56 -88 53 -60L40 6L58 -31Q73 -41 71 -22L56 45Q50 64 36 74L42 160Z'
    for(let i=k===3?4:1;i>=0;i--)at(178+i*12,140,-15+i*8+k*4,.96,()=>{
      paint(hand,i===0?ink:paper,0,i?.26:1)
      if(!i) {
        for(let j=0;j<9;j++)paint('M-42 '+(18+j*4)+'Q11 '+(-20+j*5)+' 38 '+(33+j*3),paper,.64)
        if(k===5)paint('M-68 9H48m-21 -17l21 17l-21 17',gold,4)
        else spiral(0,20,k===4?38:21,4,gold,1.4)
      }
    })
    if(k===2)for(let i=0;i<9;i++)dot(82+24*i,139,6+3*cos(i),gold)
  }
  if (scene===18) {
    grid(21,mint)
    for(let i=0;i<9;i++) {
      const x=100+i*20, y=76+53*random()
      paint('M'+xy(x,0)+'V'+y+'l-24 24V270',i%3?mint:gold,1.2)
      dot(x,y,4,teal)
    }
    dot(180,135,85,ink)
    scale(180,135,90,120,gold)
    if(k===2) {
      for(let j=0;j<25;j++)rect(132+j%5*20+random()*7,82+20*Math.floor(j/5),17,18,j===17?red:mint)
      paint('M190 44V117L175 127M190 117L205 134',gold,6)
    }
    else if(k===4)for(let i=0;i<4;i++)at(180,135,90*i,1,()=>{
      rect(-19,-73,38,36,paper)
      dot(0,-55,14,ink)
      paint(edge(0,-55,15*sin(i+k),-65),red,2.5)
      paint('M0 -36V-26H55V-21',gold,1.7)
    })
    else for(let j=0;j<6;j++)paint(seq(120,i=>{
      const t=i/119*TAU
      return (i?'L':'M')+xy(180+74*cos(2*t+j*.08),135+66*sin((k+1)*t+.3*j))
    }),j===5?gold:mint,1,.76)
  }
  if (scene===19) {
    grid(18,paper,.37)
    if(k===3||k===5) {
      for(let i=0;i<20;i++) {
        const x=35+i%5*60,y=42+Math.floor(i/5)*56
        rect(x,y,49,46,k===3&&i%3===1?ground:paper)
        if(k===5) {
          const d=random()*16
          paint(edge(x+16,y+43,x+20,y+17)+edge(x+33,y+43,x+27,y+17),ink,2)
          rect(x+14-d/2,y+5,21+d,19,blue)
          oval(x+24,y+5,10+d/2,4,red)
        }
      }
    } else if(k===4) {
      for(let i=0;i<12;i++)paint('M'+xy(180-i*10,135-i*10)+'h'+i*20+'v'+i*20+'h-'+i*20+'Z',i%3?paper:red,1)
    } else {
      for(let i=0;i<75;i++) {
        const t=i*TAU/75,h=85*random(),x=180+h*cos(t),y=135+h*sin(t)
        paint('M'+xy(k===2?78:186,141)+'Q'+xy(180+200*sin(t),135+189*cos(t))+' '+xy(x,y),mint,.7,.76)
        dot(x,y,random()*3,i%3?paper:red)
      }
      scale(180,135,106,95,gold)
      dot(k===2?78:186,141,7,red)
    }
  }
  if (scene===20) {
    grid(30,teal)
    for(let i=0;i<7;i++) {
      const x=51+19*i,y=41+11*i+25*sin(i+k)
      rect(x-1,y-1,146,120,ink)
      rect(x,y,144,118,paper)
      rect(x,y,144,13,i%2?blue:pine)
      for(let j=0;j<3;j++)dot(x+6+j*7,y+6,2,paper)
      if(i<6)continue
      if(k===1)eye(x+72,y+66,62,ink)
      else if(k===2)for(let j=0;j<4;j++)rect(x+8+32*j,y+17,29,94,[red,ink,mint,blue][j])
      else if(k===4)scale(x+72,y+65,34,32,red,12)
      else paint(seq(17,j=>edge(x+9,y+21+5*j,x+23+119*random(),y+21+5*j)),ink,k===3?4:2)
    }
    for(let i=0;i<5;i++) {
      const x=84+i*23,y=107+i*15
      paint('M'+xy(x,y)+'C-55 91 290 23 341 127',red,.77)
      dot(x,y,3,red)
    }
    paint('M180 129L221 159L200 161L210 180L201 183L192 165L180 180Z',ink)
  }
  if (scene===21) {
    const sample=(x,y,z,n)=>at(x,y,0,z,()=>{
      paint('M0 85Q7 21 -5 -4',pine,4)
      paint('M0 61Q11 6 41 12Q28 54 0 61M1 80Q-41 54 -42 12Q-17 36 1 80',pine)
      for(let i=-1;i<=1;i++)at(-4,1,i*17,1,()=>{
        paint('M0 0C-27 -10 -21 -56 -5 -80Q20 -56 9 -16Z',[red,blue,'#a8241c'][(n+i+4)%3])
        paint(seq(9,j=>'M-2 -5Q'+(j*3-16)+' -37 -6 -69'),paper,.51,.79)
      })
    })
    if(k===1||k===5) {
      for(let j=0;j<12;j++) {
        const x=57+j%4*82,y=48+Math.floor(j/4)*88
        rect(x-37,y-43,74,82,paper)
        sample(x,y-3,.41,j)
        if(k===5)paint(edge(x-31,y+34,x+13+random()*16,y+34),red,2.2)
      }
    } else {
      for(let i=0;i<6;i++)sample(79+37*i,142+20*cos(i+k),.6,(i+k)%3)
      rect(111,23,138,224,paper)
      sample(180,131,1.28,k)
      if(k===2)for(let i=0;i<14;i++)rect(115,33+i*15,130,5,blue,.48)
      if(k===3)eye(180,122,48,ink)
      if(k===4)paint('M0 130H360M180 0V270',ink,1.2)
    }
  }
  if (scene===22) {
    rect(42,30,276,204,mint)
    eye(179,130,104,ink,k*4)
    for(let j=0;j<37;j++) {
      const x=42+random()*220,y=60+random()*128
      rect(x,y,k===4?16:random()*96,k===4?16:random()*6,[red,paper,blue,ink][j%4],.84)
    }
    paint(seq(73,i=>'M42,'+(30+2.8*i)+'H318'),ink,.48,.58)
    if(k===1)paint('M140 90L215 151L180 151L204 198L188 205L166 160L140 188Z',paper)
    else if(k===2) {
      paint('M121 90L217 50L247 159L144 187Z',paper,2.6)
      for(const [x,y] of [[121,90],[217,50],[247,159],[144,187]])dot(x,y,7,red)
    }
    else if(k===5)scale(180,135,104,80,red)
    else rect(28,115+8*k,292,3,red)
  }
  if (scene===23) {
    const x=179+sin(k)*52,y=120+cos(k)*21
    paint(seq(73,i=>'M'+xy(x,y)+'L'+pt(180,135,250,i*TAU/73)),mint,.62,.69)
    for(let i=0;i<12;i++) {
      const r=9+i*i*1.4
      paint('M'+xy(x-r,y-r*.77)+'h'+fmt(2*r)+'v'+fmt(1.54*r)+'h-'+fmt(2*r)+'Z',paper,.8)
    }
    if(k===3) {
      for(let i=0;i<5;i++)paint('M'+xy(84+i*22,208-i*11)+'v-103l52 -20v103Z',i%2?red:gold,0,.76)
      person(212,202,78,ink,1)
    }
    else if(k===2||k===5)for(let i=0;i<=k-2;i++)person(150+24*i,212,139,i%2?gold:ink,i,26)
    else if(k===4)for(let i=0;i<5;i++)flower(81+i*53,141+51*sin(i),33,6,red)
    else for(const s of [-1,1]) {
      dot(180+s*59,135,59,blue)
      eye(180+s*59,135,50,ink,-s*6)
      scale(180+s*59,135,60,70,gold)
    }
  }

  // The built environment, collective action and repair.
  if (scene===24) {
    const house='M78 214V84L169 34L282 79V201L176 247Z'
    paint(house,k===4?teal:paper,0,k===4?.48:1)
    paint('M78 84L176 123V247L78 214Z',blue)
    paint('M176 123L282 79V201L176 247Z',k===4?mint:red)
    paint(seq(19,i=>edge(84+i*5,88+i*1.98,84+i*5,214+i*1.7)),ground,.7)
    for(let i=0;i<3;i++)for(let j=0;j<3;j++) {
      const x=187+30*i,y=132+33*j-13*i
      paint('M'+xy(x,y)+'l18 -8v22l-18 8Z',ink)
    }
    if(k===2||!k) {
      oval(175,138,50,63,ground)
      for(let i=0;i<7;i++)oval(175+5*i,138-3*i,50-i*4,63-i*4,ink,.9)
    } else if(k===3)paint('M193 0L173 89L198 101L154 137L173 162L148 218L162 232L139 278',ground,10)
    else if(k===5)for(let i=0;i<5;i++)oval(181,185,128+i*9,48+i*9,paper,2)
    else if(k===1)paint('M131 226V153L160 164V236Z',ground)
    paint('M78 84L176 123L282 79M176 123V247',ink,.84)
  }
  if (scene===25) {
    at(180,135,k*6-21,1,()=>{
      for(let i=-7;i<=7;i++)for(let j=-5;j<=5;j++) {
        if(random()>.23)rect(i*34,j*29,22+random()*8,19+random()*5,random()<.5?teal:blue,.67)
      }
      paint('M-244 -116Q-180 -46 -60 -52T81 59T253 65',ground,18)
      paint('M-244 -116Q-180 -46 -60 -52T81 59T253 65',pine,1)
      const d=['M-162 111L-97 49H-32V-9H35V-67H139','M-152 93L-80 -49H44V42H124','M-136 6H148','M-136 72H5V-72H138','M-123 -66L50 52L-64 58L111 -48','M-106 80V-42H106V76'][k]
      paint(d,paper,8)
      paint(d,red,4.6)
      if(k===3)paint('M-136 92H22V-52H137',ink,2.4)
      if(k===1||k===5)for(let i=0;i<6;i++)dot(15,9,i*13+4,red,.9)
      dot(5,6,6,ink)
    })
  }
  if (scene===26) {
    paint(seq(25,i=>edge(i*15,19,i*27-132,285))+seq(12,i=>edge(0,30+i*i*1.75,360,30+i*i*1.75)),ink,.7,.5)
    if(k===1)paint('M38 65Q201 60 300 211L307 154Q200 0 38 26Z',red)
    if(k===4)for(let i=0;i<5;i++)paint('M'+xy(37+57*i,64)+'v-30l23 -21l23 21v30Z',paper)
    for(let i=0;i<26;i++) {
      const t=TAU*i/26,x=180+106*cos(t),y=149+69*sin(t)
      paint(edge(x,y,x+43,y-23),ink,5,.21)
      person(x,y,32+13*sin(t),i%4?ink:paper,t*8,k===5?24:5)
    }
    if(k===2||k===3)for(let j=0;j<k;j++)person(151+25*j,149,54,red,j,21)
    else dot(180,134,18,red)
  }
  if (scene===27) {
    grid(7,paper,.38)
    const seam=i=>168+k*7+19*cos(i*.36+k)+5*sin(i*.8)
    paint('M-5 -1'+seq(41,i=>'L'+xy(seam(i)-7,i*7))+'H-5Z',k===3?teal:'#912f27')
    paint(seq(67,i=>'M0,'+(i*4)+'H'+fmt(seam(i/1.75)-8)),paper,.4,.66)
    for(let i=0;i<36;i++) {
      const x=seam(i),y=i*7.7,l=9+random()*27
      paint(edge(x-l,y,x+l,y+6*sin(i+k)),gold,1.7)
      dot(x-l,y,1.95,paper)
    }
    if(k===4||k===5)for(let i=0;i<6;i++)rect(78,58+24*i,55+i*3,15,paper,.65)
    else paint('M336 -5C115 171 406 209 253 232Q137 246 165 135',paper,2.9)
    if(k===1)paint(seq(7,i=>'M'+(96+i*22)+' 198V90'),paper,2,.85)
    if(k===3) {
      oval(160,134,84,38,ink)
      dot(241,136,29,paper)
    }
    if(k===5)scale(208,148,67,55,gold,17)
    at(166,136,21,1,()=>{oval(0,0,3,65,paper);oval(0,51,1.6,8,blue)})
  }
  if (scene===28) {
    for(let i=0;i<35;i++) {
      const x=24+46*(i%7),y=12+51*Math.floor(i/7)
      if(i===17||(k===3&&i%8===0))continue
      rect(x,y,37,44,k===2?[red,mint,gold][i%3]:paper,.3+.6*random())
      if(k===1) {
        dot(x+18,y+13,7,ink)
        oval(x+18,y+30,14,9,ink)
      } else if(k===4) {
        rect(x+3,y+3,31,33,blue)
        dot(x+14,y+16,6,gold)
        paint('M'+xy(x+3,y+36)+'l17 -19l14 19Z',ink)
      } else paint(seq(6,j=>edge(x+4,y+10+j*5,x+15+random()*19,y+10+j*5)),ink,1)
    }
    if(k===5)rect(168,14,24,238,red)
    else paint('M159 109H201V157H159Z',red,2.2)
  }
  if (scene===29) {
    paint('M-1 3Q100 88 200 61T360 173V270H-1Z',pine)
    for(let j=0;j<30;j++)paint(seq(28,i=>(i?'L':'M')+xy(i*14,5+j*9+19*sin(i*.22+j*.17)+6*cos(i*.7)+3*random())),paper,.62,.56)
    if(k===2)for(let i=0;i<4;i++) {
      const x=115+i%2*115,y=77+Math.floor(i/2)*107
      oval(x+18,y-11,43,35,ink)
      oval(x,y,42,35,paper)
      oval(x,y,32,26,blue)
      dot(x+10,y-9,10,gold)
    }
    else if(k===3||k===4) {
      rect(80,66,200,139,ink)
      for(let i=0;i<59;i++) {
        const x=84+i*3.3
        if(k===3)paint(edge(x,202,x+3,67+random()*39),gold,2.4)
        else dot(x,80+i%7*16,random()*9+4,mint)
      }
    } else if(k===5) {
      dot(180,135,88,ink)
      for(let i=-6;i<7;i++) {
        const w=sqrt(88**2-(13*i)**2)
        rect(180-w,130+13*i,2*w,9,mint)
      }
    } else {
      spiral(180,136,126,k?2.4:3.6,ink,14,.82)
      spiral(180,136,126,k?2.4:3.6,paper,8,.82)
    }
  }
  if (scene===30) {
    const frond=(x,y,len,t,n)=>{
      const u=x+len*cos(t),v=y+len*sin(t)
      paint(edge(x,y,u,v),paper,n*1.2+.71)
      if(n>0)for(const s of [-1,1])frond(u,v,len*(.69+.11*random()),t+s*(.18+.65*random()),n-1)
      else dot(u,v,1.5,mint)
    }
    if(k===2) {
      for(let j=0;j<6;j++)flower(180,135,118-j*19,14-j,j%2?teal:paper)
      scale(180,135,112,100,paper)
    } else if(k===5) {
      for(let i=0;i<95;i++) bird(180+104*cos(i*.063),136+84*sin(i*.126),.26+.13*cos(i),i*7,i%6?paper:gold)
    } else {
      frond(k===3?107:180,285,81,-1.59,5)
      if(k===0||k===6||k===3)at(197,107,k===6?18:-22,1,()=>{
        for(const side of [-1,1])at(0,0,0,side+' 1',()=>{
          paint('M0 5Q13 -45 72 -55Q89 -16 38 9Q68 36 26 53Q9 53 0 5',gold)
          paint(seq(12,i=>'M0 4Q'+xy(10+3*i,-4*i)+' '+xy(70-i*2,-46+i*5)),ink,1.12)
          for(let j=0;j<7;j++)dot(49+20*sin(j*.58),-46+j*8,2,paper)
        })
        oval(0,4,4,28,ink)
      })
      if(k===4)for(let i=0;i<8;i++)dot(180,100,i*11+4,mint,.7)
    }
  }
  if (scene===31) {
    const x=172+k*8,y=93+5*k
    if(k===2)for(let i=0;i<5;i++)dot(x,y,80+i*5,[red,gold,paper,mint,teal][i],5)
    else if(k===5)paint(seq(270,()=>{
      const a=24+random()*231,b=y+sin(a*.031)*14+random()*69
      return edge(a,b,a+random()*55,b)
    }),paper,3.7,.51)
    else dot(x,y,60,k===3?gold:paper)
    rect(0,132,360,138,blue)
    paint(seq(236,()=>{
      const v=132+random()*138,u=random()*360
      return edge(u,v,u+random()*35,v)
    }),mint,.7,.78)
    for(let i=0;i<14;i++)oval(x,176,7+10*i,1+3.5*i,paper,.8)
    if(k===1)paint(seq(21,i=>edge(123+36*sin(i),137+4*i,236+27*cos(i),137+4*i)),paper,1.85)
    if(k===3)for(let i=0;i<7;i++)person(123+i*21,197,29+random()*39,ink,i)
    if(k===4) {
      paint(seq(120,()=>{const x=random()*360,y=random()*132;return edge(x,y,x-4,y+27)}),mint,1.3)
      person(181,163,67,ink,1)
    }
    if(k===6)for(let i=0;i<17;i++)oval(42+random()*290,178+73*random(),21,6,random()>.6?gold:teal)
  }
  if (scene===32) {
    const n=k===2?6:21
    if(k===2||k===5) {
      for(let i=0;i<10;i++)for(let j=0;j<7;j++) {
        const x=i*38, y=j*44+i%2*22
        paint(seq(6,s=>(s?'L':'M')+pt(x,y,21,s*TAU/6))+'Z',random()>.4?gold:ink,random()>.6?2:0)
      }
    } else {
      const rays=Array.from({length:n},(_,i)=>i*TAU/n+random()*.15)
      paint(rays.map(t=>'M191 126L'+pt(191,126,258,t)).join(''),ink,.9)
      for(let j=1;j<19;j++)paint(rays.map((t,i)=>(i?'L':'M')+pt(191,126,j*(k===3?5:8)+8*random(),t)).join('')+'Z',j%4?pine:red,.74)
    }
    if(k===4)eye(180,135,76,ink)
    else at(191,126,45+k*20,1,()=>{
      for(let i=0;i<8;i++)paint('M0 0L'+pt(0,0,16,TAU*i/8)+'L'+pt(0,0,29,i*.785+.32),ink,1.7)
      oval(0,4,11,15,ink)
      dot(0,-10,7,red)
    })
  }
  if (scene===33) {
    grid(16,red)
    dot(180,135,109,paper)
    dot(180,135,103,blue,2)
    scale(180,135,88,80,blue,10)
    if(k===3||k===4)for(let i=0;i<4;i++) {
      const a=i*PI/2
      dot(180+54*cos(a),135+54*sin(a),33,i%2?red:pine)
      scale(180+54*cos(a),135+54*sin(a),20,20,paper,9)
    } else {
      for(let j=0;j<7;j++)paint(seq(35,i=>(i?'L':'M')+pt(180,135,26+8*j+9*sin(i*(k+1)+.13*j),i*TAU/34))+'Z',j%2?teal:blue,1.15)
      flower(180,135,42,6+k,red)
    }
    if(k===4) {
      rect(128,109,98,54,blue)
      dot(151,169,13,ink)
      dot(204,169,13,ink)
      rect(190,116,27,17,mint)
    }
    if(k===1)paint('M109 132L226 80L171 102L241 183L130 177L161 213',red,2)
    for(const x of [48,312]) {
      rect(x-3,92,6,125,ink)
      if(x===48)paint(seq(4,i=>'M'+(x-9+i*6)+',56V99'),ink,3)
      else oval(x,74,16,31,ink)
    }
  }
  if (scene===34) {
    const stone=(x,y,r,c)=>{
      const outline=Array.from({length:18},()=>.9+random()*.1)
      for(let j=0;j<11;j++) {
        const d=outline.map((v,i)=>(i?'L':'M')+xy(x+(r-3*j)*v*cos(i*TAU/18),y+(r-3*j)*.57*v*sin(i*TAU/18))).join('')+'Z'
        paint(d,j===0?c:paper,j?.59:0,j?.62:1)
      }
    }
    oval(180,231,124,12,ink,0,.22)
    if(k===3) {
      for(let j=0;j<3;j++)stone(180,132,136-j*28,pine)
      stone(180,132,54,red)
    } else {
      stone(174,202,69+k*6,pine)
      stone(164+34*sin(k),124,74,ink)
      stone(204-31*sin(k),53,49,red)
      if(k===1)paint('M143 0V188M200 0V220',red,1.9)
      if(k===2)flower(179,161,32,9,mint)
      if(k===4) {
        grid(36,blue,.38)
        oval(196,67,53,23,paper)
        rect(143,67,106,65,paper)
        oval(196,132,53,23,blue)
      }
      if(k===5) {
        grid(12,blue,.38)
        paint('M78 17V247M282 17V247M78 33H282',ink,6)
        paint(seq(12,i=>'M'+(85+17*i)+',33v100'),ink,1.7)
      }
    }
  }
  if (scene===35) {
    rect(54,37,252,160,paper)
    paint('M0 0L54 37V197L0 270ZM360 0L306 37V197L360 270Z',teal)
    paint(seq(15,i=>edge(180,118,(i-3)*47,270))+seq(7,i=>edge(0,196+2*i*i,360,196+2*i*i)),paper,.78)
    for(let i=0;i<3;i++) {
      const x=71+76*i,y=(k===1?48+i*18:57)
      rect(x,y,64,83,ink)
      rect(x+4,y+4,56,75,i===1?red:blue)
      if(k===3)bird(x+32,y+38,.96,i*10,paper)
      else if(k===4)rect(x+9,y+16,46,60,teal)
      else if(i!==1)flower(x+31,y+41,27,5+i,gold)
      else eye(180,y+40,26,ink)
      rect(x+47,y+88,17,4,ink)
    }
    for(let i=0;i<(k===2?5:k===5?3:2);i++)person(131+i*26,218+9*cos(i),68+8*i,i%2?gold:ink,i,k===2?22:1)
  }

  // A small ink grain tile keeps the print texture at thumbnail size.
  const grain=seq(48,()=>{
    const x=random()*73,y=random()*61
    return edge(x,y,x+.32+random()*1.36,y+.26)
  })
  art += `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="73" height="61"><path d="${grain}" stroke="${paper}" stroke-width=".7" opacity=".53"/><path d="${grain}" transform="translate(8 7)" stroke="${ink}" stroke-width=".6" opacity=".52"/></pattern></defs>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" width="360" height="270">${art}<rect width="360" height="270" fill="url(#${id})"/></svg>`
}
