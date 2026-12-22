// 3D S-curve for the hero. Each slab adds one EPC phase; the back slab is the whole project.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, BufferAttribute, MeshStandardMaterial,
  MeshBasicMaterial, LineBasicMaterial, Line, LineSegments, PlaneGeometry, ShadowMaterial, HemisphereLight, DirectionalLight,
  Material, PCFShadowMap, SRGBColorSpace, DoubleSide, Raycaster, Vector2, Vector3,
} from 'three'
import { END, PHASES, clamp, plan, site } from './curveModel'

export type CurveView = {
  setMonth: (month: number) => void
  select: (phase: number) => void
  setStill: (still: boolean) => void
  dispose: () => void
}
type Fn = (t: number) => number
type Solid = Mesh & { shape: (lo: Fn, hi: Fn, t0: number, t1: number, z0: number, z1: number) => void }

const N = 110, W = 13, H = 5.4, DEPTH = 0.92, GAP = 0.2
const X = (t: number) => (t / END - 0.5) * W

// A solid between two curves, with its own vertices per face so edges stay crisp.
function solid(material: MeshStandardMaterial): Solid {
  const g = new BufferGeometry(), faces = 4, per = (N + 1) * 2
  g.setAttribute('position', new BufferAttribute(new Float32Array((faces * per + 8) * 3), 3))
  const idx: number[] = []
  for (let f = 0; f < faces; f++) for (let i = 0; i < N; i++) { const a = f * per + i * 2; if (f % 3) idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); else idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
  for (let e = 0; e < 2; e++) { const a = faces * per + e * 4; if (e) idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); else idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
  g.setIndex(idx)
  const m = new Mesh(g, material) as unknown as Solid; m.castShadow = m.receiveShadow = true; m.frustumCulled = false
  m.shape = (lo, hi, t0, t1, z0, z1) => {
    m.visible = t1 - t0 > 0.02
    if (!m.visible) return
    const p = g.attributes.position as BufferAttribute; let v = 0; const put = (x: number, y: number, z: number) => p.setXYZ(v++, x, y, z)
    const each = (fn: (x: number, l: number, h: number) => void) => { for (let i = 0; i <= N; i++) { const t = t0 + ((t1 - t0) * i) / N; fn(X(t), lo(t) * H, hi(t) * H) } }
    each((x, l, h) => { put(x, h, z0); put(x, h, z1) })
    each((x, l, h) => { put(x, l, z1); put(x, h, z1) })
    each((x, l, h) => { put(x, h, z0); put(x, l, z0) })
    each((x, l) => { put(x, l, z1); put(x, l, z0) })
    for (const t of [t0, t1]) { const x = X(t), l = lo(t) * H, h = hi(t) * H; put(x, l, z0); put(x, l, z1); put(x, h, z0); put(x, h, z1) }
    p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere()
  }
  return m
}

