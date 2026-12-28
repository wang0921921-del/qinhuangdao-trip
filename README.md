# 秦皇岛 · 冬季看海计划

2026.12.31 — 2027.01.02，四个同学、一辆车，从望京自驾秦皇岛 3 天 2 晚轻松游玩攻略网站。1.2 上午逛秦皇岛博物馆、午饭后下午返京，整体更松弛。纯静态、手机优先、无外部依赖，可直接分享到微信。

**线上地址：** https://wang0921921-del.github.io/qinhuangdao-trip/

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面骨架 |
| `styles.css` | 全部样式（海边日出配色、响应式、动画） |
| `data.js` | **全部攻略内容**：标题、每日行程、自驾、住处、美食、贴士、清单 |
| `app.js` | 把 `data.js` 渲染成页面，处理日期 tab、倒计时、清单勾选与本地保存 |

## 改内容

只需要改 `data.js`。常用位置：

- `days`：每天的时间线（`time` / `title` / `desc` / `tags` / `tip`）
- `dayTabs`：日期 tab 上的日期和标签
- `transport`：集合、自驾路况与各点车程
- `stay`：住处信息（东海岸民宿入离时间、房型和提示）
- `food`：美食推荐
- `tips` / `packing` / `checklist`：冬季贴士、行李清单、行前待办

改完保存，刷新页面即可。清单勾选状态保存在浏览器 `localStorage` 里。

## 本地预览

直接双击打开 `index.html` 就能看；也可以在当前目录运行：

```bash
npx serve .
```

## 部署

推到 GitHub 的 `main` 分支后，GitHub Pages 会自动更新：

```bash
git add .
git commit -m "update trip"
git push
```

线上地址：<https://wang0921921-del.github.io/qinhuangdao-trip/>（首次部署可能需要等 1–2 分钟）。

## 说明

攻略里的车程、景区开放时间、停车场信息都是出行参考，出发前请以高速路况和景区官方信息为准。页面不含预算；住处只写了区域和入离时间，订单号、住客姓名和电话等隐私信息没有放到公开页面上。
