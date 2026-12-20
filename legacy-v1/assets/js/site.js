/* 星夜航线 · 交互：开屏、星体、右侧面板 */
(function () {
  'use strict';

  var DATA = {
    rain: {
      no: '01',
      kind: 'AI 叙事游戏 · 开源',
      title: '雨前演练 / StoryFrame',
      en: 'Before the Rain',
      desc: '玩家输入行动，双 AI 实时生成剧情并判定掷骰、道具与战斗；每局从 26 套故事框架中随机抽取。已抽象为 pack.json 驱动的通用叙事引擎。',
      tags: ['Python', 'FastAPI', 'RAG', 'FTS5 + RRF', '提示词工程'],
      points: [
        '双 AI 架构：叙事模型（temp 0.7，流式）与机制判定模型（temp 0）分离，判定只输出结构化 JSON 标记',
        '三路混合检索：分类向量 + 知识图谱 BFS + FTS5 bigram BM25 / 向量余弦 RRF',
        '三条防幻觉硬规则；机制提示词由 pack.json 动态拼装，改配置不改代码'
      ],
      links: [
        { label: '在线试玩 ↗', href: 'https://contests-canal-rouge-reforms.trycloudflare.com', primary: true },
        { label: 'GitHub', href: 'https://github.com/huoyingfirefly/beforerain' },
        { label: 'Gitee', href: 'https://gitee.com/fire-flies/beforerain' }
      ],
      note: '在线试玩为临时隧道，若无法访问请看源码仓库。'
    },
    critical: {
      no: '02',
      kind: '团结引擎游戏 · TapTap 2026 聚光灯 Game Jam 参赛作品',
      title: '临界单元',
      en: 'Critical Unit',
      desc: '以“基座模型”为单位组队，用“神经元蓝图 + 词缀 + 羁绊 + 超频”构筑 Build，在五章主线战役与远征 Roguelike 中推进的自动战斗策略游戏。',
      tags: ['Tuanjie 1.8.4', 'C#', 'UGUI', 'Android / Windows', 'Vibe Coding'],
      points: [
        '从 0 到可玩：五章战役、远征节点、自动战斗、112 件道具与背包 / 蓝图 / 商店、存档',
        '9 台基座各带独立超频机制；规则层纯 C# 不依赖 UnityEngine，可离线测试',
        '用 Claude Code 完成 Vibe Coding：需求 → 提示词约束 → 生成 → 构建试玩 → 迭代'
      ],
      links: [
        { label: '在线游玩 ↗', href: 'https://tap.cn/lrhHGKx6m', primary: true }
      ],
      note: '个人完成，已提交，未入围；可运行版本保留。'
    },
    workbench: {
      no: '03',
      kind: 'AI 应用 · 天池赛题 Demo',
      title: '美妆电商客服 AI 辅助工作台',
      en: 'Service Copilot',
      desc: '把当前消息与聊天记录、订单、售后工单关联成“服务时间轴”，输出意图、情绪、风险分析和“仅供人工编辑”的回复草稿。',
      tags: ['FastAPI', 'React + TypeScript', 'SQLite 向量索引', 'text-embedding-v3'],
      points: [
        '多源数据融合：聊天 / 订单 / 工单按客户与时间轴关联，还原上下文后再分析',
        '确定性安全策略：模型之后强制风险分级；“产品不适 + 就医”判 critical 并阻断自动回复',
        '检索降级：无 Key、超时、维度不一致时自动切本地 TF-IDF / 词法并显式标注'
      ],
      links: [],
      note: '独立演示系统，未接入任何电商平台官方 API。'
    },
    kaggle: {
      no: '04',
      kind: 'Kaggle 竞赛 · 进行中',
      title: 'Kaggle Game Agent',
      en: 'Real-time Gaming Agent',
      desc: '构建离线 Agent，仅凭屏幕帧与鼠标键盘输入，在游戏不暂停的情况下实时玩 32 款浏览器游戏。',
      tags: ['Qwen 大模型', 'Python', '提示词工程', 'Kaggle Notebook'],
      points: [
        '“Advisor（慢规划）+ Act（快动作）”双层提示词智能体',
        '初始 genre / pace 画像、开局动作探测、分数变化闭环、跨局记忆',
        '基于公开基线改造提交 notebook，本地 4 样例评测与 A/B 对比'
      ],
      links: [],
      note: '进行中，尚无最终排名。'
    },
    edge: {
      no: '05',
      kind: '端侧大模型 · Gitee 开源',
      title: '本地大模型 RAG + LoRA 边缘智能问答',
      en: 'Edge RAG',
      desc: '在普通 PC 本地部署 Qwen1.5-0.5B，集成 BGE 向量模型与 Paraformer 语音识别，通过 ESP32 终端完成软硬件交互。',
      tags: ['Qwen1.5-0.5B', 'PEFT / LoRA', 'ChromaDB', 'BGE', 'ESP32'],
      points: [
        'LoRA 低秩适配只更新约 1% 参数，降低普通 PC 的训练与推理压力',
        '私有文档分割 → BGE 向量化 → 相似度检索 → 拼入提示词',
        'ESP32 配置 WiFi + HTTP 客户端联调本机服务，内网穿透支持公网访问'
      ],
      links: [
        { label: 'Gitee 开源 ↗', href: 'https://gitee.com/fire-flies/kust-qwen-esp', primary: true }
      ],
      note: ''
    },
    about: {
      no: '00',
      kind: 'ABOUT · 关于',
      title: '陈禹翔',
      en: 'Chen Yuxiang',
      desc: '昆明理工大学 · 计算机科学与技术 · 本科大二（2029 届）。喜欢把想法用 AI 一路推到能跑、能玩、能上线。',
      tags: ['Python', 'C#', 'Go', 'FastAPI', 'SQLite / FTS5', 'RAG', '提示词工程', '团结引擎'],
      points: [
        '5 个可运行的个人项目，3 个开源仓库',
        '熟练使用 Claude Code 做 Vibe Coding：拆需求、写提示词、验收迭代',
        '正在逐模块重写检索核心（FTS5 + 向量 + 图展开）',
        '可实习：每周 5 天，连续 3 个月，随时到岗，接受线上'
      ],
      links: [
        { label: '简历 · AI 应用 ↓', href: 'assets/files/陈禹翔-简历-AI应用.pdf', primary: true },
        { label: '简历 · 游戏开发 ↓', href: 'assets/files/陈禹翔-简历-游戏开发.pdf' },
        { label: '简历 · 后端 ↓', href: 'assets/files/陈禹翔-简历-后端.pdf' },
        { label: '作品集 ↓', href: 'assets/files/陈禹翔-作品集.pdf' }
      ],
      note: ''
    },
    contact: {
      no: '—',
      kind: 'CONTACT · 联系',
      title: '来聊聊',
      en: 'Say Hello',
      desc: '欢迎实习机会、项目合作，或者只是聊聊技术。',
      tags: [],
      points: [],
      contact: true,
      links: [],
      note: ''
    }
  };

  /* ---------- 开屏 ---------- */
  var intro = document.getElementById('intro');
  var skipBtn = document.getElementById('skipIntro');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = sessionStorage.getItem('sr_intro') === '1'; } catch (e) {}

  function finishIntro(fast) {
    if (!intro || intro.dataset.done) return;
    intro.dataset.done = '1';
    intro.classList.add('opening');
    var wait = fast ? 260 : 1150;
    setTimeout(function () {
      intro.classList.add('done');
      setTimeout(function () { intro.classList.add('is-hidden'); }, 500);
      try { sessionStorage.setItem('sr_intro', '1'); } catch (e) {}
    }, wait);
  }

  if (reduceMotion || seen) {
    if (intro) intro.classList.add('is-hidden');
  } else if (intro) {
    setTimeout(function () { finishIntro(false); }, 1550);
    if (skipBtn) skipBtn.addEventListener('click', function () { finishIntro(true); });
  }

  /* ---------- 面板 ---------- */
  var panel = document.getElementById('panel');
  var panelBody = document.getElementById('panelBody');
  var scrim = document.getElementById('scrim');
  var closeBtn = document.getElementById('panelClose');
  var current = null;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function render(d) {
    var html = '';
    html += '<p class="p-no">' + esc(d.no) + '</p>';
    html += '<p class="p-kind">' + esc(d.kind) + '</p>';
    html += '<h2 class="p-title">' + esc(d.title) + '</h2>';
    if (d.en) html += '<p class="p-en">' + esc(d.en) + '</p>';
    if (d.desc) html += '<p class="p-desc">' + esc(d.desc) + '</p>';
    if (d.tags && d.tags.length) {
      html += '<ul class="p-tags">' + d.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    }
    if (d.points && d.points.length) {
      html += '<ul class="p-points">' + d.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    }
    if (d.contact) {
      html += '<hr class="p-sep">';
      html += '<p class="p-contact">'
        + '📱 <a href="tel:15533836768">155 3383 6768</a><br>'
        + '✉️ <a href="mailto:cyx15533836768@163.com">cyx15533836768@163.com</a><br>'
        + '🔗 <a href="https://github.com/huoyingfirefly" target="_blank" rel="noopener">github.com/huoyingfirefly</a><br>'
        + '🔗 <a href="https://gitee.com/fire-flies" target="_blank" rel="noopener">gitee.com/fire-flies</a>'
        + '</p>';
      html += '<hr class="p-sep">';
      html += '<p class="p-note">可实习：每周 5 天，连续 3 个月，随时到岗（可线上）。</p>';
    }
    if (d.links && d.links.length) {
      html += '<div class="p-links">' + d.links.map(function (l) {
        var ext = /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '';
        return '<a class="p-link' + (l.primary ? ' p-link--primary' : '') + '" href="' + esc(l.href) + '"' + ext + '>' + esc(l.label) + '</a>';
      }).join('') + '</div>';
    }
    if (d.note) html += '<p class="p-note">' + esc(d.note) + '</p>';
    panelBody.innerHTML = html;
  }

  function setActive(id) {
    document.querySelectorAll('.star').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-project') === id);
    });
    document.querySelectorAll('.index-list button').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-project') === id);
    });
  }

  function openPanel(id) {
    var d = DATA[id];
    if (!d && id !== 'map') return;
    if (id === 'map') { closePanel(); return; }
    current = id;
    render(d);
    panel.classList.add('open');
    scrim.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    setActive(id);
    panel.scrollTop = 0;
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closePanel() {
    current = null;
    panel.classList.remove('open');
    scrim.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    setActive(null);
  }

  document.querySelectorAll('[data-project]').forEach(function (el) {
    el.addEventListener('click', function () { openPanel(el.getAttribute('data-project')); });
  });
  document.querySelectorAll('[data-panel]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openPanel(el.getAttribute('data-panel'));
    });
  });
  if (scrim) scrim.addEventListener('click', closePanel);
  if (closeBtn) closeBtn.addEventListener('click', closePanel);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') closePanel();
  });

  // 支持 #critical 这类直达链接
  var h = (location.hash || '').replace('#', '');
  if (h && DATA[h]) {
    setTimeout(function () { openPanel(h); }, 300);
  }
})();
