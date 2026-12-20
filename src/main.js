import './style.css';
import gsap from 'gsap';
import { createIcons, ArrowUpRight } from 'lucide';

createIcons({
  icons: { ArrowUpRight },
  attrs: { 'stroke-width': 1.5, 'aria-hidden': 'true' }
});

/* ==================================================================
   数据（展示向：只讲做了什么；不讲实现原理）
================================================================== */
const ORDER = ['rain', 'critical', 'workbench', 'kaggle', 'edge', 'rescue', 'finance'];

const PROJECTS = {
  rain: {
    no: '01', kind: 'AI 叙事游戏', year: '2026',
    title: 'AI 叙事引擎', en: 'Storyframe',
    role: '独立开发 · 提示词与系统设计',
    tagline: '一款用 AI 实时生成剧情的文字 RPG：你写下行动，世界即时回应。',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'FTS5', '原生 HTML/CSS/JS'],
    showcase: [
      '26 套故事框架，每局随机抽取',
      '卡牌战斗、D20 检定、道具、核素浓度与纺锤经济',
      '双 AI 协作：一个负责写剧情，一个负责判数值',
      '可扩展为新的游戏包，一个文件夹就是一个新世界'
    ],
    links: [
      { label: '在线试玩', href: 'https://contests-canal-rouge-reforms.trycloudflare.com', primary: true, cursor: 'PLAY' },
      { label: 'GitHub', href: 'https://github.com/huoyingfirefly/beforerain', cursor: 'GITHUB' },
      { label: 'Gitee', href: 'https://gitee.com/fire-flies/beforerain', cursor: 'GITEE' }
    ],
    note: ''
  },
  critical: {
    no: '02', kind: '团结引擎游戏 · TapTap 2026 聚光灯 Game Jam 参赛作品', year: '2026',
    title: '临界单元', en: 'Critical Unit',
    role: '独立开发 · 玩法、系统、构建发布',
    tagline: '以「基座模型」为单位组队，构筑你的 Build，在潮水般的战局里活下去。',
    stack: ['团结引擎 1.8.4', 'C#', 'UGUI', 'Android / Windows'],
    showcase: [
      '五章主线战役 + 远征 Roguelike 模式',
      '9 台基座模型，各带独立的超频机制',
      '112 件道具，背包、蓝图、商店、存档一应俱全',
      '产出了 Android APK 与 Windows 双端可玩版本'
    ],
    links: [
      { label: '在线游玩', href: 'https://tap.cn/lrhHGKx6m', primary: true, cursor: 'PLAY' }
    ],
    note: ''
  },
  workbench: {
    no: '03', kind: 'AI 应用 · 天池赛题 Demo', year: '2026',
    title: '美妆电商客服 AI 辅助工作台', en: 'Service Copilot',
    role: '独立开发 · 赛题拆解与演示数据',
    tagline: '把聊天、订单、售后工单拼成一条服务时间轴，递给客服一份可编辑的回复草稿。',
    stack: ['FastAPI', 'React + TypeScript', 'SQLite 向量索引'],
    showcase: [
      '聊天、订单、工单按客户与时间轴自动关联',
      '输出意图、情绪与风险分级，附可编辑草稿',
      '只生成草稿，不自动发送；商品与优惠只读',
      '内置 16 个会话、101 条消息的可复现演示数据'
    ],
    links: [],
    note: ''
  },
  kaggle: {
    no: '04', kind: 'Kaggle 竞赛', year: '2026',
    title: 'Kaggle Game Agent', en: 'Real-time Agent',
    role: '个人项目 · 方案与 Notebook',
    tagline: '让离线 Agent 只看屏幕，就能实时玩 32 款浏览器游戏。',
    stack: ['Qwen 大模型', 'Python', '提示词工程', 'Kaggle Notebook'],
    showcase: [
      '双层策略：一个负责慢规划，一个负责快动作',
      '先探测再行动，带分数反馈与跨局记忆',
      '覆盖 10 类实时游戏，游戏不会暂停等它思考',
      '基于公开基线改造后提交 Notebook'
    ],
    links: [],
    note: ''
  },
  edge: {
    no: '05', kind: '端侧大模型 · Gitee 开源', year: '2026',
    title: '本地大模型 RAG + LoRA 边缘智能问答', en: 'Edge RAG',
    role: '个人项目',
    tagline: '在普通 PC 上跑本地大模型，用语音或文字向它提问。',
    stack: ['Qwen1.5-0.5B', 'PEFT / LoRA', 'ChromaDB', 'BGE', 'Paraformer', 'ESP32'],
    showcase: [
      '本地部署 Qwen1.5-0.5B，用 LoRA 轻量微调',
      '私有文档知识库，支持文字与语音两种提问方式',
      'ESP32 终端无线提问，内网穿透远程访问',
      '普通 PC 即可运行，不依赖云端'
    ],
    links: [
      { label: 'Gitee 开源', href: 'https://gitee.com/fire-flies/kust-qwen-esp', primary: true, cursor: 'GITEE' }
    ],
    note: ''
  },
  rescue: {
    no: '06', kind: '离线安卓应用 · 个人项目', year: '2026',
    title: '春晖救援', en: 'Chunhui Rescue',
    role: '独立开发 · Go 后端 / Vue 前端 / 打包发布',
    tagline: '给救援队管理者用的离线管理 App：成员、出勤、装备、寻人卡，断网也能用。',
    stack: ['Go', 'SQLite', 'Vue 3', 'Element Plus', 'Android WebView', 'go:embed'],
    showcase: [
      '工作台、成员档案、自定义字段、Excel 批量导入',
      '活动与出勤登记、统计报表、寻人卡制作',
      '装备台账、领用与归还、每次启动自动备份',
      '完全离线运行，数据只存在手机本机；约 40MB 双架构 APK'
    ],
    links: [],
    note: ''
  },
  finance: {
    no: '07', kind: '金融 RAG · 学习项目', year: '2026',
    title: '金融产品智能顾问', en: 'Finance RAG',
    role: '个人学习项目',
    tagline: '把基金招募说明书和理财产品说明书，变成可以随口提问的知识库。',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'BM25 + jieba', 'LlamaIndex', 'Qwen1.5-0.5B LoRA', 'Ragas'],
    showcase: [
      '基金招募说明书、理财产品说明书 PDF 知识库',
      '向量 + 关键词混合检索，支持多轮追问',
      'Qwen1.5-0.5B LoRA 微调 + Ragas 评测',
      'FastAPI 接口 + 网页问答界面'
    ],
    links: [],
    note: ''
  }
};

const LABELS = {
  rain: ['AI 叙事引擎', 'Storyframe', '2026'],
  critical: ['临界单元', 'Critical Unit', '2026'],
  workbench: ['客服工作台', 'Service Copilot', '2026'],
  kaggle: ['Kaggle Game Agent', 'Real-time Agent', '2026'],
  edge: ['边缘问答', 'Edge RAG', '2026'],
  rescue: ['春晖救援', 'Chunhui Rescue', '2026'],
  finance: ['金融 RAG', 'Finance RAG', '学习项目']
};

const BOM = [
  ['正在使用', ['Python', 'C#', 'Go', 'TypeScript', 'SQL']],
  ['后端', ['FastAPI', 'SQLite / FTS5', 'REST API', '流式输出']],
  ['前端', ['Vue 3', 'React', 'Element Plus', 'Vite', 'HTML / CSS / JS']],
  ['AI 与提示词', ['提示词工程', 'RAG', 'LoRA / QLoRA', 'ChromaDB', 'LangChain', 'Qwen 本地部署', 'Claude Code']],
  ['游戏', ['团结引擎 / Unity', 'UGUI', '编辑器脚本', 'Android / Windows 打包']],
  ['工具', ['Git', 'Linux', 'Docker（基础）', 'ESP32 / Arduino']]
];

const CONTACTS = [
  { k: '邮箱', v: 'cyx15533836768@163.com', copy: 'cyx15533836768@163.com' },
  { k: '电话', v: '155 3383 6768', copy: '15533836768' },
  { k: 'GitHub', v: 'github.com/huoyingfirefly', href: 'https://github.com/huoyingfirefly', cursor: 'GITHUB' },
  { k: 'Gitee', v: 'gitee.com/fire-flies', href: 'https://gitee.com/fire-flies', cursor: 'GITEE' }
];

