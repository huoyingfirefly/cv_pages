// 星图数据：7 个项目的星体定义与星座连线（3D 与 2D 两套渲染共用）
// x/y 是 3D 视角下的归一化位置；mx/my 是手机端 2D 竖屏排版位置
export const VORTICES = [
  {
    id: 'rain', mx: 0.22, my: 0.34, img: 'img/art-rain.png', x: 0.40, y: 0.375,
    size: 1.9, R: 0.95, tilt: 0.42, z: -1.2, spin: 0.05, dir: -1, glow: '#ffc65c'
  },
  {
    id: 'critical', mx: 0.46, my: 0.60, img: 'img/art-critical.png', x: 0.67, y: 0.55,
    size: 2.4, R: 1.18, tilt: 0.38, z: 1.0, spin: 0.04, dir: 1, glow: '#ffb86b'
  },
  {
    id: 'workbench', mx: 0.84, my: 0.20, img: 'img/art-workbench.png', x: 0.83, y: 0.28,
    size: 1.9, R: 0.92, tilt: 0.36, z: 0.2, spin: 0.04, dir: -1, glow: '#ff8fa3'
  },
  {
    id: 'kaggle', mx: 0.32, my: 0.06, img: 'img/art-kaggle.png', x: 0.52, y: 0.155,
    size: 1.8, R: 0.86, tilt: 0.42, z: -2.0, spin: 0.05, dir: 1, glow: '#bfe0ff'
  },
  {
    id: 'edge', mx: 0.36, my: 0.90, img: 'img/art-edge.png', x: 0.175, y: 0.76,
    size: 1.9, R: 0.92, tilt: 0.38, z: 1.6, spin: 0.04, dir: -1, glow: '#ff9a4d'
  },
  {
    id: 'rescue', mx: 0.14, my: 0.70, img: 'img/art-rescue.png', x: 0.265, y: 0.565,
    size: 1.9, R: 0.92, tilt: 0.4, z: 0.7, spin: 0.03, dir: 1, glow: '#ff8a3c'
  },
  {
    id: 'finance', mx: 0.84, my: 0.50, img: 'img/art-finance.png', x: 0.90, y: 0.635,
    size: 2.0, R: 0.95, tilt: 0.36, z: -0.9, spin: 0.04, dir: -1, glow: '#7fe0d0'
  }
];

export const LINE_EDGES = [['rain', 'critical'], ['critical', 'workbench'], ['workbench', 'kaggle'], ['kaggle', 'edge'], ['edge', 'rain']];
