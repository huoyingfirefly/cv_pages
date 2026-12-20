# 星夜航线 v2 · 设计说明

> 方向修正：**每个项目 = 夜空中的一个漩涡/星系**，不是“梵高背景 + 小圆点”。开屏仍是飞船拖笔触拉开夜空。

## 一句话方向（unslop 五项）

- **Product**：陈禹翔（昆明理工计算机大二）的作品集，给 AI 应用 / 游戏团队的技术负责人看。
- **Character**：painted, nocturnal, exact（有油画感、夜里、克制精确）。
- **World**：夜空 / 天文观测。深墨蓝底，只有星体本身有颜色。
- **Moments**：五个旋转的粒子漩涡，每个是一种颜色和形态（暖金蓝、朱橙行星、青绿星云、冷白探测器、琥珀小星）。
- **Signature**：每颗星体只标一个衬线编号（01–05）；悬停时星体旁边浮现编号与名字，其它地方保持安静。

## 对 v1 的“去 AI 味”修改

| v1 的问题 | v2 的做法 |
|---|---|
| 背景铺满笔触 + 小圆点星星，星体是贴上去的 DOM 元素 | 用 Three.js 渲染 5 个独立粒子漩涡，**漩涡本身就是项目**，可悬停、可点击 |
| 居中大口号“把想法，送上夜空。” | 左上角真实信息：姓名 + 一句“做 AI 应用，也做游戏。昆明理工大学计算机科学与技术大二，可实习。” |
| 胶囊标签、玻璃拟态、发光按钮、emoji 图标 | 全部去掉；导航是纯文字链接 + Lucide 线性图标 |
| 大写 eyebrow（PORTFOLIO · 2026）、中间点分隔 | 删除；元信息用“/”或换行 |
| 卡片套卡片、每处都高亮 | 只有星体彩色；chrome 全部用深色中性 + 一个暖金强调色（约 3% 面积） |
| 自己手写所有组件 | 用 npm 上的开源库：Three.js、GSAP、daisyUI、Tailwind CSS、Lucide |

## 颜色 Token

| Token | 值 | 用途 |
|---|---|---|
| `--bg` | `radial-gradient(120% 90% at 50% 38%, #0e1a33, #080d1a 52%, #05070d)` | 夜空底 |
| `--ink` | `#f2efe6` | 主文字 |
| `--ink-dim` | `rgba(242,239,230,.72)` | 正文、导航 |
| `--ink-mute` | `rgba(242,239,230,.52)` | 状态、元信息 |
| `--hair` | `rgba(242,239,230,.12)` | 细线 |
| `--accent` | `#f2c14e` | 编号、当前项、细节点（少量） |
| `--paper` / `--paper-ink` | `#f3efe4` / `#1a222b` | 右侧纸色面板 |
| `--paper-mute` | `#5d6773` | 面板次要文字 |

星体色板（每个漩涡 5 个色标，由中心到外缘插值）：
- 雨前演练 `#fff3c4 #f2c14e #e8a838 #3c78c2 #1c3f7a`
- 临界单元 `#ffe9b8 #ff8a4c #e0491f #8a2413 #3a100b`
- 客服工作台 `#eafffb #7ef0df #2dd4bf #0f766e #0c3b3a`
- Kaggle `#ffffff #c7ddff #60a5fa #2563eb #172554`
- 边缘问答 `#fff7cc #f2c14e #d97706 #92400e #451a03`

## 字体

- 中文标题 / 姓名：`"Noto Serif SC", "Source Han Serif SC", "Songti SC", STSong, SimSun, Georgia, serif`
- 正文：`"Noto Sans SC", "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", sans-serif`
- 编号 / 元信息：`"JetBrains Mono", Consolas, monospace`
- 不加载外部字体 CDN，保证国内与离线可用

## 版式

```
desktop 1440×900
┌──────────────────────────────────────────────────────┐
│ 陈禹翔                                     关于 联系 作品集↗ │ 64px，纯文字
│                                                      │
│  陈禹翔              ●雨前(金蓝)        ●Kaggle(冷白)   │
│  做 AI 应用，也做游戏。        ●临界(朱橙行星)   ●工作台(青绿) │
│  昆明理工…大二，可实习。                                │
│                                                      │
│        ●边缘(琥珀)                                     │
│ ──────────────────────────────────────────────────── │
│ 01 雨前演练  02 临界单元  03 客服工作台 …      可实习 每周5天 │ 60px
└──────────────────────────────────────────────────────┘
```

- 左对齐，不使用居中对称布局
- 星体位置定义在 `src/sky.js` 的 `VORTICES`（归一化坐标、半径、臂数、旋转速度、粒子数、色板）
- 移动端（≤820px）：星体缩小并垂直下移避开标题，索引栏平分宽度

## 交互

- 悬停星体：星体放大 9%，旁边浮现“编号 + 名称”
- 点击星体或底部索引：右侧滑出纸色面板（原生 `<dialog>`，Esc / 点遮罩 / × 关闭）
- 相机随鼠标做 ±0.35 的轻微视差
- 开屏：GSAP 时间线 2.45s；飞船 1.2s 划过 → 幕布 1.05s 拉开 → 淡出；右上角“跳过”；同会话只播一次；`?nointro=1` 可调试跳过
- `prefers-reduced-motion`：跳过开屏、停止旋转与视差

## 开源组件（全部来自 npm）

| 库 | 版本 | 用途 |
|---|---|---|
| three | ^0.170 | WebGL 粒子/笔触漩涡渲染 |
| gsap | ^3.15 | 开屏时间线 |
| daisyui | ^5.8 | `btn` 按钮、`btn-circle` 关闭键 |
| tailwindcss + @tailwindcss/vite | ^4.3 | 基础样式与构建 |
| lucide | ^0.460 | 线性图标（arrow-up-right、x） |
| vite | ^6.4 | 构建，产物 `dist/` |

## 已安装的设计 skill（`~/.claude/skills/`）

- `frontend-design`（anthropics/skills，官方）
- `unslop`（heydamir/unslop，32k star）— 本次去 AI 味的依据
- `ui-ux-pro-max`（nextlevelbuilder/ui-ux-pro-max-skill，165k star）

## 构建与预览

```bash
cd E:\简历\个人网站
npm run build        # 产物在 dist/
npm run preview      # 本地预览 dist
npm run dev          # 开发模式，带热更新
```

部署：把 `dist/` 整个目录上传到 Cloudflare Pages / 腾讯云 COS 静态网站即可（`base: './'` 已设，可放在任意子路径）。

## 目录

```
个人网站/
├── index.html
├── src/{main.js, sky.js, style.css}
├── public/files/          # 简历与作品集 PDF
├── dist/                  # 构建产物
├── legacy-v1/             # 第一版（已废弃，仅留档）
└── preview-*.png          # 截图
```