/* 每页不同的星空画作 */
const BG = {
  home: "linear-gradient(100deg, rgba(4, 8, 16, .86) 0%, rgba(4, 8, 16, .60) 50%, rgba(4, 8, 16, .42) 100%), url('img/px-sky-millet.jpg')",
  skills: "linear-gradient(180deg, rgba(4, 8, 16, .26) 0%, rgba(4, 8, 16, .52) 60%, rgba(4, 8, 16, .82) 100%), url('img/px-sky-cafe.jpg')",
  projects: "linear-gradient(rgba(4, 8, 16, .66), rgba(4, 8, 16, .82)), url('img/px-sky-homer.jpg')",
  notes: "linear-gradient(rgba(4, 8, 16, .72), rgba(4, 8, 16, .86)), url('img/px-sky-homer.jpg')",
  contact: "linear-gradient(rgba(4, 8, 16, .50), rgba(4, 8, 16, .70)), url('img/px-sky-munch.jpg')",
  detail: "linear-gradient(rgba(4, 7, 16, .46), rgba(4, 7, 16, .62)), url('img/px-starry-sky.jpg')"
};

/* ==================================================================
   工具
================================================================== */
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function routeName() {
  const r = (location.hash || '').replace(/^#\/?/, '');
  if (r === '' || r === 'home' || r === 'about') return { name: 'home' };
  if (r === 'map') return { name: 'map' };
  if (r.indexOf('map/') === 0) {
    const id = r.split('/')[1];
    if (PROJECTS[id]) return { name: 'map', id: id };
  }
  if (r === 'skills') return { name: 'skills' };
  if (r === 'notes') return { name: 'notes' };
  if (r.indexOf('notes/') === 0) return { name: 'notes', slug: r.split('/')[1] };
  if (r === 'contact') return { name: 'contact' };
  return { name: 'home' };
}

const view = document.getElementById('view');
const pageBg = document.getElementById('pageBg');
const cursorEl = document.getElementById('cursor');
const hasHover = window.matchMedia('(hover: hover)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==================================================================
   星图 + 标签（只在 #/map 页显示）
================================================================== */
const labelsRoot = document.getElementById('labels');
const labelEls = {};
ORDER.forEach(function (id) {
  const el = document.createElement('div');
  el.className = 'v-label';
  const lb = LABELS[id] || ['', '', ''];
  el.innerHTML = '<span>' + (PROJECTS[id] ? PROJECTS[id].no : '') + '</span><b>' + lb[0] + '</b><i>' + lb[1] + ' / ' + lb[2] + '</i>';
  labelsRoot.appendChild(el);
  labelEls[id] = el;
});

let mapActive = false;
const pointer = { x: -999, y: -999 };
let hoverId = null;

let sky = null;
let skyPromise = null;

let winW = window.innerWidth;
let winH = window.innerHeight;
window.addEventListener('resize', function () { winW = window.innerWidth; winH = window.innerHeight; });

function onSkyFrame(items) {
  const mobile = winW < 820;
  const placed = [];
  items.forEach(function (p) {
    const el = labelEls[p.id];
    if (!el) return;
    let x = p.x;
    let y = p.y + p.r * 0.9 + 26;
    if (mobile) {
      // 手机端：标签夹在屏幕内、不压到底部导览条，并互相错开避免重叠
      const hw = (el.offsetWidth || 90) / 2 + 4;
      const hh = (el.offsetHeight || 34) + 4;
      const clampY = function (v) { return Math.max(74, Math.min(winH - 128, v)); };
      const hit = function (yy) {
        return placed.some(function (r) { return Math.abs(r.x - x) < r.hw + hw && Math.abs(r.y - yy) < (r.hh + hh) / 2; });
      };
      x = Math.max(hw, Math.min(winW - hw, x));
      const base = y;
      const cands = [clampY(base), clampY(base - hh * 2), clampY(base + hh), clampY(base - hh)];
      y = clampY(base);
      for (let i = 0; i < cands.length; i++) {
        if (!hit(cands[i])) { y = cands[i]; break; }
      }
      placed.push({ x: x, y: y, hw: hw, hh: hh });
    }
    el.style.transform = 'translate(-50%, -50%) translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)';
    el.classList.toggle('show', mapActive);
    el.classList.toggle('focus', mapActive && p.id === hoverId && !mobile);
  });
  if (mapActive && !mobile) {
    const id = pointer.x < 0 ? null : sky.hitTest(pointer.x, pointer.y);
    if (id !== hoverId) {
      hoverId = id;
      sky.setHover(id);
      document.getElementById('stage').style.cursor = id ? 'pointer' : 'grab';
    }
  } else if (hoverId) {
    hoverId = null;
    sky.setHover(null);
    document.getElementById('stage').style.cursor = 'grab';
  }
}

// 星图场景：电脑端用 three.js 3D 星图；手机端（<820px）用轻量 Canvas 2D 星图，不下载 three.js
function ensureSky() {
  if (sky) return Promise.resolve(sky);
  if (routeName().name === 'map') document.body.classList.add('sky-loading');
  if (skyPromise) return skyPromise;
  const stageEl = document.getElementById('stage');
  const isSmall = window.matchMedia('(max-width: 819px)').matches;
  skyPromise = (isSmall
    ? import('./sky2d.js').then(function (m) { return m.createSky2D(stageEl, { onFrame: onSkyFrame }); })
    : import(/* webpackChunkName: "sky" */ './sky.js').then(function (m) { return m.createSky(stageEl, { onFrame: onSkyFrame }); })
  ).then(function (s) {
    sky = s;
    sky.setPointer(pointer.x, pointer.y);
    if (panelId) sky.setActive(panelId);
    if (sky.setVisible) sky.setVisible(routeName().name === 'map');
    document.body.classList.remove('sky-loading');
    return sky;
  }).catch(function (err) {
    document.body.classList.remove('sky-loading');
    skyPromise = null;
    throw err;
  });
  return skyPromise;
}

window.addEventListener('pointermove', function (e) {
  pointer.x = e.clientX; pointer.y = e.clientY;
  if (sky) sky.setPointer(e.clientX, e.clientY);
}, { passive: true });
window.addEventListener('pointerleave', function () {
  pointer.x = -999; pointer.y = -999;
});

// 星图页：拖拽旋转 / 点击星体 / 双击复位 / 涟漪
const stage = document.getElementById('stage');
let dragDown = false, dragMoved = false, lastX = 0, lastY = 0, downX = 0, downY = 0;

function ripple(x, y) {
  const el = document.createElement('span');
  el.className = 'ripple';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  document.body.appendChild(el);
  setTimeout(function () { el.remove(); }, 700);
}

stage.addEventListener('pointerdown', function (e) {
  if (e.button !== 0 || !mapActive || e.isPrimary === false) return;
  dragDown = true; dragMoved = false;
  lastX = downX = e.clientX; lastY = downY = e.clientY;
  stage.style.cursor = 'grabbing';
});
window.addEventListener('pointermove', function (e) {
  if (!dragDown) return;
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) dragMoved = true;
  if (!dragMoved) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  if (sky) sky.addOrbit(-dx * 0.0017, dy * 0.0011);
});
window.addEventListener('pointerup', function (e) {
  if (!dragDown || e.isPrimary === false) return;
  dragDown = false;
  stage.style.cursor = hoverId ? 'pointer' : 'grab';
  if (dragMoved || !mapActive) return;
  const id = sky ? sky.hitTest(e.clientX, e.clientY) : null;
  if (id) location.hash = '#/map/' + id;
  else ripple(e.clientX, e.clientY);
});
stage.addEventListener('dblclick', function () { if (mapActive && sky) sky.resetOrbit(); });
window.addEventListener('wheel', function (e) {
  if (!mapActive || document.body.classList.contains('panel-open')) return;
  e.preventDefault();
  if (sky) sky.addZoom(e.deltaY * 0.004);
}, { passive: false });
document.getElementById('resetView').addEventListener('click', function () {
  if (sky) sky.resetOrbit();
  ripple(window.innerWidth / 2, window.innerHeight / 2);
});
document.querySelectorAll('[data-project]').forEach(function (b) {
  b.addEventListener('click', function () { location.hash = '#/map/' + b.getAttribute('data-project'); });
});

/* ==================================================================
   自定义光标标签
================================================================== */
if (hasHover) {
  window.addEventListener('pointermove', function (e) {
    gsap.to(cursorEl, { x: e.clientX, y: e.clientY, duration: 0.16, ease: 'power2.out', overwrite: true });
  });
  document.addEventListener('pointerover', function (e) {
    const t = e.target.closest ? e.target.closest('[data-cursor]') : null;
    if (t) { cursorEl.textContent = t.getAttribute('data-cursor'); cursorEl.classList.add('on'); }
  });
  document.addEventListener('pointerout', function (e) {
    const t = e.target.closest ? e.target.closest('[data-cursor]') : null;
    if (t && !(e.relatedTarget && t.contains(e.relatedTarget))) cursorEl.classList.remove('on');
  });
}

// 空白处点击涟漪
document.addEventListener('pointerdown', function (e) {
  if (e.button !== 0) return;
  if (e.target.closest && e.target.closest('a, button, input, textarea, .receipt, .postcard-wrap, .moon-stage')) return;
  if (e.target.id !== 'stage' && !e.target.closest('#view')) return;
  ripple(e.clientX, e.clientY);
});

/* ==================================================================
   页面 HTML
================================================================== */
function homeHTML() {
  const orbit = ORDER.map(function (id, i) {
    const p = PROJECTS[id];
    return '<a class="orbit-item" style="--a:' + (i * (360 / ORDER.length)).toFixed(1) + 'deg" href="#/map/' + id + '" data-cursor="OPEN">'
      + '<span class="oi-inner"><img src="img/art-' + id + '.png" alt=""><em>' + esc(p.title.split(' /')[0]) + '</em></span></a>';
  }).join('');
  return '<section class="sec page-home" id="page-home">'
    + '<div class="home-wrap">'
    + '<p class="ov-no anim-fade">SHEET 01 · 你好</p>'
    + '<h1 class="home-name anim-name" data-cursor="CLICK">陈禹翔</h1>'
    + '<p class="home-tag"><span id="typeTag"></span><i class="type-caret"></i></p>'
    + '<div class="home-grid">'
    + '<div class="home-left">'
    + '<p class="ov-p anim-p">昆明理工大学计算机科学与技术大二（2029 届）。喜欢把想法用 AI 工具从 0 推到能跑、能玩、能上线；做过 AI 叙事引擎、团结引擎策略游戏、电商客服工作台和端侧问答系统。</p>'
    + '<p class="home-status anim-p"><i class="live-dot"></i>可实习　每周 5 天 / 连续 3 个月　·　昆明 <b id="liveClock">--:--:--</b></p>'
    + '<div class="home-cta anim-p">'
    + '<a class="btn btn-gold" href="#/map" data-cursor="GO">看项目星图 →</a>'
    + '<a class="btn btn-ghost" href="#/skills" data-cursor="SKILL">技能清单</a>'
    + '<a class="btn btn-ghost" href="#/contact" data-cursor="HI">打声招呼</a>'
    + '</div></div>'
    + '<div class="home-right">'
    + '<div class="moon-stage" aria-label="七个项目环绕月亮，点击查看">'
    + '<div class="orbit-ring r1"></div><div class="orbit-ring r2"></div>'
    + '<div class="moon" style="background-image:url(\'img/moon.webp\')"></div>'
    + '<div class="orbit-items">' + orbit + '</div>'
    + '</div>'
    + '</div></div>'
    + '<div class="runner-zone">'
    + '<canvas id="runner" class="runner-canvas" width="320" height="44" aria-label="像素小章鱼跑酷小游戏"></canvas>'
    + '<span class="runner-tip" id="runnerTip">↑ / 空格 / 点击 · 跳过陨石（空中可再跳一次）</span>'
    + '<button class="runner-mute" id="runnerMute" aria-label="音效开关">♪</button>'
    + '</div>'
    + '<div class="num-row anim-stats">'
    + '<div class="num-stat"><b data-count="7">00</b><span>可运行项目</span></div>'
    + '<div class="num-stat"><b data-count="3">00</b><span>开源仓库</span></div>'
    + '<div class="num-stat"><b data-count="2">00</b><span>引擎 / 平台：Web · 团结引擎</span></div>'
    + '</div>'
    + '</div></section>';
}

function skillsHTML() {
  return '<section class="sec page-skills" id="page-skills">'
    + '<div class="skills-wrap">'
    + '<div class="skills-head">'
    + '<p class="ov-no">SHEET 03 · 技能</p>'
    + '<h2 class="ov-title">今日供应</h2>'
    + '<p class="ov-sub">物料清单 BOM · 点一行试试</p>'
    + '</div>'
    + '<div class="receipt-tilt"><div class="receipt">'
    + '<div class="rc-top"><span>YUXIANG CHEN</span><span>No. 0025</span></div>'
    + '<div class="rc-title">技能清单 · BOM</div>'
    + BOM.map(function (row) {
      return '<div class="rc-row" data-cursor="PICK"><span class="rc-k">' + esc(row[0]) + '</span><span class="rc-v">' + row[1].map(esc).join(' / ') + '</span></div>';
    }).join('')
    + '<div class="rc-foot">* 可实习　每周 5 天 / 连续 3 个月 *<br>谢谢惠顾</div>'
    + '</div></div></div></section>';
}

function notesIndexHTML() {
  const notes = [
    { slug: 'peft', no: '01', title: 'GPart 与 LoRA 的受控对比', en: 'What is left of the gap on SDXL',
      summary: '开箱对比里 GPart 0.43 对 LoRA 0.05 的差距，有多少是方法本身，有多少只是学习率和测试集造成的？对齐配方、层覆盖和强度后重新测了一遍。',
      tags: ['PEFT', 'SDXL', 'GPart', 'LoRA', '受控实验'] },
    { slug: 'retrieval', no: '02', title: '从零实现中文混合检索', en: 'FTS5 bigram + 向量 + RRF',
      summary: '重写检索核心时遇到的两个问题：纯向量为什么漏专有名词、中文如何进入 FTS5，以及模型输出格式不稳定导致页面无法渲染的工程处理。',
      tags: ['FTS5', 'BM25', 'RRF', 'RAG'] }
  ];
  return '<section class="sec page-notes" id="page-notes">'
    + '<div class="notes-wrap">'
    + '<p class="ov-no">SHEET 04 · 笔记</p>'
    + '<h2 class="ov-title">写下来的东西</h2>'
    + '<p class="ov-sub">做项目过程中踩过的坑和想清楚的问题。</p>'
    + '<div class="note-list">'
    + notes.map(function (n) {
      return '<a class="note-card" href="#/notes/' + n.slug + '" data-cursor="READ">'
        + '<span class="note-no">NOTE ' + n.no + '</span>'
        + '<b>' + esc(n.title) + '</b>'
        + '<em>' + esc(n.en) + '</em>'
        + '<p>' + esc(n.summary) + '</p>'
        + '<span class="note-tags">' + n.tags.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</span>'
        + '<span class="note-go">阅读全文 →</span></a>';
    }).join('')
    + '</div></div></section>';
}

function notePeftHTML() {
  return '<section class="sec page-notes" id="page-notes">'
    + '<div class="detail-wrap"><article class="sheet notes-sheet">'
    + '<a class="sheet-back" href="#/notes" data-cursor="BACK">← 全部笔记</a>'
    + '<p class="sh-no">NOTE 01 · 微调实验</p>'
    + '<h1 class="sh-title">GPart 与 LoRA 的受控对比</h1>'
    + '<p class="sh-en">What is left of the gap on SDXL</p>'
    + '<p class="sh-tagline">同一个角色、同一种画风、同一个底模：把配方对齐之后，两种参数高效微调方式还差多少？</p>'
    + '<h2 class="sh-h2">01 问题：开箱对比公平吗？</h2>'
    + '<p class="note-p">GPart 把权重增量重参数化为随机划分矩阵乘对角缩放，LoRA 用低秩分解。拿各自官方配方直接比，WD14 身份分是 <b>GPart 0.43 对 LoRA 0.05</b>——看起来碾压，但官方 LoRA 配的学习率是 1e-4，权重位移只有 GPart 的 1/33。这个差距是<b>学习率造成的</b>，不是参数化方式造成的。</p>'
    + '<h2 class="sh-h2">02 对齐协议</h2>'
    + '<p class="note-p">把两边拉到同一条件下：同一批数据与 caption 变体、同样的目标模块与层覆盖、同一套优化器与调度，并各自在<b>自己扫出来的最优强度</b>上测。评估用 WD14 标签打身份分、色彩纹理统计看画风，再用配对 bootstrap 给两臂差距一个 95% 置信区间。</p>'
    + '<h2 class="sh-h2">03 对齐之后：多数时候打平</h2>'
    + '<pre class="code-card">'
    + '干净提示词 p0          GPart 0.57  vs  LoRA 0.70   LoRA 略胜\n'
    + '四景别留出集 α=1.0     GPart 0.50  vs  LoRA 0.55   CI [-0.06, +0.18]  打平\n'
    + '严格等位移量 α=0.88    GPart 0.42  vs  LoRA 0.50   CI [-0.23, +0.06]  打平\n'
    + '各自取最优强度         GPart 0.63  vs  LoRA 0.50   CI [+0.03, +0.23]  GPart 靠 1.8 倍位移赢</pre>'
    + '<p class="note-p">换一个提示词集，身份差距能摆动 0.22；叠一个画风适配器再摆 0.09。所以 0.13 这种量级的差距，单看数字没有意义——引用时必须连配置一起引。</p>'
    + '<h2 class="sh-h2">04 画风叠加：学得最好的，叠起来最差</h2>'
    + '<p class="note-p">单挂时社区训的 kohya 画风 LoRA（rank 32）最好，SWD 3.336；但把它和角色适配器叠加，强度越大结果越差：4.67 → 5.01 → 5.56。反而 GPart 画风适配器单挂不突出，叠起来稳定在 3.59–3.71。画风与角色的干扰，不是参数化理论能直接预料到的。</p>'
    + '<h2 class="sh-h2">05 复现：让结果可重复</h2>'
    + '<p class="note-p">仓库把训练、采样、打分、bootstrap 和成本模型都拆成独立脚本，每个结果行对应一份 YAML 配置。两个容易踩的细节：采样必须固定 <code>euler_a + trailing</code>（默认的 euler + leading 会让画面整体偏移，看起来像复现失败）；命令行 <code>--identity</code> 不设默认值，防止换角色时静默继承上一组标签。</p>'
    + '<h2 class="sh-h2">06 边界：这些结论不能往外推</h2>'
    + '<p class="note-p">只有一个角色、一种画风、一个底模；扫了强度、层覆盖、提示词集和训练配方，但没扫 GPart 的维度 d 与学习率，LoRA 只测了 r8 和 r32。因此不能推出“低秩优于满秩”或“GPart 做不到 X”这类一般性结论；所谓“训练慢 4 倍”也只是实验里 stateless 后端的开销，不是方法本身。</p>'
    + '<div class="sh-links"><a class="btn btn-ink" href="https://github.com/huoyingfirefly/gpart-vs-lora-SDXL" target="_blank" rel="noopener" data-cursor="GITHUB">看源码与数据</a>'
    + '<a class="btn btn-line" href="#/notes" data-cursor="BACK">回到笔记列表</a></div>'
    + '</article></div></section>';
}

function noteRetrievalHTML() {
  return '<section class="sec page-notes" id="page-notes">'
    + '<div class="detail-wrap"><article class="sheet notes-sheet">'
    + '<a class="sheet-back" href="#/notes" data-cursor="BACK">← 全部笔记</a>'
    + '<p class="sh-no">NOTE 02 · 检索</p>'
    + '<h1 class="sh-title">从零实现中文混合检索</h1>'
    + '<p class="sh-en">FTS5 bigram + 向量余弦 + RRF 融合</p>'
    + '<p class="sh-tagline">重写检索核心时整理的技术记录：为什么纯向量会漏掉专有名词、中文如何进入 FTS5、两路结果如何融合，以及结构化输出链路上的一个工程问题。</p>'
    + '<h2 class="sh-h2">01 问题背景：纯向量检索对专有名词的漏检</h2>'
    + '<p class="note-p">语义向量在近义表达上表现良好，但对缺乏语料支撑的自造专有名词（人物、地名、组织名、术语缩写）并不敏感。此类查询的向量距离往往无法落到目标片段，排序靠前的是语义相近但内容无关的段落。因此需要在语义检索之外引入精确匹配能力，两者结果再做融合。</p>'
    + '<h2 class="sh-h2">02 中文全文检索：bigram 切词</h2>'
    + '<p class="note-p">SQLite FTS5 默认的 unicode61 分词器按空白与字符类别切分，不包含中文分词逻辑：连续汉字序列会被识别为单个词项，导致子串查询零命中。处理方式是在写入与查询两侧使用同一个确定性切词函数——连续汉字切为相邻两字组合，英文与数字保留整词并转小写，标点作为分隔符。</p>'
    + '<pre class="code-card">学习计划 → 学习 习计 计划\nMATCH \'"学习" OR "习计" OR "计划"\'</pre>'
    + '<p class="note-p">两字专有名词的任意相邻两字组合都会被索引覆盖，单个汉字原样保留。与 trigram 分词器（要求查询长度不少于 3）相比，bigram 对中文短查询的召回更完整，且不引入额外依赖。</p>'
    + '<h2 class="sh-h2">03 BM25 与 RRF：只比较名次，不直接相加</h2>'
    + '<p class="note-p">词法一侧使用 FTS5 内置的 bm25() 排序（返回负值，升序即最相关）。余弦相似度与 BM25 的量纲不同，不能直接加权求和。RRF（Reciprocal Rank Fusion）只使用名次信息：每个候选按 1 / (k + rank) 计分，k 取 60；同时出现在两路前列的候选会自然获得更高的融合分。</p>'
    + '<pre class="code-card">RRF(d) = Σ 1 / (60 + rank_i(d))\n两路均排第 1 → 0.0328；仅一路排第 1 → 0.0164</pre>'
    + '<h2 class="sh-h2">04 融合后的过滤策略</h2>'
    + '<p class="note-p">融合只给出排序，还需两道过滤。其一是语义相似度下限：低于阈值的候选丢弃，但词法命中的候选予以豁免，因为专有名词的语义分天然偏低，不能误杀。其二是去重与多样性控制：与已选片段字符重叠过高的候选跳过，避免返回同一段落的多个变体。</p>'
    + '<h2 class="sh-h2">05 工程难点：模型输出格式不稳定导致页面无法渲染</h2>'
    + '<p class="note-p"><b>现象。</b>主生成模型在长文本输出中偶发偏离约定格式：JSON 缺少字段、被代码块包裹，或附带解释性文字。前端按约定解析失败，导致页面无法正常渲染。</p>'
    + '<p class="note-p"><b>处理。</b>将“内容生成”与“结构输出”拆分为两次独立的模型调用：主模型负责内容生成（温度 0.7，流式返回）；辅助模型使用温度 0 的确定性输出，专门生成固定结构的判定结果（JSON / 标记字段）。前端只消费解析后的结构化字段，不再直接依赖自然语言文本的排版。</p>'
    + '<p class="note-p"><b>效果。</b>结构输出的稳定性明显提升；内容生成与格式判定可独立重试与降级；解析失败时可回退到容错解析与默认值，不再阻塞页面渲染。</p>'
    + '<p class="note-p"><b>其它工程细节。</b>Windows 下 SQLite 连接需在 finally 中关闭，否则索引文件无法替换；索引先写入临时文件再原子替换，避免中途失败留下半成品；向量 BLOB 读写统一使用 float32，避免读写类型不一致导致数值错误。</p>'
    + '<div class="sh-links"><a class="btn btn-ink" href="#/map" data-cursor="MAP">去星图看作品</a>'
    + '<a class="btn btn-line" href="https://github.com/huoyingfirefly/beforerain" target="_blank" rel="noopener" data-cursor="GITHUB">看源码</a></div>'
    + '</article></div></section>';
}

function contactHTML() {
  return '<section class="sec page-contact" id="page-contact">'
    + '<div class="postcard-tilt"><div class="postcard-wrap">'
    + '<div class="pc-face pc-front">'
    + '<div class="pc-head">'
    + '<div><p class="pc-small">SHEET 05 · 联系</p><h2 class="pc-title">打声招呼</h2><p class="pc-sub">实习、合作、交流，或者只是来打个招呼。</p></div>'
    + '<div class="pc-stamp"><span>陈禹翔<br>2029</span><i>★</i></div>'
    + '</div>'
    + '<div class="pc-divider"></div>'
    + '<div class="contact-list">'
    + CONTACTS.map(function (c) {
      const val = c.href
        ? '<a href="' + esc(c.href) + '" target="_blank" rel="noopener" data-cursor="' + esc(c.cursor) + '">' + esc(c.v) + '</a>'
        : esc(c.v);
      return '<div class="contact-row"><span class="k">' + esc(c.k) + '</span><span class="v">' + val + '</span>'
        + (c.copy ? '<button class="copy-btn" data-copy="' + esc(c.copy) + '" data-cursor="COPY">复制</button>' : '')
        + '</div>';
    }).join('')
    + '</div>'
    + '<div class="sh-links">'
    + '<a class="btn btn-ink" href="files/陈禹翔-简历-AI应用.pdf" target="_blank" rel="noopener" data-cursor="PDF">简历 · AI 应用</a>'
    + '<a class="btn btn-line" href="files/陈禹翔-简历-游戏开发.pdf" target="_blank" rel="noopener" data-cursor="PDF">简历 · 游戏开发</a>'
    + '<a class="btn btn-line" href="files/陈禹翔-简历-后端.pdf" target="_blank" rel="noopener" data-cursor="PDF">简历 · 后端</a>'
    + '<a class="btn btn-line" href="files/陈禹翔-作品集.pdf" target="_blank" rel="noopener" data-cursor="PDF">作品集</a>'
    + '</div>'
    + '<div class="pc-foot-row"><p class="pc-foot">陈禹翔 · 昆明理工大学 · 计算机科学与技术 · 2029 届</p>'
    + '<button class="pc-flip" data-flip data-cursor="FLIP">翻到背面 ↻</button></div>'
    + '</div>'
    + '<div class="pc-face pc-back">'
    + '<p class="pc-small">POST CARD · 明信片</p>'
    + '<div class="pc-address">'
    + '<p class="pc-to-label">TO</p>'
    + '<p class="pc-to">未来的同事</p>'
    + '<p class="pc-line">陈禹翔 · 昆明理工大学 计算机科学与技术</p>'
    + '<p class="pc-line">Gitee / GitHub：fire-flies · huoyingfirefly</p>'
    + '<p class="pc-line pc-quote">“做能玩、能用的 AI 应用与游戏。”</p>'
    + '</div>'
    + '<div class="pc-stamp pc-stamp--back"><span>PERSONAL<br>SITE</span><i>★</i></div>'
    + '<button class="pc-flip" data-flip data-cursor="FLIP">翻回正面 ↺</button>'
    + '</div>'
    + '</div></div>'
    + '</section>';
}

/* ==================================================================
   页面交互（每次渲染后调用）
================================================================== */
let fxStop = null;

function bindCommon() {
  // 复制按钮
  view.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      const text = b.getAttribute('data-copy');
      const done = function () {
        const old = b.textContent;
        b.textContent = '已复制 ✓';
        setTimeout(function () { b.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        ta.remove();
      }
    });
  });
  // 明信片翻面
  view.querySelectorAll('[data-flip]').forEach(function (b) {
    b.addEventListener('click', function () {
      const wrap = b.closest('.postcard-wrap');
      if (wrap) wrap.classList.toggle('flipped');
    });
  });
}

