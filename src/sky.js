// 星夜航线 · Three.js 星图
// 背景 = 梵高《星月夜》公有领域原作；每个项目 = 一张真实天文照片（NASA/ESA/Wikimedia），
// 放在 3D 空间里倾斜、悬浮、随相机环绕产生视差。
import {
  AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MirroredRepeatWrapping, NearestFilter, PerspectiveCamera, PlaneGeometry, Points, PointsMaterial, RepeatWrapping, SRGBColorSpace, Scene, SphereGeometry, Sprite, SpriteMaterial, TextureLoader, Vector3, WebGLRenderer
} from 'three';

export const VORTICES = [
  {
    // 01 雨前演练 — 涡状星系 M51（漩涡 / 暴雨 / 时间倒流）
    id: 'rain', img: 'img/art-rain.png', x: 0.40, y: 0.375,
    size: 1.9, R: 0.95, tilt: 0.42, z: -1.2, spin: 0.05, dir: -1, glow: '#ffc65c'
  },
  {
    // 02 临界单元 — 神秘山星云（船底座星云，哈勃）
    id: 'critical', img: 'img/art-critical.png', x: 0.67, y: 0.55,
    size: 2.4, R: 1.18, tilt: 0.38, z: 1.0, spin: 0.04, dir: 1, glow: '#ffb86b'
  },
  {
    // 03 客服工作台 — 玫瑰星云（染成玫瑰粉：美妆 / 共情）
    id: 'workbench', img: 'img/art-workbench.png', x: 0.83, y: 0.28,
    size: 1.9, R: 0.92, tilt: 0.36, z: 0.2, spin: 0.04, dir: -1, glow: '#ff8fa3'
  },
  {
    // 04 Kaggle Game Agent — 螺旋星云「上帝之眼」（屏幕视觉 / 观察）
    id: 'kaggle', img: 'img/art-kaggle.png', x: 0.52, y: 0.155,
    size: 1.8, R: 0.86, tilt: 0.42, z: -2.0, spin: 0.05, dir: 1, glow: '#bfe0ff'
  },
  {
    // 05 边缘问答 — 蟹状星云（脉冲星风 / 信号扩散）
    id: 'edge', img: 'img/art-edge.png', x: 0.175, y: 0.76,
    size: 1.9, R: 0.92, tilt: 0.38, z: 1.6, spin: 0.04, dir: -1, glow: '#ff9a4d'
  },
  {
    // 06 春晖救援 — 太阳（SDO AIA 全圆面，带日珥：春晖与守护）
    id: 'rescue', img: 'img/art-rescue.png', x: 0.265, y: 0.565,
    size: 1.9, R: 0.92, tilt: 0.4, z: 0.7, spin: 0.03, dir: 1, glow: '#ff8a3c'
  },
  {
    // 07 金融 RAG — 草帽星系（Spitzer：账本般的环）
    id: 'finance', img: 'img/art-finance.png', x: 0.90, y: 0.635,
    size: 2.0, R: 0.95, tilt: 0.36, z: -0.9, spin: 0.04, dir: -1, glow: '#7fe0d0'
  }
];

function makeGlowSprite() {
  const s = 128;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,.55)');
  g.addColorStop(0.35, 'rgba(255,255,255,.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function makeDotSprite() {
  const s = 32;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,.7)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new CanvasTexture(c);
}