// Draws on demand only: nothing runs while the model is at rest.
export function create(
  canvas: HTMLCanvasElement,
  { month = 14, selected = -1, onPick = () => {}, still = false }: { month?: number; selected?: number; onPick?: (phase: number) => void; still?: boolean } = {}
): CurveView {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap
  const scene = new Scene(), camera = new PerspectiveCamera(24, 2, 0.1, 100), root = new Group(); scene.add(root)
  scene.add(new HemisphereLight(0xffffff, 0xd8d8d8, 2.1))
  const sun = new DirectionalLight(0xffffff, 2.15); sun.position.set(-7, 11, 8); sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 34 }); scene.add(sun)
  const floor = new Mesh(new PlaneGeometry(60, 40), new ShadowMaterial({ opacity: 0.16 }))
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; root.add(floor)

  const total = PHASES.length * DEPTH + (PHASES.length - 1) * GAP
  const slabs = PHASES.map((p, k) => {
    const z1 = total / 2 - k * (DEPTH + GAP), z0 = z1 - DEPTH, o = { roughness: 0.62 }
    const mats = [new MeshStandardMaterial({ ...o, color: 0x0b0b0b, roughness: 0.42 }), new MeshStandardMaterial({ ...o, color: 0xd2d2d2 }), new MeshStandardMaterial({ ...o, color: 0xffc700 })]
    const parts = mats.map((m) => { const s = solid(m); s.userData.k = k; root.add(s); return s })
    return { k, z0, z1, parts, mats, start: p.start }
  })
  // month grid on the floor
  const pts: number[] = []
  for (let t = 0; t <= 24; t += 4) pts.push(X(t), 0.004, total / 2 + 0.5, X(t), 0.004, -total / 2 - 0.3)
  const grid = new BufferGeometry(); grid.setAttribute('position', new BufferAttribute(new Float32Array(pts), 3))
  root.add(new LineSegments(grid, new LineBasicMaterial({ color: 0xbdbdbd })))
  // data date frame
  const fz = total / 2 + 0.5, bz = -total / 2 - 0.3, fh = H + 0.45
  const frameGeo = new BufferGeometry().setFromPoints([[0, 0, fz], [0, fh, fz], [0, fh, bz], [0, 0, bz], [0, 0, fz]].map((a) => new Vector3(a[0], a[1], a[2])))
  const frame = new Group(); frame.add(new Line(frameGeo, new LineBasicMaterial({ color: 0x000000 })))
  const pane = new Mesh(new PlaneGeometry(fz - bz, fh), new MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.05, side: DoubleSide, depthWrite: false }))
  pane.rotation.y = Math.PI / 2; pane.position.set(0, fh / 2, (fz + bz) / 2); frame.add(pane); root.add(frame)

  let d = still ? month : 1, target = month, sel = selected, yaw = 0, yawT = 0, tilt = 0, tiltT = 0, lift = slabs.map(() => 0), raf = 0, dead = false, shaped = -1
  const shape = () => {
    for (const s of slabs) {
      const zero = () => 0, now = (t: number) => site(s.k, t, d), pl = (t: number) => plan(s.k, t) - 0.0025 // sits just under the slab where there is no gap
      s.parts[0].shape(zero, now, 0, d, s.z0, s.z1)
      s.parts[1].shape(zero, now, d, END, s.z0, s.z1)
      s.parts[2].shape(now, pl, 2, 27.6, s.z0, s.z1)
    }
    frame.position.x = X(d); frame.scale.y = (plan(4, d) * H + 0.7) / fh; shaped = d
  }
  const paint = () => slabs.forEach((s) => {
    const dim = sel >= 0 && s.k !== sel
    s.mats[0].color.setHex(dim ? 0x8d8d8d : 0x0b0b0b); s.mats[1].color.setHex(dim ? 0xe4e4e4 : 0xd2d2d2); s.mats[2].color.setHex(dim ? 0xf4e3a6 : 0xffc700)
  })
  const size = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, a = w / h
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false)
    camera.aspect = a; camera.updateProjectionMatrix(); kick()
  }
  const place = () => {
    const a = camera.aspect, dist = 21 * Math.max(1, 1.95 / a) * (1 + Math.abs(yaw) * 0.2 + Math.max(0, tilt) * 0.4), y = -0.34 + yaw, e = 0.36 + tilt
    camera.position.set(Math.sin(y) * Math.cos(e) * dist, Math.sin(e) * dist + 2, Math.cos(y) * Math.cos(e) * dist)
    camera.lookAt(0, 2.15, 0)
  }
  const tick = () => {
    raf = 0; if (dead) return
    const go = (v: number, t: number, r: number) => (still || Math.abs(t - v) < 0.002 ? t : v + (t - v) * r)
    d = go(d, target, 0.09); yaw = go(yaw, yawT, 0.1); tilt = go(tilt, tiltT, 0.1)
    let moving = d !== target || yaw !== yawT || tilt !== tiltT
    slabs.forEach((s, i) => { const t = i === sel ? 0.55 : 0; lift[i] = go(lift[i], t, 0.16); if (lift[i] !== t) moving = true; s.parts.forEach((p) => { p.position.y = lift[i] }) })
    if (d !== shaped) shape()
    place(); renderer.render(scene, camera)
    if (moving) kick()
  }
  const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(tick) }

  // drag to turn, click a slab to select it
  let down: { x: number; y: number; yaw: number; tilt: number; moved: boolean } | null = null
  const ray = new Raycaster()
  const hit = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera(new Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera)
    const h = ray.intersectObjects(slabs.flatMap((s) => s.parts.filter((p) => p.visible)))[0]
    return h ? h.object.userData.k : -1
  }
  const on: Record<string, (e: PointerEvent) => void> = {
    pointerdown: (e) => { down = { x: e.clientX, y: e.clientY, yaw: yawT, tilt: tiltT, moved: false }; try { canvas.setPointerCapture(e.pointerId) } catch {} },
    pointermove: (e) => {
      if (!down) { if (e.pointerType === 'mouse') canvas.style.cursor = hit(e) >= 0 ? 'pointer' : 'grab'; return }
      const dx = e.clientX - down.x, dy = e.clientY - down.y
      if (Math.abs(dx) + Math.abs(dy) > 5) down.moved = true
      if (down.moved) { canvas.style.cursor = 'grabbing'; yawT = clamp(down.yaw - dx * 0.004, -0.5, 0.95); if (e.pointerType === 'mouse') tiltT = clamp(down.tilt + dy * 0.003, -0.22, 0.45); kick() }
    },
    pointerup: (e) => { if (down && !down.moved) { const k = hit(e); onPick(k === sel ? -1 : k) } down = null; canvas.style.cursor = 'grab' },
    pointercancel: () => { down = null },
  }
  canvas.style.touchAction = 'pan-y'; canvas.style.cursor = 'grab'
  for (const k in on) canvas.addEventListener(k, on[k] as EventListener)
  const ro = new ResizeObserver(size); ro.observe(canvas)
  paint(); size()
  return {
    setMonth: (m) => { target = m; kick() },
    select: (i) => { sel = i; paint(); kick() },
    setStill: (v) => { still = v; kick() },
    dispose: () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); for (const k in on) canvas.removeEventListener(k, on[k] as EventListener); scene.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); (m.material as Material | undefined)?.dispose() }); renderer.dispose() },
  }
}