function setupSkills() {
  view.querySelectorAll('.rc-row').forEach(function (row) {
    row.addEventListener('click', function () {
      row.classList.toggle('picked');
      const r = row.getBoundingClientRect();
      ripple(r.left + 30, r.top + r.height / 2);
    });
  });
  const card = view.querySelector('.receipt-tilt');
  const page = view.querySelector('.page-skills');
  if (card && page && hasHover) {
    page.addEventListener('pointermove', function (e) {
      const r = page.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(card, { rotation: 1.6 - nx * 5, rotationY: nx * 10, rotationX: -ny * 8, transformPerspective: 900, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
    });
    page.addEventListener('pointerleave', function () {
      gsap.to(card, { rotation: 1.6, rotationY: 0, rotationX: 0, duration: 0.6, ease: 'power2.out' });
    });
  }
}

let runnerStop = null;
function setupHome() {
  runnerStop = null;
  const sec = view.querySelector('#page-home');
  if (!sec) return;

  // 像素夜空画布（低分辨率放大，像素颗粒感）：闪烁星点 / 远山 / 村庄灯火 / 流星
  const moonEl = sec.querySelector('.moon');
  if (moonEl) {
    const N = 28, mc = document.createElement('canvas');
    mc.width = mc.height = N;
    const mx = mc.getContext('2d');
    const cx = 13.5, cy = 13.5, mr = 12.2;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      if (d > mr) continue;
      const lit = -(dx + dy) / (2 * mr); // 左上受光
      let col = '#d8b05a';
      if (lit > 0.45) col = '#fff3c4';
      else if (lit > 0.12) col = '#f2d27a';
      else if (lit > -0.25) col = '#d9b25e';
      else if (lit > -0.6) col = '#b98a3e';
      else col = '#8f672e';
      if (d > mr - 1.1 && lit < 0) col = '#8f672e';
      // 几块月海
      if (Math.hypot(x - 10, y - 11) < 2.2 || Math.hypot(x - 16, y - 15) < 2.6 || Math.hypot(x - 15, y - 8) < 1.6) {
        if (lit > -0.5) col = lit > 0.4 ? '#e8cc86' : '#c29a4c';
      }
      mx.fillStyle = col;
      mx.fillRect(x, y, 1, 1);
    }
    moonEl.style.backgroundImage = 'url(' + mc.toDataURL() + ')';
  }

  const cv = document.createElement('canvas');
  cv.className = 'home-fx';
  sec.insertBefore(cv, sec.querySelector('.home-wrap'));
  const PW = 320, PH = 200;
  cv.width = PW; cv.height = PH;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const SKY = ['#060a17', '#0a1128', '#0e1a3c', '#12224e', '#172a5c'];
  const SCOL = ['#f7f3e6', '#ffe08a', '#9db8e8', '#5b7fc7'];
  const stars = Array.from({ length: 92 }, function () {
    return { x: Math.floor(Math.random() * PW), y: Math.floor(Math.random() * PH * 0.78), c: SCOL[Math.floor(Math.random() * SCOL.length)], ph: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.8, big: Math.random() < 0.14 };
  });
  const houses = [[58, 10, 6], [70, 8, 8], [80, 12, 7], [96, 7, 5], [128, 9, 6], [140, 11, 9], [186, 8, 6], [232, 10, 7]];
  let shots = [], nextShot = 0.8, last = 0, lastDraw = 0, running = true, raf = 0;
  function tick(now) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const t = now / 1000;
    const dt = Math.min(0.05, (now - last) / 1000) || 0;
    last = now;
    if (t - lastDraw < 1 / 12) return; // 12fps 像素动画
    lastDraw = t;
    for (let y = 0; y < PH; y++) {
      const band = Math.min(4, Math.floor((y / PH) * 5));
      ctx.fillStyle = SKY[band];
      ctx.fillRect(0, y, PW, 1);
    }
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const a = Math.sin(t * st.sp + st.ph);
      if (a < -0.25) continue;
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(a);
      ctx.fillStyle = st.c;
      ctx.fillRect(st.x, st.y, st.big ? 2 : 1, st.big ? 2 : 1);
    }
    ctx.globalAlpha = 1;
    // 远山（阶梯轮廓）
    ctx.fillStyle = '#070c18';
    for (let x = 0; x < PW; x++) {
      const h = 22 + Math.round(6 * Math.sin(x * 0.045)) + Math.round(3 * Math.sin(x * 0.13 + 1.3));
      ctx.fillRect(x, PH - 14 - h, 1, h + 14);
    }
    ctx.fillStyle = '#04060e';
    for (let x = 0; x < PW; x++) {
      const h = 10 + Math.round(4 * Math.sin(x * 0.07 + 2));
      ctx.fillRect(x, PH - h, 1, h);
    }
    // 小村庄与窗灯
    for (let idx = 0; idx < houses.length; idx++) {
      const hx = houses[idx][0], hw = houses[idx][1], hh = houses[idx][2];
      const base = PH - 10 - Math.round(3 * Math.sin(hx * 0.045));
      ctx.fillStyle = '#04060e';
      ctx.fillRect(hx, base - hh, hw, hh + 10);
      ctx.fillRect(hx + 1, base - hh - 1, hw - 2, 1);
      for (let k = 0; k < 2; k++) {
        ctx.fillStyle = (Math.floor(t * 1.6 + idx + k) % 3 === 0) ? '#ffd166' : '#c89a3c';
        ctx.fillRect(hx + 1 + k * 3, base - hh + 2, 1, 1);
      }
    }
    // 流星（像素拖尾）
    if (t > nextShot) {
      shots.push({ x: Math.random() * PW * 0.6, y: Math.random() * PH * 0.32, vx: 110 + Math.random() * 60, vy: 45 + Math.random() * 30, life: 0, dur: 0.8 + Math.random() * 0.4 });
      nextShot = t + 2.2 + Math.random() * 2.6;
    }
    shots = shots.filter(function (sh) { return sh.life < sh.dur; });
    for (let i = 0; i < shots.length; i++) {
      const sh = shots[i];
      sh.life += dt;
      const fade = Math.sin(Math.PI * Math.min(1, sh.life / sh.dur));
      for (let k = 0; k < 6; k++) {
        const tt = sh.life - k * 0.03;
        if (tt < 0) continue;
        const x = Math.round(sh.x + sh.vx * tt), y = Math.round(sh.y + sh.vy * tt);
        ctx.globalAlpha = (1 - k / 6) * fade;
        ctx.fillStyle = '#fff6dc';
        ctx.fillRect(x, y, k === 0 ? 2 : 1, k === 0 ? 2 : 1);
      }
    }
    ctx.globalAlpha = 1;
  }
  if (reduceMotion) { tick(performance.now()); running = false; cancelAnimationFrame(raf); }
  else raf = requestAnimationFrame(tick);
  fxStop = function () { running = false; cancelAnimationFrame(raf); if (runnerStop) runnerStop(); };

  // 入场时间线
  const nameEl = sec.querySelector('.home-name');
  const tagEl = sec.querySelector('#typeTag');
  const tagText = '做 AI 应用，也做游戏。';
  const origName = nameEl.textContent.trim();
  nameEl.innerHTML = origName.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('');

  gsap.set(sec.querySelectorAll('.anim-fade, .anim-p, .anim-stats, .runner-zone'), { opacity: 0, y: 22 });
  gsap.set(nameEl.querySelectorAll('span'), { yPercent: 120, opacity: 0 });
  gsap.set(sec.querySelector('.home-tag'), { opacity: 0 });
  gsap.set(sec.querySelector('.type-caret'), { opacity: 0 });
  gsap.set(sec.querySelector('.anim-code'), { opacity: 0 });

  const tagObj = { n: 0 };
  const tl = gsap.timeline({ paused: true });
  tl.to(nameEl.querySelectorAll('span'), { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.07, ease: 'power3.out' }, 0)
    .to(sec.querySelector('.anim-fade'), { opacity: 1, y: 0, duration: 0.5 }, 0.1)
    .set(sec.querySelector('.home-tag'), { opacity: 1 }, 0.45)
    .set(sec.querySelector('.type-caret'), { opacity: 1 }, 0.45)
    .to(tagObj, {
      n: tagText.length, duration: 0.85, ease: 'none',
      onUpdate: function () { if (tagEl) tagEl.textContent = tagText.slice(0, Math.round(tagObj.n)); }
    }, 0.5)
    .to(sec.querySelectorAll('.anim-p'), { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }, 1.0)
    .to(sec.querySelectorAll('.anim-stats, .runner-zone'), { opacity: 1, y: 0, duration: 0.5 }, 1.35)
    .fromTo(sec.querySelectorAll('.orbit-item'), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(1.7)' }, 0.6)
    .fromTo(sec.querySelector('.moon'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, 0.2);

  if (reduceMotion) tl.progress(1);
  let played = false;
  function play() {
    if (played) return;
    played = true;
    tl.play();
    sec.querySelectorAll('[data-count]').forEach(function (el) {
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      const o = { v: 0 };
      gsap.to(o, {
        v: target, duration: 1.1, delay: 1.35, ease: 'power2.out',
        onUpdate: function () { el.textContent = String(Math.round(o.v)).padStart(2, '0'); }
      });
    });
  }
  afterIntro(play);

  // 鼠标视差
  if (hasHover && !reduceMotion) {
    sec.addEventListener('pointermove', function (e) {
      const r = sec.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(sec.querySelector('.home-wrap'), { x: nx * 8, y: ny * 5, duration: 0.6, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(sec.querySelector('.moon-stage'), { x: nx * -14, y: ny * -9, duration: 0.7, ease: 'power2.out', overwrite: 'auto' });
    });
  }

  // 点名字冒小星星
  nameEl.addEventListener('click', function (e) {
    for (let i = 0; i < 12; i++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      sp.style.left = e.clientX + 'px';
      sp.style.top = e.clientY + 'px';
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 80;
      sp.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
      sp.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
      document.body.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 850);
    }
  });

  // ---------- 线条上的像素小章鱼跑酷（Chrome 小恐龙玩法）----------
  const rcv = document.getElementById('runner');
  if (rcv) {
    const rx = rcv.getContext('2d');
    rx.imageSmoothingEnabled = false;
    const RW = 320, RH = 44, GROUND = 41;
    const tip = document.getElementById('runnerTip');
    let rRun = true, rRaf = 0, rLast = 0, rStarted = false, rDead = false;
    let oy = 0, ovy = 0, onGround = true;
    let obstacles = [], spawnT = 1.1, speed = 48, score = 0, frame = 0, acc = 0, jumpBuf = 0;
    let jumpsLeft = 0, streak = 0, newBest = false, muted = false, lives = 3;
    try { muted = localStorage.getItem('sr_runner_mute') === '1'; } catch (e) {}
    let rBest = 0;
    try { rBest = parseInt(localStorage.getItem('sr_runner_best') || '0', 10) || 0; } catch (e) {}

    function beep(freq, dur) {
      if (muted) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!beep.ctx) beep.ctx = new AC();
        const o = beep.ctx.createOscillator(), g = beep.ctx.createGain();
        o.type = 'square'; o.frequency.value = freq; g.gain.value = 0.03;
        o.connect(g); g.connect(beep.ctx.destination);
        o.start(); o.stop(beep.ctx.currentTime + dur);
      } catch (e) {}
    }

    function resetRunner() {
      obstacles = []; spawnT = 1.1; speed = 48; score = 0; oy = 0; ovy = 0; onGround = true; rDead = false; rStarted = false; jumpBuf = 0; jumpsLeft = 0; streak = 0; newBest = false; lives = 3;
    }

    function jump() {
      if (rDead) { resetRunner(); return; }
      if (onGround) {
        rStarted = true;
        if (tip) tip.classList.add('hide');
        jumpsLeft = 1; ovy = -134; onGround = false;
        beep(520, 0.05);
      } else if (jumpsLeft > 0) {
        jumpsLeft--; ovy = -112;
        beep(680, 0.05);
      } else {
        jumpBuf = 0.14;   // 落地前提前按也能起跳
      }
    }

    function spawnOb() {
      const isStar = Math.random() < 0.3;
      const h = isStar ? 8 : (8 + Math.floor(Math.random() * 2) * 2);
      obstacles.push({ x: RW + 8, w: isStar ? 8 : 9, h: h, star: isStar });
    }

    // 简化版像素小章鱼（Claude Code 风格：纯橙方块 + 两只黑眼 + 四条小短腿）
    function drawOcto(x, y, state, f) {
      const C = '#d97757', E = '#1a1305';
      rx.fillStyle = C;
      // 身体（圆角方块）
      rx.fillRect(x + 1, y + 1, 12, 8);
      rx.fillRect(x, y + 2, 14, 5);
      // 眼睛
      rx.fillStyle = E;
      if (state === 'dead') {
        rx.fillRect(x + 3, y + 4, 3, 1); rx.fillRect(x + 4, y + 3, 1, 3);
        rx.fillRect(x + 8, y + 4, 3, 1); rx.fillRect(x + 9, y + 3, 1, 3);
      } else {
        rx.fillRect(x + 4, y + 3, 2, 3);
        rx.fillRect(x + 9, y + 3, 2, 3);
      }
      // 四条小短腿
      rx.fillStyle = C;
      if (state === 'jump') {
        rx.fillRect(x + 1, y + 8, 3, 2);
        rx.fillRect(x + 4, y + 8, 3, 3);
        rx.fillRect(x + 8, y + 8, 3, 3);
        rx.fillRect(x + 11, y + 8, 3, 2);
      } else {
        const w = (f % 2 === 0) ? 0 : 2;
        rx.fillRect(x + 1, y + 9, 3, 2 - (w ? 1 : 0));
        rx.fillRect(x + 4, y + 9, 3, 1 + (w ? 1 : 0));
        rx.fillRect(x + 8, y + 9, 3, 2 - (w ? 1 : 0));
        rx.fillRect(x + 11, y + 9, 3, 1 + (w ? 1 : 0));
      }
    }

    function drawRock(x, y, h) {
      rx.fillStyle = '#3c4a6e'; rx.fillRect(x, y, 9, h);
      rx.fillStyle = '#6d7fa8'; rx.fillRect(x + 1, y, 6, 3);
      rx.fillStyle = '#0a1024'; rx.fillRect(x + 2, y + 4, 2, 2); rx.fillRect(x + 6, y + 2, 1, 2); rx.fillRect(x + 5, y + 6, 3, 1);
      rx.fillStyle = '#202a48'; rx.fillRect(x, y + h - 1, 9, 1);
    }
    function drawStar(x, y) {
      rx.fillStyle = '#ffd166'; rx.fillRect(x + 2, y, 4, 8); rx.fillRect(x, y + 2, 8, 4);
      rx.fillStyle = '#fff3c4'; rx.fillRect(x + 3, y + 1, 2, 2);
      rx.fillStyle = '#b4611d'; rx.fillRect(x + 3, y + 5, 2, 2);
    }

    function drawRunner() {
      rx.clearRect(0, 0, RW, RH);
      // 障碍
      for (let i = 0; i < obstacles.length; i++) {
        const o = obstacles[i];
        if (o.star) drawStar(Math.round(o.x), GROUND - o.h);
        else drawRock(Math.round(o.x), GROUND - o.h, o.h);
      }
      // 小章鱼
      const st = rDead ? 'dead' : (onGround ? 'run' : 'jump');
      drawOcto(38, GROUND - 11 + Math.round(oy), st, frame);
      // 分数
      rx.font = '8px Zpix, monospace';
      rx.textAlign = 'right';
      rx.fillStyle = '#8fa0bf';
      rx.fillText('HI ' + String(rBest).padStart(5, '0') + '  ' + String(Math.floor(score)).padStart(5, '0'), RW - 4, 10);
      for (let h = 0; h < 3; h++) {
        rx.fillStyle = h < lives ? '#e0605a' : '#33416e';
        const hx = 6 + h * 10, hy = 4;
        rx.fillRect(hx + 1, hy, 2, 1); rx.fillRect(hx + 4, hy, 2, 1);
        rx.fillRect(hx, hy + 1, 7, 2); rx.fillRect(hx + 1, hy + 3, 5, 1); rx.fillRect(hx + 2, hy + 4, 3, 1); rx.fillRect(hx + 3, hy + 5, 1, 1);
      }
      rx.textAlign = 'left';
      if (rDead) {
        rx.fillStyle = 'rgba(6, 10, 23, .55)';
        rx.fillRect(RW / 2 - 70, 12, 140, 20);
        rx.fillStyle = '#ffd166';
        rx.textAlign = 'center';
        rx.fillText((newBest ? '新纪录！' : '') + 'GAME OVER · 点击或空格重来', RW / 2, 25);
        rx.textAlign = 'left';
      }
    }

    function runnerLoop(now) {
      if (!rRun) return;
      rRaf = requestAnimationFrame(runnerLoop);
      const dt = Math.min(0.05, (now - rLast) / 1000) || 0;
      rLast = now;
      if (dt <= 0) return;

      if (!rDead) {
        if (rStarted) {
          speed = Math.min(92, 48 + score * 0.11);
          score += dt * 9;
        }
        spawnT -= dt;
        if (spawnT <= 0) { spawnOb(); spawnT = Math.max(0.85, 1.45 - score * 0.008) + Math.random() * 0.6; }
        const ox = 40, oyTop = GROUND - 11 + oy;
        for (let i = obstacles.length - 1; i >= 0; i--) {
          const o = obstacles[i];
          o.x -= speed * dt;
          if (o.x + o.w < 0) { obstacles.splice(i, 1); continue; }
          const hit = o.x < ox + 10 && o.x + o.w > ox + 5 && (GROUND - o.h) < oyTop + 7;
          if (!hit) continue;
          obstacles.splice(i, 1);
          if (o.star) {
            streak++;
            score += 10 + (streak % 5 === 0 ? 20 : 0);
            beep(streak % 5 === 0 ? 980 : 660 + Math.random() * 200, 0.06);
          } else {
            lives--; streak = 0; beep(110, 0.16);
            if (lives <= 0) {
              rDead = true;
              if (Math.floor(score) > rBest) { rBest = Math.floor(score); newBest = true; try { localStorage.setItem('sr_runner_best', String(rBest)); } catch (e) {} }
            }
          }
        }
        // 跳跃物理
        if (!onGround) {
          if (jumpBuf > 0) jumpBuf -= dt;
          ovy += 360 * dt;
          oy += ovy * dt;
          if (oy >= 0) {
            oy = 0; ovy = 0; onGround = true; jumpsLeft = 0;
            if (jumpBuf > 0) { jumpBuf = 0; jump(); }
          }
        } else if (jumpBuf > 0) {
          jumpBuf -= dt;
        }
        acc += dt;
        if (acc > 0.1) { acc = 0; frame++; }
      }
      drawRunner();
    }

    function jumpKey(e) {
      if (routeName().name !== 'home') return;
      if (e.type === 'keydown') {
        if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
        if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
          e.preventDefault();
          jump();
        }
      }
    }
    window.addEventListener('keydown', jumpKey);
    rcv.addEventListener('pointerdown', function (e) { e.preventDefault(); jump(); });
    const muteBtn = document.getElementById('runnerMute');
    if (muteBtn) {
      const syncMute = function () { muteBtn.textContent = muted ? '✕' : '♪'; muteBtn.classList.toggle('off', muted); };
      syncMute();
      muteBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        muted = !muted;
        try { localStorage.setItem('sr_runner_mute', muted ? '1' : '0'); } catch (err) {}
        syncMute();
      });
    }

    rRun = true;
    rLast = performance.now();
    rRaf = requestAnimationFrame(runnerLoop);

    runnerStop = function () {
      rRun = false;
      cancelAnimationFrame(rRaf);
      window.removeEventListener('keydown', jumpKey);
    };
  }
}

