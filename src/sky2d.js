// 个人网站 · 手机端 2D 星图（Canvas 2D，不加载 three.js / 不使用 WebGL）
// 与 3D 版保持同一套接口：hitTest / setPointer / setHover / setActive / addOrbit / addZoom / resetOrbit / setVisible
import { VORTICES, LINE_EDGES } from './stars.js';

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function makeGlow(color) {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const rgb = hexToRgb(color);
  const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  gr.addColorStop(0, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',.62)');
  gr.addColorStop(0.4, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',.24)');
  gr.addColorStop(1, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, s, s);
  return c;
}

export function createSky2D(container, opts) {
  opts = opts || {};
  const onFrame = opts.onFrame || function () {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%;image-rendering:pixelated;touch-action:none;';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d', { alpha: false });

  let W = 0, H = 0, dpr = 1;

  const bg = new Image();
  let bgReady = false;
  bg.onload = function () { bgReady = true; requestDraw(); };
  bg.src = 'img/px-starry-sky.jpg';

  const items = VORTICES.map(function (def) {
    const it = {
      def: def, x: 0, y: 0, r: 0, baseX: 0, baseY: 0,
      curScale: 1, glow: makeGlow(def.glow), sprite: null, bob: def.x * 6.28
    };
    const im = new Image();
    im.onload = function () { it.sprite = im; requestDraw(); };
    im.src = def.img;
    return it;
  });
  const byId = {};
  items.forEach(function (it) { byId[it.def.id] = it; });

  // 静态星尘（轻微闪烁）
  const dust = [];
  for (let i = 0; i < 34; i++) {
    dust.push({ x: Math.random(), y: Math.random(), p: Math.random() * 6.28, w: Math.random() < 0.25 ? 2 : 1, d: 0.3 + Math.random() * 0.7 });
  }

  // 平移（拖拽视差）与缩放
  const pan = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, maxX: 0, maxY: 0 };
  const zoom = { z: 1, tz: 1 };

  let hoverId = null, activeId = null;
  let visible = true;
  let raf = 0, last = 0, lastDraw = 0;
  let pinchActive = false, pinchT0 = 0, pinchDist0 = 1, pinchZoom0 = 1;

  function layout() {
    W = container.clientWidth || window.innerWidth;
    H = container.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    // 星体分布区：顶部给标题留白，底部给导览条和项目索引留白
    const top = 108, bottom = H - 130, left = 38, right = W - 38;
    const unit = Math.max(38, Math.min(W, 460) * 0.118);
    items.forEach(function (it) {
      const nx = it.def.mx != null ? it.def.mx : it.def.x;
      const ny = it.def.my != null ? it.def.my : it.def.y;
      it.baseX = left + nx * (right - left);
      it.baseY = top + ny * (bottom - top);
      it.rBase = unit * (it.def.size / 1.9);
      it.r = it.rBase;
    });
    pan.maxX = W * 0.11;
    pan.maxY = H * 0.085;
    draw(performance.now());
  }

  function draw(now) {
    if (!W || !H) return;
    lastDraw = now;

    // ---- 背景：像素星夜，cover 铺满 + 视差 + 缩放 ----
    if (bgReady) {
      const s = Math.max(W / bg.width, H / bg.height) * 1.16 * (1 + (zoom.z - 1) * 0.35);
      const dw = bg.width * s, dh = bg.height * s;
      const dx = (W - dw) / 2 + pan.x * 0.35;
      const dy = (H - dh) / 2 + pan.y * 0.35;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(bg, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = '#0a1424';
      ctx.fillRect(0, 0, W, H);
    }

    // ---- 星尘 ----
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      const a = reduceMotion ? 0.55 : 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(now * 0.0012 * d.d + d.p));
      ctx.fillStyle = 'rgba(255,243,208,' + a.toFixed(2) + ')';
      const px = Math.round((d.x * W + pan.x * 0.5 * d.d) % W);
      const py = Math.round((d.y * H + pan.y * 0.5 * d.d) % H);
      const x0 = px < 0 ? px + W : px, y0 = py < 0 ? py + H : py;
      ctx.fillRect(x0, y0, d.w, d.w);
    }

    // ---- 星体位置 ----
    items.forEach(function (it) {
      const depth = 0.6 + (it.def.z + 2) * 0.17;
      it.x = W / 2 + (it.baseX - W / 2) * zoom.z + pan.x * depth;
      it.y = H / 2 + (it.baseY - H / 2) * zoom.z + pan.y * depth;
      const on = it.def.id === hoverId || it.def.id === activeId;
      let ts = on ? 1.08 : 1;
      if (it.def.id === activeId && !reduceMotion) ts *= 1 + 0.045 * Math.sin(now * 0.0045);
      it.curScale += (ts - it.curScale) * 0.2;
    });
    const getR = function (it) { return it.rBase * it.curScale * zoom.z; };

    // ---- 星座连线 ----
    ctx.lineWidth = 1;
    for (let e = 0; e < LINE_EDGES.length; e++) {
      const a = byId[LINE_EDGES[e][0]], b = byId[LINE_EDGES[e][1]];
      if (!a || !b) continue;
      const hot = (a.def.id === hoverId || a.def.id === activeId || b.def.id === hoverId || b.def.id === activeId);
      ctx.strokeStyle = hot ? 'rgba(255,199,97,.82)' : 'rgba(150,190,235,.36)';
      ctx.beginPath();
      ctx.moveTo(Math.round(a.x), Math.round(a.y));
      ctx.lineTo(Math.round(b.x), Math.round(b.y));
      ctx.stroke();
    }

    // ---- 星体（光晕 + 像素精灵）----
    items.forEach(function (it) {
      const on = it.def.id === hoverId || it.def.id === activeId;
      const r = getR(it);
      const y = it.y + (reduceMotion ? 0 : Math.sin(now * 0.0011 + it.bob) * 3);
      it.drawY = y;
      // 光晕
      const gr = r * 2.7;
      ctx.globalAlpha = on ? 0.95 : 0.62;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(it.glow, Math.round(it.x - gr), Math.round(y - gr), Math.round(gr * 2), Math.round(gr * 2));
      ctx.globalAlpha = 1;
      // 像素星体
      if (it.sprite) {
        const s = r * 2.15;
        ctx.drawImage(it.sprite, Math.round(it.x - s / 2), Math.round(y - s / 2), Math.round(s), Math.round(s));
      } else {
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(Math.round(it.x - 3), Math.round(y - 3), 6, 6);
      }
    });

    // ---- 通知 DOM 标签位置 ----
    onFrame(items.map(function (it) {
      return { id: it.def.id, x: it.x, y: it.drawY != null ? it.drawY : it.y, r: getR(it) * 0.72 };
    }));
  }

  function requestDraw() { if (!raf) draw(performance.now()); }

  function tick(now) {
    raf = 0;
    if (!visible) return;
    last = last || now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // 惯性 + 回弹缓动
    pan.tx = Math.max(-pan.maxX, Math.min(pan.maxX, pan.tx + pan.vx));
    pan.ty = Math.max(-pan.maxY, Math.min(pan.maxY, pan.ty + pan.vy));
    const damp = Math.exp(-dt * 5);
    pan.vx *= damp; pan.vy *= damp;
    pan.x += (pan.tx - pan.x) * Math.min(1, dt * 8);
    pan.y += (pan.ty - pan.y) * Math.min(1, dt * 8);
    zoom.z += (zoom.tz - zoom.z) * Math.min(1, dt * 8);
    // 约 30fps：手机端足够顺滑，同时省电
    if (now - lastDraw >= 32 || pinchActive) draw(now);
    if (reduceMotion) {
      // 减少动态效果：只在需要时重绘
      if (Math.abs(pan.tx - pan.x) > 0.05 || Math.abs(pan.ty - pan.y) > 0.05 || Math.abs(zoom.tz - zoom.z) > 0.001) raf = requestAnimationFrame(tick);
      return;
    }
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (raf) return;
    last = 0;
    raf = requestAnimationFrame(tick);
  }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  function setVisible(v) {
    visible = !!v;
    if (visible) { layout(); start(); } else stop();
  }

  function hitTest(cx, cy) {
    if (performance.now() - pinchT0 < 320) return null;
    let best = null, bestD = Infinity;
    items.forEach(function (it) {
      const r = it.rBase * zoom.z;
      const d = Math.hypot(cx - it.x, cy - (it.drawY != null ? it.drawY : it.y));
      const rr = Math.max(r * 1.35, 44);
      if (d < rr && d < bestD) { bestD = d; best = it; }
    });
    return best ? best.def.id : null;
  }

  function setPointer(cx, cy) { /* 2D 端不需要指针视差 */ }
  function setHover(id) { hoverId = id; requestDraw(); }
  function setActive(id) { activeId = id; requestDraw(); }

  function addOrbit(dx, dy) {
    // 与 3D 版同符号：传入的是 (-移动x*0.0017, 移动y*0.0011)，换算成像素平移
    const k = Math.min(W, 480) * 1.55;
    const px = -dx * k, py = dy * k * 0.9;
    pan.tx = Math.max(-pan.maxX, Math.min(pan.maxX, pan.tx + px));
    pan.ty = Math.max(-pan.maxY, Math.min(pan.maxY, pan.ty + py));
    pan.vx = Math.max(-14, Math.min(14, pan.vx + px * 0.16));
    pan.vy = Math.max(-14, Math.min(14, pan.vy + py * 0.16));
    requestDraw();
  }
  function addZoom(dz) {
    zoom.tz = Math.max(0.84, Math.min(1.5, zoom.tz - dz * 0.4));
    requestDraw();
  }
  function resetOrbit() {
    pan.tx = 0; pan.ty = 0; pan.vx = 0; pan.vy = 0;
    zoom.tz = 1;
    requestDraw();
  }

  // 双指缩放（单指拖拽与点击由 main.js 的指针事件处理）
  function touchDist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
  canvas.addEventListener('touchstart', function (e) {
    if (e.touches.length === 2) {
      pinchActive = true; pinchDist0 = touchDist(e.touches) || 1; pinchZoom0 = zoom.tz;
      e.preventDefault();
    }
  }, { passive: false });
  canvas.addEventListener('touchmove', function (e) {
    if (e.touches.length === 2 && pinchActive) {
      const d = touchDist(e.touches);
      zoom.tz = Math.max(0.84, Math.min(1.5, pinchZoom0 * (d / pinchDist0)));
      lastDraw = 0;
      e.preventDefault();
    }
  }, { passive: false });
  const endPinch = function (e) {
    if (pinchActive && e.touches.length < 2) { pinchActive = false; pinchT0 = performance.now(); pan.vx = 0; pan.vy = 0; }
  };
  canvas.addEventListener('touchend', endPinch, { passive: true });
  canvas.addEventListener('touchcancel', endPinch, { passive: true });

  window.addEventListener('resize', layout);
  layout();
  start();

  return {
    hitTest: hitTest,
    setPointer: setPointer,
    setHover: setHover,
    setActive: setActive,
    addOrbit: addOrbit,
    addZoom: addZoom,
    resetOrbit: resetOrbit,
    setVisible: setVisible,
    destroy: function () {
      stop();
      window.removeEventListener('resize', layout);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }
  };
}
