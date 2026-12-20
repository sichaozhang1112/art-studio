const liveStudies = {
  b11g1l0: '蓝晒 · 潮间带',
  b11g1l1: '套色 · 四代之后',
  b11g2l0: '木刻 · 过海',
  b11g6l0: '示波 · 磷光余迹'
}

function playStudy(id,canvas) {
  const ctx=canvas.getContext('2d')
  const W=720, H=480, tau=Math.PI*2
  let seed=17031
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const {sin,cos,hypot,floor}=Math
  const layer=(w=W,h=H)=>{
    const c=document.createElement('canvas')
    c.width=w
    c.height=h
    return c.getContext('2d')
  }
  function disc(c,x,y,r,color) {
    c.fillStyle=color
    c.beginPath()
    c.arc(x,y,r,0,tau)
    c.fill()
  }
  const paper=layer()
  function grain(color) {
    paper.fillStyle=color
    paper.fillRect(0,0,W,H)
    for(let i=0;i<16000;i++) {
      paper.fillStyle=i%2?'#f9e7bc40':'#301b120f'
      paper.fillRect(random()*W,random()*H,random()*4,1)
    }
  }

  function tide() {
    const w=144,h=96,n=w*h, field=layer(w,h), frame=field.createImageData(w,h)
    let a=new Float32Array(n).fill(1), b=new Float32Array(n)
    let nextA=new Float32Array(n), nextB=new Float32Array(n)
    function drop(x,y,r=4) {
      const col=floor(x/5), row=floor(y/5)
      for(let j=-r;j<=r;j++) for(let i=-r;i<=r;i++) {
        if(i*i+j*j>r*r) continue
        const k=(row+j+h)%h*w+(col+i+w)%w
        a[k]=.12
        b[k]=.82+random()*.15
      }
    }
    // Gray–Scott kinetics, four-neighbour diffusion, periodic boundaries.
    function step() {
      for(let y=0;y<h;y++) {
        const up=y?w:w-n, down=y===h-1?w-n:w
        for(let x=0;x<w;x++) {
          const i=y*w+x,l=x?i-1:i+w-1,r=x===w-1?i-w+1:i+1
          const u=a[i],v=b[i],reaction=u*v*v
          nextA[i]=u+.21*(a[l]+a[r]+a[i-up]+a[i+down]-4*u)-reaction+.0367*(1-u)
          nextB[i]=v+.105*(b[l]+b[r]+b[i-up]+b[i+down]-4*v)+reaction-.0973*v
        }
      }
      let t=a
      a=nextA
      nextA=t
      t=b
      b=nextB
      nextB=t
    }
    for(let j=0;j<25;j++) {
      const x=random()*W
      drop(x,240+119*sin(x/122)+180*(random()-.5),2+floor(random()*4))
    }
    for(let j=0;j<280;j++) step()
    const noise=layer()
    noise.fillStyle='#d1e5f025'
    for(let j=0;j<19000;j++) noise.fillRect(random()*W,random()*H,1+random()*2,1)
    return {tap:drop, draw(){
      for(let j=0;j<8;j++) step()
      const d=frame.data
      for(let i=0;i<n;i++){
        const v=b[i], p=i*4
        const tone=Math.min(1,v*3.45)
        const rim=v>.084&&v<.12?42:0
        d[p]=9+219*tone*tone+rim
        d[p+1]=42+196*tone+rim
        d[p+2]=89+129*tone+rim
        d[p+3]=255
      }
      field.putImageData(frame,0,0)
      ctx.drawImage(field.canvas,0,0,W,H)
      ctx.drawImage(noise.canvas,0,0)
    }}
  }

  function life() {
    grain('#f2e3bb')
    const w=72,h=48, n=w*h
    const at=(x,y)=>(x+w)%w+(y+h)%h*w
    let cells=new Uint8Array(n), next=new Uint8Array(n)
    const history=new Uint8Array(n)
    const glider=[[0,-1],[1,0],[-1,1],[0,1],[1,1]]
    function place(x,y,shape=glider) {
      for(const [dx,dy] of shape) cells[at(x+dx,y+dy)]=1
    }
    for(const [x,y] of [[3,5],[12,3],[19,9],[4,21],[22,30],[35,2]]) place(x,y)
    for(const [x,y] of [[31,21],[51,29],[60,13]]) place(x,y,[[0,-1],[1,-1],[-1,0],[0,0],[0,1]])
    for(let i=0;i<n;i++) {
      paper.fillStyle='#97754a3d'
      paper.fillRect(i%w*10,floor(i/w)*10,1.3,1.3)
    }
    const ink=['#102f41','#c84125','#de8032','#e0b467','#e4ce9c']
    let generation=0
    function advance() {
      for(let i=0;i<n;i++) {
        const x=i%w,y=floor(i/w)
        let count=0
        for(let v=-1;v<=1;v++) for(let u=-1;u<=1;u++) {
          if(v||u) count+=cells[at(x+u,y+v)]
        }
        next[i]=count===3||count===2&&cells[i]?1:0
        history[i]=cells[i]?1:Math.min(5,history[i]+1)
      }
      const old=cells
      cells=next
      next=old
    }
    history.fill(5)
    return {
      tap(x,y){place(floor(x/10),floor(y/10))},
      draw(t){
        if(t>=(generation+1)*.17){ advance(); generation++ }
        ctx.drawImage(paper.canvas,0,0)
        for(let i=0;i<n;i++) {
          const age=cells[i]?0:history[i]
          if(age>4) continue
          const x=i%w*10,y=floor(i/w)*10
          ctx.fillStyle=ink[age]
          ctx.fillRect(x+.5,y+.5,9,9)
          if(!age) {
            ctx.fillStyle='#f7da9866'
            ctx.fillRect(x+2,y+2,1,5)
          }
        }
      }
    }
  }

  function crossing(){
    grain('#efce94')
    disc(paper,531,178,109,'#c84125')
    for(let k=0;k<61;k++) {
      paper.beginPath()
      for(let x=0;x<=W;x+=4) {
        const y=347+k*2.7+14*sin(x/83+k*.08)+4*cos(x/32-k*.05)
        paper.lineTo(x,y)
      }
      paper.strokeStyle=k%5?'#194e5a':'#f2d092'
      paper.lineWidth=2.8+random()*1.3
      paper.stroke()
    }
    const birds=Array.from({length:94},(_,i)=>({
      x:70+random()*520,y:100+random()*190,vx:1.3+random(),vy:random()*2-1,
      size:4.2+random()*3.4,phase:i*2.4
    }))
    let gust=null
    return {
      tap(x,y){gust={x,y,life:1}},
      draw(t){
        ctx.drawImage(paper.canvas,0,0)
        if(gust) {
          ctx.strokeStyle='rgba(255,252,210,'+gust.life+')'
          ctx.lineWidth=2
          ctx.beginPath()
          ctx.arc(gust.x,gust.y,7+120*(1-gust.life),0,tau)
          ctx.stroke()
        }
        // Every bird observes the same generation before any position changes.
        for(const p of birds) {
          let ax=0,ay=0,sx=0,sy=0,n=0
          for(const q of birds) {
            const dx=q.x-p.x,dy=q.y-p.y,d=dx*dx+dy*dy
            if(!d||d>3600) continue
            n++
            ax+=.0021*dx+.082*(q.vx-p.vx)
            ay+=.0021*dy+.082*(q.vy-p.vy)
            if(d<340) { sx-=dx/(d+1); sy-=dy/(d+1) }
          }
          ax=ax/(n||1)+sx*1.14
          ay=ay/(n||1)+sy*1.14
          if(p.x<96) ax+=(96-p.x)*.0026
          if(p.x>624) ax-=(p.x-624)*.0026
          if(p.y<83) ay+=(83-p.y)*.003
          if(p.y>305) ay-=(p.y-305)*.003
          if(gust) {
            const x=p.x-gust.x,y=p.y-gust.y
            const push=gust.life*38/(x*x+y*y+240)
            ax+=x*push
            ay+=y*push
          }
          const f=Math.min(1,.23/(hypot(ax,ay)||1))
          p.dx=p.vx+ax*f
          p.dy=p.vy+ay*f
        }
        for(const p of birds) {
          const speed=hypot(p.dx,p.dy)||1
          const scale=Math.max(1.35,Math.min(3.2,speed))/speed
          p.vx=p.dx*scale
          p.vy=p.dy*scale
          p.x+=p.vx
          p.y+=p.vy
          ctx.save()
          ctx.translate(p.x,p.y)
          ctx.rotate(Math.atan2(p.vy,p.vx))
          ctx.scale(p.size,p.size)
          const wing=.95+.55*sin(t*10+p.phase)
          ctx.fillStyle='#132831'
          ctx.beginPath()
          ctx.moveTo(1,0)
          ctx.lineTo(-.85,wing)
          ctx.lineTo(-.24,.13)
          ctx.lineTo(-1.08,0)
          ctx.lineTo(-.24,-.13)
          ctx.lineTo(-.85,-wing)
          ctx.closePath()
          ctx.fill()
          ctx.restore()
        }
        if(gust&&(gust.life-=.035)<=0) gust=null
      }
    }
  }

  function trace(){
    const ratios=[[3,2],[5,4],[2,1],[7,5],[1,1]]
    let current=0
    const glow=layer()
    const shade=paper.createRadialGradient(360,240,25,360,240,395)
    shade.addColorStop(0,'#16473f')
    shade.addColorStop(1,'#051817')
    paper.fillStyle=shade
    paper.fillRect(0,0,W,H)
    paper.strokeStyle='#79bba948'
    paper.beginPath()
    for(let x=40;x<=680;x+=40){paper.moveTo(x,40);paper.lineTo(x,440)}
    for(let y=40;y<=440;y+=40){paper.moveTo(40,y);paper.lineTo(680,y)}
    paper.stroke()
    paper.fillStyle='#b4d7b086'
    for(let i=-40;i<=40;i++) paper.fillRect(360+8*i,237,1,7)
    for(let i=-25;i<=25;i++) paper.fillRect(357,240+8*i,7,1)
    for(const x of [20,700]) for(const y of [20,460]) {
      disc(paper,x,y,6,'#84704c')
      paper.fillStyle='#10201b'
      paper.fillRect(x-4,y,8,1.5)
    }
    return {
      tap(){current=(current+1)%ratios.length},
      draw(t){
        const [a,b]=ratios[current]
        glow.globalCompositeOperation='destination-out'
        glow.fillStyle='#0002'
        glow.fillRect(0,0,W,H)
        glow.globalCompositeOperation='source-over'
        glow.beginPath()
        for(let i=0;i<=1000;i++){
          const u=i*tau/1000
          glow.lineTo(360+269*sin(a*u+t*.51),240+173*sin(b*u))
        }
        for(const [width,color] of [[9,'#60ebb20d'],[3,'#68f4b75e'],[1.2,'#deffd9']]){
          glow.lineWidth=width
          glow.strokeStyle=color
          glow.stroke()
        }
        ctx.drawImage(paper.canvas,0,0)
        ctx.drawImage(glow.canvas,0,0)
        ctx.fillStyle='#d6d994'
        ctx.font='15px monospace'
        ctx.fillText('X / Y   '+a+' : '+b,45,465)
      }
    }
  }

  const study=({b11g1l0:tide,b11g1l1:life,b11g2l0:crossing,b11g6l0:trace})[id]()
  const press=e=>{
    const rect=canvas.getBoundingClientRect()
    study.tap((e.clientX-rect.left)*W/rect.width,(e.clientY-rect.top)*H/rect.height)
  }
  let last=performance.now(),t=0,frame
  function tick(now) {
    if(now-last>=32) {
      t+=Math.min(.1,(now-last)/1000)
      last=now
      study.draw(t)
    }
    frame=requestAnimationFrame(tick)
  }
  study.draw(0)
  canvas.addEventListener('pointerdown',press)
  frame=requestAnimationFrame(tick)
  return ()=>{
    cancelAnimationFrame(frame)
    canvas.removeEventListener('pointerdown',press)
  }
}