function playPageIn() {
  const first = view.firstElementChild;
  if (!first || reduceMotion) return;
  const targets = first.querySelectorAll('.ov-no, .ov-title, .ov-sub, .skills-wrap, .proj-head, .pcard, .postcard-tilt, .sec-credit, .detail-wrap');
  gsap.fromTo(first, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
  if (first.classList.contains('page-projects')) {
    gsap.fromTo(first.querySelectorAll('.pcard'), { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.05, delay: 0.1, ease: 'power2.out' });
  }
}

/* ==================================================================
   路由
================================================================== */
let bgCurrent = '';
function setBg(key) {
  if (key === bgCurrent) return;
  bgCurrent = key;
  if (!key || !BG[key]) {
    gsap.to(pageBg, { opacity: 0, duration: 0.35, ease: 'power1.out' });
    return;
  }
  pageBg.style.backgroundImage = BG[key];
  gsap.fromTo(pageBg, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out' });
}

function setNav(name) {
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-nav') === name);
  });
}

/* ---------- 星图内嵌项目面板 ---------- */
const mapPanel = document.getElementById('mapPanel');
const mpBody = document.getElementById('mpBody');
const mpScrim = document.getElementById('mpScrim');
const mpClose = document.getElementById('mpClose');
let panelId = null;

