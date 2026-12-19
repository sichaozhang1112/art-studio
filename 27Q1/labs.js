function mountLab(courseCode, week, container) {
  const lab = {
    'DRW101/4': ['灯光方位', -145, 145, -55, '只看黑白灰三组', '转动灯光，先猜明暗交界会移到哪里，再比较球上的暗面和桌上的投影。', sphere],
    'DRW101/5': ['眼睛高度', 5, 95, 90, '显示透视辅助线', '红点是进深方向的消失点。慢慢坐低，观察顶面何时消失、底面何时出现。', box],
    'FDN101/1': ['两侧间距', 0, 100, 42, '互换黑白', '先看中间的花瓶，再认出两侧相对的人脸。让两张脸靠近，哪一形更难看见？', vase],
    'FDN101/4': ['背景反差', -100, 100, 85, '连起两块灰', '两个小方块始终同色。将反差调到零，再继续向另一侧拖动，留意明暗感何时互换。', contrast]
  }[courseCode + '/' + week]
  if (!lab) return

  const [name, min, max, initial, option, prompt, paint] = lab
  container.innerHTML = `
    <strong>纸上实验 · ${name}</strong>
    <p style="margin:.5em 0 1em">${prompt}</p>
    <div style="background:#f8f7f2"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:.5em;flex-wrap:wrap;font-size:.9em;margin-top:1em">
      <label><input type="checkbox" style="accent-color:#c74322"> ${option}</label>
      <output style="font-variant-numeric:tabular-nums"></output>
    </div>
    <input aria-label="${name}" type="range" min="${min}" max="${max}" value="${initial}" style="display:block;width:100%;margin:12px 0 0;accent-color:#c74322">`
  const scene = container.querySelector('div')
  const range = container.querySelector('[type=range]')
  const check = container.querySelector('[type=checkbox]')
  const output = container.querySelector('output')
  check.checked = paint === box
  function render() {
    output.textContent = paint(range.valueAsNumber, check.checked)
  }
  range.oninput = check.onchange = render
  render()

  function svg(content) {
    scene.innerHTML = `<svg role="img" aria-label="${prompt}" viewBox="0 0 600 240" style="display:block;width:100%">${content}</svg>`
  }

  function vase(gap, reverse) {
    const [left, right] = reverse ? ['#f8f7f2', '#222'] : ['#222', '#f8f7f2']
    const face = 'M-300 0H-69V17C-29 28 -12 46 -16 69Q-22 79 -16 87L0 108Q2 114 -12 115Q-20 117 -10 126Q-8 130 -19 133Q-7 138 -14 142Q-21 145 -16 155Q-12 169 -39 171Q-71 173 -58 197Q-50 211 -27 219V226H-300Z'
    svg(`<rect width="600" height="240" fill="${right}"/>
      ${[-1, 1].map(sign => `<path fill="${left}" d="${face}" transform="translate(${300 - sign * (8 + gap)} 7) scale(${sign} 1)"/>`).join('')}`)
    return `鼻尖间距约占画宽 ${Math.round((8 + gap) / 3)}%`
  }

  function contrast(value, connect) {
    const offset = Math.round(1.27 * value)
    svg(`${[128 - offset, 128 + offset].map((gray, i) =>
      `<rect x="${i * 300}" width="300" height="240" fill="rgb(${gray},${gray},${gray})"/>`).join('')}
      <g fill="#808080"><rect x="115" y="85" width="70" height="70"/>
      <rect x="415" y="85" width="70" height="70"/>
      ${connect ? '<rect x="150" y="108" width="300" height="24"/>' : ''}</g>`)
    return `两底灰度 ${128 - offset} / ${128 + offset}　中心均为 128`
  }

  function box(height, guides) {
    const y = 240 - 2.4 * height
    const top = y < 70
    const a = top ? 70 : 170
    const back = h => (h + y) / 2
    svg(`<g stroke="#222" stroke-width="1.5" stroke-linejoin="round">
      <path fill="#bab8b0" d="M282 70L391 ${back(70)}V${back(170)}L282 170Z"/>
      ${top || y > 170 ? `<path fill="${top ? '#fff' : '#77756f'}" d="M112 ${a}H282L391 ${back(a)}H306Z"/>` : ''}
      <rect x="112" y="70" width="170" height="100" fill="#e4e1da"/></g>
      <path d="M0 ${y}H600" stroke="#c74322"/>
      ${guides ? `<path stroke="#c74322" stroke-dasharray="5 5" fill="none" d="M112 70L500 ${y}L282 70M112 170L500 ${y}L282 170"/>` : ''}
      <circle cx="500" cy="${y}" r="5" fill="#c74322"/>`)
    return `视平线高度 ${height}% · ${top ? '看见顶面' : y > 170 ? '看见底面' : '只能看见正面和侧面'}`
  }

  function sphere(angle, simplify) {
    if (!scene.firstChild) scene.innerHTML = `<canvas width="900" height="360" role="img" aria-label="${prompt}" style="display:block;width:100%"></canvas>`
    const ctx = scene.firstChild.getContext('2d')
    const frame = ctx.createImageData(900, 360)
    const azimuth = angle * Math.PI / 180
    const lx = .8 * Math.sin(azimuth), lz = .8 * Math.cos(azimuth)
    const sin = .36, cos = Math.sqrt(1 - sin * sin)
    for (let row = 0; row < 360; row++) {
      const v = (154 - row) / 122
      for (let col = 0; col < 900; col++) {
        const x = (col - 450) / 122
        const depth2 = 1 - x * x - v * v
        let gray
        if (depth2 >= 0) {
          // Rotate the visible normal into world space before lighting it.
          const z = Math.sqrt(depth2)
          const up = cos * v + sin * z
          const light = x * lx + up * .6 + (cos * z - sin * v) * lz
          gray = 49 + 183 * Math.sqrt(Math.max(0, light)) + 31 * Math.max(0, -up)
        } else {
          // Trace a ray from the ground plane towards the light.
          const z = (-cos - v) / sin
          const t = Math.max(0, .6 - x * lx - z * lz)
          const distance2 = x * x + z * z
          const shadow = Math.min(1, Math.max(0, .5 + (t * t - distance2) / (.12 + .14 * t)))
          gray = 246 - 128 * shadow - 78 * Math.exp(-4 * distance2)
        }
        if (simplify) gray = gray < 98 ? 42 : gray < 187 ? 144 : 246
        const i = (row * 900 + col) * 4
        frame.data[i] = gray + 2
        frame.data[i + 1] = gray + 1
        frame.data[i + 2] = gray - 4
        frame.data[i + 3] = 255
      }
    }
    ctx.putImageData(frame, 0, 0)
    return `光从${angle < 0 ? '左' : angle > 0 ? '右' : ''}${Math.abs(angle) > 90 ? '后' : Math.abs(angle) < 90 ? '前' : ''}方照来 · ${Math.abs(angle)}°`
  }
}
