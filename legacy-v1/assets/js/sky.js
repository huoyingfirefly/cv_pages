/* 星夜航线 · Canvas 油彩夜空
 * 程序生成：漩涡流场 + 短笔触 + 暖黄星点 + 柏树剪影
 * 不依赖任何外部图片或字体，离线可用。
 */
(function () {
  'use strict';

  var canvas = document.getElementById('sky');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, DPR = 1;

  // 可复现随机数
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var rand = mulberry32(1999);

  var BLUES = [
    '#0b1b3a', '#10295a', '#173a78', '#1f4b96',
    '#2a5eae', '#3c78c2', '#5b9bd8', '#1d5b7a',
    '#0e2a3a', '#244a86'
  ];
  var WARMS = ['#f2c14e', '#ffd166', '#e8a838', '#fff3c4', '#f6d77a'];
  var GREENS = ['#07161a', '#0b2220', '#0e2a26', '#12352f', '#164039'];

  // 漩涡中心（相对坐标），s 为旋转方向
  var VORTEX = [
    { x: 0.28, y: 0.34, r: 0.34, s: 1.05, w: 1.0 },
    { x: 0.71, y: 0.24, r: 0.27, s: -1.10, w: 1.0 },
    { x: 0.56, y: 0.60, r: 0.42, s: 1.00, w: 0.9 },
    { x: 0.13, y: 0.64, r: 0.28, s: -0.95, w: 0.8 },
    { x: 0.88, y: 0.68, r: 0.30, s: 1.00, w: 0.8 }
  ];

  function flow(x, y) {
    var fx = 0.10, fy = -0.06; // 基础漂移
    for (var i = 0; i < VORTEX.length; i++) {
      var v = VORTEX[i];
      var dx = x - v.x, dy = y - v.y;
      var d = Math.sqrt(dx * dx + dy * dy) + 1e-5;
      var fall = Math.exp(-(d * d) / (v.r * v.r) * 2.1);
      var k = fall * v.w * (0.55 + 0.9 / (1 + d * 6));
      fx += (-dy / d) * v.s * k;
      fy += (dx / d) * v.s * k;
    }
    var len = Math.sqrt(fx * fx + fy * fy) + 1e-5;
    return [fx / len, fy / len];
  }

  function pick(arr) { return arr[(rand() * arr.length) | 0]; }

  function drawStarGlow(x, y, r, color) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
    g.addColorStop(0, color);
    g.addColorStop(0.25, 'rgba(255,209,102,0.55)');
    g.addColorStop(1, 'rgba(255,209,102,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 6, 0, Math.PI * 2);
    ctx.fill();
  }

  function paint() {
    W = document.documentElement.clientWidth || window.innerWidth;
    H = document.documentElement.clientHeight || window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    rand = mulberry32(1999);

    // 1) 夜空底色渐变
    var bg = ctx.createLinearGradient(0, 0, W * 0.3, H);
    bg.addColorStop(0, '#081428');
    bg.addColorStop(0.45, '#0d2148');
    bg.addColorStop(0.78, '#10295a');
    bg.addColorStop(1, '#07101f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 2) 大块暗色云雾打底
    for (var c = 0; c < 14; c++) {
      var cx = rand() * W, cy = rand() * H * 0.85;
      var cr = (0.16 + rand() * 0.22) * Math.max(W, H) * 0.5;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
      var dark = rand() > 0.5;
      g.addColorStop(0, dark ? 'rgba(7,20,44,0.55)' : 'rgba(29,91,122,0.28)');
      g.addColorStop(1, 'rgba(8,20,40,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3) 笔触
    var small = W < 720;
    var N = small ? 1500 : 2800;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (var i = 0; i < N; i++) {
      var sx, sy;
      if (rand() < 0.62) {
        // 围绕某个漩涡撒点
        var v = VORTEX[(rand() * VORTEX.length) | 0];
        var ang = rand() * Math.PI * 2;
        var rad = Math.pow(rand(), 1.6) * v.r * 1.15;
        sx = (v.x + Math.cos(ang) * rad * 1.2) * W;
        sy = (v.y + Math.sin(ang) * rad * 0.95) * H;
      } else {
        sx = rand() * W;
        sy = rand() * H * 0.90;
      }
      if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) continue;

      // 颜色选择
      var warmProb = 0.025;
      // 漩涡中心附近和上部天空更多暖黄
      for (var j = 0; j < VORTEX.length; j++) {
        var vv = VORTEX[j];
        var dd = Math.hypot(sx / W - vv.x, sy / H - vv.y);
        if (dd < vv.r * 0.55) warmProb += 0.10 * (1 - dd / (vv.r * 0.55));
      }
      if (sy / H < 0.22) warmProb += 0.04;
      var color = rand() < warmProb ? pick(WARMS) : pick(BLUES);

      var steps = 5 + ((rand() * 6) | 0);
      var stepLen = (small ? 3.2 : 4.2) + rand() * 3.0;
      var x = sx, y = sy;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (var s = 0; s < steps; s++) {
        var f = flow(x / W, y / H);
        var jitter = (rand() - 0.5) * 0.55;
        var nx = f[0] + jitter * 0.4;
        var ny = f[1] + jitter * 0.8;
        var nl = Math.sqrt(nx * nx + ny * ny) + 1e-5;
        x += (nx / nl) * stepLen;
        y += (ny / nl) * stepLen;
        ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1.6 + rand() * 3.6;
      ctx.globalAlpha = 0.45 + rand() * 0.42;
      ctx.strokeStyle = color;
      ctx.stroke();
    }

    // 4) 漩涡核心的亮黄小笔触
    ctx.globalAlpha = 1;
    for (var k = 0; k < VORTEX.length; k++) {
      var core = VORTEX[k];
      var count = k === 0 || k === 1 ? 70 : 45;
      for (var m = 0; m < count; m++) {
        var a2 = rand() * Math.PI * 2;
        var r2 = Math.pow(rand(), 2.0) * core.r * 0.55 * Math.min(W, H);
        var px = core.x * W + Math.cos(a2) * r2 * 1.15;
        var py = core.y * H + Math.sin(a2) * r2 * 0.85;
        var f2 = flow(px / W, py / H);
        var L = 6 + rand() * 14;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + f2[0] * L + (rand() - 0.5) * 6, py + f2[1] * L + (rand() - 0.5) * 6);
        ctx.lineWidth = 1.4 + rand() * 2.6;
        ctx.globalAlpha = 0.55 + rand() * 0.4;
        ctx.strokeStyle = pick(WARMS);
        ctx.stroke();
      }
    }

    // 5) 背景小星点
    ctx.globalAlpha = 1;
    for (var t = 0; t < 90; t++) {
      var tx = rand() * W, ty = rand() * H * 0.85;
      var tr = 0.8 + rand() * 1.6;
      drawStarGlow(tx, ty, tr, 'rgba(255,243,196,0.95)');
      ctx.fillStyle = '#fff6d8';
      ctx.beginPath();
      ctx.arc(tx, ty, tr * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6) 左下角柏树剪影
    drawCypress();
    ctx.globalAlpha = 1;
  }

  function drawCypress() {
    // 火焰状柏树：底部宽、向上收尖，位置左下
    var baseX = W * 0.045;
    var baseY = H * 1.02;
    var topY = H * 0.34;
    var maxW = Math.min(W * 0.11, 150);
    var strokes = 150;
    for (var i = 0; i < strokes; i++) {
      var t = rand(); // 0 底 -> 1 顶
      var y0 = baseY - (baseY - topY) * t * (0.35 + 0.65 * rand());
      var half = maxW * (1 - t) * (0.35 + 0.65 * rand()) * 0.55;
      var x0 = baseX + (rand() - 0.5) * 2 * half + Math.sin(t * 5.2) * W * 0.012;
      var len = 40 + rand() * 110;
      ctx.beginPath();
      ctx.moveTo(x0, y0 + len * 0.4);
      ctx.quadraticCurveTo(
        x0 + (rand() - 0.5) * 22, y0,
        x0 + (rand() - 0.5) * 34, y0 - len
      );
      ctx.lineWidth = 3 + rand() * 7;
      ctx.globalAlpha = 0.72 + rand() * 0.26;
      ctx.strokeStyle = pick(GREENS);
      ctx.stroke();
    }
    // 一点冷色高光
    for (var j = 0; j < 16; j++) {
      var hx = baseX + (rand() - 0.5) * maxW * 0.7;
      var hy = H * (0.55 + rand() * 0.4);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + (rand() - 0.5) * 14, hy - 30 - rand() * 50);
      ctx.lineWidth = 1.5 + rand() * 2;
      ctx.globalAlpha = 0.35 + rand() * 0.25;
      ctx.strokeStyle = '#2a6f7a';
      ctx.stroke();
    }
  }

  // 初始化 + 防抖重绘
  paint();
  var timer = null;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(paint, 280);
  });
})();