function panelHTML(p, id) {
  const i = ORDER.indexOf(id);
  const prev = ORDER[(i + ORDER.length - 1) % ORDER.length];
  const next = ORDER[(i + 1) % ORDER.length];
  let h = '';
  h += '<div class="mp-banner" style="background-image:url(\'img/art-' + id + '.png\')"><span>P-' + esc(p.no) + ' / ' + String(ORDER.length).padStart(2, '0') + ' · ' + esc(p.year) + '</span></div>';
  h += '<p class="sh-kind">' + esc(p.kind) + '</p>';
  h += '<h2 class="sh-title">' + esc(p.title) + '</h2>';
  h += '<p class="sh-en">' + esc(p.en) + '</p>';
  h += '<p class="sh-tagline">' + esc(p.tagline) + '</p>';
  h += '<div class="sh-meta"><div><span>角色</span><b>' + esc(p.role) + '</b></div>'
    + '<div><span>技术栈</span><b>' + p.stack.map(esc).join(' / ') + '</b></div></div>';
  h += '<h3 class="sh-h2">展示</h3>';
  h += '<ul class="sh-showcase">' + p.showcase.map(function (t, k) {
    return '<li><span>' + String(k + 1).padStart(2, '0') + '</span><p>' + esc(t) + '</p></li>';
  }).join('') + '</ul>';
  if (p.links && p.links.length) {
    h += '<div class="sh-links">' + p.links.map(function (l) {
      return '<a class="btn ' + (l.primary ? 'btn-ink' : 'btn-line') + '" href="' + esc(l.href) + '" target="_blank" rel="noopener" data-cursor="' + esc(l.cursor || 'OPEN') + '">' + esc(l.label) + '</a>';
    }).join('') + '</div>';
  } else {
    h += '<div class="sh-links"><a class="btn btn-ink" href="mailto:cyx15533836768@163.com?subject=' + encodeURIComponent('想看看《' + p.title + '》的 Demo') + '" data-cursor="MAIL">邮件索要 Demo</a>'
      + '<a class="btn btn-line" href="#/map" data-cursor="MAP">回星图看别的</a></div>';
  }
  h += '<nav class="sh-nav">'
    + '<a href="#/map/' + prev + '" data-cursor="PREV">← ' + esc(PROJECTS[prev].title.split(' /')[0]) + '</a>'
    + '<a href="#/map/' + next + '" data-cursor="NEXT">' + esc(PROJECTS[next].title.split(' /')[0]) + ' →</a>'
    + '</nav>';
  return h;
}

