/* The Dock motion of the Mac: a panel pours out of the button that opens it and is sucked back into it.
   The panel is cut into thin strips. Each strip is bent to follow a funnel whose narrow end is the button, then the strips slide into it.
   GENIE(box) gives back move(open, target); it can turn round halfway. The real panel shows only when the motion is over. */
const GENIE = (box) => {
  const OPEN = 500, CLOSE = 440, CUT = 16, R = 30, NS = 'http://www.w3.org/2000/svg'
  let p = 1, goal = 1, art, geo, last, hole
  const clamp = (v) => Math.min(1, Math.max(0, v)), soft = (v) => v * v * (3 - 2 * v), mix = (a, b, t) => a + (b - a) * t
  const clear = () => { art?.remove(); art = null; box.classList.remove('pour') }
  const build = () => {
    const b = box.getBoundingClientRect(), W = b.width, H = b.height, E = []; for (let y = 0; y < H - 4; y += CUT) E.push(y); E.push(H)
    art = document.createElement('div'); art.className = 'genie'; art.inert = true; art.ariaHidden = 'true'
    const svg = document.createElementNS(NS, 'svg'); svg.innerHTML = '<path/><path/>'; art.append(svg)
    const kids = [...box.children].map((el) => { const r = el.getBoundingClientRect(); return { el, x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height } })
    const strips = E.slice(0, -1).map((y, i) => { const h = E[i + 1] - y, s = document.createElement('span'), skin = document.createElement('div')
      s.style.cssText = `width:${W}px;height:${h + 1}px`; skin.className = 'tallybox open'; skin.style.cssText = `width:${W}px;height:${H}px;top:${-y}px`
      // a strip carries only the lines that cross it, so the whole motion stays light
      for (const k of kids) if (k.y < y + h + 2 && k.y + k.h > y - 2) { const c = k.el.cloneNode(true); c.style.cssText += `;position:absolute;margin:0;left:${k.x}px;top:${k.y}px;width:${k.w + .5}px;height:${k.h}px`; skin.append(c) }
      s.append(skin); art.append(s); return s })
    box.parentNode.append(art); const o = art.getBoundingClientRect(), t = hole.getBoundingClientRect(), T = t.bottom - 3
    art.style.translate = `${b.left - o.left}px ${T - o.top}px`
    const neck = t.width * .62, mid = t.left + t.width / 2 - b.left
    geo = { W, H, E, strips, paths: [...svg.children], top: b.top - T, far: b.bottom - T, l: mid - neck / 2, r: mid + neck / 2 }
  }
  const draw = () => {
    const { W, H, E, strips, paths, top, far, l, r } = geo, bend = soft(clamp(p / .5)), slide = clamp((p - .16) / .84) ** 1.7 * far
    const side = (Y) => { const n = bend * (1 - soft(clamp(Y / far))); return [mix(0, l, n), mix(W, r, n)] }
    const row = (y) => { const Y = top + y - slide, [a, b] = side(Y); return { Y, a, s: (b - a) / W } }
    const L = [], RR = []
    for (let i = 0; i < E.length; i++) { const y = E[i], h = E[i + 1] - y, q = row(y), e = Math.max(0, Math.min(y, H - y)), cut = e < R ? (R - Math.sqrt(R * R - (R - e) ** 2)) * q.s : 0
      if (q.Y > -CUT) { L.push(`${(q.a + cut).toFixed(1)} ${q.Y.toFixed(1)}`); RR.unshift(`${(q.a + q.s * W - cut).toFixed(1)} ${q.Y.toFixed(1)}`) }
      if (!strips[i]) break
      const z = row(y + h), el = strips[i]; el.style.opacity = z.Y > 0 ? 1 : 0; if (z.Y <= 0) continue
      // the four corners of the strip go exactly where the funnel wants them, so neighbours always meet
      const k = (q.s / z.s - 1) / h, w = 1 + k * h
      el.style.transform = `matrix3d(${q.s},0,0,0,${(z.a * w - q.a) / h},${(z.Y * w - q.Y) / h},0,${k},0,0,1,0,${q.a},${q.Y},0,1)` }
    const d = L.length > 1 ? `M${L.join('L')}L${RR.join('L')}Z` : ''; for (const x of paths) x.setAttribute('d', d)
  }
  const step = (now) => { if (!art) return
    const dt = Math.min(34, now - last); last = now; p = clamp(p + (goal ? dt / CLOSE : -dt / OPEN)); draw()
    if (p !== goal) return requestAnimationFrame(step)
    clear(); if (!goal) box.animate([{ boxShadow: '0 0 0 1px rgb(var(--shade)/.08),0 0 0 0 rgb(var(--shade)/0)' }, {}], { duration: 220, easing: 'ease-out' })
    else gulp() }
  const gulp = () => hole.animate([{ scale: '1' }, { scale: '1.07 .95' }, { scale: '.98 1.03' }, { scale: '1' }], { duration: 300, easing: 'ease-out' })
  return (open, target) => { if (target) hole = target; const was = goal; goal = open ? 0 : 1
    if (!hole || matchMedia('(prefers-reduced-motion:reduce)').matches || !box.offsetParent) { clear(); p = goal; return }
    if (was === goal) return
    if (open) box.classList.add('pour'); else box.classList.remove('pour')
    if (!art) { build(); draw(); last = performance.now(); if (open) gulp(); requestAnimationFrame(step) } }
}
