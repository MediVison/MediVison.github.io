# MediVision-Bone 宣传主页

纯静态、零依赖：`index.html` + `styles.css` + `app.js`，作为组织站点的一个子目录发布。

## 本地预览

```bash
python3 -m http.server 8789 --bind 127.0.0.1   # 在仓库根目录运行
# 浏览器打开 http://127.0.0.1:8789/bone/   英文版加 ?lang=en
# 也可以直接双击 index.html 打开，不依赖服务器
# 截图/排版检查：?static=1 关掉动画，再加 &from=workbench 让页面从该节开始
```

## 发布

本目录是组织站点仓库 `MediVison.github.io` 的子目录 `bone/`，线上地址 `https://medivison.github.io/bone/`。推送仓库 `main` 即发布，无构建步骤；仓库根目录的 README 说明如何再加其他子页面。

## 页面结构（v2，科研取向）

首屏 → 01 架构（Sage 运行时示意图 + 结构化输出终端）→ 02 自研栈（Sage / 自研大脑 / RSI）→ 03 RSI 自我迭代回路 → 04 工作台示意屏 → 05 数据安全与质控（数据链路 + 发布门槛）→ 06 联系。
架构图与回路图由 `app.js` 生成（`archSvg` / `rsiSvg`），文案在同文件的 `AT` / `RT` 字典里改。

## 还没填的东西（页面上已留 TODO 注释）

- `#contact` 两个按钮：GitHub 仓库链接、联系邮箱 `mailto:`。
- `og:image`：需要一张 1200×630 的分享图，可用首屏截图。

## 约束

- 页面公开可见：**不放任何真实骨显像图像、不写医院名称、不写具体性能数字、不出现“三分类”之类的内部口径**（除非另行决定）。三个示意屏全部是合成数据，由 CSS 与 SVG 绘制。
- 界面与产品名统一为 MediVision-Bone，不出现模型供应商名称。
- 中英文案成对写在同一处：`<span class="zh">…</span><span class="en">…</span>`，块级用 `<p class="zh">` / `<p class="en">`。