function setPanel(id) {
  panelId = id || null;
  if (panelId) {
    mpBody.innerHTML = panelHTML(PROJECTS[panelId], panelId);
    mapPanel.classList.add('open');
    mpScrim.classList.add('open');
    mapPanel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('panel-open');
    if (sky) sky.setActive(panelId);
    mapPanel.querySelector('.mp-sheet').scrollTop = 0;
  } else {
    mapPanel.classList.remove('open');
    mpScrim.classList.remove('open');
    mapPanel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('panel-open');
    if (sky) sky.setActive(null);
  }
}
mpClose.addEventListener('click', function () { location.hash = '#/map'; });
mpScrim.addEventListener('click', function () { location.hash = '#/map'; });

/* ---------- 线性导览 pager ---------- */
const PAGE_ORDER = ['home', 'map', 'skills', 'notes', 'contact'];
const PAGE_LABEL = { home: '首页', map: '星图', skills: '技能', notes: '笔记', contact: '联系' };
function updatePager(name) {
  const i = PAGE_ORDER.indexOf(name);
  document.querySelectorAll('.pager-steps [data-step]').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-step') === name);
  });
  const prev = document.getElementById('pagerPrev');
  const next = document.getElementById('pagerNext');
  if (i <= 0) { prev.classList.add('disabled'); prev.setAttribute('href', '#/'); prev.textContent = '← 上一页'; }
  else { prev.classList.remove('disabled'); prev.setAttribute('href', '#/' + PAGE_ORDER[i - 1]); prev.textContent = '← ' + PAGE_LABEL[PAGE_ORDER[i - 1]]; }
  if (i >= PAGE_ORDER.length - 1) { next.classList.add('disabled'); next.setAttribute('href', '#/contact'); next.textContent = '已是最后一页'; }
  else { next.classList.remove('disabled'); next.setAttribute('href', '#/' + PAGE_ORDER[i + 1]); next.textContent = PAGE_LABEL[PAGE_ORDER[i + 1]] + ' →'; }
}