export function createSky(container, opts) {
  opts = opts || {};
  const onFrame = opts.onFrame || function () {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 820;

  const renderer = new WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x050810, 0);
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  scene.background = new Color('#050810');
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  const loader = new TextureLoader();
  const glowSprite = makeGlowSprite();
  const dotSprite = makeDotSprite();

  // ---------- 背景：3D 天球（相机在球内环绕，背景永不脱开）----------
  const TEX_ASPECT = 520 / 144; // 无缝横向平铺贴图（原图 + 镜像）
  function updateDomeTiling() {
    const tex = domeTex.tex;
    if (!tex) return;
    const vfov = camera.fov * Math.PI / 180;
    const tilesV = Math.PI / vfov;
    const tilesU = (Math.PI * 2) / (TEX_ASPECT * vfov);
    tex.repeat.set(tilesU, tilesV);
    tex.offset.set(0.25, 0.5 - 0.5 * tilesV);   // 横向错开半块，让画面中心落在原图中央，避开镜像接缝
    tex.needsUpdate = true;
  }
  const domeTex = { tex: null };
  const skyDome = new Mesh(
    new SphereGeometry(42, 64, 40),
    new MeshBasicMaterial({ color: 0x0a1424, side: BackSide, depthWrite: false })
  );
  skyDome.rotation.y = Math.PI;   // 让贴图正面朝向初始相机
  skyDome.renderOrder = -10;
  scene.add(skyDome);
  loader.load('img/px-starry-sky-seamless.jpg', function (tex) {
    tex.colorSpace = SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.magFilter = NearestFilter;
    tex.minFilter = NearestFilter;
    tex.wrapS = RepeatWrapping;          // 横向无缝平铺
    tex.wrapT = MirroredRepeatWrapping;  // 纵向镜像，避免极点拉丝
    domeTex.tex = tex;
    skyDome.material.map = tex;
    skyDome.material.color.set(0xffffff);
    skyDome.material.needsUpdate = true;
    updateDomeTiling();
  });

  // ---------- 微弱星尘 ----------
  const dustCount = isMobile ? 60 : 110;
  const dGeo = new BufferGeometry();
  const dPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dPos[i * 3] = (Math.random() - 0.5) * 30;
    dPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
    dPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 3;
  }
  dGeo.setAttribute('position', new BufferAttribute(dPos, 3));
  const dust = new Points(dGeo, new PointsMaterial({
    size: 0.07, map: dotSprite, color: 0xfff3d0, transparent: true,
    opacity: 0.5, depthWrite: false, blending: AdditiveBlending, sizeAttenuation: true
  }));
  scene.add(dust);

  // ---------- 五个星体（真实照片）----------
  let W = 0, H = 0, vh = 0, vw = 0;
  const items = [];
  const pointer = { x: 0, y: 0, nx: 0, ny: 0 };
  let hoverId = null;
  let activeId = null;
  const orbit = { yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0, velYaw: 0, velPitch: 0 };
  const cam = { dist: 12, targetDist: 12 };

  VORTICES.forEach(function (def) {
    const group = new Group();
    const disc = new Group();
    group.add(disc);

    // 光晕
    const glowMat = new SpriteMaterial({
      map: glowSprite, color: new Color(def.glow), transparent: true,
      opacity: 0.34, depthWrite: false, blending: AdditiveBlending
    });
    const glow = new Sprite(glowMat);
    glow.scale.setScalar(def.size * 1.55);
    glow.renderOrder = 0;
    disc.add(glow);

    // 照片平面
    const pMat = new MeshBasicMaterial({
      transparent: true, depthWrite: false, side: DoubleSide,
      opacity: 0, toneMapped: false
    });
    const plane = new Mesh(new PlaneGeometry(1, 1), pMat);
    plane.scale.set(def.size, def.size * 0.7, 1);
    plane.renderOrder = 4;
    disc.add(plane);

    loader.load(def.img, function (tex) {
      tex.colorSpace = SRGBColorSpace;
      tex.generateMipmaps = false;
      tex.magFilter = NearestFilter;
      tex.minFilter = NearestFilter;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const asp = tex.image.width / tex.image.height;
      plane.scale.set(def.size, def.size / asp, 1);
      pMat.map = tex;
      pMat.opacity = 1;
      pMat.needsUpdate = true;
    });

    group.rotation.x = def.tilt;
    group.rotation.y = (def.x - 0.5) * 0.3;
    scene.add(group);
    items.push({
      def: def, group: group, disc: disc, glowMat: glowMat,
      scale: 1, targetScale: 1, tiltCur: def.tilt, tiltTarget: def.tilt,
      screen: { x: 0, y: 0, r: 0 }
    });
  });

  // ---------- 星座连线：五个星体首尾相连 ----------
  const LINE_EDGES = [['rain', 'critical'], ['critical', 'workbench'], ['workbench', 'kaggle'], ['kaggle', 'edge'], ['edge', 'rain']];
  const linePos = new Float32Array(LINE_EDGES.length * 6);
  const lineCol = new Float32Array(LINE_EDGES.length * 6);
  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute('position', new BufferAttribute(linePos, 3));
  lineGeo.setAttribute('color', new BufferAttribute(lineCol, 3));
  const lineMesh = new LineSegments(lineGeo, new LineBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false, blending: AdditiveBlending
  }));
  lineMesh.renderOrder = 3;
  scene.add(lineMesh);
  const byId = {};
  items.forEach(function (it) { byId[it.def.id] = it; });

  // ---------- 尺寸 ----------
  function resize() {
    W = container.clientWidth || window.innerWidth;
    H = container.clientHeight || window.innerHeight;
    renderer.setSize(W, H, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    vh = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    vw = vh * (W / H);

    updateDomeTiling();

    if (W < 820) {
      items.forEach(function (it) {
        const x = (it.def.x - 0.5) * vw * 0.92;
        const y = (0.5 - it.def.y) * vh * 0.78 + 0.95;
        it.group.position.set(x, y, it.def.z * 0.5);
        it.group.scale.setScalar(0.66);
      });
    } else {
      items.forEach(function (it) {
        it.group.position.set((it.def.x - 0.5) * vw, (0.5 - it.def.y) * vh, it.def.z);
      });
    }
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------- 投影与点击判定 ----------
  const tmp = new Vector3();
  const tmp2 = new Vector3();
  const camRight = new Vector3();
  function updateScreen() {
    camRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    items.forEach(function (it) {
      tmp.copy(it.group.position).project(camera);
      it.screen.x = (tmp.x * 0.5 + 0.5) * W;
      it.screen.y = (-tmp.y * 0.5 + 0.5) * H;
      tmp2.copy(it.group.position).addScaledVector(camRight, it.def.R * it.group.scale.x).project(camera);
      const ex = (tmp2.x * 0.5 + 0.5) * W, ey = (-tmp2.y * 0.5 + 0.5) * H;
      it.screen.r = Math.hypot(ex - it.screen.x, ey - it.screen.y);
    });
  }

  function hitTest(cx, cy) {
    let best = null, bestD = Infinity;
    items.forEach(function (it) {
      const d = Math.hypot(cx - it.screen.x, cy - it.screen.y);
      const rr = Math.max(it.screen.r * 1.25, 46);
      if (d < rr && d < bestD) { bestD = d; best = it; }
    });
    return best ? best.def.id : null;
  }

  function setPointer(cx, cy) {
    pointer.x = cx; pointer.y = cy;
    pointer.nx = (cx / W) * 2 - 1;
    pointer.ny = (cy / H) * 2 - 1;
  }
  function setHover(id) { hoverId = id; }
  function setActive(id) { activeId = id; }

  // ---------- 渲染循环 ----------
  let last = performance.now();
  let raf = 0;
  let running = true;

  function tick(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    // 拖拽惯性：松手后继续滑一段
    orbit.targetYaw = Math.max(-0.62, Math.min(0.62, orbit.targetYaw + orbit.velYaw));
    orbit.targetPitch = Math.max(-0.32, Math.min(0.32, orbit.targetPitch + orbit.velPitch));
    const damp = Math.exp(-dt * 4.5);
    orbit.velYaw *= damp; orbit.velPitch *= damp;
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * Math.min(1, dt * 6);
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * Math.min(1, dt * 6);
    cam.dist += (cam.targetDist - cam.dist) * Math.min(1, dt * 5);

    items.forEach(function (it) {
      const on = it.def.id === hoverId || it.def.id === activeId;
      // 鼠标靠近时自转加速
      let boost = 1;
      if (pointer.x > 0) {
        const d = Math.hypot(pointer.x - it.screen.x, pointer.y - it.screen.y);
        const rr = Math.max(it.screen.r * 2.0, 120);
        if (d < rr) boost = 1 + (1 - d / rr) * 2.4;
      }
      if (!reduceMotion) {
        it.disc.rotation.z += it.def.spin * dt * it.def.dir * boost;
      }
      const baseScale = W < 820 ? 0.66 : 1;
      let ts = baseScale * (on ? 1.07 : 1);
      if (it.def.id === activeId && !reduceMotion) ts *= 1 + 0.045 * Math.sin(now * 0.0045);
      it.targetScale = ts;
      it.scale += (it.targetScale - it.scale) * Math.min(1, dt * 6);
      it.group.scale.setScalar(it.scale);
      // 悬停时星体朝相机抬起
      it.tiltTarget = on ? it.def.tilt * 0.55 : it.def.tilt;
      it.tiltCur += (it.tiltTarget - it.tiltCur) * Math.min(1, dt * 5);
      it.group.rotation.x = it.tiltCur;
      it.glowMat.opacity += ((on ? 0.55 : 0.34) - it.glowMat.opacity) * Math.min(1, dt * 5);
    });

    // 星座连线：悬停/选中星体时，与它相连的线亮起
    for (let e = 0; e < LINE_EDGES.length; e++) {
      const a = byId[LINE_EDGES[e][0]], b = byId[LINE_EDGES[e][1]];
      const k = e * 6;
      linePos[k] = a.group.position.x; linePos[k + 1] = a.group.position.y; linePos[k + 2] = a.group.position.z * 0.6;
      linePos[k + 3] = b.group.position.x; linePos[k + 4] = b.group.position.y; linePos[k + 5] = b.group.position.z * 0.6;
      const hot = (a.def.id === hoverId || a.def.id === activeId || b.def.id === hoverId || b.def.id === activeId);
      const cr = hot ? 1.0 : 0.42, cg = hot ? 0.78 : 0.62, cb = hot ? 0.38 : 0.9;
      for (let j = 0; j < 2; j++) {
        lineCol[k + j * 3] = cr; lineCol[k + j * 3 + 1] = cg; lineCol[k + j * 3 + 2] = cb;
      }
    }
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.attributes.color.needsUpdate = true;
    lineMesh.material.opacity = 0.42 + (hoverId || activeId ? 0.2 : 0);

    if (!reduceMotion) {
      const t = now * 0.00008;
      const yaw = orbit.yaw + pointer.nx * 0.06 + Math.sin(t) * 0.012;
      const pitch = orbit.pitch - pointer.ny * 0.04;
      const R = cam.dist;
      const tx = Math.sin(yaw) * Math.cos(pitch) * R;
      const ty = Math.sin(pitch) * R;
      const tz = Math.cos(yaw) * Math.cos(pitch) * R;
      camera.position.x += (tx - camera.position.x) * Math.min(1, dt * 2.6);
      camera.position.y += (ty - camera.position.y) * Math.min(1, dt * 2.6);
      camera.position.z += (tz - camera.position.z) * Math.min(1, dt * 2.6);
      camera.lookAt(0, 0, 0);
    }

    renderer.render(scene, camera);
    updateScreen();
    onFrame(items.map(function (it) {
      return { id: it.def.id, x: it.screen.x, y: it.screen.y, r: it.screen.r };
    }));
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  function addOrbit(dx, dy) {
    orbit.targetYaw = Math.max(-0.62, Math.min(0.62, orbit.targetYaw + dx));
    orbit.targetPitch = Math.max(-0.32, Math.min(0.32, orbit.targetPitch + dy));
    orbit.velYaw = Math.max(-0.03, Math.min(0.03, orbit.velYaw + dx * 0.35));
    orbit.velPitch = Math.max(-0.02, Math.min(0.02, orbit.velPitch + dy * 0.3));
  }
  function addZoom(dz) {
    cam.targetDist = Math.max(9.2, Math.min(16.5, cam.targetDist + dz));
  }
  function resetOrbit() {
    orbit.targetYaw = 0;
    orbit.targetPitch = 0;
    orbit.velYaw = 0;
    orbit.velPitch = 0;
    cam.targetDist = 12;
  }

  return {
    hitTest: hitTest,
    setPointer: setPointer,
    setHover: setHover,
    setActive: setActive,
    addOrbit: addOrbit,
    addZoom: addZoom,
    resetOrbit: resetOrbit,
    destroy: function () {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}
