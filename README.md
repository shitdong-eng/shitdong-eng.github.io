# 吕乐东的个人主页

纯静态个人主页，HTML + CSS + 原生 JavaScript 手写，不依赖任何框架、CDN 或外部字体。

**在线地址：** https://shitdong-eng.github.io

## 页面内容

- **首页**：自我介绍 + 个人信息卡
- **关于我**：简介与学习时间线
- **技能**：Java / Linux / C / Python / HTML·CSS / MySQL
- **项目**：四个课程/练习项目
- **联系**：GitHub、学校

## 特性

- 浅色 / 深色主题切换（右上角按钮，选择保存在 `localStorage`，也可用 `?theme=light|dark` 强制指定）
- 响应式：`860px` 以下单列，`560px` 以下压缩导航
- 滚动进场动画、导航自动高亮
- 零外部依赖，断网也能完整显示

## 目录结构

```
.
├── index.html          页面结构
├── style.css           样式（CSS 变量 + 深色主题 + 媒体查询）
├── script.js           交互（主题切换 / 进场动画 / 导航高亮）
├── 404.html            404 页面
├── assets/
│   ├── avatar.svg      头像
│   └── favicon.svg     站点图标
└── README.md
```

## 如何更新

直接改 `index.html` / `style.css` / `script.js`，然后：

```bash
git add .
git commit -m "update"
git push
```

GitHub Pages 会在一两分钟内自动重新发布。

## 本地预览

双击 `index.html` 即可在浏览器打开，或：

```bash
python3 -m http.server 8000
# 打开 http://127.0.0.1:8000
```

## 计划

- [ ] 补充真实的联系邮箱
- [ ] 项目卡片加上截图
- [ ] 加一个「学习笔记」区块
- [ ] 自定义域名（可选）