function renderRoute() {
  if (fxStop) { fxStop(); fxStop = null; }
  const r = routeName();
  document.body.classList.remove('route-home', 'route-map', 'route-skills', 'route-notes', 'route-contact');
  document.body.classList.add('route-' + r.name);
  mapActive = r.name === 'map';
  if (sky && sky.setVisible) sky.setVisible(mapActive);
  hoverId = null;
  if (sky) sky.setHover(null);
  window.scrollTo(0, 0);

  if (r.name === 'map') {
    ensureSky();
    setPanel(r.id || null);
    view.innerHTML = '';
    view.style.pointerEvents = 'none';
    setBg(null);
    setNav('map');
    updatePager('map');
    document.title = '项目星图 · 陈禹翔';
    return;
  }

  setPanel(null);
  if (sky) sky.setActive(null);
  view.style.pointerEvents = '';
  let html = '', bgKey = r.name === 'home' ? null : r.name, title = '陈禹翔 · 个人网站';
  if (r.name === 'home') { html = homeHTML(); setNav('home'); title = '陈禹翔 · 个人网站'; }
  else if (r.name === 'skills') { html = skillsHTML(); setNav('skills'); title = '技能清单 · 陈禹翔'; }
  else if (r.name === 'notes') {
    if (r.slug === 'retrieval') { html = noteRetrievalHTML(); title = '从零实现中文混合检索 · 笔记'; }
    else if (r.slug === 'peft') { html = notePeftHTML(); title = 'GPart 与 LoRA 的受控对比 · 笔记'; }
    else { html = notesIndexHTML(); title = '笔记 · 陈禹翔'; }
    setNav('notes');
  }
  else if (r.name === 'contact') { html = contactHTML(); setNav('contact'); title = '联系 · 陈禹翔'; }

  view.innerHTML = html;
  setBg(bgKey);
  setNav(r.name);
  updatePager(r.name);
  document.title = title;
  bindCommon();

  if (r.name === 'home') setupHome();
  else if (r.name === 'skills') setupSkills();
  else playPageIn();
  if (introDone) window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderRoute);

/* ==================================================================
   键盘：星图页 1-5 直达项目；详情页 ← → 切换；Esc 回列表
================================================================== */
document.addEventListener('keydown', function (e) {
  if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const r = routeName();
  const pageSwitch = function (dir) {
    const i = PAGE_ORDER.indexOf(r.name);
    const j = i + dir;
    if (j >= 0 && j < PAGE_ORDER.length) location.hash = '#/' + PAGE_ORDER[j];
  };
  if (r.name === 'map') {
    if (/^[1-7]$/.test(e.key)) { location.hash = '#/map/' + ORDER[parseInt(e.key, 10) - 1]; return; }
    if (e.key === 'Escape') { if (panelId) location.hash = '#/map'; return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (panelId) {
        const i = ORDER.indexOf(panelId);
        const next = ORDER[(i + (e.key === 'ArrowRight' ? 1 : ORDER.length - 1)) % ORDER.length];
        location.hash = '#/map/' + next;
      } else pageSwitch(e.key === 'ArrowRight' ? 1 : -1);
    }
    return;
  }
  if (e.key === 'ArrowLeft') pageSwitch(-1);
  if (e.key === 'ArrowRight') pageSwitch(1);
});

/* ==================================================================
   时钟（首页）
================================================================== */
setInterval(function () {
  const clock = document.getElementById('liveClock');
  if (!clock) return;
  try {
    clock.textContent = new Date().toLocaleTimeString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false });
  } catch (e) {
    clock.textContent = new Date().toLocaleTimeString();
  }
}, 1000);

// 星图模块预加载：不等 load（load 会被字体等资源拖慢），首屏渲染后立刻在空闲时开始
function prefetchSky() { if (routeName().name !== 'map') ensureSky(); }
if ('requestIdleCallback' in window) requestIdleCallback(prefetchSky, { timeout: 600 });
else setTimeout(prefetchSky, 150);
// 桌面悬停 / 手机按下导航时立即开始加载，点「星图」时秒开
document.querySelectorAll('a[data-nav="map"], a[href="#/map"], .indexbar button[data-project]').forEach(function (a) {
  a.addEventListener('pointerenter', function () { ensureSky(); }, { once: true });
  a.addEventListener('pointerdown', function () { ensureSky(); }, { once: true });
  a.addEventListener('touchstart', function () { ensureSky(); }, { once: true, passive: true });
});

// 启动
let introDone = true;
function afterIntro(fn) { fn(); }
renderRoute();
